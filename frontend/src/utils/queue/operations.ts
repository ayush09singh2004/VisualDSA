import type { QueueStep } from './types';

const step = (
  items: number[],
  partial: Partial<QueueStep> &
    Pick<
      QueueStep,
      'explanation' | 'operation' | 'timeComplexity' | 'spaceComplexity' | 'visited'
    >
): QueueStep => ({
  items: [...items],
  highlightFront: partial.highlightFront ?? false,
  highlightRear: partial.highlightRear ?? false,
  animatingIndex: partial.animatingIndex ?? null,
  action: partial.action ?? 'none',
  explanation: partial.explanation,
  operation: partial.operation,
  timeComplexity: partial.timeComplexity,
  spaceComplexity: partial.spaceComplexity,
  visited: partial.visited,
});

export const enqueue = (items: number[], value: number): QueueStep[] => {
  const queue = [...items];
  const steps: QueueStep[] = [];

  steps.push(
    step(queue, {
      highlightRear: queue.length > 0,
      explanation: `Preparing to enqueue ${value} at the rear.`,
      operation: 'Enqueue',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
      action: 'enqueue',
    })
  );

  queue.push(value);
  steps.push(
    step(queue, {
      highlightRear: true,
      highlightFront: queue.length > 1,
      animatingIndex: queue.length - 1,
      action: 'enqueue',
      explanation: `Enqueued value ${value}.`,
      operation: 'Enqueue',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  steps.push(
    step(queue, {
      highlightFront: true,
      highlightRear: true,
      explanation: `Front is ${queue[0]}, rear is ${queue[queue.length - 1]}.`,
      operation: 'Enqueue',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const dequeue = (items: number[]): QueueStep[] => {
  const queue = [...items];
  const steps: QueueStep[] = [];

  if (queue.length === 0) {
    steps.push(
      step(queue, {
        explanation: 'Cannot dequeue — queue is empty (underflow).',
        operation: 'Dequeue',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  const front = queue[0];
  steps.push(
    step(queue, {
      highlightFront: true,
      animatingIndex: 0,
      action: 'dequeue',
      explanation: `Preparing to dequeue front value ${front}.`,
      operation: 'Dequeue',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  queue.shift();
  steps.push(
    step(queue, {
      action: 'dequeue',
      highlightFront: queue.length > 0,
      explanation: `Dequeued value ${front}.`,
      operation: 'Dequeue',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  steps.push(
    step(queue, {
      highlightFront: queue.length > 0,
      highlightRear: queue.length > 0,
      explanation:
        queue.length === 0
          ? 'Queue is now empty.'
          : `Front moved to next element ${queue[0]}.`,
      operation: 'Dequeue',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const peekFront = (items: number[]): QueueStep[] => {
  const queue = [...items];
  const steps: QueueStep[] = [];

  if (queue.length === 0) {
    steps.push(
      step(queue, {
        explanation: 'Cannot read front — queue is empty.',
        operation: 'Front',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  steps.push(
    step(queue, {
      highlightFront: true,
      animatingIndex: 0,
      action: 'front',
      explanation: `Front element is ${queue[0]}.`,
      operation: 'Front',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const peekRear = (items: number[]): QueueStep[] => {
  const queue = [...items];
  const steps: QueueStep[] = [];

  if (queue.length === 0) {
    steps.push(
      step(queue, {
        explanation: 'Cannot read rear — queue is empty.',
        operation: 'Rear',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  steps.push(
    step(queue, {
      highlightRear: true,
      animatingIndex: queue.length - 1,
      action: 'rear',
      explanation: `Rear element is ${queue[queue.length - 1]}.`,
      operation: 'Rear',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const clearQueue = (items: number[]): QueueStep[] => {
  const queue = [...items];
  const steps: QueueStep[] = [];

  steps.push(
    step(queue, {
      highlightFront: queue.length > 0,
      highlightRear: queue.length > 0,
      explanation:
        queue.length === 0
          ? 'Queue is already empty.'
          : `Clearing all ${queue.length} element(s) from the queue.`,
      operation: 'Clear',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: queue.length,
    })
  );

  if (queue.length > 0) {
    steps.push(
      step([], {
        explanation: 'Queue cleared.',
        operation: 'Clear',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: queue.length,
      })
    );
  }

  return steps;
};
