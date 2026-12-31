import { prisma } from "../lib/prisma"

const getPlannedOutage = async (areaName: string) => {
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

  const outages = await prisma.plannedOutage.findMany({
    where: {
      areaId: area.id,
      status: { in: ["SCHEDULED", "ONGOING"] },
      endTime: { gte: new Date() },
    },
    orderBy: { startTime: "asc" },
    take: 5,
    select: { title: true, reason: true, description: true, startTime: true, endTime: true, status: true },
  })

  if (outages.length === 0) {
    return {
      found: true,
      area: area.name,
      outages: [],
      message: `No planned outage is scheduled for ${area.name}.`,
    }
  }

  return { found: true, area: area.name, outages }
}

export default getPlannedOutage