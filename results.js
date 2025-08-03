import { db } from './firebase-init.js';
import { collection, getDocs } from 'firebase/firestore';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

// Utility: Generate color palette
function generateColors(count) {
  const colors = [
    '#00b4d8', '#0077b6', '#023e8a', '#ff6700', '#ffa41b', '#ff9248', '#ff4800', '#f25c05'
  ];
  return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
}

// Render grouped charts by position
async function renderCharts() {
  const snapshot = await getDocs(collection(db, 'candidates'));
  const container = document.getElementById('charts-container');

  // Group candidates by position
  const grouped = {};
  snapshot.forEach(doc => {
    const data = doc.data();
    const pos = data.position || 'Unspecified';
    if (!grouped[pos]) grouped[pos] = [];
    grouped[pos].push(data);
  });

  container.innerHTML = ''; // Clear previous content

  Object.entries(grouped).forEach(([position, candidates], index) => {
    const section = document.createElement('section');

    const title = document.createElement('h2');
    title.textContent = position;
    section.appendChild(title);

    const canvas = document.createElement('canvas');
    canvas.id = `chart-${index}`;
    section.appendChild(canvas);
    container.appendChild(section);

    const labels = candidates.map(c => `${c.firstname} ${c.lastname}`);
    const dataPoints = candidates.map(c => c.votes || 0);
    const colors = generateColors(labels.length);

    new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Votes',
          data: dataPoints,
          backgroundColor: colors
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
          legend: { display: false },
          title: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.label}: ${ctx.parsed.x} votes`
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: { precision: 0 }
          }
        }
      }
    });
  });
}

// Auth check — show results if logged in
const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    renderCharts();
  } else {
    window.location.href = 'login.html';
  }
});