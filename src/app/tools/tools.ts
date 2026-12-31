import { tool } from "@langchain/core/tools"
import { z } from "zod"
import getPlannedOutage from "./getPlannedOutage"
import getLoadSheddingSchedule from "./getLoadSheddingTools"
import getAreaOutageStatus from "./getAreaOutageStatus"
import searchFaq from "./searchFaq"
import getMyOutageReports from "./getMyOutageReport"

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
const areaOutageStatusTool = tool(
    async ({ areaName }) => {
        const result = await getAreaOutageStatus(areaName)
        return JSON.stringify(result)
    },
    {
        name: "get_area_outage_status",
        description:
            "Get ongoing unexpected power outages reported in an area, with cause, priority and repair status. Use this when the user asks why power is off right now or whether a fault is being fixed.",
        schema: z.object({
            areaName: z.string().describe("The name of the area, for example Mirpur"),
        }),
    }
)

const faqTool = tool(
    async ({ question }) => {
        const result = await searchFaq(question)
        return JSON.stringify(result)
    },
    {
        name: "search_faq",
        description:
            "Search the PowerPulse FAQ for general questions about how the platform works, such as reporting an outage, paying for priority, account verification, roles, or safety tips during a power cut.",
        schema: z.object({
            question: z.string().describe("The user's question, in their own words"),
        }),
    }
)
export const createMyReportsTool = (userId: string) =>
  tool(
    async () => {
      const result = await getMyOutageReports(userId)
      return JSON.stringify(result)
    },
    {
      name: "get_my_outage_reports",
      description:
        "Get the logged-in user's own recent outage reports with their status, priority and area. Use this when the user asks about the status of their own report or complaint.",
      schema: z.object({}),
    }
  )
const tools = [loadSheddingScheduleTool, plannedOutageTool, areaOutageStatusTool]

export default tools