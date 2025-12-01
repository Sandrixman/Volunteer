import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Політика конфіденційності | Програма «Відновлення»",
    description: "Політика обробки та захисту персональних даних",
}

export default function PrivacyPage() {
    return (
        <main className='py-16'>
            <div className='container-custom'>
                <div className='max-w-4xl mx-auto'>
                    <h1 className='text-4xl font-bold mb-8'>Політика конфіденційності</h1>

                    <div className='card space-y-8'>
                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                1. Загальні положення
                            </h2>
                            <p className='mb-4'>
                                Ми серйозно ставимося до захисту ваших персональних даних. Ця
                                Політика конфіденційності пояснює, які дані ми збираємо, як ми їх
                                використовуємо та як захищаємо.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                2. Збір інформації
                            </h2>
                            <p className='mb-4'>
                                Ми збираємо інформацію, яку ви надаєте нам добровільно при
                                заповненні форми заявки на сайті Програми «Відновлення». Це може
                                включати:
                            </p>
                            <ul className='list-disc pl-6 space-y-2'>
                                <li>Прізвище, ім’я, по батькові;</li>
                                <li>Контактні дані (номер телефону, адреса електронної пошти);</li>
                                <li>Інформацію про пошкоджене майно;</li>
                                <li>Документи, що підтверджують особу та право власності.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                3. Використання інформації
                            </h2>
                            <p className='mb-4'>
                                Зібрана інформація використовується виключно для:
                            </p>
                            <ul className='list-disc pl-6 space-y-2'>
                                <li>Обробки вашої заявки на отримання допомоги;</li>
                                <li>Зв’язку з вами для уточнення деталей;</li>
                                <li>Надання консультацій та підтримки;</li>
                                <li>
                                    Внутрішньої звітності та аналітики (у знеособленому вигляді).
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                4. Захист даних
                            </h2>
                            <p>
                                Ми вживаємо всіх необхідних технічних та організаційних заходів для
                                захисту ваших персональних даних від несанкціонованого доступу,
                                зміни, розкриття або знищення. Доступ до даних мають лише
                                уповноважені співробітники та волонтери, які підписали угоду про
                                нерозголошення.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                5. Передача третім особам
                            </h2>
                            <p>
                                Ми не продаємо, не обмінюємо та не передаємо ваші персональні дані
                                стороннім компаніям, організаціям або приватним особам, за винятком
                                випадків, передбачених законодавством України, або якщо це необхідно
                                для надання вам допомоги (наприклад, передача даних партнерським
                                благодійним фондам).
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                6. Ваші права
                            </h2>
                            <p className='mb-4'>Ви маєте право:</p>
                            <ul className='list-disc pl-6 space-y-2'>
                                <li>Отримати інформацію про те, які ваші дані ми обробляємо;</li>
                                <li>Вимагати виправлення неточних даних;</li>
                                <li>
                                    Вимагати видалення ваших даних (якщо це не суперечить
                                    законодавству);
                                </li>
                                <li>Відкликати згоду на обробку даних.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                7. Cookies та технології відстеження
                            </h2>
                            <p>
                                Наш сайт може використовувати файли cookie для покращення
                                користувацького досвіду та аналізу відвідуваності. Ви можете
                                відключити cookie в налаштуваннях вашого браузера, проте це може
                                вплинути на функціональність сайту.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                8. Зміни до політики
                            </h2>
                            <p>
                                Ми залишаємо за собою право вносити зміни до цієї Політики
                                конфіденційності. Оновлена версія завжди буде доступна на цій
                                сторінці.
                            </p>
                        </section>

                        <section>
                            <h2 className='text-2xl font-bold mb-4 text-primary-blue'>
                                9. Контакти
                            </h2>
                            <p>
                                Якщо у вас виникли запитання щодо цієї Політики конфіденційності,
                                будь ласка, зв’яжіться з нами:
                            </p>
                            <ul className='mt-2 space-y-1'>
                                <li>
                                    <strong>Email:</strong> privacy@recovery.ua
                                </li>
                                <li>
                                    <strong>Телефон:</strong> 0 800 XXX XXX
                                </li>
                            </ul>
                        </section>

                        <div className='border-t pt-6 text-sm text-text-secondary'>
                            <p>
                                Дата останнього оновлення: {new Date().toLocaleDateString("uk-UA")}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
