/* Tạo danh sách công việc
    - Nếu trong localStorage chưa lưu tasks (undefined) -> thì tasks = []
*/
const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

/* Truy cập vào phần tử DOM */
const $taskList = document.querySelector("#task-list");
const $todoForm = document.querySelector("#todo-form");
const $todoInput = document.querySelector("#todo-input");

/**
 * HÀM TIỆN ÍCH
 */

/* Hàm để escape HTML -> ngăn ngừa XSS */
function escapeHTML(html) {
    const div = document.createElement("div");
    div.innerText = html;
    return div.innerHTML;
}

/* Hàm kiểm tra tên công việc có bị trùng lặp không?
    - newTitle: tên Task mới
    - excludeIndex: 
        + Dùng khi đang chỉnh sửa một task -> cần loại trừ chính nó để không bắt lỗi trùng lặp
        + Nếu thêm task mới, thì không cần loại trừ gì cả. Vì vậy mặc định sẽ là -1, vì giá trị -1 không nằm trong mảng
*/
function isDuplicateTask(newTitle, excludeIndex = -1) {
    // Sử dụng some() thay vì includes() để xử lý thêm nhiều điều kiện hơn!
    const isDuplicate = tasks.some(
        (task, index) =>
            task.title.toLowerCase() === newTitle.toLowerCase() &&
            // Bỏ qua chính nó, coi như không trùng!
            excludeIndex !== index
    );

    return isDuplicate;
}

/**
 * HÀM XỬ LÝ LOGIC CHÍNH
 */

/* Hàm xử lý các hành động trên mỗi công việc (sửa/xoá/đánh dấu hoàn thành) */
function handleTaskActions(e) {
    // Tìm công việc tương ứng với nút được bấm
    const taskItem = e.target.closest(".task-item");

    // Cảnh báo không có taskItem
    if (!taskItem) return;

    // Lấy index của mỗi task
    const taskIndex = Number(taskItem.dataset.index);

    // Lấy ra task tương ứng với index
    const task = tasks[taskIndex];

    /* Sửa tiêu đề công việc */
    if (e.target.closest(".edit")) {
        let newTitle = prompt("Sửa task", task.title); // prompt(message, default value)
        if (newTitle === null) return; // Hủy nếu người dùng bấm Cancel
        newTitle = newTitle.trim(); // Xoá khoảng trắng thùa

        // Cảnh báo tiêu đề rỗng!
        if (!newTitle) {
            alert("Vui lòng nhập tiêu đề!");
            return;
        }

        // Cảnh báo trùng lặp tiêu đề
        if (isDuplicateTask(newTitle, taskIndex)) {
            alert("Trùng tên rồi!");
            return;
        }

        task.title = newTitle; // Cập nhật tiêu đề công việc
        renderTasks(); // Render lại tasks
        saveTasks(); // Lưu vào localStorage

        return;
    }

    /* Đánh dấu hoàn thành/chưa hoàn thành */
    if (e.target.closest(".done")) {
        task.completed = !task.completed; // Đảo trạng thái hoàn thành
        renderTasks(); // Render lại tasks
        saveTasks(); // Lưu vào localStorage
    }

    /* Xoá công việc */
    if (e.target.closest(".delete")) {
        if (confirm(`Mày muốn xoá task: ${task.title}?`)) {
            tasks.splice(taskIndex, 1); // Xóa 1 công việc khỏi mảng theo index
            renderTasks();
            saveTasks();
        }
    }
}

/* Hàm lưu danh sách công việc vào localStorage */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Hàm thêm công việc */
function addTask(e) {
    e.preventDefault();
    const value = $todoInput.value.trim();
    // Cảnh báo input rỗng!
    if (!value) return alert("Hãy viết nội dung công việc!");

    // Cảnh báo trùng tên đã được thêm từ trước
    if (isDuplicateTask(value)) {
        alert("Trùng tên công việc!");
        return;
    }

    // Thêm vào mảng tasks
    tasks.unshift({
        title: value,
        completed: false,
    });

    renderTasks(); // Render lại danh sách tasks
    saveTasks(); // Lưu danh sách tasks
    $todoInput.value = ""; // Làm trống ô input
}

/* Hàm render danh sách công việc */
function renderTasks() {
    // Kiểm tra task rỗng!
    if (!tasks.length) {
        $taskList.innerHTML = `
            <li class="empty-message">Tasks trống</li>
        `;
        return;
    }

    const html = tasks
        .map(
            (task, index) => `
        <li class="task-item ${
            task.completed ? "completed" : "" // Thêm class "completed" nếu công việc đã hoàn thành
        }" data-index="${index}">
        <span class="task-title">${escapeHTML(
            task.title
        )}</span> <!-- Escape tiêu đề công việc -->
        <div class="task-action">
            <button class="task-btn edit">Edit</button> <!-- Nút sửa -->
            <button class="task-btn done">${
                task.completed ? "Mark as undone" : "Mark as done"
            }</button> <!-- Nút hoàn thành -->
            <button class="task-btn delete">Delete</button> <!-- Nút xóa -->
        </div>
    </li>
    `
        )
        .join("");

    $taskList.innerHTML = html;
}

/* "submit": form */
$todoForm.addEventListener("submit", addTask);

/* "click": danh sách tasks */
$taskList.addEventListener("click", handleTaskActions);

/* Hiển thị danh sách công việc khi tải trang */
renderTasks();
