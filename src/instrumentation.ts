/**
 * Instrumentation file for Next.js
 * Runs once when the server starts (not in Edge Runtime)
 * Perfect for initializing background tasks like health checks
 */

export async function register() {
    // This code runs in Node.js runtime (not Edge Runtime)
    // It's perfect for long-running tasks like schedulers

    if (process.env.NEXT_RUNTIME === 'nodejs') {
        const { startHealthCheckScheduler } = await import('./lib/health-check-scheduler');
        startHealthCheckScheduler();
    }
}
