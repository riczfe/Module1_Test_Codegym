function isPerfectNumber(n) {
    var sum = 0;
    for (var i = 1; i <= n / 2; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }
    if (sum === n) return true;
    return false;
}

// Nhập số nguyên dương
var n;
while (true) {
    var s = prompt('Nhập một số nguyên dương để kiểm tra:');
    if (s === null) {
        continue;    // ép nhập
    }
    s = s.trim();
    n = Number(s);
    if (!isNaN(n) && n > 0 && n % 1 === 0) break;
    alert('Vui lòng nhập SỐ NGUYÊN DƯƠNG!');
}

// Gọi hàm và in kết quả
var kq = isPerfectNumber(n);

document.write('<h3>Kiểm tra số hoàn hảo</h3>');
document.write('Số đầu vào: ' + n + '<br>');

if (kq) {
    document.write('Kết quả: True');
} else {
    document.write('Kết quả: False');
}