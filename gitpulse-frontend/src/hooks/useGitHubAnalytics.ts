import { useState, useCallback, useEffect } from 'react';
import {
  githubAnalyticsApi,
  isApiError,
  createDateRangeParams,
} from '../services/githubApi';
import type { ApiCommit, MetricType, TimelineDataPoint } from '../types/api';
import type { WordCloudDatum } from '../components/WordCloudChart';

interface GitHubAnalyticsState {
  commits: ApiCommit[];
  authors: string[];
  timelineData: TimelineDataPoint[];
  wordCloudData: WordCloudDatum[];
  loading: boolean;
  error: string | null;
}

interface UseGitHubAnalyticsOptions {
  startDate: Date | null;
  endDate: Date | null;
  metricType: MetricType;
  author: string;
  autoFetch?: boolean;
}

/**
 * Custom hook for managing GitHub analytics data fetching and state
 */
export function useGitHubAnalytics({
  startDate,
  endDate,
  metricType,
  author,
  autoFetch = false,
}: UseGitHubAnalyticsOptions) {
  const [state, setState] = useState<GitHubAnalyticsState>({
    commits: [],
    authors: [],
    timelineData: [],
    wordCloudData: [],
    loading: false,
    error: null,
  });

  const fetchData = useCallback(async () => {
    const dateParams = createDateRangeParams(startDate, endDate);

    if (!dateParams) {
      setState((prev) => ({
        ...prev,
        error: 'Please select both start and end dates',
      }));
      return;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const result = await githubAnalyticsApi.getAllAnalytics(
        dateParams,
        metricType,
        author || undefined
      );

      // Transform word cloud data
      const wordCloudArray: WordCloudDatum[] = Object.entries(
        result.wordCloud.frequencies
      ).map(([text, value]) => ({ text, value }));

      setState({
        commits: result.commits,
        authors: result.authors.authors,
        timelineData: result.metrics,
        wordCloudData: wordCloudArray,
        loading: false,
        error: null,
      });
    } catch (err) {
      const errorMessage = isApiError(err)
        ? err.error
        : 'Failed to fetch analytics data. Please try again.';

      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, [startDate, endDate, metricType, author]);

  // Auto-fetch when dependencies change
  useEffect(() => {
    if (autoFetch && startDate && endDate) {
      void fetchData();
    }
  }, [autoFetch, startDate, endDate, metricType, author, fetchData]);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    fetchData,
    clearError,
    hasData: state.commits.length > 0,
  };
}

/**
 * Simpler hook that only fetches on demand
 */
export function useGitHubAnalyticsFetch() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(
    async (
      startDate: Date | null,
      endDate: Date | null,
      metricType: MetricType,
      author?: string
    ) => {
      const dateParams = createDateRangeParams(startDate, endDate);

      if (!dateParams) {
        throw new Error('Invalid date range');
      }

      setLoading(true);
      setError(null);

      try {
        const result = await githubAnalyticsApi.getAllAnalytics(
          dateParams,
          metricType,
          author
        );

        return result;
      } catch (err) {
        const errorMessage = isApiError(err)
          ? err.error
          : 'Failed to fetch analytics data';

        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    fetchAnalytics,
    loading,
    error,
    clearError: () => setError(null),
  };
}
