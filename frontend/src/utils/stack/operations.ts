import type { StackStep } from './types';

const step = (
  items: number[],
  partial: Partial<StackStep> &
    Pick<
      StackStep,
      'explanation' | 'operation' | 'timeComplexity' | 'spaceComplexity' | 'visited'
    >
): StackStep => ({
  items: [...items],
  highlightTop: partial.highlightTop ?? false,
  animatingIndex: partial.animatingIndex ?? null,
  action: partial.action ?? 'none',
  explanation: partial.explanation,
  operation: partial.operation,
  timeComplexity: partial.timeComplexity,
  spaceComplexity: partial.spaceComplexity,
  visited: partial.visited,
});

export const pushStack = (items: number[], value: number): StackStep[] => {
  const stack = [...items];
  const steps: StackStep[] = [];

  steps.push(
    step(stack, {
      explanation: `Preparing to push ${value} onto the stack.`,
      operation: 'Push',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 0,
      action: 'push',
    })
  );

  stack.push(value);
  steps.push(
    step(stack, {
      highlightTop: true,
      animatingIndex: stack.length - 1,
      action: 'push',
      explanation: `Pushed ${value} onto stack.`,
      operation: 'Push',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  steps.push(
    step(stack, {
      highlightTop: true,
      explanation: `Top element is now ${value}. Stack size is ${stack.length}.`,
      operation: 'Push',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const popStack = (items: number[]): StackStep[] => {
  const stack = [...items];
  const steps: StackStep[] = [];

  if (stack.length === 0) {
    steps.push(
      step(stack, {
        explanation: 'Cannot pop — stack is empty (underflow).',
        operation: 'Pop',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  const top = stack[stack.length - 1];
  steps.push(
    step(stack, {
      highlightTop: true,
      animatingIndex: stack.length - 1,
      action: 'pop',
      explanation: `Preparing to pop ${top} from top.`,
      operation: 'Pop',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  stack.pop();
  steps.push(
    step(stack, {
      action: 'pop',
      explanation: `Popped ${top} from top.`,
      operation: 'Pop',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
      highlightTop: stack.length > 0,
    })
  );

  steps.push(
    step(stack, {
      highlightTop: stack.length > 0,
      explanation:
        stack.length === 0
          ? 'Stack is now empty.'
          : `Top element is now ${stack[stack.length - 1]}.`,
      operation: 'Pop',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const peekStack = (items: number[]): StackStep[] => {
  const stack = [...items];
  const steps: StackStep[] = [];

  if (stack.length === 0) {
    steps.push(
      step(stack, {
        explanation: 'Cannot peek — stack is empty.',
        operation: 'Peek',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: 0,
      })
    );
    return steps;
  }

  const top = stack[stack.length - 1];
  steps.push(
    step(stack, {
      highlightTop: true,
      animatingIndex: stack.length - 1,
      action: 'peek',
      explanation: `Top element is ${top}.`,
      operation: 'Peek',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: 1,
    })
  );

  return steps;
};

export const clearStack = (items: number[]): StackStep[] => {
  const stack = [...items];
  const steps: StackStep[] = [];

  steps.push(
    step(stack, {
      highlightTop: stack.length > 0,
      explanation:
        stack.length === 0
          ? 'Stack is already empty.'
          : `Clearing all ${stack.length} element(s) from the stack.`,
      operation: 'Clear',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      visited: stack.length,
    })
  );

  if (stack.length > 0) {
    steps.push(
      step([], {
        explanation: 'Stack cleared.',
        operation: 'Clear',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1)',
        visited: stack.length,
      })
    );
  }

  return steps;
};
