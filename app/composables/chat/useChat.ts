import { ref } from 'vue';
import type { Chat } from '~/types/chat';
import { useOpenAI } from './useOpenAI';

export const useChat = (chat: Chat) => {
	const isLoading = ref(false);
	const controller = new AbortController();

	const {
		endpoint,
		token,
		selectedModel: model,
	} = storeToRefs(useModelsStore());

	const { completions } = useOpenAI(endpoint.value, token.value);

	const character = computed(
		() => useCharactersStore().getCharacterById(chat.characters[0]!)!
	);

	const sendMessage = async (prompt: string) => {
		isLoading.value = true;
		if (!chat.messages.length) {
			chat.messages.push({
				role: 'system',
				content: character.value.personality,
			});
		}
		chat.messages.push(
			{ role: 'user', content: prompt },
			{
				role: 'assistant',
				content: '',
				name: character.value.name,
			}
		);

		try {
			let response = '';
			const completion = await completions.create(
				{
					model: model.value,
					messages: chat.messages,
					stream: true,
				},
				{ signal: controller.signal }
			);

			if (completion) {
				for await (const chunk of completion) {
					response += chunk.choices[0]?.delta.content || '';
					chat.messages[chat.messages.length - 1]!.content = response;
				}
			}
		} catch (err) {
			console.error(err);
		} finally {
			isLoading.value = false;
		}
	};

	const stopStream = () => {
		controller.abort();
	};

	return {
		isLoading,
		sendMessage,
		stopStream,
	};
};
