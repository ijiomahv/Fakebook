import './bootstrap';
let chatRooms = document.querySelector('.chatRooms');
let authid =document.querySelector('meta[name="id"]').getAttribute('content')
let chatcount = document.querySelector('.chatcount')

let usersHere = [];

Echo.join('ch')
.here((users)=>{
usersHere=users
   console.log(usersHere);
})
   .joining((user)=>{
       usersHere.push(user)
       console.log(user)
   })
    .leaving(user=>{
        usersHere = usersHere.filter(u => u.id !== user.id)
 })

///////////////////////////////
//////////////////////////////
//////////////////////////////


const DataStorage=(()=>{
    const getChatroomsData= async ()=>{
        try {
            const response = await fetch('/p');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const getgreetingData= async ()=>{
        try {
            const response = await fetch('/greeting');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }
    
    const getnotificationData= async ()=>{
        try {
            const response = await fetch('/notificationData');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const getnotificationcountData= async ()=>{
        try {
            const response = await fetch('/notificationCount');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const updateNotstatusData= async ()=>{
        try {
            const response = await fetch('/notificationUpdate');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    return{
         init:()=>{
             console.log('init')
         },
         getChatroom:()=>{
            return getChatroomsData();
         },
         greeting:()=>{
            return getgreetingData();
         },
         getNotification:()=>{
              return getnotificationData();
         },
         getNotificationcount:()=>{
              return getnotificationcountData();
         },
         updateNotstatus:()=>{
              return updateNotstatusData();
         }
    }
})();

const DataFormatter=(()=>{
    let dada =[];
    return{
         init:()=>{
             console.log('init')
         },
    }
})();

const UICtrl=(()=>{
    const UISelectors={
         chatRooms: document.querySelector('.chatRooms'),
         chats: document.querySelector('.chats'),
         chat : document.querySelector('.chat'),
          Home : document.querySelector('.Home'),
          profile : document.querySelector('.profile'),
         homeOpen : document.querySelector('.homeOpen'),
         profileOpen : document.querySelector('.profileOpen'),
         profileOne : document.querySelector('.profileOne'),
        fro : document.querySelector('.friendRequestOpen'),
        friendRequest : document.querySelector('.friendRequet'),
        authid :document.querySelector('meta[name="id"]').getAttribute('content'),
        bt : document.querySelector('.cick'),
        bt2 : document.querySelector('.newCick'),
        nav : document.querySelector('.nav'),
        postlist : document.querySelector('.postlist'),
         notification: document.querySelector('.notf') ,
        realtime : document.querySelector('.realtime'),
       oldnot : document.querySelector('.oldnot'),
       notTwo : document.querySelector('.notifi'), 
       notifiCount : document.querySelector('.notificationCount'),
       chatcount: document.querySelector('.chatcount')
    }
    return{
         init:()=>{
             console.log('init')
         },
         getSelectors:()=>{
            return UISelectors;
         },
         updateChatUI:()=>{
            UISelectors.chat.style.display ='block';
            UISelectors.Home.style.display ='none';
            UISelectors.friendRequest.style.display ='none';
            UISelectors.profileOne.style.display ='none';
            UISelectors.notification.style.display='none'
            UISelectors.bt.classList.add('newCick')
            UISelectors.bt.classList.remove('cick');
            UISelectors.homeOpen.classList.remove('active');
            UISelectors.fro.classList.remove('active')
            UISelectors.bt.classList.add('active');
            UISelectors.notTwo.classList.remove('active')
            UISelectors.profileOpen.classList.remove('active')
         },
         chatComponent:(datas)=>{
            let t ='';
            datas.forEach(data => {
                t += `
                   <div class ='chatsTwo' data-id =${data.id} id=${data.id}>
                         <p id=${data.id} class='n'>${data.name}</p>
                         <p class ='msgCount' data-id=${data.id} id=${data.id}>${data.count}</p>
                         <p class='lastMsg' data-id=${data.id} id=${data.id}>${data.last_msg}</p>
                   </div>     
                `;
        
            });
            UISelectors.chatRooms.innerHTML=t;
         },
         notLoad:()=>{
              document.addEventListener('DOMContentLoaded',()=>{
                     DataStorage.getNotification().then(result=>{
                        let results = JSON.parse(result);
                        let t='';
                        results.forEach(data=>{
                           t += `
                               <p class=${data.status}>${data.content}</p>
                           `;
                        })
                         UISelectors.oldnot.innerHTML=t;
                     })
                     DataStorage.getNotificationcount().then(result=>{
                        UISelectors.notifiCount.innerHTML=result
                        let data = result.toString()
                        UISelectors.notifiCount.id = data;
                     })
              })
         }
    }
})();

const App=((DataFormatter, DataStorage, UICtrl)=>{
    const Selectors =UICtrl.getSelectors();
    //event functions
    const LoadEvent =()=>{
           UICtrl.notLoad() 
           Selectors.bt.addEventListener('click',openChat)
           Selectors.homeOpen.addEventListener('click',openHome)
           Selectors.fro.addEventListener('click',openfro)
           Selectors.notTwo.addEventListener('click',openNot);
    }

    //open chats function
    function openChat(){
        if (Selectors.bt.classList.contains('cick')) {
            UICtrl.updateChatUI();
            DataStorage.getChatroom().then(result=>{console.log(result)})
         } 
    }

    //open home page
    function openHome(){
        Selectors.chat.style.display ='none';
        Selectors.Home.style.display ='block';
        Selectors.friendRequest.style.display ='none';
        Selectors.profileOne.style.display ='none';
        Selectors.notification.style.display='none';
        Selectors.bt.classList.add('cick')
        Selectors.bt.classList.remove('newCick');
        Selectors.homeOpen.classList.add('active');
        Selectors.fro.classList.remove('active')
        Selectors.bt.classList.remove('active');
        Selectors.notTwo.classList.remove('active')
        Selectors.profileOpen.classList.remove('active')
        DataStorage.greeting().then(result=>{})
      
    }

    function openfro(){
        Selectors.chat.style.display ='none';
        Selectors.Home.style.display ='none';
        Selectors.friendRequest.style.display ='block';
        Selectors.profileOne.style.display ='none';
        Selectors.notification.style.display ='none';
        Selectors.bt.classList.add('cick')
        Selectors.bt.classList.remove('newCick');
        Selectors.homeOpen.classList.remove('active');
        Selectors.fro.classList.add('active')
        Selectors.bt.classList.remove('active');
        Selectors.notTwo.classList.remove('active')
        Selectors.profileOpen.classList.remove('active')
    }

    function openNot(){
        Selectors.notification.style.display='block';
        Selectors.chat.style.display ='none';
        Selectors.Home.style.display ='none';
        Selectors.friendRequest.style.display ='none';
        Selectors.profileOne.style.display ='none';
        Selectors.bt.classList.add('cick')
        Selectors.bt.classList.remove('newCick');
        Selectors.homeOpen.classList.remove('active');
        Selectors.fro.classList.remove('active')
        Selectors.bt.classList.remove('active');
        Selectors.notTwo.classList.add('active')
        Selectors.profileOpen.classList.remove('active')
        let notifm= document.querySelectorAll('.unread');
        notifm.forEach(not=>{
              not.classList.remove('unread');
              not.classList.add('read');
        })
        DataStorage.updateNotstatus().then(result=>{
             console.log(result);
        })
        Selectors.notifiCount.innerHTML='0';
        Selectors.notifiCount.id='0';
    }

 

      return{
           init:()=>{
               console.log('init')
               LoadEvent();
           }
      }
})(DataFormatter, DataStorage, UICtrl);




Echo.private('chatter.' + authid)
.listen('two',(e)=>{
       let datas = e.msg;
       let t='';
       datas.forEach(data=>{
      
          t += `
           <div class ='chatsTwo' data-id =${data.id} id=${data.id}>
              <p id=${data.id} class='n'>${data.name}</p>
              <p class ='msgCount' data-id=${data.id} id=${data.id}>${data.count}</p>
              <p class='lastMsg' data-id=${data.id} id=${data.id}>${data.last_msg}</p>
           </div>     
          `;
       })
        chatRooms.innerHTML =t;
        let ct = document.querySelectorAll('.chatsTwo')
        ct.forEach(t=>{
                  let ids = t.id
                  let child =t.children
                  let conName= child[0]
                  let unread_count = child[1];
                  let newmsg = child[2];
                  
               Echo.channel('cha')
                  .listen('pls',(e)=>{
                      let datas = e.msg
                      let id = datas.chatid;
                     
                      if(ids == id){
                         unread_count.innerHTML=datas.unread_count;
                        newmsg.innerHTML=datas.last_message;
                      }else{
                           console.log('didnt find it')
                      }
                      console.log(datas) 
                 })
                t.addEventListener('click',(e)=>{
                      let id =e.target.id;
                    
                      window.location.href=`/newchat/${id}`;
                })
        })

     })




App.init();

 

  
    