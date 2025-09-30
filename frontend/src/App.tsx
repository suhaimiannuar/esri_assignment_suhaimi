import React, { useState, useRef } from 'react';
import { Provider, useSelector } from 'react-redux';
import { store } from './store';
import FilterPanel from './components/FilterPanel';
import ResultsPanel from './components/ResultsPanel';
import MapProviderSelector from './components/MapProviderSelector';
import UnifiedMap from './components/UnifiedMap';
import { MapViewRef } from './components/MapView';
import { useAnalyzeRoadsMutation, useGetGeoJsonDataQuery } from './store/roadAnalysisApi';
import { Road } from './store/roadAnalysisApi';
import { FiltersState } from './store/filtersSlice';
import { MapProvider } from './types/mapProviders';
import './App.css';

const AppContent: React.FC = () => {
  const [results, setResults] = useState<Road[]>([]);
  const [selectedMapProvider, setSelectedMapProvider] = useState<MapProvider>(MapProvider.LEAFLET);
  const filters = useSelector((state: any) => state.filters) as FiltersState;
  const [analyzeRoads, { isLoading, error }] = useAnalyzeRoadsMutation();
  const { data: geoJsonData } = useGetGeoJsonDataQuery();
  const mapRef = useRef<MapViewRef>(null);

  const handleZoomToRoad = (roadId: string) => {
    mapRef.current?.zoomToRoad(roadId);
  };

  const handleProviderChange = (provider: MapProvider) => {
    setSelectedMapProvider(provider);
  };

  // Check which providers are available based on installed dependencies
  const getAvailableProviders = (): MapProvider[] => {
    const available: MapProvider[] = [MapProvider.LEAFLET]; // Always available
    
    // Check if MapLibre is installed
    try {
      require('maplibre-gl');
      available.push(MapProvider.MAPLIBRE);
    } catch {
      // MapLibre not available
    }
    
    // ArcGIS is shown but marked as unavailable for demo
    available.push(MapProvider.ARCGIS);
    
    return available;
  };

  const handleAnalyze = async () => {
    try {
      const request = {
        city: filters.city || undefined,
        roadType: filters.roadType || undefined,
        minimumLanes: filters.minimumLanes || undefined,
      };
      
      const result = await analyzeRoads(request).unwrap();
      setResults(result.topRoads);
    } catch (err) {
      console.error('Analysis failed:', err);
      setResults([]);
    }
  };

  const handleReset = () => {
    setResults([]);
  };

  return (
    <div className="app">
      {/* Full-screen map background */}
      <div className="map-container">
        <UnifiedMap 
          ref={mapRef}
          provider={selectedMapProvider}
          roads={results}
          geoJsonData={geoJsonData}
          selectedCity={filters.city || 'all'}
        />
      </div>

      {/* Floating left sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h1>🍔 Best Burger Teramat Viral</h1>
          <p>Find the perfect location for your new burger joint in Selangor</p>
        </div>
        
        <div className="sidebar-content">
          <FilterPanel 
            onAnalyze={handleAnalyze} 
            isAnalyzing={isLoading}
            onReset={handleReset}
          />
          
          {results.length > 0 && (
            <>
              <MapProviderSelector
                selectedProvider={selectedMapProvider}
                onProviderChange={handleProviderChange}
                availableProviders={getAvailableProviders()}
              />
              
              <ResultsPanel 
                roads={results} 
                isLoading={isLoading}
                error={error}
                onRoadClick={handleZoomToRoad}
              />
            </>
          )}
        </div>
      </div>

      {/* Footer - only show when no results to keep it minimal */}
      {results.length === 0 && (
        <footer className="app-footer">
          <p>© 2024 Best Burger Teramat Viral - Road Traffic Analysis System</p>
        </footer>
      )}
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
