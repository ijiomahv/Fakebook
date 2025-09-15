<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta name="id" content="{{auth()->id()}}">
        <meta name="username" content={{auth()->user()->name}}>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
        <title>Laravel</title>
        @vite('resources/js/home.js')
        @vite('resources/js/chat.js')
        @vite('resources/js/friend.js')
        @vite('resources/js/profile.js')
        @vite('resources/js/notification.js')
        @vite('resources/css/style.css')
    </head>
<body>

    <div class="nav">
        <h1>Fakebook</h1>
        <div class="nav-two">
            <ul>
                <li class="homeOpen active">Home</li>
                <li class="friendRequestOpen"><p>Friend</p><small class="friendRequestcount" id="0">0</small></li>
                <li class="cick"><p>Chat</p> <small class="chatcount" id="0">0</small> </li>
                <li class="profileOpen">Profile</li>
                <li class="notifi"><p>Notification</p><small class="notificationCount" id="0">0</small></li>
                <li class="search">Search</li>
            </ul>
        </div>
    </div>
   
    <div class="sectioner">
       <div class="create-post">
          <button class="post">what's on your mind</button>
       </div>
       <div class="comment" id='0' style="display: none; border:1px solid black">
           <button class="backcom">back</button>
           <div class="innercomment">
              <div class="newComment"></div>
              <div class="commentSection"></div>
           </div>
           <input type="text" class="addComment">
           <button class="sendComment">Comt</button>
       </div>
        <div class="Home" style="display: block; position:relative">
           
             <div class="createpost" style="display: none">
                <button class="back"><-</button>
                <form action="" class="form"  enctype='multipart/form-data'>
                    <textarea name="" id="" cols="30" rows="10" class="description"></textarea>
                    <input type="file" class="img">
                    <input type="submit" class="submit"/>
                </form>
             </div>
             <div class="postlist">LOADIND FEED...</div>
       
        </div>
      
        <div class="friendRequet" style='display:none'>
            <p>friendRequet</p>
            <div class="pending">
    
            </div>
            <br>
            <br>
            <div class="request">
        
            </div>
            <div class="newRequest">
                
            </div>
            <hr>
            <br>
            <div class="friends">
        
            </div>
        </div>
        
        <div class="chat" style="display: none">
            <p>chats</p>
            <div class="chatRooms">
                loading...
            </div>
            <div class="chats">
                
            </div>
        </div>
      
        <div class="profileOne">
            <div class="profile" style="display: none">
                <p class="name">Loading...</p>
                <img src="" alt="profilepic" class="profilePicture" style="width:50px;height:50px">
                <p class="descriptionB"></p>
                <p class="friendsCount">0</p>
                <button class="setting">SETTING</button>
                <button class="logout" data-logout-url ="{{route('login')}}">LOGOUT</button>
                <div class="postedd">
                    EMPTY
                </div>
            </div>
            <div class="settingTwo" style="display: none">
                <button class="close">X</button>
                <h3>EDIT EMAIL</h3>
                <input type="email" placeholder="NEW EMAIL" class="newemail">
                <input type="password" placeholder="PASSWORD" class="passwordemail">
                <button class="submitEmail">SUBMIT</button>
                <br>
                <h3>EDIT NAME</h3>
                <input type="text" placeholder="NAME" class="newname">
                <input type="password" placeholder="PASSWORD" class="passwordname">
                <button class="submitName">SUBMIT</button>
                <br>
                <h3>EDIT PASSWORD</h3>
                <input type="password" placeholder="NEWPASSWORD" class="passwordnew">
                <input type="password" placeholder="PASSWORD" class="passwordold">
                <button class="submitPassword">SUBMIT</button>
                <br>
                <h3>EDIT DESCRIPTION</h3>
                <input type="text" placeholder="DESCRIPTION" class="descriptionnew">
                 <button class="submitDescription">SUBMIT</button>
                 <h3>UPLOAD PROFILEPICTURE</h3>
                 <form action="" enctype="multipart/form-data">
                    <input type="file" name="" class="avatar">
                    <button class="changeProfile">UploadProfile</button>
                </form>
            </div>    
        </div>
    
        <div class="notf">
            <div class="realtime"></div>
            <div class="oldnot"> no notification</div> 
        </div>
    </div>
  
</body>
</html>