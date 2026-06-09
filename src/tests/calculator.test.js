const test = require('node:test');
const assert = require('node:assert/strict');

const calculator = require('../calculator');

test('addition', () => {
  assert.equal(calculator.add(2, 3), 5);
  assert.equal(calculator.add(-2, 5), 3);
});

test('subtraction', () => {
  assert.equal(calculator.subtract(10, 4), 6);
  assert.equal(calculator.subtract(4, 10), -6);
});

test('multiplication', () => {
  assert.equal(calculator.multiply(45, 2), 90);
  assert.equal(calculator.multiply(-3, 4), -12);
});

test('division', () => {
  assert.equal(calculator.divide(20, 5), 4);
  assert.equal(calculator.divide(9, 2), 4.5);
});

test('division by zero', () => {
  assert.throws(() => calculator.divide(8, 0), {
    message: 'Cannot divide by zero.',
  });
});

test('modulo', () => {
  assert.equal(calculator.modulo(20, 6), 2);
  assert.equal(calculator.modulo(45, 7), 3);
  assert.equal(calculator.modulo(5, 2), 1);
});

test('modulo by zero', () => {
  assert.throws(() => calculator.modulo(8, 0), {
    message: 'Cannot modulo by zero.',
  });
});

test('power', () => {
  assert.equal(calculator.power(2, 3), 8);
  assert.equal(calculator.power(9, 0.5), 3);
  assert.equal(calculator.power(2, 5), 32);
});

test('squareRoot', () => {
  assert.equal(calculator.squareRoot(25), 5);
  assert.equal(calculator.squareRoot(2), Math.sqrt(2));
  assert.equal(calculator.squareRoot(16), 4);
});

test('squareRoot negative input', () => {
  assert.throws(() => calculator.squareRoot(-1), {
    message: 'Cannot take square root of a negative number.',
  });
});

test('calculate', () => {
  assert.equal(calculator.calculate('add', 2, 3), 5);
  assert.equal(calculator.calculate('subtract', 10, 4), 6);
  assert.equal(calculator.calculate('multiply', 45, 2), 90);
  assert.equal(calculator.calculate('divide', 20, 5), 4);
  assert.equal(calculator.calculate('modulo', 20, 6), 2);
  assert.equal(calculator.calculate('power', 2, 3), 8);
  assert.equal(calculator.calculate('squareRoot', 25), 5);
});

test('normalizeOperation', () => {
  assert.equal(calculator.normalizeOperation('+'), 'add');
  assert.equal(calculator.normalizeOperation('-'), 'subtract');
  assert.equal(calculator.normalizeOperation('*'), 'multiply');
  assert.equal(calculator.normalizeOperation('x'), 'multiply');
  assert.equal(calculator.normalizeOperation('×'), 'multiply');
  assert.equal(calculator.normalizeOperation('/'), 'divide');
  assert.equal(calculator.normalizeOperation('÷'), 'divide');
  assert.equal(calculator.normalizeOperation('%'), 'modulo');
  assert.equal(calculator.normalizeOperation('mod'), 'modulo');
  assert.equal(calculator.normalizeOperation('^'), 'power');
  assert.equal(calculator.normalizeOperation('**'), 'power');
  assert.equal(calculator.normalizeOperation('sqrt'), 'squareRoot');
  assert.equal(calculator.normalizeOperation('squareRoot'), 'squareRoot');
});

test('parseNumber', () => {
  assert.equal(calculator.parseNumber('12.5', 'left'), 12.5);
  assert.throws(() => calculator.parseNumber('abc', 'right'), {
    message: 'Invalid right operand: abc',
  });
});

test('run with prefix form', () => {
  assert.deepEqual(calculator.run(['add', '2', '3']), { result: 5 });
  assert.deepEqual(calculator.run(['divide', '20', '5']), { result: 4 });
  assert.deepEqual(calculator.run(['modulo', '20', '6']), { result: 2 });
  assert.deepEqual(calculator.run(['power', '2', '3']), { result: 8 });
  assert.deepEqual(calculator.run(['sqrt', '25']), { result: 5 });
  assert.deepEqual(calculator.run(['√', '16']), { result: 4 });
});

test('run with infix form', () => {
  assert.deepEqual(calculator.run(['2', '+', '3']), { result: 5 });
  assert.deepEqual(calculator.run(['10', '-', '4']), { result: 6 });
  assert.deepEqual(calculator.run(['45', '*', '2']), { result: 90 });
  assert.deepEqual(calculator.run(['20', '/', '5']), { result: 4 });
  assert.deepEqual(calculator.run(['20', '%', '6']), { result: 2 });
  assert.deepEqual(calculator.run(['2', '^', '3']), { result: 8 });
  assert.deepEqual(calculator.run(['5', '%', '2']), { result: 1 });
  assert.deepEqual(calculator.run(['2', '^', '5']), { result: 32 });
});

test('run errors on unsupported operations and invalid argument counts', () => {
  assert.match(calculator.run(['2', '?', '3']).error, /Unsupported operation: 2/);
  assert.match(calculator.run(['add', '2']).error, /Usage:/);
});
