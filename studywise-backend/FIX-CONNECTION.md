# Fix: Cannot Connect to Server

## What I Fixed

1. ✅ Created/Updated `.env.local` in frontend with correct API URL
2. ✅ Improved CORS configuration in backend
3. ✅ Verified backend is running on port 5000

## Next Steps - RESTART REQUIRED

### Step 1: Restart Backend (IMPORTANT!)

The backend needs to be restarted to apply CORS changes:

1. **Stop the current backend:**
   - Go to the terminal where backend is running
   - Press `Ctrl + C` to stop it

2. **Start backend again:**
   ```powershell
   cd C:\Users\ThinkPad\studywise-backend
   npm run dev
   ```

   You should see:
   ```
   ✓ Database connection successful
   ✓ Database tables found
   Server listening on 5000
   ```

### Step 2: Restart Frontend (if needed)

If frontend is already running, restart it to pick up `.env.local` changes:

1. **Stop frontend:**
   - Go to frontend terminal
   - Press `Ctrl + C`

2. **Start frontend:**
   ```powershell
   cd C:\Users\ThinkPad\studywise-frontend
   npm run dev
   ```

## Verify Connection

After restarting both:

1. **Check backend:** Open http://localhost:5000
   - Should see: "StudyWise backend running"

2. **Check frontend:** Open http://localhost:3000
   - Try to login/register
   - Should now connect successfully

## If Still Not Working

### Check Backend Logs
Look at the backend terminal for any errors when you try to login/register.

### Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try to login/register
4. Look for any error messages

### Verify URLs
- Backend: http://localhost:5000
- Frontend: http://localhost:3000
- API URL in frontend: http://localhost:5000/api

### Test API Directly
```powershell
Invoke-WebRequest -Uri http://localhost:5000/api/auth/login -Method POST -Body '{"email":"test","password":"test"}' -ContentType "application/json"
```

## Common Issues

### Port Already in Use
If backend won't start:
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Frontend Still Can't Connect
1. Make sure both are running
2. Check firewall isn't blocking
3. Verify `.env.local` exists in frontend directory
4. Restart both servers

