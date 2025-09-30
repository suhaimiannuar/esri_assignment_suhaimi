import React from 'react';
import { MapProvider, MAP_PROVIDERS } from '../types/mapProviders';
import './MapProviderSelector.css';

interface MapProviderSelectorProps {
  selectedProvider: MapProvider;
  onProviderChange: (provider: MapProvider) => void;
  availableProviders: MapProvider[];
}

const MapProviderSelector: React.FC<MapProviderSelectorProps> = ({
  selectedProvider,
  onProviderChange,
  availableProviders
}) => {
  return (
    <div className="map-provider-selector">
      <h4>🗺️ Map Provider</h4>
      <p className="selector-description">Choose your preferred mapping technology</p>
      
      <div className="provider-options">
        {availableProviders.map(provider => {
          const config = MAP_PROVIDERS[provider];
          const isSelected = selectedProvider === provider;
          const isAvailable = availableProviders.includes(provider);
          
          return (
            <button
              key={provider}
              className={`provider-option ${isSelected ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''}`}
              onClick={() => isAvailable && onProviderChange(provider)}
              disabled={!isAvailable}
              title={isAvailable ? config.description : 'Dependencies not installed'}
            >
              <span className="provider-icon">{config.icon}</span>
              <div className="provider-info">
                <span className="provider-name">{config.name}</span>
                <span className="provider-desc">{config.description}</span>
              </div>
              {isSelected && <span className="selected-indicator">✓</span>}
            </button>
          );
        })}
      </div>
      
      {selectedProvider && (
        <div className="selected-info">
          <span className="current-selection">
            Currently using: <strong>{MAP_PROVIDERS[selectedProvider].name}</strong>
          </span>
        </div>
      )}
    </div>
  );
};

export default MapProviderSelector;