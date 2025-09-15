let cont1= document.querySelector('.pending');
let cont2= document.querySelector('.friends');
let cont3 = document.querySelector('.request');
let authid =document.querySelector('meta[name="id"]').getAttribute('content')
let newRequest = document.querySelector('.newRequest');
let friendRequestcount = document.querySelector('.friendRequestcount');


document.addEventListener('DOMContentLoaded',()=>{
    fetch('/friendRequest')
    .then(response=>response.text())
    .then(data=>{
        let parsed= JSON.parse(data);
         let t='';
         parsed.forEach(el=> {
            t +=`
            <div id = ${el.id} class="list">
                 <p>${el.name}</p>
                 <button data-id=${el.id} class='accept' id=${el.id}>ACCEPT</button>
                 <button data-id=${el.id} class='decline' id=${el.id}>DECLINE</button> 
            </div>    
           `
         });
         cont1.innerHTML=t;
         let btnA = document.querySelectorAll('.accept');
         let btnD= document.querySelectorAll('.decline');
                  
         let num=btnA.length
         let numConvert = num.toString();
         friendRequestcount.innerHTML=numConvert;
         friendRequestcount.id=numConvert;


         btnA.forEach(btn=>{
             btn.addEventListener('click',(e)=>{
                 if (btn.classList.contains('accepted')) {
                     console.log('you have already accepted the friend request')
                 } else {
                 let id = e.target.dataset.id;
                 let userData = new Object();
                 userData.id= id;
                 fetch('/btnA',{
                  method:'POST',
                  headers:{
                      'Content-Type':'application/json',
                      'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                  },
                  body:JSON.stringify(userData),
                 })
                 .then(response=>response.text())
                 .then((data)=>{
                     btn.innerHTML='accepted';
                     btn.classList.remove('accept');
                     btn.classList.add('accepted');
                     let count = friendRequestcount.id;
                     let conCount = Number(count);
                     let sub = conCount - 1;
                     let conCountwo = sub.toString();
                     friendRequestcount.innerHTML=conCountwo;
                     friendRequestcount.id = conCountwo;
                     btnD.forEach(btn=>{
                        if(btn.id === id){
                            btn.style.display ='none';
                        }
                      })
                  })
                 .catch(err=>console.log(err));
                 } 
            })
         })
/************************/
         btnD.forEach(btn=>{
              btn.addEventListener('click',(e)=>{
                  if (btn.classList.contains('declined')) {
                       console.log('you have already declined');
                  } else {
                    let id = e.target.dataset.id;
                    let userData = new Object();
                    userData.id =id
                    fetch('/btnD',{
                      method:'POST',
                      headers:{
                          'Content-Type':'application/json',
                          'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                      },
                      body:JSON.stringify(userData),
                   })
                   .then(response=>response.text())
                   .then((data)=>{
                         btn.innerHTML= 'declined';
                         btn.classList.remove('decline');
                         btn.classList.add('declined');
                         let count = friendRequestcount.id;
                         let conCount = Number(count);
                         let sub = conCount - 1;
                         let conCountwo = sub.toString();
                         friendRequestcount.innerHTML=conCountwo;
                         friendRequestcount.id = conCountwo;
                         btnA.forEach(btn=>{
                          if(btn.id === id){
                              btn.style.display ='none';
                          }
                      })
                   })
                   .catch(err=>console.log(err));
                  }  
              })
         })
      })
     .catch(err=>console.log(err));     
  ////////////////////////////
     fetch('/pendingRequest')
     .then(response=>response.text())
     .then((data)=>{
           let datas = JSON.parse(data);
           let t ='';
           datas.forEach(data=>{
               t+=`
                  <p>${data.name}</p>
                  <p>pending...<p>
              `;  
           })
           cont3.innerHTML=t;
        })
     .catch(err=>console.log(err));
/////////////////////////////
     fetch('/nonfriendList')
     .then(response=>response.text())
     .then(data=>{
          let parsed= JSON.parse(data);
          let t='';
          parsed.forEach(el=> {
              t +=`
                <p>${el.name}</p>
                <button data-id=${el.id} class='yes'>ADD</button>   
              `
          });

          cont2.innerHTML=t;
          let btns = document.querySelectorAll('.yes');
          btns.forEach(btn=>{
                btn.addEventListener('click',(e)=>{
                    if (btn.classList.contains('yesed')) {
                        console.log('you have already sent a friend request')
                    } else {
                    let userData = new Object();
                    let id =e.target.dataset.id;
                    userData.receiverid= id;
                    fetch('/Addfriend',{
                      method:'POST',
                      headers:{
                          'Content-Type':'application/json',
                          'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                      },
                      body:JSON.stringify(userData),
                   })
                   .then(response=>response.text())
                   .then((data)=>{
                       console.log(data)
                       btn.innerHTML='pending...';
                       btn.classList.remove('yes')
                       btn.classList.add('yesed')
                   })
                   .catch(err=>console.log(err));
                    }
                })
          })      
          
        }
      )
     .catch(err=>console.log(err));
})

Echo.channel('cha')
.listen(`.notUpdate.${authid}`,(e)=>{
     let requests = e.msg;
     console.log(requests)
     let cont = document.createElement('div');
     cont.classList.add('unread')
     cont.innerHTML =`
                     <div id =${requests.id}>
                        <p>${requests.request}</p>
                        <button data-id=${requests.id} class='acceptTwo' id=${requests.id}>ACCEPT</button>
                        <button data-id=${requests.id} class='declineTwo' id=${requests.id}>DECLINE</button>   
                     </div>    
                 `;
     newRequest.appendChild(cont);
     let count =friendRequestcount.id;
     let numTwo = Number(count);
     let add = numTwo + 1;
     let numConvertwo = add.toString();
     friendRequestcount.innerHTML= numConvertwo;
     friendRequestcount.id = numConvertwo;
     let btnATwo = document.querySelectorAll('.acceptTwo');
     let btnDTwo= document.querySelectorAll('.declineTwo');
     
    
     btnATwo.forEach(btn=>{
        btn.addEventListener('click',(e)=>{
            if (btn.classList.contains('acceptedTwo')) {
                console.log('you have already accepted')
            } else {
            let id = e.target.dataset.id;
            let userData = new Object();
            userData.id= id;
            fetch('/btnA',{
             method:'POST',
             headers:{
                 'Content-Type':'application/json',
                 'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
             },
             body:JSON.stringify(userData),
            })
            .then(response=>response.text())
            .then((data)=>{
                btn.innerHTML='accepted';
                btn.classList.remove('acceptTwo');
                btn.classList.add('acceptedTwo');
                let count = friendRequestcount.id;
                let conCount = Number(count);
                let sub = conCount - 1;
                let conCountwo = sub.toString();
                friendRequestcount.innerHTML=conCountwo;
                friendRequestcount.id = conCountwo;
                btnDTwo.forEach(btn=>{
                   if(btn.id === id){
                       btn.style.display ='none';
                   }
               })
             })
             .catch(err=>console.log(err));
            }
          })
     }) 

     btnDTwo.forEach(btn=>{
        btn.addEventListener('click',(e)=>{
            if (btn.classList.contains('declinedTwo')) {
                console.log('you have already declined'); 
            } else {
                let id = e.target.dataset.id;
                let userData = new Object();
                userData.id =id
                fetch('/btnD',{
                   method:'POST',
                   headers:{
                     'Content-Type':'application/json',
                     'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                  },
                  body:JSON.stringify(userData),
               })
               .then(response=>response.text())
               .then((data)=>{
                    btn.innerHTML= 'declined';
                    btn.classList.remove('declineTwo')
                    btn.classList.add('declinedTwo')
                    let count = friendRequestcount.id;
                    let conCount = Number(count);
                    let sub = conCount - 1;
                    let conCountwo = sub.toString();
                    friendRequestcount.innerHTML=conCountwo;
                    friendRequestcount.id = conCountwo;
                    btnATwo.forEach(btn=>{
                     if(btn.id === id){
                         btn.style.display ='none';
                    }
                })
             })
              .catch(err=>console.log(err));  
            }
        })
     })
})