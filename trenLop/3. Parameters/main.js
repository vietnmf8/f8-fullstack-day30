/* 
    Bất cứ đường dẫn nào cũng đều truy cập được thông qua thuộc tính location

    ?name=Nguyen Van A => sẽ được mã hoá ký tự an toàn cho đường dẫn VD: " " => "%20"

    location.search => lấy ra query parameter
    Kỳ vọng:
    Xử lý chuỗi "?name=Nguyen%20Minh%20Viet" thành object {
        name: 'Nguyen Minh Viet'
    }
    
*/

/**
 * Xử lý chuỗi Query parameter thành object
 */
// const queryParam = location.search; // ?name=Nguyen%20Minh%20Viet&age=18

// /* Bước 1: Cắt bỏ dấu ? ở đầu */
// const queryParamB1 = queryParam.slice(1); // name=Nguyen%20Minh%20Viet&age=18

// /* Bước 2: Biến chuỗi thành mảng, ngăn cách các phần tử được chia theo dấu & => Tách thành mảng có 2 cặp key value  */
// const queryParamB2 = queryParamB1.split("&"); // ['name=Nguyen%20Minh%20Viet', 'age=18']

// /* Bước 3: Tại mỗi cặp lại bắt đầu tách thành mảng, phân cách nhau bởi dấu = , để lấy được key riêng, value riêng */
// // Tạo một object để chứa key,value cần tìm
// const params = {};

// queryParamB2.forEach((item) => {
//     const values = item.split("=");
//     const key = values[0];
//     /* Xử lý giải mã %20 */
//     const value = decodeURIComponent(values[1]);
//     params[key] = value;
// });

// console.log(params); // {name: 'Nguyen%20Minh%20Viet', age: '18'}
// /* 
// - decodeURIComponent: Chuyển đổi từ ký tự An toàn -> không an toàn
// - encodeURIComponent: Chuyển đổi từ ký từ Không an toàn -> An toàn
// */

/**
 * Cách 2: Dùng cách xây dựng sẵn
 */

/* Bước 1: Lấy query */
// hàm tạo sẵn, nhận giá trị là query parameters => trả về object
const params = new URLSearchParams(location.search);
// object có size để biết được bên trong có bao nhiêu params
// VD: size = 2 thì có 2 parameters => name=Nguyen%20Minh%20Viet và age=18

/* Các phương thức trong object:
    - append(): Chèn thêm 1 cái vào
    - delete(): Xoá 1 cái đi
    - get(): Lấy ra
    - set(): Vừa để sửa, vừa để thêm mới
    - has(): Kiểm tra xem có key đó ở trong hay không?
    - keys()/values(): Chuyển sang mảng để lấy ra tất cả các keys hoặc values thôi
*/

// // Thêm một cặp key=value mới
// params.set('address', 'Ha Noi')
// // Xoá key
// params.delete('address')
// // Kiểm tra key có tồn tại không?
// params.has('name')
// console.log(params);

/* Bước 2: Lấy ra value của key  */
const value = params.get('age') // Tất cả kể cả chữ, hay số => dạng string hết nha vì đưa lên query parameters thì đã là chuỗi rồi => nếu muốn tính toán bắt buộc phải ghép kiểu
// Khi ép object sang chuỗi thì tự động chuyển về cấu trúc queryParameter
console.log(String(params)); // name=Nguyen+Minh+Viet&age=18

/* 

? Trong thực tế ví dụ lướt shopee thấy một danh sách sản phẩm. Lúc này sản phẩm chỉ hiện một vài trường thông tin cơ bản. Nếu bạn nhấn vào sản phẩm đó thì sẽ chuyển sang một trang sản phẩm chi tiết với các trường chi tiết hơn.
Tương tự. Khi ta lướt các bài posts. Các bài này chỉ hiển thị một vài trường thông tin chính. Khi ta muốn xem chi tiết, ta nhấn vào bài post, sẽ chuyển đến một trang chi tiết của bài post (chứa nhiều trường hơn, chi tiết hơn)

Khi load tất cả bài posts -> get API posts
Khi nhấn vào bài post -> chuyển sang post detail đồng thời gọi mới get API posts/id

> Dùng queryParam để thực hiện vào trang chi tiết
*/