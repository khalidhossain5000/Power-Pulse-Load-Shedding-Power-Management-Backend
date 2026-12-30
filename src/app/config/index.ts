/** biome-ignore-all lint/style/useNodejsImportProtocol: <explanation> */
/** biome-ignore-all lint/style/noNonNullAssertion: <explanation> */
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

export default {
	node_env: process.env.NODE_ENV,
	port: process.env.PORT,

	database_url: process.env.DATABASE_URL,

	cors_url:process.env.CORS_URL,


	app_url: process.env.APP_URL,
	frontend_url: process.env.FRONTEND_URL,

	bcrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS,

	jwt_access_secret: process.env.JWT_ACCESS_SECRET!,
	jwt_refresh_secret: process.env.JWT_REFRESH_SECRET!,
	jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN!,
	jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN!,

	google_client_id: process.env.GOOGLE_CLIENT_ID,

	tester_admin_name: process.env.TESTER_ADMIN_NAME!,
	tester_admin_email: process.env.TESTER_ADMIN_EMAIL!,
	tester_admin_password: process.env.TESTER_ADMIN_PASSWORD!,

	tester_technician_name: process.env.TESTER_TECHNICIAN_NAME!,
	tester_technician_email: process.env.TESTER_TECHNICIAN_EMAIL!,
	tester_technician_password: process.env.TESTER_TECHNICIAN_PASSWORD!,

	tester_customer_name: process.env.TESTER_CUSTOMER_NAME!,
	tester_customer_email: process.env.TESTER_CUSTOMER_EMAIL!,
	tester_customer_password: process.env.TESTER_CUSTOMER_PASSWORD!,


	redis_user: process.env.REDIS_USER!,
	redis_password: process.env.REDIS_PASSWORD!,
	redis_host: process.env.REDIS_HOST!,
	redis_port: process.env.REDIS_PORT!,

	smtp_user: process.env.SMTP_USER!,
	smtp_password: process.env.SMTP_PASSWORD!,
	smtp_sender: process.env.SMTP_SENDER!,

	cloudinary_cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
	cloudinary_api_key: process.env.CLOUDINARY_API_KEY!,
	cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET!,

	ssl_commerz_store_id:process.env.SSL_COMMERZ_STORE_ID!,
	ssl_commerz_store_pass:process.env.SSL_COMMERZ_STORE_PASSWORD!,



	openrouter_api_key:process.env.OPEN_ROUTER_API_KEY!,

	openrouter_chat_model: process.env.opernrouter_chat_model!,

	openrouter_fallback_chat_models: process.env.openrouter_fallback_chat_models!,

	openrouter_embedding_model: process.env.openrouter_embedding_model!,

	outage_priority_payment_fee:process.env.PRIORITY_RESTORATION_FEE,

	payment_result_redirect_base_url:process.env.PAYMENT_RESULT_REDIRECT_BASE_URL
};
