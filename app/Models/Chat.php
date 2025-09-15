<?php

namespace App\Models;

use App\Models\User;
use App\Models\Messages;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Chat extends Model
{
    protected $table= 'chat';

    protected $fillable=[
        'sender_id',
        'receiver_id',
        'senderStatus',
        'receiverStatus',
    ];

    public function senderName():BelongsTo{
        return $this->belongsTo(User::class,'sender_id');
    }

    public function receiverName():BelongsTo{
        return $this->belongsTo(User::class,'receiver_id');
    }

    public function messageChatroom():HasMany{
          return $this->hasMany(Messages::class,'chatid');
    }
}
