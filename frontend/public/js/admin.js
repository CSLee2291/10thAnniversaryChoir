/**
 * Admin Panel JavaScript
 */

let currentConfig = {};
let galleryData = [];
let feedbackData = [];

// ============================================================================
// Initialization
// ============================================================================

document.addEventListener('DOMContentLoaded', async () => {
  // Check authentication
  await checkAuth();

  // Initialize UI
  setupEventListeners();
  showTab('overview');

  // Load initial data
  await loadAllData();
});

async function checkAuth() {
  try {
    const response = await apiClient.get('/auth/check');
    if (!response.authenticated) {
      window.location.href = '/login.html';
      return;
    }
    document.getElementById('admin-username').textContent = response.username || 'admin';
  } catch (error) {
    window.location.href = '/login.html';
  }
}

async function loadAllData() {
  await Promise.all([
    loadConfig(),
    loadGallery(),
    loadFeedbacks(),
    loadStats(),
    checkApiKeyStatus()
  ]);
}

// ============================================================================
// Tab Navigation
// ============================================================================

function showTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.add('hidden');
  });

  // Remove active state from all buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('bg-slate-800', 'text-amber-400');
  });

  // Show selected tab
  const selectedTab = document.getElementById(`tab-${tabName}`);
  if (selectedTab) {
    selectedTab.classList.remove('hidden');
  }

  // Highlight selected button
  const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
  if (selectedBtn) {
    selectedBtn.classList.add('bg-slate-800', 'text-amber-400');
  }

  lucide.createIcons();
}

// ============================================================================
// Config Management
// ============================================================================

async function loadConfig() {
  try {
    const config = await apiClient.get('/api/config');
    currentConfig = config;

    const form = document.getElementById('config-form');
    if (form) {
      Object.keys(config).forEach(key => {
        const input = form.querySelector(`[name="${key}"]`);
        if (input) {
          input.value = config[key] || '';
        }
      });
    }
  } catch (error) {
    showToast('載入設定失敗', 'error');
  }
}

function setupEventListeners() {
  const configForm = document.getElementById('config-form');
  if (configForm) {
    configForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const data = Object.fromEntries(formData);

      try {
        await apiClient.post('/admin/config', data);
        showToast('設定已儲存', 'success');
        await loadConfig();
      } catch (error) {
        showToast('儲存失敗', 'error');
      }
    });
  }

  const apiForm = document.getElementById('api-form');
  if (apiForm) {
    apiForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const apiKey = document.getElementById('api-key-input').value.trim();

      if (!apiKey) {
        showToast('請輸入 API Key', 'error');
        return;
      }

      try {
        await apiClient.post('/admin/api-key', { api_key: apiKey });
        showToast('API Key 已儲存並驗證', 'success');
        document.getElementById('api-key-input').value = '';
        await checkApiKeyStatus();
      } catch (error) {
        showToast(error.message || 'API Key 儲存失敗', 'error');
      }
    });
  }
}

// ============================================================================
// Gallery Management
// ============================================================================

async function loadGallery() {
  try {
    const response = await apiClient.get('/admin/gallery');
    galleryData = response.images;
    renderGalleryList();
  } catch (error) {
    showToast('載入相簿失敗', 'error');
  }
}

function renderGalleryList() {
  const container = document.getElementById('gallery-list');
  if (!container) return;

  if (galleryData.length === 0) {
    container.innerHTML = '<p class="text-slate-400 text-center py-8">尚無圖片</p>';
    return;
  }

  container.innerHTML = galleryData.map(img => `
    <div class="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center gap-4">
      <img src="${img.url}" alt="${img.alt_text}" class="w-24 h-24 object-cover rounded-lg" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'100\\' height=\\'100\\'%3E%3Crect fill=\\'%231e293b\\' width=\\'100\\' height=\\'100\\'/%3E%3C/svg%3E'">
      <div class="flex-1">
        <h4 class="text-white font-medium">${img.caption || '無標題'}</h4>
        <p class="text-slate-400 text-sm truncate">${img.url}</p>
        <p class="text-slate-500 text-xs mt-1">大小: ${img.grid_col_span}×${img.grid_row_span}</p>
      </div>
      <div class="flex gap-2">
        <button onclick="deleteGalleryItem(${img.id})" class="text-red-400 hover:text-red-300 p-2 rounded transition-colors">
          <i data-lucide="trash-2" class="h-4 w-4"></i>
        </button>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function showAddImageModal() {
  const url = prompt('圖片 URL:');
  if (!url) return;

  const caption = prompt('圖片說明:', '');
  const colSpan = parseInt(prompt('欄位寬度 (1-3):', '1'));
  const rowSpan = parseInt(prompt('列高度 (1-2):', '1'));

  addGalleryImage(url, caption, colSpan, rowSpan);
}

async function addGalleryImage(url, caption, colSpan, rowSpan) {
  try {
    await apiClient.post('/admin/gallery', {
      url,
      caption,
      alt_text: caption,
      grid_col_span: colSpan || 1,
      grid_row_span: rowSpan || 1,
      gradient_color: 'black'
    });
    showToast('圖片已新增', 'success');
    await loadGallery();
    await loadStats();
  } catch (error) {
    showToast('新增失敗', 'error');
  }
}

async function deleteGalleryItem(id) {
  if (!confirm('確定要刪除這張圖片嗎？')) return;

  try {
    await apiClient.delete(`/admin/gallery/${id}`);
    showToast('圖片已刪除', 'success');
    await loadGallery();
    await loadStats();
  } catch (error) {
    showToast('刪除失敗', 'error');
  }
}

// ============================================================================
// Feedback Management
// ============================================================================

async function loadFeedbacks() {
  try {
    const response = await apiClient.get('/admin/feedbacks');
    feedbackData = response.feedbacks;
    renderFeedbackList();
  } catch (error) {
    showToast('載入回饋失敗', 'error');
  }
}

function renderFeedbackList() {
  const container = document.getElementById('feedback-list');
  if (!container) return;

  if (feedbackData.length === 0) {
    container.innerHTML = '<p class="text-slate-400 text-center py-8">尚無回饋</p>';
    return;
  }

  container.innerHTML = feedbackData.map(fb => `
    <div class="bg-slate-900 p-4 rounded-xl border border-slate-800">
      <div class="flex justify-between items-start mb-2">
        <div>
          <h4 class="text-white font-medium">${fb.author}</h4>
          <span class="inline-block px-2 py-1 bg-amber-900/20 text-amber-400 text-xs rounded mt-1">${fb.tag}</span>
        </div>
        <button onclick="deleteFeedback(${fb.id})" class="text-red-400 hover:text-red-300 p-2 rounded transition-colors">
          <i data-lucide="trash-2" class="h-4 w-4"></i>
        </button>
      </div>
      <p class="text-slate-300 text-sm line-clamp-2">${fb.content}</p>
      <div class="flex gap-2 mt-2 text-xs text-slate-500">
        ${fb.is_highlight ? '<span>🌟 精選</span>' : ''}
        ${fb.is_long ? '<span>📏 長版</span>' : ''}
        ${fb.is_ai_generated ? '<span>🤖 AI 生成</span>' : ''}
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function showAddFeedbackModal() {
  const author = prompt('作者:');
  if (!author) return;

  const content = prompt('內容:');
  if (!content) return;

  const tag = prompt('標籤:', '觀眾回饋');

  addFeedback(author, content, tag);
}

async function addFeedback(author, content, tag) {
  try {
    await apiClient.post('/admin/feedbacks', {
      author,
      content,
      tag,
      is_highlight: 0,
      is_long: 0,
      is_ai_generated: 0
    });
    showToast('回饋已新增', 'success');
    await loadFeedbacks();
    await loadStats();
  } catch (error) {
    showToast('新增失敗', 'error');
  }
}

async function deleteFeedback(id) {
  if (!confirm('確定要刪除這則回饋嗎？')) return;

  try {
    await apiClient.delete(`/admin/feedbacks/${id}`);
    showToast('回饋已刪除', 'success');
    await loadFeedbacks();
    await loadStats();
  } catch (error) {
    showToast('刪除失敗', 'error');
  }
}

// ============================================================================
// Stats
// ============================================================================

async function loadStats() {
  try {
    const stats = await apiClient.get('/admin/stats');
    document.getElementById('stats-images').textContent = stats.total_images;
    document.getElementById('stats-feedbacks').textContent = stats.total_feedbacks;
    document.getElementById('stats-api').textContent = stats.api_key_configured ? '已設定' : '未設定';
  } catch (error) {
    console.error('載入統計失敗', error);
  }
}

// ============================================================================
// API Key Status
// ============================================================================

async function checkApiKeyStatus() {
  try {
    const status = await apiClient.get('/admin/api-key/status');
    const statusDiv = document.getElementById('api-status');

    if (status.configured) {
      statusDiv.innerHTML = `
        <i data-lucide="check-circle" class="h-4 w-4 text-green-500"></i>
        <span class="text-green-400">已設定 (${status.preview})</span>
      `;
    } else {
      statusDiv.innerHTML = `
        <i data-lucide="x-circle" class="h-4 w-4 text-red-500"></i>
        <span class="text-red-400">未設定</span>
      `;
    }
    lucide.createIcons();
  } catch (error) {
    console.error('檢查 API Key 狀態失敗', error);
  }
}

// ============================================================================
// Logout
// ============================================================================

async function handleLogout() {
  if (!confirm('確定要登出嗎？')) return;

  try {
    await apiClient.post('/auth/logout');
    window.location.href = '/login.html';
  } catch (error) {
    showToast('登出失敗', 'error');
  }
}

// ============================================================================
// Toast Notifications
// ============================================================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');

  const bgColor = type === 'success' ? 'bg-green-900/90' :
                  type === 'error' ? 'bg-red-900/90' : 'bg-slate-900/90';
  const icon = type === 'success' ? 'check-circle' :
               type === 'error' ? 'x-circle' : 'info';

  toast.className = `toast ${bgColor} border border-slate-700 px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 text-white`;
  toast.innerHTML = `
    <i data-lucide="${icon}" class="h-4 w-4"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Make functions available globally
window.showTab = showTab;
window.showAddImageModal = showAddImageModal;
window.deleteGalleryItem = deleteGalleryItem;
window.showAddFeedbackModal = showAddFeedbackModal;
window.deleteFeedback = deleteFeedback;
window.handleLogout = handleLogout;
