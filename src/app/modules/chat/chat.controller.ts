import type { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type { TChatRequest } from "./chat.interface";
import { ChatServices } from "./chat.service";

const sendMessage = catchAsync(async (req: Request, res: Response) => {
	const { message } = req.body as TChatRequest;
	const result = await ChatServices.sendMessage(message);

	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Chat response generated successfully",
		data: result,
	});
});

export const ChatController = {
	sendMessage,
};