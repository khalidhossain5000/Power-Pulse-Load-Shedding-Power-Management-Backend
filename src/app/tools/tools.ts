import { tool } from "@langchain/core/tools"
import { z } from "zod"
import getPlannedOutage from "./getPlannedOutage"
import getLoadSheddingSchedule from "./getLoadSheddingTools"

const loadSheddingScheduleTool = tool(
  async ({ areaName }) => {
    const result = await getLoadSheddingSchedule(areaName)
    return JSON.stringify(result)
  },
  {
    name: "get_load_shedding_schedule",
    description:
      "Get the upcoming routine load shedding schedule for an area. Use this when the user asks when power will be cut in their area because of load shedding.",
    schema: z.object({
      areaName: z.string().describe("The name of the area, for example Mirpur"),
    }),
  }
)

const plannedOutageTool = tool(
  async ({ areaName }) => {
    const result = await getPlannedOutage(areaName)
    return JSON.stringify(result)
  },
  {
    name: "get_planned_outage",
    description:
      "Get announced planned power outages for an area, such as maintenance or repair work, with the reason and details. Use this when the user asks about scheduled maintenance or advance-notice power cuts.",
    schema: z.object({
      areaName: z.string().describe("The name of the area, for example Mirpur"),
    }),
  }
)

const tools = [loadSheddingScheduleTool, plannedOutageTool]

export default tools