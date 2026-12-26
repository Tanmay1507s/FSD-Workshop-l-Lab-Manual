
import { EventEmitter } from 'events';

// Create a custom EventEmitter
const eventEmitter = new EventEmitter();

// Register greet event
eventEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}!`);
});

// Register exit event
eventEmitter.on('exit', (code) => {
    console.log(`Exit event received with code ${code}.`);
});

// Trigger custom events
eventEmitter.emit('greet', 'Student');
eventEmitter.emit('exit', 0);

// Simulate DOM-like button click events
const button = new EventEmitter();

button.on('click', () => {
    console.log('Listener 1: button clicked');
});

button.on('click', () => {
    console.log('Listener 2: update interface');
});

// Trigger click event
button.emit('click');

// Demonstrate Node.js Event Loop
console.log('1. Synchronous start');

process.nextTick(() => {
    console.log('2. process.nextTick callback');
});

setTimeout(() => {
    console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
    console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');
