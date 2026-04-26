Инструкция: запуск на Render.com (бесплатно, без своего сервера)
=================================================================

Шаг 1. Создать аккаунт GitHub
------------------------------
1. Открыть https://github.com/signup
2. Ввести email, придумать пароль, подтвердить email.
3. На шаге "What do you want to do first?" нажать "Skip personalization".

Шаг 2. Создать репозиторий и загрузить файлы
----------------------------------------------
1. На GitHub нажать зелёную кнопку "New" или перейти на https://github.com/new
2. Repository name: `meme-bot` (любое название)
3. Оставить "Public" (галочка на Private не нужна)
4. Нажать "Create repository"
5. Теперь нужно загрузить 4 файла (bot.js, fetcher.js, package.json, .env.example):
   - Нажать "uploading an existing file"
   - Перетащить или выбрать файлы: `bot.js`, `fetcher.js`, `package.json`, `.env.example`
   - Внизу нажать "Commit changes"

Шаг 3. Зарегистрироваться на Render
------------------------------------
1. Открыть https://render.com
2. Нажать "Get Started for Free"
3. Выбрать "Continue with GitHub"
4. Авторизовать Render в GitHub (нажать "Authorize render")

Шаг 4. Создать Web Service
----------------------------
1. На дашборде Render нажать "New +" → "Web Service"
2. В списке репозиториев найти свой `meme-bot` и нажать "Connect"
3. Заполнить поля:
   - Name: `meme-bot`
   - Region: выбрать Frankfurt (EU) — ближе к нам
   - Runtime: "Node"
   - Build Command: оставить пустым или `npm install`
   - Start Command: `node bot.js`
4. Нажать "Create Web Service" — начнётся деплой (ждём 1-2 минуты)

Шаг 5. Добавить переменные окружения
-------------------------------------
1. Перейти в сервис `meme-bot` на Render
2. В меню слева нажать "Environment"
3. Добавить 3 переменные по очереди (кнопка "Add Environment Variable"):
   - Key: `BOT_TOKEN` | Value: токен бота от @BotFather
   - Key: `CHAT_ID`   | Value: `-1003826085373`
   - Key: `INTERVAL_MIN` | Value: `5`
4. Нажать "Save Changes"
5. Перейти в раздел "Manual Deploy" (справа вверху) → "Deploy latest commit"
6. Ждём 1-2 минуты, видим зелёную галочку "Live"

Готово!
-------
Бот теперь работает 24/7 на серверах Render. Постит мемы каждые 5 минут.
Повторы исключаются благодаря posted_memes.json (пишется на диск и не стирается).

Логи и проверка работы
----------------------
1. На Render открыть сервис `meme-bot`
2. Перейти во вкладку "Logs"
3. Там видно: когда бот нашёл мем и когда отправил в Telegram

Обновление
----------
Если захочешь поменять код — отредактируй файлы на GitHub, Render сам подхватит изменения и перезапустит бота.
