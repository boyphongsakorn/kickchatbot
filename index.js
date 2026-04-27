import { client } from "@nekiro/kick-api";

// Automatic token management
const botClient = new client({
	clientId: "your-client-id",
	clientSecret: "your-client-secret",
	// No redirectUri = bot mode
});

await botClient.chat.postMessage({
	type: "user",
	content: "Hello from bot!",
    broadcaster_user_id: 12345
});