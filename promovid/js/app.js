/* ==========================================
   PromoVid - Core App & Mock Data
   ========================================== */

// ── State Management ──────────────────────
const AppState = {
  currentUser: null,   // { id, name, email, role: 'advertiser'|'promoter'|'admin' }
  campaigns: [],
  tasks: [],
  users: [],
  initialized: false,

  save() {
    try {
      sessionStorage.setItem('pv_state', JSON.stringify({
        currentUser: this.currentUser,
        campaigns: this.campaigns,
        tasks: this.tasks,
        users: this.users
      }));
    } catch(e) {}
  },

  load() {
    try {
      const raw = sessionStorage.getItem('pv_state');
      if (raw) {
        const data = JSON.parse(raw);
        this.currentUser = data.currentUser;
        this.campaigns   = data.campaigns || [];
        this.tasks       = data.tasks     || [];
        this.users       = data.users     || [];
        return true;
      }
    } catch(e) {}
    return false;
  }
};

// ── Mock Data ────────────────────────────
const MOCK_USERS = [
  { id: 'u1', name: 'Ahmad Hassan',   email: 'ahmad@example.com',  role: 'advertiser', balance: 0,   totalEarnings: 0,   completedTasks: 0,  joined: '2024-11-10', avatar: '👨‍💼' },
  { id: 'u2', name: 'Sara Khalid',    email: 'sara@example.com',   role: 'promoter',   balance: 185, totalEarnings: 842, completedTasks: 67, joined: '2024-12-01', avatar: '👩‍💻' },
  { id: 'u3', name: 'Omar Nasser',    email: 'omar@example.com',   role: 'advertiser', balance: 0,   totalEarnings: 0,   completedTasks: 0,  joined: '2025-01-15', avatar: '👨‍🚀' },
  { id: 'u4', name: 'Layla Mahmoud',  email: 'layla@example.com',  role: 'promoter',   balance: 310, totalEarnings: 1240, completedTasks: 98, joined: '2025-02-20', avatar: '👩‍🎨' },
  { id: 'u5', name: 'Khaled Samir',   email: 'khaled@example.com', role: 'promoter',   balance: 95,  totalEarnings: 540, completedTasks: 43, joined: '2025-03-05', avatar: '🧑‍💻' },
  { id: 'u6', name: 'Admin PromoVid', email: 'admin@promovid.io',  role: 'admin',      balance: 0,   totalEarnings: 0,   completedTasks: 0,  joined: '2024-10-01', avatar: '⚙️' },
];

const MOCK_CAMPAIGNS = [
  {
    id: 'c1',
    advertiserId: 'u1',
    advertiserName: 'Ahmad Hassan',
    name: 'قناة تك فيوجر - إطلاق قناة يوتيوب',
    type: 'views',
    url: 'https://youtube.com/watch?v=demo1',
    targetAmount: 50000,
    currentAmount: 32450,
    budget: 250,
    spent: 162.25,
    rewardPerTask: 0.5,
    duration: 30,
    daysLeft: 18,
    status: 'active',
    thumbnail: null,
    category: 'YouTube',
    createdAt: '2025-07-20',
    tasksCompleted: 325,
  },
  {
    id: 'c2',
    advertiserId: 'u3',
    advertiserName: 'Omar Nasser',
    name: 'متجر TechZone - زيارات الموقع',
    type: 'visits',
    url: 'https://techzone-store.com',
    targetAmount: 10000,
    currentAmount: 7820,
    budget: 150,
    spent: 117.30,
    rewardPerTask: 1.5,
    duration: 14,
    daysLeft: 3,
    status: 'active',
    thumbnail: null,
    category: 'E-Commerce',
    createdAt: '2025-07-28',
    tasksCompleted: 782,
  },
  {
    id: 'c3',
    advertiserId: 'u1',
    advertiserName: 'Ahmad Hassan',
    name: 'تطبيق FitLife - تحميلات',
    type: 'clicks',
    url: 'https://fitlife.app/download',
    targetAmount: 5000,
    currentAmount: 5000,
    budget: 200,
    spent: 200,
    rewardPerTask: 2.0,
    duration: 21,
    daysLeft: 0,
    status: 'completed',
    thumbnail: null,
    category: 'Mobile App',
    createdAt: '2025-07-01',
    tasksCompleted: 1000,
  },
  {
    id: 'c4',
    advertiserId: 'u3',
    advertiserName: 'Omar Nasser',
    name: 'بودكاست الريادة - مشاهدات',
    type: 'views',
    url: 'https://youtube.com/watch?v=demo4',
    targetAmount: 20000,
    currentAmount: 4200,
    budget: 100,
    spent: 21.0,
    rewardPerTask: 0.5,
    duration: 60,
    daysLeft: 47,
    status: 'paused',
    thumbnail: null,
    category: 'YouTube',
    createdAt: '2025-07-15',
    tasksCompleted: 420,
  },
  {
    id: 'c5',
    advertiserId: 'u1',
    advertiserName: 'Ahmad Hassan',
    name: 'كورس Python مجاني - زيارات',
    type: 'visits',
    url: 'https://learnpython.demo/free',
    targetAmount: 8000,
    currentAmount: 1340,
    budget: 120,
    spent: 20.1,
    rewardPerTask: 1.5,
    duration: 45,
    daysLeft: 39,
    status: 'active',
    thumbnail: null,
    category: 'Education',
    createdAt: '2025-08-01',
    tasksCompleted: 134,
  },
];

const MOCK_TASKS_HISTORY = [
  { id: 't1', userId: 'u2', campaignId: 'c1', campaignName: 'قناة تك فيوجر', type: 'views',  reward: 0.5, completedAt: '2025-08-14 14:32', status: 'paid' },
  { id: 't2', userId: 'u2', campaignId: 'c2', campaignName: 'متجر TechZone',  type: 'visits', reward: 1.5, completedAt: '2025-08-14 16:10', status: 'paid' },
  { id: 't3', userId: 'u2', campaignId: 'c5', campaignName: 'كورس Python',    type: 'visits', reward: 1.5, completedAt: '2025-08-15 09:45', status: 'paid' },
  { id: 't4', userId: 'u4', campaignId: 'c3', campaignName: 'تطبيق FitLife',  type: 'clicks', reward: 2.0, completedAt: '2025-08-13 11:20', status: 'paid' },
  { id: 't5', userId: 'u5', campaignId: 'c1', campaignName: 'قناة تك فيوجر', type: 'views',  reward: 0.5, completedAt: '2025-08-15 12:00', status: 'paid' },
];

// ── Initialize App ───────────────────────
function initApp() {
  if (!AppState.load()) {
    AppState.users    = JSON.parse(JSON.stringify(MOCK_USERS));
    AppState.campaigns = JSON.parse(JSON.stringify(MOCK_CAMPAIGNS));
    AppState.tasks    = JSON.parse(JSON.stringify(MOCK_TASKS_HISTORY));
  }
  AppState.initialized = true;
  createToastContainer();
}

// ── Auth Helpers ─────────────────────────
function login(email, role) {
  let user = AppState.users.find(u => u.email === email);
  if (!user) {
    // Create new user on register
    const names = { advertiser: 'معلن جديد', promoter: 'مروّج جديد', admin: 'مدير' };
    user = {
      id: 'u' + Date.now(),
      name: email.split('@')[0].replace(/\./g,' '),
      email,
      role,
      balance: role === 'promoter' ? 0 : 0,
      totalEarnings: 0,
      completedTasks: 0,
      joined: new Date().toISOString().slice(0,10),
      avatar: role === 'advertiser' ? '👨‍💼' : role === 'admin' ? '⚙️' : '👤'
    };
    AppState.users.push(user);
  }
  AppState.currentUser = { ...user };
  AppState.save();
}

function logout() {
  AppState.currentUser = null;
  AppState.save();
  window.location.href = getBasePath() + 'index.html';
}

function requireAuth(allowedRoles) {
  if (!AppState.currentUser) {
    window.location.href = getBasePath() + 'pages/auth.html';
    return false;
  }
  if (allowedRoles && !allowedRoles.includes(AppState.currentUser.role)) {
    const roleRedirects = {
      advertiser: 'advertiser/dashboard.html',
      promoter: 'promoter/dashboard.html',
      admin: 'admin/dashboard.html'
    };
    window.location.href = getBasePath() + 'pages/' + roleRedirects[AppState.currentUser.role];
    return false;
  }
  return true;
}

function getBasePath() {
  const path = window.location.pathname;
  // Figure out how deep we are
  if (path.includes('/pages/advertiser/') || path.includes('/pages/promoter/') || path.includes('/pages/admin/')) {
    return '../../';
  } else if (path.includes('/pages/')) {
    return '../';
  }
  return '';
}

// ── Campaign Helpers ─────────────────────
function getCampaigns(filter = {}) {
  let list = [...AppState.campaigns];
  if (filter.advertiserId) list = list.filter(c => c.advertiserId === filter.advertiserId);
  if (filter.status) list = list.filter(c => c.status === filter.status);
  if (filter.available) list = list.filter(c => c.status === 'active' && c.currentAmount < c.targetAmount);
  return list;
}

function getCampaign(id) {
  return AppState.campaigns.find(c => c.id === id);
}

function addCampaign(data) {
  const user = AppState.currentUser;
  const camp = {
    id: 'c' + Date.now(),
    advertiserId: user.id,
    advertiserName: user.name,
    name: data.name,
    description: data.description || '',
    type: data.type,
    url: data.url,
    targetAmount: Number(data.targetAmount),
    currentAmount: 0,
    budget: Number(data.budget),
    spent: 0,
    rewardPerTask: Number(data.rewardPerTask),
    duration: Number(data.duration),
    daysLeft: Number(data.duration),
    status: 'active',
    thumbnail: null,
    category: data.category || 'General',
    createdAt: new Date().toISOString().slice(0,10),
    tasksCompleted: 0,
  };
  AppState.campaigns.unshift(camp);
  AppState.save();
  return camp;
}

function completeTask(campaignId) {
  const user = AppState.currentUser;
  const camp = AppState.campaigns.find(c => c.id === campaignId);
  if (!camp) return null;

  // Update campaign
  camp.currentAmount = Math.min(camp.currentAmount + 1, camp.targetAmount);
  camp.tasksCompleted += 1;
  camp.spent = +(camp.spent + camp.rewardPerTask).toFixed(2);
  if (camp.currentAmount >= camp.targetAmount) camp.status = 'completed';

  // Update user balance
  const userInState = AppState.users.find(u => u.id === user.id);
  if (userInState) {
    userInState.balance       = +(userInState.balance + camp.rewardPerTask).toFixed(2);
    userInState.totalEarnings = +(userInState.totalEarnings + camp.rewardPerTask).toFixed(2);
    userInState.completedTasks += 1;
    AppState.currentUser = { ...userInState };
  }

  // Add task record
  const task = {
    id: 't' + Date.now(),
    userId: user.id,
    campaignId: camp.id,
    campaignName: camp.name,
    type: camp.type,
    reward: camp.rewardPerTask,
    completedAt: new Date().toLocaleString('en-GB'),
    status: 'paid'
  };
  AppState.tasks.unshift(task);
  AppState.save();
  return { task, camp, reward: camp.rewardPerTask };
}

// ── UI Helpers ───────────────────────────
function createToastContainer() {
  if (!document.getElementById('toast-container')) {
    const div = document.createElement('div');
    div.id = 'toast-container';
    div.className = 'toast-container';
    document.body.appendChild(div);
  }
}

function showToast(type, title, msg = '', duration = 4000) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>
    <button class="toast-close" onclick="this.closest('.toast').remove()">✕</button>
  `;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('hiding'); setTimeout(() => toast.remove(), 300); }, duration);
}

function openModal(html) {
  closeModal();
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';
  overlay.innerHTML = `<div class="modal">${html}</div>`;
  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.body.appendChild(overlay);
}

function closeModal() {
  const el = document.getElementById('modal-overlay');
  if (el) el.remove();
}

function formatNumber(n) {
  if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n/1000).toFixed(1) + 'K';
  return n?.toString() ?? '0';
}

function formatCurrency(n) {
  return '$' + (Number(n) || 0).toFixed(2);
}

function progressPercent(current, target) {
  return Math.min(100, Math.round((current / target) * 100));
}

function typeBadge(type) {
  const map = {
    views:  `<span class="badge badge-accent">👁 مشاهدات</span>`,
    visits: `<span class="badge badge-blue">🔗 زيارات</span>`,
    clicks: `<span class="badge badge-green">🖱 نقرات</span>`,
  };
  return map[type] || `<span class="badge badge-muted">${type}</span>`;
}

function statusBadge(status) {
  const map = {
    active:    `<span class="badge badge-green"><span class="dot-live"></span>نشطة</span>`,
    paused:    `<span class="badge badge-yellow">متوقفة</span>`,
    completed: `<span class="badge badge-blue">مكتملة</span>`,
    paid:      `<span class="badge badge-green">مدفوعة</span>`,
    pending:   `<span class="badge badge-yellow">معلقة</span>`,
  };
  return map[status] || `<span class="badge badge-muted">${status}</span>`;
}

// ── Nav Builder ──────────────────────────
function buildNav(activePage = '') {
  const user = AppState.currentUser;
  if (!user) return '';

  const role = user.role;
  const base = getBasePath();
  const navLinks = {
    advertiser: [
      { href: base + 'pages/advertiser/dashboard.html', label: 'لوحة التحكم', icon: '📊', key: 'dashboard' },
      { href: base + 'pages/advertiser/campaigns.html', label: 'حملاتي', icon: '📢', key: 'campaigns' },
      { href: base + 'pages/advertiser/create.html',    label: 'إنشاء حملة', icon: '➕', key: 'create' },
    ],
    promoter: [
      { href: base + 'pages/promoter/dashboard.html',  label: 'لوحة التحكم', icon: '💰', key: 'dashboard' },
      { href: base + 'pages/promoter/tasks.html',      label: 'مهامي', icon: '✅', key: 'tasks' },
    ],
    admin: [
      { href: base + 'pages/admin/dashboard.html', label: 'لوحة الإدارة', icon: '⚙️', key: 'dashboard' },
    ]
  };

  const links = navLinks[role] || [];
  const linksHtml = links.map(l => `
    <a href="${l.href}" class="nav-link ${activePage === l.key ? 'active' : ''}">
      <span>${l.icon}</span> ${l.label}
    </a>
  `).join('');

  return `
    <nav class="app-nav">
      <div class="nav-container">
        <a href="${base}index.html" class="nav-brand">
          <div class="nav-logo">PV</div>
          <span>PromoVid</span>
        </a>
        <div class="nav-links">${linksHtml}</div>
        <div class="nav-user">
          <span class="nav-avatar">${user.avatar}</span>
          <div class="nav-user-info">
            <div class="nav-user-name">${user.name}</div>
            <div class="nav-user-role">${roleLabel(role)}</div>
          </div>
          <button class="btn btn-ghost btn-sm" onclick="logout()">خروج</button>
        </div>
        <button class="nav-mobile-toggle" onclick="toggleMobileNav()">☰</button>
      </div>
      <div class="nav-mobile-menu" id="mobile-menu">
        ${linksHtml}
        <button class="btn btn-ghost btn-sm w-full" onclick="logout()" style="justify-content:center;margin-top:8px">خروج</button>
      </div>
    </nav>
  `;
}

function roleLabel(role) {
  return { advertiser: 'معلن', promoter: 'مروّج', admin: 'مدير' }[role] || role;
}

function toggleMobileNav() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('open');
}

// ── Global Init ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});
