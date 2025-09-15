<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use App\Models\Chat;
use App\Models\Friend;
use App\Models\Messages;
use App\Models\Friendone;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar',
        'description',
    ];

    public function sendFriendRequest():HasMany
    {
        return $this->hasMany(Friendone::class,'sender_id');
    }

    public function receiveFriendRequest():HasMany
    {
        return $this->hasMany(Friendone::class,'reciever_id'); 
    }

    public function senderTwo():HasMany{
        return $this->hasMany(Chat::class,'sender_id');
    }

    public function receiverTwo():HasMany{
        return $this->hasMany(Chat::class,'receiver_id');
    }

    public function messageUser():HasMany{
        return $this->hasMany(Messages::class,'user_id');
  }

  public function userLikes():HasMany{
    return $this->hasMany(likes::class,'user_id');
  }
  public function userComments():HasMany{
   return $this->hasMany(comments::class,'user_id');
 }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
