import { configureStore } from '@reduxjs/toolkit';
import { roadAnalysisApi } from './roadAnalysisApi';
import filtersReducer from './filtersSlice';

export const store = configureStore({
  reducer: {
    [roadAnalysisApi.reducerPath]: roadAnalysisApi.reducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(roadAnalysisApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;