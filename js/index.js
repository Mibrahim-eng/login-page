var loginEmail = document.querySelector("#loginEmail");
var loginPassword = document.querySelector("#loginPassword");
var loginButton = document.querySelector("#loginButton");
var signName = document.querySelector("#signName");
var signEmail = document.querySelector("#signEmail");
var signPassword = document.querySelector("#signPassword");
var signButton = document.querySelector("#signButton");
var succses = document.querySelector("#h5");
var danger = document.querySelector("#h5Index");
var empty = document.querySelector("#h5IndexEmpty");
var wecolme=document.querySelector(".w-content");
var logOutButton=document.querySelector("#logOut");

var dataContainer = []

if (danger) {
    danger.classList.add("d-none");

}
if (succses) {
    succses.classList.add("d-none");

}

if (localStorage.getItem("data") != null) {
    dataContainer = JSON.parse(localStorage.getItem("data"));
}

function signUp() {
    if (emptyValidation()) {
        empty.classList.remove("d-none");
                danger.classList.add("d-none");

        return;

    }
    else {
        empty.classList.add("d-none");

    }

    if (signUpValidation()) {
        window.location = "login.html";

    }

         


    else {
        danger.classList.remove("d-none");

    }

}
if(wecolme){
var username = localStorage.getItem("currentUser");
    if (username) {
        wecolme.innerHTML = `<h2>Welcome ${username}</h2>`;

    }

}

function signIn() {
    if(emptyValidation2()){
     alert("All inputs is required");
     return;    
 }
   if(! regexValidation(signName)){
    alert("name is not valid");
return;
   } 
  if(! regexValidation(signEmail)){
    alert("email is not valid")
return;
  } 
  if(! regexValidation(signPassword)){
    alert("password is not valid")
return;
  } 
 if(mailExist()) {
     alert("this email already exist");
    return;
 }
 
    var data = {
        name: signName.value,
        reEmail: signEmail.value,
        rePassword: signPassword.value,
    }
    dataContainer.push(data);
    clearData();
    localStorage.setItem("data", JSON.stringify(dataContainer))
    succses.classList.remove("d-none");

}

if (loginButton) {
    loginButton.addEventListener("click", function () {
        signUp();

    })
}
if (signButton) {
    signButton.addEventListener("click", function () {

        signIn();
    })
}


function clearData() {
    signName.value = null;
    signEmail.value = null;
    signPassword.value = null;
}
function signUpValidation() {
    for (var i = 0; i < dataContainer.length; i++)
        if (loginEmail.value == dataContainer[i].reEmail) {
            if (loginPassword.value == dataContainer[i].rePassword) {
                 localStorage.setItem("currentUser", dataContainer[i].name);
                return true;
            }
            else {
                return false;
            }

        }

}
function emptyValidation() {
    if (loginEmail.value == "" || loginPassword.value == "") {
        return true
    }
    else {
        return false;
    }
}
function emptyValidation2() {
    if (signName.value==""||signEmail.value==""||signPassword.value=="") {
        return true
    }
    else {
        return false;
    }
}
function regexValidation(ele) {
    var regex = {
        signEmail: /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/,
        signName: /^[a-zA-Z ]{3,}$/,
        signPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,
    }
    if (regex[ele.id].test(ele.value)) {
           return true;

    }
}
function mailExist(){
    var count=0;
 for (var i = 0; i < dataContainer.length; i++){
if (signEmail.value == dataContainer[i].reEmail) {
count++;
        }
    }
  
      if(count>0){
            return true;
    }
        
}
if(logOutButton){
    logOutButton.addEventListener("click",function(){
    window.location="index.html";
})
}

if(loginButton){
    document.addEventListener("keyup",function(e){
        if(e.key=="Enter"){
            signUp();
        }
    })
}
if(signButton){
    document.addEventListener("keyup",function(e){
        if(e.key=="Enter"){
            signIn();
        }
    })
}
