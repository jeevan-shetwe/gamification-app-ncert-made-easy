const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const targetDir = __dirname; // This will now be e:\Ncert_Made_Easy

console.log('Initializing client...');
try {
  execSync('npx -y create-vite@latest client --template react', { stdio: 'inherit', cwd: targetDir });
} catch (e) {
  console.error('Error creating vite project:', e);
}

const clientDirs = [
  'client/public/images',
  'client/public/icons',
  'client/public/audio',
  'client/src/api',
  'client/src/assets/images',
  'client/src/assets/icons',
  'client/src/assets/animations',
  'client/src/assets/sounds',
  'client/src/assets/fonts',
  'client/src/components/common/Button',
  'client/src/components/common/Input',
  'client/src/components/common/Modal',
  'client/src/components/common/Loader',
  'client/src/components/common/Card',
  'client/src/components/common/Badge',
  'client/src/components/common/ProgressBar',
  'client/src/components/common/Table',
  'client/src/components/common/Pagination',
  'client/src/components/common/EmptyState',
  'client/src/components/layout/Navbar',
  'client/src/components/layout/Sidebar',
  'client/src/components/layout/Footer',
  'client/src/components/layout/DashboardLayout',
  'client/src/components/layout/AuthLayout',
  'client/src/components/charts/BarChart',
  'client/src/components/charts/PieChart',
  'client/src/components/charts/LineChart',
  'client/src/components/charts/ProgressChart',
  'client/src/components/games/Quiz',
  'client/src/components/games/MatchGame',
  'client/src/components/games/Puzzle',
  'client/src/components/games/MemoryGame',
  'client/src/components/games/DragDrop',
  'client/src/components/games/Sequence',
  'client/src/components/games/Timer',
  'client/src/modules/auth/pages',
  'client/src/modules/auth/components',
  'client/src/modules/auth/hooks',
  'client/src/modules/dashboard',
  'client/src/modules/student',
  'client/src/modules/teacher',
  'client/src/modules/subjects',
  'client/src/modules/topics',
  'client/src/modules/activities',
  'client/src/modules/leaderboard',
  'client/src/modules/achievements',
  'client/src/modules/rewards',
  'client/src/modules/dailyChallenge',
  'client/src/modules/profile',
  'client/src/modules/settings',
  'client/src/hooks',
  'client/src/context',
  'client/src/routes',
  'client/src/constants',
  'client/src/utils',
  'client/src/styles'
];

clientDirs.forEach(dir => fs.mkdirSync(path.join(targetDir, dir), { recursive: true }));

const clientFiles = [
  'client/src/api/axios.js',
  'client/src/api/apiRoutes.js',
  'client/src/api/queryClient.js',
  'client/src/modules/auth/services.js',
  'client/src/modules/auth/validation.js',
  'client/src/modules/auth/routes.js',
  'client/src/hooks/useAuth.js',
  'client/src/hooks/useDebounce.js',
  'client/src/hooks/usePagination.js',
  'client/src/hooks/useCountdown.js',
  'client/src/hooks/useLocalStorage.js',
  'client/src/context/AuthContext.jsx',
  'client/src/context/ThemeContext.jsx',
  'client/src/context/NotificationContext.jsx',
  'client/src/routes/AppRoutes.jsx',
  'client/src/routes/PrivateRoute.jsx',
  'client/src/routes/PublicRoute.jsx',
  'client/src/constants/roles.js',
  'client/src/constants/activityTypes.js',
  'client/src/constants/badges.js',
  'client/src/constants/colors.js',
  'client/src/utils/formatter.js',
  'client/src/utils/storage.js',
  'client/src/utils/helpers.js',
  'client/src/utils/validators.js',
  'client/src/styles/bootstrap.scss',
  'client/src/styles/variables.scss',
  'client/src/styles/mixins.scss',
  'client/src/styles/global.scss',
  'client/src/styles/animations.scss'
];

clientFiles.forEach(file => fs.writeFileSync(path.join(targetDir, file), ''));

console.log('Installing client dependencies...');
try {
  execSync('npm install', { cwd: path.join(targetDir, 'client'), stdio: 'inherit' });
  execSync('npm install bootstrap react-router-dom @tanstack/react-query axios framer-motion chart.js react-chartjs-2 react-dnd react-dnd-html5-backend sass', { cwd: path.join(targetDir, 'client'), stdio: 'inherit' });
} catch (e) {
  console.error('Error installing client dependencies:', e);
}

console.log('Initializing server...');
fs.mkdirSync(path.join(targetDir, 'server'), { recursive: true });
try {
  execSync('npm init -y', { cwd: path.join(targetDir, 'server'), stdio: 'inherit' });
} catch (e) {
  console.error('Error initializing server:', e);
}

const serverDirs = [
  'server/src/config',
  'server/src/common/middleware',
  'server/src/common/utils',
  'server/src/common/constants',
  'server/src/common/validators',
  'server/src/modules/auth',
  'server/src/modules/users',
  'server/src/modules/students',
  'server/src/modules/teachers',
  'server/src/modules/subjects',
  'server/src/modules/topics',
  'server/src/modules/activities',
  'server/src/modules/questions',
  'server/src/modules/progress',
  'server/src/modules/leaderboard',
  'server/src/modules/achievements',
  'server/src/modules/rewards',
  'server/src/modules/dailyChallenge',
  'server/src/modules/dashboard',
  'server/src/modules/notifications',
  'server/src/routes',
  'server/src/database/migrations',
  'server/src/database/seeders',
  'server/src/database/models',
  'server/uploads'
];

serverDirs.forEach(dir => fs.mkdirSync(path.join(targetDir, dir), { recursive: true }));

const serverFiles = [
  'server/src/config/database.js',
  'server/src/config/env.js',
  'server/src/config/sequelize.js',
  'server/src/common/middleware/auth.middleware.js',
  'server/src/common/middleware/role.middleware.js',
  'server/src/common/middleware/validation.middleware.js',
  'server/src/common/middleware/upload.middleware.js',
  'server/src/common/middleware/logger.middleware.js',
  'server/src/common/middleware/error.middleware.js',
  'server/src/common/utils/jwt.js',
  'server/src/common/utils/bcrypt.js',
  'server/src/common/utils/response.js',
  'server/src/common/utils/pagination.js',
  'server/src/common/utils/date.js',
  'server/src/common/constants/roles.js',
  'server/src/common/constants/activityTypes.js',
  'server/src/common/constants/badgeTypes.js',
  'server/src/common/constants/rewards.js',
  'server/src/common/constants/statusCodes.js',
  'server/src/common/validators/common.validation.js',
  'server/src/modules/auth/auth.routes.js',
  'server/src/modules/auth/auth.controller.js',
  'server/src/modules/auth/auth.service.js',
  'server/src/modules/auth/auth.repository.js',
  'server/src/modules/auth/auth.validation.js',
  'server/src/modules/auth/auth.model.js',
  'server/src/modules/auth/index.js',
  'server/src/routes/index.js',
  'server/src/app.js',
  'server/src/server.js',
  'server/.env',
  'server/.sequelizerc'
];

serverFiles.forEach(file => fs.writeFileSync(path.join(targetDir, file), ''));

console.log('Installing server dependencies...');
try {
  execSync('npm install express sequelize mysql2 jsonwebtoken bcrypt dotenv cors', { cwd: path.join(targetDir, 'server'), stdio: 'inherit' });
} catch (e) {
  console.error('Error installing server dependencies:', e);
}

console.log('Setup complete!');
