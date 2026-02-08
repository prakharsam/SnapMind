# Snapmind Project TODO

## Core Features

### Navigation & UI Structure
- [x] Set up tab bar navigation (Home, Screenshots, Settings)
- [x] Create ScreenContainer wrappers for all screens
- [x] Implement tab icons and mappings

### Home Screen (Dashboard)
- [x] Design and implement dashboard layout
- [x] Create daily summary cards component
- [x] Add floating action button (FAB) for screenshot capture
- [x] Implement category icons and styling
- [x] Display screenshot count per category
- [x] Add tap-to-expand summary card functionality

### Screenshot Capture
- [x] Implement image picker (gallery selection)
- [x] Implement camera capture (if available)
- [x] Create category selector UI (5 categories with icons)
- [x] Add image preview in capture screen
- [x] Implement Save/Cancel buttons with loading state
- [x] Add success/error toast notifications

### Screenshot List Screen
- [x] Create FlatList for all screenshots
- [x] Implement category filter dropdown
- [x] Add thumbnail display with metadata
- [ ] Implement pull-to-refresh functionality
- [x] Add swipe-to-delete with confirmation
- [ ] Implement tap-to-detail navigation

### Screenshot Detail Screen
- [ ] Implement full-screen image viewer
- [ ] Add pinch-to-zoom functionality
- [ ] Display category badge and metadata
- [ ] Create Share button (system share sheet)
- [ ] Implement Delete button with confirmation
- [ ] Add Copy Text button (for extracted text)

### Daily Summary Screen
- [x] Create tab/segmented control for categories
- [x] Implement AI summary display layout
- [x] Add action items list component
- [ ] Create related screenshots carousel
- [x] Implement refresh button for summary regeneration
- [ ] Add timestamp of last update

### Settings Screen
- [x] Create app info section
- [x] Implement notification toggle
- [ ] Add summary time picker
- [ ] Create theme selector (Light/Dark/Auto)
- [ ] Implement Export Data button
- [x] Add Delete All Screenshots with confirmation
- [x] Add links to Privacy Policy and Terms of Service

## Firebase Integration

### Cloud Sync
- [ ] Set up Firebase project configuration
- [ ] Implement Firestore database schema
- [ ] Create screenshot document model
- [ ] Implement Firebase Storage for images
- [ ] Add authentication (anonymous or email-based)
- [ ] Implement data sync on app launch
- [ ] Add offline-first caching with AsyncStorage

### Data Persistence
- [ ] Design Firestore collection structure
- [ ] Implement screenshot upload to Firebase Storage
- [ ] Create local cache with AsyncStorage
- [ ] Implement sync status indicator
- [ ] Add conflict resolution for offline edits

## AI Integration

### OCR Text Extraction
- [ ] Integrate OCR library (placeholder for now)
- [ ] Implement text extraction from screenshots
- [ ] Display extracted text in detail view
- [ ] Add Copy Text functionality
- [ ] Handle OCR errors gracefully

### GPT-4 Daily Summaries
- [x] Set up API integration with backend
- [x] Create summary generation endpoint
- [ ] Implement daily summary scheduling
- [x] Display summaries by category
- [x] Add action items extraction from content
- [x] Implement refresh/regenerate functionality
- [ ] Cache summaries with timestamps

## State Management & Data Flow

### Local State
- [ ] Implement category selection state
- [ ] Create screenshot list state management
- [ ] Add filter state for screenshot list
- [ ] Implement theme/settings state with persistence

### Global State
- [ ] Create context for user data
- [ ] Implement sync status context
- [ ] Add notification preferences context
- [ ] Create summary data context

## Testing & Validation

### Unit Tests
- [ ] Test category selection logic
- [ ] Test data filtering functions
- [ ] Test date/time formatting
- [ ] Test state management

### Integration Tests
- [ ] Test screenshot capture flow end-to-end
- [ ] Test Firebase sync functionality
- [ ] Test summary generation and display
- [ ] Test offline functionality

### Manual Testing
- [ ] Test on iOS device
- [ ] Test on Android device
- [ ] Test dark mode switching
- [ ] Test with various image sizes
- [ ] Test network connectivity changes
- [ ] Test app background/foreground transitions

## Branding & Polish

### App Branding
- [ ] Generate custom app logo
- [ ] Update app.config.ts with branding
- [ ] Create splash screen design
- [ ] Set app name and slug
- [ ] Configure app icons for iOS and Android

### UI Polish
- [ ] Implement haptic feedback for interactions
- [ ] Add loading states and animations
- [ ] Create error boundary components
- [ ] Implement empty state screens
- [ ] Add transition animations between screens
- [ ] Optimize color scheme and typography

## Documentation

- [ ] Create user onboarding guide
- [ ] Document API integration steps
- [ ] Add setup instructions for Firebase
- [ ] Create developer README
- [ ] Document component architecture
- [ ] Add code comments for complex logic

## Future Enhancements

- [ ] Auto-detect screenshots without manual capture
- [ ] Multi-format support (PDFs, links, articles)
- [ ] Weekly/monthly summaries
- [ ] Progress tracking across categories
- [ ] Advanced action items extraction
- [ ] Social sharing of insights
- [ ] Collaborative features
- [ ] Custom category creation
