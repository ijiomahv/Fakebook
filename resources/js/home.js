import './bootstrap';
let authid =document.querySelector('meta[name="id"]').getAttribute('content')
let greeting = document.querySelector('.greeting');
let post = document.querySelector('.post');
let postlist = document.querySelector('.postlist');
let createPost = document.querySelector('.createpost');
let back = document.querySelector('.back');
let desc = document.querySelector('.description');
let img = document.querySelector('.img');
let submit = document.querySelector('.submit');
let form = document.querySelector('.form');
let com = document.querySelector('.comment');
let backcom = document.querySelector('.backcom');
let commentSection = document.querySelector('.commentSection')
let addcomment = document.querySelector('.addComment')
let sendcomment = document.querySelector('.sendComment')
let newcomment = document.querySelector('.newComment')
let name =document.querySelector('meta[name="username"]').getAttribute('content')
let not = document.querySelector('.notf');
let chatcount = document.querySelector('.chatcount')
console.log(name)

Echo.channel('cha')
.listen(`.notify.${authid}`,(e)=>{
        console.log(e)
})



document.addEventListener('DOMContentLoaded',()=>{
      fetch('/greeting')
      .then(response => response.text())
      .then(data => {})
      .catch(err => console.log(err));
      fetch('/chatcount')
      .then(response => response.text())
      .then(data => {
             let datas = JSON.parse(data);
             datas.forEach(dt=>{
                  chatcount.innerHTML=dt.count;
                  chatcount.id =dt.count
             })
             
              
        })
      .catch(err => console.log(err));
      not.style.display='none'

})

sendcomment.addEventListener('click',()=>{
      let id = com.id;
      let comm =addcomment.value;
      let userData = new Object;
      userData.id = id;
      userData.name =name;
      userData.comment = comm;
      addcomment.value='';
      fetch('/newComt',{
           method:'POST',
           headers:{
             'Content-Type':'application/json',
             'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
     },
           body:JSON.stringify(userData)
      })
      .then(response => response.text())
      .then(data=>{
             console.log(data);
       })
      .catch(err=>console.log()); 
      Echo.channel('chaTwo')
      .listen(`.ComU.${authid}`,(e)=>{
            let datas=e.msg
            console.log(datas)
            let cont = document.createElement('div');
            cont.innerHTML =`
                    <div class='oldercomment'>
                       <p>${datas.name}</p>
                       <small>${datas.content}</small>
                    </div>
                      
                 `;
            newcomment.appendChild(cont);
      })
 
})

Echo.channel('cha')
.listen(`.postFeeds.${authid}` ,(e)=>{
       let datas= e.msg;
       datas.reverse()
       let t='';
       console.log(datas)
       datas.forEach(data=> {

            t +=`<div class="mypost">
                   <p>${data.name}</p>
                   <hr>
                   <small>${data.description}</small>
                   <br>
                    <div class="back-image">
                        <img src="${data.add}"> 
                    </div>
                   <br>
                   <div class="small">
                       <small class='likecount' id =${data.id}>${data.likeCount}</small>
                   </div>
                   <div class="likeandcomt">
                      <button class='likebtn ${data.likeStatus}' id=${data.id}>${data.likeStatus}</button>
                      <button class='commentTwo' id=${data.id} >Comment</button>
                   </div>  
                 </div>
               
            `;

            postlist.innerHTML=t;
            let likebtn = document.querySelectorAll('.likebtn');
            let likecount = document.querySelectorAll('.likecount');
            let comTwo = document.querySelectorAll('.commentTwo');

            comTwo.forEach(el=>{
                  el.addEventListener('click',()=>{
                         com.id=el.id;
                         newcomment.innerHTML='';
                         com.style.display ='block';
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
                                    commentSection.innerHTML='no comment';
                              }else{
                                    let t =''; 
                                    datas.forEach(el=>{
                                         t+=`<div class='oldercomment'>
                                                <p>${el.name}</p>
                                                <small>${el.description}</small> 
                                            </div>
                                            
                                         `;
                                         commentSection.innerHTML=t;
                                    })
                              } 
                        })
                      .catch(err=>console.log());
                 })
            }) 

            backcom.addEventListener('click',()=>{
                  com.style.display='none';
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
})

post.addEventListener('click',()=>{
      createPost.style.display='block';
      document.querySelector('.create-post').style.display='none';
      postlist.style.display='none';
})

back.addEventListener('click',()=>{
      createPost.style.display='none';
      document.querySelector('.create-post').style.display='block';
      postlist.style.display='block';
})

form.addEventListener('submit',(e)=>{
      e.preventDefault();
      let avatar= img.files[0]
      const formdt= new FormData();
      formdt.append("avatar",avatar);
      formdt.append("desc",desc.value);
      desc.value='';
      img.value ='';
      fetch('/createPost',{
            method:'POST',
            headers:{
               'X-CSRF-TOKEN':document.querySelector('meta[name="csrf-token"]').getAttribute('content')
             },
             body:formdt
        })
        .then(response => response.text())
        .then(data => {
            console.log(data);
        })
        .catch(err => console.log(err));
})


Echo.channel('cha')
.listen('pls',(e)=>{
       let countConvert = Number(count);
      let add = countConvert + 1;
      let countConvertwo = add.toString();
      chatcount.innerHTML=countConvertwo;
      chatcount.id = countConvertwo;
})


///////////////////////////////
//////////////////////////////
//////////////////////////////


const DataStorage=(()=>{
      return{
           init:()=>{
               console.log('init')
           }
      }
  })();
  
  const DataFormatter=(()=>{
      return{
           init:()=>{
               console.log('init')
           }
      }
  })();
  
  const UICtrl=(()=>{
      return{
           init:()=>{
               console.log('init')
           }
      }
  })();
  
  const App=((DataFormatter, DataStorage, UICtrl)=>{
        return{
             init:()=>{
                 console.log('init')
             }
        }
  })(DataFormatter, DataStorage, UICtrl);
  
  App.init();