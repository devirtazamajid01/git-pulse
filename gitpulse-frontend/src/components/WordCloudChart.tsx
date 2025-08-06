import React, { memo, useState } from 'react';
import { CardContent, Typography, Box, Paper } from '@mui/material';
import { Wordcloud } from '@visx/wordcloud';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';

export interface WordCloudDatum {
  text: string;
  value: number;
}

interface WordCloudChartProps {
  data: WordCloudDatum[];
}

// Beautiful gradient colors for words
const colors = [
  '#667eea', // Purple
  '#764ba2', // Deep Purple
  '#f093fb', // Pink
  '#4facfe', // Light Blue
  '#00f2fe', // Cyan
  '#43e97b', // Green
  '#38f9d7', // Teal
  '#fa709a', // Rose
  '#fee140', // Yellow
  '#30cfd0', // Turquoise
];

const WordCloudChartComponent: React.FC<WordCloudChartProps> = ({ data }) => {
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);

  // Get color based on word index with gradient effect
  const getColor = (word: string, index: number) => {
    if (hoveredWord === word) {
      return '#FF6B6B'; // Highlight color on hover
    }
    return colors[index % colors.length];
  };

  // Get font size with better scaling
  const getFontSize = (w: WordCloudDatum) => {
    return Math.max(14, Math.min(60, 14 + w.value * 3));
  };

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
      <CardContent sx={{ position: 'relative', zIndex: 1, p: 3 }}>
        {/* Header */}
        <Box display='flex' alignItems='center' gap={1.5} mb={3}>
          <CloudQueueIcon sx={{ color: 'white', fontSize: 32 }} />
          <Typography
            variant='h5'
            sx={{
              color: 'white',
              fontWeight: 700,
              letterSpacing: '0.5px',
            }}
          >
            Commit Message Word Cloud
          </Typography>
          <ChatBubbleOutlineIcon
            sx={{ color: 'white', fontSize: 28, ml: 'auto' }}
          />
        </Box>

        {/* Word Cloud Container */}
        <Box
          sx={{
            width: '100%',
            height: 450,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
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
                'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #4facfe)',
              opacity: 0.1,
              zIndex: 0,
            },
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Wordcloud
              words={data}
              width={800}
              height={450}
              fontSize={getFontSize}
              font={'Inter, system-ui, -apple-system, sans-serif'}
              spiral='archimedean'
              padding={4}
              rotate={0}
            >
              {(cloudWords) =>
                cloudWords.map((word, i) => {
                  const wordText = word.text || '';
                  return (
                    <text
                      key={wordText}
                      textAnchor='middle'
                      transform={`translate(${word.x}, ${word.y}) rotate(0)`}
                      fontSize={word.size}
                      fontFamily='Inter, system-ui, -apple-system, sans-serif'
                      fontWeight={600}
                      fill={getColor(wordText, i)}
                      style={{
                        cursor: 'pointer',
                        userSelect: 'none',
                        transition: 'all 0.3s ease',
                        filter:
                          hoveredWord === wordText
                            ? 'drop-shadow(0 4px 8px rgba(255, 107, 107, 0.4))'
                            : 'none',
                      }}
                      onMouseEnter={() => setHoveredWord(wordText)}
                      onMouseLeave={() => setHoveredWord(null)}
                    >
                      {wordText}
                    </text>
                  );
                })
              }
            </Wordcloud>
          </Box>
        </Box>

        {/* Footer Info */}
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
            📊 Total Words: <strong>{data.length}</strong> | Hover over words to
            highlight
          </Typography>
        </Box>
      </CardContent>
    </Paper>
  );
};

// Use React.memo to prevent unnecessary re-renders
const WordCloudChart = memo(WordCloudChartComponent);

export default WordCloudChart;
