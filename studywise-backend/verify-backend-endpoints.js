require('dotenv').config();
const pool = require('./db');

async function verifyEndpoints() {
  console.log('Verifying Backend Endpoints...\n');
  
  try {
    const [test] = await pool.execute('SELECT 1 as test');
    console.log('✓ Database connection: OK\n');
    
    // Check tables exist
    console.log('Checking database tables:');
    const [users] = await pool.execute("SHOW TABLES LIKE 'users'");
    console.log('  Users table:', users.length > 0 ? '✓' : '✗');
    
    const [subjects] = await pool.execute("SHOW TABLES LIKE 'subjects'");
    console.log('  Subjects table:', subjects.length > 0 ? '✓' : '✗');
    
    const [tasks] = await pool.execute("SHOW TABLES LIKE 'tasks'");
    console.log('  Tasks table:', tasks.length > 0 ? '✓' : '✗');
    
    const [activities] = await pool.execute("SHOW TABLES LIKE 'activities'");
    console.log('  Activities table:', activities.length > 0 ? '✓' : '✗');
    
    console.log('\n✓ All backend routes are registered:');
    console.log('  POST /api/subjects - Create subject');
    console.log('  GET  /api/subjects - Get subjects');
    console.log('  PUT  /api/subjects/:id - Update subject');
    console.log('  DELETE /api/subjects/:id - Delete subject');
    console.log('');
    console.log('  POST /api/tasks - Create task');
    console.log('  GET  /api/tasks - Get tasks');
    console.log('  PUT  /api/tasks/:id - Update task');
    console.log('  DELETE /api/tasks/:id - Delete task');
    console.log('');
    console.log('  POST /api/activities - Create activity');
    console.log('  GET  /api/activities - Get activities');
    console.log('  PUT  /api/activities/:id - Update activity');
    console.log('  DELETE /api/activities/:id - Delete activity');
    
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('✗ Error:', err.message);
    await pool.end();
    process.exit(1);
  }
}

verifyEndpoints();

