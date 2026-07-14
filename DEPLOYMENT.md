# Руководство по развертыванию

## ✅ Проверка готовности к продакшену

### 1. Копирайт
**Вопрос:** Обязательно ли иметь "© 2025 Павел Шарко. Все права защищены."?

**Ответ:** НЕТ, это не обязательно. Копирайт автоматически защищает вашу работу с момента создания. Однако наличие уведомления о копирайте:
- ✅ Помогает информировать посетителей о ваших правах
- ✅ Может служить доказательством в случае споров
- ✅ Является хорошей практикой для профессиональных сайтов

**Текущее состояние:** Копирайт уже добавлен в компонент `Contact.js` (строка 60) и отображается динамически с текущим годом.

### 2. Нарушения авторских прав
**Проверка библиотек:**

Все используемые библиотеки имеют открытые лицензии (MIT, Apache 2.0):
- ✅ Next.js - MIT
- ✅ React - MIT
- ✅ Tailwind CSS - MIT
- ✅ Framer Motion - MIT
- ✅ Lucide React - ISC
- ✅ jsPDF - MIT
- ✅ Все остальные зависимости - совместимые лицензии

**Вывод:** Нарушений авторских прав нет. Все библиотеки можно использовать в коммерческих проектах.

### 3. Готовность к деплою

#### ✅ Что уже готово:
1. **Безопасность:**
   - Security headers добавлены в `next.config.js`
   - `.gitignore` настроен для исключения секретов
   - Переменные окружения используются правильно

2. **Оптимизация:**
   - Сжатие включено (`compress: true`)
   - React Strict Mode включен
   - Удален заголовок `X-Powered-By` для безопасности

3. **Конфигурация:**
   - Порт настроен на 4433
   - Health check система настроена
   - Инструментация для фоновых задач работает

#### ⚠️ Что нужно сделать перед деплоем:

1. **Создать `.env` файл на сервере:**
```env
# Health Check (опционально, если используете)
CHECK_WORKING_WEBHOOK_N8N_PROD=https://your-domain.com/webhook/prod
CHECK_WORKING_WEBHOOK_N8N_TEST=https://your-domain.com/webhook/test
PRODUCT_NAME=my_cv_web
SCHEDULER_INTERVAL_TO_CHECKING_WORK=300

# Node окружение
NODE_ENV=production
```

2. **Собрать проект:**
```bash
npm install
npm run build
```

3. **Запустить в продакшене:**
```bash
npm start
```

## 🌐 Настройка Cloudflare

### Вариант 1: Cloudflare Tunnel (рекомендуется)
1. Установите `cloudflared` на сервере
2. Создайте tunnel:
```bash
cloudflared tunnel create my-cv-site
cloudflared tunnel route dns my-cv-site yourdomain.com
```
3. Настройте конфигурацию:
```yaml
tunnel: <tunnel-id>
credentials-file: /path/to/credentials.json

ingress:
  - hostname: yourdomain.com
    service: http://localhost:4433
  - service: http_status:404
```

4. Запустите tunnel:
```bash
cloudflared tunnel run my-cv-site
```

### Вариант 2: Cloudflare Proxy (через DNS)
1. В Cloudflare DNS добавьте A-запись, указывающую на IP вашего сервера
2. Включите "Proxy" (оранжевое облако)
3. Настройте SSL/TLS режим: "Full" или "Full (strict)"
4. На сервере используйте nginx или другой reverse proxy:

**Пример nginx конфигурации:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:4433;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Вариант 3: Прямое подключение (без Cloudflare)
Если у вас уже настроен прокси на сервере, просто убедитесь, что он проксирует на `localhost:4433`.

## 🔒 Дополнительные рекомендации по безопасности

1. **Используйте HTTPS:** Cloudflare автоматически предоставляет SSL
2. **Настройте Firewall:** Откройте только необходимые порты
3. **Мониторинг:** Используйте health check endpoint `/api/health-check`
4. **Логирование:** Настройте логирование для отслеживания ошибок

## 📝 Чеклист перед деплоем

- [ ] Создан `.env` файл с необходимыми переменными
- [ ] Проект собран (`npm run build`)
- [ ] Протестирован локально в продакшен режиме
- [ ] Настроен reverse proxy (если используется)
- [ ] Настроен Cloudflare (DNS, SSL, Proxy)
- [ ] Проверена работа health check (если используется)
- [ ] Настроен мониторинг и логирование
- [ ] Резервное копирование настроено

## 🚀 Команды для деплоя

```bash
# 1. Установка зависимостей
npm install --production

# 2. Сборка проекта
npm run build

# 3. Запуск в продакшене
npm start

# Или с PM2 для управления процессом:
pm2 start npm --name "my-cv-site" -- start
pm2 save
pm2 startup
```

## 📞 Поддержка

Если возникнут проблемы:
1. Проверьте логи: `pm2 logs my-cv-site` (если используете PM2)
2. Проверьте health check: `curl http://localhost:4433/api/health-check`
3. Убедитесь, что порт 4433 доступен и не занят другим процессом

