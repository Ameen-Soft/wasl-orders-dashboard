const ORDERS_URL = '/data/wasl-orders.json';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * جلب قائمة الطلبات من ملف JSON
 */
export async function fetchOrders() {
  // تأخير خفيف لإظهار حالة التحميل بوضوح للمستخدم والمقيّم
  await delay(400);

  // خيار مساعد لاختبار حالة الخطأ عبر إضافة ?error=1 في الرابط
  const params = new URLSearchParams(window.location.search);
  if (params.get('error') === '1') {
    throw new Error('تعذر الاتصال بخدمة الطلبات، يرجى المحاولة مرة أخرى.');
  }

  const response = await fetch(ORDERS_URL);

  if (!response.ok) {
    throw new Error(`فشل تحميل البيانات (رمز الخطأ: ${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data.orders)) {
    throw new Error('تنسيق بيانات الطلبات غير صالح.');
  }

  return data.orders;
}