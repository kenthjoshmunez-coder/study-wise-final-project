# Debug API Errors

## Understanding the Error

When you see `throw new Error(errorMessage)`, it means:
1. The API request failed
2. The error message should tell you why

## Check These Places

### 1. Browser Console (F12)
- Open DevTools → Console tab
- Look for the actual error message
- Check Network tab → see the API request/response

### 2. Backend Terminal
- Look at the terminal where backend is running
- You should see the actual database error
- Example: "ER_NO_SUCH_TABLE" means tables don't exist

### 3. Frontend Error Display
- The error should now show in the form
- More specific messages based on error type

## Common Error Messages & Fixes

### "Cannot connect to server"
**Fix:** 
- Check backend is running: `curl http://localhost:5000/`
- Restart backend: `npm run dev`

### "Database tables not found"
**Fix:**
```bash
mysql -u root -p < database/schema.sql
```

### "Database connection failed"
**Fix:**
- Check MySQL is running
- Verify `.env` file credentials
- Run: `node check-backend.js`

### "Authentication failed"
**Fix:**
- Logout and login again
- Check token in localStorage

### "Server error: [specific message]"
**Fix:**
- Check backend terminal for full error
- The message should tell you exactly what's wrong

## How to Get Full Error Details

1. **Open Browser Console (F12)**
2. **Go to Console tab**
3. **Try to create a subject/task**
4. **Look for the error** - it will show the full message

5. **Or check Network tab:**
   - Click on the failed request
   - Look at "Response" tab
   - See the actual error from backend

## Test Your Setup

Run these commands:

```bash
# 1. Check backend is running
curl http://localhost:5000/

# 2. Check database connection
node check-backend.js

# 3. Test database tables
node test-database.js
```

## Still Need Help?

Share:
1. The exact error message from browser console
2. The error from backend terminal
3. The result of `node test-database.js`

