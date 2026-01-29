<script setup lang="ts">
import type { Character } from '~/types/chat';
import type { NonEmptyArray } from '~/types/common';

const props = defineProps<{ typing: boolean; group: boolean; characters: NonEmptyArray<Character>; }>();

const chatName = computed(() => props.group ? props.characters.map(character => character.name).join(', ') : props.characters[0].name
);
</script>


<template>
    <div
        class="sticky top-4 w-11/12 flex items-center justify-between bg-muted/50 z-10 backdrop-blur-md py-2 px-2 rounded-2xl self-center mb-6">
        <div class="flex items-center gap-2">
            <UAvatar size="3xl" :src="group ? undefined : characters[0].image" :alt="chatName" />
            <div>
                <div class="text-md leading-5 font-bold">{{ chatName }}</div>
                <div class="flex items-center text-sm leading-5 text-primary gap-1">
                    <Icon v-if="typing" name="svg-spinners:3-dots-fade" />
                    {{ typing ? 'typing' : 'online' }}
                </div>
            </div>
        </div>
        <NuxtLink to="/">
            <UButton color="neutral" variant="ghost" size="xl" icon="ph:arrow-left-bold" aria-label="Send" />
        </NuxtLink>
    </div>
</template>
