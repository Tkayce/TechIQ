import { APP_CONFIG } from '../config/app.config';
import { QuizQuestion, TechCategory } from '../types';
import { QuestionCacheService } from './QuestionCacheService';

interface OpenAIConfig {
  apiKey: string;
  baseURL?: string;
}

interface GenerateQuestionsParams {
  category: TechCategory;
  difficulty: 'Junior' | 'Mid' | 'Senior' | 'Mixed';
  count: number;
  existingQuestions?: QuizQuestion[];
}

export class OpenAIService {
  private config: OpenAIConfig;

  constructor(config: OpenAIConfig) {
    this.config = config;
  }

  async generateQuestions(params: GenerateQuestionsParams): Promise<QuizQuestion[]> {
    if (!this.config.apiKey) {
      throw new Error('OpenAI API key not configured');
    }

    // Try to get cached questions first
    const cachedQuestions = await QuestionCacheService.getCachedQuestions(
      params.category,
      params.difficulty,
      params.count
    );

    if (cachedQuestions && cachedQuestions.length >= params.count) {
      console.log(`Using cached questions for ${params.category.name} (${params.difficulty})`);
      return cachedQuestions.slice(0, params.count);
    }

    // For progressive loading, generate questions in batches
    if (params.count > 3) {
      return this.generateQuestionsProgressively(params, cachedQuestions || []);
    }

    // If no cached questions or insufficient cached questions, generate new ones
    console.log(`Generating new questions for ${params.category.name} (${params.difficulty})`);
    
    return this.generateQuestionBatch(params, 1, params.count);
  }

  private async generateQuestionsProgressively(params: GenerateQuestionsParams, cachedQuestions: QuizQuestion[]): Promise<QuizQuestion[]> {
    const totalNeeded = params.count;
    const alreadyHave = cachedQuestions.length;
    
    if (alreadyHave >= totalNeeded) {
      return cachedQuestions.slice(0, totalNeeded);
    }

    // Start with 1 question for immediate quiz start
    console.log(`Progressive generation: Starting with 1 question for ${params.category.name}`);
    const firstQuestion = await this.generateQuestionBatch(params, 1, 1);
    
    // Combine with cached questions
    const availableQuestions = [...cachedQuestions, ...firstQuestion];
    
    // Generate remaining questions in background
    const remainingNeeded = totalNeeded - availableQuestions.length;
    if (remainingNeeded > 0) {
      this.generateRemainingQuestionsInBackground(params, availableQuestions, remainingNeeded);
    }
    
    return availableQuestions.slice(0, Math.min(totalNeeded, availableQuestions.length));
  }

  private async generateRemainingQuestionsInBackground(
    params: GenerateQuestionsParams, 
    existingQuestions: QuizQuestion[], 
    remainingCount: number
  ): Promise<void> {
    try {
      console.log(`Background generation: Generating ${remainingCount} more questions for ${params.category.name}`);
      
      // Generate in smallest batches to avoid truncation (max 2 at a time)
      const batchSize = Math.min(2, remainingCount);
      const newQuestions: QuizQuestion[] = [];
      
      for (let i = 0; i < remainingCount; i += batchSize) {
        const currentBatchSize = Math.min(batchSize, remainingCount - i);
        const startIndex = existingQuestions.length + newQuestions.length + 1;
        
        try {
          const batchQuestions = await this.generateQuestionBatch(params, startIndex, currentBatchSize);
          newQuestions.push(...batchQuestions);
          console.log(`Generated batch ${Math.floor(i / batchSize) + 1}: ${currentBatchSize} questions`);
        } catch (error) {
          console.warn(`Batch ${Math.floor(i / batchSize) + 1} failed, trying individual questions:`, error);
          
          // Fallback: generate questions one by one
          for (let j = 0; j < currentBatchSize; j++) {
            try {
              const singleQuestion = await this.generateQuestionBatch(params, startIndex + j, 1);
              newQuestions.push(...singleQuestion);
              console.log(`Generated individual question ${j + 1}/${currentBatchSize}`);
            } catch (singleError) {
              console.warn(`Failed to generate individual question:`, singleError);
            }
          }
        }
      }
      
      // Combine all questions
      const allQuestions = [...existingQuestions, ...newQuestions];
      
      // Cache all questions for future use
      await QuestionCacheService.cacheQuestions(
        allQuestions,
        params.category,
        params.difficulty,
        allQuestions.length
      );
      
      console.log(`Background generation complete: ${allQuestions.length} total questions cached`);
    } catch (error) {
      console.warn('Background question generation failed:', error);
    }
  }

  private async generateQuestionBatch(params: GenerateQuestionsParams, startIndex: number, count: number): Promise<QuizQuestion[]> {
    const prompt = this.buildPrompt({
      ...params,
      count: count
    });

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: APP_CONFIG.OPENAI.MODEL,
          messages: [
            {
              role: 'system',
              content: `You are an expert technical interviewer specializing in ${params.category.name} roles. 
              Generate professional, realistic interview questions that are commonly asked by top tech companies like Google, Microsoft, Amazon, Meta, and Apple.
              
              Return ONLY a valid JSON array of questions in the exact format specified, with no additional text or formatting.`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: APP_CONFIG.OPENAI.TEMPERATURE,
          max_tokens: count === 1 ? 800 : count === 2 ? 1400 : 2000, // Optimized tokens per batch size
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;

      console.log(`OpenAI Batch Generation (${count} questions):`, content?.length, 'characters');

      if (!content) {
        throw new Error('No content received from OpenAI');
      }

      // Check if content looks like valid JSON and try to clean it
      let cleanedContent = content.trim();
      
      // Remove markdown code blocks if present
      if (cleanedContent.startsWith('```json')) {
        cleanedContent = cleanedContent.replace(/```json\n?/g, '').replace(/\n?```$/g, '');
      }
      if (cleanedContent.startsWith('```')) {
        cleanedContent = cleanedContent.replace(/```\n?/g, '').replace(/\n?```$/g, '');
      }
      
      // Remove any leading/trailing non-JSON content
      const jsonStart = cleanedContent.indexOf('[');
      const jsonEnd = cleanedContent.lastIndexOf(']');
      
      if (jsonStart === -1 || jsonEnd === -1) {
        console.error('No valid JSON array found in OpenAI response:', content);
        throw new Error('OpenAI returned invalid JSON format - no array found');
      }
      
      cleanedContent = cleanedContent.substring(jsonStart, jsonEnd + 1);
      
      // Check if the JSON appears to be truncated by looking for incomplete objects
      if (cleanedContent.includes('"correctAnswer":') || cleanedContent.includes('"options":')) {
        // Try to find the last complete object by looking for proper closing
        const lastBraceIndex = cleanedContent.lastIndexOf('}');
        const afterLastBrace = cleanedContent.substring(lastBraceIndex + 1).trim();
        
        if (lastBraceIndex > 0 && (!afterLastBrace.endsWith(']') || afterLastBrace.includes(','))) {
          // Appears truncated - try to fix it
          let fixedContent = cleanedContent.substring(0, lastBraceIndex + 1);
          if (!fixedContent.trim().endsWith(']')) {
            fixedContent += ']';
          }
          cleanedContent = fixedContent;
          console.warn('Detected truncated response, attempting to use partial data');
        }
      }
      
      if (!cleanedContent.trim().startsWith('[') || !cleanedContent.trim().endsWith(']')) {
        console.error('Invalid JSON format after cleaning:', cleanedContent);
        throw new Error('OpenAI returned invalid JSON format');
      }

      // Parse the JSON response with better error handling
      let questions;
      try {
        questions = JSON.parse(cleanedContent);
      } catch (parseError) {
        console.error('JSON Parse Error:', parseError);
        console.error('Cleaned content that failed to parse:', cleanedContent);
        throw new Error(`JSON Parse error: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
      }
      
      // Validate and transform the questions
      const validatedQuestions = this.validateAndTransformQuestions(questions, params.category.id, startIndex);
      
      return validatedQuestions;
      
    } catch (error) {
      console.error('Error generating question batch:', error);
      
      // If API call fails but we have some cached questions, use them as fallback
      const cachedQuestions = await QuestionCacheService.getCachedQuestions(
        params.category,
        params.difficulty,
        params.count
      );
      
      if (cachedQuestions && cachedQuestions.length > 0) {
        console.log(`API failed, using available cached questions (${cachedQuestions.length} questions)`);
        return cachedQuestions.slice(0, params.count);
      }
      
      throw new Error(`Failed to generate questions: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private buildPrompt(params: GenerateQuestionsParams): string {
    return `Create ${params.count} ${params.difficulty} level ${params.category.name} questions.

JSON format only:
[{"question":"text?","options":["A","B","C","D"],"correctAnswer":0,"explanation":"brief","difficulty":"${params.difficulty}","tags":["topic"]}]

Topics: ${this.getCategoryFocusAreas(params.category.id)}

Return complete JSON array with ${params.count} questions.`;
  }

  private getDifficultyDescription(difficulty: string): string {
    switch (difficulty) {
      case 'Junior':
        return '(Entry-level, 0-2 years experience, fundamental concepts)';
      case 'Mid':
        return '(Mid-level, 2-5 years experience, practical application and best practices)';
      case 'Senior':
        return '(Senior-level, 5+ years experience, system design and advanced concepts)';
      case 'Mixed':
        return '(Mixed difficulty levels, covering entry to senior concepts)';
      default:
        return '';
    }
  }

  private getCategoryFocusAreas(categoryId: string): string {
    const focusAreas: Record<string, string> = {
      'devops': 'CI/CD, Docker, Kubernetes, AWS',
      'mobile': 'React Native, iOS, Android',
      'frontend': 'React, JavaScript, CSS, Testing',
      'data-analyst': 'SQL, Python, Analytics',
      'prompt-engineer': 'AI, Language Models',
      'ui-ux': 'Design, User Research',
      'software-engineer': 'Algorithms, System Design',
      'backend': 'APIs, Databases, Security',
      'cybersecurity': 'Security, Penetration Testing',
      'product-manager': 'Strategy, Roadmaps'
    };

    return focusAreas[categoryId] || 'Technical concepts';
  }

  private validateAndTransformQuestions(questions: any[], categoryId: string, startIndex: number = 0): QuizQuestion[] {
    if (!Array.isArray(questions)) {
      throw new Error('Invalid response format: expected array');
    }

    return questions.map((q, index) => {
      if (!q.question || !Array.isArray(q.options) || q.options.length !== 4) {
        throw new Error(`Invalid question format at index ${index}`);
      }

      return {
        id: Date.now() + startIndex + index, // Generate unique ID with startIndex
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer || 0,
        explanation: q.explanation || 'No explanation provided',
        category: categoryId,
        difficulty: q.difficulty || 'Mid',
        tags: Array.isArray(q.tags) ? q.tags : []
      };
    });
  }

  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch('https://api.openai.com/v1/models', {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
        },
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  // Cache management methods
  async clearQuestionCache(): Promise<void> {
    await QuestionCacheService.clearAllCache();
  }

  async forceRefreshQuestions(params: GenerateQuestionsParams): Promise<QuizQuestion[]> {
    // Remove cached questions first
    await QuestionCacheService.forceRefreshQuestions(
      params.category,
      params.difficulty,
      params.count
    );
    
    // Generate fresh questions
    return this.generateQuestions(params);
  }

  async getCacheStats() {
    return QuestionCacheService.getCacheStats();
  }
}

// Singleton instance
let openAIService: OpenAIService | null = null;

export const getOpenAIService = (): OpenAIService | null => {
  if (!APP_CONFIG.FEATURES.ENABLE_AI_QUESTIONS) {
    console.warn('AI questions feature is disabled');
    return null;
  }
  
  if (!APP_CONFIG.OPENAI.API_KEY || APP_CONFIG.OPENAI.API_KEY === 'your-openai-api-key-here') {
    console.warn('OpenAI API key not configured. Please update your API key in config/app.config.ts');
    return null;
  }
  
  if (!openAIService) {
    openAIService = new OpenAIService({ apiKey: APP_CONFIG.OPENAI.API_KEY });
  }
  
  return openAIService;
};