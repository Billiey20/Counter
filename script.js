// --- SELECT ELEMENTS ---
const countEl   = document.getElementById('count');
const incBtn    = document.getElementById('increase');
const decBtn    = document.getElementById('decrease');
const resetBtn  = document.getElementById('reset');

// create a message element below the buttons
const msgEl = document.createElement('p');
msgEl.style.color = 'blue';
msgEl.style.fontWeight = 'bold';
document.body.appendChild(msgEl);

let count = 0; // application state
const MIN = -30;
const MAX = 30;

// --- UI UPDATE FUNCTION ---
function updateUI(message = "") {
  countEl.textContent = count;

  if (count > 0) {
    countEl.style.color = 'green';
  } else if (count < 0) {
    countEl.style.color = 'red';
  } else {
    countEl.style.color = 'black';
  }

  // show message if provided
  msgEl.textContent = message;

  // auto-clear message after 1.5 seconds
  if (message) {
    setTimeout(() => {
      msgEl.textContent = "";
    }, 1500);
  }
}

// --- EVENT LISTENERS ---
incBtn.addEventListener('click', () => {
  if (count < MAX) {
    count +=5;
    updateUI();
  } else {
    updateUI("⚠️ Max limit reached!");
  }
});

decBtn.addEventListener('click', () => {
  if (count > MIN) {
    count -=5;
    updateUI();
  } else {
    updateUI("⚠️ Min limit reached!");
  }
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateUI("Counter reset!");
});

window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    if (count < MAX) {
      count += 5;
      updateUI();
    } else {
      updateUI("⚠️ Max limit reached!");
    }
  }

  if (e.key === "ArrowDown") {
    if (count > MIN) {
      count -= 5;
      updateUI();
    } else {
      updateUI("⚠️ Min limit reached!");
    }
  }
});


// initial render
updateUI();
