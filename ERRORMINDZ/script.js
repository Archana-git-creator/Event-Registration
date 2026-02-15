function opensignup(){
    window.location.href='Signup.html';

}
function opensignin(){
    window.location.href='Signin.html';
}
function signup(){
    const inputname=document.getElementById('name').value;
    const inputemail=document.getElementById('email').value;
    const inputpassword=document.getElementById('password').value;
    if(inputemail === "" || inputpassword === "" || inputname === ""){
        alert("please fill all details!");
        return;
    }
    localStorage.setItem('name',inputname)
    localStorage.setItem('email',inputemail);
    localStorage.setItem('password',inputpassword);
    localStorage.setItem('signedup','true');
    alert('Sign Up sucessfull!');
    window.location.href='Signin.html';
}
function signin(){
    const up=localStorage.getItem('signedup','true');
    if(up !== 'true'){
        alert("You must signed up first");
        window.location.href='Signup.html';
        return;
    }
    
    
    const signinemail=document.getElementById('email').value;
    const signinpassword=document.getElementById('password').value;
    const storedemail=localStorage.getItem('email');
    const storedpassword=localStorage.getItem('password');
    if(signinemail === "" || signinpassword === ""){
        alert("Please fill  all details!");
        return;
    }
    if(signinemail === storedemail && signinpassword === storedpassword){
          localStorage.setItem('signedin','true');
          alert('signedIn succesfull!');
          window.location.href='event.html';

    }
        else{
        alert('Incorrect Email or Password!');
        }
    
    }

function registereduser(){
    const StudentName=document.getElementById('name').value;
    const StudentEmail=document.getElementById('email').value;
    const MobileNumber=document.getElementById('number').value;
    const EventName=document.getElementById('eventname').value;
    const Eventdate=document.getElementById('eventdate').value;
    if(MobileNumber.length !== 10){
        alert("Mobilenumber should be  exactly 10 digits!");
        return;
    }
    if(StudentName === "" || StudentEmail === "" || MobileNumber === "" ){
        alert("Fill all details!");
    }
    
    else{
        alert("Registration Successfull!");
        localStorage.setItem('Name',StudentName);
        localStorage.setItem('Email',StudentEmail);
        localStorage.setItem('MobileNo',MobileNumber);
        localStorage.setItem('Eventname',EventName);
        localStorage.setItem('Eventdate',Eventdate);
        window.location.href='Token.html';
    }
}