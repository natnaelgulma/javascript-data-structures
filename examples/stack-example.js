// Run with:  npm run example:stack
// Practical use of a Stack: reversing text and checking balanced brackets.
import { Stack } from '../src/index.js';

console.log('--- Basic Stack operations ---');
const stack = new Stack();
console.log('isEmpty (new stack):', stack.isEmpty()); // true
stack.push('first');
stack.push('second');
stack.push('third');
console.log('size:', stack.size()); // 3
console.log('peek:', stack.peek()); // third (not removed)
console.log('pop:', stack.pop()); // third
console.log('pop:', stack.pop()); // second
console.log('size now:', stack.size()); // 1
stack.clear();
console.log('after clear, isEmpty:', stack.isEmpty()); // true
console.log('pop on empty stack:', stack.pop()); // undefined

console.log('\n--- Real use 1: reverse a string ---');
function reverse(text) {
  const letters = new Stack();
  for (const character of text) letters.push(character);
  let result = '';
  while (!letters.isEmpty()) result += letters.pop();
  return result;
}
console.log('"Stack" reversed ->', reverse('Stack')); // kcatS

console.log('\n--- Real use 2: balanced brackets ---');
function isBalanced(expression) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const open = new Stack();
  for (const character of expression) {
    if ('([{'.includes(character)) {
      open.push(character);
    } else if (character in pairs) {
      if (open.pop() !== pairs[character]) return false;
    }
  }
  return open.isEmpty();
}
for (const sample of ['(a + b) * [c - d]', '{[(])}', '((x)']) {
  console.log(`${sample.padEnd(20)} balanced? ${isBalanced(sample)}`);
}
