function signup() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Fill all fields");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Account created!");
    window.location.href = "login.html";
}

function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No account found!");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid credentials");
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

window.onload = function() {
    const welcome = document.getElementById("welcome");
    const user = JSON.parse(localStorage.getItem("user"));

    if (welcome && user) {
        welcome.innerText = `Hi ${user.name}, how are you feeling today?`;
    }
};