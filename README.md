# GitPulse

Actionable GitHub analytics – from commit activity to message insights – in a clean, modern UI.

Monorepo structure:

- `gitpulse-backend/` Ruby on Rails API that queries the GitHub GraphQL API
- `gitpulse-frontend/` React + Vite + TypeScript frontend (MUI, Recharts, VisX)

---

## ✨ Features

### Analytics

- Unique author discovery for any date range
- Significant commits detection (Z-score outliers by total changes)
- Weekday activity metrics for commits/additions/deletions/total changes
- Commit message word‑cloud (stop‑words filtered)

### User Experience

- **Beautiful Modern UI** with gradient themes and glassmorphism
- **Fast, Responsive** design that works on all devices
- **Toast Notifications** for instant user feedback
- **Error Boundaries** for graceful error handling
- **Real-time Validation** with helpful error messages
- **Interactive Charts** with hover effects and animations
- **Quick Actions** like "Use Sample Dates" button
- **Visual Feedback** with loading states and progress indicators

### Developer Experience

- Comprehensive TypeScript types
- Custom React hooks for reusability
- Clean service layer architecture
- Proper error handling with detailed messages
- Modular, testable code

---

## Quick Start

### 1) Backend (Rails API)

Requirements: Ruby 3.2+, Bundler

**Step 1: Configure Environment Variables**

```bash
cd gitpulse-backend

# Copy the example environment file
cp .env.example .env

# Edit .env and add your GitHub credentials:
# GITHUB_REPO_OWNER=OpenRA
# GITHUB_REPO_NAME=OpenRA
# GITHUB_TOKEN=ghp_your_github_token_here
```

**How to get a GitHub Token:**

1. Go to https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name (e.g., "GitPulse")
4. Select scopes: `repo` (for private repos) or `public_repo` (for public repos only)
5. Click "Generate token" and copy it to your `.env` file

**Step 2: Install and Run**

```bash
bundle install
rails s   # http://127.0.0.1:3000
```

### 2) Frontend (Vite + React)

Requirements: Node 18+ (Node 20+ recommended for Vite 7)

**Step 1: Configure Environment (Optional)**

```bash
cd gitpulse-frontend

# Copy the example environment file
cp .env.example .env

# If your backend runs on a different URL, edit .env:
# VITE_API_BASE_URL=http://127.0.0.1:3000
```

**Step 2: Install and Run**

```bash
npm install
npm run dev   # http://127.0.0.1:5173
```

**Step 3: Access the Application**

Open your browser and navigate to: http://127.0.0.1:5173

**Try it out with sample data:**

- Use the "Use Sample Dates" button to populate with dates from the OpenRA repository
- Or select custom dates (format: YYYY-MM-DD)
- Click "Fetch Data" to load analytics

---

## Configuration

### Backend Environment Variables

Copy `.env.example` to `.env` and configure:

- **Required:**

  - `GITHUB_REPO_OWNER` – Repository owner (e.g., "OpenRA")
  - `GITHUB_REPO_NAME` – Repository name (e.g., "OpenRA")
  - `GITHUB_TOKEN` – GitHub Personal Access Token
    - Get from: https://github.com/settings/tokens
    - Scopes: `repo` (private) or `public_repo` (public)

- **Optional:**
  - `DATABASE_URL` – PostgreSQL connection (production)
  - `RAILS_ENV` – Environment (development/production/test)
  - `SECRET_KEY_BASE` – Rails secret (generate with `rails secret`)

### Frontend Environment Variables

Copy `.env.example` to `.env` (optional):

- `VITE_API_BASE_URL` – Backend URL (default: http://127.0.0.1:3000)

---

## API (summary)

Base path: `/api/v1/github/analytics`

| Endpoint                      | Query params                                                                                          | Response (shape)                                 |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `GET /unique_authors`         | `from`, `to`                                                                                          | `{ authors: string[] }`                          |
| `GET /significant_commits`    | `from`, `to`                                                                                          | `[{ sha, message, author, date, totalChanges }]` |
| `GET /commit_metrics`         | `from`, `to`, `metric_type` (`commits`\|`additions`\|`deletions`\|`total_changes`), optional `author` | `[{ day, value }]` (Sun→Sat)                     |
| `GET /message_word_frequency` | `from`, `to`                                                                                          | `{ frequencies: { [word]: count } }`             |

Notes:

- Significant commits are computed using Z‑score outliers on total changes (additions + deletions).
- Dates should be `YYYY-MM-DD` and represent an inclusive range.

---

## UI Overview

### Modern, Beautiful Interface

- **Date Range Selector**

  - Elegant gradient background with glassmorphism effects
  - Date pickers with Material UI
  - "Use Sample Dates" quick action button
  - "Fetch Data" button with loading states
  - Helpful tips for OpenRA repository dates

- **High Deviation Commits Table**

  - Purple gradient theme with professional styling
  - MUI DataGrid with server-side pagination
  - Sortable columns (SHA, Title, Author, Date, Total Changes)
  - Hover effects and smooth transitions
  - Clickable commit SHAs linking to GitHub

- **Activity by Day of Week Chart**

  - Blue-cyan gradient card design
  - Interactive bar chart (Recharts) with gradient fills
  - Metric filter: Commits, Additions, Deletions, Total Changes
  - Author filter: View all authors or specific contributors
  - Real-time data updates

- **Commit Message Word Cloud**
  - Vibrant gradient background (purple-pink)
  - Interactive word highlighting on hover
  - Stop-words filtered for meaningful insights
  - Stable positioning (no layout shifts)
  - Color-coded words for visual appeal

### Design Features

- **Gradient Themes**: Purple, blue, green, and pink gradients throughout
- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Animations**: Smooth transitions, hover effects, and loading states
- **Icons**: Material UI icons for better visual communication
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Dark Background**: Subtle grid pattern with radial gradients
- **Accessibility**: High contrast text for readability

---

## Troubleshooting

### Backend Issues

**401 "Bad credentials"**

- Verify your `GITHUB_TOKEN` is correct in `.env`
- Check token has required scopes: `repo` or `public_repo`
- Restart the Rails server after changing `.env`

**"GITHUB_REPO_OWNER is required"**

- Make sure `.env` file exists in `gitpulse-backend/`
- Check all required variables are set

**GraphQL errors: "exceeds the first limit of 100 records"**

- This is normal - the app handles pagination automatically
- Backend is configured to request 100 records per page

**SSL certificate errors (development only)**

- Add `GITHUB_SSL_VERIFY=false` to `.env` (development only!)
- Never use this in production

### Frontend Issues

**"Network Error" or "Failed to fetch"**

- Verify backend is running on http://127.0.0.1:3000
- Check CORS configuration in `gitpulse-backend/config/initializers/cors.rb`
- Verify `VITE_API_BASE_URL` in frontend `.env` if using custom URL

**Vite engine warning**

- Upgrade Node to v20+ for best Vite 7 compatibility
- Current version works with Node 18+ but may show warnings

**Empty graphs or "No data" message**

- Try the "Use Sample Dates" button (2023-01-01 to 2025-08-15)
- Verify the repository has commits in the selected date range
- Check browser console for API errors

**Word cloud keeps changing positions**

- This has been fixed in v2.1.0
- Clear browser cache and hard refresh (Cmd+Shift+R or Ctrl+Shift+F5)

### General Issues

**Port already in use**

- Backend: Change port with `rails s -p 3001`
- Frontend: Vite will automatically suggest next available port

**Module not found errors**

- Backend: Run `bundle install`
- Frontend: Run `npm install`
- Delete `node_modules` and `package-lock.json`, then reinstall

---

## 🏗️ Architecture

### Backend (Rails)

```
app/
├── controllers/
│   └── api/v1/github_analytics_controller.rb  # API endpoints with validation
├── services/
│   ├── github_analytics_service.rb            # Main orchestrator
│   ├── github_api_client.rb                   # GitHub API communication
│   ├── commit_analyzer.rb                     # Statistical analysis
│   └── data_aggregator.rb                     # Data grouping/filtering
└── errors/
    ├── github_api_error.rb                    # Custom API exceptions
    └── validation_error.rb                    # Validation exceptions
```

**Key Features:**

- Service-oriented architecture (SOA)
- Single Responsibility Principle (SRP)
- Comprehensive error handling
- 15-minute caching with Rails.cache
- Input validation on all endpoints

### Frontend (React/TypeScript)

```
src/
├── components/                      # React components
│   ├── DateSelector.tsx            # Date range picker with actions
│   ├── HighDeviationCommitsTable.tsx # Commits table with DataGrid
│   ├── TimelineChart.tsx           # Bar chart with filters
│   ├── WordCloudChart.tsx          # Interactive word cloud
│   ├── LoaderOverlay.tsx           # Loading indicator
│   └── ErrorBoundary.tsx           # Error handling component
├── hooks/
│   └── useGitHubAnalytics.ts      # Data fetching & state management
├── services/
│   └── githubApi.ts               # Axios API client with interceptors
├── types/
│   ├── api.ts                     # API request/response types
│   └── CommitDeviation.ts         # Commit data types
└── utils/
    └── toast.ts                   # Toast notification helpers
```

**Key Features:**

- **Custom Hooks**: Reusable data fetching logic
- **Type Safety**: Comprehensive TypeScript types for all API calls
- **Error Handling**: Error boundaries and user-friendly messages
- **Service Layer**: Clean separation of API communication
- **Modern UI**: Material UI components with custom styling
- **Toast Notifications**: Success and error feedback

---

---

## Scripts

Frontend:

- `npm run dev` – start Vite dev server
- `npm run build` – type‑check and build
- `npm run preview` – preview production build
- `npm run lint` – run ESLint

Backend:

- `rails s` – start Rails API
- `rails console` – open Rails console
- `rails routes` – view all API routes

---

## 🚀 Deployment

### Backend

- Supports Heroku, Railway, Render, or any Ruby platform
- Requires: Ruby 3.2+, Rails 7.1+
- Environment variables must be set

### Frontend

- Supports Vercel, Netlify, or any static hosting
- Build with `npm run build`
- Requires: Node 20+

---

## 📊 Performance

- **Backend Caching**: 15-minute Rails.cache reduces API calls by ~80%
- **Parallel Fetching**: All analytics endpoints called simultaneously
- **Response Time**: Cached queries respond instantly
- **Optimized Rendering**: React.memo and useMemo for efficient re-renders
- **Fast Build**: Vite for lightning-fast development and builds

---

## 🔐 Security

- Environment variables for sensitive data
- CORS configuration for frontend
- Input validation on all endpoints
- Error messages don't leak sensitive info (production)
- SSL verification enforced (disable only in dev)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

---

## License

MIT

---

**Made with ❤️ for better GitHub insights**
