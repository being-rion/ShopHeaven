async function loadProductsData() {
  // ১. প্রথমে api.php থেকে ডেটা আনার চেষ্টা করবে (PHP সার্ভারের জন্য)
  try {
    const apiRes = await fetch('api.php', { cache: 'no-store' });
    if (apiRes.ok) {
      const contentType = apiRes.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await apiRes.json();
        if (Array.isArray(data)) {
          return data.sort((a, b) => Number(b.id) - Number(a.id));
        }
      }
    }
  } catch (_) {
    // api.php পাওয়া না গেলে বা ব্যর্থ হলে products.json-এ fallback হবে
  }

  // ২. api.php না পেলে products.json থেকে ডেটা লোড করবে
  const jsonRes = await fetch('./products.json', { cache: 'no-store' });
  if (!jsonRes.ok) {
    throw new Error('products.json লোড করা যায়নি');
  }
  const products = await jsonRes.json();
  return Array.isArray(products)
    ? products.sort((a, b) => Number(b.id) - Number(a.id))
    : [];
}
