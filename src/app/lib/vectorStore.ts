import pg, { Pool } from "pg"
import config from "../config"
import {PGVectorStore} from "@langchain/pgvector"
import { embeddings } from "./llms"
const pool = new Pool({
  connectionString: config.database_url,
})

export const vectorStore=new PGVectorStore(embeddings,{
    pool,
    tableName:"querys",
    columns:{
        idColumnName:"id",
        vectorColumnName:"embedding",
        contentColumnName:"content",
        metadataColumnName:'metadata'
    },
    distanceStrategy:"cosine"
})