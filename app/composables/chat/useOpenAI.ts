import { OpenAI } from 'openai/client';

export const useOpenAI = (baseURL: string, apiKey: string) => {
	const openai = new OpenAI({
		baseURL,
		apiKey,
		dangerouslyAllowBrowser: true,
	});

	return {
		openai,
		completions: openai.chat.completions,
		getModels: async () => (await openai.models.list()).data,
	};
};
