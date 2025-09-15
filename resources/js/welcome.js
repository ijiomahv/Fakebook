import './bootstrap';

let username = document.querySelector('.name');
let email = document.querySelector('.email');
let password = document.querySelector('.password');
let btn = document.querySelector('.registerBtn');
let userData = new Object();


btn.addEventListener('click',(e)=>{
    e.preventDefault();
    let url =e.target.dataset.loginUrl;
    if (username.value === '') {
        console.log('enter username');
    }else if(email.value === ''){
        console.log('enter email')
    }else if(password.value === ''){
        console.log('enter password') 
    }else{
        console.log('thank you');
        let name = username.value;
        let emailTwo = email.value;
        let passwordTwo = password.value;
        
        userData.name =name;
        userData.email = emailTwo;
        userData.password = passwordTwo;
        
        fetch('/RegistrationServer',{
            method:'POST',
            headers:{
               'Content-Type':'application/json',
               'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
             },
             body:JSON.stringify(userData)
        })
        .then(response => response.text())
        .then(data=>{
            if(data === 'true'){
                console.log('done');
                window.location.href= url;
            }else{
                console.log('user exist')
            }
          })
        .catch(err=>console.log('user exist2'));
    }
});