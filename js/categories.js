const stories = document.querySelectorAll('.story-item');
const filterTabs = document.querySelectorAll('.filter-tab');
const searchInput = document.getElementById('main-search');
const resultCount = document.getElementById('result-count');
const noResults = document.getElementById('no-results');
const loadMoreBtn = document.getElementById('load-more');

let currentCat = 'all';
let currentSearch = '';

function updateStories() {
  let visible = 0;
  stories.forEach(card => {
    const cat = card.dataset.cat;
    const title = card.dataset.title.toLowerCase();
    const catMatch = currentCat === 'all' || cat === currentCat;
    const searchMatch = title.includes(currentSearch.toLowerCase());
    if (catMatch && searchMatch) {
      card.classList.remove('hidden');
      visible++;
    } else {
      card.classList.add('hidden');
    }
  });
  resultCount.textContent = visible;
  noResults.classList.toggle('d-none', visible > 0);
}

// Category filter
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentCat = tab.dataset.cat;
    updateStories();
  });
});

// Search
searchInput.addEventListener('input', (e) => {
  currentSearch = e.target.value;
  updateStories();
});

// Sort
document.getElementById('sort-select').addEventListener('change', (e) => {
  const val = e.target.value;
  const grid = document.getElementById('stories-grid');
  const items = [...stories];
  if (val === 'popular') {
    items.sort((a, b) => {
      const aViews = parseFloat(a.querySelector('.bi-eye').nextSibling.textContent);
      const bViews = parseFloat(b.querySelector('.bi-eye').nextSibling.textContent);
      return bViews - aViews;
    });
  } else if (val === 'readtime') {
    items.sort((a, b) => parseInt(a.dataset.time) - parseInt(b.dataset.time));
  }
  items.forEach(item => grid.appendChild(item));
});

// URL param filter on load
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    const tab = document.querySelector(`[data-cat="${cat}"]`);
    if (tab) {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCat = cat;
      updateStories();
    }
  }
});

// Load more (simulated)
loadMoreBtn.addEventListener('click', () => {
  loadMoreBtn.innerHTML = 'लोड होत आहे... <span class="spinner-border spinner-border-sm ms-2"></span>';
  setTimeout(() => {
    loadMoreBtn.innerHTML = 'सर्व कथा दाखवल्या <i class="bi bi-check2"></i>';
    loadMoreBtn.disabled = true;
  }, 1500);
});