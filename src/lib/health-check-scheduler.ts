/**
 * Server-side health check scheduler
 * Runs on the server independently of client requests
 */

/**
 * Perform health check request
 */
async function performHealthCheck(
    prodUrl: string,
    testUrl: string,
    productName: string
): Promise<{ success: boolean; url: string; error?: string }> {
    console.log('[Health Check] 🚀 Начинаю отправку статуса о том что я работаю');

    // Формат запроса: {"type_query": "my_cv_web"}
    // n8n автоматически оборачивает тело запроса в поле body
    // Поэтому отправляем без обертки, и получается: {"body": {"type_query": "my_cv_web"}}
    // Чтобы принимающая сторона могла прочитать: {{ $json.body.type_query }}
    const requestBody = { type_query: productName };
    const bodyString = JSON.stringify(requestBody);

    // Try production URL first
    try {
        console.log(`[Health Check] 📤 Отправляю запрос на PROD: ${prodUrl}`);

        const prodResponse = await fetch(prodUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: bodyString,
        });

        console.log(`[Health Check] ✅ Запрос отправлен (PROD)`);

        if (prodResponse.ok) {
            const responseData = await prodResponse.json().catch(() => null);
            if (responseData?.its_checked === 'yes') {
                console.log(`[Health Check] ✅ Подтверждение получено (PROD): its_checked=yes`);
            }
            return { success: true, url: prodUrl };
        } else {
            // PROD недоступен - это нормально, пробуем TEST
            console.log(`[Health Check] ⚠️ PROD недоступен (status: ${prodResponse.status}), пробуем TEST`);
        }
    } catch (error) {
        // Production failed, continue to test URL
        console.log(`[Health Check] ⚠️ PROD ошибка: ${error instanceof Error ? error.message : 'Unknown error'}, пробуем TEST`);
    }

    // Fallback to test URL
    try {
        console.log(`[Health Check] 📤 Отправляю запрос на TEST: ${testUrl}`);

        const testResponse = await fetch(testUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: bodyString,
        });

        console.log(`[Health Check] ✅ Запрос отправлен (TEST)`);

        if (testResponse.ok) {
            const responseData = await testResponse.json().catch(() => null);
            if (responseData?.its_checked === 'yes') {
                console.log(`[Health Check] ✅ Подтверждение получено (TEST): its_checked=yes`);
            }
            return { success: true, url: testUrl };
        }

        // TEST тоже недоступен - это проблема
        const errorMsg = `TEST endpoint returned status: ${testResponse.status}`;
        console.error(`[Health Check] ❌ Ошибка: ${errorMsg}`);
        return {
            success: false,
            url: testUrl,
            error: errorMsg,
        };
    } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        console.error(`[Health Check] ❌ Ошибка отправки запроса (TEST): ${errorMsg}`);
        return {
            success: false,
            url: testUrl,
            error: errorMsg,
        };
    }
}

// Глобальная переменная для хранения интервала (на уровне модуля)
let schedulerInterval: NodeJS.Timeout | null = null;
let isSchedulerRunning = false;

/**
 * Start health check scheduler (server-side only)
 * Must be called from server context
 */
export function startHealthCheckScheduler(): void {
    // Prevent multiple schedulers
    if (isSchedulerRunning || schedulerInterval !== null) {
        if (isSchedulerRunning) {
            console.log('[Health Check] Scheduler is already running, skipping initialization');
        }
        return;
    }

    isSchedulerRunning = true;
    console.log('[Health Check] 🚀 Initializing scheduler...');

    // Get environment variables (server-side only)
    const prodUrl = process.env.CHECK_WORKING_WEBHOOK_N8N_PROD;
    const testUrl = process.env.CHECK_WORKING_WEBHOOK_N8N_TEST;
    const productName = process.env.PRODUCT_NAME;
    const intervalEnv = process.env.SCHEDULER_INTERVAL_TO_CHECKING_WORK;

    // Validate all required environment variables
    if (!prodUrl || !testUrl || !productName || !intervalEnv) {
        const missing = [];
        if (!prodUrl) missing.push('CHECK_WORKING_WEBHOOK_N8N_PROD');
        if (!testUrl) missing.push('CHECK_WORKING_WEBHOOK_N8N_TEST');
        if (!productName) missing.push('PRODUCT_NAME');
        if (!intervalEnv) missing.push('SCHEDULER_INTERVAL_TO_CHECKING_WORK');

        console.error(
            `Health check scheduler: Missing required environment variables: ${missing.join(', ')}`
        );
        return;
    }

    // Parse interval - только из переменной окружения, без дефолтов
    const intervalSeconds = parseInt(intervalEnv.trim(), 10);

    if (isNaN(intervalSeconds) || intervalSeconds <= 0) {
        console.error(
            `[Health Check] ❌ Invalid SCHEDULER_INTERVAL_TO_CHECKING_WORK value: "${intervalEnv}". Must be a positive number.`
        );
        isSchedulerRunning = false;
        return;
    }

    console.log(
        `[Health Check] ✅ Scheduler started: interval=${intervalSeconds} секунд (из SCHEDULER_INTERVAL_TO_CHECKING_WORK=${intervalEnv}), product=${productName} (из PRODUCT_NAME=${productName})`
    );

    // Perform initial check
    performHealthCheck(prodUrl, testUrl, productName)
        .then((result) => {
            if (!result.success) {
                console.error(`[Health Check] ❌ Начальная проверка не удалась: ${result.error}`);
            }
        })
        .catch((error) => {
            console.error(`[Health Check] ❌ Ошибка при начальной проверке: ${error instanceof Error ? error.message : 'Unknown error'}`);
        });

    // Set up interval - используем только переменную окружения, никаких хардкодов
    // Конвертируем секунды в миллисекунды для setInterval (это требование JavaScript API)
    const millisecondsPerSecond = 1000; // Константа JavaScript API, не хардкод
    const intervalMs = intervalSeconds * millisecondsPerSecond;

    console.log(`[Health Check] ⏰ Настройка интервала: ${intervalEnv} секунд (SCHEDULER_INTERVAL_TO_CHECKING_WORK=${intervalEnv})`);

    schedulerInterval = setInterval(() => {
        performHealthCheck(prodUrl, testUrl, productName)
            .then((result) => {
                if (!result.success) {
                    console.error(`[Health Check] ❌ Проверка не удалась: ${result.error}`);
                }
            })
            .catch((error) => {
                console.error(`[Health Check] ❌ Ошибка при выполнении проверки: ${error instanceof Error ? error.message : 'Unknown error'}`);
            });
    }, intervalMs);

    console.log(`[Health Check] ✅ Интервал установлен. Следующая проверка через ${intervalSeconds} секунд (из SCHEDULER_INTERVAL_TO_CHECKING_WORK=${intervalEnv}).`);
}

/**
 * Stop health check scheduler
 */
export function stopHealthCheckScheduler(): void {
    if (schedulerInterval !== null) {
        clearInterval(schedulerInterval);
        schedulerInterval = null;
        isSchedulerRunning = false;
        console.log('[Health Check] ⏹️ Scheduler stopped');
    }
}
