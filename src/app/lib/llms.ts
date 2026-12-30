/** biome-ignore-all lint/correctness/noUnusedPrivateClassMembers: <explanation> */
/** biome-ignore-all lint/correctness/noUnusedVariables: <explanation> */
import { RunnableLambda } from "@langchain/core/runnables"
import config from "../config"
import {ChatOpenAI} from "@langchain/openai"
import { BaseLanguageModel, BaseLanguageModelInput } from "@langchain/core/language_models/base"
import { Embeddings, EmbeddingsParams } from "@langchain/core/embeddings"



const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"

const fallbackChatModels = (config.openrouter_fallback_chat_models ?? "").split(",").map((model)=>model.trim()).filter(Boolean)




const openRouterChatModel=new ChatOpenAI({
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
).withRetry({stopAfterAttempt:5})




class OpenRouterEmbeddings extends Embeddings {
    private readonly model:string;
    private readonly apikey:string;

    constructor (model:string,apiKey:string,params:EmbeddingsParams={}){
        super(params);

        this.model = model;
        this.apikey = apiKey
    }
}
