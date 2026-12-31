/** biome-ignore-all lint/correctness/noUnusedPrivateClassMembers: <explanation> */
/** biome-ignore-all lint/correctness/noUnusedVariables: <explanation> */
import { RunnableLambda } from "@langchain/core/runnables"
import config from "../config"
import {ChatOpenAI} from "@langchain/openai"
import { BaseLanguageModel, BaseLanguageModelInput } from "@langchain/core/language_models/base"
import { Embeddings, EmbeddingsParams } from "@langchain/core/embeddings"



const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

const fallbackChatModels = (config.openrouter_fallback_chat_models ?? "").split(",").map((model)=>model.trim()).filter(Boolean)




export const openRouterChatModel=new ChatOpenAI({
    model:config.openrouter_chat_model,
    apiKey:config.openrouter_api_key,
    temperature:0.2,

    modelKwargs:{
        models:[config.openrouter_chat_model,...fallbackChatModels]
    },


    configuration:{
        baseURL: OPENROUTER_BASE_URL,
        defaultHeaders:{
            "HTTP-Referer":config.frontend_url ?? "http://localhost:3000",
            "X-Title":"Power pulse"
        }
    }

})

export const chatModel = RunnableLambda.from(
    async (input:BaseLanguageModelInput,options)=>{
        try {
            return await openRouterChatModel.invoke(input,options)
        } catch (error) {
            console.log(error,"lang chain error here")

            throw error instanceof TypeError ? new Error(`Open oruter returnred no completion :${error.message}`) : error
        }
    }
).withRetry({stopAfterAttempt:2})


type TOpenRouterEmbeddingsResponse={
    data:{
        embedding:number[],
        index:number
    }[]
}


class OpenRouterEmbeddings extends Embeddings {
    private readonly model:string;
    private readonly apikey:string;

    constructor (model:string,apiKey:string,params:EmbeddingsParams={}){
        super(params);

        this.model = model;
        this.apikey = apiKey
    }

    private async embed(input:string[]){
        const response = await fetch(`${OPENROUTER_BASE_URL}/embeddings`,{
            method:"POST",
            headers:{
                Authorization:`Bearer ${this.apikey}`,
                "Content-Type":"Application/json"
            },
            body:JSON.stringify({
                model:this.model,
                input,
                encoding_format:"float"
            })
            
        })
      

       if (!response.ok) console.log("REASON:", await response.clone().text())
        if(!response.ok){
            throw new Error(`open router embedding failed: ${response.status}, ${await response.text()}`)
        }
        const result=(await response.json()) as  TOpenRouterEmbeddingsResponse

        return result.data.sort((a,b)=>a.index-b.index).map((item)=>item.embedding)
    }

    async embedDocuments(texts:string[]):Promise<number[][]> {
        return this.caller.call(()=>this.embed(texts))
    }

    async embedQuery(text:string):Promise <number[]> {
        const [vector] =  await this.caller.call(()=>this.embed([text]))

        return vector
    }


}



export const embeddings=new OpenRouterEmbeddings(
    config.openrouter_embedding_model,config.openrouter_api_key
)