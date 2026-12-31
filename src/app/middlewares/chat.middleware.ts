import rateLimit from "express-rate-limit"
import { catchAsync } from "../utils/catchAsync"
import { NextFunction, Request, Response } from "express"
import config from "../config"
import { jwtUtils } from "../utils/jwt"
import { prisma } from "../lib/prisma"
import { JwtPayload } from "jsonwebtoken"
import { AppError } from "../utils/AppError"
import httpStatus from "http-status"
import z from "zod"

export const chatRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again in a minute.",
  },
})

const chatBodySchema = z.object({
  message: z.string().trim().min(1).max(500),
})




export const optionalAuth = catchAsync(async (req: Request, _res: Response, next: NextFunction) => {
  const token = req.cookies.accessToken
    ? req.cookies.accessToken
    : req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : undefined

  if (!token) return next()

  const verifiedToken = jwtUtils.verifyToken(token, config.jwt_access_secret)
  if (!verifiedToken.success) return next()

  const { email, name, userId, role } = verifiedToken.data as JwtPayload

  const user = await prisma.user.findUnique({
    where: { id: userId, email, name, role },
  })

  if (user && user.status !== "BAN") {
    req.user = { email, name, userId, role }
  }

  next()
})

export const chatGuard = [chatRateLimiter, optionalAuth]