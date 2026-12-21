// Lightweight self-check using only Node's built-in assert (no test framework).
// Run with:  npm test
import assert from 'node:assert/strict';
import { Stack, Queue, LinkedList } from '../src/index.js';

// Stack
{
  const s = new Stack();
  assert.ok(s.isEmpty());
  assert.equal(s.pop(), undefined);
  assert.equal(s.peek(), undefined);
  s.push(1); s.push(2); s.push(3);
  assert.equal(s.size(), 3);
  assert.equal(s.peek(), 3);
  assert.equal(s.pop(), 3);
  assert.equal(s.pop(), 2);
  s.clear();
  assert.ok(s.isEmpty());
  assert.equal(s.size(), 0);
}

// Queue
{
  const q = new Queue();
  assert.ok(q.isEmpty());
  assert.equal(q.dequeue(), undefined);
  assert.equal(q.front(), undefined);
  assert.equal(q.rear(), undefined);
  q.enqueue('a'); q.enqueue('b'); q.enqueue('c');
  assert.equal(q.size(), 3);
  assert.equal(q.front(), 'a');
  assert.equal(q.rear(), 'c');
  assert.equal(q.dequeue(), 'a');
  assert.equal(q.dequeue(), 'b');
  assert.equal(q.size(), 1);
  q.enqueue('d');
  assert.equal(q.rear(), 'd');
  q.clear();
  assert.ok(q.isEmpty());
  q.enqueue('x');
  assert.equal(q.front(), 'x');
}

// LinkedList
{
  const l = new LinkedList();
  assert.ok(l.isEmpty());
  l.append(2); l.append(3); l.prepend(1);
  assert.deepEqual(l.toArray(), [1, 2, 3]);
  l.insertAt(0, 0);
  l.insertAt(4, 4); // at the end
  l.insertAt(2, 1.5);
  assert.deepEqual(l.toArray(), [0, 1, 1.5, 2, 3, 4]);
  assert.equal(l.find(1.5), 2);
  assert.equal(l.find(100), -1);
  assert.equal(l.get(5), 4);
  assert.equal(l.remove(1.5), true);
  assert.equal(l.remove(100), false);
  assert.equal(l.removeAt(0), 0);
  assert.equal(l.removeAt(l.size() - 1), 4); // removing the tail
  l.append(9); // tail must still be correct
  assert.deepEqual(l.toArray(), [1, 2, 3, 9]);
  assert.equal(l.size(), 4);
  assert.throws(() => l.get(4), RangeError);
  assert.throws(() => l.get(-1), RangeError);
  assert.throws(() => l.removeAt(4), RangeError);
  assert.throws(() => l.insertAt(5, 'x'), RangeError);
  l.clear();
  assert.ok(l.isEmpty());
  assert.deepEqual(l.toArray(), []);
  l.append(1); // works after clear
  assert.deepEqual(l.toArray(), [1]);
}

console.log('All checks passed.');
