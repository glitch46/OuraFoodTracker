// PM2 Ecosystem Config - All Services
// Location: /home/chad/.openclaw/workspace/ecosystem.config.js

module.exports = {
  apps: [
    {
      name: 'nutrition-server',
      cwd: '/home/chad/.openclaw/workspace/nutrition-tracker-local',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        HOST: '0.0.0.0'
      },
      error_file: '/home/chad/.openclaw/workspace/logs/nutrition-error.log',
      out_file: '/home/chad/.openclaw/workspace/logs/nutrition-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      restart_delay: 5000,
      max_restarts: 10,
      min_uptime: '10s'
    },
    {
      name: 'kanban-server',
      cwd: '/home/chad/.openclaw/workspace/kanban-server',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },
      error_file: '/home/chad/.openclaw/workspace/logs/kanban-error.log',
      out_file: '/home/chad/.openclaw/workspace/logs/kanban-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      restart_delay: 5000,
      max_restarts: 10,
      min_uptime: '10s'
    },
    {
      name: 'bootcamp-server',
      cwd: '/home/chad/.openclaw/workspace/ai-mastery-bootcamp',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: 3002
      },
      error_file: '/home/chad/.openclaw/workspace/logs/bootcamp-error.log',
      out_file: '/home/chad/.openclaw/workspace/logs/bootcamp-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      restart_delay: 5000,
      max_restarts: 10,
      min_uptime: '10s'
    }
  ]
};
