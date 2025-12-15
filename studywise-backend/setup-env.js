// Helper script to create .env file
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  console.log('StudyWise Backend Setup\n');
  console.log('This script will help you create a .env file.\n');

  const dbHost = await question('Database Host (default: 127.0.0.1): ') || '127.0.0.1';
  const dbUser = await question('Database User (default: root): ') || 'root';
  const dbPassword = await question('Database Password: ');
  const dbName = await question('Database Name (default: studywise): ') || 'studywise';
  const dbPort = await question('Database Port (default: 3306): ') || '3306';
  
  // Generate a random JWT secret if not provided
  const jwtSecret = await question('JWT Secret (press Enter to generate random): ') || 
    require('crypto').randomBytes(32).toString('hex');
  
  const port = await question('Server Port (default: 5000): ') || '5000';

  const envContent = `DB_HOST=${dbHost}
DB_USER=${dbUser}
DB_PASSWORD=${dbPassword}
DB_NAME=${dbName}
DB_PORT=${dbPort}
JWT_SECRET=${jwtSecret}
JWT_EXPIRES_IN=7d
PORT=${port}
`;

  const envPath = path.join(__dirname, '.env');
  
  if (fs.existsSync(envPath)) {
    const overwrite = await question('\n.env file already exists. Overwrite? (y/n): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('Setup cancelled.');
      rl.close();
      return;
    }
  }

  fs.writeFileSync(envPath, envContent);
  console.log('\n✓ .env file created successfully!');
  console.log('\nNext steps:');
  console.log('1. Make sure MySQL is running');
  console.log('2. Run: mysql -u root -p < database/schema.sql');
  console.log('3. Run: node check-backend.js (to verify setup)');
  console.log('4. Run: npm run dev (to start the server)');
  
  rl.close();
}

setup().catch(console.error);

