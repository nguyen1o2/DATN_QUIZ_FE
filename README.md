# Vnua Quiz (vnuaquizfe)

Hệ thống thi trắc nghiệm

## Cài đặt các gói npm trong quá trình phát triển
```bash
npm install
```

### Chạy triển khi trên bản local với các tính năng cảnh báo lỗi,...
```bash
quasar dev
```

### Build thành ứng dụng VueJS hoàn chỉnh
```bash
quasar build
```

### Tùy chỉnh cấu hình Quasar
Xem tại [Configuring quasar.conf.js](https://quasar.dev/quasar-cli/quasar-conf-js).

### Triển khai ứng dụng thực tế trên môi trường

**1. Cấu hình**<br />
Tất cả các cấu hình được lưu trữ tại thư mục: public/config/config.js<br />
**API_BE**: Cấu hình đường dẫn API BE,<br />
**API_Socket**: Cấu hình đường dẫn kết nối socket - ở đây trùng với API BE,<br />
**URL**: Cấu hình đường dẫn triển khai phiên bản FE (chưa sử dụng)<br />


**2. Build ứng dụng**<br />
Với Project Quasar, có rất nhiều chế độ build. Tuy nhiên, thông thường sẽ build ở chế độ SPA.<br />
Thực hiện lệnh: **quasar build** tại thư mục gốc của dự án để chạy chế độ build SPA.<br />
Sau khi thực hiện lệnh build, thư mục **dist/spa** được tạo và chứa bản build của dự án.<br />

**3. Cấu hình trên môi trường build**<br />
Trên môi trường sản phẩm, hoàn toàn có thể chỉnh config như trên bản phát triển.<br />
Có thể chỉnh config tại: **config/config.js**.<br />
Các thông số cấu hình giống với phần cấu hình(1)<br />