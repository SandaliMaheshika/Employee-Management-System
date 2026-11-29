// Employee API URL
const API_URL = "https://api.freeprojectapi.com/api/EmployeeApp/GetEmployees";


// HTML Elements
const employeeTableBody = document.getElementById("employeeTableBody");

const totalEmployees = document.getElementById("totalEmployees");

const activeEmployees = document.getElementById("activeEmployees");

const leaveEmployees = document.getElementById("leaveEmployees");

const searchEmployee = document.getElementById("searchEmployee");

const departmentFilter = document.getElementById("departmentFilter");

const statusFilter = document.getElementById("statusFilter");


// Store API Employees
let employees = [];


// Get Employees from API
async function getEmployees() {

    try {

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    Loading employees...
                </td>
            </tr>
        `;

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load employees");
        }


        employees = await response.json();

        console.log("Employees:", employees);
        console.log("First Employee:", employees[0]);

        displayEmployees(employees);

        updateEmployeeCount();

        loadDepartments();

    } catch (error) {

        console.error("Error:", error);

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">
                    Unable to load employees.
                </td>
            </tr>
        `;

    }

}


// Display Employees in Table
function displayEmployees(employeeList) {

    employeeTableBody.innerHTML = "";

    if (employeeList.length === 0) {

        employeeTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    No employees found.
                </td>
            </tr>
        `;

        return;
    }


    employeeList.forEach(function (employee) {

        const departments = {
            1: "Marcketing",
            2: "Engineerig"
        };

        const designations = {
            3: "Manager",
            4: "Software Engineer",
            5: "HR Officer",
            6: "Accountant",
            7: "Developer"
        };

        const department = departments[employee.departmentId] || "-";

        const designation = designations[employee.designationId] || "-";

        const status = employee.status || "Not provided";

        employeeTableBody.innerHTML += `

            <tr>

                <td>
                    <strong>${employee.fullName || "-"}</strong>
                </td>

                <td>
                    ${employee.employeeId || "-"}
                </td>

                <td>
                    ${employee.email || "-"}
                </td>

                <td>
                    ${status}
                </td>

               <td>
                    <a href="employee-profile.html?id=${employee.employeeId}" class="btn btn-sm btn-primary">
                        View
                    </a>
                </td>

            </tr>
        `;
    });
}


// Update Employee Statistics
function updateEmployeeCount() {

    totalEmployees.textContent = employees.length;

    const activeCount = employees.filter(function (employee) {
        return employee.status === "Active";
    }).length;

    const leaveCount = employees.filter(function (employee) {
        return employee.status === "On Leave";
    }).length;

    activeEmployees.textContent = activeCount;

    leaveEmployees.textContent = leaveCount;

}


// Load Departments into Filter
function loadDepartments() {

    departmentFilter.innerHTML = '<option value="">All Departments</option>';

    const departments = {
        1: "Marcketing",
        2: "Engineerig"
    };

    Object.keys(departments).forEach(function (id) {

        departmentFilter.innerHTML += `
            <option value="${id}">
                ${departments[id]}
            </option>
        `;

    });

}


// Search and Filter Employees
function filterEmployees() {

    const searchValue = searchEmployee.value.toLowerCase();

    const departmentValue = departmentFilter.value;

    const statusValue = statusFilter.value;


    const filteredEmployees = employees.filter(function (employee) {

        const name = (employee.fullName || "").toLowerCase();

        const email = (employee.email || "").toLowerCase();

        const department = String(employee.departmentId || "");
        const status = employee.status || "";


        return (

            (name.includes(searchValue) || email.includes(searchValue)) &&

            (departmentValue === "" || department === departmentValue) &&
            (statusValue === "" || status === statusValue)

        );

    });


    displayEmployees(filteredEmployees);

}


// Search Event
searchEmployee.addEventListener("input", filterEmployees);


// Department Filter Event
departmentFilter.addEventListener("change", filterEmployees);


// Status Filter Event
statusFilter.addEventListener("change", filterEmployees);


// Start API
getEmployees();