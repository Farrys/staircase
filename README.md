# Staircase App

Полноценное веб-приложение для малого предприятия по изготовлению лестниц на заказ.

## Стек

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Router DOM v6
- Supabase Auth / Database / Storage / Edge Functions
- Lucide React
- react-hot-toast

## Запуск

```bash
npm install
npm run dev
```

## Настройка окружения

Файл `.env.local` уже добавлен для удобства. При необходимости можно заменить его своим проектом Supabase:

```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Настройка Supabase

1. Выполнить SQL из `supabase/migrations.sql`.
2. Развернуть Edge Function `contact-message`:

```bash
supabase functions deploy contact-message
```

3. Для функции должен быть доступен `SUPABASE_SERVICE_ROLE_KEY` в проекте Supabase.
4. В Storage будет использоваться публичный bucket `gallery`.
5. Чтобы создать администратора, после регистрации пользователя обновите его роль вручную в таблице `users`:

```sql
update public.users set role = 'admin' where email = 'your-admin@email.com';
```

## Что реализовано

- публичные страницы: главная, услуги, галерея, калькулятор, отзывы, контакты, авторизация
- личный кабинет: профиль, список заказов, создание нового заказа
- административная панель: dashboard, заказы, отзывы, обращения, галерея, услуги
- загрузка изображений в Supabase Storage
- история статусов заказов
- RLS-политики и автоматическое создание профиля пользователя

## Production

Frontend можно деплоить на Vercel.
