import './bootstrap';
let oldmsg = document.querySelector('.oldmessage')
let newMsg = document.querySelector('.newmessage')
let sendBtn = document.querySelector('.sendBtn')
let send = document.querySelector('.send')
let id= document.querySelector('meta[name="id"]').getAttribute('content')
let authid= document.querySelector('meta[name="authid"]').getAttribute('content')
let back = document.querySelector('.back');
let typingIndicator = document.querySelector('.typingIndicator');
let name =document.querySelector('meta[name="name"]').getAttribute('content')
let timeout =null;
const chan = Echo.private(`chatterThree`)

chan.listenForWhisper('tying',(ev)=>{
  typingIndicator.textContent=`Friend is typing..`
  timeout = setTimeout(()=>{
      typingIndicator.textContent='';
       clearTimeout(timeout)
  },2000)

})

send.addEventListener('input',()=>{
  chan.whisper('tying',{
    status:'user tying...'
   })
 })

document.addEventListener('DOMContentLoaded',(e)=>{
     let userData = new Object();
     userData.chatid=id;
     fetch('/chatMessages',{
        method:'POST',
        headers:{
           'Content-Type':'application/json', 
           'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
         },
         body:JSON.stringify(userData)  
       })
     .then(response => response.text())
     .then(data=> {
        let datas = JSON.parse(data)
        let datastwo = datas.reverse();
        let t ='';
        datastwo.forEach(data=>{
            t+=`
               <div>
                   <p>${data.name}</p>
                   <img src=${data.profile} alt='avatar'>
                   <p>${data.chat}<p>
                   <small>${data.time}</small>
                   <p>${data.status}</p>
               </div>
            `; 
        })
        oldmsg.innerHTML=t;
      
     })
     .catch(err=> console.log(err))
})



sendBtn.addEventListener('click',()=>{
    let userDataTwo = new Object()
    let newmessage = send.value;
    userDataTwo.message = newmessage;
    userDataTwo.chatid = id; 
    send.value='';
    if(userDataTwo.message == ''){
         console.log('enter mesage')
    }else{
        fetch('/sentMessages',{
            method:'POST',
            headers:{
               'Content-Type':'application/json', 
               'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
             },
             body:JSON.stringify(userDataTwo)  
           })
           .then(response => response.text())
           .then(data=> {
               console.log(data)
             })
            .catch(err => console.log(err));
    }
    

})



Echo.private('chatroom.' + id)
.listen('instantmessage',(e)=>{
     console.log(e.msg)
     let datas=e.msg[0]
     let t='';
     let cont = document.createElement('div');
     cont.innerHTML =`
               <p>${datas.name}</p>
               <img src=${datas.profile} alt='avatar'>
               <p>${datas.chat}<p>
               <small>${datas.time}</small>
               <p>${datas.status}</p>
             
          `;
     newMsg.appendChild(cont);
     
})


back.addEventListener('click',(e)=>{
     let userDataThree = new Object()
    userDataThree.chatid = id;
    fetch('/close',{
         method:'POST',
         headers:{
                'Content-Type':'application/json', 
                'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
         },
                body:JSON.stringify(userDataThree)  
         })
         .then(response => response.text())
         .then(data=> {
                if(data == 'done'){
                    window.location.href='/Home';
                }
          })
         .catch(err => console.log(err)); 
})

document.addEventListener('visibilitychange',()=>{

  
})




