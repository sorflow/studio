// src/ai/flows/suggest-tags.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant tags for a sticky note based on its content.
 *
 * - suggestNoteTags - A function that suggests tags for a note.
 * - SuggestNoteTagsInput - The input type for the suggestNoteTags function.
 * - SuggestNoteTagsOutput - The return type for the suggestNoteTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNoteTagsInputSchema = z.object({
  noteContent: z.string().describe('The content of the sticky note.'),
});
export type SuggestNoteTagsInput = z.infer<typeof SuggestNoteTagsInputSchema>;

const SuggestNoteTagsOutputSchema = z.object({
  tags: z.array(z.string()).describe('An array of suggested tags for the note.'),
});
export type SuggestNoteTagsOutput = z.infer<typeof SuggestNoteTagsOutputSchema>;

export async function suggestNoteTags(input: SuggestNoteTagsInput): Promise<SuggestNoteTagsOutput> {
  return suggestNoteTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNoteTagsPrompt',
  input: {schema: SuggestNoteTagsInputSchema},
  output: {schema: SuggestNoteTagsOutputSchema},
  prompt: `Suggest relevant tags for the following sticky note content. Return the tags as a JSON array of strings.

Note Content: {{{noteContent}}}`,
});

const suggestNoteTagsFlow = ai.defineFlow(
  {
    name: 'suggestNoteTagsFlow',
    inputSchema: SuggestNoteTagsInputSchema,
    outputSchema: SuggestNoteTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
