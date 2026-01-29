import AsyncStorage from '@react-native-async-storage/async-storage';
import { QuizQuestion, TechCategory } from '../types';

interface CachedQuestionSet {
  questions: QuizQuestion[];
  category: string;
  difficulty: string;
  usageCount: number;
  createdAt: number;
  lastUsedAt: number;
}

interface QuestionCacheKey {
  category: string;
  difficulty: string;
  count: number;
}

export class QuestionCacheService {
  private static readonly CACHE_PREFIX = 'techiq_questions_';
  private static readonly MAX_USAGE_COUNT = 10;
  private static readonly CACHE_EXPIRY_DAYS = 7; // Cache expires after 7 days

  /**
   * Generates a cache key for question sets
   */
  private static generateCacheKey(params: QuestionCacheKey): string {
    return `${this.CACHE_PREFIX}${params.category}_${params.difficulty}_${params.count}`;
  }

  /**
   * Retrieves cached questions if they exist and haven't exceeded usage limit
   */
  static async getCachedQuestions(
    category: TechCategory,
    difficulty: string,
    count: number
  ): Promise<QuizQuestion[] | null> {
    try {
      const cacheKey = this.generateCacheKey({
        category: category.id,
        difficulty,
        count
      });

      const cachedDataJson = await AsyncStorage.getItem(cacheKey);
      if (!cachedDataJson) {
        return null;
      }

      const cachedData: CachedQuestionSet = JSON.parse(cachedDataJson);

      // Check if cache has expired
      const now = Date.now();
      const ageInDays = (now - cachedData.createdAt) / (1000 * 60 * 60 * 24);
      if (ageInDays > this.CACHE_EXPIRY_DAYS) {
        await this.removeCachedQuestions(category, difficulty, count);
        return null;
      }

      // Check if usage count has exceeded limit
      if (cachedData.usageCount >= this.MAX_USAGE_COUNT) {
        await this.removeCachedQuestions(category, difficulty, count);
        return null;
      }

      // Increment usage count
      cachedData.usageCount += 1;
      cachedData.lastUsedAt = now;
      await AsyncStorage.setItem(cacheKey, JSON.stringify(cachedData));

      console.log(`Retrieved cached questions for ${category.name} (${difficulty}), usage: ${cachedData.usageCount}/${this.MAX_USAGE_COUNT}`);
      return cachedData.questions;

    } catch (error) {
      console.error('Error retrieving cached questions:', error);
      return null;
    }
  }

  /**
   * Caches a new set of generated questions
   */
  static async cacheQuestions(
    questions: QuizQuestion[],
    category: TechCategory,
    difficulty: string,
    count: number
  ): Promise<void> {
    try {
      const cacheKey = this.generateCacheKey({
        category: category.id,
        difficulty,
        count
      });

      const cachedData: CachedQuestionSet = {
        questions,
        category: category.id,
        difficulty,
        usageCount: 1, // First usage when caching
        createdAt: Date.now(),
        lastUsedAt: Date.now()
      };

      await AsyncStorage.setItem(cacheKey, JSON.stringify(cachedData));
      console.log(`Cached ${questions.length} questions for ${category.name} (${difficulty})`);

    } catch (error) {
      console.error('Error caching questions:', error);
    }
  }

  /**
   * Removes cached questions for specific parameters
   */
  static async removeCachedQuestions(
    category: TechCategory,
    difficulty: string,
    count: number
  ): Promise<void> {
    try {
      const cacheKey = this.generateCacheKey({
        category: category.id,
        difficulty,
        count
      });

      await AsyncStorage.removeItem(cacheKey);
      console.log(`Removed cached questions for ${category.name} (${difficulty})`);

    } catch (error) {
      console.error('Error removing cached questions:', error);
    }
  }

  /**
   * Clears all cached questions
   */
  static async clearAllCache(): Promise<void> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter(key => key.startsWith(this.CACHE_PREFIX));
      
      if (cacheKeys.length > 0) {
        await AsyncStorage.multiRemove(cacheKeys);
        console.log(`Cleared ${cacheKeys.length} cached question sets`);
      }

    } catch (error) {
      console.error('Error clearing question cache:', error);
    }
  }

  /**
   * Gets cache statistics for debugging/monitoring
   */
  static async getCacheStats(): Promise<{
    totalCachedSets: number;
    cacheKeys: string[];
    totalSizeBytes: number;
  }> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter(key => key.startsWith(this.CACHE_PREFIX));
      
      let totalSizeBytes = 0;
      for (const key of cacheKeys) {
        const data = await AsyncStorage.getItem(key);
        if (data) {
          totalSizeBytes += new Blob([data]).size;
        }
      }

      return {
        totalCachedSets: cacheKeys.length,
        cacheKeys,
        totalSizeBytes
      };

    } catch (error) {
      console.error('Error getting cache stats:', error);
      return {
        totalCachedSets: 0,
        cacheKeys: [],
        totalSizeBytes: 0
      };
    }
  }

  /**
   * Force refresh cached questions (removes current cache)
   */
  static async forceRefreshQuestions(
    category: TechCategory,
    difficulty: string,
    count: number
  ): Promise<void> {
    await this.removeCachedQuestions(category, difficulty, count);
    console.log(`Forced refresh for ${category.name} (${difficulty}) questions`);
  }
}

export default QuestionCacheService;