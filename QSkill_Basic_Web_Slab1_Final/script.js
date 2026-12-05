const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!email || !password) {
    alert('Please enter both email and password.');
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    alert('Please enter a valid email address.');
    return;
  }
  if (password.length < 6) {
    alert('Password must be at least 6 characters.');
    return;
  }
  alert('Login validation successful!');
});

document.getElementById('checkSpotify').addEventListener('click', async function() {
  const url = document.getElementById('spotifyUrl').value.trim();
  const output = document.getElementById('spotifyResult');

  if (!url) {
    alert('Please enter a Spotify song link.');
    return;
  }

  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('spotify.com')) throw new Error('Not Spotify');
    output.textContent = 'Valid Spotify link detected. Configure your authorized RapidAPI provider in script.js for further processing.';
  } catch {
    alert('Please enter a valid Spotify URL.');
    output.textContent = '';
  }
});

/*
RapidAPI integration template:
const RAPIDAPI_KEY = 'YOUR_RAPIDAPI_KEY';
const RAPIDAPI_HOST = 'YOUR_PROVIDER_HOST';
const RAPIDAPI_URL = 'YOUR_PROVIDER_ENDPOINT';

Use only a provider and API functionality you are authorized to use.
Do not use this code to bypass DRM or unauthorized access to copyrighted content.
*/
