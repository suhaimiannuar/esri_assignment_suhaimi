import React, { forwardRef, useImperativeHandle, useEffect, useRef, useMemo } from 'react';
import Map from '@arcgis/core/Map';
import MapView from '@arcgis/core/views/MapView';
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer';
import Graphic from '@arcgis/core/Graphic';
import Polyline from '@arcgis/core/geometry/Polyline';
import SimpleLineSymbol from '@arcgis/core/symbols/SimpleLineSymbol';
import { Road } from '../store/roadAnalysisApi';

export interface MapViewRef {
  zoomToRoad: (roadId: string) => void;
}

interface ArcGISViewProps {
  roads: Road[];
  geoJsonData: any;
  selectedCity: string;
}

const ArcGISView = forwardRef<MapViewRef, ArcGISViewProps>(({ roads, geoJsonData, selectedCity }, ref) => {
  const mapDiv = useRef<HTMLDivElement>(null);
  const mapView = useRef<MapView | null>(null);
  const graphicsLayer = useRef<GraphicsLayer | null>(null);

  // Filter GeoJSON data by selected city
  const filteredGeoJsonData = useMemo(() => {
    if (!geoJsonData?.features) return geoJsonData;
    
    if (!selectedCity || selectedCity === 'all') {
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
    zoomToRoad: async (roadId: string) => {
      console.log('ArcGIS: Attempting to zoom to road:', roadId);
      
      if (!mapView.current) {
        console.error('ArcGIS: MapView not available');
        return;
      }

      try {
        await mapView.current.when();
        console.log('ArcGIS: MapView is ready for zoom operation');
      } catch (error) {
        console.error('ArcGIS: Error waiting for MapView:', error);
        return;
      }

      if (!filteredGeoJsonData?.features) {
        console.error('ArcGIS: No filtered GeoJSON data available');
        return;
      }

      // Convert string roadId to number for comparison
      const numericRoadId = parseInt(roadId, 10);
      console.log('ArcGIS: Looking for road with numeric ID:', numericRoadId);

      const roadFeature = filteredGeoJsonData.features.find((feature: any) => 
        feature.properties?.id === numericRoadId
      );
      
      console.log('Found road feature:', roadFeature);
      
      if (roadFeature && roadFeature.geometry && roadFeature.geometry.coordinates) {
        const coordinates = roadFeature.geometry.coordinates;
        console.log('Road coordinates:', coordinates);
        
        const extent = {
          xmin: Math.min(...coordinates.map((c: number[]) => c[0])) - 0.005,
          ymin: Math.min(...coordinates.map((c: number[]) => c[1])) - 0.005,
          xmax: Math.max(...coordinates.map((c: number[]) => c[0])) + 0.005,
          ymax: Math.max(...coordinates.map((c: number[]) => c[1])) + 0.005,
          spatialReference: { wkid: 4326 }
        };
        
        console.log('Zooming to extent:', extent);
        
        try {
          await mapView.current.goTo(extent, {
            duration: 1000,
            easing: "ease-in-out"
          });
          
          console.log('Successfully zoomed to road');
          
          // Find the road data for popup
          const road = roads.find(r => r.id === roadId);
          if (road) {
            const rank = roads.findIndex(r => r.id === roadId) + 1;
            const centerPoint = {
              type: "point",
              longitude: (extent.xmin + extent.xmax) / 2,
              latitude: (extent.ymin + extent.ymax) / 2,
              spatialReference: { wkid: 4326 }
            };

            const popupContent = `
              <div style="font-family: Arial, sans-serif; font-size: 12px;">
                <h4 style="margin: 0 0 8px 0; color: #2c3e50;">
                  ${rank > 0 ? `🏆 #${rank} ` : ''}${road.roadName}
                </h4>
                <p><strong>📍 City:</strong> ${road.city}</p>
                <p><strong>🛣️ Type:</strong> ${road.roadType}</p>
                <p><strong>🚗 Lanes:</strong> ${road.lanes}</p>
                <p><strong>⚡ Speed:</strong> ${road.speedKph} km/h</p>
                <p><strong>🚦 Traffic:</strong> ${(road.trafficIndex * 100).toFixed(0)}%</p>
                <p><strong>🎯 Score:</strong> ${road.score.toFixed(1)}</p>
              </div>
            `;

            if (mapView.current?.popup) {
              mapView.current.popup.open({
                title: road.roadName,
                content: popupContent,
                location: centerPoint as any
              });
            }
          }
          
          // Highlight the road temporarily
          const highlightGraphic = new Graphic({
            geometry: new Polyline({
              paths: [coordinates],
              spatialReference: { wkid: 4326 }
            }),
            symbol: new SimpleLineSymbol({
              color: [255, 107, 107],
              width: 8,
              style: 'solid'
            })
          });
          
          if (graphicsLayer.current) {
            graphicsLayer.current.add(highlightGraphic);
            
            // Remove highlight after 2 seconds
            setTimeout(() => {
              if (graphicsLayer.current) {
                graphicsLayer.current.remove(highlightGraphic);
              }
            }, 2000);
          }
        } catch (error) {
          console.error('ArcGIS: Error during zoom operation:', error);
        }
      } else {
        console.warn('ArcGIS: Road feature not found or missing geometry for id:', roadId, '(numeric:', numericRoadId, ')');
      }
    }
  }), [filteredGeoJsonData, roads]);

  const getTrafficColor = (trafficIndex: number): [number, number, number] => {
    if (trafficIndex >= 0.8) return [231, 76, 60];  // Red
    if (trafficIndex >= 0.6) return [243, 156, 18]; // Orange
    if (trafficIndex >= 0.4) return [241, 196, 15]; // Yellow
    return [46, 204, 113]; // Green
  };

  useEffect(() => {
    if (mapDiv.current && !mapView.current) {
      console.log('Initializing ArcGIS Map...');
      
      // Initialize ArcGIS Map and MapView
      const map = new Map({
        basemap: 'streets-navigation-vector'
      });

      const view = new MapView({
        container: mapDiv.current,
        map: map,
        center: [101.5183, 3.0738], // Selangor center
        zoom: 9
      });

      // Create graphics layer for roads
      const layer = new GraphicsLayer({
        title: 'Road Traffic Data'
      });

      map.add(layer);
      
      mapView.current = view;
      graphicsLayer.current = layer;

      // Wait for view to load then add road graphics
      view.when(() => {
        console.log('ArcGIS Map loaded successfully');
        // Initial render will be handled by the effect below
      }).catch((error) => {
        console.error('Error loading ArcGIS Map:', error);
      });
    }

    // Cleanup on unmount
    return () => {
      if (mapView.current) {
        mapView.current.destroy();
        mapView.current = null;
        graphicsLayer.current = null;
      }
    };
  }, []);

  // Effect to update roads when data changes
  useEffect(() => {
    if (mapView.current && graphicsLayer.current && filteredGeoJsonData?.features) {
      // Clear existing graphics
      graphicsLayer.current.removeAll();
      
      console.log('Adding road graphics to ArcGIS map...');
      
      // Add road graphics
      filteredGeoJsonData.features.forEach((feature: any) => {
        if (feature.geometry && feature.geometry.coordinates) {
          const coordinates = feature.geometry.coordinates;
          const properties = feature.properties;
          
          const polyline = new Polyline({
            paths: [coordinates],
            spatialReference: { wkid: 4326 }
          });

          const trafficIndex = properties?.traffic_index || 0;
          const color = getTrafficColor(trafficIndex);
          
          const symbol = new SimpleLineSymbol({
            color: color,
            width: Math.max(2, (properties?.lanes || 1) * 1.5),
            style: 'solid'
          });

          const graphic = new Graphic({
            geometry: polyline,
            symbol: symbol,
            attributes: properties
          });

          if (graphicsLayer.current) {
            graphicsLayer.current.add(graphic);
          }
        }
      });

      console.log(`Added ${filteredGeoJsonData.features.length} road graphics to ArcGIS map`);
    }
  }, [filteredGeoJsonData]);

  return (
    <div 
      ref={mapDiv} 
      style={{ 
        height: '100vh', 
        width: '100%'
      }} 
    />
  );
});

ArcGISView.displayName = 'ArcGISView';

export default ArcGISView;