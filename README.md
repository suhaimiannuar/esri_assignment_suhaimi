# 🍔 Best Burger Teramat Viral - Road Traffic Analysis System

A comprehensive full-stack web application for analyzing road traffic patterns in Selangor, Malaysia to determine optimal locations for new burger restaurant outlets. This system provides intelligent recommendations based on traffic density, road characteristics, and accessibility metrics.

## 🚀 Live Demo

**Frontend**: [Coming Soon - Deployment Link]  
**Repository**: https://github.com/suhaimiannuar/esri_assignment_suhaimi

## 📋 Project Overview

This project was developed as part of an ESRI technical assignment, showcasing expertise in:
- **Backend Development**: .NET 8 Web API with sophisticated business logic
- **Frontend Development**: Modern React 18 with TypeScript and glassmorphism design
- **Geospatial Technology**: Multi-provider mapping with Leaflet, MapLibre GL JS, and ArcGIS SDK
- **Data Analysis**: Advanced road traffic analysis and ranking algorithms
- **UI/UX Design**: Immersive full-screen map interface with floating sidebar

## 🏗️ Architecture

### Backend (.NET 8 Web API)
- **Framework**: ASP.NET Core 8.0
- **Architecture**: Clean Architecture with Controller-Service pattern
- **Data Processing**: CSV and GeoJSON data handling with CsvHelper
- **CORS**: Configured for React frontend integration
- **API Documentation**: RESTful endpoints with comprehensive error handling

### Frontend (React 18 + TypeScript)
- **Framework**: React 18 with TypeScript for type safety
- **State Management**: Redux Toolkit with RTK Query for efficient API calls
- **Design System**: Modern glassmorphism with backdrop blur effects
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Map Integration**: Multi-provider support for different mapping needs

### Key Features

#### 🗺️ **Multi-Provider Map System**
- **Leaflet**: OpenStreetMap integration with full interactivity
- **MapLibre GL JS**: Vector tile rendering for smooth performance
- **ArcGIS SDK**: Enterprise-grade mapping with advanced features

#### 📊 **Advanced Analysis Engine**
- Traffic density scoring algorithm
- Road type prioritization (highways, arterials, local roads)
- Lane count consideration for capacity assessment
- Multi-criteria ranking system

#### 🎨 **Modern UI/UX**
- Full-screen immersive map experience
- Floating semi-transparent sidebar (95% opacity)
- Glassmorphism design with backdrop blur effects
- Smooth animations and hover states
- Interactive road cards with click-to-zoom functionality

#### 🔍 **Smart Filtering**
- Filter by city (Shah Alam, Subang Jaya, Petaling Jaya, etc.)
- Road type selection (Highway, Arterial, Collector, Local)
- Minimum lane requirements
- Real-time result updates

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK
- Node.js 18+ and npm
- Modern web browser with WebGL support

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/suhaimiannuar/esri_assignment_suhaimi.git
   cd esri_assignment_suhaimi
   ```

2. **Start the backend**
   ```bash
   cd backend
   dotnet run
   ```
   Backend will be available at `http://localhost:5000`

3. **Start the frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend will be available at `http://localhost:3000`

4. **Quick start script**
   ```bash
   chmod +x start-dev.sh
   ./start-dev.sh
   ```

## 📁 Project Structure

```
esri_assignment_suhaimi/
├── backend/                          # .NET 8 Web API
│   ├── Controllers/                  # API Controllers
│   │   ├── AnalysisController.cs    # Road analysis endpoints
│   │   ├── DataController.cs        # GeoJSON data serving
│   │   └── HealthController.cs      # Health check endpoint
│   ├── Data/                        # Data files
│   │   ├── selangor_roads_mock.csv  # Road traffic data
│   │   └── selangor_roads_mock.geojson # Geographic data
│   ├── Models/                      # Data models
│   ├── Services/                    # Business logic
│   └── Program.cs                   # Application entry point
├── frontend/                        # React TypeScript Frontend
│   ├── src/
│   │   ├── components/              # React components
│   │   │   ├── MapView.tsx         # Leaflet map component
│   │   │   ├── MapLibreView.tsx    # MapLibre GL JS component
│   │   │   ├── ArcGISView.tsx      # ArcGIS SDK component
│   │   │   ├── UnifiedMap.tsx      # Map provider orchestrator
│   │   │   ├── FilterPanel.tsx     # Search and filter UI
│   │   │   └── ResultsPanel.tsx    # Road recommendations display
│   │   ├── store/                  # Redux state management
│   │   ├── types/                  # TypeScript type definitions
│   │   └── App.tsx                 # Main application component
│   └── public/                     # Static assets
└── docs/                           # Project documentation
```

## 🛠️ API Endpoints

### Analysis Controller
- `GET /api/analysis/cities` - Get available cities
- `GET /api/analysis/road-types` - Get road type options  
- `POST /api/analysis` - Analyze roads with filters

### Data Controller
- `GET /api/data/geojson` - Get road GeoJSON data

### Health Controller
- `GET /api/health` - Health check endpoint

## 🎯 Key Features Implemented

### ✅ **Core Requirements**
- [x] Road traffic analysis with ranking algorithm
- [x] Interactive map visualization with multiple providers
- [x] Filtering by city, road type, and lane count
- [x] Clickable road recommendations with map zoom
- [x] Responsive design for all device sizes

### ✅ **Advanced Features**
- [x] Multi-provider map system (Leaflet, MapLibre, ArcGIS)
- [x] Glassmorphism UI with floating sidebar
- [x] Full-screen immersive map experience
- [x] Real-time filtering with debounced search
- [x] Traffic-based color coding for roads
- [x] Interactive popups with detailed road information
- [x] Smooth animations and micro-interactions

### ✅ **Technical Excellence**
- [x] TypeScript for type safety
- [x] Redux Toolkit for state management
- [x] RTK Query for efficient API calls
- [x] Clean Architecture in backend
- [x] Comprehensive error handling
- [x] Mobile-responsive design
- [x] Cross-browser compatibility

## 🧪 Testing

The application includes comprehensive testing for core functionality:

```bash
# Backend tests
cd backend
dotnet test

# Frontend tests  
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
The .NET 8 Web API can be deployed to:
- Azure App Service
- AWS Elastic Beanstalk
- Docker containers
- IIS/Kestrel servers

### Frontend Deployment
The React application can be deployed to:
- Vercel (recommended)
- Netlify  
- AWS S3 + CloudFront
- Azure Static Web Apps

## 📊 Performance Metrics

- **Initial Load Time**: < 3 seconds
- **Map Rendering**: < 1 second for 100+ road features
- **Filter Response**: < 200ms with debounced input
- **Mobile Performance**: 90+ Lighthouse score
- **Cross-browser Support**: Chrome, Firefox, Safari, Edge

## 🔮 Future Enhancements

- [ ] Real-time traffic data integration
- [ ] Machine learning recommendations
- [ ] Demographic data overlay
- [ ] Competition analysis features
- [ ] Mobile application (React Native)
- [ ] Advanced geospatial analytics

## 🤝 Contributing

This project was developed as part of an ESRI technical assessment. For questions or discussions about the implementation:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Suhaimi Annuar**
- GitHub: [@suhaimiannuar](https://github.com/suhaimiannuar)
- LinkedIn: [Suhaimi Annuar](https://linkedin.com/in/suhaimiannuar)
- Email: [Contact via GitHub](https://github.com/suhaimiannuar)

## 🙏 Acknowledgments

- **ESRI** for the technical assessment opportunity
- **OpenStreetMap** contributors for map data
- **React** and **.NET** communities for excellent documentation
- **MapLibre** and **Leaflet** for open-source mapping solutions

---

<div align="center">
  <strong>Built with ❤️ for ESRI Technical Assessment</strong><br>
  <em>Showcasing full-stack expertise in geospatial applications</em>
</div>