import React from 'react';
import { Road } from '../store/roadAnalysisApi';
import './ResultsPanel.css';

interface ResultsPanelProps {
  roads: Road[];
  isLoading: boolean;
  error?: any;
  onRoadClick?: (roadId: string) => void;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ roads, isLoading, error, onRoadClick }) => {
  if (isLoading) {
    return (
      <div className="results-panel">
        <div className="loading">
          <div className="spinner"></div>
          <p>Analyzing road traffic data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="results-panel">
        <div className="error">
          <h3>❌ Analysis Failed</h3>
          <p>Unable to analyze road data. Please try again.</p>
          <details>
            <summary>Error Details</summary>
            <pre>{JSON.stringify(error, null, 2)}</pre>
          </details>
        </div>
      </div>
    );
  }

  if (roads.length === 0) {
    return (
      <div className="results-panel">
        <div className="no-results">
          <h3>🔍 Click "Find Best Locations" to start analysis</h3>
          <p>Use the filters above to narrow down your search.</p>
        </div>
      </div>
    );
  }

  const getRoadTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'expressway':
        return '🛣️';
      case 'primary':
        return '🛤️';
      case 'secondary':
        return '🛝';
      default:
        return '🛣️';
    }
  };

  const getTrafficColor = (trafficIndex: number) => {
    if (trafficIndex >= 0.8) return '#e74c3c'; // High traffic - red
    if (trafficIndex >= 0.6) return '#f39c12'; // Medium-high traffic - orange
    if (trafficIndex >= 0.4) return '#f1c40f'; // Medium traffic - yellow
    return '#2ecc71'; // Low traffic - green
  };

  return (
    <div className="results-panel">
      <h3>🏆 Top {roads.length} Road Recommendations</h3>
      <p className="subtitle">
        Ranked by traffic potential and accessibility
        {onRoadClick && <span className="click-hint"> • Click cards to zoom map 🗺️</span>}
      </p>
      
      <div className="results-grid">
        {roads.map((road, index) => (
          <div 
            key={road.id} 
            className={`road-card ${onRoadClick ? 'clickable' : ''}`}
            onClick={() => onRoadClick?.(road.id)}
            title={onRoadClick ? "Click to zoom to this road on the map" : ""}
          >
            <div className="rank">#{index + 1}</div>
            <div className="road-header">
              <h4>
                {getRoadTypeIcon(road.roadType)} {road.roadName}
              </h4>
              <div className="score">
                Score: {road.score.toFixed(1)}
              </div>
            </div>
            
            <div className="road-details">
              <div className="detail-row">
                <span className="label">📍 City:</span>
                <span className="value">{road.city}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🚗 Type:</span>
                <span className="value">{road.roadType}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🛣️ Lanes:</span>
                <span className="value">{road.lanes}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">⚡ Speed:</span>
                <span className="value">{road.speedKph} km/h</span>
              </div>
              
              <div className="detail-row">
                <span className="label">🚦 Direction:</span>
                <span className="value">{road.direction.replace('_', '-')}</span>
              </div>
              
              <div className="detail-row">
                <span className="label">📊 Traffic:</span>
                <span 
                  className="traffic-indicator"
                  style={{ backgroundColor: getTrafficColor(road.trafficIndex) }}
                >
                  {(road.trafficIndex * 100).toFixed(0)}%
                </span>
              </div>
            </div>
            
            <div className="reason">
              <strong>Why this location?</strong>
              <p>{road.reason}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsPanel;