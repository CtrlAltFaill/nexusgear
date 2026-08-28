/* ==========================================================================
   NEXUS GEAR — BLOG & ARTICLES ENGINE
   ========================================================================== */

const BLOG_ARTICLES = [
  {
    id: 'b1',
    title: 'Ultimate Gaming Setup Guide for Beginners (2026 Edition)',
    category: 'setup',
    tag: 'SETUP',
    date: 'May 28, 2024',
    readTime: '6 min read',
    author: 'Alex Mercer',
    image: 'images/media__1784630805019.png',
    excerpt: 'Transform your desk into a professional gaming battlestation. Learn the secrets of cable management, ergonomic chair alignment, and optimal RGB ambient lighting.'
  },
  {
    id: 'b2',
    title: 'How to Choose the Perfect Gaming Headset for Spatial Audio',
    category: 'gear',
    tag: 'GEAR',
    date: 'May 18, 2024',
    readTime: '4 min read',
    author: 'Sophia Chen',
    image: 'images/hero_gaming_headset_1784630917493.png',
    excerpt: 'Detailed guide comparing 7.1 surround sound drivers, open-back vs closed-back ear cups, and 2.4GHz wireless latency for competitive FPS gaming.'
  },
  {
    id: 'b3',
    title: 'Improve Your Aim and Gameplay with These 7 Esports Tips',
    category: 'tips',
    tag: 'TIPS',
    date: 'May 15, 2024',
    readTime: '5 min read',
    author: 'Marcus Brody',
    image: 'images/cat_controller_1784630966997.png',
    excerpt: 'Pro FPS players share their daily aim warmup routines, crosshair placement techniques, and optimal mouse DPI sensitivity settings.'
  },
  {
    id: 'b4',
    title: 'Ultralight vs Heavy Gaming Mice: Which Is Right for You?',
    category: 'gear',
    tag: 'GEAR',
    date: 'May 02, 2024',
    readTime: '7 min read',
    author: 'David Vance',
    image: 'images/spotlight_mouse_1784630934256.png',
    excerpt: 'Discover why top esports pros are switching to under-60g honeycomb wireless mice for flick shots and lower wrist fatigue.'
  },
  {
    id: 'b5',
    title: 'Mechanical Keyboard Switches Explained: Red, Blue & Brown',
    category: 'guides',
    tag: 'GUIDES',
    date: 'Apr 24, 2024',
    readTime: '8 min read',
    author: 'Alex Mercer',
    image: 'images/cat_keyboard_1784630950344.png',
    excerpt: 'A comprehensive breakdown of linear, tactile, and clicky mechanical switches to help you choose the ultimate typing and gaming switch.'
  },
  {
    id: 'b6',
    title: 'Why Ergonomic Gaming Chairs Matter for 8+ Hour Sessions',
    category: 'setup',
    tag: 'SETUP',
    date: 'Apr 10, 2024',
    readTime: '5 min read',
    author: 'Elena Rostova',
    image: 'images/product_chair_1784630984724.png',
    excerpt: 'Prevent posture strain and lower back pain during gaming sessions with 4D armrests, cold-cured foam, and adjustable lumbar pillows.'
  }
];

function filterBlogCategory(cat) {
  document.querySelectorAll('.blog-cat-btn').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById(`cat-btn-${cat}`);
  if (activeBtn) activeBtn.classList.add('active');

  const container = document.getElementById('blog-articles-grid');
  if (!container) return;

  let filtered = BLOG_ARTICLES;
  if (cat !== 'all') {
    filtered = BLOG_ARTICLES.filter(a => a.category === cat);
  }

  container.innerHTML = filtered.map(a => `
    <article class="card-article">
      <img src="${a.image}" alt="${a.title}" class="card-article-img">
      <div class="card-article-content">
        <div class="article-meta">
          <span class="article-tag tag-${a.category}">${a.tag}</span>
          <span class="article-date">${a.date} • ${a.readTime}</span>
        </div>
        <h3 class="article-title">${a.title}</h3>
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px; line-height: 1.5;">${a.excerpt}</p>
        <a href="#" onclick="openArticleModal('${a.id}'); return false;" class="article-link">READ MORE →</a>
      </div>
    </article>
  `).join('');
}

function openArticleModal(articleId) {
  const article = BLOG_ARTICLES.find(a => a.id === articleId);
  if (!article) return;

  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;

  modal.querySelector('#qv-img').src = article.image;
  modal.querySelector('#qv-title').textContent = article.title;
  modal.querySelector('#qv-price').textContent = `${article.tag} • ${article.date}`;
  modal.querySelector('#qv-desc').textContent = article.excerpt;
  modal.querySelector('#qv-add-btn').textContent = 'READ FULL ARTICLE 📖';
  modal.querySelector('#qv-add-btn').onclick = () => {
    showToast(`Opening "${article.title}"...`);
    closeAllDrawers();
  };

  openDrawer('quick-view-modal');
}

function searchBlog(query) {
  const container = document.getElementById('blog-articles-grid');
  if (!container) return;

  const matches = BLOG_ARTICLES.filter(a => a.title.toLowerCase().includes(query.toLowerCase()) || a.excerpt.toLowerCase().includes(query.toLowerCase()));
  
  if (matches.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No articles found for "${query}".</p>`;
    return;
  }

  container.innerHTML = matches.map(a => `
    <article class="card-article">
      <img src="${a.image}" alt="${a.title}" class="card-article-img">
      <div class="card-article-content">
        <div class="article-meta">
          <span class="article-tag tag-${a.category}">${a.tag}</span>
          <span class="article-date">${a.date}</span>
        </div>
        <h3 class="article-title">${a.title}</h3>
        <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px;">${a.excerpt}</p>
        <a href="#" onclick="openArticleModal('${a.id}'); return false;" class="article-link">READ MORE →</a>
      </div>
    </article>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  filterBlogCategory('all');
});
