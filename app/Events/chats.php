<?php

namespace App\Events;

use auth;
use App\Models\User;
use Illuminate\Broadcasting\Channel;
use Illuminate\Queue\SerializesModels;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;


class chats implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;
     
    public $msg;
    /**
     * Create a new event instance.
     */
    public function __construct(public User $user, $msg)
    {
        $this->msg = $msg;
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, \Illuminate\Broadcasting\Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new Channel('cha'),
            new PrivateChannel('chatter.'.$this->user->id),
            new PresenceChannel(1),
        ];
    }
}
