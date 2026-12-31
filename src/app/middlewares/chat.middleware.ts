import rateLimit from "express-rate-limit"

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

export const validateChatBody = (req: Request, _res: Response, next: NextFunction) => {
  const result = chatBodySchema.safeParse(req.body)

  if (!result.success) {
    throw new AppError(httpStatus.BAD_REQUEST, "Message must be between 1 and 500 characters.")
  }

  req.body = result.data
  next()
}