let data = JSON.parse(localStorage.getItem("userData"));
let userName = localStorage.getItem("userName");

let textarea = document.querySelector("textarea");

let row = document.querySelector(".row");
let postUser = document.querySelector(".postUser");
let postBtn = document.querySelector(".postBtn");
let updateBtn = document.querySelector(".updateBtn");
let box = document.querySelector(".box");
let info = document.querySelector(".info p");
let deletee = document.querySelector(".deletee");
let update = document.querySelector(".update");

let dataPost;

if (localStorage.getItem("posts") !== null) {
  dataPost = JSON.parse(localStorage.getItem("posts"));
  displayData();
} else {
  dataPost = [];
}

console.log(userName);

let head = document.querySelector(".head");
let logOut = document.querySelector(".logOut");

head.innerHTML = `Welcome ${userName}`;

logOut.addEventListener("click", function () {
  window.location.href = "login.html";
  localStorage.removeItem("userName");
  console.log("Logged out successfully");
});
// amr@a.com

function getDataPost() {
  let data = {
    title: userName,
    body: textarea.value,
  };
  //   console.log(data);
  if (textarea.value == "") {
    alert("Please enter a post");
    return; // Exit the function if textarea is empty
  } else {
    dataPost.push(data);
    localStorage.setItem("posts", JSON.stringify(dataPost));
    displayData();
  }

  //   Clear
  textarea.value = "";
}
function displayData() {
  let cartona = ``;

  for (let i = 0; i < dataPost.length; i++) {
    cartona += `
        <div class="box w-50 bg-black bg-opacity-25">
            <div
              class="my-3 p-3 d-flex align-items-center justify-content-between"
            >
              <h3 class="postUser">${dataPost[i].title}</h3>
              <div class="icon">
                <i onclick="deletePost(${i})"
                 id="deletee" class="fa-solid fa-trash text-danger mx-2"></i>
                <i onclick="updatePost(${i})"
                 id="update" class="fa-solid fa-pen text-warning"></i>
              </div>
            </div>
            <div class="info p-3">
              <p class="text-white">
                ${dataPost[i].body}
              </p>
            </div>
          </div>
        `;
    row.innerHTML = cartona;
  }
}

let updateIndex;

function updatePost(index) {
  console.log(dataPost[index].body);
  textarea.value = dataPost[index].body;
  postBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  // displayData()
  // localStorage.setItem("posts", JSON.stringify(dataPost));
  updateIndex = index;
}
function updatePostVlaue() {
  dataPost[updateIndex].body = textarea.value;

  localStorage.setItem("posts", JSON.stringify(dataPost));
  displayData();

  textarea.value = "";

  postBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

function deletePost(index) {
  dataPost.splice(index, 1);
  localStorage.setItem("posts", JSON.stringify(dataPost));
//   console.log(dataPost.length);
  
  if(dataPost.length == 0){
    row.innerHTML = `<h2 class="text-center text-white">No Posts Yet</h2>`;
  }else{
      displayData();
  }
}

postBtn.addEventListener("click", getDataPost);
updateBtn.addEventListener("click", updatePostVlaue);
