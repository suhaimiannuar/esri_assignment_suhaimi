import React, { useEffect, forwardRef, useImperativeHandle } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Road } from '../store/roadAnalysisApi';
import './MapView.css';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  roads: Road[];
  geoJsonData?: any;
  selectedCity?: string;
}

export interface MapViewRef {
  zoomToRoad: (roadId: string) => void;
}

// Component to handle map bounds and expose map controls
const MapController: React.FC<{ 
  bounds: L.LatLngBounds | null; 
  onMapReady: (map: L.Map) => void;
}> = ({ bounds, onMapReady }) => {
  const map = useMap();
  
  useEffect(() => {
    onMapReady(map);
  }, [map, onMapReady]);
  
  useEffect(() => {
    if (bounds && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [bounds, map]);
  
  return null;
};

const MapView = forwardRef<MapViewRef, MapViewProps>(({ roads, geoJsonData, selectedCity }, ref) => {
  const [bounds, setBounds] = React.useState<L.LatLngBounds | null>(null);
  const [map, setMap] = React.useState<L.Map | null>(null);
  const [geoJsonLayer, setGeoJsonLayer] = React.useState<L.GeoJSON | null>(null);

  // Filter GeoJSON data based on selected city
  const filteredGeoJsonData = React.useMemo(() => {
    if (!geoJsonData || !selectedCity || selectedCity === '') {
      return geoJsonData;
    }
    
    return {
      ...geoJsonData,
      features: geoJsonData.features.filter((feature: any) => 
        feature.properties?.city === selectedCity
      )
    };
  }, [geoJsonData, selectedCity]);

  // Expose zoomToRoad function via ref
  useImperativeHandle(ref, () => ({
    zoomToRoad: (roadId: string) => {
      if (map && geoJsonLayer && geoJsonData) {
        // Find the road feature in GeoJSON
        const roadFeature = geoJsonData.features?.find((feature: any) => 
          feature.properties?.id === roadId
        );
        
        if (roadFeature && roadFeature.geometry) {
          // Create a temporary layer to get bounds
          const tempLayer = L.geoJSON(roadFeature);
          const roadBounds = tempLayer.getBounds();
          
          // Zoom to the road with some padding
          map.fitBounds(roadBounds, { 
            padding: [50, 50],
            maxZoom: 15 
          });
          
          // Highlight the specific road temporarily
          geoJsonLayer.eachLayer((layer: any) => {
            if (layer.feature?.properties?.id === roadId) {
              // Flash the road by changing its style temporarily
              const originalStyle = layer.options;
              layer.setStyle({
                color: '#ff6b6b',
                weight: 8,
                opacity: 1,
                dashArray: undefined
              });
              
              // Reset after 2 seconds
              setTimeout(() => {
                const trafficIndex = layer.feature.properties.traffic_index || 0;
                const isTopRoad = roads.some(r => r.id === roadId);
                layer.setStyle({
                  color: getTrafficColor(trafficIndex),
                  weight: isTopRoad ? 6 : 3,
                  opacity: isTopRoad ? 1 : 0.7,
                  dashArray: isTopRoad ? undefined : '10, 5'
                });
              }, 2000);
              
              // Open popup if exists
              if (layer.getPopup()) {
                layer.openPopup();
              }
            }
          });
        }
      }
    }
  }), [map, geoJsonLayer, geoJsonData, roads]);

  const getTrafficColor = (trafficIndex: number) => {
    if (trafficIndex >= 0.8) return '#e74c3c'; // High traffic - red
    if (trafficIndex >= 0.6) return '#f39c12'; // Medium-high traffic - orange
    if (trafficIndex >= 0.4) return '#f1c40f'; // Medium traffic - yellow
    return '#2ecc71'; // Low traffic - green
  };

  const onEachFeature = (feature: any, layer: L.Layer) => {
    if (feature.properties) {
      const props = feature.properties;
      const road = roads.find(r => r.id === props.id);
      const rank = roads.findIndex(r => r.id === props.id) + 1;
      
      const isTopRoad = rank > 0;
      const trafficPercent = ((props.traffic_index || props.trafficIndex) * 100).toFixed(0);
      
      const popupContent = `
        <div class="map-popup">
          <h4>${isTopRoad ? `🏆 #${rank} ` : ''}${props.road_name || props.roadName}</h4>
          <p><strong>📍 City:</strong> ${props.city}</p>
          <p><strong>🛣️ Type:</strong> ${props.road_type || props.roadType}</p>
          <p><strong>🚗 Lanes:</strong> ${props.lanes}</p>
          <p><strong>⚡ Speed:</strong> ${props.speed_kph || props.speedKph} km/h</p>
          <p><strong>🚦 Traffic:</strong> <span style="color: ${getTrafficColor(props.traffic_index || props.trafficIndex)}; font-weight: bold;">${trafficPercent}%</span></p>
          ${road ? `<p><strong>🎯 Score:</strong> ${road.score.toFixed(1)}</p>` : ''}
          ${isTopRoad ? '<p style="color: #d35400; font-weight: bold;">⭐ Top Recommendation!</p>' : ''}
        </div>
      `;
      
      layer.bindPopup(popupContent);
      
      // Update bounds
      if (layer instanceof L.Polyline) {
        const layerBounds = layer.getBounds();
        setBounds(prevBounds => 
          prevBounds ? prevBounds.extend(layerBounds) : layerBounds
        );
      }
    }
  };

  const onMapReady = React.useCallback((mapInstance: L.Map) => {
    setMap(mapInstance);
  }, []);

  const onGeoJsonReady = React.useCallback((layer: L.GeoJSON) => {
    setGeoJsonLayer(layer);
  }, []);

  const style = (feature: any) => {
    const trafficIndex = feature.properties?.traffic_index || feature.properties?.trafficIndex || 0;
    const isTopRoad = roads.some(r => r.id === feature.properties?.id);
    
    // Get color based on traffic intensity
    const color = getTrafficColor(trafficIndex);
    
    return {
      color: color,
      weight: isTopRoad ? 6 : 3, // Thicker lines for top roads
      opacity: isTopRoad ? 1 : 0.7,
      dashArray: isTopRoad ? undefined : '10, 5', // Solid lines for top roads, dashed for others
    };
  };

  if (!geoJsonData) {
    return (
      <div className="map-view">
        <div className="map-placeholder">
          <h4>🗺️ Map View</h4>
          <p>GeoJSON data not available</p>
          <p>The map would show road segments colored by traffic intensity.</p>
        </div>
      </div>
    );
  }

  // Default center for Selangor
  const defaultCenter: [number, number] = [3.0738, 101.5183];

  return (
    <div className="map-view">
      <h4>🗺️ Road Traffic Map</h4>
      <p className="map-description">
        Road segments are colored by traffic intensity. Top recommendations appear as thick solid lines.
      </p>
      <p className="map-legend">
        <strong>Traffic Intensity:</strong>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#e74c3c' }}></span>
          High Traffic (80%+)
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#f39c12' }}></span>
          Medium-High (60-80%)
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#f1c40f' }}></span>
          Medium (40-60%)
        </span>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#2ecc71' }}></span>
          Low (&lt;40%)
        </span>
      </p>
      <p className="map-instructions">
        <strong>💡 Tip:</strong> Click on any road line to see details. Top recommendations are shown as thick solid lines.
      </p>
      
      <MapContainer
        center={defaultCenter}
        zoom={10}
        className="leaflet-container"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {filteredGeoJsonData && (
          <GeoJSON
            key={`${selectedCity}-${roads.length}`} // Force re-render when city changes
            data={filteredGeoJsonData}
            style={style}
            onEachFeature={onEachFeature}
            ref={onGeoJsonReady}
          />
        )}
        
        <MapController bounds={bounds} onMapReady={onMapReady} />
      </MapContainer>
    </div>
  );
});

MapView.displayName = 'MapView';

export default MapView;