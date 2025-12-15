# Troubleshooting Guide

## "Server Error" when Login/Register

### Quick Checklist

1. ✓ Is the backend running?
   - Check terminal where backend should be running
   - Should see: "Server listening on 5000"
   - Test: Open http://localhost:5000 in browser

2. ✓ Does .env file exist?
   - Location: `studywise-backend/.env`
   - Run: `node setup-env.js` to create it

3. ✓ Is MySQL running?
   - Check MySQL service status
   - Windows: Services → MySQL
   - Or: `mysql --version` in terminal

4. ✓ Is database set up?
   - Run: `node check-backend.js`
   - Should show: "✓ Database tables found"

5. ✓ Are environment variables set?
   - JWT_SECRET must be set
   - Database credentials must be correct

### Step-by-Step Fix

#### Step 1: Check Backend Status
```bash
cd studywise-backend
node check-backend.js
```

This will show you exactly what's wrong.

#### Step 2: Create .env File (if missing)
```bash
cd studywise-backend
node setup-env.js
```

Or manually create `.env`:
```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=studywise
DB_PORT=3306
JWT_SECRET=your_random_secret_key_at_least_32_chars
JWT_EXPIRES_IN=7d
PORT=5000
```

#### Step 3: Set Up Database
```bash
mysql -u root -p < database/schema.sql
```

Or manually in MySQL:
```sql
CREATE DATABASE IF NOT EXISTS studywise;
USE studywise;
-- Then copy contents from database/schema.sql
```

#### Step 4: Verify Setup
```bash
node check-backend.js
```

Should show all checkmarks (✓).

#### Step 5: Start Backend
```bash
npm run dev
```

Should see:
- ✓ Database connection successful
- ✓ Database tables found
- Server listening on 5000

### Common Error Messages

#### "Cannot connect to server"
- **Cause:** Backend not running
- **Fix:** Start backend with `npm run dev`

#### "Database connection failed"
- **Cause:** MySQL not running or wrong credentials
- **Fix:** 
  - Start MySQL service
  - Check `.env` file credentials

#### "Database tables not found"
- **Cause:** Schema not imported
- **Fix:** Run `mysql -u root -p < database/schema.sql`

#### "JWT_SECRET is not set"
- **Cause:** Missing JWT_SECRET in .env
- **Fix:** Add `JWT_SECRET=your_secret_key` to .env

#### "ECONNREFUSED"
- **Cause:** MySQL server not running
- **Fix:** Start MySQL service

### Testing the Backend

1. Test if backend is running:
   ```bash
   curl http://localhost:5000/
   ```
   Should return: "StudyWise backend running"

2. Test database connection:
   ```bash
   node check-backend.js
   ```

3. Test API endpoint (after backend is running):
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","password":"test123"}'
   ```

### Frontend Connection

Make sure `.env.local` in frontend directory has:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Still Having Issues?

1. Check backend terminal for error messages
2. Check browser console (F12) for network errors
3. Verify both frontend and backend are running
4. Make sure ports 3000 (frontend) and 5000 (backend) are available

