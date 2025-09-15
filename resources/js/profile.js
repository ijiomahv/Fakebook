import './bootstrap';
////////////////_///////////////////
/////////////////////////////////////
//////////////////////////////////////

/*DataStorage and retrieval*/
const DataStorage =(()=>{
    const fetchUsersData= async ()=>{
        try {
            const response = await fetch('/profileServer');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const updateUsersDataname= async (data)=>{
        try {
            const response = await fetch('/nameUpdator',{
                method:'POST',
                headers:{
                   'Content-Type':'application/json',
                   'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                 },
                 body:JSON.stringify(data)
            });
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const updateUsersDataemail= async (data)=>{
        try {
            const response = await fetch('/emailUpdator',{
                method:'POST',
                headers:{
                   'Content-Type':'application/json',
                   'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                 },
                 body:JSON.stringify(data)
            });
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const updateUsersDatadescription= async (data)=>{
        try {
            const response = await fetch('/descriptionUpdator',{
                method:'POST',
                headers:{
                   'Content-Type':'application/json',
                   'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                 },
                 body:JSON.stringify(data)
            });
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const updateUsersDatapassword= async (data)=>{
        try {
            const response = await fetch('/passwordUpdator',{
                method:'POST',
                headers:{
                   'Content-Type':'application/json',
                   'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                 },
                 body:JSON.stringify(data)
            });
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }
    
    const updateUsersDataprofile= async (data)=>{
        try {
            const response = await fetch('/imageUpdator',{
                method:'POST',
                headers:{
                   'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                 },
                 body:data
            });
            const result = await response.blob();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const fetchUsersDataposts= async (data)=>{
        try {
            const response = await fetch('/userPosts');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    const fetchFriendsDatacount= async (data)=>{
        try {
            const response = await fetch('/friendsCount');
            const result = await response.text();
            return result;
        } catch (error) {
            console.error(error);
        }
    }

    return{
        message:()=>{
            console.log('DataFormater initiazilized..')
        },
        getProfiledata:()=>{
            return fetchUsersData();
        },
        getFriendscount:()=>{
            return fetchFriendsDatacount();
        },
        getUserposts:()=>{
            return fetchUsersDataposts();
        },
        updateUsername:(data)=>{
            return updateUsersDataname(data);
        },
        updateUseremail:(data)=>{
            return updateUsersDataemail(data);
        },
        updateUserdesc:(data)=>{
            return updateUsersDatadescription(data);
        },
        updateUserpassword:(data)=>{
            return updateUsersDatapassword(data);
        },
        updateUserprofile:(data)=>{
            return updateUsersDataprofile(data);
        },
    };
}
)();



//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*Constructor*/
const DataFormater =(()=>{

    return{
        message:()=>{
            console.log('DataFormater initiazilized..')
        },
        constructName:(name,password)=>{
             let userData = new Object();
             userData.newname = name;
             userData.passwordname = password;
             return userData; 
        },
        constructEmail:(name,password)=>{
            let userData = new Object();
            userData.newemail = name;
            userData.passwordemail = password;
            return userData; 
       },
       constructDescription:(name)=>{
        let userData = new Object();
        userData.desc = name;
        return userData; 
       },
       constructPassword:(newpassword,oldpassword)=>{
        let userData = new Object();
        userData.passwordnew = newpassword;
        userData.passwordold = oldpassword;
        return userData; 
       },
       constructProfile:(data)=>{
           const formdt= new FormData();
           formdt.append("avatar",data);
           return formdt;
       }
    };
}
)();


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*UI Controller*/
const UICtrl =(()=>{

    const UISelectors={     
        profile : document.querySelector('.profile'),
        profileOpen : document.querySelector('.profileOpen'),
        username : document.querySelector('.name'),
        profilePicture : document.querySelector('.profilePicture'),
        changeProfile : document.querySelector('.changeProfile'),
        description : document.querySelector('.descriptionB'),
        friendsCount : document.querySelector('.friendsCount'),
        setting : document.querySelector('.setting'),
        post : document.querySelector('.postedd'),
        settingTwo : document.querySelector('.settingTwo'),
        newemail : document.querySelector('.newemail'),
        passwordemail : document.querySelector('.passwordemail'),
        newname : document.querySelector('.newname'),
        com: document.querySelector('.comment'),
        newcomment: document.querySelector('.newComment'),
        commentSection:document.querySelector('.commentSection'),
        backcom: document.querySelector('.backcom'),
        addComment: document.querySelector('.addComment'),
        sendComment:document.querySelector('.sendComment'),
        passwordname : document.querySelector('.passwordname'),
        descriptionnew : document.querySelector('.descriptionnew'),
        passwordnew : document.querySelector('.passwordnew'),
        passwordold : document.querySelector('.passwordold'),
        submitName : document.querySelector('.submitName'),
        submitEmail : document.querySelector('.submitEmail'),
        submitPassword : document.querySelector('.submitPassword'),
        submitDescription : document.querySelector('.submitDescription'),
        close : document.querySelector('.close'),
        avatar : document.querySelector('.avatar'),
        btn : document.querySelector('.logout'),
        profileOne : document.querySelector('.profileOne'),
        profile : document.querySelector('.profile'),
        OutsideElements:{
            chat : document.querySelector('.chat'),
            Home : document.querySelector('.Home'),
            friendRequest : document.querySelector('.friendRequet'),
            fro:document.querySelector('.friendRequestOpen'),
            homeOpen:document.querySelector('.homeOpen'),
            notTwo:document.querySelector('.notifi'),
            bt : document.querySelector('.cick'),
            bt2 : document.querySelector('.newCick'),
            authid :document.querySelector('meta[name="id"]').getAttribute('content'),
            notification: document.querySelector('.notf') ,
        } 
    }

    return {
        messge:()=>{
           console.log('UICtrl initiazilized..')
        },
        getSelectors:()=>{
            return UISelectors;
        },
        profileComponent:(data)=>{
            UISelectors.username.innerHTML= data.name;
            UISelectors.profilePicture.src = data.avatar;
            if(data.description === null){
                UISelectors.description.innerHTML=`<small>no description :)</small>`;
            }else{
                UISelectors.description.innerHTML=data.description; 
            }
         },
         updateName:(data)=>{
            UISelectors.username.innerHTML= data;
         },
         updateDesc:(data)=>{
            UISelectors.description.innerHTML=data; 
         },
         updateProfile:(data)=>{
            UISelectors.profilePicture.src = data; 
         },
         friendcountComponent:(data)=>{
             UISelectors.friendsCount.innerHTML = data;
         },
         userpostComponent:(datas)=>{
            datas.reverse()
            let t='';
            datas.forEach(data=> {
              t +=`
               <p>${data.name}</p>
               <small>${data.description}</small>
               <br>
               <p>leet see</p>
               <br>
               <small class='likecount' id =${data.id}>${data.likeCount}</small>
                `;
            });
            UISelectors.post.innerHTML=t; 
           },
     }

}
)();


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*App Controller*/
const App =((UICtrl, DataFormater, DataStorage)=>{
    const Selectors = UICtrl.getSelectors();

    //event function
    const LoadEvent=()=>{
        document.addEventListener('DOMContentLoaded',settingCloseonload());
        Selectors.profileOpen.addEventListener('click',openProfile);
        Selectors.setting.addEventListener('click',openSettings);
        Selectors.close.addEventListener('click',closeSettings);
        Selectors.btn.addEventListener('click',logOut);
        Selectors.submitName.addEventListener('click',editName);
        Selectors.submitEmail.addEventListener('click',editEmail);
        Selectors.submitDescription.addEventListener('click',editdescription);
        Selectors.submitPassword.addEventListener('click',editpassword);
        Selectors.changeProfile.addEventListener('click',changeProfile)
     }

    //open profile function
    function openProfile(e){
            Selectors.OutsideElements.chat.style.display ='none';
            Selectors.OutsideElements.Home.style.display ='none';
            Selectors.OutsideElements.friendRequest.style.display ='none';
            Selectors.profileOne.style.display ='block';
            Selectors.profile.style.display='block';
            Selectors.OutsideElements.notification.style.display='none';          
            Selectors.OutsideElements.bt.classList.add('cick')
            Selectors.OutsideElements.bt.classList.remove('newCick');
            Selectors.OutsideElements.homeOpen.classList.remove('active');
            Selectors.OutsideElements.fro.classList.remove('active')
            Selectors.OutsideElements.bt.classList.remove('active');
            Selectors.OutsideElements.notTwo.classList.remove('active')
            Selectors.profileOpen.classList.add('active')
            console.log('check')
            DataStorage.getProfiledata().then(data=>{
                let datas = JSON.parse(data);
                UICtrl.profileComponent(datas);
            });
            DataStorage.getFriendscount().then(data=>{
                let datas = JSON.parse(data);
                UICtrl.friendcountComponent(datas);
            });
            DataStorage.getUserposts().then(data=>{
                let datas = JSON.parse(data);
                UICtrl.userpostComponent(datas);
                datas.reverse()
                let t='';
                datas.forEach(data=> {
                  let avatar = data.add
                  let newImage = avatar.replace(/\\/g,'')  
                  t +=`
                  <div class='minipost' id=${data.id}>
                      <p>${data.name}</p>
                      <small>${data.description}</small>
                      <br>
                      <img src="${newImage}" alt="profile.." style="width:50px; height:50px;border:1px solid blue">
                      <br>
                      <small class='likecount' id =${data.id}>${data.likeCount}</small>
                      <button class='likebtn ${data.likeStatus}' id=${data.id}>${data.likeStatus}</button>
                      <br>
                      <button class='commentTwo' id=${data.id} >Comment</button>
                  </div>
                    
                  `;
               });
              Selectors.post.innerHTML=t;
              let likebtn = document.querySelectorAll('.likebtn');
              let likecount = document.querySelectorAll('.likecount');
              let comTwo = document.querySelectorAll('.commentTwo');

              comTwo.forEach(el=>{
                el.addEventListener('click',()=>{
                       Selectors.com.id=el.id;
                       Selectors.newcomment.innerHTML='';
                       Selectors.com.style.display ='block';
                       let commentId = el.id;
                       let userData = new Object;
                       userData.commentId = commentId;
                       fetch('/comtShow',{
                            method:'POST',
                            headers:{
                              'Content-Type':'application/json',
                              'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                      },
                            body:JSON.stringify(userData)
                     })
                     .then(response => response.text())
                     .then(data=>{
                           let datas = JSON.parse(data);
                            if(datas.length == 0){
                                  Selectors.commentSection.innerHTML='no comment';
                            }else{
                                  let t =''; 
                                  datas.forEach(el=>{
                                       t+=`
                                          <p>${el.name}</p>
                                          <small>${el.description}</small> 
                                       `;
                                       Selectors.commentSection.innerHTML=t;
                                  })
                            } 
                      })
                    .catch(err=>console.log());
               })
          }) 

          Selectors.backcom.addEventListener('click',()=>{
                Selectors.com.style.display='none';
          })

          likebtn.forEach(el => {
            el.addEventListener('click',()=>{
                console.log(el.id)
                let userData=new Object()
                let sid = el.id
                let check=el.classList.contains('like')
                Echo.channel('cha')
                .listen('likeU',(e)=>{
                      console.log(e)
                      likecount.forEach(el=>{
                            if(el.id == sid){
                                el.innerHTML = e.msg;
                            }
                      }) 
                })
                if(check){
                   userData.postId = el.id;
                   userData.likeStatus = 'addlike' 
                   fetch('/likeUpdator',{
                         method:'POST',
                         headers:{
                           'Content-Type':'application/json',
                           'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                   },
                         body:JSON.stringify(userData)
                  })
                  .then(response => response.text())
                  .then(data=>{
                          el.classList.remove('like')
                          el.classList.add('liked')
                          console.log(data)
                          el.innerHTML='liked'
                   })
                 .catch(err=>console.log('user exist2'));
                }else{
                   userData.postId = el.id;
                   userData.likeStatus = 'sublike'
                   fetch('/likeUpdator',{
                         method:'POST',
                         headers:{
                           'Content-Type':'application/json',
                           'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                       },
                       body:JSON.stringify(userData)
                   })
                  .then(response => response.text())
                  .then(data=>{
                       el.classList.remove('liked')
                       el.classList.add('like')  
                       console.log(data)  
                       el.innerHTML='like'               
                   })
                 .catch(err=>console.log('user exist2'));
                }
            })
         });

       });
     }
     //close settings when page loads
     function settingCloseonload(){
            Selectors.profileOne.style.display='none'
            Selectors.settingTwo.style.display = 'none';
     }

     //open setting when click
     function openSettings(){
            Selectors.profile.style.display = 'none';
            Selectors.settingTwo.style.display = 'block';
     }

     //close settings when clicked
     function closeSettings(){
            Selectors.profile.style.display = 'block';
            Selectors.settingTwo.style.display = 'none';
     }

     //logOut 
     function logOut(e){
        let url =e.target.dataset.logoutUrl;
        fetch('/logOut')
        .then(response =>response.text())
        .then(data=>{
            if(data === 'done'){
                window.location.href= url;
            }else{
                console.log('error')
            }
        })
        .catch(err => console.log(err))
     }

     //Edit name
     function editName(){
        if(Selectors.newname.value === ''){
            console.log('enter new name')
        }else if(Selectors.passwordname.value === ''){
            console.log('please enter password')
        }else{
             let name = Selectors.newname.value;
             let password = Selectors.passwordname.value;
             Selectors.newname.value='';
             Selectors.passwordname.value ='';
             let data = DataFormater.constructName(name,password);
             const datas = DataStorage.updateUsername(data).then(result=>{
             });
             Echo.channel('cha')
             .listen(`.updateName.${Selectors.OutsideElements.authid}`,(e)=>{
                      let data = e.msg;
                      UICtrl.updateName(data);
             })
        } 
     }

         //Edit email
         function editEmail(){
            if(Selectors.newemail.value === ''){
                console.log('enter new email')
            }else if(Selectors.passwordemail.value === ''){
                console.log('please enter password')
            }else{
                 let name = Selectors.newemail.value;
                 let password = Selectors.passwordemail.value;
                 Selectors.newemail.value='';
                 Selectors.passwordemail.value ='';
                 let data = DataFormater.constructEmail(name,password);
                 const datas = DataStorage.updateUseremail(data).then(result=>{
                 });
            } 
        
         }

              //Edit description
              function editdescription(){
                if(Selectors.descriptionnew.value === ''){
                    console.log('enter new description')
                }else{
                     let name = Selectors.descriptionnew.value;
                     Selectors.descriptionnew.value='';
                     let data = DataFormater.constructDescription(name);
                     const datas = DataStorage.updateUserdesc(data).then(result=>{
                     });
                } 
                Echo.channel('cha')
                .listen(`.updateDesc.${Selectors.OutsideElements.authid}`,(e)=>{
                   let data =e.msg;
                   UICtrl.updateDesc(data); 
                })
             }

          
          //Edit password
         function editpassword(){
            if(Selectors.passwordnew.value === ''){
                console.log('enter new password')
            }else if(Selectors.passwordold.value === ''){
                console.log('please enter old password')
            }else{
                 let newpassword = Selectors.passwordnew.value;
                 let oldpassword = Selectors.passwordold.value;
                 Selectors.passwordnew.value='';
                 Selectors.passwordold.value ='';
                 let data = DataFormater.constructPassword(newpassword ,oldpassword);
                 const datas = DataStorage.updateUserpassword(data).then(result=>{
                 });
            } 
         }  
         
         
         //changeProfile
         function changeProfile(e){
            e.preventDefault();
            let avatarone= Selectors.avatar.files[0]
            const formdt = DataFormater.constructProfile(avatarone)
            const  datas = DataStorage.updateUserprofile(formdt).then(result=>{
            })
            Echo.channel('cha')
            .listen(`.updateProfile.${Selectors.OutsideElements.authid}`,(e)=>{
               let data=e.msg;
               UICtrl.updateProfile(data)
            })
         }

    return {
        init:()=>{
              LoadEvent()
        }
     }
}
)(UICtrl, DataFormater, DataStorage);

App.init();
