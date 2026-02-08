function toggleDropdown() {
  const dropdown = document.getElementById('profileDropdown');
  dropdown.classList.toggle('show');
}

document.addEventListener('click', function(event) {
  const profile = document.querySelector('.profile');
  if (!profile.contains(event.target)) {
    document.getElementById('profileDropdown').classList.remove('show');
  }
});

function showSettings() {
  alert("Settings: Theme switch, profile edit etc. coming soon!");
  document.getElementById('profileDropdown').classList.remove('show');
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(pageId);
  target.classList.remove('hidden');
  setTimeout(() => target.classList.add('visible'), 100);

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  if (pageId === 'dashboardPage') document.getElementById('navDashboard').classList.add('active');
  if (pageId === 'buyPage') document.getElementById('navBuy').classList.add('active');
  if (pageId === 'sellPage') document.getElementById('navSell').classList.add('active');

  document.getElementById('buyResult').innerHTML = ''; 
  document.getElementById('buyResult').style.display = 'none';
  document.getElementById('sellResult').innerHTML = ''; 
  document.getElementById('sellResult').style.display = 'none';
}

function login() {
  const u = document.getElementById('username').value.trim();
  const p = document.getElementById('password').value.trim();
  if (u === 'arun' && p === '12345') {
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('navbar').classList.remove('hidden');
    showPage('dashboardPage');
    document.getElementById('loginError').textContent = '';
  } else {
    document.getElementById('loginError').textContent = 'Invalid credentials!';
  }
}

function logout() {
  document.getElementById('navbar').classList.add('hidden');
  document.getElementById('profileDropdown').classList.remove('show');
  showPage('loginPage');
}

// Random owner contact (only contact is random, price is fixed)
function getRandomOwnerContact() {
  const names = ["Ramesh Kumar", "Senthil Kumar", "Mohan Raj", "Vijayalakshmi", "Karthik N", "Priya M", "Arunachalam", "Lakshmi Devi"];
  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomNumber = `+91 ${Math.floor(7000000000 + Math.random() * 3000000000)}`;
  return `${randomName} - Contact: ${randomNumber} (Owner/Reference)`;
}

function getBasePrice(loc) {
  const lowerLoc = loc.toLowerCase();
  if (lowerLoc.includes('rs puram') || lowerLoc.includes('race course')) return 9000;
  if (lowerLoc.includes('peelamedu') || lowerLoc.includes('singanallur')) return 7500;
  if (lowerLoc.includes('saravanampatti') || lowerLoc.includes('kalapatti')) return 6500;
  if (lowerLoc.includes('vadavalli') || lowerLoc.includes('thudiyalur')) return 6000;
  if (lowerLoc.includes('pollachi') || lowerLoc.includes('mettupalayam') || lowerLoc.includes('kinathukadavu') || lowerLoc.includes('anaimalai')) return 5000;
  return 6500; // default
}

function calculateBuy() {
  const loc = document.getElementById('buyLocation').value.trim() || 'Coimbatore';
  const area = Number(document.getElementById('buyArea').value);
  const bhk = Number(document.getElementById('buyBHK').value);
  const bath = Number(document.getElementById('buyBath').value);
  const kitchen = Number(document.getElementById('buyKitchen').value);
  const hall = Number(document.getElementById('buyHall').value);

  if (area < 400 || bhk < 1 || bath < 1) {
    alert('Please enter valid details (area ≥400 sq ft)');
    return;
  }

  const base = getBasePrice(loc);
  const price = (area * base) + (bhk * 500000) + (bath * 300000) + (kitchen * 150000) + (hall * 200000);
  const finalPrice = Math.round(price / 100000) * 100000; // round to nearest lakh

  document.getElementById('buyResult').innerHTML = `
    <strong>Market Buy Estimate in ${loc}:</strong><br>
    ₹${finalPrice.toLocaleString('en-IN')}<br><br>
    <small>2026 trends: ~₹${base-500}–₹${base+500}/sq ft in this area.</small><br>
    <small>${getRandomOwnerContact()}</small>
  `;
  document.getElementById('buyResult').style.display = 'block';
}

function calculateSell() {
  const loc = document.getElementById('sellLocation').value.trim() || 'Coimbatore';
  const area = Number(document.getElementById('sellArea').value);
  const bhk = Number(document.getElementById('sellBHK').value);
  const bath = Number(document.getElementById('sellBath').value);
  const kitchen = Number(document.getElementById('sellKitchen').value);
  const hall = Number(document.getElementById('sellHall').value);

  if (area < 400 || bhk < 1 || bath < 1) {
    alert('Please enter valid details (area ≥400 sq ft)');
    return;
  }

  const base = getBasePrice(loc);
  const price = (area * base) + (bhk * 500000) + (bath * 300000) + (kitchen * 150000) + (hall * 200000);
  const buyPrice = Math.round(price / 100000) * 100000;
  const sellPrice = Math.round(buyPrice * 0.92); // fixed 8% negotiation buffer

  document.getElementById('sellResult').innerHTML = `
    <strong>Expected Sell Price in ${loc}:</strong><br>
    ₹${sellPrice.toLocaleString('en-IN')}<br><br>
    <small>2026 trends: ~₹${base-500}–₹${base+500}/sq ft in this area.</small><br>
    <small>${getRandomOwnerContact()}</small>
  `;
  document.getElementById('sellResult').style.display = 'block';
}

// Start with login page
showPage('loginPage');