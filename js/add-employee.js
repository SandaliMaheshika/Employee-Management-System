// API Base URL
const API_BASE_URL = "https://api.freeprojectapi.com/api/EmployeeApp";


// Create Employee
async function createEmployee(employee) {

    const response = await fetch(`${API_BASE_URL}/CreateEmployee`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employee)

    });

    const result = await response.text();

    console.log("API Status:", response.status);
    console.log("API Response:", result);

    if (!response.ok) {
        throw new Error(result || "Failed to save employee");
    }

    return result;
}


// Check if editing an employee
const urlParams = new URLSearchParams(window.location.search);
const employeeId = urlParams.get("id");


// Load Employee Data for Editing
async function loadEmployeeForEdit() {

    if (!employeeId) {
        return;
    }

    try {

        const response = await fetch(`${API_BASE_URL}/${employeeId}`);

        if (!response.ok) {
            throw new Error("Failed to load employee");
        }

        const employee = await response.json();

        console.log("Edit Employee Data:", employee);

        // Fill Form
        document.getElementById("fullName").value = employee.fullName || "";
        document.getElementById("email").value = employee.email || "";
        document.getElementById("phone").value = employee.phone || "";
        document.getElementById("gender").value = employee.gender || "";

        document.getElementById("dateOfJoining").value =
            employee.dateOfJoining
                ? employee.dateOfJoining.split("T")[0]
                : "";

        document.getElementById("departmentId").value = employee.departmentId;
        document.getElementById("designationId").value = employee.designationId;
        document.getElementById("employeeType").value = employee.employeeType || "";
        document.getElementById("salary").value = employee.salary || "";

    } catch (error) {

        console.error("Edit Employee Error:", error);

    }

}


// Load data
loadEmployeeForEdit();

// Save Employee Form
const employeeForm = document.getElementById("employeeForm");

employeeForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const employee = {

        fullName: document.getElementById("fullName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        gender: document.getElementById("gender").value,

        dateOfJoining: document.getElementById("dateOfJoining").value
            ? document.getElementById("dateOfJoining").value + "T00:00:00"
            : null,

        departmentId: Number(document.getElementById("departmentId").value),

        designationId: Number(document.getElementById("designationId").value),

        employeeType: document.getElementById("employeeType").value,

        salary: document.getElementById("salary").value
            ? Number(document.getElementById("salary").value)
            : null

    };

    console.log("Employee Data:", employee);

    try {

        await createEmployee(employee);

        document.getElementById("formMessage").innerHTML =
            '<div class="alert alert-success">Employee added successfully!</div>';

        employeeForm.reset();

    } catch (error) {

        console.error("Save Employee Error:", error);

        document.getElementById("formMessage").innerHTML =
            '<div class="alert alert-danger">Failed to add employee. Please try again.</div>';

    }

});