// Async/Await demo: simulate fetching data with a 2s delay

// Simulate an async fetch using setTimeout wrapped in a Promise
function simulateFetch(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Simulated network error'));
      } else {
        resolve({ id: 1, message: 'Here is your data' });
      }
    }, 2000); // 2 seconds
  });
}

// Use async/await with try...catch to handle success and errors
async function main() {
  try {
    console.log('Fetching data...');
    const data = await simulateFetch(false); // set to true to test error path
    console.log('Data fetched successfully');
    console.log('Result:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();
