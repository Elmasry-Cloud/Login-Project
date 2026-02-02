let data = JSON.parse(localStorage.getItem("userData"));

let emailInput = document.getElementById("emailInput");
let passwordInput = document.getElementById("passwordInput");
let signInBtn = document.getElementById("signIn");
let message = document.getElementById("message");

function signIn() {
  if (data == null) {
    message.classList.replace("d-none", "d-block");
    message.innerHTML = "Don't have an account Please Register";
  } else {
    for (let i = 0; i < data.length; i++) {
      if (checkInputEmpty() == true) {
        message.classList.replace("d-none", "d-block");
      } else {
        if (
          data[i].email === emailInput.value &&
          data[i].password === passwordInput.value
        ) {
          localStorage.setItem("userName" , data[i].name)
          console.log("Login successful");
          message.classList.replace("d-block", "d-none");
          window.location.href = "home.html"
          clearUserDAta();
          return;
        } else {
          message.classList.replace("d-none", "d-block");
          message.innerHTML = "Invalid email or password";
          // console.log("Invalid email or password");
        }
      }
    }
  }

  // for (let i = 0; i < data.length; i++) {
  //   if (checkInputEmpty() == true) {
  //     message.classList.replace("d-none", "d-block");
  //   } else {
  //     if (
  //       data[i].email === emailInput.value &&
  //       data[i].password === passwordInput.value
  //     ) {
  //       console.log("Login successful");
  //       message.classList.replace("d-block", "d-none");
  //       // location.href = "../../Home Page/home.html"
  //       clearUserDAta();
  //       return;
  //     } else {
  //       message.classList.replace("d-none", "d-block");
  //       message.innerHTML = "Invalid email or password";
  //       // console.log("Invalid email or password");
  //     }
  //   }
  // }
}
function clearUserDAta() {
  emailInput.value = "";
  passwordInput.value = "";
}
function checkInputEmpty() {
  if (emailInput.value === "" && passwordInput.value === "") {
    return true;
  } else {
    return false;
  }
}

signInBtn.addEventListener("click", signIn);
