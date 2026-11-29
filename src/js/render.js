import { escapeHtml, formatCurrency, formatDate } from './utils.js';

/**
 * تنسيق شارة حالة الطلب باستخدام لوحة الألوان المعتمدة
 */
function renderStatusBadge(status, statusAr) {
  const styles = {
    new: {
      badge: 'bg-peach text-espresso border-transparent',
      dot: 'bg-espresso',
    },
    on_the_way: {
      badge: 'bg-cream text-espresso border-espresso/30',
      dot: 'bg-forest',
    },
    delivered: {
      badge: 'bg-forest text-cream border-transparent',
      dot: 'bg-peach',
    },
  };

  const current = styles[status] || styles.new;

  return `
    <span class="inline-flex w-[104px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold ${current.badge}">
      <span class="h-1.5 w-1.5 shrink-0 rounded-full ${current.dot}"></span>
      ${escapeHtml(statusAr)}
    </span>
  `;
}

/**
 * 1) حالة التحميل
 */
export function renderLoading(container) {
  container.innerHTML = `
    <div class="rounded-2xl border border-peach bg-card p-8 text-center">
      <div class="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-3 border-peach border-t-forest"></div>
      <p class="text-sm font-semibold text-forest">جاري تحميل الطلبات...</p>
      <p class="mt-1 text-xs text-espresso/65">يرجى الانتظار لحظة</p>
    </div>
  `;
}

/**
 * 2) حالة الخطأ مع زر إعادة المحاولة
 */
export function renderError(container, message) {
  container.innerHTML = `
    <div class="rounded-2xl border border-espresso/25 bg-card p-8 text-center">
      <p class="text-base font-bold text-espresso">حدث خطأ أثناء تحميل الطلبات</p>
      <p class="mt-1.5 text-sm text-espresso/75">${escapeHtml(message)}</p>
      <button
        type="button"
        data-action="retry"
        class="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition hover:opacity-90"
      >
        إعادة المحاولة
      </button>
    </div>
  `;
}

/**
 * 3) حالة البحث الفارغ
 */
export function renderEmptySearch(container, query) {
  container.innerHTML = `
    <div class="rounded-2xl border border-peach bg-card p-8 text-center">
      <p class="text-base font-bold text-forest">لم يتم العثور على طلبات مطابقة</p>
      <p class="mt-1.5 text-sm text-espresso/75">
        لا توجد نتائج للبحث عن «${escapeHtml(query)}». تأكد من الاسم أو جرّب البحث باسم آخر.
      </p>
      <button
        type="button"
        data-action="clear-search"
        class="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-peach bg-cream px-4 py-2 text-sm font-semibold text-espresso transition hover:bg-peach/60"
      >
        عرض جميع الطلبات
      </button>
    </div>
  `;
}

/**
 * 4) عرض قائمة الطلبات (بطاقات للجوال + جدول للكمبيوتر)
 */
export function renderOrders(container, orders) {
  const mobileCards = orders
    .map(
      (order) => `
      <article class="rounded-2xl border border-peach bg-card p-4 shadow-2xs">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="tabular-nums text-xs font-bold text-forest">${escapeHtml(order.id)}</span>
            <h2 class="mt-0.5 text-base font-bold text-espresso">${escapeHtml(order.customer)}</h2>
          </div>
          ${renderStatusBadge(order.status, order.status_ar)}
        </div>

        <div class="mt-3.5 flex items-center justify-between border-t border-peach/60 pt-3 text-sm">
          <span class="tabular-nums font-bold text-forest">${formatCurrency(order.total)}</span>
          <time class="tabular-nums text-xs text-espresso/75" datetime="${escapeHtml(order.created_at)}">
            ${formatDate(order.created_at)}
          </time>
        </div>
      </article>
    `
    )
    .join('');

  const desktopRows = orders
    .map(
      (order) => `
      <tr class="border-t border-peach/60 transition hover:bg-cream/50">
        <td class="tabular-nums px-4 py-3.5 text-sm font-bold text-forest">${escapeHtml(order.id)}</td>
        <td class="px-4 py-3.5 text-sm font-semibold text-espresso">${escapeHtml(order.customer)}</td>
        <td class="tabular-nums px-4 py-3.5 text-sm font-bold text-espresso">${formatCurrency(order.total)}</td>
        <td class="tabular-nums px-4 py-3.5 text-xs text-espresso/80">${formatDate(order.created_at)}</td>
        <td class="px-4 py-3.5">${renderStatusBadge(order.status, order.status_ar)}</td>
      </tr>
    `
    )
    .join('');

  container.innerHTML = `
    <!-- عرض الجوال (بطاقات) -->
    <div class="grid gap-3 md:hidden">
      ${mobileCards}
    </div>

    <!-- عرض الكمبيوتر (جدول) -->
    <div class="hidden overflow-hidden rounded-2xl border border-peach bg-card shadow-xs md:block">
      <table class="w-full text-right">
        <thead class="bg-forest text-xs font-semibold text-cream">
          <tr>
            <th class="px-4 py-3.5">رقم الطلب</th>
            <th class="px-4 py-3.5">اسم الزبون</th>
            <th class="px-4 py-3.5">المبلغ</th>
            <th class="px-4 py-3.5">التاريخ</th>
            <th class="px-4 py-3.5">الحالة</th>
          </tr>
        </thead>
        <tbody>
          ${desktopRows}
        </tbody>
      </table>
    </div>
  `;
}

/**
 * تحديث مظهر أزرار الترتيب وعداد الطلبات
 */
export function updateControlsUI({ sortField, sortDirection, shownCount, totalCount }) {
  const countBadge = document.getElementById('orders-count-badge');
  if (totalCount > 0) {
    countBadge.classList.remove('hidden');
    countBadge.textContent =
      shownCount === totalCount
        ? `${totalCount} طلب`
        : `${shownCount} من ${totalCount} طلب`;
  } else {
    countBadge.classList.add('hidden');
  }

  document.querySelectorAll('.sort-btn').forEach((btn) => {
    const isActive = btn.dataset.sortField === sortField;
    const indicator = btn.querySelector('.sort-indicator');

    btn.classList.toggle('bg-forest', isActive);
    btn.classList.toggle('text-cream', isActive);
    btn.classList.toggle('border-forest', isActive);

    btn.classList.toggle('bg-cream/60', !isActive);
    btn.classList.toggle('text-espresso', !isActive);
    btn.classList.toggle('border-peach', !isActive);

    if (indicator) {
      indicator.textContent = isActive ? (sortDirection === 'desc' ? '↓' : '↑') : '';
    }
  });
}