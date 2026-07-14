# My CV Website

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create .env file:
   ```bash
   cp .env.example .env
   ```

3. Run the server:
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## Health Check Configuration

The system includes an automatic health check scheduler that pings a webhook periodically.
To enable it, add the following to `.env.local`:

```env
CHECK_WORKING_WEBHOOK_N8N_PROD=https://your-domain.com/webhook/prod
CHECK_WORKING_WEBHOOK_N8N_TEST=https://your-domain.com/webhook/test
PRODUCT_NAME=my_cv_web
SCHEDULER_INTERVAL_TO_CHECKING_WORK=300
```
