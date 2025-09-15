<?php

namespace App\Http\Controllers;

use App\Models\Chat;
use App\Models\User;
use App\Models\likes;
use App\Models\posts;
use App\Events\updateDesc;
use App\Events\updateName;
use Illuminate\Http\Request;
use App\Events\updateProfile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class profile extends Controller
{
    public function index(){
        if(!auth()->id()){
            return view('login');
        }
        return view('profile');
    }

    public function profileServer(){
        try {
            $user_id = auth()->id();
            $user = User::find($user_id);
            return $user;
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function ImageUpdator(Request $request){
        try {
             $file =$request->file('avatar');
             $filename = time().'.'.$file->getClientOriginalExtension();
             $file->move(public_path('avatar'), $filename);
             $url = asset('avatar/'.$filename);
             $id = auth()->id();
             $user = User::find($id);
             $user->update([
                 'avatar' => $url
             ]);
          
             broadcast(new updateProfile($url));
             return $url;
        } catch (\Throwable $th) {
            return $th;
        }
    }

    public function descriptionUpdator(Request $request){
         try {
            $id = auth()->id();
            $description = $request->desc;
            $user = User::find($id);
            $user->update([
                'description' => $description
            ]);
            
            broadcast(new updateDesc($description));
            return 'done';
         } catch (\Throwable $th) {
            return $th;
         }
    }

    public function passwordUpdator(Request $request){
           try {
            $id = auth()->id();
            $passwordnew = $request->passwordnew;
            $hashednew = Hash::make($passwordnew);
            $pass = $request->passwordold;
 
            $user = User::find($id);
            $check = Hash::check($pass,auth()->user()->password);
            if($check){
                 $user->update([
                    'password' => $hashednew
                 ]);
                 return 'updated';
              }else{
                return 'invalid password';
            }
            } catch (\Throwable $th) {
              return  $th;
           } 
           
    }
    
    public function emailUpdator(Request $request){
        try {
         $id = auth()->id();
         $emailnew = $request->newemail;
         $pass = $request->passwordemail;

         $user = User::find($id);
         $check = Hash::check($pass,auth()->user()->password);
         if($check){
              $user->update([
                 'email' => $emailnew
              ]);
              return 'updated';
           }else{
             return 'invalid password';
         }
         } catch (\Throwable $th) {
           return  $th;
        } 
        
    }

    public function nameUpdator(Request $request){
        try {
         $id = auth()->id();
         $newname = $request->newname;
         $pass = $request->passwordname;

         $user = User::find($id);
         $check = Hash::check($pass,auth()->user()->password);
         if($check){
              $user->update([
                 'name' => $newname,
              ]);
              broadcast(new updateName($newname));
              return 'updated';
           }else{
             return 'invalid password';
         }
         } catch (\Throwable $th) {
           return  $th;
        } 
        
 }

    public function logOut(){
        try {
             Auth::logout();
            /*$request->session()->invalidate();
            $request->session()->regenerateToken();*/
            return 'done';
        } catch (\Throwable $th) {
            return $th;
        }
        
    }

    public function friendsCount(){
        $id = auth()->id();
        $array1= Chat::where('receiver_id',auth()->id())->pluck('id')->toArray();
        $array2= Chat::where('sender_id',auth()->id())->pluck('id')->toArray();
        $A=array_merge($array1,$array2);
        $B=array_unique($A);
        $count = count($B);
        return $count;
    }

    public function userPosts(){
        try { 
            $id =auth()->id(); 
        $posts = posts::where('user_id',auth()->id())->get();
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

         return $post;
        } catch (\Throwable $th) {
           return $th;
        }
        
    }
    
}
