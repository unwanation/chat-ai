<script setup lang="ts">
import { NuxtLink } from '#components';
import cn from '@meltdownjs/cn';


const props = defineProps<{ message: ChatMessage; }>();
const isUser = computed(() => props.message.role == 'user');



</script>


<template>
  <div :class="cn('flex flex-col gap-2', isUser ? 'self-end' : 'self-start')">
    <div :class="cn('flex gap-2 items-center font-bold', isUser ? 'self-end flex-row-reverse' : 'self-start')">
      <UAvatar :alt="isUser ? 'U' : 'A'" />
        {{ isUser ? 'User' : 'AI' }}
    </div>
    <UContextMenu size="xl" :items="[
      [
          {
          label: 'Edit',
          icon: 'ph:pencil-bold'
        },
        {
          label: 'Delete',
          color: 'error' as const,
          icon: 'ph:trash-bold'
        }
      ]
    ]">
      <div class="bg-muted rounded-xl p-4 wrap-break-word whitespace-pre-wrap">
        <NuxtMarkdown v-if="message.content" :source="(message.content as string)" :components="{
          NuxtLink
        }" />
      </div>
    </UContextMenu>
  </div>
</template>
