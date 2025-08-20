import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';
import {
  CardContent,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
} from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';

export type MetricType =
  | 'commits'
  | 'additions'
  | 'deletions'
  | 'total_changes';

export interface TimelineDataPoint {
  day: string; // 'Sun', 'Mon', ...
  value: number;
}

interface TimelineChartProps {
  data: TimelineDataPoint[];
  metricType: MetricType;
  author?: string;
  onMetricTypeChange: (type: MetricType) => void;
  onAuthorChange: (author: string) => void;
  authors: string[];
}

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const TimelineChart: React.FC<TimelineChartProps> = ({
  data,
  metricType,
  author,
  onMetricTypeChange,
  onAuthorChange,
  authors,
}) => {
  // Prepare chart data with all days of the week
  const chartData = React.useMemo(() => {
    return daysOfWeek.map((day) => {
      const dayData = data.find((d) => d.day === day);
      return dayData || { day, value: 0 };
    });
  }, [data]);

  // Check if we have any data at all
  const hasAnyData = data.length > 0;
  // Check if all values are zero
  const allZeros = chartData.every((d) => d.value === 0);
  const hasVisibleData = hasAnyData && !allZeros;

  // Determine what message to show
  const getMessage = () => {
    if (!hasAnyData) {
      return 'No data fetched yet. Please select dates and click "Fetch Data".';
    }
    if (allZeros && author) {
      return `No ${metricType.replace(
        '_',
        ' '
      )} found for author "${author}" in this date range. Try selecting "All Authors" or a different date range.`;
    }
    if (allZeros) {
      return `No ${metricType.replace(
        '_',
        ' '
      )} found in this date range. Try selecting a different date range (e.g., 2023-01-01 to 2025-08-15).`;
    }
    return '';
  };

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        borderRadius: 3,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
        },
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1, p: 3 }}>
        {/* Header and Filters Section */}
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 2,
            p: 2.5,
            mb: 3,
            border: '2px solid rgba(79, 172, 254, 0.3)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Box
            display='flex'
            justifyContent='space-between'
            alignItems='center'
            flexWrap='wrap'
            gap={2}
          >
            <Box display='flex' alignItems='center' gap={1.5}>
              <BarChartIcon sx={{ color: '#4facfe', fontSize: 28 }} />
              <Typography
                variant='h6'
                sx={{
                  color: '#000000',
                  fontWeight: 700,
                }}
              >
                Activity by Day of Week
              </Typography>
            </Box>

            <Box display='flex' gap={2} flexWrap='wrap'>
              <FormControl size='small' sx={{ minWidth: 160 }}>
                <InputLabel id='metric-type-label'>Metric</InputLabel>
                <Select
                  labelId='metric-type-label'
                  value={metricType}
                  label='Metric'
                  onChange={(e) =>
                    onMetricTypeChange(e.target.value as MetricType)
                  }
                  sx={{
                    backgroundColor: 'white',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(79, 172, 254, 0.5)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4facfe',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4facfe',
                    },
                  }}
                >
                  <MenuItem value='commits'>Commits</MenuItem>
                  <MenuItem value='additions'>Additions</MenuItem>
                  <MenuItem value='deletions'>Deletions</MenuItem>
                  <MenuItem value='total_changes'>Total Changes</MenuItem>
                </Select>
              </FormControl>

              <FormControl size='small' sx={{ minWidth: 160 }}>
                <InputLabel id='author-label'>Author</InputLabel>
                <Select
                  labelId='author-label'
                  value={author || ''}
                  label='Author'
                  onChange={(e) => onAuthorChange(e.target.value)}
                  displayEmpty
                  sx={{
                    backgroundColor: 'white',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(79, 172, 254, 0.5)',
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4facfe',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#4facfe',
                    },
                  }}
                >
                  <MenuItem value=''>All Authors</MenuItem>
                  {authors.map((a) => (
                    <MenuItem key={a} value={a}>
                      {a}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Box>
        </Box>

        {/* Empty State */}
        {!hasVisibleData && (
          <Box
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              height: 400,
              p: 4,
              textAlign: 'center',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <BarChartIcon
              sx={{ fontSize: 80, color: '#4facfe', opacity: 0.3, mb: 2 }}
            />
            <Typography variant='h6' color='text.secondary' gutterBottom>
              {getMessage()}
            </Typography>
            {allZeros && hasAnyData && (
              <Typography variant='body2' color='text.secondary' sx={{ mt: 1 }}>
                💡 Tip: Try dates 2023-01-01 to 2025-08-15 for OpenRA repository
                data
              </Typography>
            )}
          </Box>
        )}

        {/* Chart Container */}
        {hasVisibleData && (
          <Box
            sx={{
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 3,
              p: 3,
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -2,
                left: -2,
                right: -2,
                bottom: -2,
                background:
                  'linear-gradient(45deg, #4facfe, #00f2fe, #43e97b, #38f9d7)',
                opacity: 0.1,
                zIndex: 0,
              },
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <ResponsiveContainer width='100%' height={400}>
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient
                      id='barGradient'
                      x1='0'
                      y1='0'
                      x2='0'
                      y2='1'
                    >
                      <stop offset='0%' stopColor='#4facfe' stopOpacity={0.9} />
                      <stop
                        offset='100%'
                        stopColor='#00f2fe'
                        stopOpacity={0.6}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray='3 3'
                    stroke='#e0e0e0'
                    opacity={0.5}
                  />
                  <XAxis
                    dataKey='day'
                    tick={{ fill: '#555', fontSize: 12, fontWeight: 600 }}
                    axisLine={{ stroke: '#d0d0d0', strokeWidth: 2 }}
                    tickLine={{ stroke: '#d0d0d0' }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: '#555', fontSize: 12, fontWeight: 600 }}
                    axisLine={{ stroke: '#d0d0d0', strokeWidth: 2 }}
                    tickLine={{ stroke: '#d0d0d0' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '2px solid #4facfe',
                      borderRadius: '12px',
                      padding: '12px',
                      boxShadow: '0 4px 12px rgba(79, 172, 254, 0.3)',
                    }}
                    labelStyle={{
                      fontWeight: 700,
                      color: '#333',
                      marginBottom: 4,
                    }}
                    itemStyle={{ color: '#4facfe', fontWeight: 600 }}
                  />
                  <Legend
                    wrapperStyle={{
                      paddingTop: '20px',
                      fontWeight: 600,
                    }}
                  />
                  <Bar
                    dataKey='value'
                    name={metricType.replace('_', ' ').toUpperCase()}
                    fill='url(#barGradient)'
                    stroke='#4facfe'
                    strokeWidth={2}
                    radius={[8, 8, 0, 0]}
                    isAnimationActive={false}
                    minPointSize={5}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Box>
        )}

        {/* Footer Info */}
        {hasVisibleData && (
          <Box
            sx={{
              mt: 2,
              p: 1.5,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderRadius: 2,
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Typography
              variant='body2'
              sx={{
                color: '#000000',
                textAlign: 'center',
                fontWeight: 600,
                fontSize: '0.85rem',
              }}
            >
              📊 Total Days: <strong>7</strong> |{' '}
              {author ? `Author: ${author}` : 'All Authors'} | Metric:{' '}
              <strong>{metricType.replace('_', ' ').toUpperCase()}</strong>
            </Typography>
          </Box>
        )}
      </CardContent>
    </Paper>
  );
};

export default TimelineChart;
