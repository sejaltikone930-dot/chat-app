const socket =
io("http://localhost:8000");

const currentUser =
JSON.parse(
localStorage.getItem("user")
);

const receiverId =
localStorage.getItem("receiverId");

const receiverName =
localStorage.getItem("receiverName");

document.getElementById(
"chatUser"
).innerText =
receiverName;

loadMessages();

async function loadMessages(){

    try{

        const response =
        await fetch(
`http://localhost:8000/api/messages/${currentUser.id}/${receiverId}`
        );

        const messages =
        await response.json();

        const box =
        document.getElementById(
        "messages"
        );

        box.innerHTML = "";

        messages.forEach(msg => {

            const myMessage =
            msg.sender_id ==
            currentUser.id;

            box.innerHTML += `

            <div
            style="
            text-align:
            ${myMessage ? "right" : "left"};
            margin-bottom:10px;
            ">

                <div
                class="${
                myMessage ?
                "sent" :
                "received"
                }">

                ${msg.message}

                <br>

                <small>

                ${new Date(
                msg.created_at
                ).toLocaleTimeString()}

                </small>

                </div>

            </div>
            `;
        });

        box.scrollTop =
        box.scrollHeight;

    }catch(error){

        console.log(error);
    }
}

async function sendMessage(){

    const input =
    document.getElementById(
    "message"
    );

    const message =
    input.value;

    if(message.trim()==="")
    return;

    await fetch(
    "http://localhost:8000/api/messages",
    {
        method:"POST",

        headers:{
            "Content-Type":
            "application/json"
        },

        body:JSON.stringify({

            sender_id:
            currentUser.id,

            receiver_id:
            receiverId,

            message
        })
    });

    socket.emit(
    "send_message",
    {
        sender_id:
        currentUser.id,

        receiver_id:
        receiverId,

        message
    });

    input.value="";

    loadMessages();
}

socket.on(
"receive_message",
()=>{
    loadMessages();
});

document
.getElementById("message")
.addEventListener(
"keypress",
function(e){

    if(e.key==="Enter"){

        sendMessage();
    }
});

function goBack(){

    window.location.href =
    "users.html";
}