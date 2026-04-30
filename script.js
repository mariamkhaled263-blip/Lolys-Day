function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "Alaa" && pass === "2005") {
        window.location.href = "memories.html";
    } else {
        document.getElementById("error").innerText = "try again";
    }
}