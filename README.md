# Програма «Відновлення»

Веб-сайт для програми відновлення, що надає підтримку громадянам та бізнесу, які постраждали внаслідок війни.

## Технології

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Hook Form** + **Zod** (валідація форм)
- **Supabase** (база даних, планується)

## Встановлення та запуск

### Локальна розробка

```bash
# Встановити залежності
npm install

# Запустити dev-сервер
npm run dev

# Відкрити http://localhost:3000
```

### Build для продакшену

```bash
# Збірка проекту
npm run build

# Запуск продакшн-версії
npm start
```

## Структура проекту

```
src/
├── app/                  # Next.js App Router pages
│   ├── about/           # Про нас
│   ├── apply/           # Форма заявки
│   ├── categories/      # Категорії постраждалих
│   ├── conditions/      # Умови програми
│   ├── contacts/        # Контакти
│   ├── privacy/         # Політика конфіденційності
│   ├── program/         # Програма відновлення
│   ├── layout.tsx       # Root layout (Header, Footer)
│   └── page.tsx         # Головна сторінка
├── components/          # React компоненти
│   ├── Header.tsx       # Навігація
│   ├── Footer.tsx       # Підвал
│   └── ApplicationForm.tsx  # Форма заявки
└── app/globals.css      # Глобальні стилі
```

## Функціонал

### Реалізовано ✅
- Головна сторінка з Hero, "Як це працює", Швидкі посилання
- Сторінки: Про нас, Програма, Категорії, Умови, Контакти
- Форма заявки з валідацією (React Hook Form + Zod)
- Завантаження файлів (фото/PDF/DOC)
- Адаптивний дизайн (mobile-first)
- SEO-оптимізація (метадані для кожної сторінки)

### В розробці 🚧
- Інтеграція з Supabase (база даних для заявок)
- API Route для обробки форми
- Адмін-панель
- reCAPTCHA
- Google Analytics

## База даних (Supabase) - TO DO

### Створіть таблицю `applications`:

```sql
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP DEFAULT NOW(),
  category TEXT,
  full_name TEXT,
  tax_id TEXT,
  phone TEXT,
  email TEXT,
  region TEXT,
  city TEXT,
  damage_type TEXT,
  damage_date DATE,
  description TEXT,
  files JSONB
);
```

### Налаштування:
1. Створіть проект на [supabase.com](https://supabase.com)
2. Скопіюйте URL та anon key
3. Створіть `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

## Деплой

### Vercel (рекомендовано)
```bash
# Встановити Vercel CLI
npm i -g vercel

# Деплой
vercel
```

Або підключити GitHub репозиторій до Vercel для автоматичного деплою.

### Інші платформи
- Netlify
- AWS Amplify
- Azure Static Web Apps

## TODO

- [ ] Підключити Supabase
- [ ] Реалізувати API для збереження заявок
- [ ] Створити адмін-панель
- [ ] Додати Google Maps на сторінку контактів
- [ ] Додати Google Analytics
- [ ] Додати reCAPTCHA
- [ ] Багатомовність (i18n)

## Ліцензія

Проект створено для благодійних цілей.
