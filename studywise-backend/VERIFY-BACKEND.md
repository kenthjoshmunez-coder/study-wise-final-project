# Verify Backend is Running

## Quick Check

Open your browser and go to: **http://localhost:5000**

You should see: `StudyWise backend running`

## Test API Endpoint

### Using Browser
Go to: **http://localhost:5000/api/auth/login**
(You'll see an error, but that means the API is responding)

### Using PowerShell
```powershell
Invoke-WebRequest -Uri http://localhost:5000/ -UseBasicParsing
```

Should return: `StudyWise backend running`

### Using curl (if available)
```bash
curl http://localhost:5000/
```

## Check Port Status

### PowerShell
```powershell
Test-NetConnection -ComputerName localhost -Port 5000
```

Should show: `TcpTestSucceeded : True`

## If Backend is NOT Running

### Start Backend Manually

1. Open a new terminal/PowerShell window
2. Navigate to backend directory:
   ```powershell
   cd C:\Users\ThinkPad\studywise-backend
   ```
3. Start the server:
   ```powershell
   npm run dev
   ```

### Or Use the Startup Scripts

**Windows Batch:**
```cmd
start-backend.bat
```

**PowerShell:**
```powershell
.\start-backend.ps1
```

## Expected Output When Starting

When the backend starts successfully, you should see:
```
✓ Database connection successful
✓ Database tables found
Server listening on 5000
```

## Troubleshooting

### Port Already in Use
If port 5000 is already in use:
1. Check what's using it: `netstat -ano | findstr :5000`
2. Kill the process or change PORT in .env file

### Backend Not Starting
1. Check if .env file exists
2. Run: `node check-backend.js`
3. Verify MySQL is running
4. Check database credentials in .env

