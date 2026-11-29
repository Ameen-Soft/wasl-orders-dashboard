/**
 * تنسيق المبلغ المالي بصيغة مقروءة (مثال: 36,000 ر.ي)
 */
export function formatCurrency(amount) {
  return `${new Intl.NumberFormat('en-US').format(amount)} ر.ي`;
}

/**
 * تنسيق التاريخ والوقت بصيغة عربية واضحة
 */
export function formatDate(isoDate) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('ar-YE', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/**
 * توحيد الحروف العربية لتسهيل البحث (أ/إ/آ -> ا، ة -> ه، ى -> ي)
 */
export function normalizeArabic(text = '') {
  return text
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

/**
 * حماية النصوص قبل عرضها داخل HTML
 */
export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .replace(/"/g, '"')
    .replace(/'/g, '\'');
}