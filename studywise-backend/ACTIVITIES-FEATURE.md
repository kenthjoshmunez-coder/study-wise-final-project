# Activities Feature - Study Session Tracking

## Overview

The Activities feature allows users to log and track their study sessions. This helps you monitor:
- What you studied
- When you studied
- How long you studied
- Which subject you studied

## Database Setup

### If Database Already Exists

Run the migration:
```bash
mysql -u root -p < database/migration_add_activities.sql
```

### If Setting Up Fresh

The activities table is already included in `database/schema.sql`. Just run:
```bash
mysql -u root -p < database/schema.sql
```

## API Endpoints

### Activities
- `GET /api/activities` - Get all activities (optional: `?subject_id=:id&limit=:num`)
- `GET /api/activities/:id` - Get single activity
- `POST /api/activities` - Create activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity

### Request/Response Examples

**Create Activity:**
```json
POST /api/activities
{
  "title": "Reviewed Chapter 5",
  "description": "Read and took notes on thermodynamics",
  "duration_minutes": 60,
  "activity_date": "2025-12-10T10:00:00Z",
  "subject_id": 1
}
```

**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "subject_id": 1,
  "title": "Reviewed Chapter 5",
  "description": "Read and took notes on thermodynamics",
  "duration_minutes": 60,
  "activity_date": "2025-12-10T10:00:00Z",
  "created_at": "2025-12-10T10:00:00Z"
}
```

## Frontend Features

### Dashboard
- New "Study Activities" section below Tasks
- Shows recent 20 activities
- Filter by subject (when a subject is selected)
- "Log Activity" button to create new activities

### Activity Form
- Title (required)
- Subject (optional)
- Description (optional)
- Date & Time (defaults to now)
- Duration in minutes (optional)

### Activity List
- Displays all logged activities
- Shows date/time, duration, and subject
- Delete button for each activity
- Formatted duration (e.g., "1h 30min" or "45 min")

## Usage

1. **Log a Study Session:**
   - Click "+ Log Activity" button
   - Fill in the form (title is required)
   - Click "Log Activity"

2. **View Activities:**
   - Activities appear in the "Study Activities" section
   - Most recent activities appear first
   - Filter by selecting a subject

3. **Delete Activity:**
   - Click the trash icon on any activity
   - Confirm deletion

## Features

- ✅ Create activities
- ✅ View activities (with pagination via limit)
- ✅ Filter by subject
- ✅ Update activities (via API)
- ✅ Delete activities
- ✅ Duration tracking
- ✅ Date/time tracking
- ✅ Subject association

## Next Steps (Optional Enhancements)

- Edit activity functionality in UI
- Activity statistics (total study time, weekly reports)
- Activity calendar view
- Export activities to CSV/PDF
- Activity reminders

