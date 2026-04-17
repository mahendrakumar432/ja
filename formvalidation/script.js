const validateForm = () => {
 event.preventDefault();
 let username  = event.target.username.value;
 let password  = event.target.password.value;
 let msg = document.getElementById("message");
 if (username === "" && password === "") {
    msg.innerText = "please enter username and password";
 }
 else if (username === "") { 
    msg.innerText = "please enter username";
}   
else if (password === "") {
    msg.innerText = "please enter password";
}
}
