import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';
import { Modal, Input, Button } from '@/components/ui';
import type { ModuleType } from '@/types';
import { useSavedVisualizationsStore } from '@/store/savedVisualizationsStore';
import { captureVisualizationState } from '@/utils/savedState';

interface SaveVisualizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  module: ModuleType;
  defaultTitle?: string;
}

export const SaveVisualizationModal = ({
  isOpen,
  onClose,
  module,
  defaultTitle = '',
}: SaveVisualizationModalProps) => {
  const [title, setTitle] = useState(defaultTitle);
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const saveVisualization = useSavedVisualizationsStore(
    (s) => s.saveVisualization
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }

    setSaving(true);
    try {
      const captured = captureVisualizationState(module);
      await saveVisualization({
        title: title.trim(),
        description: description.trim(),
        module,
        algorithm: captured.algorithm,
        state: captured.state,
      });
      toast.success('Visualization saved');
      setTitle('');
      setDescription('');
      onClose();
    } catch (error) {
      toast.error((error as Error).message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Save Visualization" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Visualization Name"
          placeholder="e.g. Quick Sort demo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
        <div className="w-full space-y-1.5">
          <label className="block text-sm font-medium text-gray-300">
            Description (optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short note about this visualization"
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl text-sm text-white bg-white/5 border border-white/10 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={saving}>
            <Save size={16} />
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
};

interface SaveVisualizationButtonProps {
  module: ModuleType;
  className?: string;
}

export const SaveVisualizationButton = ({
  module,
  className,
}: SaveVisualizationButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className={className}
        onClick={() => setOpen(true)}
      >
        <Save size={14} />
        Save Visualization
      </Button>
      <SaveVisualizationModal
        isOpen={open}
        onClose={() => setOpen(false)}
        module={module}
      />
    </>
  );
};
