Meme Bot Server
===============

Standalone meme auto-poster for Telegram. Fetches Russian memes from Reddit (Pikabu, RU_Memes, etc.) and posts them to your channel every N minutes.

Requirements
------------
- Node.js 18+
- Telegram Bot Token (get from @BotFather)
- Server / VPS (or any PC that stays online)

Setup
-----
1. Install Node.js 18+.
2. Copy the bot folder to your server.
3. Set environment variables:
   ```bash
   export BOT_TOKEN="123456:ABC-DEF..."
   export CHAT_ID="-1003826085373"
   export INTERVAL_MIN="5"
   ```
4. Run:
   ```bash
   node bot.js
   ```

For background / persistent run:
--------------------------------
Using `nohup`:
```bash
nohup node bot.js > bot.log 2>&1 &
```

Using `pm2` (recommended):
```bash
npm install -g pm2
pm2 start bot.js --name meme-bot
pm2 save
pm2 startup
```

Using `systemd` (create service file at `/etc/systemd/system/meme-bot.service`):
```ini
[Unit]
Description=Meme Bot
After=network.target

[Service]
Type=simple
ExecStart=/usr/bin/node /path/to/meme_bot_server/bot.js
WorkingDirectory=/path/to/meme_bot_server
Environment=BOT_TOKEN=your_token_here
Environment=CHAT_ID=-1003826085373
Environment=INTERVAL_MIN=5
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```
Then:
```bash
sudo systemctl daemon-reload
sudo systemctl enable meme-bot
sudo systemctl start meme-bot
```

How to get Bot Token
--------------------
1. Open [@BotFather](https://t.me/BotFather).
2. Send `/mybots` and choose your bot.
3. Tap "API Token" and copy it.

How to get Chat ID
------------------
- For a channel: `https://api.telegram.org/bot<TOKEN>/getUpdates` after adding the bot as admin to the channel and sending a test message.
- Or simply use the channel username (e.g., `@testaysgf`) if the bot is admin there.

Files
-----
- `bot.js` — main loop and Telegram sender.
- `fetcher.js` — Reddit parser with quality filters.
- `posted_memes.json` — history of already posted memes (auto-created).
