import { openRouterChatModel } from "../lib/llms"
import tools from "../tools/tools"


const modelWithTools = openRouterChatModel.bindTools(tools)

const testToolCall = async () => {
  try {
    const response = await modelWithTools.invoke("Mirpur e kokhon current jabe?")
  console.log(response.tool_calls,"response is here")
  } catch (error) {
    console.log(error,"Test error")
  }
}

export default testToolCall