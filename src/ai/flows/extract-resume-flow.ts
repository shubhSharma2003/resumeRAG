'use server';
/**
 * @fileOverview An AI flow to extract structured data from a resume.
 *
 * - extractResume - A function that handles the resume extraction process.
 * - Resume - The type for the extracted resume data.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ResumeSchema = z.object({
  name: z.string().describe('The full name of the candidate.'),
  email: z.string().describe('The email address of the candidate.'),
  phone: z.string().describe('The phone number of the candidate.'),
  summary: z.string().describe('A professional summary of the candidate.'),
  skills: z.array(z.string()).describe('A list of skills the candidate has.'),
  experience: z
    .array(
      z.object({
        role: z.string().describe('The job title or role.'),
        company: z.string().describe('The name of the company.'),
        period: z.string().describe('The start and end dates of the employment.'),
        description: z.string().describe('A description of the responsibilities and achievements in the role.'),
      })
    )
    .describe('The work experience of the candidate.'),
  education: z
    .array(
      z.object({
        degree: z.string().describe('The degree obtained.'),
        university: z.string().describe('The name of the university or institution.'),
        period: z.string().describe('The start and end dates of the education.'),
      })
    )
    .describe('The educational background of the candidate.'),
});

export type Resume = z.infer<typeof ResumeSchema>;

const ExtractResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "A resume file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export async function extractResume(resumeDataUri: string): Promise<Resume> {
    return extractResumeFlow({ resumeDataUri });
}

const extractResumePrompt = ai.definePrompt({
  name: 'extractResumePrompt',
  input: {schema: ExtractResumeInputSchema},
  output: {schema: ResumeSchema},
  prompt: `You are an expert resume parser. Extract the candidate's information from the provided resume file and format it into the specified JSON schema.

Resume File: {{media url=resumeDataUri}}`,
});


const extractResumeFlow = ai.defineFlow(
  {
    name: 'extractResumeFlow',
    inputSchema: ExtractResumeInputSchema,
    outputSchema: ResumeSchema,
  },
  async (input) => {
    const {output} = await extractResumePrompt(input);
    if (!output) {
      throw new Error('Failed to extract resume data.');
    }
    return output;
  }
);
