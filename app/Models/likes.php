<?php

namespace App\Models;

use App\Models\User;
use App\Models\posts;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class likes extends Model
{
    protected $table= 'likes';

    protected $fillable=[
        'user_id',
        'post_id',
    ];

    public function likePost():BelongsTo{
        return $this->belongsTo(posts::class,'post_id');
   }

   public function likeUsers():BelongsTo{
       return $this->belongsTo(User::class,'user_id');
   }
}
