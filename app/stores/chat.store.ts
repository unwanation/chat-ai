import type { Chat } from '~/types/chat';

export const useChatStore = defineStore('chatStore', () => {
	const chats = ref<Chat[]>([
		{
			id: 1,
			unread: 0,
			lastMessageAt: new Date(),
			characters: [1],
			messages: [],
		},
	]);

	const getChatById = computed(
		() => (id: number) => chats.value.find(chat => chat.id === id)
	);

	const getChatsByCharacterId = computed(
		() => (id: number) =>
			chats.value.filter(chat => chat.characters.includes(id))
	);

	const addChat = (chat: Chat) => {
		chats.value.push(chat);
	};

	const removeChat = (id: number) => {
		chats.value = chats.value.filter(chat => chat.id !== id);
	};

	return {
		chats,
		addChat,
		removeChat,
		getChatById,
		getChatsByCharacterId,
	};
});
