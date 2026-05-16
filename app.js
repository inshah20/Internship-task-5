
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

  if(password.type === "password"){
    password.type = "text";
    togglePassword.classList.replace("fa-eye", "fa-eye-slash");
  }

  else{
    password.type = "password";
    togglePassword.classList.replace("fa-eye-slash", "fa-eye");
  }

});



const showToast = document.getElementById("showToast");
const toastBox = document.getElementById("toastBox");

showToast.addEventListener("click", () => {

  toastBox.classList.add("show");

  setTimeout(() => {
    toastBox.classList.remove("show");
  }, 3000);

});