import { prisma } from "../lib/prisma"

const getAreaOutageStatus = async (areaName: string) => {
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

  const outages = await prisma.outage.findMany({
    where: {
      areaId: area.id,
      isDeleted: false,
      status: { notIn: ["RESTORED", "CANCELLED"] },
    },
    orderBy: { reported_At: "desc" },
    take: 5,
    select: {
      cause: true,
      priority: true,
      status: true,
      reported_At: true,
      acknowledgedAt: true,
      startedAt: true,
    },
  })

  if (outages.length === 0) {
    return {
      found: true,
      area: area.name,
      outages: [],
      message: `No ongoing outage is reported for ${area.name}.`,
    }
  }

  return { found: true, area: area.name, outages }
}

export default getAreaOutageStatus