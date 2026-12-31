// import { chatModel, embeddings } from "../lib/llms"

import testToolCall from "../chat/chat.service";

// const main = async() =>{
//     const vector=await embeddings.embedQuery("Area is jashore sadar which substation is availble")

//     console.log(vector.slice(0,10),"Embedding dimension is here bro",vector.length)

//     const reply=await chatModel.invoke("Say hello to power pulse chat bot")

//     console.log(reply.content,"Here is reply")
// }

// main().catch(error=>console.log(error,"embed error"))

testToolCall()