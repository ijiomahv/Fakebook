import './bootstrap';
let realtime = document.querySelector('.realtime')
let oldnot = document.querySelector('.oldnot')
let authid =document.querySelector('meta[name="id"]').getAttribute('content');
let notificount =document.querySelector('.notificationCount');


Echo.channel('cha')
.listen(`.notify.${authid}`,(e)=>{
        console.log(e)
        let data = e.msg;
        let cont = document.createElement('div');
        cont.classList.add('unread')
        cont.innerHTML =`
                      <p>${data}</p>
                 `;
       realtime.appendChild(cont);
       let count= notificount.id;
       let convert = Number(count)
       let added = convert + 1;
       let convertBack = added.toString()
       notificount.innerHTML=convertBack
       notificount.id=convertBack

})