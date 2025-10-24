// Khai báo các biến cùng dòng
let productName = "Áo thun";
let unitPrice = 200.000; // giá đơn vị
let quantity = 3;
const DISCOUNT_RATE = 0.1; // tỉ lệ giảm giá

// Tính tổng giá sau giảm giá
let totalPrice = unitPrice * quantity * (1 - DISCOUNT_RATE);

// In ra kết quả
console.log(`Sản phẩm: ${productName}, Số lượng: ${quantity}, Tổng giá: ${totalPrice}`);