# Backend Setup Guide - Fix "Server Error"

If you're getting "Server error" when trying to login or register, follow these steps:

## Step 1: Create .env file

Create a `.env` file in the `studywise-backend` directory with the following content:

```env
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=studywise
DB_PORT=3306
JWT_SECRET=your_secret_key_here_make_it_long_and_random
JWT_EXPIRES_IN=7d
PORT=5000
```

**Important:** Replace `your_mysql_password` with your actual MySQL password, and `your_secret_key_here_make_it_long_and_random` with a random secret string (at least 32 characters).

## Step 2: Set up the Database

1. Make sure MySQL is running
2. Create the database and tables by running:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   Or manually:
   ```sql
   CREATE DATABASE IF NOT EXISTS studywise;
   USE studywise;
   ```
   Then copy and paste the contents of `database/schema.sql`

## Step 3: Test Backend Configuration

Run the check script:
```bash
node check-backend.js
```

This will verify:
- Database connection
- Environment variables
- Database tables

## Step 4: Start the Backend

```bash
npm run dev
```

You should see:
- ✓ Database connection successful
- ✓ Database tables found
- Server listening on 5000

## Common Issues

### Issue: "Database connection failed"
**Solution:** 
- Check MySQL is running
- Verify database credentials in `.env`
- Make sure database `studywise` exists

### Issue: "Database tables not found"
**Solution:** Run `mysql -u root -p < database/schema.sql`

### Issue: "JWT_SECRET is not set"
**Solution:** Add `JWT_SECRET=your_secret_key` to `.env` file

### Issue: "ECONNREFUSED"
**Solution:** MySQL server is not running. Start MySQL service.

## Quick Test

After setup, test the backend:
```bash
curl http://localhost:5000/
```
Should return: "StudyWise backend running"

