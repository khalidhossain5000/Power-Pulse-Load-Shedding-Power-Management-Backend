import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { ChatController } from "./chat.controller";
import { chatValidation } from "./chat.validation";

const router = Router();

router.post(
	"/",
	validateRequest(chatValidation.sendMessageZodSchema),
	ChatController.sendMessage,
);

export const ChatRoutes = router;