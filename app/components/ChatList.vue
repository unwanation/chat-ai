<script setup lang="ts">
const props = defineProps<{ messages: ChatMessage[]; }>();

const bottomRef = ref<HTMLElement | null>(null);

onMounted(() => {
    bottomRef.value?.scrollIntoView({ behavior: 'instant' });
});

watch(props.messages, async () => {
    await nextTick();
    bottomRef.value?.scrollIntoView({ behavior: 'smooth' });
});
</script>

<template>
    <div class="flex-1 flex flex-col gap-6 p-3">
        <Message v-for="message, i in messages.filter(message => message.role !== 'system')" :key="i"
            :message="message" />
        <div ref="bottomRef" />
    </div>
</template>
