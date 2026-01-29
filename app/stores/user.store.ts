import type OpenAI from 'openai';

export const useModelsStore = defineStore('modelsStore', () => {
	const models = ref<OpenAI.Model[]>([]);
	const selectedModel = ref<string>('google/gemma-3-1b');
	const endpoint = ref<string>('http://127.0.0.1:1234/v1');
	const token = ref<string>('');

	return {
		models,
		selectedModel,
		endpoint,
		token,
	};
});
