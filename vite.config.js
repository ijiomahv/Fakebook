import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 
                    'resources/css/style.css',
                    'resources/js/app.js',
                    'resources/js/welcome.js',
                    'resources/js/login.js',
                    'resources/js/home.js',
                    'resources/js/profile.js',
                    'resources/js/friend.js',
                    'resources/js/chat.js',
                    'resources/js/newchat.js',
                    'resources/js/notification.js'
                ],
            refresh: true,
        }),
        tailwindcss(),
    ],
});
