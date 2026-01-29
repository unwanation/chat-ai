<script setup lang="ts">
defineProps<{ character: Character; }>();
</script>


<template>
    <NuxtLink :to="`/chat/${character.id}`">
        <div class="flex gap-2 items-center justify-between">
            <div class="flex gap-2 items-center">
                <UAvatar size="3xl" alt="A I" />
                <div>
                    <div class="text-sm text-muted font-bold">{{ character.name }}</div>
                    <div class="text-xs text-muted">was recently</div>
                </div>
            </div>
            <!-- <UChip size="3xl" standalone inset /> -->
        </div>
    </NuxtLink>
</template>
