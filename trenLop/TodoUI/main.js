/* Chuyển hướng sang file khác, đính id của bài post đó lên query parameter */

const list = document.querySelector("#list");
/* Gửi request -> lấy danh sách các bài posts */
fetch("http://localhost:3000/posts")
    .then((res) => res.json()) //Parse
    .then((posts) => {
        list.innerHTML = posts.map(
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
