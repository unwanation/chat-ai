<script setup lang="ts">
import type { Character } from '~/types/chat';
import type { NonEmptyArray } from '~/types/common';

definePageMeta({
    layout: "undocked",
    validate: async (route) => {
        return typeof route.params.id === 'string' && /^\d+$/.test(route.params.id);
    }
});

const chat = useChatStore().getChatById(Number(useRoute().params.id));

if (!chat) {
    throw createError({ statusCode: 404 });
}

const isGroup = computed(() => chat.characters.length > 1);

const characters = useCharactersStore().getCharactersGroup(chat.characters) as NonEmptyArray<Character>;

const {
    sendMessage,
    isLoading,
    stopStream: _st,
} = useChat(chat!);
</script>

<template>
    <div class="h-screen flex flex-col bg-default overflow-y-auto">
        <ChatHeader :group="isGroup" :characters="characters" :typing="isLoading" />
        <ChatList :messages="chat!.messages" />
        <ChatInput :on-send="sendMessage" />
    </div>
</template>
