// Run with:  npm run example:queue
// Practical use of a Queue: a first-come, first-served print queue.
import { Queue } from '../src/index.js';

console.log('--- Basic Queue operations ---');
const queue = new Queue();
console.log('isEmpty (new queue):', queue.isEmpty()); // true
queue.enqueue('A');
queue.enqueue('B');
queue.enqueue('C');
console.log('size:', queue.size()); // 3
console.log('front:', queue.front()); // A (not removed)
console.log('rear:', queue.rear()); // C
console.log('dequeue:', queue.dequeue()); // A
console.log('dequeue:', queue.dequeue()); // B
console.log('front now:', queue.front()); // C
queue.clear();
console.log('after clear, size:', queue.size()); // 0
console.log('dequeue on empty queue:', queue.dequeue()); // undefined

console.log('\n--- Real use: print jobs are served in arrival order ---');
const printQueue = new Queue();
['report.pdf', 'photo.png', 'invoice.docx'].forEach((job) => printQueue.enqueue(job));
console.log(`${printQueue.size()} jobs waiting. Next: ${printQueue.front()}, last: ${printQueue.rear()}`);
while (!printQueue.isEmpty()) {
  console.log('Printing', printQueue.dequeue());
}
console.log('All jobs done. Queue empty?', printQueue.isEmpty());
