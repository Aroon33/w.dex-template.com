module.exports = {
  apps: [
    {
      name: 'wallet-monitor-api',
      cwd: '/home/deploy/dex_template_com/wallet-monitor',
      script: 'dist/server.js',
      interpreter: 'node',
      env: {
        NODE_ENV: 'production',
        PORT: '3001'
      }
    }
  ]
};
