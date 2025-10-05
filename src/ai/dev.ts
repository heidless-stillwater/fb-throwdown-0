import { config } from 'dotenv';
config();

import '@/ai/flows/generate-blog-ideas.ts';
import '@/ai/flows/incorporate-suggested-keywords.ts';