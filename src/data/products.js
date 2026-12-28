const PRODUCTS = [
  { id: 1, name: '無線藍牙耳機', price: 2999, icon: '🎧' },
  { id: 2, name: '智慧手錶', price: 8999, icon: '⌚' },
  { id: 3, name: '便攜式充電器', price: 1299, icon: '🔋' },
  { id: 4, name: '無線滑鼠', price: 899, icon: '🖱️' },
  { id: 5, name: '機械鍵盤', price: 3999, icon: '⌨️' },
  { id: 6, name: '網路攝影機', price: 2199, icon: '📷' },
  { id: 7, name: 'USB隨身碟', price: 599, icon: '💾' },
  { id: 8, name: '桌面擴音器', price: 1599, icon: '🔊' },
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Simulated API calls. Replace with real requests when a backend exists.
export async function fetchProducts() {
  await wait(800);
  return PRODUCTS;
}

export async function submitOrder() {
  await wait(1500);
}
