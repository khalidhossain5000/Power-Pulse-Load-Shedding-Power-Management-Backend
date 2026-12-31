import { SystemMessage, HumanMessage, BaseMessage } from "@langchain/core/messages"
import systemPrompt from "../utils/prompt"
import tools, { createMyReportsTool } from "../tools/tools"
import { openRouterChatModel } from "../lib/llms"

import type { StructuredToolInterface } from "@langchain/core/tools"

const chat = async (userMessage: string, userId?: string) => {
 const activeTools: StructuredToolInterface[] = userId
  ? [...tools, createMyReportsTool(userId)]
  : tools
  
  const modelWithTools = openRouterChatModel.bindTools(activeTools)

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
      const selected = activeTools.find((t) => t.name === call.name)
      if (selected) {
        messages.push(await selected.invoke(call))
      }
    }
  }

  return "Sorry, I could not complete that. Please try again."
}

export default chat