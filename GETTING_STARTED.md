GETTING_STARTED.md

# Getting Started with Dashboard Energia

## Prerequisites

Before you start, make sure you have installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Docker & Docker Compose** - [Download](https://www.docker.com/products/docker-desktop)
- **Git** (optional) - [Download](https://git-scm.com/)

## Quick Start with Docker (Recommended)

### Step 1: Navigate to the project
```bash
cd "Dashboard energia"
```

### Step 2: Run the setup script
```bash
bash setup.sh
```

This will:
- Check if Docker is installed
- Create the backend `.env` file
- Start all services (PostgreSQL, Backend, Frontend)
- Display access information

### Step 3: Access the application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Database**: postgresql://dashboard_user:dashboard_password@localhost:5432/dashboard_energia

## Manual Setup (Without Docker)

### Backend Setup

1. **Navigate to backend**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup PostgreSQL**
   - Ensure PostgreSQL is running on your system
   - Create a database named `dashboard_energia`

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env and set DATABASE_URL to your PostgreSQL connection string
   ```

5. **Setup database with Prisma**
   ```bash
   npm run prisma:push
   ```

6. **Seed sample data (optional)**
   ```bash
   npx ts-node src/seed.ts
   ```

7. **Start the backend**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Open new terminal and navigate to frontend**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
   ```

4. **Start the frontend**
   ```bash
   npm start
   ```

The application will open at http://localhost:3000

## Usage Guide

### 1. Creating a Project
1. Click the **"+ New Project"** button in the sidebar
2. Enter the project name and optional description
3. Click **"Create Project"**

### 2. Adding Graphs
1. Select a project from the list
2. Click the **"+"** button next to "Graphs"
3. Enter the graph title
4. Choose a chart type (Line, Bar, or Area)
5. Click **"Create Graph"**

### 3. Adding Data Points
1. Select a graph to view it
2. Click the **"+"** button in the "Data Points" section
3. Enter a label (e.g., "January", "Week 1")
4. Enter a numeric value
5. Click **"Add Data Point"**
6. The chart will update automatically!

### 4. Managing Your Data
- **View data**: Click on any graph to see its data in a table below
- **Delete data**: Click the delete button on the project or graph header
- **Update values**: Edit data points through the form

## Database Schema

```
Project
├── id (UUID)
├── name (String)
├── description (String)
├── createdAt (DateTime)
├── updatedAt (DateTime)
└── Graph[]
    ├── id (UUID)
    ├── title (String)
    ├── type (String: 'line' | 'bar' | 'area')
    ├── projectId (UUID)
    ├── createdAt (DateTime)
    ├── updatedAt (DateTime)
    └── DataPoint[]
        ├── id (UUID)
        ├── name (String)
        ├── value (Float)
        ├── timestamp (DateTime)
        └── graphId (UUID)
```

## API Usage Examples

### Create a Project
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My First Project",
    "description": "A test project"
  }'
```

### Create a Graph
```bash
curl -X POST http://localhost:5000/api/graphs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Sales Data",
    "type": "bar",
    "projectId": "YOUR_PROJECT_ID"
  }'
```

### Add Data Points
```bash
curl -X POST http://localhost:5000/api/data-points \
  -H "Content-Type: application/json" \
  -d '{
    "name": "January",
    "value": 1500,
    "graphId": "YOUR_GRAPH_ID"
  }'
```

### Get All Projects
```bash
curl http://localhost:5000/api/projects
```

## Troubleshooting

### Port 5000 or 3000 already in use
**Error**: `Error: listen EADDRINUSE :::5000`

**Solution**: 
- Kill the process using that port
- Or change the port in `.env` (backend) or `package.json` (frontend)

### Database connection refused
**Error**: `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solution**:
- Ensure PostgreSQL is running
- Check DATABASE_URL in backend/.env
- Verify credentials

### Cannot reach backend from frontend
**Error**: CORS error in browser console

**Solution**:
- Ensure backend is running (`http://localhost:5000/health` should return `{"status":"ok"}`)
- Check REACT_APP_API_URL in frontend/.env
- Verify it matches your backend URL

### Docker containers not starting
**Error**: `ERROR: error while creating mount source path`

**Solution**:
- Ensure Docker daemon is running
- Run `docker-compose down` and then `docker-compose up -d`
- Check Docker logs: `docker-compose logs`

## Useful Commands

### With Docker
```bash
# Start all services
npm start

# Stop all services
npm stop

# View logs
npm run logs

# Access database shell
npm run db-shell
```

### Backend Development
```bash
cd backend

# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Generate Prisma client
npm run prisma:generate

# Push schema changes to database
npm run prisma:push

# Run migrations
npm run prisma:migrate
```

### Frontend Development
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Next Steps

1. **Customize the styling** - Edit CSS files in `frontend/src/components/`
2. **Add more chart types** - Modify `GraphViewer.tsx` to include Pie charts
3. **Add authentication** - Implement user login and project ownership
4. **Real-time updates** - Use WebSockets for live data updates
5. **Data import** - Add CSV/Excel file import functionality
6. **Export features** - Add data export to PDF/CSV

## Performance Tips

1. **Limit data points**: Keep graphs under 1000 data points for smooth rendering
2. **Batch operations**: Use the `/data-points/batch` endpoint for multiple points
3. **Database indexes**: Consider adding indexes on frequently queried fields
4. **Caching**: Implement caching layer for frequently accessed data

## Support & Resources

- **Prisma Documentation**: https://www.prisma.io/docs/
- **Recharts Documentation**: https://recharts.org/
- **React Documentation**: https://react.dev/
- **Express Documentation**: https://expressjs.com/
- **PostgreSQL Documentation**: https://www.postgresql.org/docs/

## Happy Dashboarding! 📊
