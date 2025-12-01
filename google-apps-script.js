/**
 * Google Apps Script для збору заявок у Google Таблицю
 *
 * ІНСТРУКЦІЯ ПО НАЛАШТУВАННЮ:
 *
 * 1. Створіть Google Таблицю:
 *    - Зайдіть на https://sheets.google.com
 *    - Створіть нову таблицю
 *    - Назвіть її "Заявки - Програма Відновлення"
 *
 * 2. Відкрийте Apps Script:
 *    - У таблиці: Розширення → Apps Script
 *    - Видаліть весь код, що там є
 *    - Скопіюйте та вставте код нижче
 *
 * 3. Збережіть проект:
 *    - Ctrl+S або Файл → Зберегти
 *    - Назвіть проект "Form Handler"
 *
 * 4. Задеплойте як Web App:
 *    - Натисніть "Deploy" → "New deployment"
 *    - Тип: "Web app"
 *    - Description: "Form submission handler"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone" (ВАЖЛИВО!)
 *    - Натисніть "Deploy"
 *
 * 5. Скопіюйте URL:
 *    - Після деплою скопіюйте "Web app URL"
 *    - Вставте його в ApplicationForm.tsx замість "YOUR_GOOGLE_SCRIPT_URL_HERE"
 *
 * 6. Дайте дозволи:
 *    - При першому запуску Google попросить дозволи
 *    - Натисніть "Review permissions"
 *    - Оберіть свій аккаунт
 *    - "Advanced" → "Go to [project name]"
 *    - "Allow"
 */

function doPost(e) {
  try {
    // Отримуємо активну таблицю
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Додаємо заголовки, якщо це перша заявка
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Дата/Час',
        'ПІБ',
        'Категорія',
        'Email',
        'Телефон'
      ]);

      // Форматуємо заголовки
      const headerRange = sheet.getRange(1, 1, 1, 5);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#4285f4');
      headerRange.setFontColor('#ffffff');
    }

    // Отримуємо дані з форми
    const params = e.parameter;
    const timestamp = new Date();

    // Конвертуємо категорію на українську
    const categoryMap = {
      'all_citizens': 'Всі громадяни України (моральна шкода)',
      'idp': 'Тимчасово переміщені особи',
      'damaged_housing': 'Пошкоджене/знищене житло',
      'military': 'Військові',
      'business_damaged': 'Юридичні особи (пошкоджене майно)'
    };

    const category = categoryMap[params.category] || params.category;

    // Додаємо новий рядок
    sheet.appendRow([
      timestamp,
      params.fullName,
      category,
      params.email,
      params.phone
    ]);

    // Отримуємо номер рядка (ID заявки)
    const rowNumber = sheet.getLastRow();

    // Автоматично підганяємо ширину колонок
    sheet.autoResizeColumns(1, 5);

    // Повертаємо успішну відповідь
    return ContentService.createTextOutput(
      JSON.stringify({
        result: 'success',
        row: `#${rowNumber - 1}`, // Віднімаємо 1, бо перший рядок - заголовки
        message: 'Заявка успішно збережена'
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Повертаємо помилку
    return ContentService.createTextOutput(
      JSON.stringify({
        result: 'error',
        error: error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Тестова функція (необов'язково)
 * Можна запустити для перевірки що все працює
 */
function testFunction() {
  const testData = {
    parameter: {
      fullName: 'Тестовий Користувач',
      category: 'individuals',
      email: 'test@example.com',
      phone: '+380123456789'
    }
  };

  const result = doPost(testData);
  Logger.log(result.getContent());
}
