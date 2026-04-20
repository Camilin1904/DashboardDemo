# Dashboard Energia 📊

A full-stack web application for creating and managing data projects with interactive graphs. Built with React, Node.js/Express, and PostgreSQL.

## Features

- ✅ Create and manage projects
- ✅ Add multiple graphs per project
- ✅ Support for multiple chart types (Line, Bar, Area)
- ✅ Add and manage data points for each graph
- ✅ Real-time data visualization with Recharts
- ✅ PostgreSQL database with Prisma ORM
- ✅ RESTful API backend
- ✅ Responsive design
- ✅ Docker support for easy deployment

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Language**: TypeScript

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Styling**: CSS3

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose

## Project Structure

```
dashboard-energia/
├── backend/
│   ├── src/
│   │   ├── server.ts          # Express server entry point
│   │   ├── db.ts              # Prisma client
│   │   └── routes/
│   │       ├── projects.ts    # Projects endpoints
│   │       ├── graphs.ts      # Graphs endpoints
│   │       └── dataPoints.ts  # Data points endpoints
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.tsx            # Main app component
│   │   ├── components/        # React components
│   │   └── services/          # API client
│   ├── public/
│   └── Dockerfile
├── prisma/
│   └── schema.prisma          # Database schema
├── docker-compose.yml
└── README.md
```

## Quick Start

### Using Docker Compose (Recommended)

1. **Clone and navigate to the project**
```bash
cd "Dashboard energia"
```

2. **Start all services**
```bash
docker-compose up -d
```

3. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Database: localhost:5432

### Manual Setup

#### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Update DATABASE_URL in .env**
```
DATABASE_URL="postgresql://user:password@localhost:5432/dashboard_energia"
```

5. **Setup database**
```bash
npm run prisma:push
```

6. **Start backend**
```bash
npm run dev
```

#### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
```bash
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

4. **Start frontend**
```bash
npm start
```

## Database Schema

The application uses three main models:

### Project
- `id`: Unique identifier
- `name`: Project name
- `description`: Optional description
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp
- `graphs`: Related graphs

### Graph
- `id`: Unique identifier
- `title`: Graph title
- `type`: Chart type (line, bar, area)
- `projectId`: Parent project
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp
- `dataPoints`: Related data points

### DataPoint
- `id`: Unique identifier
- `name`: Label for the data point
- `value`: Numeric value
- `timestamp`: When the data was recorded
- `graphId`: Parent graph

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get specific project with graphs
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Graphs
- `GET /api/graphs/project/:projectId` - Get graphs for a project
- `GET /api/graphs/:id` - Get specific graph with data points
- `POST /api/graphs` - Create new graph
- `PUT /api/graphs/:id` - Update graph
- `DELETE /api/graphs/:id` - Delete graph

### Data Points
- `GET /api/data-points/graph/:graphId` - Get data points for a graph
- `POST /api/data-points` - Add single data point
- `POST /api/data-points/batch` - Add multiple data points
- `PUT /api/data-points/:id` - Update data point
- `DELETE /api/data-points/:id` - Delete data point

## Usage

1. **Create a Project**
   - Click "New Project" button
   - Enter project name and optional description
   - Click "Create Project"

2. **Add Graphs**
   - Select a project
   - Click "+" next to "Graphs"
   - Enter graph title and select chart type
   - Click "Create Graph"

3. **Add Data Points**
   - Select a graph
   - Click "+" in the data points section
   - Enter label and numeric value
   - Click "Add Data Point"

4. **Visualize**
   - Watch your data appear on the chart in real-time
   - Charts update automatically as you add more data

## Configuration

### Environment Variables

**Backend (.env)**
- `DATABASE_URL`: PostgreSQL connection string
- `PORT`: Server port (default: 5000)

**Frontend (.env)**
- `REACT_APP_API_URL`: Backend API URL (default: http://localhost:5000/api)

## Development

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Building for Production

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

## Troubleshooting

### Database Connection Issues
1. Ensure PostgreSQL is running
2. Check DATABASE_URL in .env
3. Verify credentials

### Port Already in Use
- Backend: Change PORT in .env
- Frontend: Change port in package.json start script
- Database: Change port in docker-compose.yml

### API Not Responding
1. Check backend is running (http://localhost:5000/health)
2. Verify REACT_APP_API_URL in frontend .env
3. Check browser console for CORS errors

## License

MIT

## Support

For issues and questions, please open an issue in the repository.

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time WebSocket updates
- [ ] Advanced data analysis and statistics
- [ ] Export data to CSV/PDF
- [ ] Custom color themes for graphs
- [ ] Data point import/bulk upload
- [ ] Scheduled data collection
- [ ] Graph sharing and collaboration
- [ ] Mobile app
