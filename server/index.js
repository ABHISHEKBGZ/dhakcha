require('dotenv').config();
const app = require('./app');
const { PORT } = require('./config/appConfig');

app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════════════════╗');
  console.log('║     🏛️  Dhakcha VillageOS v2.0 - STARTED             ║');
  console.log('╠══════════════════════════════════════════════════════╣');
  console.log(`║  🌐 Portal:      http://localhost:${PORT}               ║`);
  console.log(`║  🔧 Admin Panel: http://localhost:${PORT}/admin/         ║`);
  console.log(`║  📡 API Base:    http://localhost:${PORT}/api/           ║`);
  console.log('╠══════════════════════════════════════════════════════╣');
  console.log('║  Admin Login: 9572616459  | PIN: admin123            ║');
  console.log('║  Test Citizen: 8765432109 | PIN: 1234                ║');
  console.log('╚══════════════════════════════════════════════════════╝');
  console.log('');
});
