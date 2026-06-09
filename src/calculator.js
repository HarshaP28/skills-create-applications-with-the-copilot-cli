#!/usr/bin/env node

/**
 * Supports addition, subtraction, multiplication, division, modulo, power, and square root.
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

function modulo(left, right) {
  if (right === 0) {
    throw new Error('Cannot modulo by zero.');
  }

  return left % right;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(value) {
  if (value < 0) {
    throw new Error('Cannot take square root of a negative number.');
  }

  return Math.sqrt(value);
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
    '  modulo, %',
    '  power, ^, **',
    '  sqrt, squareRoot, √',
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
    case 'modulo':
    case 'mod':
    case '%':
      return 'modulo';
    case 'power':
    case 'pow':
    case '^':
    case '**':
      return 'power';
    case 'sqrt':
    case 'squareRoot':
    case '√':
      return 'squareRoot';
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
    case 'modulo':
      return modulo(left, right);
    case 'power':
      return power(left, right);
    case 'squareRoot':
      return squareRoot(left);
    default:
      throw new Error(`Unsupported operation: ${operation}`);
  }
}

function run(argv) {
  const [first, second, third] = argv;
  const directOperation = normalizeOperation(first);
  const infixOperation = normalizeOperation(second);

  if (argv.length === 2 && directOperation === 'squareRoot') {
    const value = parseNumber(second, 'value');
    return { result: calculate(directOperation, value) };
  }

  if (argv.length === 3 && directOperation && directOperation !== 'squareRoot') {
    const left = parseNumber(second, 'left');
    const right = parseNumber(third, 'right');
    return { result: calculate(directOperation, left, right) };
  }

  if (argv.length === 3 && infixOperation) {
    const left = parseNumber(first, 'left');
    const right = parseNumber(third, 'right');
    return { result: calculate(infixOperation, left, right) };
  }

  if (argv.length === 2) {
    return { error: getUsage() };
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
  modulo,
  power,
  squareRoot,
  calculate,
  normalizeOperation,
  parseNumber,
  run,
};
