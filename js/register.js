let nameInput = document.getElementById("nameInput");

let emailInput = document.getElementById("emailInput");

let passwordInput = document.getElementById("passwordInput");

let signin = document.getElementById("signin");
let signUp = document.getElementById("signUp");

let userData = [];

if (localStorage.getItem("userData") !== null) {
  userData = JSON.parse(localStorage.getItem("userData"));
} else {
  userData = [];
}

function signinFun() {
  let user = {
    name: nameInput.value,
    email: emailInput.value,
    password: passwordInput.value,
    id: Date.now(),
  };

  if (checkInputEmpty() == true) {
    document.getElementById("message").classList.replace("d-none", "d-block");
    document
      .getElementById("successMessage")
      .classList.replace("d-block", "d-none");
  } else {
    if (checkEmailExited() == true) {
      document
        .getElementById("message2")
        .classList.replace("d-none", "d-block");
      document.getElementById("message").classList.replace("d-block", "d-none");
    } else {
      if (inputValidation() == false) {
        document
          .getElementById("message")
          .classList.replace("d-none", "d-block");
        document.getElementById("message").innerHTML =
          "Please enter valid data";
      } else {
        userData.push(user);
        localStorage.setItem("userData", JSON.stringify(userData));
        clearUserDAta();
        console.log(userData);
        document
          .getElementById("message")
          .classList.replace("d-block", "d-none");
        document
          .getElementById("message2")
          .classList.replace("d-block", "d-none");
        document
          .getElementById("successMessage")
          .classList.replace("d-none", "d-block");

        nameInput.classList.remove("is-valid");
        emailInput.classList.remove("is-valid");
        passwordInput.classList.remove("is-valid");
      }
    }
  }
}

function clearUserDAta() {
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
}

function checkInputEmpty() {
  if (
    nameInput.value === "" &&
    emailInput.value === "" &&
    passwordInput.value === ""
  ) {
    return true;
  } else {
    return false;
  }
}
function checkEmailExited() {
  for (let i = 0; i < userData.length; i++) {
    if (
      userData[i].name.toLowerCase() === nameInput.value.toLowerCase() &&
      userData[i].email.toLowerCase() === emailInput.value.toLowerCase() &&
      userData[i].password.toLowerCase() === passwordInput.value.toLowerCase()
    ) {
      return true;
    } else {
      return false;
    }
  }
}

let regex = {
  nameInput: /^[A-Za-z]{3,}$/,
  emailInput: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  passwordInput: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
};
function inputValidation() {
  // let regex = {
  //   nameInput: /^[A-Za-z]{3,}$/,
  //   emailInput: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  //   passwordInput: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
  // };
  if (
    regex.nameInput.test(nameInput.value) &&
    regex.emailInput.test(emailInput.value) &&
    regex.passwordInput.test(passwordInput.value)
  ) {
    document.getElementById("message").classList.replace("d-block", "d-none");
    document.getElementById("message2").classList.replace("d-block", "d-none");
    document
      .getElementById("successMessage")
      .classList.replace("d-none", "d-block");
    return true;
  } else {
    return false;
  }
}

function singelValidation() {
  document.querySelectorAll("input").forEach(function (e) {
    e.addEventListener("input", function (event) {
      if (regex[e.id].test(e.value) == true) {
        e.classList.add("is-valid");
        e.classList.remove("is-invalid");
        e.nextElementSibling.classList.replace("d-block", "d-none");
      } else {
        e.classList.add("is-invalid");
        e.classList.remove("is-valid");
        e.nextElementSibling.classList.replace("d-none", "d-block");
      }
    });
  });
}
singelValidation();

signUp.addEventListener("click", signinFun);
