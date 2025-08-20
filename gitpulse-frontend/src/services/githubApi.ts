import axios from 'axios';
import type { AxiosInstance, AxiosError } from 'axios';
import type {
  UniqueAuthorsResponse,
  SignificantCommitsResponse,
  CommitMetricsResponse,
  MessageWordFrequencyResponse,
  DateRangeParams,
  CommitMetricsParams,
  ApiError,
} from '../types/api';

// Create axios instance with default config
const createApiClient = (): AxiosInstance => {
  const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:3000';

  const client = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 seconds
  });

  // Response interceptor for error handling
  client.interceptors.response.use(
    (response) => {
      return response;
    },
    (error: AxiosError<ApiError>) => {
      // Transform error to a more user-friendly format
      const apiError: ApiError = {
        error:
          error.response?.data?.error ||
          error.message ||
          'An unexpected error occurred',
        field: error.response?.data?.field,
        details: error.response?.data?.details,
        status_code: error.response?.status,
      };

      return Promise.reject(apiError);
    }
  );

  return client;
};

const api = createApiClient();

// GitHub Analytics API Service
export const githubAnalyticsApi = {
  /**
   * Get unique authors within a date range
   */
  async getUniqueAuthors(
    params: DateRangeParams
  ): Promise<UniqueAuthorsResponse> {
    const response = await api.get<UniqueAuthorsResponse>(
      '/api/v1/github/analytics/unique_authors',
      { params }
    );
    return response.data;
  },

  /**
   * Get statistically significant commits (outliers)
   */
  async getSignificantCommits(
    params: DateRangeParams
  ): Promise<SignificantCommitsResponse> {
    const response = await api.get<SignificantCommitsResponse>(
      '/api/v1/github/analytics/significant_commits',
      { params }
    );
    return response.data;
  },

  /**
   * Get commit metrics aggregated by day of week
   */
  async getCommitMetrics(
    params: CommitMetricsParams
  ): Promise<CommitMetricsResponse> {
    const response = await api.get<CommitMetricsResponse>(
      '/api/v1/github/analytics/commit_metrics',
      { params }
    );
    return response.data;
  },

  /**
   * Get word frequency from commit messages
   */
  async getMessageWordFrequency(
    params: DateRangeParams
  ): Promise<MessageWordFrequencyResponse> {
    const response = await api.get<MessageWordFrequencyResponse>(
      '/api/v1/github/analytics/message_word_frequency',
      { params }
    );
    return response.data;
  },

  /**
   * Fetch all analytics data in parallel
   */
  async getAllAnalytics(
    params: DateRangeParams,
    metricType: string = 'commits',
    author?: string
  ) {
    const commitMetricsParams: CommitMetricsParams = {
      ...params,
      metric_type: metricType as any,
    };

    if (author) {
      commitMetricsParams.author = author;
    }

    const [authors, commits, metrics, wordCloud] = await Promise.all([
      this.getUniqueAuthors(params),
      this.getSignificantCommits(params),
      this.getCommitMetrics(commitMetricsParams),
      this.getMessageWordFrequency(params),
    ]);

    return {
      authors,
      commits,
      metrics,
      wordCloud,
    };
  },
};

// Export the api client for custom requests if needed
export { api };

// Error type guard
export const isApiError = (error: unknown): error is ApiError => {
  return typeof error === 'object' && error !== null && 'error' in error;
};

// Helper to format date for API (YYYY-MM-DD)
export const formatDateForApi = (date: Date | null): string => {
  if (!date) return '';
  return date.toISOString().slice(0, 10);
};

// Helper to create date range params
export const createDateRangeParams = (
  startDate: Date | null,
  endDate: Date | null
): DateRangeParams | null => {
  if (!startDate || !endDate) return null;

  return {
    from: formatDateForApi(startDate),
    to: formatDateForApi(endDate),
  };
};
