// Interactive command shell for trying every operation by hand.
// Run with:  npm run interactive
//
// Type one command per line:  <structure> <method> [arguments]
//   stack push 10        queue enqueue "hello"       list insertAt 1 99
// Type "help" to see everything, "exit" to quit.
// It also works with piped input:  echo "stack push 1" | npm run -s interactive
import readline from 'node:readline';
import { Stack, Queue, LinkedList } from '../src/index.js';

const structures = {
  stack: {
    instance: new Stack(),
    methods: ['push', 'pop', 'peek', 'isEmpty', 'size', 'clear'],
  },
  queue: {
    instance: new Queue(),
    methods: ['enqueue', 'dequeue', 'front', 'rear', 'isEmpty', 'size', 'clear'],
  },
  list: {
    instance: new LinkedList(),
    methods: [
      'append', 'prepend', 'insertAt', 'remove', 'removeAt',
      'find', 'get', 'size', 'isEmpty', 'clear', 'toArray',
    ],
  },
};

const HELP = `
Commands (one per line):  <structure> <method> [arguments]

  stack  push <v> | pop | peek | isEmpty | size | clear
  queue  enqueue <v> | dequeue | front | rear | isEmpty | size | clear
  list   append <v> | prepend <v> | insertAt <index> <v> | remove <v>
         removeAt <index> | find <v> | get <index> | size | isEmpty
         clear | toArray

Other commands:
  demo   run an automatic demonstration of all three structures
  help   show this text
  exit   quit

Values: 42 becomes a number, true/false become booleans, anything else is
text ("quotes" are optional and allow spaces).
Example session:
  stack push 1
  stack push 2
  stack pop
  list append hello
  list toArray
`;

/** Converts text typed by the user into a number, boolean or string. */
function parseValue(token) {
  if (token === 'true') return true;
  if (token === 'false') return false;
  if (token !== '' && !Number.isNaN(Number(token))) return Number(token);
  return token;
}

/** Splits a line into tokens, keeping "quoted text" together. */
function tokenize(line) {
  const tokens = [];
  const pattern = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let match;
  while ((match = pattern.exec(line)) !== null) {
    const isQuoted = match[1] !== undefined || match[2] !== undefined;
    const text = match[1] ?? match[2] ?? match[3];
    tokens.push({ text, isQuoted });
  }
  return tokens;
}

function format(value) {
  if (typeof value === 'string') return JSON.stringify(value);
  if (value === undefined) return 'undefined (nothing to return)';
  return Array.isArray(value) ? JSON.stringify(value) : String(value);
}

function runCommand(line) {
  const tokens = tokenize(line);
  const [structureToken, methodToken, ...argTokens] = tokens;
  const entry = structures[structureToken.text.toLowerCase()];

  if (!entry) {
    return `Unknown structure "${structureToken.text}". Use: stack, queue or list.`;
  }
  if (!methodToken) {
    return `Missing method. Available: ${entry.methods.join(', ')}`;
  }
  if (!entry.methods.includes(methodToken.text)) {
    return `Unknown method "${methodToken.text}". Available: ${entry.methods.join(', ')}`;
  }

  const args = argTokens.map((t) => (t.isQuoted ? t.text : parseValue(t.text)));
  try {
    const result = entry.instance[methodToken.text](...args);
    return `-> ${format(result)}   [size = ${entry.instance.size()}]`;
  } catch (error) {
    return `Error (${error.name}): ${error.message}`;
  }
}

function runDemo() {
  const script = [
    'stack push 10', 'stack push 20', 'stack peek', 'stack pop', 'stack size',
    'queue enqueue A', 'queue enqueue B', 'queue front', 'queue rear', 'queue dequeue',
    'list append 1', 'list append 3', 'list insertAt 1 2', 'list toArray',
    'list find 3', 'list get 0', 'list remove 2', 'list toArray', 'list clear', 'list isEmpty',
  ];
  for (const command of script) {
    console.log(`> ${command}`);
    console.log(runCommand(command));
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> ',
});

console.log('JavaScript Data Structures Library - interactive shell');
console.log('Type "help" for the list of commands, "exit" to quit.');
rl.prompt();

rl.on('line', (rawLine) => {
  const line = rawLine.trim();
  if (line === '') {
    // ignore blank lines
  } else if (line === 'exit' || line === 'quit') {
    rl.close();
    return;
  } else if (line === 'help') {
    console.log(HELP);
  } else if (line === 'demo') {
    runDemo();
  } else {
    console.log(runCommand(line));
  }
  rl.prompt();
});

rl.on('close', () => {
  console.log('Goodbye!');
});
