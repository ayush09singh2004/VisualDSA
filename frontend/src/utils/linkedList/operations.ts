import { uid } from '@/utils/linear/helpers';
import type { LinkedListStep, ListNode } from './types';

const clone = (nodes: ListNode[]): ListNode[] =>
  nodes.map((n) => ({ ...n }));

const step = (
  nodes: ListNode[],
  partial: Partial<LinkedListStep> &
    Pick<
      LinkedListStep,
      'explanation' | 'operation' | 'timeComplexity' | 'spaceComplexity' | 'visited'
    >
): LinkedListStep => ({
  nodes: clone(nodes),
  highlight: partial.highlight ?? [],
  pointerFrom: partial.pointerFrom ?? null,
  pointerTo: partial.pointerTo ?? null,
  creating: partial.creating ?? null,
  deleting: partial.deleting ?? null,
  explanation: partial.explanation,
  operation: partial.operation,
  timeComplexity: partial.timeComplexity,
  spaceComplexity: partial.spaceComplexity,
  visited: partial.visited,
});

export const createNodesFromValues = (values: number[]): ListNode[] =>
  values.map((value) => ({ id: uid(), value }));

export const insertAtHead = (
  nodes: ListNode[],
  value: number
): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  const newNode: ListNode = { id: uid(), value };

  steps.push(
    step(list, {
      creating: -1,
      explanation: `Creating new node with value ${value}.`,
      operation: 'Insert at Head',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  list.unshift(newNode);
  steps.push(
    step(list, {
      highlight: [0],
      creating: 0,
      pointerFrom: 0,
      pointerTo: list.length > 1 ? 1 : null,
      explanation: `Inserted ${value} at head. New head points to the previous head.`,
      operation: 'Insert at Head',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  steps.push(
    step(list, {
      highlight: [0],
      explanation: `Insert at head complete. Head is now ${value}.`,
      operation: 'Insert at Head',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  return steps;
};

export const insertAtTail = (
  nodes: ListNode[],
  value: number
): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  const newNode: ListNode = { id: uid(), value };
  let visited = 0;

  if (list.length === 0) {
    list.push(newNode);
    steps.push(
      step(list, {
        highlight: [0],
        creating: 0,
        explanation: `List was empty. Inserted ${value} as the only node.`,
        operation: 'Insert at Tail',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  steps.push(
    step(list, {
      explanation: `Creating new node with value ${value} to insert at tail.`,
      operation: 'Insert at Tail',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  for (let i = 0; i < list.length; i++) {
    visited++;
    steps.push(
      step(list, {
        highlight: [i],
        pointerFrom: i,
        pointerTo: i + 1 < list.length ? i + 1 : null,
        explanation:
          i === list.length - 1
            ? `Reached last node ${list[i].value}. Will attach new node here.`
            : `Traversing node ${list[i].value} at index ${i}.`,
        operation: 'Insert at Tail',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );
  }

  const prevTail = list.length - 1;
  list.push(newNode);
  steps.push(
    step(list, {
      highlight: [list.length - 1],
      creating: list.length - 1,
      pointerFrom: prevTail,
      pointerTo: list.length - 1,
      explanation: `Inserted ${value} at tail. Previous tail now points to ${value}.`,
      operation: 'Insert at Tail',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const insertAtIndex = (
  nodes: ListNode[],
  value: number,
  index: number
): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  const newNode: ListNode = { id: uid(), value };
  let visited = 0;

  if (index === 0) return insertAtHead(nodes, value);
  if (index === list.length) return insertAtTail(nodes, value);

  steps.push(
    step(list, {
      explanation: `Preparing to insert ${value} at index ${index}.`,
      operation: 'Insert at Index',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  for (let i = 0; i < index; i++) {
    visited++;
    steps.push(
      step(list, {
        highlight: [i],
        pointerFrom: i,
        pointerTo: i + 1 < list.length ? i + 1 : null,
        explanation: `Traversing to index ${index}. Currently at index ${i} (value ${list[i].value}).`,
        operation: 'Insert at Index',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );
  }

  list.splice(index, 0, newNode);
  steps.push(
    step(list, {
      highlight: [index],
      creating: index,
      pointerFrom: index - 1,
      pointerTo: index,
      explanation: `Inserted ${value} at index ${index}. Updated surrounding pointers.`,
      operation: 'Insert at Index',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  steps.push(
    step(list, {
      highlight: [index],
      pointerFrom: index,
      pointerTo: index + 1 < list.length ? index + 1 : null,
      explanation: `Node ${value} now points to the next node in the list.`,
      operation: 'Insert at Index',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const deleteByValue = (
  nodes: ListNode[],
  value: number
): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  let visited = 0;

  if (list.length === 0) {
    steps.push(
      step(list, {
        explanation: 'Cannot delete — list is empty.',
        operation: 'Delete by Value',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  steps.push(
    step(list, {
      explanation: `Searching for node with value ${value} to delete.`,
      operation: 'Delete by Value',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  for (let i = 0; i < list.length; i++) {
    visited++;
    steps.push(
      step(list, {
        highlight: [i],
        pointerFrom: i > 0 ? i - 1 : null,
        pointerTo: i,
        explanation: `Comparing node value ${list[i].value} with target ${value}.`,
        operation: 'Delete by Value',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );

    if (list[i].value === value) {
      steps.push(
        step(list, {
          highlight: [i],
          deleting: i,
          explanation: `Deleting node with value ${value} at index ${i}.`,
          operation: 'Delete by Value',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
          visited,
        })
      );
      list.splice(i, 1);
      steps.push(
        step(list, {
          highlight: i > 0 ? [i - 1] : list.length ? [0] : [],
          pointerFrom: i > 0 ? i - 1 : null,
          pointerTo: i < list.length ? i : null,
          explanation:
            list.length === 0
              ? `Deleted ${value}. List is now empty.`
              : `Deleted node with value ${value}. Pointers updated.`,
          operation: 'Delete by Value',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
          visited,
        })
      );
      return steps;
    }
  }

  steps.push(
    step(list, {
      explanation: `Value ${value} not found in the list.`,
      operation: 'Delete by Value',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const deleteByIndex = (
  nodes: ListNode[],
  index: number
): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  let visited = 0;

  if (list.length === 0) {
    steps.push(
      step(list, {
        explanation: 'Cannot delete — list is empty.',
        operation: 'Delete by Index',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  steps.push(
    step(list, {
      explanation: `Preparing to delete node at index ${index}.`,
      operation: 'Delete by Index',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  for (let i = 0; i <= index && i < list.length; i++) {
    visited++;
    steps.push(
      step(list, {
        highlight: [i],
        pointerFrom: i > 0 ? i - 1 : null,
        pointerTo: i,
        explanation: `Traversing to index ${index}. Currently at index ${i}.`,
        operation: 'Delete by Index',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );
  }

  const removed = list[index].value;
  steps.push(
    step(list, {
      highlight: [index],
      deleting: index,
      explanation: `Deleting node with value ${removed} at index ${index}.`,
      operation: 'Delete by Index',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  list.splice(index, 1);
  steps.push(
    step(list, {
      highlight: index > 0 && index - 1 < list.length ? [index - 1] : [],
      pointerFrom: index > 0 ? index - 1 : null,
      pointerTo: index < list.length ? index : null,
      explanation: `Deleted node at index ${index}. List updated.`,
      operation: 'Delete by Index',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const searchValue = (
  nodes: ListNode[],
  value: number
): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  let visited = 0;

  steps.push(
    step(list, {
      explanation: `Searching for value ${value}.`,
      operation: 'Search',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  for (let i = 0; i < list.length; i++) {
    visited++;
    steps.push(
      step(list, {
        highlight: [i],
        pointerFrom: i > 0 ? i - 1 : null,
        pointerTo: i,
        explanation: `Comparing ${list[i].value} with target ${value}.`,
        operation: 'Search',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );

    if (list[i].value === value) {
      steps.push(
        step(list, {
          highlight: [i],
          explanation: `Found ${value} at index ${i}.`,
          operation: 'Search',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
          visited,
        })
      );
      return steps;
    }
  }

  steps.push(
    step(list, {
      explanation: `Value ${value} was not found after visiting ${visited} node(s).`,
      operation: 'Search',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const reverseList = (nodes: ListNode[]): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];
  let visited = 0;

  if (list.length <= 1) {
    steps.push(
      step(list, {
        highlight: list.length ? [0] : [],
        explanation:
          list.length === 0
            ? 'List is empty. Nothing to reverse.'
            : 'Single node list is already reversed.',
        operation: 'Reverse',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited: list.length,
      })
    );
    return steps;
  }

  steps.push(
    step(list, {
      explanation: 'Starting reverse. Using prev, current, and next pointers.',
      operation: 'Reverse',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited: 0,
    })
  );

  let prev: ListNode[] = [];
  let remaining = clone(list);

  while (remaining.length > 0) {
    visited++;
    const current = remaining[0];
    steps.push(
      step([...prev, ...remaining], {
        highlight: [prev.length],
        pointerFrom: prev.length,
        pointerTo: prev.length + 1 < prev.length + remaining.length ? prev.length + 1 : null,
        explanation: `Reversing current pointer at value ${current.value}.`,
        operation: 'Reverse',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );

    remaining = remaining.slice(1);
    prev = [current, ...prev];

    steps.push(
      step([...prev, ...remaining], {
        highlight: [0],
        pointerFrom: 0,
        pointerTo: prev.length > 1 ? 1 : null,
        explanation: `Node ${current.value} is now at the front of the reversed portion.`,
        operation: 'Reverse',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1)',
        visited,
      })
    );
  }

  steps.push(
    step(prev, {
      highlight: [0],
      explanation: 'Reverse complete. Head pointer updated to the new front.',
      operation: 'Reverse',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      visited,
    })
  );

  return steps;
};

export const clearList = (nodes: ListNode[]): LinkedListStep[] => {
  const list = clone(nodes);
  const steps: LinkedListStep[] = [];

  if (list.length === 0) {
    steps.push(
      step(list, {
        explanation: 'List is already empty.',
        operation: 'Clear List',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  steps.push(
    step(list, {
      highlight: list.map((_, i) => i),
      explanation: `Clearing all ${list.length} node(s) from the list.`,
      operation: 'Clear List',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: list.length,
    })
  );

  steps.push(
    step([], {
      explanation: 'List cleared. Head is now NULL.',
      operation: 'Clear List',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: list.length,
    })
  );

  return steps;
};
