<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">
        <meta name='id' content={{$id}}>
        <meta name='authid' content={{auth()->id()}}>
        <meta name='name' content={{auth()->user()->name}}>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
        <title>Laravel</title>
        @vite('resources/js/newchat.js')
        @vite('resources/css/style.css')
    </head>
<body>
      <button class="back">Back</button>
      <div class="oldmessage">
   
      </div>
      <div class="newmessage">

      </div>
      <small class="typingIndicator"></small>
      <input type="text" class="send">
      <button class="sendBtn">SEND</button>
  </body>
</html>
