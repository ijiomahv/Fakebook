<?php

namespace App\Http\Controllers;

use App\Models\Chat;
use App\Models\User;
use App\Events\notify;
use App\Events\notUpdate;
use App\Models\Friendone;
use Illuminate\Http\Request;
use App\Models\notificationModel;
use Illuminate\Support\Facades\Auth;

class friend  extends Controller
{
    public function index(){
        if(!auth()->id()){
            return view('login');
        }
        return view('friend');
    } 

    public function friendRequest(){
        try {
            $data = Friendone::where('receiver_id',auth()->id())->where('status','pending')->get();
            $h= $data->map(function ($dt){
                   return[
                        'id'=> $dt->id,
                       'name'=> $dt->sender->name,
                   ];
            });
            return $h; 
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function btnA(Request $request){
        try {
            $id = $request->id;
            $data = Friendone::find($id);
            $data->update(['status'=>'accepted']);
            $receiver = $data->receiver_id;
            $sender = $data->sender_id;
            $chat = Chat::create([
               'sender_id'=>$sender,
               'receiver_id' => $receiver,
             ]);
             $nam = auth()->user()->name;
             $notification = $nam .' '. 'accepted your friend request';
             broadcast(new notify($notification,$sender));
             notificationModel::create([
                   'receiver_id' => $sender,
                   'status'=>'unread',
                   'content' => $notification
             ]);
             return $chat;
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function btnD(Request $request){
        $id = $request->id;
        $data = Friendone::find($id);
        $sender = $data->sender_id;
        $nam = auth()->user()->name;
        $notification = $nam .' '. 'declined your friend request';
        broadcast(new notify($notification,$sender));
        $data->delete();
        return $data;
    }

    public function pendingRequest(){
        try {
            $data = Friendone::where('sender_id',auth()->id())->where('status','pending')->get();
            $h= $data->map(function ($dt){
                   return[
                        'id'=> $dt->id,
                       'name'=> $dt->receiver->name,
                   ];
            });
            return $h;
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function nonfriendList(){
        try {
            $userid= Auth::id();
            $users= User::where('id', '!=', auth()->id())->pluck('id')->toArray();
            $array1=Friendone::where('sender_id',auth()->id())->pluck('receiver_id')->toArray();
            $array2=Friendone::where('receiver_id',auth()->id())->pluck('sender_id')->toArray();
            $A=array_merge($array1,$array2);
            $B=array_unique($A); 
            $C= array_diff($users,$B);
            $user2 =User::whereIn('id',$C)->get();
            return $user2;
        } catch (\Throwable $th) {
           return $th;
        }
    }

    public function Addfriend(Request $request){
        try {
            $receiverid = $request->receiverid;
            $senderid= auth()->id();
            $newRequest=Friendone::create([
              'sender_id'=> $senderid,
              'receiver_id'=> $receiverid,
              'status'=>'pending',
          ]); 
          $nam = auth()->user()->name;
          $notification = $nam .' '. 'sent you a friend request';
          broadcast(new notify($notification,$receiverid));
          notificationModel::create([
            'receiver_id' => $receiverid,
            'status'=>'unread',
            'content' => $notification
          ]);
          $name= User::find($senderid)->name;
          $id = $newRequest->id;
          $rec = $receiverid;
          $msg =['request' => $name,'id' =>$id];
          broadcast(new notUpdate($msg,$rec));
          return [$msg,$receiverid];
        } catch (\Throwable $th) {
            return $th;
        }
        
    }
}
