// Reading progress bar
const progressBar = document.getElementById('reading-progress');
window.addEventListener('scroll', () => {
  const content = document.getElementById('story-content');
  if (!content) return;
  const contentTop = content.offsetTop;
  const contentHeight = content.offsetHeight;
  const scrolled = window.scrollY - contentTop;
  const percent = Math.min(100, Math.max(0, (scrolled / contentHeight) * 100));
  progressBar.style.width = percent + '%';
});

// Font size control
let fontSize = 1.15;
document.getElementById('font-increase').addEventListener('click', () => {
  if (fontSize < 1.6) {
    fontSize += 0.1;
    document.querySelector('.story-text').style.fontSize = fontSize + 'rem';
  }
});
document.getElementById('font-decrease').addEventListener('click', () => {
  if (fontSize > 0.9) {
    fontSize -= 0.1;
    document.querySelector('.story-text').style.fontSize = fontSize + 'rem';
  }
});

// Dark mode toggle
const themeBtn = document.getElementById('theme-toggle');
const icon = themeBtn.querySelector('i');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  icon.classList.toggle('bi-moon');
  icon.classList.toggle('bi-sun');
});

// Like button
let liked = false;
let count = 321;
const likeBtn = document.getElementById('like-btn');
const likeIcon = document.getElementById('like-icon');
const likeCount = document.getElementById('like-count');

likeBtn.addEventListener('click', () => {
  liked = !liked;
  likeBtn.classList.toggle('liked', liked);
  likeIcon.classList.toggle('bi-heart', !liked);
  likeIcon.classList.toggle('bi-heart-fill', liked);
  count += liked ? 1 : -1;
  likeCount.textContent = count.toLocaleString('mr-IN');
});

// Copy link
document.getElementById('copy-link').addEventListener('click', () => {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btn = document.getElementById('copy-link');
    btn.innerHTML = '<i class="bi bi-check2"></i>';
    setTimeout(() => { btn.innerHTML = '<i class="bi bi-link-45deg"></i>'; }, 2000);
  });
});