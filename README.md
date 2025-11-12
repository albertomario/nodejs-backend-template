# BullMQ with Bull Board - Node.js Backend Template

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template/odzp-I)

A production-ready Node.js backend template for building queue-based applications with real-time monitoring.

## ✨ Features

- **BullMQ v5** - Powerful Redis-based queue system for background jobs
- **Bull Board v6** - Beautiful dashboard UI for monitoring queues and jobs
- **Fastify v5** - High-performance web framework
- **TypeScript** - Full type safety with strict mode
- **Railway Ready** - One-click deployment with Redis provisioning

## 🚀 Quick Start

### Deploy to Railway

Click the button above to deploy instantly. Railway will automatically:
- Set up the Node.js application
- Provision a Redis instance
- Configure all environment variables

See [RAILWAY_DEPLOYMENT.md](./RAILWAY_DEPLOYMENT.md) for detailed deployment guide.

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up Redis** (using Docker):
   ```bash
   # Simple Redis instance with password
   docker run -d --name redis -p 6379:6379 redis:alpine redis-server --requirepass redis123
   
   # Or with persistence and password
   docker run -d --name redis -p 6379:6379 -v redis-data:/data redis:alpine redis-server --requirepass redis123 --appendonly yes
   
   # Stop Redis
   docker stop redis
   
   # Start Redis again
   docker start redis
   
   # View logs
   docker logs redis
   ```

3. **Create `.env` file**:
   ```env
   REDISHOST=localhost
   REDISPORT=6379
   REDISUSER=default
   REDISPASSWORD=redis123
   PORT=3000
   RAILWAY_STATIC_URL=http://localhost:3000
   ```

4. **Build and run**:
   ```bash
   npm run build
   npm start
   ```

5. **Access the application**:
   - Dashboard: http://localhost:3000
   - Test job: `curl "http://localhost:3000/add-job?id=1&email=test@example.com"`

## 📚 Documentation

See [TEMPLATE.md](./TEMPLATE.md) for:
- Complete API documentation
- How to extend the template
- Adding new queues and routes
- Database integration examples
- Production deployment guide

## 🛠️ Tech Stack

- [Fastify](https://fastify.dev/) - Web framework
- [BullMQ](https://docs.bullmq.io/) - Job queue
- [Bull Board](https://github.com/felixmosh/bull-board) - Queue monitoring
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [envsafe](https://github.com/KATT/envsafe) - Environment validation

## 📖 Project Structure

```
├── src/
│   ├── index.ts      # Fastify server and routes
│   ├── queue.ts      # BullMQ queue setup
│   └── env.ts        # Environment configuration
├── .github/
│   └── copilot-instructions.md  # AI coding guidelines
├── TEMPLATE.md       # Comprehensive template documentation
└── railway.toml      # Railway deployment config
```

## 🔧 Available Scripts

- `npm run build` - Compile TypeScript
- `npm start` - Run the application
- `npm run watch` - Development mode with auto-reload
- `npm run lint` - Type checking

## 💡 Use Cases

- Email sending and processing
- Invoice generation
- Data import/export
- Scheduled tasks and cron jobs
- Webhook processing
- Image/video processing
- Report generation
- Notification systems

## 📝 License

MIT
