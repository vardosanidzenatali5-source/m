// ================= REGISTER =================
function register() {
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;

  const phoneError = document.getElementById("phoneError");
  const passError = document.getElementById("passError");
  const toast = document.querySelector(".toast");

  // Clear previous errors
  phoneError.textContent = "";
  passError.textContent = "";

  // Validation
  let valid = true;
  const phonePattern = /^\d{9}$/;
  if(!phonePattern.test(phone)) { 
    phoneError.textContent = "Please enter a 9-digit phone number"; 
    valid = false;
  }
  if(password.length < 6) { 
    passError.textContent = "Password must be at least 6 characters"; 
    valid = false;
  }
  if(!valid) return;

  // Check if user exists
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if(users.find(u => u.phone === phone)) { 
    phoneError.textContent = "User already exists"; 
    return;
  }

  // Save user
  users.push({phone, password});
  localStorage.setItem("users", JSON.stringify(users));

  // Show toast and redirect
  toast.textContent = "Registered successfully!";
  toast.classList.add("show");
  setTimeout(()=>{
    toast.classList.remove("show");
    window.location.href = "login.html";
  }, 2000);
}

// ================= LOGIN =================
function login(){
  const phone = document.getElementById("loginPhone").value;
  const password = document.getElementById("loginPassword").value;
  const phoneError = document.getElementById("loginPhoneError");
  const passError = document.getElementById("loginPassError");

  phoneError.textContent = "";
  passError.textContent = "";

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.phone === phone && u.password === password);

  if(user){
    localStorage.setItem("currentUser", phone);
    window.location.href = "index.html";
  } else {
    phoneError.textContent = "Incorrect phone or password";
  }
}

// ================= PASSWORD TOGGLE =================
function initPasswordToggle(){
  // REGISTER toggle below input
  const togglePass = document.querySelector(".toggle-pass");
  if(togglePass){
    const password = document.getElementById("password");
    togglePass.textContent = "Show password";
    togglePass.addEventListener("click", ()=>{
      if(password.type === "password"){
        password.type = "text";
        togglePass.textContent = "Hide password";
      } else {
        password.type = "password";
        togglePass.textContent = "Show password";
      }
    });
  }

  // LOGIN toggle below input
  const togglePassLogin = document.querySelector(".toggle-pass-login");
  if(togglePassLogin){
    const loginPassword = document.getElementById("loginPassword");
    togglePassLogin.textContent = "Show password";
    togglePassLogin.addEventListener("click", ()=>{
      if(loginPassword.type === "password"){
        loginPassword.type = "text";
        togglePassLogin.textContent = "Hide password";
      } else {
        loginPassword.type = "password";
        togglePassLogin.textContent = "Show password";
      }
    });
  }
}
initPasswordToggle();

// ================= SAKURA ANIMATION =================
const sakuraContainer = document.querySelector(".sakura-container");
if(sakuraContainer){
  function createPetal(){
    const petal = document.createElement("div");
    petal.classList.add("sakura");
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";
    sakuraContainer.appendChild(petal);
    setTimeout(()=> petal.remove(), 8000);
  }
  setInterval(createPetal, 300);
}