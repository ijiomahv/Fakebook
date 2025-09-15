<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\likes;
use App\Models\posts;
use App\Events\postFeeds;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class Login extends Controller
{
    public function index(){
        return view('login');
    }

    public function loginServer(Request $request){
        try {
            $data =$request->validate([
                'email' => ['required','email'],
                'password' => ['required'],
            ]);
            
            if(Auth::attempt($data)){
                return 'true';
            }else{
                return 'false';
            }
        } catch (\Throwable $th) {
            return $th;
        }
    }
}
