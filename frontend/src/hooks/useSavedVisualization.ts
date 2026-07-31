import { useEffect, useState } from 'react';
import type { ModuleType } from '@/types';
import { useSavedVisualizationsStore } from '@/store/savedVisualizationsStore';
import { restoreVisualizationState } from '@/utils/savedState';
import toast from 'react-hot-toast';

/** Restores a pending saved visualization when opening a module page. */
export const useRestoreSavedVisualization = (module: ModuleType) => {
  useEffect(() => {
    const pending = useSavedVisualizationsStore.getState().consumePendingLoad();
    if (!pending) return;
    if (pending.module !== module) {
      useSavedVisualizationsStore.getState().setPendingLoad(pending);
      return;
    }
    const state = pending.state || pending.input || {};
    try {
      restoreVisualizationState(module, state);
      toast.success(`Loaded "${pending.title}"`);
    } catch {
      toast.error('Failed to restore visualization');
    }
  }, [module]);
};

export const useSaveVisualizationModal = (module: ModuleType) => {
  const [isOpen, setIsOpen] = useState(false);
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  return { isOpen, open, close, module };
};
