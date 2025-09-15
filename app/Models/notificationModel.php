<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class notificationModel extends Model
{
    protected $table = 'notification';

    protected $fillable = [
         'receiver_id',
         'status',
         'content'  
    ];
}
