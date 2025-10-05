async function getPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    console.log(data);
    const postDiv = document.getElementById("post");
    data.map((post) => {
      const div = document.createElement("div");
      div.classList.add("postStyle");
      div.innerHTML = `<h3>${post.title}</h3>
        <p>${post.body}</p>
        `;
      postDiv.appendChild(div);
    });
  } catch (error) {
    console.log(error);
  }
}

window.onload = getPost;
