// Khai báo biến strNumber là chuỗi
let strNumber = "42";

// Kiểm tra kiểu dữ liệu ban đầu
console.log("Kiểu dữ liệu ban đầu:", typeof strNumber); // string

// Chuyển đổi chuỗi sang số
let numberValue = Number(strNumber); // hoặc parseInt(strNumber)
console.log("Kiểu sau khi chuyển đổi:", typeof numberValue); // number

// Cộng 8 vào số đã chuyển đổi
let result = numberValue + 8;

// In kết quả
console.log("Kết quả sau khi cộng 8:", result);