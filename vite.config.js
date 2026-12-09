import { defineConfig } from 'vite';

export default defineConfig({
    base: '/dreamtime/',

    server: {
        host: true,
        allowedHosts: [
            '.ngrok-free.app',
            '.ngrok-free.dev'
        ]
    }
});