'use server';

import { suggestNoteTags as suggestNoteTagsFlow, type SuggestNoteTagsInput, type SuggestNoteTagsOutput } from '@/ai/flows/suggest-tags';

export async function suggestNoteTags(input: SuggestNoteTagsInput): Promise<SuggestNoteTagsOutput> {
    try {
        const result = await suggestNoteTagsFlow(input);
        return result;
    } catch (error) {
        console.error("Error suggesting tags:", error);
        // In a real app, this should be handled more gracefully
        return { tags: [] };
    }
}
