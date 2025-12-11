# School ERP Frontend

Next.js 16 frontend for the School ERP System with TypeScript, TailwindCSS, and React Query.

## Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

Server runs on: **http://localhost:3000**

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: TanStack React Query v5
- **HTTP Client**: Axios
- **WebSocket**: STOMP over SockJS
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── globals.css        # Global styles + Tailwind
│   ├── (parent)/          # Parent role pages
│   ├── (teacher)/         # Teacher role pages
│   ├── (admin)/           # Admin role pages
│   ├── (student)/         # Student role pages
│   └── login/             # Authentication pages
├── components/            # Reusable components
│   └── ui/                # shadcn/ui components
├── hooks/                 # Custom React hooks
│   └── use-auth.ts        # Authentication hook
├── lib/                   # Library code
│   ├── api/               # API client
│   │   ├── http.ts        # Axios wrapper
│   │   └── endpoints.ts   # API endpoints
│   ├── websocket/         # WebSocket client
│   ├── react-query/       # React Query setup
│   └── utils.ts           # Utility functions
└── types/                 # TypeScript types
    └── index.ts           # Common types
```

## Features

- ✅ React Query for server state management
- ✅ Axios HTTP client with auto token refresh
- ✅ WebSocket client (STOMP) for real-time updates
- ✅ Authentication hook with JWT support
- ✅ Type-safe API endpoints
- ✅ Centralized error handling
- ✅ Path aliases (`@/*` → `src/*`)
- ✅ Environment-based configuration
- ✅ Dark mode ready
- ✅ Responsive design with TailwindCSS

## Environment Variables

Create `.env.local` for local development:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_WS_URL=http://localhost:8080/ws
```

## API Client Usage

```typescript
import { httpClient } from '@/lib/api/http';
import { API_ENDPOINTS } from '@/lib/api/endpoints';

// GET request
const users = await httpClient.get(API_ENDPOINTS.USERS.BASE);

// POST request
const user = await httpClient.post(API_ENDPOINTS.USERS.BASE, data);
```

## Authentication

```typescript
import { useAuth } from '@/hooks/use-auth';

function LoginPage() {
  const { login, user, isAuthenticated } = useAuth();
  
  const handleLogin = () => {
    login({ username: 'admin', password: 'password' });
  };
}
```

## WebSocket Usage

```typescript
import { wsClient } from '@/lib/websocket/websocket-client';

// Connect
wsClient.connect(accessToken);

// Subscribe to topic
wsClient.subscribe('/topic/notifications', (message) => {
  console.log(JSON.parse(message.body));
});

// Send message
wsClient.send('/app/message', { content: 'Hello' });
```

## React Query

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';

// Query
const { data, isLoading } = useQuery({
  queryKey: ['users'],
  queryFn: () => httpClient.get(API_ENDPOINTS.USERS.BASE),
});

// Mutation
const mutation = useMutation({
  mutationFn: (data) => httpClient.post(API_ENDPOINTS.USERS.BASE, data),
  onSuccess: () => queryClient.invalidateQueries(['users']),
});
```

## Build & Deploy

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint
```bash
npm run lint
```

## Configuration

### React Query
- Stale time: 5 minutes
- Cache time: 10 minutes
- Retry: 1 attempt
- DevTools enabled in development

### Axios
- Base URL: From `NEXT_PUBLIC_API_URL`
- Credentials: Included
- Auto token refresh on 401

### TypeScript
- Strict mode enabled
- Path aliases configured
- React JSX transform

## Next Steps

1. Create authentication pages (login, register)
2. Implement role-based layouts
3. Build dashboard components
4. Create module-specific pages
5. Add form validation
6. Implement WebSocket notifications

## Documentation

- Setup Guide: `../SETUP.md`
- API Docs: `../full-api-documentation.yaml`
- RBAC Matrix: `../rbac-matrix.md`
