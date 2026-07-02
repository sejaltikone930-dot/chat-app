async function login() {

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try {

        const response =
        await fetch(
        "http://localhost:8000/api/auth/login",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                email,
                password
            })
        });

        const data =
        await response.json();

        if(data.token){

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            alert("Login Successful");

            window.location.href =
            "users.html";

        }else{

            alert(data.message);
        }

    }catch(error){

        console.log(error);
        alert("Login Failed");
    }
}