const loginForm = document.getElementById("loginForm");
const loginUsername = document.getElementById("username");
const loginPassword = document.getElementById("password");
const loginMessage = document.getElementById("message");
loginUsername.onchange = function() {
    console.log("Username entered:", loginUsername.value);
};
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const enteredUsername = loginUsername.value.trim();
    const enteredPassword = loginPassword.value;
    if (enteredUsername === "" || enteredPassword === "") {
        showLoginMessage("Please enter username and password.", "error");
        return;
    }
    const storedUser = localStorage.getItem("registeredUser");
    if (storedUser === null) {
        showLoginMessage("No registered user found. Please register first.", "error");
        return;
    }
    const user = JSON.parse(storedUser);
    if (
        enteredUsername === user.username &&
        enteredPassword === user.password
    ) {
        sessionStorage.removeItem("loggedInUser");
        sessionStorage.setItem("loggedInUser", JSON.stringify({
            fullName: user.fullName,
            username: user.username,
            email: user.email
        }));
        loginMessage.innerHTML = "<strong>Login successful!</strong>";
        loginMessage.className = "success";
        window.location.href = "home.html";

    } else {

        showLoginMessage("Invalid username or password.", "error");

    }

});
function showLoginMessage(text, type) {

    loginMessage.textContent = text;
    loginMessage.className = type;

}
loginPassword.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        console.log("Login Enter key event triggered");
    }

});
loginForm.addEventListener("click", function() {

    console.log("Login form clicked");

});
