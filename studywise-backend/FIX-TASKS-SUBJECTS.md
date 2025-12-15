# Fix: Can't Store Tasks or Subjects

## Quick Diagnosis

Run this to check your database:
```bash
node test-database.js
```

This will show you:
- Which tables exist
- If INSERT operations work
- Specific error messages

## Common Issues & Fixes

### Issue 1: Database Tables Don't Exist

**Symptoms:**
- Error: "Database tables not found"
- Nothing happens when clicking "Add"

**Fix:**
```bash
mysql -u root -p < database/schema.sql
```

Or manually:
```sql
USE studywise;
-- Then run the CREATE TABLE statements from database/schema.sql
```

### Issue 2: Database Connection Failed

**Symptoms:**
- Error: "Database connection failed"
- Backend shows connection errors

**Fix:**
1. Check MySQL is running:
   ```bash
   # Windows: Check Services → MySQL
   # Or test connection:
   mysql -u root -p
   ```

2. Verify `.env` file has correct credentials:
   ```env
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=studywise
   DB_PORT=3306
   ```

3. Test connection:
   ```bash
   node check-backend.js
   ```

### Issue 3: Foreign Key Constraint Error

**Symptoms:**
- Error about foreign key constraints
- User ID doesn't exist

**Fix:**
This usually means you're not logged in properly. Try:
1. Logout and login again
2. Check browser console for authentication errors
3. Verify JWT token is being sent in requests

### Issue 4: Database Schema Mismatch

**Symptoms:**
- Error: "ER_BAD_FIELD_ERROR"
- Columns don't match

**Fix:**
Recreate the database:
```bash
mysql -u root -p
DROP DATABASE IF EXISTS studywise;
CREATE DATABASE studywise;
exit

mysql -u root -p < database/schema.sql
```

## Step-by-Step Fix

### Step 1: Check Backend Logs

Look at your backend terminal when you try to add a task/subject. You should see:
- The actual error message
- Database error codes
- Connection status

### Step 2: Test Database

```bash
node test-database.js
```

This will tell you exactly what's wrong.

### Step 3: Verify Tables Exist

```bash
mysql -u root -p
USE studywise;
SHOW TABLES;
```

Should show:
- users
- subjects
- tasks
- activities

### Step 4: Test Manual Insert

```sql
USE studywise;
INSERT INTO subjects (user_id, title) VALUES (1, 'Test Subject');
SELECT * FROM subjects;
DELETE FROM subjects WHERE id = LAST_INSERT_ID();
```

If this works, the database is fine. The issue is likely in the API or frontend.

### Step 5: Check Browser Console

1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to add a subject/task
4. Look at the API request:
   - Status code
   - Response message
   - Request payload

### Step 6: Check Authentication

Make sure you're logged in:
- Check localStorage has 'token'
- Verify token is being sent in Authorization header
- Try logging out and back in

## Improved Error Messages

The backend now shows specific error messages:
- "Database tables not found" → Run schema.sql
- "Database connection failed" → Check MySQL and .env
- "Database schema mismatch" → Recreate database

Check the error message in:
1. Browser console (Network tab)
2. Backend terminal
3. Frontend error display

## Still Not Working?

1. **Check backend is running:**
   ```bash
   curl http://localhost:5000/
   ```

2. **Check database connection:**
   ```bash
   node check-backend.js
   ```

3. **Check tables exist:**
   ```bash
   node test-database.js
   ```

4. **Restart everything:**
   - Stop backend (Ctrl+C)
   - Restart backend: `npm run dev`
   - Refresh frontend

5. **Check browser console** for specific error messages

