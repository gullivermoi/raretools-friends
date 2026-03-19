module.exports = {
    apps: [{
        name: 'raretools-friends',
        script: 'server.js',
        cwd: '/var/www/raretools-friends',
        instances: 1,
        autorestart: true,
        watch: false,
        max_memory_restart: '256M',
        env: {
            NODE_ENV: 'production',
            PORT: 4000
        }
    }]
};
