<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <title>Laravel</title>
        @vite('resources/js/profile.js')
    </head>
<body>
    <div class="profile">
        <p class="name"></p>
        <img src="" alt="profilepic" class="profilePicture">
        <p class="description"></p>
        <p class="friendsCount">0</p>
        <button class="setting">SETTING</button>
        <button class="logout" data-logout-url ="{{route('login')}}">LOGOUT</button>
        <div class="post">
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
</body>
</html>