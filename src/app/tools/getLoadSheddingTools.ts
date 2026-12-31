import { prisma } from "../lib/prisma"

const getLoadSheddingSchedule = async (areaName: string) => {
  const area = await prisma.area.findFirst({
    where: {
      name: { contains: areaName.trim(), mode: "insensitive" },
      status: "ACTIVE",
    },
    select: { id: true, name: true },
  })

  if (!area) {
    return {
      found: false,
      message: `"${areaName}" is not covered in the PowerPulse system.`,
    }
  }

  const schedules = await prisma.loadShedding.findMany({
    where: {
      areaId: area.id,
      status: { in: ["SCHEDULED", "ONGOING"] },
      endTime: { gte: new Date() },
    },
    orderBy: { startTime: "asc" },
    take: 5,
    select: { title: true, startTime: true, endTime: true, status: true, reason: true },
  })

  if (schedules.length === 0) {
    return {
      found: true,
      area: area.name,
      schedules: [],
      message: `No upcoming load shedding is scheduled for ${area.name}.`,
    }
  }

  return { found: true, area: area.name, schedules }
}

export default getLoadSheddingSchedule