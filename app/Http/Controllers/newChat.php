<?php

namespace App\Http\Controllers;

use App\Events\taba;
use App\Models\Chat;
use App\Events\roomTwo;
use Illuminate\Http\Request;

class newChat extends Controller
{
    public function index($id){
        
        return view('newchat',['id'=>$id]); 
    }

    public function update(){
        try {
        $id= auth()->id();
        $chatReceiver = Chat::where('receiver_id',$id)->get();
        $chatSender = Chat::where('sender_id',$id)->get();
        foreach ($chatReceiver as $chat) {
             $chat->update([
                'receiverStatus' => 'notActive',
             ]);
        }

        foreach ($chatSender as $chat) {
            $chat->update([
               'senderStatus' => 'notActive',
            ]);
         }
        return 'goooal';
        } catch (\Throwable $th) {
           return $th;
        }
        
    }
}
