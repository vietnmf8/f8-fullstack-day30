/* 
JSON Server: Giả lập REST API
? Tại sao cần giả lập:
    + Khi làm việc nhóm, sẽ có team FE và BE
    + Team FE cần API để chạy
=> Thực tế team BE cần phải chạy trước, sau đó có API để cho FE chạy
- Thông thường, FE sẽ dựng UI trước, khi mà dùng fetch để lấy dữ liệu thì phải chờ BE gửi API => như vậy sẽ phải chờ, gối đầu nhau

=> Trong một số trường hợp, dự án gấp, cần phải chạy song song => FE cần phải ghép trước API => sử dụng giả lập REST API => khi mà BE xong chỉ cần thay đường dẫn là được!


Cách cài đặt:
1. npm install json-server
2. Tạo file db.json
3. npx json-server db.json

Endpoints:
http://localhost:3000/posts
http://localhost:3000/comments

Mỗi một thuộc tính trong db.json là một endpoint
*/


/* POSTMAN:
    1. NEW Collection (Tên dự án - VD: Todo API)
        + Trong này sẽ chia thành thư mục, mỗi thư mục quản lý 1 tài nguyên
        VD: Thư mục Comments quản lý những API Comments
            Thư mục Posts (bài đăng) quản lý những API Posts

    2. Add NEW Request (Thường thì xoay quanh CRUD)
    VD: Get posts list: Tức là cấu hình nó để nó gọi lên API lấy danh sách tất cả các posts
    - Chọn method GET
    
    - Tạo mới => POST
    - Dữ liệu được gửi đi trong Body
    + Body -> raw -> JSON (gửi đi với định dạng JSON) => Response trả về chính cái vừa được tạo (id sẽ được tạo ngẫu nhiên)

    * Thường thì các bước này đáng nhẽ là team BE làm để test trước API mình viết có hoạt động đúng hay không?
   
   Vậy url "http://localhost:3000" là local thì làm sao đẩy sang cho FE được =>
     => triển khai lên một đường dẫn VD: abc.com
   
   
   và sau này endpoints khác nhau gọi lên mà vẫn để cứng "http://localhost:3000" thì sửa rất cực  
   => environment
   Variable: BASE_API | Value: http://localhost:3000

   Vậy sẽ sửa từ http://localhost:3000/posts =>  {{BASE_API}}/posts

   Cách để team BE tạo môi trường test cho bên FE làm việc. chọn tạo environment mới (Todo staging):
   + Local: Là trên máy tính của chúng ta
   + Staging: Môi trường để test
   + Production: là cho người dùng cuối
   => sau này nếu chạy trên máy tính => local
   => sau khi đẩy code lên frontend => staging
   => chọn môi trường khác nhau một cái để chọn nhiều nơi khác nhau luôn

   PUT/PATCH: đều là cập nhật data. ? Vậy chúng khác nhau thế nào?
   PUT: Cập nhật toàn bộ, tức là tại body chúng ta muốn sửa toàn bộ giá trị của các trường
   PATCH: Cập nhật một phần, khi ta muốn thay đổi giá trị của một vài thuộc tính trong trường đó
   VD: Ban đầu:
    {
        "id": "754a",
        "title": "Tiêu đề 3",
        "description": "Mô tả của bài đăng 3",
        "views_count": 20
    }

    * PUT: replace ALL (Sửa toàn bộ)
    {
        => Không cần thay đổi id, vì id là duy nhất
        "title": "Tiêu đề 4",
        "description": "M3 tả của bài đăng 4",
        "views_count": 30
    }
    hoặc
    {
        "title": "Tiêu đề 4",
    }
    => Hãy cẩn thận, vì nó cập nhật tất cả (replace all). Nó sẽ hiểu những trường còn lại là xoá đi,  nên các trường ban đầu sau khi cập nhật sẽ mất! (Tuy nhiên trường định danh id sẽ không bị xoá nha!)

    * PATCH:  Sửa 1 hoặc vài trường
    {
        "title": "Tiêu đề 4",
    }
    Chỉ thay đổi trường title trong body thôi, các trường khác vẫn được giữ nguyên

    => Khuyến nghị dùng PATCH để tránh mất dữ liệu


    * Param:Cấu trúc dữ liệu dạng cặp key=Value và ngăn cách giữa các cặp là dấu &
   Bắt đầu đằng sau dấu ?  (Query  truy vấn dữ liệu (Kiểu như để lọc ))
   VD: ?color=black&sort=newest

    
*/