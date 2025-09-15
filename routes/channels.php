<?php

use App\Models\Chat;
use App\Models\User;
use App\Models\Friendone;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('chat.{id}', function (User $user, $id) {
    if((int) $user->id === (int) $id){
       return true;
    }
    return false;
});

/*Broadcast::channel('chat.{userId}', function ($user, $userId) {
    return (int) $user->id === (int) $id;     
});*/

Broadcast::channel('cha', function (){

});

Broadcast::channel('chaTwo', function (){

});

Broadcast::channel('chaThree', function (){

});

Broadcast::channel('ch', function (User $user) {
      return $user;
  }); 

Broadcast::channel('chatter.{id}', function (User $user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('chatterTwo.{id}', function (User $user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('chatterThree', function (User $user) {
    return true;
});


 Broadcast::channel('chatroom.{id}', function (User $user, $id) {
        $user_id = auth()->id();
        $chat = Chat::find($id);
        $chatReceiver = $chat->receiver_id;
        $chatSender = $chat->sender_id;
        if($chatReceiver == $user_id || $chatSender == $user_id){
             return true;
        }
});


Broadcast::channel('chatroomTwo.{id}', function (User $user, $id) {
    $user_id = auth()->id();
    $chat = Chat::find($id);
    $chatReceiver = $chat->receiver_id;
    $chatSender = $chat->sender_id;
    if($chatReceiver == $user_id || $chatSender == $user_id){
         return true;
    }
});

Broadcast::channel('chatroomThree.{id}', function (User $user, $id) {
    $user_id = auth()->id();
    $chat = Chat::find($id);
    $chatReceiver = $chat->receiver_id;
    $chatSender = $chat->sender_id;
    if($chatReceiver == $user_id || $chatSender == $user_id){
         return true;
    }
});