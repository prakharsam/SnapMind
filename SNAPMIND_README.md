# Snapmind - AI Screenshot Insights

Transform screenshots into actionable daily insights using AI. Stop saving content. Start using it.

## Overview

Snapmind is a React Native mobile app that helps users capture, categorize, and synthesize screenshots into actionable insights. Instead of letting saved content go unused, Snapmind uses AI to extract, categorize, and summarize what you consume so you can act on it.

## Key Features

### Core Functionality

**Screenshot Capture** — Pick from gallery or take photos directly within the app. Each screenshot is automatically categorized into one of five life areas.

**Five Life Categories** — Organize screenshots by Fitness, Dating, Personal Growth, Career, or Travel. Each category gets its own dedicated dashboard view.

**Cloud Sync** — All screenshots and summaries are synced to the cloud using Manus backend storage and database, ensuring your data is always accessible.

**Daily AI Summaries** — GPT-4 powered summaries synthesize your daily screenshots into concise insights and action items for each category.

**Dashboard** — Home screen displays daily summary cards for each category, showing screenshot counts and AI-generated insights.

**Settings** — Configure notifications, manage data, and view app information.

## Project Structure

```
snapmind/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab bar navigation
│   │   ├── index.tsx             # Home dashboard screen
│   │   ├── screenshots.tsx        # Screenshots list screen
│   │   ├── summary.tsx            # Daily summary screen
│   │   └── settings.tsx           # Settings screen
│   ├── capture.tsx               # Screenshot capture screen
│   └── oauth/                    # OAuth callback handler
├── server/
│   ├── routers.ts                # tRPC API routes
│   ├── db.ts                     # Database query helpers
│   ├── storage.ts                # S3 storage helpers
│   ├── ai.ts                     # AI summary generation
│   └── _core/                    # Framework-level code
├── drizzle/
│   ├── schema.ts                 # Database schema
│   └── migrations/               # Database migrations
├── components/
│   ├── screen-container.tsx      # SafeArea wrapper
│   └── ui/                       # UI components
├── hooks/
│   ├── use-auth.ts               # Authentication hook
│   ├── use-colors.ts             # Theme colors hook
│   └── use-color-scheme.ts       # Dark mode hook
├── lib/
│   ├── trpc.ts                   # tRPC client
│   └── utils.ts                  # Utility functions
├── design.md                     # UI/UX design document
├── todo.md                       # Feature tracking
└── app.config.ts                 # Expo configuration
```

## Technology Stack

- **Frontend:** React Native 0.81, Expo SDK 54, TypeScript
- **Styling:** NativeWind (Tailwind CSS for React Native)
- **Backend:** Node.js, tRPC, Express
- **Database:** MySQL/TiDB with Drizzle ORM
- **Storage:** S3-compatible cloud storage
- **AI:** GPT-4 for summary generation
- **Authentication:** Manus OAuth

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Expo CLI
- iOS Simulator or Android Emulator (for testing)

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up database:**
   ```bash
   pnpm db:push
   ```

3. **Start development server:**
   ```bash
   pnpm dev
   ```

4. **Open in Expo Go:**
   - Scan the QR code with Expo Go app on your phone
   - Or open in web browser at `http://localhost:8081`

### Environment Variables

The app uses environment variables injected by the Manus platform:

- `DATABASE_URL` — MySQL connection string
- `JWT_SECRET` — Session signing secret
- `VITE_APP_ID` — Manus OAuth app ID
- `BUILT_IN_FORGE_API_URL` — Manus API endpoint
- `BUILT_IN_FORGE_API_KEY` — Manus API key

## User Flows

### Capture Screenshot

1. Tap the floating action button (📸) on home screen
2. Choose "Pick from Gallery" or "Take Photo"
3. Select or capture an image
4. Choose a category (Fitness, Dating, Personal Growth, Career, Travel)
5. Tap "Save Screenshot"
6. Image is uploaded to cloud storage and indexed in database

### View Daily Summary

1. Tap any category card on home screen
2. View AI-generated summary for that category
3. See extracted action items
4. Tap "Refresh Summary" to regenerate insights using latest screenshots

### Browse Screenshots

1. Tap "Screenshots" tab
2. Filter by category using the filter bar
3. View thumbnail grid of all captured screenshots
4. Long-press to delete a screenshot

### Manage Settings

1. Tap "Settings" tab
2. Toggle daily notifications
3. View app information
4. Access privacy policy and terms of service

## API Endpoints

### Screenshots

- `screenshots.list` — Get all screenshots for user
- `screenshots.byCategory` — Get screenshots filtered by category
- `screenshots.create` — Upload and create new screenshot
- `screenshots.delete` — Delete a screenshot

### Summaries

- `summaries.byDate` — Get all summaries for a date
- `summaries.get` — Get summary for specific category and date
- `summaries.upsert` — Save or update summary
- `summaries.generate` — Generate AI summary for category
- `summaries.generateAll` — Generate summaries for all categories

## Database Schema

### Screenshots Table

```sql
CREATE TABLE screenshots (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  imageUrl VARCHAR(1024) NOT NULL,
  category ENUM('Fitness', 'Dating', 'Personal Growth', 'Career', 'Travel'),
  extractedText TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Daily Summaries Table

```sql
CREATE TABLE dailySummaries (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  date VARCHAR(10) NOT NULL,
  category ENUM('Fitness', 'Dating', 'Personal Growth', 'Career', 'Travel'),
  summary TEXT,
  actionItems TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## AI Summary Generation

The app uses GPT-4 to generate daily summaries:

1. **Collect Screenshots** — Gather all screenshots for a category from the day
2. **Extract Context** — Combine extracted text from screenshots
3. **Generate Summary** — Call GPT-4 with context to generate insights
4. **Extract Action Items** — Parse AI response to extract 3-5 action items
5. **Store Results** — Save summary and action items to database

### Example Summary Response

```json
{
  "summary": "You captured 5 fitness-related screenshots today, focusing on workout routines and nutrition. Key themes include strength training and meal prep.",
  "actionItems": [
    "Schedule 3 workouts for next week",
    "Meal prep for Monday and Wednesday",
    "Research new protein sources",
    "Track daily water intake",
    "Review workout form videos"
  ]
}
```

## Color Scheme

- **Primary:** Teal Blue (#0A7EA4)
- **Fitness:** Green (#22C55E)
- **Dating:** Coral Red (#FF6B6B)
- **Personal Growth:** Blue (#3B82F6)
- **Career:** Amber (#F59E0B)
- **Travel:** Purple (#8B5CF6)

## Future Enhancements

- Auto-detect screenshots without manual capture
- Multi-format support (PDFs, links, articles)
- Weekly and monthly summaries
- Progress tracking across categories
- Advanced action items extraction
- Social sharing of insights
- Collaborative features
- Custom category creation
- OCR text extraction from images
- Biometric authentication

## Testing

### Manual Testing Checklist

- [ ] Screenshot capture from gallery
- [ ] Screenshot capture from camera
- [ ] Category selection and filtering
- [ ] Screenshot deletion with confirmation
- [ ] Daily summary generation and display
- [ ] Action items parsing and display
- [ ] Settings persistence
- [ ] Logout functionality
- [ ] Dark mode switching
- [ ] Network error handling
- [ ] Loading states
- [ ] Haptic feedback

### Running Tests

```bash
pnpm test
```

## Troubleshooting

### Screenshots not uploading

- Check internet connection
- Verify storage credentials in environment variables
- Check file size (should be under 5MB)

### Summaries not generating

- Ensure GPT-4 API key is configured
- Check that screenshots have been captured for the category
- Verify database connection

### App crashes on startup

- Clear cache: `pnpm dev --clear`
- Reinstall dependencies: `pnpm install`
- Check TypeScript: `pnpm check`

## Contributing

This is a Manus WebDev project. For contributions:

1. Create a feature branch
2. Make changes and test thoroughly
3. Create a checkpoint: `webdev_save_checkpoint`
4. Submit for review

## License

Proprietary - Manus WebDev Project

## Support

For issues or questions:

1. Check the troubleshooting section above
2. Review the design.md for UI/UX details
3. Check todo.md for known issues and planned features
4. Contact the development team

## Deployment

To deploy Snapmind:

1. Ensure all tests pass: `pnpm test`
2. Create a checkpoint: `webdev_save_checkpoint`
3. Click the "Publish" button in the Manus Management UI
4. Follow the deployment wizard

---

**Built with Manus WebDev** — Transform screenshots into insights.
