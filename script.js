// Typing / animatic for hero headline
const phrases = [
  "Hey — I'm Rakshayaa.",
  "I build pastel web experiences.",
  "I explore AI, data & prompt engineering."
];
let idx = 0;
const target = document.getElementById('typeTarget');
const cursor = document.querySelector('.cursor');

function typePhrase(phrase, i=0) {
  if (i <= phrase.length) {
    target.textContent = phrase.slice(0, i);
    setTimeout(() => typePhrase(phrase, i+1), 40);
  } else {
    setTimeout(() => erasePhrase(phrase), 1000);
  }
}

function erasePhrase(phrase) {
  if (phrase.length > 0) {
    phrase = phrase.slice(0, -1);
    target.textContent = phrase;
    setTimeout(() => erasePhrase(phrase), 25);
  } else {
    idx = (idx + 1) % phrases.length;
    setTimeout(() => typePhrase(phrases[idx]), 300);
  }
}
typePhrase(phrases[idx]);

// year
document.getElementById('year').textContent = new Date().getFullYear();

// Simulate sending form (no backend) — open mailto with content
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const form = new FormData(e.target);
  const name = form.get('name');
  const email = form.get('email');
  const message = form.get('message');
  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
  window.location.href = `mailto:ca245113315@bhc.edu.in?subject=${subject}&body=${body}`;
});

// If you want to dynamically load GitHub repos, you could use GitHub API here.
// For demo, we used placeholder project cards that you can replace with actual repo details.
