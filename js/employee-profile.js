// API Base URL
const API_URL = "https://api.freeprojectapi.com/api/EmployeeApp";

// Get Employee ID from URL
const urlParams = new URLSearchParams(window.location.search);
const employeeId = urlParams.get("id");


// Load Employee Profile
async function loadEmployeeProfile() {

    try {

        // Check Employee ID
        if (!employeeId) {
            throw new Error("Employee ID not found");
        }

        // Get Employee Details from API
        const response = await fetch(`${API_URL}/${employeeId}`);

        if (!response.ok) {
            throw new Error("Failed to load employee");
        }

        const employee = await response.json();

        console.log("Employee Profile:", employee);

        // Edit Employee Button
        document.getElementById("editEmployeeBtn").href =
            `AddEmployee.html?id=${employee.employeeId}`;


        // Profile Header
        document.getElementById("profileName").textContent =
            employee.fullName || "-";

        document.getElementById("profilePosition").textContent =
            employee.designationName || "Employee";

        document.getElementById("profileDepartment").textContent =
            employee.departmentName || "-";

        document.getElementById("profileId").textContent =
            `Employee ID: ${employee.employeeId || "-"}`;


        // Profile Avatar
        const nameParts = (employee.fullName || "").trim().split(" ");

        const initials = nameParts
            .filter(part => part.length > 0)
            .map(part => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

        document.getElementById("profileAvatar").textContent =
            initials || "NA";


        // Personal Information
        document.getElementById("detailName").textContent =
            employee.fullName || "-";

        document.getElementById("detailEmail").textContent =
            employee.email || "-";

        document.getElementById("detailPhone").textContent =
            employee.phone || "-";

        document.getElementById("detailGender").textContent =
            employee.gender || "-";


        // Employment Details
        document.getElementById("detailDepartment").textContent =
            employee.departmentName || "-";

        document.getElementById("detailDesignation").textContent =
            employee.designationName || "-";

        document.getElementById("detailEmployeeType").textContent =
            employee.employeeType || "-";

        document.getElementById("detailJoiningDate").textContent =
            employee.dateOfJoining
                ? employee.dateOfJoining.split("T")[0]
                : "-";

        document.getElementById("detailSalary").textContent =
            employee.salary != null
                ? `Rs. ${Number(employee.salary).toLocaleString("en-US")}`
                : "-";

    }

    catch (error) {

        console.error("Employee Profile Error:", error);

        document.getElementById("employeeProfile")?.remove();

        document.querySelector(".container-fluid").innerHTML += `
            <div class="alert alert-danger mt-4">
                Unable to load employee profile. Please try again.
            </div>
        `;

    }

}


// Load Profile
loadEmployeeProfile();

