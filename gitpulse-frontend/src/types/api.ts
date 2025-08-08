// API Response Types for GitPulse Backend

// Base error response
export interface ApiError {
  error: string;
  field?: string;
  details?: Record<string, unknown>;
  status_code?: number;
  type?: string;
  backtrace?: string[];
}

// Unique Authors Response
export interface UniqueAuthorsResponse {
  authors: string[];
}

// Commit data from API
export interface ApiCommit {
  sha: string;
  message: string;
  author: string;
  date: string;
  committedDate: string;
  totalChanges: number;
}

// Significant Commits Response
export type SignificantCommitsResponse = ApiCommit[];

// Metric types
export type MetricType =
  | 'commits'
  | 'additions'
  | 'deletions'
  | 'total_changes';

// Timeline data point
export interface TimelineDataPoint {
  day: string; // 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'
  value: number;
}

// Commit Metrics Response
export type CommitMetricsResponse = TimelineDataPoint[];

// Word frequency data
export interface WordFrequencies {
  [word: string]: number;
}

// Message Word Frequency Response
export interface MessageWordFrequencyResponse {
  frequencies: WordFrequencies;
}

// API Request Parameters
export interface DateRangeParams {
  from: string; // YYYY-MM-DD format
  to: string; // YYYY-MM-DD format
}

export interface CommitMetricsParams extends DateRangeParams {
  metric_type: MetricType;
  author?: string;
}

// Axios response wrapper
export interface ApiResponse<T> {
  data: T;
  status: number;
  statusText: string;
}
