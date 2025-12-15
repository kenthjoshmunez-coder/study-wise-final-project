// Quick script to test database tables
require('dotenv').config();
const pool = require('./db');

async function testTables() {
  console.log('Testing database tables...\n');
  
  try {
    // Test users table
    const [users] = await pool.execute('SHOW TABLES LIKE "users"');
    console.log('Users table:', users.length > 0 ? '✓ Exists' : '✗ Missing');
    
    // Test subjects table
    const [subjects] = await pool.execute('SHOW TABLES LIKE "subjects"');
    console.log('Subjects table:', subjects.length > 0 ? '✓ Exists' : '✗ Missing');
    
    // Test tasks table
    const [tasks] = await pool.execute('SHOW TABLES LIKE "tasks"');
    console.log('Tasks table:', tasks.length > 0 ? '✓ Exists' : '✗ Missing');
    
    // Test activities table
    const [activities] = await pool.execute('SHOW TABLES LIKE "activities"');
    console.log('Activities table:', activities.length > 0 ? '✓ Exists' : '✗ Missing');
    
    // Test insert into subjects
    if (subjects.length > 0) {
      try {
        const [test] = await pool.execute('INSERT INTO subjects (user_id, title) VALUES (999999, "test")');
        await pool.execute('DELETE FROM subjects WHERE user_id = 999999');
        console.log('\nSubjects INSERT test: ✓ Works');
      } catch (err) {
        console.log('\nSubjects INSERT test: ✗ Failed -', err.message);
      }
    }
    
    // Test insert into tasks
    if (tasks.length > 0) {
      try {
        const [test] = await pool.execute('INSERT INTO tasks (user_id, title, status) VALUES (999999, "test", "todo")');
        await pool.execute('DELETE FROM tasks WHERE user_id = 999999');
        console.log('Tasks INSERT test: ✓ Works');
      } catch (err) {
        console.log('Tasks INSERT test: ✗ Failed -', err.message);
      }
    }
    
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('✗ Error:', err.message);
    await pool.end();
    process.exit(1);
  }
}

testTables();

