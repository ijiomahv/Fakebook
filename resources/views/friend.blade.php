<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <title>Laravel</title>
        @vite('resources/js/friend.js')
    </head>
<body>
    <div class="pending">

    </div>
    <br>
    <br>
    <div class="request">

    </div>
    <hr>
    <br>
    <div class="friends">

    </div>
</body>
</html>