// Async/Await demo in the browser: simulate fetching with a 2s delay

function simulateFetch(shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Simulated network error'));
      } else {
        resolve({ id: 1, message: 'Here is your data', timestamp: new Date().toISOString() });
      }
    }, 2000); // 2 seconds
  });
}

const fetchBtn = document.getElementById('fetchBtn');
const failToggle = document.getElementById('failToggle');
const statusEl = document.getElementById('status');
const loaderEl = document.getElementById('loader');
const outputEl = document.getElementById('output');

function setLoading(isLoading) {
  if (isLoading) {
    fetchBtn.disabled = true;
    statusEl.textContent = 'Fetching data...';
    statusEl.classList.remove('success', 'error');
    loaderEl.classList.remove('hidden');
    loaderEl.setAttribute('aria-hidden', 'false');
  } else {
    fetchBtn.disabled = false;
    loaderEl.classList.add('hidden');
    loaderEl.setAttribute('aria-hidden', 'true');
  }
}

async function handleFetch() {
  setLoading(true);
  outputEl.textContent = '';

  try {
    const data = await simulateFetch(Boolean(failToggle?.checked));
    statusEl.textContent = 'Data fetched successfully';
    statusEl.classList.add('success');
    outputEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
    statusEl.classList.add('error');
  } finally {
    setLoading(false);
  }
}

fetchBtn.addEventListener('click', handleFetch);
