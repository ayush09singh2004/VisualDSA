import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Bookmark,
  Copy,
  FolderOpen,
  Pencil,
  Search,
  Trash2,
} from 'lucide-react';
import { Card, EmptyState, Loader, Button } from '@/components/ui';
import {
  MODULE_PATH,
  useSavedVisualizationsStore,
  type SavedSortOption,
} from '@/store/savedVisualizationsStore';
import { formatDate } from '@/utils/helpers';
import { ALGORITHM_CARDS } from '@/utils/constants';
import type { ModuleType, SavedVisualization } from '@/types';
import { ConfirmDialog, RenameDialog } from '@/components/saved/SavedDialogs';
import { cn } from '@/utils/helpers';

const FILTERS: { id: ModuleType | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sorting', label: 'Sorting' },
  { id: 'linked-list', label: 'Linked List' },
  { id: 'stack', label: 'Stack' },
  { id: 'queue', label: 'Queue' },
  { id: 'binary-tree', label: 'Tree' },
  { id: 'bst', label: 'BST' },
  { id: 'heap', label: 'Heap' },
  { id: 'graph', label: 'Graph' },
  { id: 'path-finding', label: 'Path Finding' },
];

const moduleLabel = (module: ModuleType) =>
  ALGORITHM_CARDS.find((c) => c.id === module)?.title || module;

const moduleColor = (module: ModuleType) =>
  ALGORITHM_CARDS.find((c) => c.id === module)?.color || '#3B82F6';

export const SavedPage = () => {
  const navigate = useNavigate();
  const isLoading = useSavedVisualizationsStore((s) => s.isLoading);
  const visualizations = useSavedVisualizationsStore((s) => s.visualizations);
  const search = useSavedVisualizationsStore((s) => s.search);
  const filterModule = useSavedVisualizationsStore((s) => s.filterModule);
  const sortBy = useSavedVisualizationsStore((s) => s.sortBy);
  const fetchVisualizations = useSavedVisualizationsStore(
    (s) => s.fetchVisualizations
  );
  const setSearch = useSavedVisualizationsStore((s) => s.setSearch);
  const setFilterModule = useSavedVisualizationsStore((s) => s.setFilterModule);
  const setSortBy = useSavedVisualizationsStore((s) => s.setSortBy);
  const deleteVisualization = useSavedVisualizationsStore(
    (s) => s.deleteVisualization
  );
  const duplicateVisualization = useSavedVisualizationsStore(
    (s) => s.duplicateVisualization
  );
  const updateVisualization = useSavedVisualizationsStore(
    (s) => s.updateVisualization
  );
  const setPendingLoad = useSavedVisualizationsStore((s) => s.setPendingLoad);
  const getFiltered = useSavedVisualizationsStore((s) => s.getFiltered);

  const [deleteTarget, setDeleteTarget] = useState<SavedVisualization | null>(
    null
  );
  const [renameTarget, setRenameTarget] = useState<SavedVisualization | null>(
    null
  );

  useEffect(() => {
    fetchVisualizations();
  }, [fetchVisualizations]);

  const filtered = useMemo(
    () => getFiltered(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [visualizations, search, filterModule, sortBy, getFiltered]
  );

  const handleOpen = (viz: SavedVisualization) => {
    setPendingLoad(viz);
    navigate(MODULE_PATH[viz.module] || '/dashboard');
  };

  if (isLoading && visualizations.length === 0) {
    return <Loader text="Loading saved visualizations..." />;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Saved Visualizations
          </h1>
          <p className="text-gray-400">
            Open, rename, duplicate, or delete your saved work.
          </p>
        </div>
        <Link to="/dashboard">
          <Button variant="outline" size="sm">
            Back to Dashboard
          </Button>
        </Link>
      </div>

      <div className="space-y-4 mb-8">
        <div className="relative max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white bg-white/5 border border-white/10 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterModule(f.id)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                filterModule === f.id
                  ? 'bg-primary/15 text-primary border-primary/40'
                  : 'text-gray-400 border-white/10 hover:text-white'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Sort:</span>
          {(
            [
              ['newest', 'Newest'],
              ['oldest', 'Oldest'],
              ['alpha', 'Alphabetical'],
            ] as [SavedSortOption, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSortBy(id)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                sortBy === id
                  ? 'bg-accent/15 text-accent border-accent/40'
                  : 'text-gray-400 border-white/10'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Bookmark size={28} />}
          title={
            visualizations.length === 0
              ? 'No saved visualizations'
              : 'No matches found'
          }
          description={
            visualizations.length === 0
              ? 'Open any visualizer and click Save Visualization to keep your work.'
              : 'Try a different search or filter.'
          }
          actionLabel="Go to Dashboard"
          onAction={() => navigate('/dashboard')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((viz, index) => (
            <motion.div
              key={viz._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <Card hover className="h-full flex flex-col">
                <div
                  className="h-1.5 rounded-full mb-4"
                  style={{ backgroundColor: moduleColor(viz.module) }}
                />
                <h3 className="text-base font-semibold text-white mb-1 line-clamp-1">
                  {viz.title}
                </h3>
                <p className="text-sm text-primary mb-1">
                  {moduleLabel(viz.module)}
                </p>
                {viz.algorithm && (
                  <p className="text-xs text-gray-500 mb-2">{viz.algorithm}</p>
                )}
                {viz.description && (
                  <p className="text-xs text-gray-400 mb-3 line-clamp-2">
                    {viz.description}
                  </p>
                )}
                <p className="text-xs text-gray-500 mb-4 mt-auto">
                  {formatDate(viz.createdAt)}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" onClick={() => handleOpen(viz)}>
                    <FolderOpen size={14} />
                    Open
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setRenameTarget(viz)}
                  >
                    <Pencil size={14} />
                    Rename
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={async () => {
                      try {
                        await duplicateVisualization(viz._id);
                        toast.success('Duplicated');
                      } catch (e) {
                        toast.error((e as Error).message);
                      }
                    }}
                  >
                    <Copy size={14} />
                    Duplicate
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => setDeleteTarget(viz)}
                  >
                    <Trash2 size={14} />
                    Delete
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete visualization?"
        message={`Delete "${deleteTarget?.title}"? This cannot be undone.`}
        confirmLabel="Delete"
        danger
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteVisualization(deleteTarget._id);
          toast.success('Deleted');
        }}
      />

      {renameTarget && (
        <RenameDialog
          key={renameTarget._id}
          isOpen={!!renameTarget}
          onClose={() => setRenameTarget(null)}
          initialTitle={renameTarget.title}
          onSave={async (title) => {
            await updateVisualization(renameTarget._id, { title });
            toast.success('Renamed');
          }}
        />
      )}
    </motion.div>
  );
};
