import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Road {
  id: string;
  roadName: string;
  city: string;
  roadType: string;
  lanes: number;
  speedKph: number;
  trafficIndex: number;
  direction: string;
  reason: string;
  score: number;
}

export interface AnalysisRequest {
  city?: string;
  minimumLanes?: number;
  roadType?: string;
}

export interface AnalysisResponse {
  topRoads: Road[];
}

export const roadAnalysisApi = createApi({
  reducerPath: 'roadAnalysisApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/api/',
  }),
  endpoints: (builder) => ({
    analyzeRoads: builder.mutation<AnalysisResponse, AnalysisRequest>({
      query: (request) => ({
        url: 'analysis',
        method: 'POST',
        body: request,
      }),
    }),
    getCities: builder.query<string[], void>({
      query: () => 'analysis/cities',
    }),
    getRoadTypes: builder.query<string[], void>({
      query: () => 'analysis/road-types',
    }),
    healthCheck: builder.query<{ status: string; message: string; timestamp: string }, void>({
      query: () => 'health',
    }),
    getGeoJsonData: builder.query<any, void>({
      query: () => 'data/geojson',
    }),
  }),
});

export const {
  useAnalyzeRoadsMutation,
  useGetCitiesQuery,
  useGetRoadTypesQuery,
  useHealthCheckQuery,
  useGetGeoJsonDataQuery,
} = roadAnalysisApi;