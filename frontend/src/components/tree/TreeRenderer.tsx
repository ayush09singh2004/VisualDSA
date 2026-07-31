import { AnimatePresence } from 'framer-motion';
import { computeTreeLayout } from '@/utils/tree/layout';
import type { TreeNode, TreeStep } from '@/utils/tree/types';
import { TreeNodeCard } from './TreeNodeCard';
import { TreeEdge } from './TreeEdge';

interface TreeRendererProps {
  root: TreeNode | null;
  step?: TreeStep | null;
  className?: string;
}

export const TreeRenderer = ({ root, step, className }: TreeRendererProps) => {
  const tree = step?.root ?? root;
  const layout = computeTreeLayout(tree);

  const highlight = new Set(step?.highlightIds ?? []);
  const path = new Set(step?.pathIds ?? []);
  const comparing = new Set(step?.comparingIds ?? []);
  const inserting = step?.insertingId;
  const deleting = step?.deletingId;

  if (!tree) {
    return (
      <div
        className={`flex items-center justify-center min-h-[220px] text-sm text-gray-500 ${className ?? ''}`}
      >
        Tree is empty
      </div>
    );
  }

  return (
    <div className={`overflow-auto ${className ?? ''}`}>
      <div
        className="relative mx-auto"
        style={{ width: layout.width, height: layout.height, minWidth: '100%' }}
      >
        <svg
          width={layout.width}
          height={layout.height}
          className="absolute inset-0 pointer-events-none"
        >
          {layout.edges.map((edge) => {
            const active =
              (highlight.has(edge.fromId) && highlight.has(edge.toId)) ||
              (path.has(edge.fromId) && path.has(edge.toId));
            return (
              <TreeEdge
                key={edge.id}
                id={edge.id}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                active={active}
              />
            );
          })}
        </svg>

        <AnimatePresence>
          {layout.nodes.map((node) => (
            <TreeNodeCard
              key={node.id}
              id={node.id}
              value={node.value}
              x={node.x}
              y={node.y}
              highlighted={highlight.has(node.id)}
              onPath={path.has(node.id)}
              comparing={comparing.has(node.id)}
              inserting={inserting === node.id}
              deleting={deleting === node.id}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
