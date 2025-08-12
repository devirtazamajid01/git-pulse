import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import type {
  GridColDef,
  GridRenderCellParams,
  GridPaginationModel,
} from '@mui/x-data-grid';
import {
  Box,
  Typography,
  Link,
  CircularProgress,
  Paper,
  Chip,
} from '@mui/material';
import TableRowsIcon from '@mui/icons-material/TableRows';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import type { CommitDeviation } from '../types/CommitDeviation';

interface HighDeviationCommitsTableProps {
  data: CommitDeviation[];
  loading: boolean;
  page: number;
  pageSize: number;
  rowCount: number;
  onPageChange: (page: number, pageSize: number) => void;
}

const columns: GridColDef<CommitDeviation>[] = [
  {
    field: 'sha',
    headerName: 'SHA',
    minWidth: 120,
    flex: 1,
    renderCell: (params: GridRenderCellParams<CommitDeviation, string>) => (
      <Link
        href={`https://github.com/OpenRA/OpenRA/commit/${params.value}`}
        target='_blank'
        rel='noopener noreferrer'
        underline='hover'
      >
        {params.value?.slice(0, 7)}
      </Link>
    ),
  },
  {
    field: 'title',
    headerName: 'Title',
    minWidth: 250,
    flex: 2,
  },
  {
    field: 'author',
    headerName: 'Author',
    minWidth: 120,
    flex: 1,
  },
  {
    field: 'date',
    headerName: 'Date',
    minWidth: 140,
    flex: 1,
    renderCell: (params: GridRenderCellParams<CommitDeviation, string>) => {
      const row = (params && params.row) as Partial<CommitDeviation> &
        Record<string, unknown>;
      const r = row || {};
      const committedDate = (r as Record<string, unknown>)['committedDate'] as
        | string
        | undefined;
      const committed_date = (r as Record<string, unknown>)[
        'committed_date'
      ] as string | undefined;
      const timestamp = (r as Record<string, unknown>)['timestamp'] as
        | string
        | undefined;
      const raw: unknown =
        r.date || committedDate || committed_date || timestamp;
      if (typeof raw !== 'string' || raw.trim() === '') return '—';
      const d = new Date(raw);
      return isNaN(d.getTime()) ? (raw as string) : d.toLocaleString();
    },
  },
  {
    field: 'totalChanges',
    headerName: 'Total Changes',
    minWidth: 120,
    flex: 1,
    type: 'number',
  },
];

const HighDeviationCommitsTable: React.FC<HighDeviationCommitsTableProps> = ({
  data,
  loading,
  page,
  pageSize,
  rowCount,
  onPageChange,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: 4,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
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
      <Box sx={{ position: 'relative', zIndex: 1, p: 3 }}>
        {/* Header Section */}
        <Box
          display='flex'
          alignItems='center'
          gap={1.5}
          mb={3}
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 2,
            p: 2,
            border: '2px solid rgba(102, 126, 234, 0.3)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <TrendingUpIcon sx={{ color: '#667eea', fontSize: 32 }} />
          <Typography
            variant='h5'
            sx={{
              color: '#000000',
              fontWeight: 700,
              letterSpacing: '0.5px',
            }}
          >
            High Deviation Commits
          </Typography>
          <TableRowsIcon sx={{ color: '#667eea', fontSize: 28, ml: 'auto' }} />
          {data.length > 0 && (
            <Chip
              label={`${data.length} commits`}
              sx={{
                backgroundColor: '#667eea',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.85rem',
              }}
            />
          )}
        </Box>

        {/* Table Container */}
        <Box
          sx={{
            height: 550,
            width: '100%',
            position: 'relative',
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderRadius: 3,
            p: 2,
            boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
            border: '2px solid rgba(255, 255, 255, 0.5)',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -2,
              left: -2,
              right: -2,
              bottom: -2,
              background:
                'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #4facfe)',
              opacity: 0.08,
              zIndex: 0,
            },
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1, height: '100%' }}>
            <DataGrid
              rows={data}
              columns={columns}
              getRowId={(row) => row.sha}
              loading={loading}
              density='comfortable'
              pagination
              paginationMode='server'
              paginationModel={{ page, pageSize }}
              pageSizeOptions={[10, 25, 50]}
              rowCount={rowCount}
              onPaginationModelChange={(model: GridPaginationModel) =>
                onPageChange(model.page, model.pageSize)
              }
              disableRowSelectionOnClick
              sx={{
                backgroundColor: 'transparent',
                border: 'none',
                '& .MuiDataGrid-columnHeaders': {
                  background:
                    'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                  color: '#000000',
                  fontWeight: 700,
                  fontSize: '1rem',
                  borderRadius: 2,
                  mb: 1,
                  border: '2px solid #667eea',
                  boxShadow: '0 2px 8px rgba(102, 126, 234, 0.2)',
                  '& .MuiDataGrid-columnHeaderTitle': {
                    fontWeight: 700,
                    color: '#000000',
                  },
                  '& .MuiIconButton-root': {
                    color: '#667eea',
                  },
                  '& .MuiDataGrid-sortIcon': {
                    color: '#667eea',
                  },
                  '& .MuiDataGrid-menuIcon': {
                    color: '#667eea',
                  },
                  '& .MuiDataGrid-columnSeparator': {
                    color: 'rgba(102, 126, 234, 0.3)',
                  },
                },
                '& .MuiDataGrid-row': {
                  backgroundColor: 'white',
                  borderRadius: 1,
                  mb: 0.5,
                  transition: 'all 0.2s ease',
                  '&:nth-of-type(even)': {
                    backgroundColor: '#f8f9ff',
                  },
                  '&:hover': {
                    backgroundColor: '#e8ebff',
                    transform: 'translateX(4px)',
                    boxShadow: '0 2px 12px rgba(102, 126, 234, 0.25)',
                  },
                  '&.Mui-selected': {
                    backgroundColor: '#e3f2fd',
                  },
                },
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid rgba(102, 126, 234, 0.1)',
                  fontSize: '0.9rem',
                  color: '#1a1a1a',
                  fontWeight: 500,
                },
                '& .MuiDataGrid-footerContainer': {
                  background: 'linear-gradient(135deg, #f8f9ff 0%, #fff 100%)',
                  borderTop: '2px solid rgba(102, 126, 234, 0.2)',
                  borderRadius: '0 0 8px 8px',
                  mt: 1,
                },
                '& .MuiTablePagination-root': {
                  color: '#1a1a1a',
                  fontWeight: 600,
                },
                '& .MuiDataGrid-virtualScroller': {
                  '&::-webkit-scrollbar': {
                    width: '8px',
                    height: '8px',
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'rgba(102, 126, 234, 0.05)',
                    borderRadius: '4px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background:
                      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '4px',
                    '&:hover': {
                      background:
                        'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                    },
                  },
                },
              }}
            />
          </Box>
          {loading && (
            <Box
              position='absolute'
              top={0}
              left={0}
              width='100%'
              height='100%'
              display='flex'
              alignItems='center'
              justifyContent='center'
              bgcolor='rgba(255,255,255,0.85)'
              zIndex={2}
              borderRadius={3}
            >
              <Box textAlign='center'>
                <CircularProgress sx={{ color: '#667eea' }} size={50} />
                <Typography
                  variant='body1'
                  sx={{ mt: 2, color: '#667eea', fontWeight: 600 }}
                >
                  Loading commits...
                </Typography>
              </Box>
            </Box>
          )}
        </Box>

        {/* Footer Info */}
        {data.length > 0 && (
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
              📊 Showing commits with significant deviations in total changes |
              Total: <strong>{data.length}</strong> commits
            </Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default HighDeviationCommitsTable;
