async function login(){
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await axios.post("/login",{
            email:email,
            password:password
        });
        localStorage.setItem("token",response.data.token);
        window.location = "/todo.html";
    } catch(err){
        alert("login failed");
    }
}