let mangrong = [];
let trSach = prompt("Bạn muốn trả bao nhiêu cuốn sách");

if (trSach <=0){
    trSach = prompt("Vui lòng nhập số nguyên dương");
}

for (let i = 0; i < trSach;i++){
    let tenSach = prompt( `Nhập tên sách: ${i + 1}`);

    while(tenSach === null || tenSach.trim() === ""){
        tenSach = prompt("Tên sách không được để trống vui lòng nhập lại :");
    }

    mangrong.push(tenSach);
}

console.log("Tổng số sách đã được trả: " + mangrong.length);

console.log("Danh sách sách đã trả:");
for (let i = 0; i < mangrong.length; i++) {
    console.log( mangrong[i]);
}