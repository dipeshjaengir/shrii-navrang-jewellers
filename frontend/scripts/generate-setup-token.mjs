import crypto from 'crypto';

const token = crypto.randomBytes(24).toString('hex');
const sessionSecret = crypto.randomBytes(32).toString('hex');

console.log('');
console.log('=== One-Time Admin Setup Credentials ===');
console.log('Save these in frontend/.env.local (local) or Vercel Env Vars (production).');
console.log('Do NOT commit them to Git.');
console.log('');
console.log(`ADMIN_EMAIL=snjewellers12@gmail.com`);
console.log(`ADMIN_SETUP_TOKEN=${token}`);
console.log(`SESSION_SECRET=${sessionSecret}`);
console.log('');
console.log('Local Setup URL:');
console.log(`  http://127.0.0.1:5173/admin/setup?token=${token}`);
console.log('');
console.log('Production Setup URL:');
console.log(`  https://shrii-navrang-jewellers.vercel.app/admin/setup?token=${token}`);
console.log('');
