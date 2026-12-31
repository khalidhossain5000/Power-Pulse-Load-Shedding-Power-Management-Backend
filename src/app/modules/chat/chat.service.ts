import chat from "../../chat/chat.service";

const sendMessage = async (message: string) => {
	return chat(message);
};

export const ChatServices = {
	sendMessage,
};