// Apply Saved Theme to All Pages

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}


// Dashboard Theme Button

const themeToggle = document.querySelector("#themeToggle");

if (themeToggle) {

    const themeCheckbox = themeToggle.querySelector("input");

    if (savedTheme === "dark") {
        themeCheckbox.checked = true;
    }

    themeCheckbox.addEventListener("change", function () {

        if (themeCheckbox.checked) {

            document.body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");

        } else {

            document.body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");

        }

    });
}