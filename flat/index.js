const headsign=document.getElementById("headsign");
const namefield=document.getElementById("namefield");
const signupBtn=document.getElementById("signupBtn");
const signinBtn=document.getElementById("signinBtn");
const lostfile=document.getElementById("lostfile");
const lostlink=document.createElement("a");

lostlink.textContent="Forget password!";
lostlink.style.color="blue";
lostlink.href="";
lostlink.target="_blank";
lostlink.style.textDecoration="none";
function isEmpty(value) {
    return !value || value.trim() === "";
  }
function signindisplay() {
    namefield.style.maxHeight = "0";
    headsign.innerHTML = "Sign-In";
    signupBtn.classList.add("disable");
    signinBtn.classList.remove("disable"); 

    // Show lost password link
    lostfile.innerHTML = "";
    lostfile.appendChild(lostlink);

    const emailtaken = document.getElementById("emailtaken").value;
    const passwordtaken = document.getElementById("passwordtaken").value;

    try {
        if
        (emailtaken.includes("@") && passwordtaken.includes("Cherry4449y@@")) {
            window.location.href = "http://localhost:5173";
        }
    } catch (error) {
        alert("Sorry, no email registered. Please sign up.")}
    function signupdisplay() {
        namefield.style.maxHeight = "65px";
        headsign.innerHTML = "Sign-Up";
        signupBtn.classList.remove("disable");
        signinBtn.classList.add("disable");
      
        const nametaken = document.getElementById("nametaken").value;
        const emailtaken = document.getElementById("emailtaken").value;
        const passwordtaken = document.getElementById("passwordtaken").value;
      
        if (!isEmpty(nametaken) && !isEmpty(emailtaken) && !isEmpty(passwordtaken)) {
          // Send data to the server
          alert("email registered successfully");
        }
      }
      

}