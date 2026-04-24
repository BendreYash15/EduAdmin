// 🔹 Toggle Sidebar
function toggleSidebar() {
    let sidebar = document.querySelector(".sidebar");
    sidebar.style.display = sidebar.style.display === "none" ? "block" : "none";
}

// 🔹 Chart
if(document.getElementById("myChart")){
    new Chart(document.getElementById("myChart"), {
        type: 'bar',
        data: {
            labels: ['Students','Courses','Exams'],
            datasets: [{
                label: 'Data',
                data: [1200,80,45]
            }]
        }
    });
}

// 🔹 Registration
let form = document.getElementById("form");

if(form){
    form.addEventListener("submit", function(e){
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim().toLowerCase();
        let password = document.getElementById("password").value.trim();

        let users = JSON.parse(localStorage.getItem("users")) || [];

        // Error element
        let errorMsg = document.getElementById("emailError");
        if(errorMsg) errorMsg.innerText = "";

        // 🔴 Validation
        if(name === "" || email === "" || password === ""){
            showError("All fields are required!");
            return;
        }

        if(password.length < 6){
            showError("Password must be at least 6 characters!");
            return;
        }

        // 🔴 Duplicate check
        let exists = users.some(user => user.email === email);
        if(exists){
            showError("This email is already registered!");
            return;
        }

        let user = {name, email, password};

        // 🔹 AJAX POST (for exam requirement)
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(user),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
        .then(response => response.json())
        .then(data => {

            // Save to localStorage
            users.push(user);
            localStorage.setItem("users", JSON.stringify(users));

            showSuccess("Registration successful!");

            setTimeout(()=>{
                window.location.href = "display.html";
            },1200);
        })
        .catch(error => {
            console.error('Error:', error);
            showError("Error while submitting!");
        });
    });
}

// 🔹 Show Error
function showError(msg){
    let error = document.getElementById("emailError");
    if(error){
        error.style.color = "#ef4444";
        error.innerText = msg;
    } else {
        alert(msg); // fallback
    }
}

// 🔹 Show Success
function showSuccess(msg){
    let error = document.getElementById("emailError");
    if(error){
        error.style.color = "green";
        error.innerText = msg;
    } else {
        alert(msg);
    }
}

// 🔹 Live Email Check (Pro UI 🔥)
let emailInput = document.getElementById("email");

if(emailInput){
    emailInput.addEventListener("input", function(){
        let email = this.value.toLowerCase();
        let users = JSON.parse(localStorage.getItem("users")) || [];
        let error = document.getElementById("emailError");

        if(!error) return;

        let exists = users.some(user => user.email === email);

        if(exists){
            error.style.color = "#ef4444";
            error.innerText = "Email already exists!";
        } else {
            error.innerText = "";
        }
    });
}

// 🔹 Display Data
let table = document.getElementById("data");

if(table){
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if(users.length === 0){
        table.innerHTML = `<tr><td colspan="3" style="text-align:center;">No users found</td></tr>`;
    }

    users.forEach((user,index)=>{
        table.innerHTML += `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteUser(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

// 🔹 Delete
function deleteUser(index){
    let users = JSON.parse(localStorage.getItem("users"));
    users.splice(index,1);
    localStorage.setItem("users", JSON.stringify(users));
    location.reload();
}

// 🔹 Search
let search = document.getElementById("search");

if(search){
    search.addEventListener("keyup", function(){
        let val = this.value.toLowerCase();
        let rows = document.querySelectorAll("tbody tr");

        rows.forEach(row=>{
            row.style.display = row.innerText.toLowerCase().includes(val) ? "" : "none";
        });
    });
}

function showToast(message, type){
    let box = document.getElementById("toastBox");

    let toast = document.createElement("div");
    toast.className = "toast " + type;
    toast.innerText = message;

    box.appendChild(toast);

    setTimeout(()=>{
        toast.remove();
    },3000);
}