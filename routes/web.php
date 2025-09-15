<?php

use App\Events\two;
use App\Http\Controllers\Not;
use App\Http\Controllers\Home;
use App\Http\Controllers\Login;
use App\Http\Controllers\friend;
use App\Http\Controllers\chatTwo;
use App\Http\Controllers\newChat;
use App\Http\Controllers\profile;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Registration;

Route::get('/', function () {
    return view('welcome');
});

Route::post('/RegistrationServer',[Registration::class,'RegistrationServer']);

Route::post('/loginServer',[Login::class,'loginServer']);

Route::post('/btnA',[friend::class,'btnA']);

Route::post('/btnD',[friend::class,'btnD']);

Route::post('/chatMessages',[chatTwo::class,'chatMessages']);

Route::post('/sentMessages',[chatTwo::class,'sentMessages']);

Route::post('/close',[chatTwo::class,'close']);

Route::post('/createPost',[Home::class,'createPost']);

Route::get('/chatRooms',[chatTwo::class,'chatRooms']);

Route::get('/p',[chatTwo::class,'p']);

Route::get('/newchat/{id}',[newChat::class,'index']);

Route::get('update',[newChat::class,'update']);

Route::get('not',[Not::class,'index']);

Route::post('/Addfriend',[friend::class,'Addfriend']);

Route::get('/friendRequest',[friend::class,'friendRequest']);

Route::get('/friend',[friend::class,'index']);

Route::get('/chat',[chatTwo::class,'index']);

Route::get('/chatcount',[chatTwo::class,'chatcount']);

Route::get('/notificationUpdate',[Not::class,'notificationUpdate']);

Route::get('/notificationCount',[Not::class,'notificationCount']);

Route::get('/notificationData',[Not::class,'notificationData']);

Route::get('/pendingRequest',[friend::class,'pendingRequest']);

Route::get('/nonfriendList',[friend::class,'nonfriendList']);

Route::post('/imageUpdator',[profile::class,'imageUpdator']);

Route::get('/friendsCount',[profile::class,'friendsCount']);

Route::get('/userPosts',[profile::class,'userPosts']);

Route::post('/passwordUpdator',[profile::class,'passwordUpdator']);

Route::post('/emailUpdator',[profile::class,'emailUpdator']);

Route::post('/nameUpdator',[profile::class,'nameUpdator']);

Route::post('/descriptionUpdator',[profile::class,'descriptionUpdator']);

Route::post('/readupdt',[newChat::class,'readupdt']);

Route::post('/likeUpdator',[Home::class,'likeUpdator']);

Route::post('/comtShow',[Home::class,'comtShow']);

Route::post('/newComt',[Home::class,'newComt']);

Route::get('/profileServer',[profile::class,'profileServer']);

Route::get('/logOut',[profile::class,'logOut']);

Route::get('/indexLogin',[Login::class,'index'])->name('login');

Route::get('/Home',[Home::class,'index'])->name('home');

Route::get('/greeting',[Home::class,'greetings']);

Route::get('/greetingTwo',[Home::class,'greetingsTwo']);

Route::get('/profile',[profile::class,'index']);
