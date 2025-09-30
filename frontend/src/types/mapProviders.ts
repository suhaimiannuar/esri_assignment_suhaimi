export enum MapProvider {
  LEAFLET = 'leaflet',
  MAPLIBRE = 'maplibre',
  ARCGIS = 'arcgis'
}

export interface MapProviderConfig {
  name: string;
  description: string;
  icon: string;
  component: React.ComponentType<any>;
  dependencies?: string[];
}

export const MAP_PROVIDERS: Record<MapProvider, MapProviderConfig> = {
  [MapProvider.LEAFLET]: {
    name: 'Leaflet',
    description: 'Open-source, lightweight mapping library',
    icon: '🗺️',
    component: null as any, // Will be set dynamically
    dependencies: ['leaflet', 'react-leaflet']
  },
  [MapProvider.MAPLIBRE]: {
    name: 'MapLibre GL JS',
    description: 'Vector maps with WebGL rendering',
    icon: '🌍',
    component: null as any,
    dependencies: ['maplibre-gl', 'react-map-gl']
  },
  [MapProvider.ARCGIS]: {
    name: 'ArcGIS SDK',
    description: 'Enterprise GIS mapping platform',
    icon: '🛰️',
    component: null as any,
    dependencies: ['@arcgis/core']
  }
};