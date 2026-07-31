import { create } from 'zustand';
import type {
  ModuleType,
  SavedVisualization,
  SaveVisualizationPayload,
  UpdateVisualizationPayload,
} from '@/types';
import { visualizationService } from '@/services/visualizationService';
import { ALGORITHM_CARDS } from '@/utils/constants';

export type SavedSortOption = 'newest' | 'oldest' | 'alpha';

interface SavedVisualizationsState {
  visualizations: SavedVisualization[];
  isLoading: boolean;
  error: string | null;
  search: string;
  filterModule: ModuleType | 'all';
  sortBy: SavedSortOption;
  pendingLoad: SavedVisualization | null;

  setSearch: (v: string) => void;
  setFilterModule: (v: ModuleType | 'all') => void;
  setSortBy: (v: SavedSortOption) => void;
  fetchVisualizations: () => Promise<void>;
  saveVisualization: (
    payload: SaveVisualizationPayload
  ) => Promise<SavedVisualization>;
  updateVisualization: (
    id: string,
    payload: UpdateVisualizationPayload
  ) => Promise<SavedVisualization>;
  deleteVisualization: (id: string) => Promise<void>;
  duplicateVisualization: (id: string) => Promise<SavedVisualization>;
  getById: (id: string) => Promise<SavedVisualization>;
  setPendingLoad: (viz: SavedVisualization | null) => void;
  consumePendingLoad: () => SavedVisualization | null;
  getFiltered: () => SavedVisualization[];
  clearError: () => void;
}

export const MODULE_PATH: Record<ModuleType, string> = Object.fromEntries(
  ALGORITHM_CARDS.map((c) => [c.id, c.path])
) as Record<ModuleType, string>;

export const useSavedVisualizationsStore = create<SavedVisualizationsState>(
  (set, get) => ({
    visualizations: [],
    isLoading: false,
    error: null,
    search: '',
    filterModule: 'all',
    sortBy: 'newest',
    pendingLoad: null,

    setSearch: (search) => set({ search }),
    setFilterModule: (filterModule) => set({ filterModule }),
    setSortBy: (sortBy) => set({ sortBy }),

    fetchVisualizations: async () => {
      set({ isLoading: true, error: null });
      try {
        const visualizations = await visualizationService.getAll();
        set({ visualizations, isLoading: false });
      } catch (error: unknown) {
        const message =
          (error as { response?: { data?: { message?: string } } })?.response
            ?.data?.message || 'Failed to fetch visualizations';
        set({ error: message, isLoading: false });
      }
    },

    saveVisualization: async (payload) => {
      set({ isLoading: true, error: null });
      try {
        const visualization = await visualizationService.save(payload);
        set((state) => ({
          visualizations: [visualization, ...state.visualizations],
          isLoading: false,
        }));
        return visualization;
      } catch (error: unknown) {
        const message =
          (error as { response?: { data?: { message?: string } } })?.response
            ?.data?.message || 'Failed to save visualization';
        set({ error: message, isLoading: false });
        throw new Error(message);
      }
    },

    updateVisualization: async (id, payload) => {
      set({ isLoading: true, error: null });
      try {
        const visualization = await visualizationService.update(id, payload);
        set((state) => ({
          visualizations: state.visualizations.map((v) =>
            v._id === id ? visualization : v
          ),
          isLoading: false,
        }));
        return visualization;
      } catch (error: unknown) {
        const message =
          (error as { response?: { data?: { message?: string } } })?.response
            ?.data?.message || 'Failed to update visualization';
        set({ error: message, isLoading: false });
        throw new Error(message);
      }
    },

    deleteVisualization: async (id) => {
      set({ isLoading: true, error: null });
      try {
        await visualizationService.delete(id);
        set((state) => ({
          visualizations: state.visualizations.filter((v) => v._id !== id),
          isLoading: false,
        }));
      } catch (error: unknown) {
        const message =
          (error as { response?: { data?: { message?: string } } })?.response
            ?.data?.message || 'Failed to delete visualization';
        set({ error: message, isLoading: false });
        throw new Error(message);
      }
    },

    duplicateVisualization: async (id) => {
      set({ isLoading: true, error: null });
      try {
        const visualization = await visualizationService.duplicate(id);
        set((state) => ({
          visualizations: [visualization, ...state.visualizations],
          isLoading: false,
        }));
        return visualization;
      } catch (error: unknown) {
        const message =
          (error as { response?: { data?: { message?: string } } })?.response
            ?.data?.message || 'Failed to duplicate visualization';
        set({ error: message, isLoading: false });
        throw new Error(message);
      }
    },

    getById: async (id) => visualizationService.getById(id),

    setPendingLoad: (pendingLoad) => set({ pendingLoad }),

    consumePendingLoad: () => {
      const pending = get().pendingLoad;
      set({ pendingLoad: null });
      return pending;
    },

    getFiltered: () => {
      const { visualizations, search, filterModule, sortBy } = get();
      let list = [...visualizations];

      if (filterModule !== 'all') {
        list = list.filter((v) => v.module === filterModule);
      }

      const q = search.trim().toLowerCase();
      if (q) {
        list = list.filter(
          (v) =>
            v.title.toLowerCase().includes(q) ||
            (v.description || '').toLowerCase().includes(q) ||
            (v.algorithm || '').toLowerCase().includes(q)
        );
      }

      list.sort((a, b) => {
        if (sortBy === 'oldest') {
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        }
        if (sortBy === 'alpha') {
          return a.title.localeCompare(b.title);
        }
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });

      return list;
    },

    clearError: () => set({ error: null }),
  })
);
