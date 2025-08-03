// candidates.js
import { db } from './firebase-init.js';
import {
  collection,
  addDoc,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js';

// List of candidates and their positions
const candidates = [
  { name: "Prince Amankwa", position: "President" },
  { name: "Felix Asare", position: "President" },
  { name: "Millicent", position: "President Vice" },

  { name: "Ebenezer A. Dampare", position: "Gen. Secretary" },
  { name: "Emmanuel Asante", position: "Assist. Secretary" },
  { name: "Eric Buadu", position: "Assist. Secretary" },

  { name: "Joycelyn Opare Yeboah", position: "Finance Officer" },
  { name: "Batsa E. Owusu", position: "Dep. Finance Officer" },
  { name: "Adu Boahen", position: "Dep. Finance Officer" },

  { name: "Francis Koranteng (Dkay)", position: "P.R.O" },
  { name: "Seth Addo", position: "Dep. P.R.O" },
  { name: "Asamoah Elijah", position: "Dep. P.R.O" },

  { name: "Isaac Koranteng", position: "Organizer" }
];

// DOM elements
const imgEl = document.getElementById('candidate-img');
const nameEl = document.getElementById('candidate-name');
const positionEl = document.getElementById('candidate-position');
const menuBtn = document.getElementById('vote-menu-btn');
const voteMenu = document.getElementById('vote-menu');
const voteBtns = document.querySelectorAll('.vote-btn');
const confirmEl = document.getElementById('confirmation-message');

let currentIndex = 0;

// Generate the image filename based on the candidate name
function getImageFile(name) {
  const fileName = name
    .toLowerCase()
    .replace(/[().]/g, '')
    .split(" ")
    .join("_") + ".jpg";
  return `${fileName}`; // ✅ No more 'images/' folder
}

// Load a candidate's data into the UI
function loadCandidate(index) {
  const candidate = candidates[index];

  if (!candidate) {
    document.getElementById("candidate-card").innerHTML = `
      <h2>🎉 You've finished voting. Thank you!</h2>
    `;
    return;
  }

  nameEl.textContent = candidate.name;
  positionEl.textContent = candidate.position;

  const imagePath = getImageFile(candidate.name);
  imgEl.src = imagePath;

  // If image fails to load, show a fallback image
  imgEl.onerror = () => {
    imgEl.src = "default.jpg"; // ✅ fallback image should also be at root
  };

  confirmEl.textContent = "";
  voteMenu.classList.add('hidden');
}

// Toggle vote menu
menuBtn.addEventListener('click', () => {
  voteMenu.classList.toggle('hidden');
});

// Handle voting action
voteBtns.forEach((btn) => {
  btn.addEventListener('click', async () => {
    const choice = btn.dataset.choice;
    const candidate = candidates[currentIndex];

    try {
      await addDoc(collection(db, "votes"), {
        name: candidate.name,
        position: candidate.position,
        vote: choice,
        timestamp: serverTimestamp()
      });

      confirmEl.textContent = `✅ You voted "${choice.toUpperCase()}" for ${candidate.name}`;
      voteMenu.classList.add('hidden');

      setTimeout(() => {
        currentIndex++;
        loadCandidate(currentIndex);
      }, 1500);
    } catch (err) {
      console.error("Error saving vote:", err);
      confirmEl.textContent = "❌ Failed to save vote. Please try again.";
    }
  });
});

// Initial load
loadCandidate(currentIndex);