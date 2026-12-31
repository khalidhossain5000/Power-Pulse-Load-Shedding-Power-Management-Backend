import { prisma } from "../lib/prisma"

const getMyOutageReports = async (userId: string) => {
  const reports = await prisma.outage.findMany({
    where: { userId, isDeleted: false },
    orderBy: { reported_At: "desc" },
    take: 5,
    select: {
      id: true,
      cause: true,
      description: true,
      priority: true,
      status: true,
      reported_At: true,
      acknowledgedAt: true,
      startedAt: true,
      area: { select: { name: true } },
    },
  })

  if (reports.length === 0) {
    return { found: false, message: "You have not reported any outage yet." }
  }

  return { found: true, reports }
}

export default getMyOutageReports