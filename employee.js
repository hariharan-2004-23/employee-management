let employees = [];

async function fetchEmployees() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    employees = await response.json();
    displayEmployees();
}

async function displayEmployees() {
    document.getElementById("employeecount").textContent = `${employees.length} employees found`;
    const employeetablebody = document.getElementById("employeetablebody");
    employeetablebody.innerHTML = employees.map(function (employee) {
        return `<tr>
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.email}</td>
                    <td>${employee.phone}</td>
                    <td>${employee.website}</td>
                    <td>
                        <button class="btn btn-primary rounded-5" onclick="editEmployee(${employee.id})">Edit</button>
                        <button class="btn btn-danger rounded-5" onclick="deleteEmployee(${employee.id})">Delete</button>
                    </td>
                </tr>
                `
    }).join("");
}

//delete function
async function deleteEmployee(id) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: "DELETE"
    });
    if (response.ok) {
        employees = employees.filter(function (employee) {
            return employee.id !== id;
        });
        employees=employees.map(function(employee,index){
            employee.id = index + 1;
            return employee;
        });
        displayEmployees();
    }
}

//add function

async function addEmployee() {
    let name = document.getElementById("employeename").value;
    let email = document.getElementById("emailaddress").value;
    let phone = document.getElementById("phone").value;
    let website = document.getElementById("website").value;

    if (!name || !email || !phone || !website) {
        alert("Please fill in all fields.");
        return;
    }
    let newEmployee = {
        id: employees.length + 1,
        name: name,
        email: email,
        phone: phone,
        website: website
    };
    const response = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newEmployee)
    });
    if (response.ok) {
        employees.push(newEmployee);
        displayEmployees();
        document.getElementById("employeename").value = "";
        document.getElementById("emailaddress").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("website").value = "";
    }
}

//edit function
let editid = null;

async function editEmployee(id) {
    let employee = employees.find(function (employee) {
        return employee.id === id;
    });

    document.getElementById("employeename").value = employee.name;
    document.getElementById("emailaddress").value = employee.email;
    document.getElementById("phone").value = employee.phone;
    document.getElementById("website").value = employee.website;

    editid = id;

    document.getElementById("addbutton").style.display = "none";
    document.getElementById("updatebutton").style.display = "inline-block";
}

//update
async function updateEmployee() {

    let employee = employees.find(function (employee) {
        return employee.id === editid;
    });

    let updatedEmployee = {
        id: employee.id,
        name: document.getElementById("employeename").value,
        email: document.getElementById("emailaddress").value,
        phone: document.getElementById("phone").value,
        website: document.getElementById("website").value
    };

    employees = employees.map(function (employee) {
        if (employee.id === editid) {
            return updatedEmployee;
        }
        return employee;
    });
    if (editid <= 10) {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${editid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedEmployee)
        });
    }
    displayEmployees();
    editid = null;
    document.getElementById("addbutton").style.display = "inline-block";
    document.getElementById("updatebutton").style.display = "none";
    document.getElementById("employeename").value = "";
    document.getElementById("emailaddress").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("website").value = "";
}
fetchEmployees();