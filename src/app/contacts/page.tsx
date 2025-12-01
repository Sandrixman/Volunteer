import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Контакти | Програма «Відновлення»",
    description: "Контактна інформація, адреса офісу, форма зворотного зв’язку",
}

export default function ContactsPage() {
    return (
        <main className='py-16'>
            <div className='container-custom'>
                {/* Header */}
                <div className='max-w-4xl mx-auto text-center mb-16'>
                    <h1 className='text-4xl md:text-5xl font-bold mb-6'>Контакти</h1>
                    <p className='text-xl text-text-secondary'>
                        Зв’яжіться з нами для консультацій та підтримки
                    </p>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                    {/* Contact Info */}
                    <div className='space-y-6'>
                        <div className='card'>
                            <h2 className='text-2xl font-bold mb-6'>Контактна інформація</h2>

                            <div className='space-y-4'>
                                <div>
                                    <h3 className='font-bold mb-2 flex items-center gap-2'>
                                        <span>🏢</span> Юридична назва
                                    </h3>
                                    <p className='text-text-secondary'>
                                        Благодійна організація «Програма Відновлення»
                                    </p>
                                </div>

                                <div className='border-t pt-4'>
                                    <h3 className='font-bold mb-2 flex items-center gap-2'>
                                        <span>📍</span> Адреса офісу
                                    </h3>
                                    <p className='text-text-secondary'>
                                        01001, м. Київ, вул. Хрещатик, 1<br />
                                        (Вхід з боку Майдану Незалежності)
                                    </p>
                                </div>

                                <div className='border-t pt-4'>
                                    <h3 className='font-bold mb-2 flex items-center gap-2'>
                                        <span>📞</span> Телефони
                                    </h3>
                                    <p className='text-text-secondary'>
                                        Гаряча лінія:{" "}
                                        <a
                                            href='tel:0800XXXXXX'
                                            className='text-primary-blue hover:underline'
                                        >
                                            0 800 XXX XXX
                                        </a>{" "}
                                        (безкоштовно)
                                        <br />
                                        Офіс:{" "}
                                        <a
                                            href='tel:+380XXXXXXXXX'
                                            className='text-primary-blue hover:underline'
                                        >
                                            +380 XX XXX XX XX
                                        </a>
                                    </p>
                                </div>

                                <div className='border-t pt-4'>
                                    <h3 className='font-bold mb-2 flex items-center gap-2'>
                                        <span>✉️</span> Email
                                    </h3>
                                    <p className='text-text-secondary'>
                                        Загальні питання:{" "}
                                        <a
                                            href='mailto:info@recovery.ua'
                                            className='text-primary-blue hover:underline'
                                        >
                                            info@recovery.ua
                                        </a>
                                        <br />
                                        Підтримка:{" "}
                                        <a
                                            href='mailto:support@recovery.ua'
                                            className='text-primary-blue hover:underline'
                                        >
                                            support@recovery.ua
                                        </a>
                                    </p>
                                </div>

                                <div className='border-t pt-4'>
                                    <h3 className='font-bold mb-2 flex items-center gap-2'>
                                        <span>🕐</span> Години роботи
                                    </h3>
                                    <p className='text-text-secondary'>
                                        Понеділок — П’ятниця: 9:00 — 18:00
                                        <br />
                                        Субота — Неділя: вихідні
                                        <br />
                                        <span className='text-sm'>
                                            (Гаряча лінія працює цілодобово)
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className='card h-64 flex items-center justify-center bg-gray-100'>
                            <div className='text-center text-gray-500'>
                                <div className='text-4xl mb-2'>🗺️</div>
                                <p>Тут буде карта з позначкою офісу</p>
                                <p className='text-sm'>(Google Maps / OpenStreetMap)</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div>
                        <div className='card'>
                            <h2 className='text-2xl font-bold mb-6'>Форма зворотного зв’язку</h2>
                            <form className='space-y-4'>
                                <div>
                                    <label htmlFor='name' className='block font-medium mb-2'>
                                        Ім’я<span className='text-red-500'>*</span>
                                    </label>
                                    <input
                                        type='text'
                                        id='name'
                                        name='name'
                                        required
                                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent'
                                        placeholder='Ваше ім’я'
                                    />
                                </div>

                                <div>
                                    <label htmlFor='contact' className='block font-medium mb-2'>
                                        Телефон або Email<span className='text-red-500'>*</span>
                                    </label>
                                    <input
                                        type='text'
                                        id='contact'
                                        name='contact'
                                        required
                                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent'
                                        placeholder='+380 XX XXX XX XX або email@example.com'
                                    />
                                </div>

                                <div>
                                    <label htmlFor='subject' className='block font-medium mb-2'>
                                        Тема звернення
                                    </label>
                                    <select
                                        id='subject'
                                        name='subject'
                                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent'
                                    >
                                        <option value=''>Оберіть тему</option>
                                        <option value='consultation'>Консультація</option>
                                        <option value='status'>Статус заявки</option>
                                        <option value='documents'>Питання про документи</option>
                                        <option value='technical'>Технічна підтримка</option>
                                        <option value='other'>Інше</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor='message' className='block font-medium mb-2'>
                                        Повідомлення<span className='text-red-500'>*</span>
                                    </label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        required
                                        rows={6}
                                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent resize-none'
                                        placeholder='Опишіть ваше питання або ситуацію'
                                    ></textarea>
                                </div>

                                <button type='submit' className='btn-primary w-full'>
                                    Надіслати повідомлення
                                </button>

                                <p className='text-sm text-text-secondary text-center'>
                                    Ми відповімо на ваше звернення протягом 24 годин
                                </p>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Additional Info */}
                <div className='card max-w-4xl mx-auto mt-8 bg-blue-50 border-blue-200'>
                    <h3 className='font-bold text-lg mb-3'>Додаткова інформація</h3>
                    <p className='text-text-secondary mb-4'>
                        Якщо ви вже подали заявку і хочете дізнатися про її статус, будь ласка,
                        зверніться до нас, вказавши номер заявки.
                    </p>
                    <p className='text-text-secondary'>
                        Для питань, що потребують негайного вирішення, телефонуйте на гарячу лінію:
                        <span className='font-bold text-primary-blue'> 0 800 XXX XXX</span> (працює
                        цілодобово)
                    </p>
                </div>
            </div>
        </main>
    )
}
