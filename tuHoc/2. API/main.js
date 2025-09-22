/* 
    API: Application Programming Interface: là tập hợp các quy tắc và giao thức cho phép các ứng dụng khác nhau "nói chuyện" với nhau:
    - Endpoints: Những "địa chỉ" cụ thể để gửi yêu cầu (/api/courses, /payment/create...)
    - Methods: Cách thức gửi yêu cầu:
        + GET: Lấy dữ liệu
        + POST: Tạo mới
        + PUT/PATCH: Cập nhật
        + DELETE: Xoá
    - Parameters: Dữ liệu cần gửi kèm (query params, request body)
    - Response format: Định dạng dữ liệu trả về (JSON, XML)
    - Authentication: API key, JWT token để xác thực
    API phổ biến: 
        + REST API: Sử dụng HTTP, dễ sử dụng nhất
        + GraphQL: Linh hoạt, lấy đúng dữ liệu cần thiết
        + WebSocket: Giao tiếp thời gian thực (chat, livestream)
        + Library API: Các function/method trong code (Thư viện)
*/