let btn = document.querySelector("#toggle-btn");

// On page load — apply saved theme
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    btn.textContent = "Switch to Light";
}

// On button click — toggle theme
btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        btn.textContent = "Switch to Light";
    } else {
        localStorage.setItem("theme", "light");
        btn.textContent = "Switch to Dark";
    }
});