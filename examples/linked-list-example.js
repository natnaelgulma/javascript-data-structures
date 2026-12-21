// Run with:  npm run example:list
// Every LinkedList operation, step by step, with the list printed each time.
import { LinkedList } from '../src/index.js';

const list = new LinkedList();
const show = (label) => console.log(label.padEnd(24), list.toArray(), `size=${list.size()}`);

console.log('isEmpty (new list):', list.isEmpty()); // true

list.append('B');
show('append("B")');
list.append('C');
show('append("C")');
list.prepend('A');
show('prepend("A")');
list.insertAt(1, 'X');
show('insertAt(1, "X")');

console.log('\n--- Searching and accessing ---');
console.log('find("C") ->', list.find('C')); // index 3
console.log('find("Z") ->', list.find('Z')); // -1 (not found)
console.log('get(0) ->', list.get(0)); // A
console.log('get(2) ->', list.get(2)); // B

console.log('\n--- Removing ---');
console.log('remove("X") ->', list.remove('X'));
show('after remove("X")');
console.log('remove("Z") ->', list.remove('Z'), '(nothing removed)');
console.log('removeAt(0) ->', list.removeAt(0));
show('after removeAt(0)');

console.log('\n--- Error handling ---');
try {
  list.get(99);
} catch (error) {
  console.log(`get(99) threw ${error.name}: ${error.message}`);
}

console.log('\n--- Clearing ---');
list.clear();
show('after clear()');
console.log('isEmpty:', list.isEmpty()); // true
