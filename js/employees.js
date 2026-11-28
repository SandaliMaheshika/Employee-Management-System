::variant="standard" title="employee-list.js" id="62841"
 // API Base URL
const API_BASE_URL = "https://api.freeprojectapi.com/api/EmployeeApp";

// Department Names
const departments = {
    1: "Sales",
    2: "Marketing"
};

// Designation Names
const designations = {
    3: "Manager",
    4: "Software Engineer",
    5: "HR Officer",
    6: "Accountant",
    7: "Developer"
};

// Store Employees
let employees = [];


// Get Employees
async function getEmployees() {

    try {

        const response = await fetch(`${API_BASE_URL}/GetEmployees`);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }

        const data = await response.json();

        console.log("Employee Data:", data);

        if (Array.isArray(data)) {
            employees = data;
        }
        else if (Array.isArray(data.data)) {
            employees = data.data;
        }
        else if (Array.isArray(data.result)) {
            employees = data.result;
        }
        else if (Array.isArray(data.items)) {
            employees = data.items;
        }

        displayEmployees(employees);

    }
    catch (error) {

        console.error("Get Employees Error:", error);

        document.getElementById("employeeTableBody").innerHTML =
            `<tr><td colspan="7" class="text-center text-danger">
                Failed to load employees
            </td></tr>`;

    }

}


// Display Employees
function displayEmployees(employeeList) {

    const tableBody = document.getElementById("employeeTableBody");

    tableBody.innerHTML = "";

    document.getElementById("totalEmployees").textContent = employeeList.length;

    document.getElementById("activeEmployees").textContent = "-";
    document.getElementById("leaveEmployees").textContent = "-";

    if (employeeList.length === 0) {

        tableBody.innerHTML =
            `<tr><td colspan="7" class="text-center">
                No employees found
            </td></tr>`;

        return;
    }

    employeeList.forEach(employee => {

        const row = document.createElement("tr");

        const departmentName =
            employee.departmentName || departments[employee.departmentId] || "Unknown";

        const designationName =
            employee.designationName || designations[employee.designationId] || "Unknown";

        row.innerHTML = `
            <td>${employee.fullName || ""}</td>
            <td>${employee.employeeId || employee.id || ""}</td>
            <td>${departmentName}</td>
            <td>${designationName}</td>
            <td>${employee.email || ""}</td>
            <td>${employee.employeeType || "-"}</td>
            <td>
                <button class="btn btn-sm btn-primary"
                    onclick="editEmployee(${employee.employeeId})">
                    Edit
                </button>

                <button class="btn btn-sm btn-danger"
                    onclick="deleteEmployee(${employee.employeeId})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

}


// Search Employees
document.getElementById("searchEmployee").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredEmployees = employees.filter(employee =>
        (employee.fullName || "").toLowerCase().includes(searchValue) ||
        (employee.email || "").toLowerCase().includes(searchValue) ||
        String(employee.employeeId || "").includes(searchValue)
    );

    displayEmployees(filteredEmployees);

});


// Department Filter
document.getElementById("departmentFilter").addEventListener("change", function () {

    const selectedDepartment = this.value;

    let filteredEmployees = employees;

    if (selectedDepartment !== "") {

        filteredEmployees = employees.filter(employee =>
            String(employee.departmentId) === selectedDepartment
        );

    }

    displayEmployees(filteredEmployees);

});


// Temporary Edit Function
function editEmployee(id) {
    alert("Edit Employee ID: " + id);
}


// Temporary Delete Function
function deleteEmployee(id) {
    alert("Delete Employee ID: " + id);
}


// Load Employees
getEmployees();