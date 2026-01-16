function register() {
    let email = document.getElementById("regemail").value;

    if (email === ""  password === "") {
        alert("please fill all fields");
        return;
    }

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    alert("Register successfully!");
    window.location.href = "index.html";
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");

    if (email === storedEmail && password === storedPassword) {
        alert("Login succesful!");
    } else {
        alert("Invalid credentials");
    }
}