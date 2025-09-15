<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\notificationModel;

class Not extends Controller
{
     public function index(){
         return view('notification');
     }

     public function notificationData(){
           try {
               $id = auth()->id();
               $notifications = notificationModel::where('receiver_id',$id)->get();
               return $notifications;
           } catch (\Throwable $th) {
               return $th;
           }
           
           
     } 

     public function notificationCount(){
        try {
            $id = auth()->id();
            $count = notificationModel::where('receiver_id',$id)->where('status','unread')->count();
           return $count;
        } catch (\Throwable $th) {
            return $th;
        }
        
     }

     public function notificationUpdate(){
          try {
              $id=auth()->id();
              $nots = notificationModel::where('receiver_id',$id)->where('status','unread')->get();

              foreach ($nots as $not) {
                   $not->update([
                      'status'=>'read',
                   ]);
              }

              return 'done';
          } catch (\Throwable $th) {
            return $th;
          }
     } 
}
