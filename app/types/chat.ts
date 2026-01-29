import type OpenAI from 'openai';
import type { NonEmptyArray } from './common';

export type СhatMessage =
	| OpenAI.Chat.Completions.ChatCompletionSystemMessageParam
	| OpenAI.Chat.Completions.ChatCompletionUserMessageParam
	| OpenAI.Chat.Completions.ChatCompletionAssistantMessageParam;

export type ChatRole = 'system' | 'user' | 'assistant';

export interface Character {
	id: number;
	name: string;
	image: string;
	personality: string;
}

export interface Chat {
	id: number;
	unread: number;
	lastMessageAt: Date;
	characters: NonEmptyArray<number>;
	messages: СhatMessage[];
}
