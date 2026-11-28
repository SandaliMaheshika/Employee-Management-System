// Sample Employee Details

const employees = [

    {
        id: "EMP001",
        name: "John Smith",
        email: "john@gmail.com",
        department: "Engineering",
        designation: "Software Engineer",
        joinedDate: "2026-08-12",
        status: "Active"
    },

    {
        id: "EMP002",
        name: "Sarah Lee",
        email: "sarah@gmail.com",
        department: "Marketing",
        designation: "Marketing Manager",
        joinedDate: "2026-08-15",
        status: "On Leave"
    },

    {
        id: "EMP003",
        name: "David Perera",
        email: "david@gmail.com",
        department: "Design",
        designation: "UI/UX Designer",
        joinedDate: "2026-08-20",
        status: "Active"
    }

];


// Get Employee ID from URL

const urlParams = new URLSearchParams(window.location.search);

const employeeId = urlParams.get("id");


// Find Selected Employee

const selectedEmployee = employees.find(function (employee) {
    return employee.id === employeeId;
});


// Display Employee Details

const employeeDetails = document.getElementById("employeeDetails");

if (selectedEmployee) {

    employeeDetails.innerHTML = `

        <div class="employee-details-card">

            <div class="employee-profile">

                <div class="employee-avatar">
                    ${selectedEmployee.name.charAt(0)}
                </div>

                <div>
                    <h3>${selectedEmployee.name}</h3>
                    <p>${selectedEmployee.designation}</p>
                    <span class="employee-status">
                        ${selectedEmployee.status}
                    </span>
                </div>

            </div>


            <div class="employee-info-grid">

                <div class="employee-info-item">
                    <span>Employee ID</span>
                    <h5>${selectedEmployee.id}</h5>
                </div>

                <div class="employee-info-item">
                    <span>Email Address</span>
                    <h5>${selectedEmployee.email}</h5>
                </div>

                <div class="employee-info-item">
                    <span>Department</span>
                    <h5>${selectedEmployee.department}</h5>
                </div>

                <div class="employee-info-item">
                    <span>Designation</span>
                    <h5>${selectedEmployee.designation}</h5>
                </div>

                <div class="employee-info-item">
                    <span>Joining Date</span>
                    <h5>${selectedEmployee.joinedDate}</h5>
                </div>

                <div class="employee-info-item">
                    <span>Employment Status</span>
                    <h5>${selectedEmployee.status}</h5>
                </div>

            </div>

        </div>

    `;

} else {

    employeeDetails.innerHTML = `
        <p class="text-center text-danger">
            Employee not found!
        </p>
    `;

}