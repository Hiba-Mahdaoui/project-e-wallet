/* ============================================
   eWallet — Dashboard Application Logic
   ============================================ */

'use strict';

// ---- STATE ----
const state = {
  user: { name: 'Ahmed Benali', email: 'ahmed@email.com', avatar: 'AB' },
  balance: 24580.50,
  revenue: 8420.00,
  expenses: 3240.75,
  activeSection: 'overview',

  cards: [
    {
      id: 'c1', number: '4562 1122 4595 7891', holder: 'AHMED BENALI',
      expiry: '08/28', cvv: '***', type: 'Visa', color: 'gradient1',
      balance: 12500, favorite: true, network: '●●'
    },
    {
      id: 'c2', number: '5100 0000 0000 0000', holder: 'AHMED BENALI',
      expiry: '12/26', cvv: '***', type: 'Mastercard', color: 'gradient2',
      balance: 8200, favorite: false, network: '⬤⬤'
    },
    {
      id: 'c3', number: '3714 496353 98431', holder: 'AHMED BENALI',
      expiry: '03/27', cvv: '***', type: 'American Express', color: 'gradient3',
      balance: 3880.50, favorite: false, network: '✦'
    }
  ],

  transactions: [
    { id: 't1', name: 'Salaire Entreprise', type: 'credit', amount: 8420, date: '2025-06-01', icon: '💼', category: 'Revenu' },
    { id: 't2', name: 'Netflix Abonnement', type: 'debit', amount: 119, date: '2025-06-02', icon: '🎬', category: 'Loisirs' },
    { id: 't3', name: 'Marjane Hypermarché', type: 'debit', amount: 342.50, date: '2025-06-03', icon: '🛒', category: 'Courses' },
    { id: 't4', name: 'Transfert Youssef M.', type: 'credit', amount: 1500, date: '2025-06-04', icon: '↗️', category: 'Transfert' },
    { id: 't5', name: 'Carburant Shell', type: 'debit', amount: 450, date: '2025-06-05', icon: '⛽', category: 'Transport' },
    { id: 't6', name: 'Restaurant La Mamounia', type: 'debit', amount: 280, date: '2025-06-06', icon: '🍽️', category: 'Restaurant' },
    { id: 't7', name: 'Remboursement Sara K.', type: 'credit', amount: 750, date: '2025-06-07', icon: '↩️', category: 'Remboursement' },
    { id: 't8', name: 'Electricité Amendis', type: 'debit', amount: 380, date: '2025-06-08', icon: '⚡', category: 'Factures' },
    { id: 't9', name: 'Amazon Achat', type: 'debit', amount: 189, date: '2025-06-09', icon: '📦', category: 'Shopping' },
    { id: 't10', name: 'Freelance Paiement', type: 'credit', amount: 2200, date: '2025-06-10', icon: '💻', category: 'Revenu' },
  ],

  beneficiaries: [
    { id: 'b1', name: 'Youssef Mansouri', phone: '+212 6xx-001', avatar: 'YM', saved: true },
    { id: 'b2', name: 'Sara Kabbaj', phone: '+212 6xx-002', avatar: 'SK', saved: true },
    { id: 'b3', name: 'Mohammed Alami', phone: '+212 6xx-003', avatar: 'MA', saved: true },
    { id: 'b4', name: 'Fatima Zahra', phone: '+212 6xx-004', avatar: 'FZ', saved: true },
    { id: 'b5', name: 'Karim Tazi', phone: '+212 6xx-005', avatar: 'KT', saved: true },
  ]
};

// ---- HELPERS ----
function fmt(n) {
  return new Intl.NumberFormat('fr-MA', { minimumFractionDigits: 2 }).format(n) + ' DH';
}
function fmtShort(n) {
  if(n >= 1000) return (n/1000).toFixed(1) + 'k DH';
  return n.toFixed(2) + ' DH';
}
function fmtDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' });
}
function maskCard(num) {
  return num.replace(/(\d{4})\s(\d{4})\s(\d{4})\s(\d{4})/, '$1 •••• •••• $4')
            .replace(/(\d{4})\s(\d{6})\s(\d{5})/, '$1 •••••• $3');
}

// ---- NAVIGATION ----
function navigateTo(section) {
  state.activeSection = section;
  document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
  const activeLink = document.querySelector(`[data-section="${section}"]`);
  if(activeLink) activeLink.classList.add('active');
  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
  const activePage = document.getElementById(`section-${section}`);
  if(activePage) activePage.classList.add('active');
  // Update page title
  const titles = {
    overview: 'Vue d\'ensemble', transactions: 'Transactions',
    cards: 'Mes cartes', transfer: 'Transfert', help: 'Aide & Support'
  };
  const pageTitle = document.getElementById('page-title');
  if(pageTitle) pageTitle.textContent = titles[section] || section;
}

// ---- RENDER OVERVIEW ----
function renderOverview() {
  const el = id => document.getElementById(id);
  if(el('stat-balance')) el('stat-balance').textContent = fmt(state.balance);
  if(el('stat-revenue')) el('stat-revenue').textContent = fmt(state.revenue);
  if(el('stat-expenses')) el('stat-expenses').textContent = fmt(state.expenses);
  if(el('stat-cards')) el('stat-cards').textContent = state.cards.length;
  renderMiniTransactions();
  renderMiniCards();
}

function renderMiniTransactions() {
  const container = document.getElementById('mini-transactions');
  if(!container) return;
  const recent = state.transactions.slice(0, 5);
  container.innerHTML = recent.map(t => `
    <div class="tx-item">
      <div class="tx-icon">${t.icon}</div>
      <div class="tx-info">
        <div class="tx-name">${t.name}</div>
        <div class="tx-meta">${fmtDate(t.date)} · ${t.category}</div>
      </div>
      <div class="tx-amount ${t.type === 'credit' ? 'text-success' : 'text-danger'}">
        ${t.type === 'credit' ? '+' : '-'}${fmt(t.amount)}
      </div>
    </div>
  `).join('');
}

function renderMiniCards() {
  const container = document.getElementById('mini-cards');
  if(!container) return;
  container.innerHTML = state.cards.map((c, i) => `
    <div class="mini-card card-bg-${c.color}" style="animation-delay:${i*0.1}s">
      <div class="mini-card-top">
        <div>
          <div style="font-size:0.72rem;opacity:0.7;text-transform:uppercase;letter-spacing:0.08em">Solde</div>
          <div style="font-size:1.1rem;font-weight:700;margin-top:2px">${fmt(c.balance)}</div>
        </div>
        <div class="mini-card-type">${c.type}</div>
      </div>
      <div style="font-family:var(--font-mono);font-size:0.82rem;letter-spacing:0.15em;opacity:0.8;margin:12px 0">
        ${maskCard(c.number)}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div style="font-size:0.78rem;opacity:0.7">${c.holder}</div>
        <div style="display:flex;gap:6px;align-items:center">
          ${c.favorite ? '<span style="font-size:0.7rem;background:rgba(255,179,64,0.2);color:#ffb340;padding:2px 8px;border-radius:99px">⭐ Favorite</span>' : ''}
          <span style="font-size:0.85rem;opacity:0.6">${c.network}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER TRANSACTIONS ----
function renderTransactions(filter = '') {
  const container = document.getElementById('all-transactions');
  if(!container) return;
  let list = state.transactions;
  if(filter) list = list.filter(t =>
    t.name.toLowerCase().includes(filter.toLowerCase()) ||
    t.category.toLowerCase().includes(filter.toLowerCase())
  );
  container.innerHTML = list.map(t => `
    <div class="tx-item tx-item-full">
      <div class="tx-icon">${t.icon}</div>
      <div class="tx-info">
        <div class="tx-name">${t.name}</div>
        <div class="tx-meta">${fmtDate(t.date)}</div>
      </div>
      <div class="tx-category">
        <span class="badge ${t.type==='credit'?'badge-success':'badge-danger'}">${t.category}</span>
      </div>
      <div class="tx-amount ${t.type==='credit'?'text-success':'text-danger'}" style="font-weight:700;font-family:var(--font-mono)">
        ${t.type==='credit'?'+':'-'}${fmt(t.amount)}
      </div>
    </div>
  `).join('') || `<div style="text-align:center;padding:40px;color:var(--text-muted)">Aucune transaction trouvée</div>`;
}

// ---- RENDER CARDS ----
function renderCards() {
  const container = document.getElementById('all-cards');
  if(!container) return;
  container.innerHTML = state.cards.map((c, i) => `
    <div class="full-card card-bg-${c.color}" style="animation-delay:${i*0.1}s">
      <div class="full-card-inner">
        <div class="full-card-top">
          <div>
            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.1em;opacity:0.7">Solde disponible</div>
            <div style="font-size:1.5rem;font-weight:800;margin-top:4px">${fmt(c.balance)}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            <div style="font-size:0.85rem;font-weight:600;opacity:0.8">${c.type}</div>
            ${c.favorite ? '<span style="font-size:0.72rem;background:rgba(255,179,64,0.25);color:#ffb340;padding:3px 10px;border-radius:99px;font-weight:600">⭐ Favorite</span>' : ''}
          </div>
        </div>
        <div style="width:44px;height:32px;background:linear-gradient(135deg,#d4a843,#f5c842);border-radius:6px;margin:16px 0 8px"></div>
        <div style="font-family:var(--font-mono);font-size:1rem;letter-spacing:0.2em;opacity:0.85;margin-bottom:16px">
          ${maskCard(c.number)}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end">
          <div>
            <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.08em;opacity:0.6;margin-bottom:3px">Titulaire</div>
            <div style="font-size:0.9rem;font-weight:600">${c.holder}</div>
          </div>
          <div>
            <div style="font-size:0.68rem;text-transform:uppercase;letter-spacing:0.08em;opacity:0.6;margin-bottom:3px">Expire</div>
            <div style="font-size:0.9rem;font-weight:600">${c.expiry}</div>
          </div>
          <div style="font-size:2rem;opacity:0.5">${c.network}</div>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-sm ${c.favorite?'btn-outline':'btn-secondary'}" onclick="toggleFavorite('${c.id}')">
          ${c.favorite ? '⭐ Retirer favoris' : '☆ Favoriser'}
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteCard('${c.id}')">
          🗑️ Supprimer
        </button>
      </div>
    </div>
  `).join('');
}

function toggleFavorite(cardId) {
  const card = state.cards.find(c => c.id === cardId);
  if(!card) return;
  state.cards.forEach(c => c.favorite = false);
  card.favorite = true;
  renderCards();
  renderMiniCards();
  showToast(`⭐ "${card.type}" définie comme carte favorite`);
}

function deleteCard(cardId) {
  if(state.cards.length <= 1) { showToast('❌ Vous devez garder au moins une carte', 'danger'); return; }
  const card = state.cards.find(c => c.id === cardId);
  if(!card) return;
  if(!confirm(`Supprimer la carte ${card.type} se terminant par ${card.number.slice(-4)} ?`)) return;
  state.cards = state.cards.filter(c => c.id !== cardId);
  if(!state.cards.some(c => c.favorite) && state.cards.length > 0) state.cards[0].favorite = true;
  renderCards();
  renderMiniCards();
  renderOverview();
  showToast(`🗑️ Carte supprimée avec succès`, 'danger');
}

// ---- ADD CARD MODAL ----
function openAddCard() {
  openModal('modal-add-card');
}
function submitAddCard() {
  const num = document.getElementById('new-card-number').value.trim();
  const holder = document.getElementById('new-card-holder').value.trim();
  const expiry = document.getElementById('new-card-expiry').value.trim();
  if(!num || !holder || !expiry) { showToast('❌ Veuillez remplir tous les champs', 'danger'); return; }
  const colors = ['gradient1','gradient2','gradient3'];
  state.cards.push({
    id: 'c' + Date.now(), number: num, holder: holder.toUpperCase(),
    expiry, cvv: '***', type: detectCardType(num), network: '●●',
    color: colors[state.cards.length % colors.length],
    balance: 0, favorite: false
  });
  closeModal('modal-add-card');
  renderCards();
  renderMiniCards();
  renderOverview();
  showToast('✅ Carte ajoutée avec succès !');
  // Reset form
  ['new-card-number','new-card-holder','new-card-expiry','new-card-cvv'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.value = '';
  });
}
function detectCardType(num) {
  const n = num.replace(/\s/g,'');
  if(/^4/.test(n)) return 'Visa';
  if(/^5[1-5]/.test(n)) return 'Mastercard';
  if(/^3[47]/.test(n)) return 'American Express';
  return 'Carte bancaire';
}

// ---- RENDER TRANSFER ----
function renderTransfer() {
  renderBeneficiaries();
  renderCardSelect();
}

function renderBeneficiaries() {
  const container = document.getElementById('beneficiaries-list');
  if(!container) return;
  container.innerHTML = state.beneficiaries.map(b => `
    <div class="beneficiary-item" onclick="selectBeneficiary('${b.id}',this)">
      <div class="bene-avatar">${b.avatar}</div>
      <div>
        <div style="font-weight:600;font-size:0.9rem">${b.name}</div>
        <div style="font-size:0.78rem;color:var(--text-muted)">${b.phone}</div>
      </div>
    </div>
  `).join('');
}

let selectedBene = null;
function selectBeneficiary(id, el) {
  document.querySelectorAll('.beneficiary-item').forEach(i => i.classList.remove('selected'));
  el.classList.add('selected');
  selectedBene = id;
  const b = state.beneficiaries.find(b => b.id === id);
  if(b) {
    const nameInput = document.getElementById('transfer-name');
    if(nameInput) nameInput.value = b.name;
    // Show selected
    const sel = document.getElementById('selected-bene');
    if(sel) {
      sel.innerHTML = `<span style="color:var(--accent);font-size:0.85rem">✅ ${b.name} sélectionné</span>`;
    }
  }
}

function renderCardSelect() {
  const container = document.getElementById('transfer-card-select');
  if(!container) return;
  container.innerHTML = state.cards.map(c => `
    <option value="${c.id}">${c.type} — ${maskCard(c.number)} (${fmt(c.balance)})</option>
  `).join('');
}

function submitTransfer() {
  const name = document.getElementById('transfer-name')?.value?.trim();
  const amount = parseFloat(document.getElementById('transfer-amount')?.value || 0);
  const cardId = document.getElementById('transfer-card-select')?.value;
  const instant = document.getElementById('transfer-instant')?.checked;

  if(!name) { showToast('❌ Veuillez entrer un bénéficiaire', 'danger'); return; }
  if(!amount || amount <= 0) { showToast('❌ Montant invalide', 'danger'); return; }

  const card = state.cards.find(c => c.id === cardId);
  if(!card) { showToast('❌ Aucune carte sélectionnée', 'danger'); return; }

  const fees = instant ? 13.4 : 0;
  const total = amount + fees;

  if(card.balance < total) { showToast('❌ Solde insuffisant sur cette carte', 'danger'); return; }

  // Confirm
  const confirmMsg = `Confirmer le transfert de ${fmt(amount)} vers ${name} ${instant ? `(+ frais instantané: 13,40 DH)` : ''} ?`;
  if(!confirm(confirmMsg)) return;

  // Process
  card.balance -= total;
  state.expenses += amount;
  state.balance -= total;

  // Add to transactions
  state.transactions.unshift({
    id: 't' + Date.now(),
    name: `Transfert → ${name}`,
    type: 'debit',
    amount: total,
    date: new Date().toISOString().split('T')[0],
    icon: instant ? '⚡' : '↗️',
    category: 'Transfert'
  });

  // Save beneficiary if new
  const saveBene = document.getElementById('save-beneficiary')?.checked;
  if(saveBene && !state.beneficiaries.find(b => b.name.toLowerCase() === name.toLowerCase())) {
    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
    state.beneficiaries.push({ id: 'b'+Date.now(), name, phone: '-', avatar: initials, saved: true });
  }

  // Reset
  document.getElementById('transfer-name').value = '';
  document.getElementById('transfer-amount').value = '';
  if(document.getElementById('transfer-instant')) document.getElementById('transfer-instant').checked = false;
  document.querySelectorAll('.beneficiary-item').forEach(i => i.classList.remove('selected'));
  selectedBene = null;

  renderOverview();
  renderTransactions();
  renderBeneficiaries();
  renderCardSelect();

  showToast(`${instant?'⚡':'✅'} Transfert ${instant?'instantané ':' '}envoyé à ${name} !`);
  navigateTo('transactions');
}

// ---- MODAL UTILS ----
function openModal(id) {
  const m = document.getElementById(id);
  if(m) m.classList.add('active');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if(m) m.classList.remove('active');
}

// ---- TOAST ----
function showToast(msg, type='success') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span>${type==='success'?'✅':'❌'}</span><span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; setTimeout(() => t.remove(), 300); }, 3200);
}

// ---- SIDEBAR TOGGLE (mobile) ----
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ---- SEARCH ----
function handleSearch(val) {
  navigateTo('transactions');
  renderTransactions(val);
}

// ---- CARD NUMBER FORMAT ----
function formatCardInput(input) {
  let v = input.value.replace(/\D/g, '');
  if(v.length > 16) v = v.slice(0, 16);
  input.value = v.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

// ---- INIT ----
function init() {
  renderOverview();
  renderTransactions();
  renderCards();
  renderTransfer();
  navigateTo('overview');
}

// Run when DOM is ready
if(document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
