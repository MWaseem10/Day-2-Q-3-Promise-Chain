// helper to log both to page and console
const logEl = document.getElementById('log');
function log(...args){
  console.log(...args);
  logEl.textContent += args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ') + '\n';
}

// fakeFetch: returns a Promise that resolves to `value` after `ms` milliseconds
const fakeFetch = (ms, value) => new Promise(res => setTimeout(() => res(value), ms));

/* -----------------------------
   Promise chain version
   ----------------------------- */
function startPromiseChain(){
  log('--- Promise Chain start ---');
  // This chains three fakeFetch calls in sequence
  fakeFetch(500, 2)
    .then(x => {
      log('A', x);               // logs A 2
      return fakeFetch(500, x * 3); // returns promise resolving to 6
    })
    .then(y => {
      log('B', y);               // logs B 6
      return fakeFetch(500, y - 1); // returns promise resolving to 5
    })
    .then(z => {
      log('C', z);               // logs C 5
      log('--- Promise Chain done ---');
    })
    .catch(err => log('Promise Chain Error', err));
}

/* -----------------------------
   Async/Await version
   ----------------------------- */
async function startAsyncAwait(){
  log('--- Async/Await start ---');
  try {
    const a = await fakeFetch(500, 2);
    log('A (await)', a);            // logs A (await) 2
    const b = await fakeFetch(500, a * 3);
    log('B (await)', b);            // logs B (await) 6
    const c = await fakeFetch(500, b - 1);
    log('C (await)', c);            // logs C (await) 5
    log('--- Async/Await done ---');
  } catch (err) {
    log('Async/Await Error', err);
  }
}

/* -----------------------------
   Wire buttons
   ----------------------------- */
document.getElementById('startPromise').addEventListener('click', startPromiseChain);
document.getElementById('startAsync').addEventListener('click', startAsyncAwait);
document.getElementById('clear').addEventListener('click', () => logEl.textContent = '');
