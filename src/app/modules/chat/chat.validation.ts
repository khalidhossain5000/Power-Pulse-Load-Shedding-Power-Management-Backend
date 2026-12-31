import z from "zod";

const sendMessageZodSchema = z.object({
	message: z
		.string("Message is not a string")
		.trim()
		.min(1, "Message is required")
		.max(2000, "Message should not be more than 2000 characters"),
});

export const chatValidation = {
	sendMessageZodSchema,
};