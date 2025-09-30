import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FiltersState {
  city: string;
  roadType: string;
  minimumLanes: number | null;
}

const initialState: FiltersState = {
  city: '',
  roadType: '',
  minimumLanes: null,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCity: (state, action: PayloadAction<string>) => {
      state.city = action.payload;
    },
    setRoadType: (state, action: PayloadAction<string>) => {
      state.roadType = action.payload;
    },
    setMinimumLanes: (state, action: PayloadAction<number | null>) => {
      state.minimumLanes = action.payload;
    },
    resetFilters: (state) => {
      state.city = '';
      state.roadType = '';
      state.minimumLanes = null;
    },
  },
});

export const { setCity, setRoadType, setMinimumLanes, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;