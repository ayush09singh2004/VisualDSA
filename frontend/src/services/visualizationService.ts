import api from './api';
import type {
  ApiResponse,
  SavedVisualization,
  SaveVisualizationPayload,
  UpdateVisualizationPayload,
} from '@/types';

export const visualizationService = {
  save: async (
    payload: SaveVisualizationPayload
  ): Promise<SavedVisualization> => {
    const { data } = await api.post<
      ApiResponse<{ visualization: SavedVisualization }>
    >('/visualizations/save', payload);
    return data.data!.visualization;
  },

  getAll: async (): Promise<SavedVisualization[]> => {
    const { data } = await api.get<
      ApiResponse<{ visualizations: SavedVisualization[]; count: number }>
    >('/visualizations');
    return data.data!.visualizations;
  },

  getById: async (id: string): Promise<SavedVisualization> => {
    const { data } = await api.get<
      ApiResponse<{ visualization: SavedVisualization }>
    >(`/visualizations/${id}`);
    return data.data!.visualization;
  },

  update: async (
    id: string,
    payload: UpdateVisualizationPayload
  ): Promise<SavedVisualization> => {
    const { data } = await api.put<
      ApiResponse<{ visualization: SavedVisualization }>
    >(`/visualizations/${id}`, payload);
    return data.data!.visualization;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/visualizations/${id}`);
  },

  duplicate: async (id: string): Promise<SavedVisualization> => {
    const { data } = await api.post<
      ApiResponse<{ visualization: SavedVisualization }>
    >(`/visualizations/${id}/duplicate`);
    return data.data!.visualization;
  },
};
