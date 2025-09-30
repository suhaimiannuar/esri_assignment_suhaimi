# Best Burger Teramat Viral - Road Traffic Analysis

A full-stack application to analyze road traffic data and suggest optimal locations for new burger joints in Selangor, Malaysia.

## Project Structure

```
├── backend/           # .NET 8 Web API
│   ├── Controllers/   # API controllers
│   ├── Models/        # Data models
│   ├── Services/      # Business logic
│   └── Data/          # Dataset files
├── frontend/          # React + TypeScript app
└── README.md
```

## Features

### Backend (.NET 8 Web API)
- Health check endpoint (`GET /api/health`)
- Road analysis endpoint (`POST /api/analysis`)
- Filter by city, road type, and minimum lanes
- Scoring algorithm based on traffic index, lanes, road type, and direction
- Helper endpoints for cities and road types

### Frontend (React + Redux Toolkit)
- Interactive filtering controls
- Top 10 road recommendations display
- Real-time API integration with RTK Query
- Responsive design
- **Bonus**: Map visualization with Leaflet

## Quick Start

**Important**: Since the terminal can only run one process at a time, you'll need to run the backend and frontend in separate terminal windows/tabs.

### Option 1: Manual Start
1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   dotnet restore
   dotnet run
   ```
   Backend will be available at `http://localhost:5000`

2. **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend will be available at `http://localhost:3000`

### Option 2: Quick Instructions
```bash
./start-dev.sh
```
This will show you the commands to run in separate terminals.

## API Endpoints

### Health Check
```http
GET /api/health
```

### Road Analysis
```http
POST /api/analysis
Content-Type: application/json

{
  "city": "Shah Alam",
  "minimumLanes": 2,
  "roadType": "expressway"
}
```

### Get Available Cities
```http
GET /api/analysis/cities
```

### Get GeoJSON Data
```http
GET /api/data/geojson
```

## Dataset

The application uses mock data from `backend/Data/selangor_roads_mock.csv` and `backend/Data/selangor_roads_mock.geojson` containing:
- Road ID, name, and city
- Road type (expressway, primary, secondary)
- Number of lanes and speed limits
- Traffic index (0.0 to 1.0)
- Direction (one_way, two_way)
- Geographic coordinates (WKT format)

## Scoring Algorithm

Roads are scored based on:
1. **Traffic Index** (primary factor): Higher traffic = more potential customers
2. **Number of Lanes**: More lanes = better accessibility
3. **Road Type**: Expressway > Primary > Secondary
4. **Direction**: Two-way roads get bonus points for visibility

## Technologies Used

### Backend
- .NET 8 Web API
- CsvHelper for data parsing
- Swagger for API documentation
- CORS enabled for React frontend

### Frontend
- React 18 with TypeScript
- Redux Toolkit for state management
- RTK Query for API calls
- Leaflet for map visualization
- Material-UI or similar for components

## Development Notes

- Target development time: 6-10 hours
- Error handling and validation included
- Clean, modular code structure
- Extensible scoring algorithm

## Future Enhancements

If more time were available:
1. Database integration (PostgreSQL with PostGIS)
2. Advanced spatial analysis
3. Real-time traffic data integration
4. Machine learning for location prediction
5. User authentication and saved analyses
6. Export functionality (PDF reports)
7. Mobile-responsive design improvements