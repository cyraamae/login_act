// LOGIN FORM
const loginForm = document.getElementById("login");
if (loginForm) {
    const loginUser = loginForm.querySelector("#username");
    const loginPass = loginForm.querySelector("#password");
    const loginWarning = document.getElementById("warning");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (loginUser.value === "admin" && loginPass.value === "Admin@123") {
            loginWarning.textContent = "";
            alert("Login successful!");
        } else {
            loginWarning.textContent = "Invalid username or password.";
        }
    });
}

// SIGNUP FORM
const signupForm = document.getElementById("signup");
if (signupForm) {
    const signupForm = document.getElementById("signup");
const signupPass = document.getElementById("signupPassword");
const confirmPass = document.getElementById("signupConfirm");
const confirmWarning = document.getElementById("signupConfirmWarning");

signupForm.addEventListener("submit", function(event) {
    confirmWarning.textContent = "";

    // Regex: at least 8 chars, one uppercase, one special character
    const strongPassword = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/;

    if (!strongPassword.test(signupPass.value)) {
        confirmWarning.textContent = 
            "Password must be at least 8 characters, include one uppercase letter, and one special character.";
        event.preventDefault();
        return; // stop here if weak password
    }

    if (signupPass.value !== confirmPass.value) {
        confirmWarning.textContent = "Passwords do not match.";
        event.preventDefault();

        }
    });
}

