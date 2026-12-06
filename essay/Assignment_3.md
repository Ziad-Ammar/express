# Assignment 3

 ## 1. What is the Node.js Event Loop?

 The Event Loop is a mechanism in Node.js that handles asynchronous operations without blocking the main thread It checks if the Call Stack is empty and executes callbacks when they are ready This allows Node.js to handle multiple operations efficiently without waiting for each one to finish


 ## 2. What is Libuv and what role does it play in Node.js?

 Libuv is a library used by Node.js to handle asynchronous operations It provides the Event Loop, manages the Thread Pool and helps with file system and network operations This allows Node.js to perform operations without blocking the main thread

 ## 3. How does Node.js handle asynchronous operations under the hood?

 Node.js uses libraries like Libuv to handle asynchronous operations When an operation starts
  Node.js allows the rest of the code to execute instead of waiting for it to finish The operation continues in the background and when it is completed its callback is executed by the Event Loop when the Call Stack is empty

 
## 4. Call Stack vs Event Queue vs Event Loop

Call Stack => Executes JavaScript functions and code

Event Queue => Holds callbacks that are waiting to be executed

Event Loop => Checks the Call Stack and manages when ready callbacks can be executed

## 5. What is the Node.js Thread Pool and how to set its size?

The Thread Pool is a group of background threads managed by Libuv to handle certain operations without blocking the main thread, such as file system and cryptographic operations

Its default size is 4 threads. We can change it using the UV_THREADPOOL_SIZE environment variable

## 6. How does Node.js handle blocking and non-blocking code?

blocking => Node.js handles operations by waiting until they finish before executing the next code

Non-blocking => allow Node.js to continue executing other code without waiting. Node.js uses asynchronous operations and the Event Loop to handle non-blocking tasks efficiently