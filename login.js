// login.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Your same config
const firebaseConfig = {
  apiKey: "AIzaSyASiebd3Qi0Gy4N3FOKRerQ2neExpYk1KM",
  authDomain: "bepoasevoting.firebaseapp.com",
  projectId: "bepoasevoting",
  storageBucket: "bepoasevoting.firebasestorage.app",
  messagingSenderId: "545965595989",
  appId: "1:545965595989:web:cb8bd9ccf77458b3e023dc"
};

// Initialize
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Elements
const loginBtn = document.getElementById('login-btn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorDiv = document.getElementById('error');

// Event
loginBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    errorDiv.textContent = 'Email and password are required.';
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    // Redirect to results or admin page
    window.location.href = "results.html";
  } catch (error) {
    let message = 'Login failed. Please try again.';
    if (error.code === 'auth/user-not-found') message = 'User not found.';
    if (error.code === 'auth/wrong-password') message = 'Wrong password.';
    errorDiv.textContent = message;
  }
});