import { SystemMessage, HumanMessage, BaseMessage } from "@langchain/core/messages"
import { openRouterChatModel } from "../lib/llms"
import tools from "../tools/tools"
import systemPrompt from "../utils/prompt"


const modelWithTools = openRouterChatModel.bindTools(tools)

const chat = async (userMessage: string) => {
  const messages: BaseMessage[] = [
    new SystemMessage(systemPrompt),
    new HumanMessage(userMessage),
  ]

  for (let i = 0; i < 5; i++) {
    const response = await modelWithTools.invoke(messages)
    messages.push(response)

    if (!response.tool_calls?.length) {
      return response.content
    }

    for (const call of response.tool_calls) {
      const selected = tools.find((t) => t.name === call.name)
      if (selected) {
        messages.push(await selected.invoke(call))
      }
    }
  }

  return "Sorry, I could not complete that. Please try again."
}

export default chat