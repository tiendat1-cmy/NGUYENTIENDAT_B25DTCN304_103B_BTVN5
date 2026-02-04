let sachTraMuon = [];

let soLuong = Number(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));

while (isNaN(soLuong) || soLuong <= 0) {
    soLuong = Number(prompt("Vui lòng nhập số nguyên dương!"));
}

for (let i = 0; i < soLuong; i++) {
    let tenSach = prompt("Nhập tên cuốn sách bị trả muộn thứ " + (i + 1));

    while (tenSach === null || tenSach.trim() === "") {
        tenSach = prompt("Tên sách không được để trống, nhập lại:");
    }

    sachTraMuon.push(tenSach);
}

console.log("Tổng số sách bị trả muộn: " + sachTraMuon.length);

console.log("Danh sách sách bị trả muộn:");
for (let i = 0; i < sachTraMuon.length; i++) {
    console.log( sachTraMuon[i]);
}

let dem = 0;
for (let i = 0; i < sachTraMuon.length; i++) {
    if (sachTraMuon[i].length > 20) {
        dem++;
    }
}

console.log("Số sách có tên dài hơn 20 ký tự: " + dem);