#!/usr/bin/env node

/**
 * Supports addition, subtraction, multiplication, and division.
 */

function add(left, right) {
  return left + right;
}

function subtract(left, right) {
  return left - right;
}

function multiply(left, right) {
  return left * right;
}

function divide(left, right) {
  if (right === 0) {
    throw new Error('Cannot divide by zero.');
  }

  return left / right;
}

function parseNumber(value, position) {
  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid ${position} operand: ${value}`);
  }

  return parsed;
}

function getUsage() {
  return [
    'Usage:',
    '  node src/calculator.js <operation> <left> <right>',
    '  node src/calculator.js <left> <operator> <right>',
    '',
    'Operations:',
    '  add, +',
    '  subtract, -',
    '  multiply, *, x, ×',
    '  divide, /, ÷',
  ].join('\n');
}

function normalizeOperation(value) {
  switch (value) {
    case 'add':
    case '+':
      return 'add';
    case 'subtract':
    case '-':
      return 'subtract';
    case 'multiply':
    case '*':
    case 'x':
    case '×':
      return 'multiply';
    case 'divide':
    case '/':
    case '÷':
      return 'divide';
    default:
      return null;
  }
}

function calculate(operation, left, right) {
  switch (operation) {
    case 'add':
      return add(left, right);
    case 'subtract':
      return subtract(left, right);
    case 'multiply':
      return multiply(left, right);
    case 'divide':
      return divide(left, right);
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }
}

function run(argv) {
  if (argv.length !== 3) {
    return { error: getUsage() };
  }

  const [first, second, third] = argv;
  const directOperation = normalizeOperation(first);
  const infixOperation = normalizeOperation(second);

  if (directOperation) {
    const left = parseNumber(second, 'left');
    const right = parseNumber(third, 'right');
    return { result: calculate(directOperation, left, right) };
  }

  if (infixOperation) {
    const left = parseNumber(first, 'left');
    const right = parseNumber(third, 'right');
    return { result: calculate(infixOperation, left, right) };
  }

  return { error: `Unsupported operation: ${first}\n\n${getUsage()}` };
}

if (require.main === module) {
  try {
    const outcome = run(process.argv.slice(2));

    if (Object.prototype.hasOwnProperty.call(outcome, 'error')) {
      console.error(outcome.error);
      process.exitCode = 1;
    } else {
      console.log(outcome.result);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  calculate,
  normalizeOperation,
  parseNumber,
  run,
};
