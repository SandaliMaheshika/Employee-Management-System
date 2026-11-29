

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

// Load Recent Employees from API

const API_URL = "https://api.freeprojectapi.com/api/EmployeeApp/GetEmployees";

const recentEmployeesTable = document.getElementById("recentEmployeesTable");

async function loadRecentEmployees() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const employees = await response.json();

        console.log("Dashboard Employees:", employees);

        // Get latest 5 employees
        const recentEmployees = employees.slice(-5).reverse();

        recentEmployeesTable.innerHTML = "";

        if (recentEmployees.length === 0) {

            recentEmployeesTable.innerHTML = `
                <tr>
                    <td colspan="4" class="text-center">
                        No employees found.
                    </td>
                </tr>
            `;

            return;
        }

        recentEmployees.forEach(function (employee) {

            recentEmployeesTable.innerHTML += `
                <tr>
                   <td>
                        <a href="employee-profile.html?id=${employee.employeeId}" class="employee-link">
                            <strong>${employee.fullName || "-"}</strong>
                        </a>
                    </td>

                    <td>${employee.employeeId || "-"}</td>

                    <td>${employee.email || "-"}</td>

                    <td>${employee.status || "Not provided"}</td>
                </tr>
            `;

        });

    } catch (error) {

        console.error("Dashboard Error:", error);

        recentEmployeesTable.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-danger">
                    Unable to load employees.
                </td>
            </tr>
        `;

    }

}

// Call Function
if (recentEmployeesTable) {
    loadRecentEmployees();
}