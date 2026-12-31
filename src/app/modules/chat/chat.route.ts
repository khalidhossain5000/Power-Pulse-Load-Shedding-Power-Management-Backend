import { Router } from "express";
import { validateRequest } from "../../middlewares/validateRequest";
import { ChatController } from "./chat.controller";
import { chatValidation } from "./chat.validation";
import { chatGuard } from "../../middlewares/chat.middleware";

const router = Router();

router.post(
	"/",
	chatGuard,
	validateRequest(chatValidation.sendMessageZodSchema),
	ChatController.sendMessage,
);

export const ChatRoutes = router;