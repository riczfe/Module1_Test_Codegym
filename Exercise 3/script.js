// Hàm kiểm tra năm nhuận
function isLeapYear(y) {
    if (y % 400 === 0) {
        return true;
    }
    if (y % 100 === 0) {
        return false;
    }
    return y % 4 === 0;
}

// Hàm trả về số ngày trong tháng
function daysInMonth(m, y) {
    if (m === 2) {
        if (isLeapYear(y)) return 29;
        return 28;
    }
    if (m === 1 || m === 3 || m === 5 || m === 7 || m === 8 || m === 10 || m === 12) {
        return 31;
    }
    return 30;
}

// Nhập chuỗi MM/yyyy
var input, month, year, ok = false;
while (!ok) {
    input = prompt('Nhập tháng/năm (định dạng MM/yyyy), ví dụ 02/2020:');
    if (input === null) continue;
    input = input.trim();

    if (input.length === 7 && input.charAt(2) === '/') {
        var mmStr = input.substring(0, 2);
        var yyStr = input.substring(3);

        if (!isNaN(mmStr) && !isNaN(yyStr)) {
            month = parseInt(mmStr, 10);
            year  = parseInt(yyStr, 10);
            if (month >= 1 && month <= 12 && year > 0) {
                ok = true;
            } else {
                alert('Tháng phải 01..12 và năm > 0.');
            }
        } else {
            alert('MM và yyyy phải là số.');
        }
    } else {
        alert('Sai định dạng! Phải là MM/yyyy.');
    }
}

// Tính số ngày + thông tin năm nhuận
var days = daysInMonth(month, year);
var leapText = 'Không';
if (isLeapYear(year)) {
    leapText = 'Có';
}

// Format tháng có số 0 ở trước
var showMonth = '' + month;
if (month < 10) {
    showMonth = '0' + month;
}

document.write('<h3>Tính số ngày trong tháng</h3>');
document.write('Ngày vào: ' + showMonth + '/' + year + '<br>');
document.write('Năm nhuận: ' + leapText + '<br>');
document.write('Số ngày của tháng: ' + days);