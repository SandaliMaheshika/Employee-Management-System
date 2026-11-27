// Dark Mode / Light Mode
const themeToggle = document.querySelector("#themeToggle");
const themeCheckbox = themeToggle.querySelector("input");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeCheckbox.checked = true;
}

// Switch button click...
themeCheckbox.addEventListener("change", function () {
    if (themeCheckbox.checked) {
        // Dark Mode
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        // Light Mode
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }
});

// Employee Growth Chart

const ctx = document.getElementById("employeeChart");

if (ctx) {

    const gradient = ctx.getContext("2d").createLinearGradient(0, 0, 0, 200);

    gradient.addColorStop(0, "rgba(54, 124, 236, 0.25)");
    gradient.addColorStop(1, "rgba(54, 124, 236, 0)");

    const employeeChart = new Chart(ctx, {

        type: "line",

        data: {

            labels: [
                "Jan", "Feb", "Mar", "Apr",
                "May", "Jun", "Jul", "Aug",
                "Sep", "Oct", "Nov", "Dec"
            ],

            datasets: [{

                label: "Total Employees",

                data: [
                    120, 135, 145, 160,
                    175, 190, 205, 220,
                    231, 245, 260, 280
                ],

                borderColor: "#367CEC",
                backgroundColor: gradient,

                borderWidth: 3,
                fill: true,
                tension: 0.5,

                pointRadius: 4,
                pointHoverRadius: 7,

                pointBackgroundColor: "#FFFFFF",
                pointBorderColor: "#367CEC",
                pointBorderWidth: 2,

                borderCapStyle: "round",
                borderJoinStyle: "round"

            }]

        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {

                y: {
                    beginAtZero: true,
                    grid: {
                        color: "#F1F5F9"
                    }
                },

                x: {
                    grid: {
                        display: false
                    }
                }

            }

        }

    });

}