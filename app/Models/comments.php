<?php

namespace App\Models;

use App\Models\User;
use App\Models\posts;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class comments extends Model
{
    protected $table= 'comments';

    protected $fillable=[
        'post_id',
        'user_id',
        'description',
    ];

    public function commentPost():BelongsTo{
        return $this->belongsTo(posts::class,'post_id');
   }

   public function commentUsers():BelongsTo{
       return $this->belongsTo(User::class,'user_id');
   }
}
