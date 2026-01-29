import OpenAI from 'openai';
import { ref } from 'vue';

export type ChatMessage = OpenAI.Chat.Completions.ChatCompletionMessageParam;

export const useAI = ({
	baseURL,
	apiKey,
	characterID,
}: {
	baseURL: string;
	apiKey: string;
	characterID: number;
}) => {
	const character = computed(
		() => useCharactersStore().getCharacterById(characterID)!
	);
	const model = computed(() => useUserStore().selectedModel);
	const messages = computed(() => character.value.chats);
	const loading = ref(false);
	const controller = new AbortController();
	const llm = new OpenAI({
		baseURL,
		apiKey,
		dangerouslyAllowBrowser: true,
	});

	const sendMessage = async (prompt: string) => {
		loading.value = true;
		messages.value.push({ role: 'user', content: prompt });
		messages.value.push({ role: 'assistant', content: '' });
		try {
			let response = '';
			const completion = await llm.chat.completions.create(
				{
					model: model.value,
					messages: messages.value,
					stream: true,
				},
				{ signal: controller.signal }
			);

			if (completion) {
				for await (const chunk of completion) {
					response += chunk.choices[0]?.delta.content || '';
					messages.value[messages.value.length - 1]!.content =
						response;
				}
			}
		} catch (err) {
			console.error(err);
			messages.value.push();
		} finally {
			loading.value = false;
		}
	};

	const stop = () => {
		controller.abort();
	};

	return {
		messages,
		models: llm.models.list(),
		loading,
		sendMessage,
		stop,
	};
};
