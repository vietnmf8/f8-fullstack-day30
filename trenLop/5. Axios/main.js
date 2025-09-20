/* Chuyển hướng sang file khác, đính id của bài post đó lên query parameter */

const list = document.querySelector("#list");
/* Gửi request -> lấy danh sách các bài posts */
axios.get("http://localhost:3000/posts")
    .then((res) => { // res.data mới là dữ liệu ta cần
        list.innerHTML = res.data.map(
            (post) => `
                <li>
                    <a href="./post-detail.html?id=${post.id}">
                        <h2>${post.title}</h2>
                        <p>${post.description}</p>
                        <p>View: ${post.views_count}</p>
                    </a>
                </li>
            `
        );

    });
