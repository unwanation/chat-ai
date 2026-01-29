<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui';

const route = useRoute();
const router = useRouter();

const routes = {
    home: '/',
    models: 'models',
    user: 'user',
    settings: 'settings',
};

const items = ref<TabsItem[]>([
    {
        icon: 'ph:chat-teardrop-dots-bold',
        value: 'home',
    },
    {
        icon: 'ph:app-window-bold',
        value: 'models',
    },
    {
        icon: 'ph:user-bold',
        value: 'user',
    },
    {
        icon: 'ph:gear-fine-bold',
        value: 'settings',
    },
]);

const active = computed({
    get() {
        return route.path.replace('/', '') || 'home';
    },
    set(tab: 'home' | 'models' | 'user' | 'settings') {
        router.push({ path: routes[tab] });

    }
});
</script>

<template>
    <UTabs v-model="active"
        :ui="{ list: 'bg-muted/20 backdrop-blur-sm', indicator: 'bg-elevated/20 backdrop-blur-lg', trigger: 'data-[state=active]:text-primary' }"
        size="xl" :content="false" :items="items" class="w-10/12 fixed bottom-0 self-center mb-4" />
</template>
