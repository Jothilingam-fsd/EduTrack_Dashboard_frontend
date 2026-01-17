# Vite Quick Start Commands

## 🚀 Initial Setup (One-Time)

```bash
# 1. Create Vite project with React
npm create vite@latest client -- --template react

# 2. Navigate to project
cd client

# 3. Install base dependencies
npm install

# 4. Install additional packages
npm install react-router-dom axios chart.js react-chartjs-2

# 5. Create folder structure
mkdir -p src/components/Auth
mkdir -p src/components/Teacher
mkdir -p src/components/Student
mkdir -p src/components/Charts
mkdir -p src/components/Common
mkdir -p src/context
mkdir -p src/services
mkdir -p src/utils
mkdir -p src/styles
```

## 📁 File Extensions Guide

### ✅ Use .jsx for:
```bash
src/main.jsx                              # Entry point
src/App.jsx                               # Main app
src/components/**/*.jsx                   # All components
src/context/**/*.jsx                      # All contexts
```

### ✅ Use .js for:
```bash
src/services/**/*.js                      # API services
src/utils/**/*.js                         # Utility functions
vite.config.js                            # Vite config
```

## 🔧 Environment Variables

### Create .env file:
```env
VITE_API_URL=http://localhost:5000/api
```

### Access in code:
```javascript
// ❌ WRONG (CRA way)
const apiUrl = process.env.REACT_APP_API_URL

// ✅ CORRECT (Vite way)
const apiUrl = import.meta.env.VITE_API_URL
```

## 🎯 Key File Changes

### 1. index.html → Move to ROOT (not in public/)
```
❌ client/public/index.html
✅ client/index.html
```

### 2. Update index.html script tag:
```html
<!-- Add this in <body> -->
<script type="module" src="/src/main.jsx"></script>
```

### 3. Rename entry file:
```
❌ src/index.js
✅ src/main.jsx
```

### 4. Update all imports to include .jsx:
```javascript
// ❌ WRONG
import Login from './components/Auth/Login'

// ✅ CORRECT
import Login from './components/Auth/Login.jsx'
```

## 📝 Development Commands

```bash
# Start development server (opens at http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Stop server
Ctrl + C
```

## 🔄 Port Configuration

### Default Vite port is 5173, change to 3000:

**vite.config.js:**
```javascript
export default defineConfig({
  server: {
    port: 3000,
    open: true  // Auto-open browser
  }
})
```

## 📦 Complete Setup Checklist

### Files to Create/Update:

- [ ] Move `public/index.html` → `index.html` (root)
- [ ] Create `src/main.jsx` (entry point)
- [ ] Create `vite.config.js`
- [ ] Create `.env` with `VITE_` prefix
- [ ] Rename all component files to `.jsx`
- [ ] Update all imports with `.jsx` extension
- [ ] Update `api.js` to use `import.meta.env.VITE_`

### Folder Structure:

```
client/
├── index.html              ✅ At root
├── vite.config.js          ✅ At root
├── .env                    ✅ At root
├── package.json
├── public/                 ✅ For static assets only
├── src/
│   ├── main.jsx           ✅ Entry point
│   ├── App.jsx            ✅ .jsx extension
│   ├── components/        ✅ All .jsx files
│   ├── context/           ✅ All .jsx files
│   ├── services/          ✅ Keep .js files
│   ├── utils/             ✅ Keep .js files
│   └── styles/            ✅ .css files
```

## 🔍 Common Issues & Fixes

### Issue: "Cannot find module './Login'"
```javascript
// ✅ Add .jsx extension
import Login from './Login.jsx'
```

### Issue: Environment variables not working
```bash
# 1. Check .env file has VITE_ prefix
VITE_API_URL=http://localhost:5000/api

# 2. Restart dev server
npm run dev
```

### Issue: Port already in use
```javascript
// vite.config.js
server: { port: 3001 }  // Change port
```

### Issue: Backend CORS error
```javascript
// vite.config.js - Add proxy
server: {
  proxy: {
    '/api': 'http://localhost:5000'
  }
}
```

## 🎨 Import Examples

### Component Imports (with .jsx):
```javascript
import Login from './components/Auth/Login.jsx'
import Navbar from './components/Common/Navbar.jsx'
import TeacherDashboard from './components/Teacher/TeacherDashboard.jsx'
import { AuthContext } from './context/AuthContext.jsx'
```

### Service Imports (with .js):
```javascript
import api from './services/api.js'
import { login } from './services/authService.js'
import { CATEGORIES } from './utils/constants.js'
```

### CSS Imports:
```javascript
import './styles/App.css'
import './styles/Dashboard.css'
```

## 🚀 Production Build

```bash
# Build optimized production bundle
npm run build

# Output will be in dist/ folder
# Preview production build locally
npm run preview

# Deploy dist/ folder to your hosting
```

## 📊 File Size Reference

After `npm run build`, check bundle size:
```bash
# Typical sizes:
dist/index.html          ~1 KB
dist/assets/index.css    ~15-20 KB
dist/assets/index.js     ~150-200 KB (with all libraries)
```

## 🔗 Backend Integration

### 1. Ensure backend is running:
```bash
cd backend
npm run dev
# Backend running on http://localhost:5000
```

### 2. Start frontend:
```bash
cd client
npm run dev
# Frontend running on http://localhost:3000
```

### 3. Test API connection:
- Login at http://localhost:3000
- Check Network tab in DevTools
- Verify API calls to http://localhost:5000/api

## ✅ Final Verification

After setup, verify everything works:

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser at http://localhost:3000
# 4. You should see login page
# 5. Check console for errors (should be none)

# 6. Test login with demo credentials:
#    teacher1@test.com / password123
#    student1@test.com / password123
```

## 📚 Additional Resources

- Vite Docs: https://vitejs.dev
- React Router: https://reactrouter.com
- Chart.js: https://www.chartjs.org
- Axios: https://axios-http.com

---

## 🎉 You're Ready!

**Your setup with Vite and .jsx files is PERFECT!**

Key things to remember:
1. ✅ Use `VITE_` prefix for env variables
2. ✅ Entry point is `main.jsx`
3. ✅ `index.html` at root, not in public/
4. ✅ Run with `npm run dev`
5. ✅ All component imports need `.jsx` extension

**Everything else is the same as the artifacts I provided!** 🚀