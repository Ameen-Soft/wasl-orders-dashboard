import { fetchOrders } from './api.js';
import { getFilteredOrders, setSort, state } from './state.js';
import {
  renderEmptySearch,
  renderError,
  renderLoading,
  renderOrders,
  updateControlsUI,
} from './render.js';

const ordersContainer = document.getElementById('orders-container');
const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search-btn');
const sortButtons = document.querySelectorAll('.sort-btn');

/**
 * إعادة رسم الواجهة بناءً على الحالة الحالية
 */
function renderApp() {
  if (state.status === 'loading') {
    renderLoading(ordersContainer);
    updateControlsUI({
      sortField: state.sortField,
      sortDirection: state.sortDirection,
      shownCount: 0,
      totalCount: 0,
    });
    return;
  }

  if (state.status === 'error') {
    renderError(ordersContainer, state.errorMessage);
    return;
  }

  const visibleOrders = getFilteredOrders();

  updateControlsUI({
    sortField: state.sortField,
    sortDirection: state.sortDirection,
    shownCount: visibleOrders.length,
    totalCount: state.orders.length,
  });

  if (visibleOrders.length === 0) {
    renderEmptySearch(ordersContainer, state.searchQuery);
    return;
  }

  renderOrders(ordersContainer, visibleOrders);
}

/**
 * تحميل الطلبات من المصدر
 */
async function loadOrders() {
  state.status = 'loading';
  state.errorMessage = '';
  renderApp();

  try {
    state.orders = await fetchOrders();
    state.status = 'ready';
  } catch (error) {
    state.status = 'error';
    state.errorMessage = error.message || 'تعذّر تحميل قائمة الطلبات.';
  }

  renderApp();
}

/**
 * مسح نص البحث وإعادة العرض
 */
function clearSearch() {
  state.searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.classList.add('hidden');
  searchInput.focus();
  renderApp();
}

// البحث الفوري باسم الزبون
searchInput.addEventListener('input', (event) => {
  state.searchQuery = event.target.value;
  clearSearchBtn.classList.toggle('hidden', !state.searchQuery.trim());
  if (state.status === 'ready') {
    renderApp();
  }
});

clearSearchBtn.addEventListener('click', clearSearch);

// أزرار الترتيب (التاريخ / المبلغ)
sortButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setSort(btn.dataset.sortField);
    if (state.status === 'ready') {
      renderApp();
    }
  });
});

// التعامل مع زر "إعادة المحاولة" وزر "عرض جميع الطلبات" عبر Event Delegation
ordersContainer.addEventListener('click', (event) => {
  const actionBtn = event.target.closest('[data-action]');
  if (!actionBtn) return;

  const action = actionBtn.dataset.action;

  if (action === 'retry') {
    // إزالة معامل الخطأ التجريبي من الرابط إن وُجد لتعمل المحاولة بنجاح
    const url = new URL(window.location.href);
    if (url.searchParams.has('error')) {
      url.searchParams.delete('error');
      window.history.replaceState({}, '', url);
    }
    loadOrders();
  }

  if (action === 'clear-search') {
    clearSearch();
  }
});

// بدء التطبيق
loadOrders();