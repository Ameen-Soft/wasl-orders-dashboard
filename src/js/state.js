import { normalizeArabic } from './utils.js';

export const state = {
  orders: [],
  searchQuery: '',
  sortField: 'created_at', // 'created_at' | 'total'
  sortDirection: 'desc',   // 'desc' | 'asc'
  status: 'loading',       // 'loading' | 'error' | 'ready'
  errorMessage: '',
};

/**
 * تبديل حقل الترتيب أو عكس اتجاهه عند الضغط على نفس الزر
 */
export function setSort(field) {
  if (state.sortField === field) {
    state.sortDirection = state.sortDirection === 'desc' ? 'asc' : 'desc';
  } else {
    state.sortField = field;
    state.sortDirection = 'desc';
  }
}

/**
 * إرجاع الطلبات بعد تطبيق البحث باسم الزبون والترتيب المختار
 */
export function getFilteredOrders() {
  const query = normalizeArabic(state.searchQuery);

  const filtered = query
    ? state.orders.filter((order) =>
        normalizeArabic(order.customer).includes(query)
      )
    : [...state.orders];

  filtered.sort((a, b) => {
    const valA =
      state.sortField === 'created_at'
        ? new Date(a.created_at).getTime()
        : a.total;
    const valB =
      state.sortField === 'created_at'
        ? new Date(b.created_at).getTime()
        : b.total;

    return state.sortDirection === 'desc' ? valB - valA : valA - valB;
  });

  return filtered;
}