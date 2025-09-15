<?php

namespace App\Http\Controllers;

use App\Events\ComU;
use App\Models\Chat;
use App\Models\User;
use App\Events\likeU;
use App\Models\likes;
use App\Models\posts;
use App\Events\notify;
use App\Models\comments;
use App\Events\postFeeds;
use App\Events\clickFeeds;
use Illuminate\Http\Request;
use App\Models\notificationModel;

class Home extends Controller
{
    public function index(){
        if(!auth()->id()){
            return view('login');
        }
        return view('home');
    }

    public function greetings(){
          try {
            $id = auth()->id();
            $array1= Chat::where('receiver_id',auth()->id())->pluck('sender_id')->toArray();
            $array2= Chat::where('sender_id',auth()->id())->pluck('receiver_id')->toArray();
            $C =[$id];
            $A=array_merge($array1,$array2,$C);
            

           $posts = posts::whereIn('user_id',$A)->get();
           $post = $posts->map(function($pst){
                 $likeStatus='';
                 $id = $pst->id;         
                 $check= likes::where('user_id',auth()->id())->where('post_id',$id)->get();
                 if($check->count() == 0){
                        $likeStatus='like';
                 }else{
                        $likeStatus= 'liked';
                 }                            
                return[
                      'id'=> $id,
                     'name'=> $pst->postUsers->name,
                     'description' => $pst->description,
                     'add'=> $pst->Addition,
                     'likeCount' =>likes::where('post_id',$id)->count(),
                     'likeStatus' => $likeStatus
                 ];
            });

            broadcast(new postFeeds($post));
            return [$A];
          } catch (\Throwable $th) {
            return $th;
          }
           
    }

    public function greetingsTwo(){
      try {
        $id = auth()->id();
        $array1= Chat::where('receiver_id',auth()->id())->pluck('sender_id')->toArray();
        $array2= Chat::where('sender_id',auth()->id())->pluck('receiver_id')->toArray();
        $C =[$id];
        $A=array_merge($array1,$array2,$C);
        

       $posts = posts::whereIn('user_id',$A)->get();
       $post = $posts->map(function($pst){
             $id = $pst->id;                                     
            return[
                  'id'=> $id,
                 'name'=> $pst->postUsers->name,
                 'description' => $pst->description,
                 'add'=> $pst->Addition,
                 'likeCount' =>likes::where('post_id',$id)->count(),
             ];
        });

        broadcast(new clickFeeds($post));
        return [$A];
      } catch (\Throwable $th) {
        return $th;
      }
    }

    public function createPost(Request $request){
           try {
            $file =$request->file('avatar');
            $desc = $request->desc;
            $filename = time().'.'.$file->getClientOriginalExtension();
            $file->move(public_path('postAvatar'), $filename);
            $url = asset('postAvatar/'.$filename);
            $id =auth()->id();
            $post = posts::create([
                 'user_id' => $id,
                 'description'=> $desc ,
                 'Addition'=> $url,
            ]);
            return $post;
           } catch (\Throwable $th) {
            return $th;
           }
         
    }

    public function likeUpdator(Request $request){
      try {
        $check = $request->likeStatus;
        if($check == 'addlike'){
            $postid = $request->postId;
            likes::create([
                'user_id' => auth()->id(),
                'post_id' => $postid,
            ]);
            $postTwo = posts::find($postid);
            $id = $postTwo->user_id;
            $nam = auth()->user()->name;
            $notification = $nam .' '. 'liked your post';
            broadcast(new notify($notification,$id));
            notificationModel::create([
              'receiver_id' => $id,
              'status'=>'unread',
              'content' => $notification
            ]);
            $totaallike = likes::where('post_id',$postid)->count();
            broadcast(new likeU($totaallike));
            return 'liked';
        }else{
             $postid = $request->postId;
             $find = likes::where('post_id',$postid)->where('user_id',auth()->id())->delete();
             $totaallike = likes::where('post_id',$postid)->count();
             broadcast(new likeU($totaallike));
             return 'subtracted';
        }
      } catch (\Throwable $th) {
        return $th;
      }
     
    }

    public function comtShow(Request $request){
         $id =$request->commentId;
         $data = comments::where('post_id',$id)->latest()->take(2)->get();
         $datas = $data->map(function ($dt){
                return[
                     'name' => $dt->commentUsers->name,
                     'description'=>$dt->description,
                     'id' =>$dt->id,
                ];
         });
         return $datas;
    }

    public function newComt(Request $request){
         try {
          $userid = auth()->id();
          $postid = $request->id;
          $name = $request->name;
          $desc = $request->comment;
          $create = comments::create([
              'post_id' => $postid,
              'user_id' => $userid,
              'description' => $desc,
          ]);
          $ch =['name'=> $name,'content'=>$desc, 'data' => date('M j H:i')];
          broadcast(new ComU($ch));
          return $ch; 
         } catch (\Throwable $th) {
            return $th;
         }
        
    }
}
