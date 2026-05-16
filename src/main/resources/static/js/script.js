const themeToggle =
    document.getElementById("themeToggle");

// DARK MODE
if(themeToggle){

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")) {

            themeToggle.innerHTML = "☀️";

        } else {

            themeToggle.innerHTML = "🌙";
        }
    });
}

// GET USERS
async function getUsers() {

    try {

        const response =
            await fetch("http://localhost:8080/users");

        const users = await response.json();

        const tableBody =
            document.getElementById("userTableBody");

        if(!tableBody) return;

        tableBody.innerHTML = "";

        users.forEach(user => {

            tableBody.innerHTML += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                    <td>${user.role}</td>

                    <td>
                        <button onclick="deleteUser(${user.id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

        const totalUsers =
            document.getElementById("totalUsers");

        if(totalUsers){

            totalUsers.innerHTML = users.length;
        }

    } catch(error){

        console.log(error);
    }
}

// ADD USER
async function addUser() {

    try {

        const user = {

            name:
            document.getElementById("name").value,

            email:
            document.getElementById("email").value,

            phone:
            document.getElementById("phone").value,

            role:
            document.getElementById("role").value
        };

        await fetch("http://localhost:8080/users", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)
        });

        // CLEAR INPUTS
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("role").value = "";

        // REFRESH USERS
        getUsers();

    } catch(error){

        console.log(error);
    }
}

// DELETE USER
async function deleteUser(id) {

    try {

        await fetch(`http://localhost:8080/users/${id}`, {

            method: "DELETE"
        });

        getUsers();

    } catch(error){

        console.log(error);
    }
}

// GET SERVICES
async function getServices() {

    try {

        const response =
            await fetch("http://localhost:8080/services");

        const services = await response.json();

        const tableBody =
            document.getElementById("serviceTableBody");

        // RENDER TABLE ONLY IF EXISTS
        if(tableBody){

            tableBody.innerHTML = "";

            services.forEach(service => {

                tableBody.innerHTML += `
                    <tr>
                        <td>${service.id}</td>
                        <td>${service.serviceName}</td>
                        <td>${service.description}</td>
                        <td>₹${service.price}</td>

                        <td>
                            <button onclick="deleteService(${service.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        }

        // UPDATE DASHBOARD TOTAL
        const totalServices =
            document.getElementById("totalServices");

        if(totalServices){

            totalServices.innerHTML = services.length;
        }

    } catch(error){

        console.log(error);
    }
}

// ADD SERVICE
async function addService() {

    try {

        const service = {

            serviceName:
            document.getElementById("serviceName").value,

            description:
            document.getElementById("description").value,

            price:
            document.getElementById("price").value
        };

        await fetch("http://localhost:8080/services", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(service)
        });

        // CLEAR INPUTS
        document.getElementById("serviceName").value = "";
        document.getElementById("description").value = "";
        document.getElementById("price").value = "";

        // REFRESH SERVICES
        getServices();

    } catch(error){

        console.log(error);
    }
}

// DELETE SERVICE
async function deleteService(id) {

    try {

        await fetch(`http://localhost:8080/services/${id}`, {

            method: "DELETE"
        });

        getServices();

    } catch(error){

        console.log(error);
    }
}

// LOAD USERS
getUsers();
getServices();