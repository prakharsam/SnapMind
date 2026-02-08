# Snapmind Mobile App Design

## Overview
Snapmind is a mobile app that transforms screenshots into actionable daily insights using AI. The app is optimized for **portrait orientation (9:16)** and **one-handed usage** following Apple Human Interface Guidelines.

---

## Screen List

1. **Home Screen** — Dashboard with daily summary and quick actions
2. **Screenshot Capture Screen** — Camera/gallery picker with category selection
3. **Screenshot List Screen** — Browse all captured screenshots by category
4. **Screenshot Detail Screen** — View individual screenshot with extracted text and metadata
5. **Daily Summary Screen** — AI-generated summaries by category
6. **Settings Screen** — App configuration and preferences

---

## Primary Content and Functionality

### 1. Home Screen (Dashboard)
**Purpose:** Quick overview of daily activity and actionable insights

**Content:**
- Welcome greeting with current date
- Daily summary cards (one per category: Fitness, Dating, Personal Growth, Career, Travel)
- Each card shows:
  - Category icon and name
  - Number of screenshots captured today
  - Brief AI-generated insight (1-2 sentences)
  - Tap to expand for full summary

**Functionality:**
- Tap summary card → Navigate to Daily Summary screen
- Floating action button (FAB) → Screenshot Capture screen
- Tab bar navigation to Screenshots and Settings

**Layout:** ScrollView with vertically stacked cards, FAB in bottom-right corner

---

### 2. Screenshot Capture Screen
**Purpose:** Capture or select image and categorize it

**Content:**
- Top section: Image preview (selected from camera/gallery)
- Middle section: Category selector (5 buttons in 2x3 grid)
  - Fitness (icon: dumbbell)
  - Dating (icon: heart)
  - Personal Growth (icon: lightbulb)
  - Career (icon: briefcase)
  - Travel (icon: map)
- Bottom section: Action buttons
  - "Pick from Gallery" button
  - "Take Photo" button (if camera available)
  - "Cancel" and "Save" buttons

**Functionality:**
- Tap "Pick from Gallery" → Open image picker
- Tap "Take Photo" → Open camera
- Select category (visual feedback on selection)
- Tap "Save" → Upload to cloud and return to Home
- Show loading state during upload
- Toast notification on success/error

**Layout:** ScreenContainer with ScrollView, centered image preview, category grid, bottom action buttons

---

### 3. Screenshot List Screen
**Purpose:** Browse all captured screenshots with filtering

**Content:**
- Header: "My Screenshots" with filter dropdown
- Filter options: All, Fitness, Dating, Personal Growth, Career, Travel
- List of screenshots (FlatList):
  - Thumbnail image
  - Category badge
  - Capture date/time
  - Brief extracted text preview (if available)

**Functionality:**
- Tap screenshot → Navigate to Screenshot Detail screen
- Tap filter dropdown → Filter by category
- Pull-to-refresh to sync latest screenshots
- Swipe left → Delete option (with confirmation)

**Layout:** FlatList with horizontal scroll for thumbnails, category badges, timestamps

---

### 4. Screenshot Detail Screen
**Purpose:** View full screenshot with extracted text and metadata

**Content:**
- Full-screen image viewer (pinch to zoom)
- Below image:
  - Category badge
  - Capture date/time
  - "Extracted Text" section (if OCR implemented)
  - Action buttons: Share, Delete, Copy Text

**Functionality:**
- Pinch to zoom image
- Tap Share → System share sheet
- Tap Delete → Confirmation dialog
- Tap Copy Text → Copy extracted text to clipboard
- Swipe back to return to list

**Layout:** ScrollView with full-width image, metadata below, action buttons at bottom

---

### 5. Daily Summary Screen
**Purpose:** View AI-generated insights for each category

**Content:**
- Header: "Today's Insights" with date
- Tabs or segmented control for each category
- Summary content:
  - AI-generated summary (2-3 paragraphs)
  - Key action items (bulleted list)
  - Related screenshots (thumbnail carousel)
  - Timestamp of last update

**Functionality:**
- Swipe between category tabs
- Tap action item → Copy to clipboard or share
- Tap related screenshot → Navigate to Screenshot Detail
- Refresh button to regenerate summary (if needed)

**Layout:** ScrollView with tab navigation, rich text summary, action items list, thumbnail carousel

---

### 6. Settings Screen
**Purpose:** App configuration and preferences

**Content:**
- App info section:
  - App version
  - About Snapmind
- Preferences section:
  - Enable/disable daily summary notifications
  - Summary time preference (e.g., 8 PM)
  - Theme (Light/Dark/Auto)
- Data section:
  - Export all data
  - Delete all screenshots
  - Cloud sync status
- Legal section:
  - Privacy policy
  - Terms of service

**Functionality:**
- Toggle notifications on/off
- Tap time picker → Select summary time
- Tap theme selector → Choose theme
- Tap Export → Download all data as JSON
- Tap Delete All → Confirmation dialog, then delete
- Tap links → Open in web browser

**Layout:** ScrollView with grouped sections, toggles, pickers, and action buttons

---

## Key User Flows

### Flow 1: Capture and Categorize Screenshot
1. User taps FAB on Home screen
2. Presented with Screenshot Capture screen
3. Taps "Pick from Gallery" or "Take Photo"
4. Selects/captures image
5. Selects category (visual feedback)
6. Taps "Save"
7. Loading state shown
8. Success toast notification
9. Returns to Home screen
10. New screenshot appears in daily summary

### Flow 2: View Daily Summary
1. User taps summary card on Home screen
2. Navigates to Daily Summary screen
3. Sees AI-generated insights for that category
4. Views related screenshots
5. Can tap action items to copy or share
6. Can tap related screenshots to view details

### Flow 3: Browse All Screenshots
1. User taps "Screenshots" tab
2. Sees list of all captured screenshots
3. Can filter by category using dropdown
4. Taps screenshot to view details
5. Can delete, share, or copy text from detail view

### Flow 4: Manage Settings
1. User taps "Settings" tab
2. Configures notifications and preferences
3. Can export or delete data
4. Returns to Home screen with new preferences applied

---

## Color Choices

**Brand Colors:**
- **Primary:** `#0A7EA4` (Teal blue) — Action buttons, highlights, category badges
- **Secondary:** `#FF6B6B` (Coral red) — Accent for Dating category
- **Success:** `#22C55E` (Green) — Fitness category, success states
- **Warning:** `#F59E0B` (Amber) — Career category, warnings
- **Info:** `#3B82F6` (Blue) — Personal Growth category
- **Travel:** `#8B5CF6` (Purple) — Travel category

**Neutral Colors:**
- **Background:** `#FFFFFF` (Light) / `#151718` (Dark)
- **Surface:** `#F5F5F5` (Light) / `#1E2022` (Dark)
- **Foreground:** `#11181C` (Light) / `#ECEDEE` (Dark)
- **Muted:** `#687076` (Light) / `#9BA1A6` (Dark)
- **Border:** `#E5E7EB` (Light) / `#334155` (Dark)

**Category Colors:**
- Fitness: `#22C55E` (Green)
- Dating: `#FF6B6B` (Coral)
- Personal Growth: `#3B82F6` (Blue)
- Career: `#F59E0B` (Amber)
- Travel: `#8B5CF6` (Purple)

---

## Typography

- **Display:** 32px, Bold (app title, main headings)
- **Heading 1:** 24px, Bold (screen titles)
- **Heading 2:** 18px, Semibold (section titles)
- **Body:** 16px, Regular (main text)
- **Caption:** 12px, Regular (timestamps, metadata)
- **Label:** 14px, Semibold (button text, badges)

---

## Interaction Patterns

- **Primary Buttons:** Teal background, white text, scale 0.97 on press
- **Secondary Buttons:** Outline style, teal border, scale 0.97 on press
- **Category Buttons:** Colored background matching category, white text, scale 0.95 on press
- **List Items:** Opacity 0.7 on press
- **Icons:** Opacity 0.6 on press
- **Haptics:** Light impact on button tap, success notification on save

---

## Navigation Structure

```
Home (Dashboard)
├── Daily Summary Screen (tap summary card)
├── Screenshot Capture Screen (tap FAB)
└── Tab Bar
    ├── Home
    ├── Screenshots (list all)
    │   └── Screenshot Detail (tap item)
    └── Settings
```

---

## Accessibility Considerations

- All interactive elements have minimum 44x44pt touch targets
- Color is not the only indicator (use icons + text)
- High contrast text (WCAG AA compliant)
- VoiceOver support with descriptive labels
- Haptic feedback for critical actions
