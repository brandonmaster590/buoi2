console.log("var hoistingTestVar trước khi gán: " + hoistingTestVar); // undefined do hoisting
var hoistingTestVar = 10;
console.log("var hoistingTestVar sau khi gán: " + hoistingTestVar); // 10

// Ví dụ với let
try {
    console.log("let hoistingTestLet trước khi khai báo: " + hoistingTestLet); // lỗi
} catch (error) {
    console.log("Lỗi khi truy cập hoistingTestLet trước khai báo: " + error);
}
let hoistingTestLet = 20;
console.log("let hoistingTestLet sau khi khai báo: " + hoistingTestLet); // 20

// Ví dụ với const
try {
    console.log("const hoistingTestConst trước khi khai báo: " + hoistingTestConst); // lỗi
} catch (error) {
    console.log("Lỗi khi truy cập hoistingTestConst trước khai báo: " + error);
}
const hoistingTestConst = 30;
console.log("const hoistingTestConst sau khi khai báo: " + hoistingTestConst); // 30