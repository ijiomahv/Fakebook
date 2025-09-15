<?php

namespace App\Models;

use App\Models\User;
use App\Models\likes;
use App\Models\comments;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class posts extends Model
{
    protected $table= 'posts';

    protected $fillable=[
        'user_id',
        'description',
        'Addition',
    ];

    public function postLikes():HasMany{
         return $this->hasMany(likes::class,'post_id');
    }

    public function postComments():HasMany{
        return $this->hasMany(comments::class,'post_id');
    }

    public function postUsers():BelongsTo{
        return $this->belongsTo(User::class,'user_id');
    }
}
