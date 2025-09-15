<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <title>Laravel</title>
        @vite('resources/js/login.js')
    </head>
<body>
      <input type="email" class="email">
      <br>
      <input type="password" class="password">
      <br>
      <button class="login" data-home-url="{{route('home')}}">LOGIN</button>
</body>
</html>