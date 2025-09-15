<?php

namespace App\Models;

use App\Models\Chat;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Messages extends Model
{
    protected $table = 'chat_msg';

    protected $fillable=[
        'chatid',
        'user_id',
        'chat',
        'status',
    ];

    public function messageChatroomTwo():BelongsTo{
        return $this->belongsTo(Chat::class,'chatid');
  }

  public function messageUserTwo():BelongsTo{
    return $this->belongsTo(User::class,'user_id');
}
}
