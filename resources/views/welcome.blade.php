<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
        <title>Laravel</title>
        @vite('resources/js/welcome.js')
        @vite('resources/css/style.css')
    </head>
     <body>
         <form>
            <input type="text" placeholder="NAME" class="name">
            <br>
            <input type="email" placeholder="EMAIL" class="email">
            <br>
            <input type="password" placeholder="PASSWORD" class="password">
            <br>
            <button class="registerBtn" data-login-url ="{{route('login')}}">REGISTER</button>
         </form>
    </body>
</html>
