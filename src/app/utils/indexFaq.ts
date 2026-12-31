import fs from "node:fs"
import path from "node:path"
import { Document } from "@langchain/core/documents"
import { vectorStore } from "../lib/vectorStore"


const indexFaq = async () => {
  const filePath = path.join(process.cwd(), "faq.md")
  const text = fs.readFileSync(filePath, "utf-8")

  const sections = text
    .split(/\n(?=## )/)
    .filter((section) => section.startsWith("## "))

  const documents = sections.map((section) => {
    const heading = section.split("\n")[0]
    return new Document({
      pageContent: section.trim(),
      metadata: {
        source: "faq",
        question: heading.replace("## ", "").trim(),
      },
    })
  })

  await vectorStore.delete({ filter: { source: "faq" } })
  await vectorStore.addDocuments(documents)

  console.log(`Indexed ${documents.length} FAQ entries`)
  await vectorStore.end()
}

indexFaq()