import {
  Box,
  Typography,
  Button,
  Paper,
  Chip,
  CircularProgress,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import React from 'react';

interface DateSelectorProps {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (start: Date | null, end: Date | null) => void;
  onFetchData: () => void;
  loading: boolean;
  disabled: boolean;
}

const DateSelector: React.FC<DateSelectorProps> = ({
  startDate,
  endDate,
  onChange,
  onFetchData,
  loading,
  disabled,
}) => {
  // Suggested date range for OpenRA repository
  const useSuggestedDates = () => {
    onChange(new Date('2023-01-01'), new Date('2025-08-15'));
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Paper
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 3,
          p: 3,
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
        <Box position='relative' zIndex={1}>
          {/* Header */}
          <Box display='flex' alignItems='center' gap={1} mb={2.5}>
            <CalendarMonthIcon sx={{ color: 'white', fontSize: 28 }} />
            <Typography
              variant='h6'
              sx={{
                color: 'white',
                fontWeight: 600,
                letterSpacing: '0.5px',
              }}
            >
              Select Date Range
            </Typography>
          </Box>

          {/* All Controls in One Row - Centered */}
          <Box
            display='flex'
            gap={1.5}
            alignItems='center'
            flexWrap='wrap'
            justifyContent='center'
            mb={2}
          >
            <DatePicker
              label='Start Date'
              value={startDate}
              onChange={(date: Date | null) => onChange(date, endDate)}
              slotProps={{
                textField: {
                  size: 'small',
                  sx: {
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: 'white',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                      },
                      '&.Mui-focused': {
                        backgroundColor: 'white',
                        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: 'rgba(0, 0, 0, 0.6)',
                      fontWeight: 500,
                    },
                  },
                },
              }}
            />

            <ArrowForwardIcon
              sx={{
                color: 'white',
                fontSize: 24,
                opacity: 0.8,
                display: { xs: 'none', md: 'block' },
              }}
            />

            <DatePicker
              label='End Date'
              value={endDate}
              onChange={(date: Date | null) => onChange(startDate, date)}
              slotProps={{
                textField: {
                  size: 'small',
                  sx: {
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: 'white',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                      },
                      '&.Mui-focused': {
                        backgroundColor: 'white',
                        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: 'rgba(0, 0, 0, 0.6)',
                      fontWeight: 500,
                    },
                  },
                },
              }}
            />
            <Button
              variant='contained'
              size='medium'
              onClick={useSuggestedDates}
              startIcon={<AutoAwesomeIcon />}
              sx={{
                minWidth: 180,
                background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
                color: 'white',
                borderRadius: 2,
                px: 2.5,
                py: 1,
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '0.9rem',
                boxShadow: '0 3px 10px rgba(254, 107, 139, 0.4)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 0,
                  height: 0,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.3)',
                  transform: 'translate(-50%, -50%)',
                  transition: 'width 0.6s, height 0.6s',
                },
                '&:hover': {
                  background:
                    'linear-gradient(45deg, #FF8E53 30%, #FE6B8B 90%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 5px 15px rgba(254, 107, 139, 0.5)',
                },
                '&:hover::before': {
                  width: '300px',
                  height: '300px',
                },
              }}
            >
              Use Sample Dates
            </Button>

            <Button
              variant='contained'
              size='medium'
              onClick={onFetchData}
              disabled={loading || disabled}
              startIcon={
                loading ? (
                  <CircularProgress size={18} sx={{ color: 'white' }} />
                ) : (
                  <RocketLaunchIcon />
                )
              }
              sx={{
                minWidth: 180,
                background: loading
                  ? 'linear-gradient(45deg, #9E9E9E 30%, #757575 90%)'
                  : 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                color: 'white',
                borderRadius: 2,
                px: 3,
                py: 1,
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '0.95rem',
                letterSpacing: '0.3px',
                boxShadow: loading
                  ? '0 2px 6px rgba(0, 0, 0, 0.2)'
                  : '0 3px 10px rgba(33, 150, 243, 0.4)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 0,
                  height: 0,
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.3)',
                  transform: 'translate(-50%, -50%)',
                  transition: 'width 0.6s, height 0.6s',
                },
                '&:hover': {
                  background: loading
                    ? 'linear-gradient(45deg, #9E9E9E 30%, #757575 90%)'
                    : 'linear-gradient(45deg, #21CBF3 30%, #2196F3 90%)',
                  transform: loading ? 'none' : 'translateY(-2px)',
                  boxShadow: loading
                    ? '0 2px 6px rgba(0, 0, 0, 0.2)'
                    : '0 6px 20px rgba(33, 150, 243, 0.5)',
                },
                '&:hover::before': {
                  width: '300px',
                  height: '300px',
                },
                '&:active': {
                  transform: loading ? 'none' : 'translateY(-1px)',
                },
                '&.Mui-disabled': {
                  background:
                    'linear-gradient(45deg, #BDBDBD 30%, #9E9E9E 90%)',
                  color: 'rgba(255, 255, 255, 0.7)',
                  boxShadow: 'none',
                },
              }}
            >
              <Box
                component='span'
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                {loading ? 'Fetching...' : 'Fetch Data'}
                {!loading && <CloudDownloadIcon sx={{ fontSize: 18 }} />}
              </Box>
            </Button>
          </Box>

          {/* Tip Section - Centered */}
          <Box
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: 2,
              p: 1.5,
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <Box
              display='flex'
              alignItems='center'
              justifyContent='center'
              gap={1}
              flexWrap='wrap'
            >
              <TipsAndUpdatesIcon sx={{ color: '#FFD700', fontSize: 22 }} />
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                }}
              >
                <Typography
                  component='span'
                  variant='body2'
                  sx={{
                    color: '#000000',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textShadow: '0 1px 1px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  Try dates
                </Typography>
                <Chip
                  label='2023-01-01'
                  size='small'
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    color: '#667eea',
                    fontWeight: 700,
                    height: 26,
                    fontSize: '0.85rem',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                />
                <Typography
                  component='span'
                  variant='body2'
                  sx={{
                    color: '#000000',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textShadow: '0 1px 1px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  to
                </Typography>
                <Chip
                  label='2025-08-15'
                  size='small'
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    color: '#667eea',
                    fontWeight: 700,
                    height: 26,
                    fontSize: '0.85rem',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                />
                <Typography
                  component='span'
                  variant='body2'
                  sx={{
                    color: '#000000',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    textShadow: '0 1px 1px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  for OpenRA repository data
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
    </LocalizationProvider>
  );
};

export default DateSelector;
