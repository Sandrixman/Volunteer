import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Умови програми | Програма «Відновлення»",
    description: "Загальні умови участі в програмі, вимоги до документів, FAQ",
}

export default function ConditionsPage() {
    return (
        <main className='py-16'>
            <div className='container-custom'>
                {/* Header */}
                <div className='max-w-4xl mx-auto text-center mb-16'>
                    <h1 className='text-4xl md:text-5xl font-bold mb-6'>Умови програми</h1>
                    <p className='text-xl text-text-secondary'>
                        Все, що потрібно знати перед подачею заявки
                    </p>
                </div>

                {/* General Conditions */}
                <section className='mb-16'>
                    <h2 className='section-title'>Загальні умови участі</h2>
                    <div className='card max-w-4xl mx-auto'>
                        <div className='space-y-4'>
                            <div>
                                <h3 className='font-bold text-lg mb-2'>
                                    Хто може подавати заявки?
                                </h3>
                                <ul className='text-text-secondary space-y-2'>
                                    <li>• Громадяни України, які постраждали внаслідок війни</li>
                                    <li>• Юридичні особи, зареєстровані в Україні</li>
                                    <li>• ОСББ, кооперативи, громадські організації</li>
                                    <li>• Фізичні особи-підприємці</li>
                                </ul>
                            </div>

                            <div className='border-t pt-4'>
                                <h3 className='font-bold text-lg mb-2'>Основні критерії</h3>
                                <ul className='text-text-secondary space-y-2'>
                                    <li>• Наявність документального підтвердження втрат</li>
                                    <li>• Збитки завдані внаслідок бойових дій або окупації</li>
                                    <li>• Готовність надати всі необхідні документи</li>
                                    <li>• Відсутність активних судових справ щодо цього майна</li>
                                </ul>
                            </div>

                            <div className='border-t pt-4'>
                                <h3 className='font-bold text-lg mb-2'>Обмеження</h3>
                                <ul className='text-text-secondary space-y-2'>
                                    <li>
                                        • Повторна подача заявки на те саме майно не допускається
                                    </li>
                                    <li>• Заявки розглядаються в порядку надходження</li>
                                    <li>• Неповні заявки можуть бути відхилені</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Documents */}
                <section className='mb-16'>
                    <h2 className='section-title'>Вимоги до документів</h2>
                    <p className='section-subtitle'>
                        Які документи потрібно підготувати для подачі заявки
                    </p>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-8'>
                        <div className='card'>
                            <h3 className='font-bold text-lg mb-4 flex items-center gap-2'>
                                <span>📋</span> Обов’язкові документи
                            </h3>
                            <ul className='text-text-secondary space-y-2'>
                                <li>• Паспорт громадянина України (копія)</li>
                                <li>• Документи, що підтверджують право власності</li>
                                <li>• Фото/відео пошкоджень (мінімум 5 фото)</li>
                                <li>• Опис ситуації та завданих збитків</li>
                            </ul>
                        </div>

                        <div className='card'>
                            <h3 className='font-bold text-lg mb-4 flex items-center gap-2'>
                                <span>📝</span> Додаткові документи (за наявності)
                            </h3>
                            <ul className='text-text-secondary space-y-2'>
                                <li>• Акт обстеження від місцевої влади</li>
                                <li>• Довідка з поліції</li>
                                <li>• Експертний висновок про вартість збитків</li>
                                <li>• Чеки, інвойси на придбане майно</li>
                            </ul>
                        </div>
                    </div>

                    <div className='card max-w-4xl mx-auto mt-6 bg-yellow-50 border-yellow-200'>
                        <h3 className='font-bold mb-2 flex items-center gap-2'>
                            <span>⚠️</span> Важливо
                        </h3>
                        <ul className='text-text-secondary space-y-1 text-sm'>
                            <li>
                                • Всі документи можна завантажити в форматах: JPG, PNG, PDF, DOC,
                                DOCX
                            </li>
                            <li>• Максимальний розмір одного файлу: 10 МБ</li>
                            <li>• Документи мають бути чіткими та читабельними</li>
                            <li>• Дані в документах повинні співпадати з даними в заявці</li>
                        </ul>
                    </div>
                </section>

                {/* Privacy */}
                <section className='mb-16'>
                    <div className='card max-w-4xl mx-auto'>
                        <h2 className='text-2xl font-bold mb-4'>Обробка персональних даних</h2>
                        <p className='text-text-secondary mb-4'>
                            Ми гарантуємо захист ваших персональних даних відповідно до Закону
                            України «Про захист персональних даних» та GDPR. Дані використовуються
                            виключно для обробки вашої заявки та не передаються третім особам без
                            вашої згоди.
                        </p>
                        <Link href='/privacy' className='text-primary-blue hover:underline'>
                            Детальніше в Політиці конфіденційності →
                        </Link>
                    </div>
                </section>

                {/* FAQ */}
                <section className='mb-16'>
                    <h2 className='section-title'>Часті питання (FAQ)</h2>
                    <div className='max-w-4xl mx-auto space-y-4 mt-8'>
                        {[
                            {
                                q: "Скільки часу займає розгляд заявки?",
                                a: "Середній термін розгляду — 14 робочих днів з моменту подачі повного комплекту документів.",
                            },
                            {
                                q: "Чи обов’язково подавати заявку онлайн?",
                                a: "Онлайн-подача рекомендована для швидкості, але ви також можете звернутися особисто до нашого офісу.",
                            },
                            {
                                q: "Чи потрібно бути членом якоїсь організації?",
                                a: "Ні, членство не є обов’язковим. Програма доступна всім громадянам України.",
                            },
                            {
                                q: "Що робити, якщо у мене немає всіх документів?",
                                a: "Зв’яжіться з нами для консультації. Ми допоможемо визначити мінімально необхідний пакет документів.",
                            },
                            {
                                q: "Чи можна подати заявку за іншу особу?",
                                a: "Так, за наявності нотаріально завіреної довіреності.",
                            },
                            {
                                q: "Як я дізнаюся про статус моєї заявки?",
                                a: "Після подачі заявки ви отримаєте номер для відстеження. Також ми надішлемо оновлення на вказану електронну пошту.",
                            },
                        ].map((faq, idx) => (
                            <div key={idx} className='card'>
                                <h3 className='font-bold mb-2'>{faq.q}</h3>
                                <p className='text-text-secondary'>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className='text-center'>
                    <div className='card max-w-2xl mx-auto bg-blue-50 border-blue-200'>
                        <h2 className='text-2xl font-bold mb-4'>Готові розпочати?</h2>
                        <p className='text-text-secondary mb-6'>
                            Ознайомтеся з категоріями та умовами участі або подайте заяву зараз
                        </p>
                        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                            <Link href='/categories' className='btn-secondary'>
                                Переглянути категорії
                            </Link>
                            <Link href='/apply' className='btn-primary'>
                                Подати заяву
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}
