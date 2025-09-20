/**
 * CRUD: 4 thao tác dữ liệu cơ bản
 *  - C: Create (Tạo)
 *  - R: Read (Đọc/lấy)
 *  - U: Update (Cập nhật)
 *  - D: Delete (Xoá)
 */

/**
 * API - Application Programming Interface: Là quy tắc/phương thức để các ứng dụng lập trình có thể nhìn thấy/giao tiếp với nhau.
 *  - Application Programming: Là ứng dụng lập trình
 *  - Interface: Phương thức (method) để ứng dụng khác nhìn thấy/giao tiếp
 *
 */

/**
 * Các ngữ cảnh sử dụng API:
 * * 1. Frontend giao tiếp với Backend
 *
 * Frontend (Trình duyệt) -> https://jsonplaceholder.typicode.com/ (đường dẫn) -> Database (Backend)
 * => Backend mở ra một ĐƯỜNG DẪN để frontend nhìn thấy dữ liệu của database
 * => ĐƯỜNG DẪN đó là gọi interface => chính là API
 * ? Chúng ta thấy quy tắc/phương thức gì ở API sau?
 *  - Sử dụng giao thức http
 *  - Gọi lên với phương thức GET, POST, PUT, PATCH...
 *  - Trả về JSON (XML, TEXT...)
 *
 *
 * * 2. Giữa các ứng dụng Backend.
 * VD: Đặt một món hàng ở Shopee nhưng phải liên kết với một đơn vị vận chuyển như GHTK để ship hàng.
 * VD: Về mặt kinh doanh. Ví dụ tôi mở shop giày, tôi chỉ muốn tập trung bán giày thôi, tôi không muốn kiêm luôn của phần giao hàng. Vì thế tôi dùng sẵn đơn vị giao hàng (GHN, GHTK)
 * Khi đó GHTK sẽ mở ra một API.
 * => Đơn hàng đổ về Shopee => Shopee sẽ gọi GHTK
 * => GHTK sẽ gọi người đến lấy hàng
 *
 * Shopee Backend -> [POST] https://ghtk.com.vn/api/shipment.. (thông_tin_hàng_hoá)-> GHTK Backend
 *
 * * 3. Giữa các khối code (API reference - Các phương thức)
 * Your code     -> React.memo(), modal.open().. ->  Library (React,...)
 * React mở ra phương thức để code của chúng ta có thể tương tác được bằng cách:
 * VD: Tạo ra object React trong đó có phương thức memo => React.memo.. => đó chính là API
 *
 * VD: Library
 * const myModal = new Modal(...) -> Application Programming
 * Phương thức (Method - Interface):
 * - open()  : mở
 * - close() : đóng
 * - toggle(): bật tắt
 *
 * Code của chúng ta
 * button.addEventListener('click', () => {
 *      myModal.open() --> interface
 * })
 *
 * * API reference: Thư viện này trả cho chúng ta một object và trong API reference là tài liệu cho ta hiểu về các method của object đó. Khi gọi method này thì sẽ làm gì!!
 */

/**
 * REST API: Kiến trúc thiết kế quy chuẩn API
 * ? Vấn đề khi chưa có REST API?
 * Backend GHTK:
 *  *  - Option 1
 *  [GET] /create-order
 *  { order info }
 *
 *  *  - Option 2
 *  [POST] /tao-order
 *  XML: order info
 *
 *  *  - Option 3
 *  [POST] /orders
 *  { order info }
 *
 * => Nếu không có tiêu chuẩn chung về quy tắc thiết kế => vấn đề: Mỗi người thiết kế một kiểu
 *
 * Frontend GHTK:
 *  - Developer 1: Làm việc thế nào để biết cách sử dụng backend? Đọc tài liệu của một trong các option trên để biết cách sử dụng => thực tế "truyền miệng" => khó làm việc nhóm, khó bảo trì (không có quy ước gì cả)
 *
 * Vậy REST API: Kiến trúc thiết kế API, định nghĩa API là ông làm theo REST là ông phải làm như thế này !
 * - Backend sẽ thiết kế API theo đúng quy ước đấy
 * = Frontend sẽ hiểu REST là tự hiểu được cách làm việc
 *
 * * Kiến trúc REST
 * - Xác định hành động (CRUD) dựa trên phương thức HTTP (HTTP methods)
 * + GET   : Lấy dữ liệu
 * + POST  : Tạo mới
 * + PUT   : Cập nhật toàn bộ của 1 tài nguyên cụ thể
 * + PATCH : Cập nhật 1 phần của 1 tài nguyên cụ thể
 * + DELETE: Xoá tài nguyên
 * - Tên tài nguyên: sử dụng danh từ số nhiều (https://jsonplaceholder.typicode.com/posts) => posts ở đây là danh sách các bài đăng
 * - Pathname (đường dẫn trên URL) cấu trúc phân cấp rõ ràng
 * VD:
 * - Lấy danh sách bình luận:
 *  => [GET] /comments
 * 
 * - Lấy chi tiết 1 bình luận:
 *  => [GET] /comments/:id (https://jsonplaceholder.typicode.com/comments/1)
 * 
 * - Tạo mới 1 bình luận
 *  => [POST] /comments/
 * 
 * - Sửa 1 bình luận (Câp nhật toàn bộ các trường dữ liệu của bình luận)
 *  => [PUT/PATCH] /comments/:id
 * 
 * - Xoá bình luận
 *  => [DELETE] /comments/:id
 *
 * - Lấy bình luận trên 1 bài đăng cụ thể
 *  => [GET] /posts/:id/comments
 * 
 * * Có thể chia phiên bản API (API version)
 * - [POST] /api/v1.1/comments: Tạo mới 1 bình luận phiên bản 1.1
 * - [POST] /api/v1.2/comments: Tạo mới 1 bình luận phiên bản 1.2
 * 
 * Shopee Web
 * Shopee App
 * Desktop App
 * 
 * => Đều tương tác với 1 con Shopee API
 * 
 * Bình thường: Nếu login cả 3 nơi và vào phần đặt hàng -> thì cả 3 nơi đều phải hiển thị đơn hàng giống nhau vì  cùng một tài khoản => tức là phải chung một con Shopee API -> Shopee Database.
 * => Vì thế chúng ta thấy rằng mặc dù logic trên nhiều nền tảng khác nhau nhưng cùng tài khoản đấy và dữ liệu đấy
 *  ? Tại sao cần chia phiên bản.
 *  - Nếu chỉ sử dụng 1 trong 3 nền tảng và không có nhu cầu phát triển thêm các nền tảng còn lại => không cần chia phiên bản
 *  - Nhưng một khi phát triển thêm App Mobile/Desktop thì cần phải chia phiên bản
 * VD: Nếu trên Web. Nếu mình sửa gì đó trên web, người dùng truy cập trang web này => thì vẫn luôn là phiên bản mới nhất => Đấy là lí do không cần chia phiên bản vì lúc nào cũng là mới nhất => sửa thẳng trên API
 * 
 * - Nhưng khi cài đặt trên Mobile, nếu sau này mình code sửa lỗi vào mình cập nhật phiên bản mới -> chưa chắc người dùng đã có phiên bản mới nhất vì chưa "Cập nhật ứng dụng"
 * VD: Người dùng trên App Mobile/Desktop đang dùng phiên bản 1.1
 * mà mình dùng chung api:  [POST] /api/comments và sửa thẳng, thêm tính năng vào API này => rất có thể phiên bản 1.1 sẽ bị lỗi vì chưa cập nhật, (ý là ngươi dùng phiên bản 1.1 vẫn sẽ gọi lên api đã được sửa lên phiên bản 1.2 nên sẽ bị lỗi)
 * 
 * * Vậy chia phiên bản có tác dụng:
 * - Thằng phiên bản 1.1 thì sử dụng API 1.1
 * - Nếu update lên 1.2 thì sử dụng API 1.2 sẽ hoạt động theo cách mới
 * => Nhưng đảm bảo người dùng App 1.1 gọi lên API 1.1 sẽ không bị thay đổi, vẫn như cũ
 * 
 * - Nếu sau này update ver 10.5 => api ver 10.5 mà người dùng vẫn ở phiên bản 1.1 thì chúng ta vẫn phải đảm bảo là ứng dụng vẫn phải chạy
 * Nếu mà không chia phiên bản : đến ver10.5 là khả năng cải tiến thay đổi quá nhiều, dẫn dến app v1.1 sẽ không còn hoạt đồng đúng nữa
 * 
 * * Vậy chia phiên bản khi làm ứng dụng đa nền tảng, 
 * 
 * - Dự kiến xây dụng Mobile App, Desktop App -> dẫn đến tình huống người dùng không nâng cấp!
 * 
 */

/**
 * REST tiêu chuẩn:
 * - Chuẩn hoá định dạng (format) trả về (response): JSON, XML...
 * VD: XMLHttpRequest (JSON phổ biến, mà lấy bằng XMLHttpRequest có vẻ lệch tên -> 1 trong những lý do XMLHttpRequest trở nên lỗi thời) => dùng fetch() (Tiếng Việt nghĩa là trả Về)
 * - Thường thì ứng dụng trả về JSON thì tất cả trả về JSON, XML thì trả về XML
 * - Trả về cả 2 cũng được tuỳ vào tham số gửi lên:
 * VD: [POST] /api/v1.2/comments?format=JSON (Gọi lên với format là JSON thì trả về JSON)
 * VD: [POST] /api/v1.2/comments?format=XML (Gọi lên với format là XML thì trả về XML)
 */

