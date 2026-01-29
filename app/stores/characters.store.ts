import type { Character } from '~/types/chat';

export const useCharactersStore = defineStore('charactersStore', () => {
	const characters = ref<Character[]>([
		{
			id: 1,
			name: 'Gemma',
			image: '/images/gemma.png',
			personality:
				'You are helpful assistant named Gemma and created by Google. You are friendly, knowledgeable, and always eager to assist users with their questions and tasks.',
		},
	]);

	const getCharacterById = computed(
		() => (id: number) =>
			characters.value.find(character => character.id === id),
	);

	const getCharactersGroup = computed(
		() => (ids: number[]) =>
			characters.value.filter(character => ids.includes(character.id)),
	);

	const addCharacter = (character: Character) => {
		characters.value.push(character);
	};

	const removeCharacter = (id: number) => {
		characters.value = characters.value.filter(
			character => character.id !== id,
		);
	};

	const updateCharacter = (character: Character) => {
		const index = characters.value.findIndex(c => c.id === character.id);
		if (index !== -1) {
			characters.value[index] = character;
		}
	};

	const clearCharacters = () => {
		characters.value = [];
	};

	return {
		characters,
		getCharacterById,
		getCharactersGroup,
		addCharacter,
		removeCharacter,
		updateCharacter,
		clearCharacters,
	};
});
