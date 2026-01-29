<script lang="ts" setup>
const {
  endpoint,
  token,
  selectedModel,
} = storeToRefs(useModelsStore());

const models = computedAsync(useOpenAI(endpoint.value, token.value).getModels);
</script>

<template>
  <div>
    <h1 class="text-4xl font-bold mt-10">LLM</h1>
    <div>
      <div>
        <h2 class="text-2xl font-medium mt-4">Enter the endpoint</h2>
        <UInput v-model="endpoint" class="w-full mt-2" placeholder="http://localhost:1234/v1" name="endpoint" />
        <h2 class="text-2xl font-medium mt-4">Enter API token</h2>
        <UInput v-model="token" class="w-full mt-2" placeholder="lm-studio" name="token" />
      </div>
      <USeparator class="my-8" label="Models" />
      <div v-if="!models"
        class="h-20 w-full border-2 border-muted border-dashed rounded-xl text-muted text-center flex items-center justify-center">
        nothing here
      </div>
      <div v-else-if="!models.length"
        class="h-20 w-full border-2 border-muted border-dashed rounded-xl text-muted text-center flex items-center justify-center">
        no models at this server
      </div>
      <USelect v-else v-model="selectedModel" :items="models.map((m) => m.id)" class="w-full" />
    </div>
  </div>
</template>
