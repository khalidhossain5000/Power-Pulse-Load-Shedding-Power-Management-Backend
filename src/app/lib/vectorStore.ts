import pg from "pg"
import config from "../config"
import {PGVectorStore} from "@langchain/pgvector"
import { embeddings } from "./llms"

export const vectorStore=new PGVectorStore(embeddings,{
    tableName:"querys",
    columns:{
        idColumnName:"id",
        vectorColumnName:"embedding",
        contentColumnName:"content",
        metadataColumnName:'metadata'
    },
    distanceStrategy:"cosine"
})