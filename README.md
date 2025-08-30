# User Directory


## Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── UserCard.tsx    # User display card
│   ├── FilterPanel.tsx # Search and filter controls
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── hooks/              # Custom React hooks
│   ├── useUsers.ts     # API data fetching
│   ├── useUserFilters.ts # Filter logic
│   └── useDebounce.ts  # Performance optimization
├── types/              # TypeScript interfaces
│   └── user.ts        # User data models
├── lib/               # Utility functions
│   └── utils.ts       # Helper functions
└── App.tsx           # Main application component
```

## API Integration

The application fetches user data from the JSONPlaceholder API:
- **Endpoint**: `https://jsonplaceholder.typicode.com/users`
- **Data**: 10 sample users with complete profile information
- **Error Handling**: Comprehensive error states with retry functionality

## Performance Features

- **Debounced Search**: 300ms delay prevents excessive API calls
- **Memoized Filters**: Optimized dropdown options generation
- **Skeleton Loading**: Provides visual feedback during data loading
- **Optimistic UI**: Immediate filter responses with debounced backend sync

## Build Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint