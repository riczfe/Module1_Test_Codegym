var MAX = 50;
var n;

// Nhập số lượng phần tử 0 => 50
while (true) {
    var s = prompt('Nhập số phần tử của mảng (0-' + MAX + '):');
    if (s === null) continue;
    n = Number(s.trim());
    if (!isNaN(n) && n % 1 === 0 && n >= 0 && n <= MAX) break;
    alert('Vui lòng nhập SỐ NGUYÊN trong khoảng 0..' + MAX);
}

// Nhập từng phần tử
var arr = [];
for (var i = 0; i < n; i++) {
    var v;
    while (true) {
        var sv = prompt('Nhập phần tử thứ ' + (i + 1) + ':');
        if (sv === null) continue;
        v = Number(sv.trim());
        if (!isNaN(v) && v % 1 === 0) break;
        alert('Phải là SỐ NGUYÊN!');
    }
    arr.push(v);
}

// In mảng đã nhập
document.write('<h3>Mảng đã nhập</h3>');
if (arr.length === 0) {
    document.write('— (trống) —');
} else {
    var txt = '';
    for (var j = 0; j < arr.length; j++) {
        if (j > 0) txt += ', ';
        txt += arr[j];
    }
    document.write(txt);
}

// Một vòng lặp: liệt kê số chia hết cho 3 + tính tổng & đếm
var listDiv3 = '';
var sum = 0;
var count = 0;
for (var k = 0; k < arr.length; k++) {
    if (arr[k] % 3 === 0) {
        if (count > 0) listDiv3 += ', ';
        listDiv3 += arr[k];
        sum += arr[k];
        count++;
    }
}

// In các số chia hết cho 3
document.write('<h3>Các số chia hết cho 3</h3>');
if (count === 0) {
    document.write('Không có');
} else {
    document.write(listDiv3);
}

// In kết quả TBC
document.write('<h3>Kết quả</h3>');
if (count === 0) {
    document.write('Không có số chia hết cho 3 nên không tính được TBC');
} else {
    var avg = sum / count;
    document.write('Tổng: ' + sum + '<br>');
    document.write('Số lượng: ' + count + '<br>');
    document.write('Trung bình cộng: ' + avg);
}