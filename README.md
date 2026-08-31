# 🎓 ĐỒ ÁN RESTFUL API QUẢN LÝ SINH VIÊN (STUDENTREG)

Ứng dụng backend xây dựng RESTful API Quản lý Sinh viên đăng ký môn học bằng Node.js, Express và CSDL MySQL.

---

## 👨‍🎓 Thông Tin Sinh Viên
- **Họ và tên:** [Điền Họ và Tên của bạn]
- **Mã sinh viên:** [Điền Mã Sinh Viên]
- **Lớp:** [Điền Lớp]

---

## 🛠 Công Nghệ Sử Dụng
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Thư viện:** `mysql2`, `dotenv`, `cors`, `express`
- **API Testing:** Thunder Client / Postman

---

## ⚙️ Hướng Dẫn Cài Đặt & Khởi Chạy

### 1. Khởi tạo CSDL MySQL
Mở **phpMyAdmin** hoặc **MySQL Workbench** và chạy script SQL khởi tạo:

```sql
CREATE DATABASE IF NOT EXISTS STUDENTREG;
USE STUDENTREG;

CREATE TABLE IF NOT EXISTS Students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
