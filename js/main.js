// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth scroll for Learn buttons and nav links
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Dashboard Counters
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  counter.innerText = '0';
  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText;
    const increment = Math.ceil(target / 200);
    if (current < target) {
      counter.innerText = current + increment;
      setTimeout(updateCounter, 15);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
});

// Progress bars animation
const progressFilled = document.querySelectorAll('.progress-filled');
progressFilled.forEach(bar => {
  const width = bar.style.width;
  bar.style.width = '0';
  setTimeout(() => { bar.style.width = width; }, 500);
});

// Modal
const donateModal = document.getElementById('donateModal');
const openDonateBtns = document.querySelectorAll('#openDonateModal, #openDonateModalHero, #openDonateModalCTA');
const closeModal = document.querySelector('.close');

openDonateBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    donateModal.style.display = 'block';
  });
});

closeModal.addEventListener('click', () => {
  donateModal.style.display = 'none';
});

// Close modal on outside click
window.addEventListener('click', (e) => {
  if (e.target === donateModal) donateModal.style.display = 'none';
});

// Tabs: Login / Signup
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

loginTab.addEventListener('click', () => {
  loginTab.classList.add('active');
  signupTab.classList.remove('active');
  loginForm.classList.remove('hidden');
  signupForm.classList.add('hidden');
});

signupTab.addEventListener('click', () => {
  signupTab.classList.add('active');
  loginTab.classList.remove('active');
  signupForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
});

// Simulate Login & Donation
function simulateLogin() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  if(email && password){
    alert(`Login successful!\nDonation simulated. Thank you for contributing!`);
    donateModal.style.display = 'none';
  } else {
    alert('Please enter email and password.');
  }
}

// Simulate Signup & Donation
function simulateSignup() {
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  if(name && email && password){
    alert(`Signup successful!\nDonation simulated. Welcome ${name}!`);
    donateModal.style.display = 'none';
  } else {
    alert('Please fill all fields.');
  }
}