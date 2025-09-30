import React, { forwardRef, useImperativeHandle } from 'react';
import { MapProvider } from '../types/mapProviders';
import { MapViewRef } from './MapView';
import { Road } from '../store/roadAnalysisApi';
import MapView from './MapView';
import MapLibreView from './MapLibreView';
import ArcGISView from './ArcGISView';
import './UnifiedMap.css';

interface UnifiedMapProps {
  provider: MapProvider;
  roads: Road[];
  geoJsonData?: any;
  selectedCity: string;
}

const UnifiedMap = forwardRef<MapViewRef, UnifiedMapProps>(({ provider, roads, geoJsonData, selectedCity }, ref) => {
  const leafletMapRef = React.useRef<MapViewRef>(null);
  const maplibreMapRef = React.useRef<MapViewRef>(null);
  const arcgisMapRef = React.useRef<MapViewRef>(null);

  useImperativeHandle(ref, () => ({
    zoomToRoad: (roadId: string) => {
      switch (provider) {
        case MapProvider.LEAFLET:
          leafletMapRef.current?.zoomToRoad(roadId);
          break;
        case MapProvider.MAPLIBRE:
          maplibreMapRef.current?.zoomToRoad(roadId);
          break;
        case MapProvider.ARCGIS:
          arcgisMapRef.current?.zoomToRoad(roadId);
          break;
      }
    }
  }), [provider]);

  const renderMap = () => {
    switch (provider) {
      case MapProvider.LEAFLET:
        return (
          <MapView
            ref={leafletMapRef}
            roads={roads}
            geoJsonData={geoJsonData}
            selectedCity={selectedCity}
          />
        );
      
      case MapProvider.MAPLIBRE:
        return (
          <MapLibreView
            ref={maplibreMapRef}
            roads={roads}
            geoJsonData={geoJsonData}
            selectedCity={selectedCity}
          />
        );
      
      case MapProvider.ARCGIS:
        return (
          <ArcGISView
            ref={arcgisMapRef}
            roads={roads}
            geoJsonData={geoJsonData}
            selectedCity={selectedCity}
          />
        );
      
      default:
        return (
          <MapView
            ref={leafletMapRef}
            roads={roads}
            geoJsonData={geoJsonData}
            selectedCity={selectedCity}
          />
        );
    }
  };

  return <div className="unified-map-container">{renderMap()}</div>;
});

UnifiedMap.displayName = 'UnifiedMap';

export default UnifiedMap;