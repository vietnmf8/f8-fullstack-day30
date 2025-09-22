/* 
    CRUD: viết tắt 4 thao tác cơ bản với dữ liệu
        + C: Create (Tạo)
        + R: Read (Đọc)
        + U: Update (Sửa)
        + D: Delete (Xoá)

    REST API:
    - HTTP Methods:
        + GET: Lấy dữ liệu (đọc)
        + POST: Tạo mới dữ liệu
        + PUT: Cập nhật toàn bộ dữ liệu
        + PATCH: Cập nhật một phần dữ liệu
        + DELETE: Xoá dữ liệu

    - Cấu trúc đường dẫn
        + Sử dụng danh từ số nhiều cho Endpoints
        + Phân cấp rõ ràng với dấu / (users/123)
        + Không sử dụng động từ trong URL (vì method đã đủ nói lên)

    - HTTP Code:
        + 200: Thành công
        + 201: Tạo mới thành công
        + 204: Thành công nhưng không cần trả về dữ liệu
*/