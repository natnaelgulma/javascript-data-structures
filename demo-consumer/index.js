// This file lives in a SEPARATE project that only knows the package by name.
// It proves the library can be installed and imported by another developer.
import { Stack, Queue, LinkedList } from 'js-data-structures-lib';

const stack = new Stack();
stack.push('hello');
stack.push('world');

const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);

const list = new LinkedList();
list.append('x');
list.prepend('w');

console.log('Stack  top   :', stack.peek(), '| size', stack.size());
console.log('Queue  front :', queue.front(), '| size', queue.size());
console.log('List   items :', list.toArray(), '| size', list.size());
console.log('SUCCESS: package installed from npm tarball and imported correctly.');
