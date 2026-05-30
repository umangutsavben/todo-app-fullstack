async function signup(){

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    try{
        const response = await axios.post("/signup",{
            email,
            password
        });
        alert(response.data.msg);

        window.location="/login.html";
    } catch(err){
        alert("signup failed")
    }
}