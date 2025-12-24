/**
 * Main Page JavaScript - Refactored for Dynamic Content
 * Original static data has been moved to backend API
 */

// ============================================================================
// Global State
// ============================================================================

let siteConfig = {};
let galleryImages = [];
let feedbacksData = [];

// ============================================================================
// Initialization
// ============================================================================

// Initialize icons after DOM loads
document.addEventListener('DOMContentLoaded', async () => {
  lucide.createIcons();

  // Load all data from API
  await loadAllData();

  // Setup event listeners
  setupSmoothScroll();
  setupScrollEffects();
  setupIntersectionObserver();

  // Hide loader after data is loaded
  hideLoader();
});

// ============================================================================
// Data Loading
// ============================================================================

async function loadAllData() {
  try {
    // Load config, gallery, and feedbacks in parallel
    const [config, gallery, feedbacks] = await Promise.all([
      apiClient.get('/api/config'),
      apiClient.get('/api/gallery'),
      apiClient.get('/api/feedbacks')
    ]);

    siteConfig = config;
    galleryImages = gallery.images;
    feedbacksData = feedbacks.feedbacks;

    // Render content
    renderSiteConfig();
    renderGallery();
    renderFeedbacks();

    // Re-initialize Lucide icons after rendering
    lucide.createIcons();
  } catch (error) {
    console.error('Error loading data:', error);
    showError('載入資料失敗，請重新整理頁面');
  }
}

function renderSiteConfig() {
  // Update page title
  document.title = siteConfig.site_title || '弦誦拾光 - 10週年音樂會紀念';

  // Update hero section
  const heroTitle = document.querySelector('#hero-concert-name');
  if (heroTitle) {
    heroTitle.textContent = siteConfig.concert_name || '東吳校友弦誦合唱團';
    heroTitle.href = siteConfig.official_site || '#';
  }

  const heroDate = document.querySelector('#hero-concert-date');
  if (heroDate) {
    heroDate.textContent = `${siteConfig.concert_date || '2025.12.21'} ${siteConfig.concert_location || '中山堂'}`;
  }

  // Update hero background image
  const heroImg = document.querySelector('#hero-bg-image');
  if (heroImg && siteConfig.hero_image_url) {
    heroImg.src = siteConfig.hero_image_url;
  }

  // Update polish section image
  const polishImg = document.querySelector('#polish-image');
  if (polishImg && siteConfig.polish_image_url) {
    polishImg.src = siteConfig.polish_image_url;
  }

  // Update footer
  const footerLink = document.querySelector('#footer-choir-link');
  if (footerLink) {
    footerLink.textContent = siteConfig.concert_name || '東吳校友弦誦合唱團';
    footerLink.href = siteConfig.official_site || '#';
  }
}

function renderGallery() {
  const container = document.getElementById('gallery-container');
  if (!container) return;

  container.innerHTML = '';

  galleryImages.forEach((image, index) => {
    const delay = (index + 1) * 50;
    const card = createGalleryCard(image, delay);
    container.appendChild(card);
  });
}

function createGalleryCard(image, delay = 0) {
  const div = document.createElement('div');

  // Build grid span classes
  const colSpan = image.grid_col_span > 1 ? `lg:col-span-${image.grid_col_span}` : '';
  const rowSpan = image.grid_row_span > 1 ? `lg:row-span-${image.grid_row_span}` : '';

  // Gradient color
  const gradientFrom = image.gradient_color === 'rose' ? 'from-rose-900/80' :
                        image.gradient_color === 'sky' ? 'from-sky-900/80' :
                        'from-black/80';

  div.className = `rounded-2xl overflow-hidden group fade-in-up relative ${colSpan} ${rowSpan}`;
  div.style.transitionDelay = `${delay}ms`;

  div.innerHTML = `
    <img src="${image.url}"
         alt="${image.alt_text || 'Concert Photo'}"
         class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
         onerror="this.parentElement.innerHTML='<div class=\\'img-placeholder w-full h-full\\'><span class=\\'text-sm\\'>${image.caption || '圖片'}</span></div>'">
    <div class="absolute inset-0 bg-gradient-to-t ${gradientFrom} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
      <span class="text-white font-serif text-lg">${image.caption || ''}</span>
    </div>
  `;

  return div;
}

function renderFeedbacks() {
  const container = document.getElementById('feedback-container');
  if (!container) return;

  container.innerHTML = '';

  feedbacksData.forEach((item, index) => {
    const card = createFeedbackCard(item, index);
    container.appendChild(card);
  });
}

function createFeedbackCard(item, index = 0, isAi = false) {
  const card = document.createElement('div');

  // Check if it's a long content or highlight to span rows/cols
  const isHighlight = item.is_highlight || isAi;
  // 所有卡片都使用金黃色細邊框，精選的背景色較深
  const borderClass = 'border-amber-500/30';
  const bgClass = isHighlight ? 'bg-slate-800' : 'bg-slate-800/50';

  // Adjust grid span for long/highlight content
  let gridClass = 'flex flex-col h-full';
  if (item.is_long) gridClass += ' md:col-span-2 xl:col-span-2';

  card.className = `p-6 rounded-xl border ${borderClass} ${bgClass} shadow-lg card-hover fade-in-up ${gridClass} ${isAi ? 'ai-loading-card' : ''}`;
  if (!isAi) card.style.transitionDelay = `${index * 100}ms`;

  const iconColor = isHighlight ? 'text-amber-500' : 'text-slate-500';
  const iconType = isAi || item.is_ai_generated ? 'sparkles' : 'message-square';
  const tagClass = isAi || item.is_ai_generated ? 'text-amber-400 border-amber-500/50' :
                   (isHighlight ? 'text-amber-400 border-slate-700' : 'text-slate-400 border-slate-700');

  card.innerHTML = `
    <div class="flex items-center justify-between mb-4">
      <span class="text-xs font-bold uppercase tracking-wider ${tagClass} border px-2 py-1 rounded">
        ${item.tag}
      </span>
      <i data-lucide="${iconType}" class="h-5 w-5 ${iconColor}"></i>
    </div>
    <div class="flex-grow">
      <p class="text-slate-300 leading-relaxed text-sm text-justify">
        ${item.content}
      </p>
    </div>
    <div class="mt-6 pt-4 border-t border-slate-700 flex items-center gap-3">
      <div class="h-8 w-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center text-xs font-bold text-white">
        ${item.author.charAt(0)}
      </div>
      <span class="text-sm font-medium text-amber-50/80">${item.author}</span>
    </div>
  `;

  return card;
}

// ============================================================================
// AI Feedback Generation
// ============================================================================

async function generateReview() {
  const input = document.getElementById('ai-input');
  const btn = document.getElementById('ai-btn');
  const errorMsg = document.getElementById('ai-error');
  const keywords = input.value.trim();

  if (!keywords) return;

  // UI Loading State
  btn.disabled = true;
  btn.innerHTML = '<div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> <span>生成中...</span>';
  errorMsg.classList.add('hidden');
  errorMsg.textContent = '';

  try {
    const response = await apiClient.post('/api/feedbacks/generate', { keywords });

    if (!response.success) {
      throw new Error(response.error || '生成失敗');
    }

    const feedback = response.feedback;

    // Create and add the new card
    const newCard = createFeedbackCard(feedback, 0, true);
    const container = document.getElementById('feedback-container');
    container.insertBefore(newCard, container.firstChild);

    // Force reflow and animate
    void newCard.offsetWidth;
    setTimeout(() => {
      newCard.classList.add('visible');
    }, 50);

    // Scroll to new card
    newCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Re-init icons
    lucide.createIcons();

    // Clear input
    input.value = '';
  } catch (error) {
    console.error('Gemini API Error:', error);
    errorMsg.classList.remove('hidden');
    errorMsg.innerHTML = `生成失敗：${error.message}<br>請聯繫管理員設定 API Key`;
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span>✨ 生成靈感</span>';
  }
}

// ============================================================================
// UI Helper Functions
// ============================================================================

function hideLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add('hidden-loader');
    setTimeout(() => {
      loader.style.display = 'none';
    }, 800);
  }, 800);
}

function showError(message) {
  // You can implement a toast notification here
  console.error(message);
  alert(message);
}

// ============================================================================
// Event Handlers
// ============================================================================

function setupSmoothScroll() {
  const anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function setupScrollEffects() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;

    if (window.scrollY > 50) {
      nav.classList.add('shadow-lg', 'bg-slate-900/95');
      nav.classList.remove('bg-slate-900/80');
    } else {
      nav.classList.remove('shadow-lg', 'bg-slate-900/95');
      nav.classList.add('bg-slate-900/80');
    }
  });
}

function setupIntersectionObserver() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  setTimeout(() => {
    document.querySelectorAll('.fade-in-up').forEach(el => {
      observer.observe(el);
    });
  }, 100);
}

// Make generateReview available globally for onclick
window.generateReview = generateReview;
