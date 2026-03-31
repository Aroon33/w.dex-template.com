module.exports = {
  apps: [
    {
  name: "perpx-monitor-api",
  script: "dist/server.js",
  cwd: "/home/deploy/dex_template_com/perpx-frontend/monitor-server",
  interpreter: "node",
  env: {
    NODE_ENV: "production",
  },
},


    {
      name: "price-bot",
      script: "dist/priceBot.js",
      cwd: "/home/deploy/dex_template_com/price-bot",
      interpreter: "node",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
