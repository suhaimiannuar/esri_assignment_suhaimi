import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCity, setRoadType, setMinimumLanes, resetFilters } from '../store/filtersSlice';
import { useGetCitiesQuery, useGetRoadTypesQuery } from '../store/roadAnalysisApi';
import { FiltersState } from '../store/filtersSlice';
import './FilterPanel.css';

interface FilterPanelProps {
  onAnalyze: () => void;
  isAnalyzing: boolean;
  onReset?: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ onAnalyze, isAnalyzing, onReset }) => {
  const dispatch = useDispatch();
  const filters = useSelector((state: any) => state.filters) as FiltersState;
  
  const { data: cities = [], isLoading: citiesLoading } = useGetCitiesQuery();
  const { data: roadTypes = [], isLoading: roadTypesLoading } = useGetRoadTypesQuery();

  const handleReset = () => {
    dispatch(resetFilters());
    onReset?.(); // Clear results in parent component
  };

  return (
    <div className="filter-panel">
      <h2>🍔 Best Burger Location Finder</h2>
      <p>Find the best roads for your new burger joint in Selangor!</p>
      
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="city">City:</label>
          <select
            id="city"
            value={filters.city}
            onChange={(e) => dispatch(setCity(e.target.value))}
            disabled={citiesLoading}
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="roadType">Road Type:</label>
          <select
            id="roadType"
            value={filters.roadType}
            onChange={(e) => dispatch(setRoadType(e.target.value))}
            disabled={roadTypesLoading}
          >
            <option value="">All Road Types</option>
            {roadTypes.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="lanes">Minimum Lanes:</label>
          <input
            id="lanes"
            type="number"
            min="1"
            max="10"
            value={filters.minimumLanes || ''}
            onChange={(e) => 
              dispatch(setMinimumLanes(e.target.value ? parseInt(e.target.value) : null))
            }
            placeholder="Any"
          />
        </div>
      </div>

      <div className="actions">
        <button 
          className="analyze-btn" 
          onClick={onAnalyze}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? 'Analyzing...' : '🔍 Find Best Locations'}
        </button>
        <button 
          className="reset-btn" 
          onClick={handleReset}
          disabled={isAnalyzing}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;