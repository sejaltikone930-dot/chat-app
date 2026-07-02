const currentUser =
JSON.parse(
localStorage.getItem("user")
);

let allUsers = [];

fetch(
"http://localhost:8000/api/users"
)
.then(response => response.json())
.then(users => {

    allUsers = users;

    displayUsers(users);
});

function displayUsers(users){

    const usersDiv =
    document.getElementById("users");

    usersDiv.innerHTML = "";

    users.forEach(user => {

        if(user.id === currentUser.id)
        return;

        usersDiv.innerHTML += `
        <div
        class="user"
        onclick="openChat(
        ${user.id},
        '${user.username}'
        )">

        👤 ${user.username}

        </div>
        `;
    });
}

document
.getElementById("search")
.addEventListener("keyup",function(){

    const value =
    this.value.toLowerCase();

    const filtered =
    allUsers.filter(user =>
    user.username
    .toLowerCase()
    .includes(value));

    displayUsers(filtered);
});

function openChat(id,name){

    localStorage.setItem(
        "receiverId",
        id
    );

    localStorage.setItem(
        "receiverName",
        name
    );

    window.location.href =
    "chat.html";
}

function logout(){

    localStorage.clear();

    window.location.href =
    "login.html";
}