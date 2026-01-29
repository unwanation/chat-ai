<script setup lang="ts">
defineProps<{ onSend: (text: string) => void; }>();
const value = ref('');
</script>


<template>
    <div class="bg-accented/20 backdrop-blur-md rounded-xl p-1 w-11/12 self-center sticky bottom-4 mt-6">
        <UTextarea v-model="value" class="flex space-x-4" size="xl" variant="none" placeholder="Type a message"
            :rows="2" :maxrows="12" :autoresize="true" :highlight="false">

            <template #trailing>
                <UButton class="self-center" color="primary" variant="soft" size="xl" icon="ph:arrow-bend-right-up-bold"
                    aria-label="Send" @click="() => { onSend(value); value = ''; }" />
            </template>
        </UTextarea>
    </div>
</template>
