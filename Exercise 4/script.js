// Constructor
function CongNhan(hoTen, ngaySinh, diaChi, luong, chucVu) {
    this.hoTen = hoTen;
    this.ngaySinh = ngaySinh;
    this.diaChi = diaChi;
    this.luong = luong;
    this.chucVu = chucVu;
}

// Template Values
var ds = [
    new CongNhan("Trương Tấn C", "11-11-1999", "Huế",       2000, "ABC"),
    new CongNhan("Trương Tấn A", "11-11-1997", "Quảng Nam", 2000, "ABC"),
    new CongNhan("Trương Tấn B", "11-11-1998", "Đà Nẵng",   2000, "ABC")
];

// Sorting
ds.sort(function(a, b) {
    if (a.hoTen < b.hoTen) {
        return -1;
    }
    if (a.hoTen > b.hoTen) {
        return 1;
    }
    return 0;
});

// In tiêu đề
document.write("<h3>Quản lí công nhân</h3>");

// In bảng danh sách bằng document.write
document.write("<table border='1' cellspacing='0' cellpadding='5'>");
document.write("<tr>");
document.write("<th>STT</th>");
document.write("<th>Họ và tên</th>");
document.write("<th>Ngày sinh</th>");
document.write("<th>Địa chỉ</th>");
document.write("<th>Lương</th>");
document.write("<th>Chức vụ</th>");
document.write("</tr>");

for (var i = 0; i < ds.length; i++) {
    var cn = ds[i];
    document.write("<tr>");
    document.write("<td>" + (i + 1) + "</td>");
    document.write("<td>" + cn.hoTen + "</td>");
    document.write("<td>" + cn.ngaySinh + "</td>");
    document.write("<td>" + cn.diaChi + "</td>");
    document.write("<td>" + cn.luong + "</td>");
    document.write("<td>" + cn.chucVu + "</td>");
    document.write("</tr>");
}

document.write("</table>");