# Деплой на Vercel — по шагам

## Шаг 1. Инициализировать Git и первый коммит (уже можно сделать в терминале)

В папке проекта выполни:

```bash
git init
git add .
git commit -m "Initial commit: test platform"
```

## Шаг 2. Создать репозиторий на GitHub

1. Зайди на **https://github.com**
2. В правом верхнем углу нажми **+** → **New repository**
3. **Repository name:** например `vedomost-mcp-test` (или любое имя)
4. Оставь **Public**, галочку **Add a README** можно не ставить
5. Нажми **Create repository**

## Шаг 3. Привязать проект к GitHub и отправить код

На странице нового репозитория GitHub покажет команды. Выполни у себя в папке проекта (подставь свой логин и имя репо вместо `USERNAME/vedomost-mcp-test`):

```bash
git remote add origin https://github.com/USERNAME/vedomost-mcp-test.git
git branch -M main
git push -u origin main
```

Если попросит авторизацию — войди в GitHub (логин/пароль или токен, либо через браузер по инструкции).

## Шаг 4. Подключить проект к Vercel

1. Зайди на **https://vercel.com**
2. Нажми **Sign Up** и войди через **GitHub** (так Vercel получит доступ к репозиториям)
3. После входа нажми **Add New…** → **Project**
4. В списке **Import Git Repository** выбери репозиторий `vedomost-mcp-test` (или как назвал)
5. Нажми **Import**

## Шаг 5. Настройки сборки (обычно менять не нужно)

- **Framework Preset:** Vite (должен определиться сам)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Root Directory:** оставь пустым

Нажми **Deploy**.

## Шаг 6. Готово

Через 1–2 минуты появится ссылка вида:

**https://vedomost-mcp-test.vercel.app**

Её можно открывать с любого устройства и делиться с другими.

---

### Дальше

- При каждом `git push` в ветку `main` Vercel будет автоматически пересобирать и обновлять сайт.
- Домен можно изменить в настройках проекта (Settings → Domains).
