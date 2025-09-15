<?php

namespace App\Http\Controllers;

use App\Events\pls;
use App\Events\two;
use App\Events\room;
use App\Models\Chat;
use App\Models\User;
use App\Events\chats;
use App\Events\notify;
use App\Models\Messages;    
use Illuminate\Http\Request;
use App\Events\instantmessage;
use App\Models\notificationModel;

class chatTwo extends Controller
{
    public function index(){
        return view('chat');
    }

    public function chatRooms(){
        try {
            $id = auth()->id();
            $array1= Chat::where('receiver_id',auth()->id())->pluck('id')->toArray();
            $array2= Chat::where('sender_id',auth()->id())->pluck('id')->toArray();
            $A=array_merge($array1,$array2);
            $B=array_unique($A); 
            $data = Chat::whereIn('id',$B)->get();
           $ho= $data->map(function ($dt){
                $name='';
                if($dt->sender_id == auth()->id()){
                     $name = $dt->receiverName->name;
                }elseif ($dt->receiver_id == auth()->id()) {
                     $name = $dt->senderName->name;
                }
                return[
                     'id'=> $dt->id,
                     'name'=> $name,
                     'count' => $dt->messageChatroom()->where('status','unread')->count(),
                     'last_msg' => $dt->messageChatroom()->latest()->take(1)->get()
                ];
            });

            $k= $data->map(function ($dt){
              $name='';
              if($dt->sender_id == auth()->id()){
                   $name = $dt->receiverName->name;
              }elseif ($dt->receiver_id == auth()->id()) {
                   $name = $dt->senderName->name;
              }
              return[
                   'count' => $dt->messageChatroom()->where('status','unread')->count(),
                   'last_msg' => $dt->messageChatroom()->latest()->take(1)->get(),
                   /*'id'=> $dt->id,
                   'name'=> $name   */         
              ];
          });
             broadcast(new two('haha'));
             return $k; 
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function p(){
        try {
          $id = auth()->id();
          $array1= Chat::where('receiver_id',auth()->id())->pluck('id')->toArray();
          $array2= Chat::where('sender_id',auth()->id())->pluck('id')->toArray();
          $A=array_merge($array1,$array2);
          $B=array_unique($A); 
          $data = Chat::whereIn('id',$B)->get();
          $ho= $data->map(function ($dt){
            $name='';
            $id = $dt->id;
            if($dt->sender_id == auth()->id()){
                 $name = $dt->receiverName->name;
            }elseif ($dt->receiver_id == auth()->id()) {
                 $name = $dt->senderName->name;
            }
            return[
                 'id'=> $dt->id,
                 'name'=> $name,
                 'count' => $dt->messageChatroom()->where('user_id','!=',auth()->id())->where('status','unread')->count(),
                 'last_msg' => Messages::where('chatid',$id)->latest()->take(1)->value('chat'),   
               ];
        });
          broadcast(new two($ho));
          return 'hi';
        } catch (\Throwable $th) {
          return $th;
        }
        
    }

    public function chatMessages(Request $request){
         try {
          $id= auth()->id();
          $chatid = $request->chatid;
          $chat = Chat::find($chatid);
          $chatReceiver = $chat->receiver_id;
          $chatSender = $chat->sender_id;
          if($chatReceiver == $id){
             $chat->update([
                'receiverStatus' => 'isActive',
             ]);
             $messages = Messages::where('chatid',$chatid)->where('status','unread')->where('user_id',$chatSender)->update(['status'=>'read']);
             $msgs = Messages::where('chatid',$chatid)->latest()->take(1)->get();
             $editedMsg = $msgs->map(function($msg){
                     return[
                          'id' => $msg->id,
                          'name'=> $msg->messageUserTwo->name,
                          'profile' => $msg->messageUserTwo->avatar,
                          'chat' =>$msg->chat,
                          'status' =>$msg->status,
                          'time' => $msg->created_at->format('H:i'),
                     ];
             });
              return $editedMsg;
           }else if($chatSender == $id){
             $chat->update([
                'senderStatus' => 'isActive',
             ]);
             $messages = Messages::where('chatid',$chatid)->where('status','unread')->where('user_id',$chatReceiver)->update(['status'=>'read']);
             $msgs = Messages::where('chatid',$chatid)->latest()->take(1)->get();
             $editedMsg = $msgs->map(function($msg){
                     return[
                          'id' => $msg->id,
                          'name'=> $msg->messageUserTwo->name,
                          'profile' => $msg->messageUserTwo->avatar,
                          'chat' =>$msg->chat,
                          'status' =>$msg->status,
                          'time' => $msg->created_at->format('H:i'),
                     ];
             });
             return $editedMsg;
          }
         } catch (\Throwable $th) {
            return $th;
         }
          
    }

    public function close(Request $request){
        try {
          $id= auth()->id();
          $chatid = $request->chatid;
          $chat = Chat::find($chatid);
          $chatReceiver = $chat->receiver_id;
          $chatSender = $chat->sender_id;
          if($chatReceiver == $id){
             $chat->update([
                'receiverStatus' => 'notActive',
             ]);
             return 'done';
          }else if($chatSender == $id){
             $chat->update([
                'senderStatus' => 'notActive',
             ]);
             return 'done';
          }
         } catch (\Throwable $th) {
            return $th;
         }
    }

    public function sentMessages(Request $request){
        try {
        $user_id = auth()->id();
        $msg = $request->message;
        $chatid = $request->chatid;
        $chat = Chat::find($chatid);
       
          $chatReceiver = $chat->receiver_id;
          $chatSender = $chat->sender_id;
          if($chatReceiver == $user_id){
              $status= $chat->senderStatus;
              if($status == 'isActive'){
                $msgs = Messages::create([
                    'chatid' => $chatid,
                    'user_id'=> $user_id,
                    'chat' => $msg,
                    'status'=> 'read'
                  ]);
                  $msgs1 = $msgs->id;
                  $msg2 = Messages::where('id',$msgs1)->get();
                  $editedMsg = $msg2->map(function($msg){
                    return[
                         'id' => $msg->id,
                         'name'=> $msg->messageUserTwo->name,
                         'profile' => $msg->messageUserTwo->avatar,
                         'chat' =>$msg->chat,
                         'status' =>$msg->status,
                         'time' => $msg->created_at->format('H:i'),
                    ];
                  });
                  $indexmessage=['last_message'=> $msg, 'unread_count' => Messages::where('chatid',$chatid)->where('status','unread')->where('user_id',auth()->id())->count(),'chatid'=>$chatid];
                  broadcast(new instantmessage($editedMsg,Chat::find($chatid)));
                  broadcast(new room($indexmessage,Chat::find($chatid)));
                  broadcast(new pls($indexmessage));
                   return $msgs;
              }else if($status == 'notActive'){
                $msgs = Messages::create([
                    'chatid' => $chatid,
                    'user_id'=> $user_id,
                    'chat' => $msg,
                    'status'=> 'unread'
                  ]);
                  $msgs1 = $msgs->id;
                  $msg2 = Messages::where('id',$msgs1)->get();
                  $editedMsg = $msg2->map(function($msg){
                    return[
                         'id' => $msg->id,
                         'name'=> $msg->messageUserTwo->name,
                         'profile' => $msg->messageUserTwo->avatar,
                         'chat' =>$msg->chat,
                         'status' =>$msg->status,
                         'time' => $msg->created_at->format('H:i'),
                    ];
                  });
                  $indexmessage=['last_message'=> $msg, 'unread_count' => Messages::where('chatid',$chatid)->where('status','unread')->where('user_id',auth()->id())->count(),'chatid'=>$chatid];
                  broadcast(new instantmessage($editedMsg,Chat::find($chatid)));
                  broadcast(new room($indexmessage,Chat::find($chatid)));
                  broadcast(new pls($indexmessage));
                  return $msgs;
              }
          }else if($chatSender == $user_id){
            $status = $chat->receiverStatus;
            if($status == 'isActive'){
                $msgs = Messages::create([
                    'chatid' => $chatid,
                    'user_id'=> $user_id,
                    'chat' => $msg,
                    'status'=> 'read'
                  ]);       
                  $msgs1 = $msgs->id;
                  $msg2 = Messages::where('id',$msgs1)->get();
                  $editedMsg = $msg2->map(function($msg){
                    return[
                         'id' => $msg->id,
                         'name'=> $msg->messageUserTwo->name,
                         'profile' => $msg->messageUserTwo->avatar,
                         'chat' =>$msg->chat,
                         'status' =>$msg->status,
                         'time' => $msg->created_at->format('H:i'),
                    ];
                  });
                  $nam = auth()->user()->name;
                  $notification = $nam .' '. 'sent you a message';
                  $id =$chatReceiver;
                  broadcast(new notify($notification,$id));
                  notificationModel::create([
                    'receiver_id' => $id,
                    'status'=>'unread',
                    'content' => $notification
                 ]);
                  $indexmessage=['last_message'=> $msg, 'unread_count' => Messages::where('chatid',$chatid)->where('status','unread')->where('user_id',auth()->id())->count(),'chatid'=>$chatid];
                  broadcast(new instantmessage($editedMsg,Chat::find($chatid)));
                  broadcast(new room($indexmessage,Chat::find($chatid)));
                  broadcast(new pls($indexmessage));
                  return $msgs;
              }else if($status == 'notActive'){
                $msgs = Messages::create([
                    'chatid' => $chatid,
                    'user_id'=> $user_id,
                    'chat' => $msg,
                    'status'=> 'unread'
                  ]);
                  $msgs1 = $msgs->id;
                  $msg2 = Messages::where('id',$msgs1)->get();
                  $editedMsg = $msg2->map(function($msg){
                    return[
                         'id' => $msg->id,
                         'name'=> $msg->messageUserTwo->name,
                         'profile' => $msg->messageUserTwo->avatar,
                         'chat' =>$msg->chat,
                         'status' =>$msg->status,
                         'time' => $msg->created_at->format('H:i'),
                    ];
                  });
                  $nam = auth()->user()->name;
                  $notification = $nam .' '. 'sent you a message';
                  $id =$chatReceiver;
                  broadcast(new notify($notification,$id));
                  notificationModel::create([
                    'receiver_id' => $id,
                    'status'=>'unread',
                    'content' => $notification
                  ]);
                  $indexmessage=['last_message'=> $msg, 'unread_count' => Messages::where('chatid',$chatid)->where('status','unread')->where('user_id',auth()->id())->count(),'chatid'=>$chatid];
                  broadcast(new instantmessage($editedMsg,Chat::find($chatid)));
                  broadcast(new room($indexmessage,Chat::find($chatid)));
                  broadcast(new pls($indexmessage));
                  return $msgs;
              }
          }
        } catch (\Throwable $th) {
            return $th;
        }
        
      }

      public function chatcount(){
          try {
               $id = auth()->id();
               $array1= Chat::where('receiver_id',auth()->id())->pluck('id')->toArray();
               $array2= Chat::where('sender_id',auth()->id())->pluck('id')->toArray();
               $A=array_merge($array1,$array2);
               $B=array_unique($A); 
               $data = Chat::whereIn('id',$B)->get();
               $ho= $data->map(function ($dt){
                 $name='';
                 $id = $dt->id;
                 if($dt->sender_id == auth()->id()){
                      $name = $dt->receiverName->name;
                 }elseif ($dt->receiver_id == auth()->id()) {
                      $name = $dt->senderName->name;
                 }
                 return[
                      'count' => $dt->messageChatroom()->where('user_id','!=',auth()->id())->where('status','unread')->count(),
                    ];
             });
               return $ho;
             } catch (\Throwable $th) {
               return $th;
             }
      }
}
