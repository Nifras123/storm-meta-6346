# Express Backend Service

A production-ready Node.js Express backend service with MongoDB integration.

## Features

- ✅ Express.js framework
- ✅ MongoDB integration with Mongoose
- ✅ Security middleware (Helmet)
- ✅ CORS support
- ✅ Request logging (Morgan)
- ✅ Environment configuration
- ✅ Error handling
- ✅ Health check endpoint
- ✅ Graceful shutdown

## Project Structure

```
├── src/
│   ├── controllers/     # Route controllers
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   └── web.js          # Main application file
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your configuration

5. Start MongoDB service

6. Run the application:
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

- `GET /` - Root endpoint with service information
- `GET /health` - Health check endpoint

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/express-backend` |
| `ALLOWED_ORIGINS` | CORS allowed origins (comma-separated) | `*` |

## Development

### Adding New Features

1. **Models**: Add database models in `src/models/`
2. **Controllers**: Add business logic in `src/controllers/`
3. **Routes**: Add API routes in `src/routes/`
4. **Import routes**: Add route imports in `src/web.js`

### Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with auto-restart
- `npm test` - Run tests (when implemented)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License