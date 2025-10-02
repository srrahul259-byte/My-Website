// ===== validateLogin, logout, contactSubmit =====
function validateLogin(event) {
  event.preventDefault();
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  if (username === "" || email === "") { alert("Please fill all fields!"); return false; }
  localStorage.setItem("username", username);
  window.location.href = "main.html";
  return true;
}
function logout() {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}
function contactSubmit(event) {
  event.preventDefault();
  alert("✅ Thank you! Your message has been sent.");
  return false;
}

// ===== Typing animation helper =====
function typeEffect(elementId, text, speed=80) {
  let i = 0;
  const el = document.getElementById(elementId);
  if (!el) return;
  el.innerText = "";
  (function typing(){
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  })();
}

// ===== Stepper / Lesson navigation =====
function initSteps(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const steps = container.querySelectorAll('.step');
  if (!steps.length) return;
  let current = 0;

  const prevBtn = container.querySelector('.prev-btn');
  const nextBtn = container.querySelector('.next-btn');
  const fill = container.querySelector('.progress-bar .fill');
  const text = container.querySelector('.progress-text');
  const download = container.querySelector('.download-btn');

  function show(i) {
    steps.forEach((s, idx) => s.style.display = (idx === i) ? 'block' : 'none');
    const pct = Math.round(((i+1)/steps.length)*100);
    if (fill) fill.style.width = pct + '%';
    if (text) text.innerText = `${i+1}/${steps.length}`;
    if (prevBtn) prevBtn.disabled = (i === 0);
    if (nextBtn) nextBtn.disabled = (i === steps.length - 1);
    if (download) download.style.display = (i === steps.length - 1) ? 'inline-block' : 'none';
    // auto-scroll to top of the lesson on step change (nice UX)
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { current = Math.max(0, current - 1); show(current); });
  if (nextBtn) nextBtn.addEventListener('click', () => { current = Math.min(steps.length - 1, current + 1); show(current); });

  // keyboard navigation (left/right)
  container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { current = Math.min(steps.length - 1, current + 1); show(current); }
    if (e.key === 'ArrowLeft') { current = Math.max(0, current - 1); show(current); }
  });

  show(0);
}

// ===== Dark Mode & page init =====
document.addEventListener("DOMContentLoaded", () => {
  // dark mode toggle (if present)
  const toggleBtn = document.getElementById("toggleMode");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
  }

  // typing welcome on main page
  let username = localStorage.getItem("username");
  if (username && document.getElementById("typing")) {
    typeEffect("typing", "🤖 Welcome " + username + " to the Future of AI & Technology", 70);
  }

  // initialize steps for notes pages (if they exist)
  initSteps('html-steps');
  initSteps('css-steps');
  initSteps('js-steps');
});
// Typing effect
const textArray = ["Welcome Back!", "Please Login", "Learn & Grow 🚀"];
let typingIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector(".typing-text");

function typeEffect() {
  if (charIndex < textArray[typingIndex].length) {
    typingElement.textContent += textArray[typingIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingElement.textContent = textArray[typingIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    typingIndex = (typingIndex + 1) % textArray.length;
    setTimeout(typeEffect, 500);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (textArray.length) typeEffect();
});

// Existing form animation
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();
  const btn = document.querySelector(".btn");
  btn.innerHTML = "Logging in...";
  btn.style.background = "#00ff99";

  setTimeout(()=>{
    btn.innerHTML = "✔ Success";
    btn.style.background = "#4CAF50";
  },1500);

  setTimeout(()=>{
    window.location.href = "courses.html"; // redirect to courses page
  },2500);
});
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if(user && pass){
    alert("Welcome " + user + "! Redirecting...");
    window.location.href = "about.html"; // redirect to About page after login
  } else {
    alert("Please enter username and password");
  }
}
