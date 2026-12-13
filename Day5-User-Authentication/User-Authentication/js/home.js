const loggedInUser = sessionStorage.getItem("loggedInUser");
if (loggedInUser === null) {

    window.location.replace("login.html");

} else {
    const user = JSON.parse(loggedInUser);
    const welcomeMessage = document.getElementById("welcomeMessage");
    const userDetails = document.getElementById("userDetails");
    const logoutBtn = document.getElementById("logoutBtn");
    welcomeMessage.textContent = "Welcome, " + user.fullName + "!";
    userDetails.innerHTML = `
        <p><strong>Full Name:</strong> ${escapeHTML(user.fullName)}</p>
        <p><strong>Username:</strong> ${escapeHTML(user.username)}</p>
        <p><strong>Email:</strong> ${escapeHTML(user.email)}</p>
    `;
    welcomeMessage.style.color = "#667eea";

    welcomeMessage.style.fontSize = "28px";
    const statusElement = document.createElement("p");

    statusElement.textContent = "Account Status: Active";

    statusElement.style.color = "green";

    statusElement.style.textAlign = "center";
    userDetails.appendChild(statusElement);

    const removeStatusBtn = document.createElement("button");

    removeStatusBtn.textContent = "Remove Status Message";

    removeStatusBtn.style.marginTop = "10px";

    removeStatusBtn.addEventListener("click", function() {

        statusElement.remove();

        removeStatusBtn.remove();

    });

    userDetails.appendChild(removeStatusBtn);
    logoutBtn.onclick = function() {
        sessionStorage.removeItem("loggedInUser");
        sessionStorage.clear();
        window.location.href = "login.html";

    };

}
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return entities[character];
    });
}
