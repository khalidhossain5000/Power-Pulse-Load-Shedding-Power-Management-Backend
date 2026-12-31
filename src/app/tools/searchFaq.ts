import { vectorStore } from "../lib/vectorStore"

const searchFaq = async (question: string) => {
  const results = await vectorStore.similaritySearch(question, 3)

  if (results.length === 0) {
    return { found: false, message: "No matching FAQ entry was found." }
  }

  return {
    found: true,
    answers: results.map((doc) => doc.pageContent),
  }
}

export default searchFaq