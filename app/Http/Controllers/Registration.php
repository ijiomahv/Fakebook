<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class Registration extends Controller
{
    public function RegistrationServer(Request $request){
        try {
            $name = $request->name;
            $email = $request->email;
            $password =$request->password;
    
            $check = User::where('email',$email)->get();
            $encrypted = Hash::make($password);
            
            if(!$check){
               return 'false';
            }else{
                User::create([
                    'name' => $name,
                    'email' => $email,
                    'password' => $encrypted,
                ]);
  
                return 'true';
            }
        } catch (\Throwable $th) {
            return $th;
        }
    }
}
