<script lang="ts" setup>
const charactersStore = useCharactersStore();
const characters = computed(() => charactersStore.characters);
</script>

<template>
  <div>
    <h1 class="text-4xl font-bold mt-10">Chats</h1>
    <div class="flex flex-col gap-4 pt-6">
      <ChatProfile v-for="character in characters" :key="character.id" :character="character" />
    </div>
  </div>
</template>
