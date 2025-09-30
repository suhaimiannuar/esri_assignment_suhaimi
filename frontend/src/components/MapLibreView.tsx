import React, { forwardRef, useImperativeHandle } from 'react';
import Map, { Source, Layer } from 'react-map-gl/maplibre';
import { Road } from '../store/roadAnalysisApi';
import 'maplibre-gl/dist/maplibre-gl.css';
import './MapLibreView.css';

export interface MapViewRef {
  zoomToRoad: (roadId: string) => void;
}

interface MapLibreViewProps {
  roads: Road[];
  geoJsonData?: any;
  selectedCity?: string;
}

const MapLibreView = forwardRef<MapViewRef, MapLibreViewProps>(({ roads, geoJsonData, selectedCity }, ref) => {
  const [map, setMap] = React.useState<any>(null);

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

  useImperativeHandle(ref, () => ({
    zoomToRoad: (roadId: string) => {
      if (map && filteredGeoJsonData) {
        const roadFeature = filteredGeoJsonData.features?.find((feature: any) => 
          feature.properties?.id === roadId
        );
        
        if (roadFeature && roadFeature.geometry) {
          // Calculate bounds from coordinates
          let minLng = Infinity, minLat = Infinity, maxLng = -Infinity, maxLat = -Infinity;
          
          if (roadFeature.geometry.type === 'LineString') {
            roadFeature.geometry.coordinates.forEach(([lng, lat]: [number, number]) => {
              minLng = Math.min(minLng, lng);
              minLat = Math.min(minLat, lat);
              maxLng = Math.max(maxLng, lng);
              maxLat = Math.max(maxLat, lat);
            });
            
            // Add padding
            const padding = 0.01;
            map.fitBounds([
              [minLng - padding, minLat - padding],
              [maxLng + padding, maxLat + padding]
            ], {
              maxZoom: 15,
              duration: 1000
            });
          }
        }
      }
    }
  }), [map, filteredGeoJsonData]);

  const getTrafficColor = (trafficIndex: number) => {
    if (trafficIndex >= 0.8) return '#e74c3c';
    if (trafficIndex >= 0.6) return '#f39c12';
    if (trafficIndex >= 0.4) return '#f1c40f';
    return '#2ecc71';
  };

  // Create layer style based on roads data
  const createRoadStyle = () => {
    const baseStyle: any = {
      'line-color': ['case', ['has', 'traffic_index'], 
        ['interpolate', ['linear'], ['get', 'traffic_index'],
          0, '#2ecc71',
          0.4, '#f1c40f', 
          0.6, '#f39c12',
          0.8, '#e74c3c'
        ], '#cccccc'
      ],
      'line-width': ['case',
        ['in', ['get', 'id'], ['literal', roads.map(r => r.id)]], 6, 3
      ],
      'line-opacity': ['case',
        ['in', ['get', 'id'], ['literal', roads.map(r => r.id)]], 1, 0.7
      ]
    };
    
    return baseStyle;
  };

  if (!filteredGeoJsonData) {
    return (
      <div className="maplibre-view">
        <div className="map-placeholder">
          <h4>🌍 MapLibre GL Map</h4>
          <p>Loading GeoJSON data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="maplibre-view">
      <h4>🌍 Road Traffic Map (MapLibre GL)</h4>
      <p className="map-description">
        Vector-based map with WebGL rendering. Road segments colored by traffic intensity.
      </p>
      
      <Map
        initialViewState={{
          longitude: 101.5183,
          latitude: 3.0738,
          zoom: 9
        }}
        style={{ width: '100%', height: '100vh' }}
        mapStyle="https://demotiles.maplibre.org/style.json"
        onLoad={(event) => setMap(event.target)}
        onClick={(event) => {
          // Handle click on roads for popup
          const features = map?.queryRenderedFeatures(event.point, {
            layers: ['roads-layer']
          });
          
          if (features && features.length > 0) {
            const feature = features[0];
            const props = feature.properties;
            const road = roads.find(r => r.id === props?.id);
            const rank = roads.findIndex(r => r.id === props?.id) + 1;
            
            const popupContent = `
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                <h4 style="margin: 0 0 8px 0; color: #2c3e50;">
                  ${rank > 0 ? `🏆 #${rank} ` : ''}${props?.road_name || 'Unknown Road'}
                </h4>
                <p><strong>📍 City:</strong> ${props?.city}</p>
                <p><strong>🛣️ Type:</strong> ${props?.road_type}</p>
                <p><strong>🚗 Lanes:</strong> ${props?.lanes}</p>
                <p><strong>⚡ Speed:</strong> ${props?.speed_kph} km/h</p>
                <p><strong>🚦 Traffic:</strong> ${(props?.traffic_index * 100).toFixed(0)}%</p>
                ${road ? `<p><strong>🎯 Score:</strong> ${road.score.toFixed(1)}</p>` : ''}
              </div>
            `;
            
            new (window as any).maplibregl.Popup()
              .setLngLat(event.lngLat)
              .setHTML(popupContent)
              .addTo(map);
          }
        }}
      >
        <Source id="roads" type="geojson" data={filteredGeoJsonData} key={`roads-${selectedCity}-${roads.length}`}>
          <Layer
            id="roads-layer"
            type="line"
            paint={createRoadStyle()}
          />
        </Source>
      </Map>
      
      <div className="maplibre-legend">
        <strong>Traffic Intensity:</strong>
        <span className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#e74c3c' }}></span>
          High (80%+)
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
      </div>
    </div>
  );
});

MapLibreView.displayName = 'MapLibreView';

export default MapLibreView;