const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("message");
function highlightRegisterButton(button) {
    button.style.letterSpacing = "1px";
}

function resetRegisterButton(button) {
    button.style.letterSpacing = "normal";
}

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const nameValue = fullName.value.trim();
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const confirmValue = confirmPassword.value;

    if (
        nameValue === "" ||
        usernameValue === "" ||
        emailValue === "" ||
        passwordValue === "" ||
        confirmValue === ""
    ) {
        showMessage("Please fill all fields.", "error");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {
        showMessage("Please enter a valid email.", "error");
        return;
    }

    if (passwordValue.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        return;
    }

    if (passwordValue !== confirmValue) {
        showMessage("Passwords do not match.", "error");
        return;
    }
    const user = {
        fullName: nameValue,
        username: usernameValue,
        email: emailValue,
        password: passwordValue
    };

    const existingUser = localStorage.getItem("registeredUser");

    if (existingUser) {
        const previousUser = JSON.parse(existingUser);

        if (previousUser.username === usernameValue) {
            showMessage("Username already exists.", "error");
            return;
        }
    }

    localStorage.removeItem("registeredUser");

    localStorage.setItem("registeredUser", JSON.stringify(user));

    showMessage("Registration successful!", "success");

    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);

});

function showMessage(text, type) {

    message.textContent = text;

    message.className = type;

    message.style.fontSize = "14px";
}

password.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        console.log("Enter key pressed in password field");
    }

});

fullName.addEventListener("mouseover", function() {
    console.log("Mouse entered Full Name field");
});
console.log("Registration form:", registerForm);
console.log("Registration inputs:", document.querySelectorAll("input"));
