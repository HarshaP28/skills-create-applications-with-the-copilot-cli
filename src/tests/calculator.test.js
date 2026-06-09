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

test('calculate', () => {
  assert.equal(calculator.calculate('add', 2, 3), 5);
  assert.equal(calculator.calculate('subtract', 10, 4), 6);
  assert.equal(calculator.calculate('multiply', 45, 2), 90);
  assert.equal(calculator.calculate('divide', 20, 5), 4);
});

test('normalizeOperation', () => {
  assert.equal(calculator.normalizeOperation('+'), 'add');
  assert.equal(calculator.normalizeOperation('-'), 'subtract');
  assert.equal(calculator.normalizeOperation('*'), 'multiply');
  assert.equal(calculator.normalizeOperation('x'), 'multiply');
  assert.equal(calculator.normalizeOperation('×'), 'multiply');
  assert.equal(calculator.normalizeOperation('/'), 'divide');
  assert.equal(calculator.normalizeOperation('÷'), 'divide');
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
});

test('run with infix form', () => {
  assert.deepEqual(calculator.run(['2', '+', '3']), { result: 5 });
  assert.deepEqual(calculator.run(['10', '-', '4']), { result: 6 });
  assert.deepEqual(calculator.run(['45', '*', '2']), { result: 90 });
  assert.deepEqual(calculator.run(['20', '/', '5']), { result: 4 });
});

test('run errors on unsupported operations and invalid argument counts', () => {
  assert.match(calculator.run(['2', '^', '3']).error, /Unsupported operation: 2/);
  assert.match(calculator.run(['add', '2']).error, /Usage:/);
});
