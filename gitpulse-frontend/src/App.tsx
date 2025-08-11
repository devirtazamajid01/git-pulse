import { Container, CssBaseline, Box, Paper } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import DateSelector from './components/DateSelector';
import HighDeviationCommitsTable from './components/HighDeviationCommitsTable';
import TimelineChart from './components/TimelineChart';
import WordCloudChart from './components/WordCloudChart';
import LoaderOverlay from './components/LoaderOverlay';
import ErrorBoundary from './components/ErrorBoundary';
import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import './App.css';
import type { MetricType } from './types/api';
import type { CommitDeviation } from './types/CommitDeviation';
import { useGitHubAnalytics } from './hooks/useGitHubAnalytics';
import { showSuccessToast, showErrorToast } from './utils/toast';

function App() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  // Table pagination state
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  // Chart filters
  const [metricType, setMetricType] = useState<MetricType>('commits');
  const [author, setAuthor] = useState<string>('');

  // Use our custom hook for data fetching
  const {
    commits: apiCommits,
    authors,
    timelineData,
    wordCloudData,
    loading,
    error,
    fetchData,
    clearError,
    hasData,
  } = useGitHubAnalytics({
    startDate,
    endDate,
    metricType,
    author,
    autoFetch: false, // Manual fetch only
  });

  // Transform API commits to table format
  const commits = useMemo<CommitDeviation[]>(() => {
    return apiCommits.map((commit) => ({
      sha: commit.sha,
      title: commit.message,
      author: commit.author,
      date: commit.committedDate,
      totalChanges: commit.totalChanges,
    }));
  }, [apiCommits]);

  // Auto-refetch when metric type or author changes (if we already have data)
  // Use a ref to prevent fetching on initial render
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    if (hasData && startDate && endDate) {
      void fetchData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metricType, author]);

  const handlePageChange = (newPage: number, newPageSize: number) => {
    setPage(newPage);
    setPageSize(newPageSize);
  };

  const handleFetchData = useCallback(async () => {
    if (!startDate || !endDate) {
      showErrorToast('Please select both start and end dates');
      return;
    }

    clearError();

    try {
      await fetchData();
      showSuccessToast('Analytics data loaded successfully!');
    } catch {
      showErrorToast(error || 'Failed to fetch analytics data');
    }
  }, [fetchData, startDate, endDate, error, clearError]);

  const handleDateChange = (start: Date | null, end: Date | null) => {
    setStartDate(start);
    setEndDate(end);
    // Clear error when dates change
    if (error) clearError();
  };

  const handleMetricTypeChange = (newMetricType: MetricType) => {
    setMetricType(newMetricType);
  };

  const handleAuthorChange = (newAuthor: string) => {
    setAuthor(newAuthor);
  };

  return (
    <ErrorBoundary>
      <Toaster />
      <LoaderOverlay open={loading} />
      <CssBaseline />
      <Container maxWidth={false} disableGutters sx={{ px: 0, py: 0 }}>
        <Paper
          elevation={3}
          sx={{ p: { xs: 2, md: 3 }, width: '100%', mx: 0, borderRadius: 0 }}
        >
          {/* Header */}
          <div className='gitpulse-header'>
            <img
              src='/gitpulse.webp'
              alt='GitPulse Logo'
              className='gitpulse-logo'
            />
            <div className='gitpulse-title'>GitPulse</div>
          </div>

          {/* Date Selection Section */}
          <Box mb={3}>
            <DateSelector
              startDate={startDate}
              endDate={endDate}
              onChange={handleDateChange}
              onFetchData={handleFetchData}
              loading={loading}
              disabled={!startDate || !endDate}
            />
          </Box>

          {/* High Deviation Commits Table */}
          <Box mb={4}>
            <HighDeviationCommitsTable
              data={commits}
              loading={loading}
              page={page}
              pageSize={pageSize}
              rowCount={commits.length}
              onPageChange={handlePageChange}
            />
          </Box>

          {/* Timeline Chart */}
          <Box mb={4}>
            <TimelineChart
              data={timelineData}
              metricType={metricType}
              author={author}
              onMetricTypeChange={handleMetricTypeChange}
              onAuthorChange={handleAuthorChange}
              authors={authors}
            />
          </Box>

          {/* Word Cloud */}
          <Box mb={2}>
            <WordCloudChart data={wordCloudData} />
          </Box>
        </Paper>
      </Container>
    </ErrorBoundary>
  );
}

export default App;
