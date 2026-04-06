// Form validation and submit
document.getElementById('submit-btn').addEventListener('click', () => {
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');
  let valid = true;

  // Reset errors
  document.querySelectorAll('.invalid-msg').forEach(e => e.classList.remove('show'));
  document.querySelectorAll('.contact-input').forEach(e => e.style.borderColor = '#e0e0e0');

  if (!name.value.trim()) {
    document.getElementById('name-err').classList.add('show');
    name.style.borderColor = '#e63946';
    valid = false;
  }
  if (!email.value.includes('@')) {
    document.getElementById('email-err').classList.add('show');
    email.style.borderColor = '#e63946';
    valid = false;
  }
  if (!subject.value) {
    document.getElementById('subject-err').classList.add('show');
    subject.style.borderColor = '#e63946';
    valid = false;
  }
  if (!message.value.trim()) {
    document.getElementById('message-err').classList.add('show');
    message.style.borderColor = '#e63946';
    valid = false;
  }

  if (valid) {
    const btn = document.getElementById('submit-btn');
    btn.innerHTML = 'पाठवत आहे... <span class="spinner-border spinner-border-sm ms-2"></span>';
    btn.disabled = true;
    setTimeout(() => {
      document.getElementById('contact-form').style.display = 'none';
      document.getElementById('success-msg').classList.remove('d-none');
    }, 1500);
  }
});

// File upload
const fileInput = document.getElementById('file-input');
const fileNameTag = document.getElementById('file-name');
const dropZone = document.getElementById('file-drop-zone');

fileInput.addEventListener('change', () => {
  if (fileInput.files[0]) {
    fileNameTag.textContent = fileInput.files[0].name;
    fileNameTag.classList.remove('d-none');
  }
});

// Drag and drop
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file) {
    fileNameTag.textContent = file.name;
    fileNameTag.classList.remove('d-none');
  }
});