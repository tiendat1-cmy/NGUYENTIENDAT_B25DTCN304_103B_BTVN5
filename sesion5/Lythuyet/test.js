console.log("Hello");

// Cách Khởi tại mảng , in ra độ dài của mảng thì dùng .length
let listNumber = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let numbers = [];

// Lấy giá trị trong mảng
// tại chỉ số thứ 3 (index = 3)
// tại phần tử thứ 3 (index = 2)
console.log(listNumber[3]);

// Cập nhật giá trị trong mảng
// Cập nhật tại phần tử thứ 5 (index = 4)

listNumber[4] = 10;
console.log(`Phần tử thứ 5 sau khi cập nhật là ${listNumber[4]}`);

// Xóa giá trị trong mảng

// Xóa phần tử tại đầu mảng : shift()

// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.shift();
// console.log(`${listNumber} : ${listNumber.length}`);

//Xóa phần tử tại cuối mảng : .pop()

// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.pop();
// console.log(`${listNumber} : ${listNumber.length}`);

// Xóa phần tử tại vị trí bất kỳ 
console.log(`${listNumber} : ${listNumber.length}`);
listNumber.splice(-2);
console.log(`${listNumber} : ${listNumber.length}`);

// Thêm giá trị vào mảng
// Thêm vào đầu mảng : unshift()
// console.log(`${listNumber} : ${listNumber.length}`);
// listNumber.unshift(2);
// console.log(`${listNumber} : ${listNumber.length}`);

// Thêm vào cuối mảng : push()

console.log(`${listNumber} : ${listNumber.length}`);
listNumber.push(2);
console.log(`${listNumber} : ${listNumber.length}`);