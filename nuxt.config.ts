export default defineNuxtConfig({
	compatibilityDate: '2025-05-15',
	future: {
		compatibilityVersion: 4,
	},
	devtools: { enabled: true },
	app: {
		pageTransition: { name: 'page', mode: 'out-in' },
	},
	modules: [
		'@nuxt/eslint',
		'@nuxt/ui',
		'@vueuse/nuxt',
		'@pinia/nuxt',
		'nuxt-markdown-render',
	],
	css: ['~/assets/css/main.css'],
	ssr: false,
});
