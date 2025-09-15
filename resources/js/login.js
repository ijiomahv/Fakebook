let email = document.querySelector('.email');
let password = document.querySelector('.password');
let btn = document.querySelector('.login');
let userData = new Object();


btn.addEventListener('click',(e)=>{
    let url =e.target.dataset.homeUrl;
    if(email.value === ''){
        console.log('enter email')
    }else if(password.value === ''){
        console.log('enter password')
    }else{
        let emailTwo = email.value;
        let passwordTwo = password.value;

        userData.email = emailTwo;
        userData.password = passwordTwo;

        fetch('/loginServer',{
            method:'POST',
            headers:{
               'Content-Type':'application/json',
               'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
             },
             body:JSON.stringify(userData)
        })
        .then(response => response.text())
        .then(data=>{
            if(data === 'false'){
                 console.log('invalid credentials');
            }else{
                console.log('done');
                window.location.href= url;
            }
          })
        .catch(err=>console.log('user exist2'));
    }
})