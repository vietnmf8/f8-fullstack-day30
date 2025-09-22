/* KHỞI TẠO BIẾN */
// - Tạo danh sách tasks. Nếu trong localStorage chưa lưu tasks (undefined) -> thì tasks = []
let tasks = [];
const BASE_URL = "http://localhost:3000/tasks"; // Tạo BASE_URL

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

/* Hàm kiểm tra tên tasks có bị trùng lặp không?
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

/* Hàm lấy danh sách tasks từ REST API */
async function fetchTasks() {
    const response = await fetch(BASE_URL);
    tasks = await response.json();
    renderTasks();
}

/* Hàm thêm mới task từ REST API */
async function createTask(task) {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });

    // Khi tạo mới -> trả về chính object vừa được tạo
    const newTask = await response.json();
    tasks.unshift(newTask);
    renderTasks();
}

/* Hàm cập nhật task từ REST API */
async function updateTask(taskId, task) {
    const response = await fetch(`${BASE_URL}/${taskId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
    });

    const updatedTask = await response.json();
    // Tìm index của task được cập nhật
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    tasks[taskIndex] = updatedTask;
    renderTasks();
}

/* Hàm xoá task từ REST API */
async function deleteTask(taskId) {
    const response = await fetch(`${BASE_URL}/${taskId}`, {
        method: "DELETE",
    });
    await response.json();
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
}

/* Hàm xử lý các hành động trên mỗi task (sửa/xoá/đánh dấu hoàn thành) */
async function handleTaskActions(e) {
    // Tìm task tương ứng với nút được bấm
    const taskItem = e.target.closest(".task-item");

    // Cảnh báo không có taskItem
    if (!taskItem) return;

    // Lấy index của mỗi task
    const taskId = taskItem.dataset.id;

    // Lấy ra task tương ứng với index
    const task = tasks.find((task) => task.id === taskId);

    /* Sửa tiêu đề task */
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
        if (isDuplicateTask(newTitle, taskId)) {
            alert("Trùng tên rồi!");
            return;
        }

        await updateTask(taskId, {
            ...task,
            title: newTitle,
        });

        return;
    }

    /* Đánh dấu hoàn thành/chưa hoàn thành */
    if (e.target.closest(".done")) {
        await updateTask(taskId, {
            ...task,
            completed: !task.completed,
        });
    }

    /* Xoá task */
    if (e.target.closest(".delete")) {
        if (confirm(`Mày muốn xoá task: ${task.title}?`)) {
            await deleteTask(taskId);
        }
    }
}

/* Hàm thêm task */
async function addTask(e) {
    e.preventDefault();
    const value = $todoInput.value.trim();
    // Cảnh báo input rỗng!
    if (!value) return alert("Hãy viết nội dung công việc!");

    // Cảnh báo trùng tên đã được thêm từ trước
    if (isDuplicateTask(value)) {
        alert("Trùng tên công việc!");
        return;
    }

    await createTask({
        title: value,
        completed: false,
    });

    $todoInput.value = ""; // Làm trống ô input
}

/* Hàm render danh sách tasks */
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
            (task) => `
        <li class="task-item ${
            task.completed ? "completed" : "" // Thêm class "completed" nếu task đã hoàn thành
        }" data-id="${task.id}">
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

/* Hiển thị danh sách task khi tải trang */
fetchTasks();
