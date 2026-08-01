const platformSelect = document.getElementById('platformSelect');
const userInput = document.getElementById('userInput');
const countInput = document.getElementById('countInput');
const openBtn = document.getElementById('openBtn');
const errorMsg = document.getElementById('errorMsg');

// Load the last saved data (except the username) when opening the extension
chrome.storage.local.get(['lastPlatform', 'lastCount'], (result) => {
  if (result.lastPlatform) platformSelect.value = result.lastPlatform;
  if (result.lastCount) countInput.value = result.lastCount;
  
  // Update the button color based on the saved data
  updateButtonColor();
});

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.style.display = 'block';
  setTimeout(() => {
    errorMsg.style.display = 'none';
  }, 3000);
}

function updateButtonColor() {
  if (platformSelect.value.includes('twitch.tv')) {
    openBtn.className = 'btn-twitch';
  } else {
    openBtn.className = 'btn-kick';
  }
}

function openTabs() {
  const baseUrl = platformSelect.value;
  const username = userInput.value.trim();
  const count = parseInt(countInput.value, 10);

  // Validations
  if (!username) {
    showError("Please enter a username.");
    return;
  }
  if (count < 1 || isNaN(count)) {
    showError("The minimum amount is 1.");
    return;
  }
  if (count > 20) {
    showError("The maximum limit is 20 tabs.");
    return;
  }

  // Save the platform and count to memory (but NOT the username)
  chrome.storage.local.set({
    lastPlatform: baseUrl,
    lastCount: count
  });

  const finalUrl = baseUrl + username;

  // Open the tabs
  for (let i = 0; i < count; i++) {
    chrome.tabs.create({ url: finalUrl });
  }
}

// Button event
openBtn.addEventListener('click', openTabs);

// Event to use the Enter key on inputs
userInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') openTabs();
});
countInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') openTabs();
});

// Event to change color when selecting platform
platformSelect.addEventListener('change', updateButtonColor);