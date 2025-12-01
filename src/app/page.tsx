import Link from "next/link"

export default function Home() {
    return (
        <main>
            {/* Hero Section */}
            <section className='bg-linear-to-b from-blue-50 to-white py-20'>
                <div className='container-custom'>
                    <div className='max-w-4xl mx-auto text-center'>
                        <h1 className='text-4xl md:text-6xl text-primary font-bold mb-6 text-balance'>
                            Програма <span className='text-primary-blue'>«Відновлення»</span> —
                            виплати постраждалим українцям через споживче товариство
                        </h1>
                        <p className='text-xl text-secondary mb-8 max-w-2xl mx-auto'>
                            Ми об’єднуємо постраждалих громадян України в споживче товариство (СТ)
                            та допомагаємо їм отримати компенсацію за рахунок партнерів, фондів і
                            донорів зі США протягом 7-річної програми.
                        </p>
                        <div className='flex flex-col sm:flex-row gap-4 justify-center mb-8'>
                            <Link href='/apply' className='btn-primary text-lg'>
                                Подати заяву
                            </Link>
                        </div>
                        <p className='text-lg text-secondary max-w-3xl mx-auto'>
                            Програма працює для п’яти категорій постраждалих, для яких передбачені
                            виплати після верифікації та вступу до споживчого товариства. Перша
                            черга виплат відкриється приблизно через 11 місяців і кілька тижнів від
                            сьогодні; надалі черги формуються щокварталу протягом 7 років.
                        </p>
                    </div>
                </div>
            </section>

            {/* П'ять категорій */}
            <section className='py-16 bg-white'>
                <div className='container-custom'>
                    <h2 className='section-title'>П’ять основних категорій</h2>
                    <div className='max-w-3xl mx-auto mt-8'>
                        <ul className='space-y-4 text-lg'>
                            <li className='flex gap-3'>
                                <span className='text-primary-blue font-bold'>1.</span>
                                <span>
                                    Всі громадяни України (включно з дітьми) — моральна шкода.
                                </span>
                            </li>
                            <li className='flex gap-3'>
                                <span className='text-primary-blue font-bold'>2.</span>
                                <span>Внутрішньо переміщені особи (ВПО).</span>
                            </li>
                            <li className='flex gap-3'>
                                <span className='text-primary-blue font-bold'>3.</span>
                                <span>
                                    Власники пошкодженого, окупованого або зруйнованого житла (з
                                    2014 року).
                                </span>
                            </li>
                            <li className='flex gap-3'>
                                <span className='text-primary-blue font-bold'>4.</span>
                                <span>
                                    Всі військові (УБД, військові без УБД, поранені, родини
                                    загиблих).
                                </span>
                            </li>
                            <li className='flex gap-3'>
                                <span className='text-primary-blue font-bold'>5.</span>
                                <span>
                                    Юридичні особи зі зруйнованим, окупованим або пошкодженим майном
                                    (з 2014 року, лише прямі збитки).
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* СТ */}
            <section className='py-16 bg-bg-light'>
                <div className='container-custom'>
                    <div className='max-w-3xl mx-auto'>
                        <h2 className='section-title'>СТ (споживче товариство)</h2>
                        <p className='text-lg text-secondary text-center mt-6'>
                            Споживче товариство (СТ) – це спільне об’єднання постраждалих громадян
                            України, через яке організується участь у програмі «Відновлення»,
                            ведеться облік членів, формуються черги на виплати та забезпечується
                            прозорий розподіл компенсацій.
                        </p>
                    </div>
                </div>
            </section>

            {/* Як це працює */}
            <section className='py-16 bg-white'>
                <div className='container-custom'>
                    <h2 className='section-title'>Як це працює</h2>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12'>
                        {[
                            {
                                step: "1",
                                title: "Вступ до споживчого товариства (СТ)",
                                desc: "Заповнення заяви та реєстрація як члена СТ. СТ — це спільне об'єднання постраждалих громадян України.",
                                icon: "📋",
                            },
                            {
                                step: "2",
                                title: "Подача заявки на участь у програмі «Відновлення»",
                                desc: "Вибір категорії постраждалого й заповнення анкети на сайті.",
                                icon: "📄",
                            },
                            {
                                step: "3",
                                title: "Перевірка даних і включення до черги",
                                desc: "Після верифікації даних і документів учасник включається до черги з урахуванням соціального пріоритету та дати першої подачі заявки.",
                                icon: "✅",
                            },
                            {
                                step: "4",
                                title: "Виплати",
                                desc: "Здійснюються за рахунок партнерів, фондів та донорів зі США в межах поквартальних черг протягом 7 років.",
                                icon: "�",
                            },
                        ].map((item) => (
                            <div key={item.step} className='text-center'>
                                <div className='w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl'>
                                    {item.icon}
                                </div>
                                <div className='text-sm font-semibold text-primary-blue mb-2'>
                                    Крок {item.step}
                                </div>
                                <h3 className='font-bold text-lg mb-2'>{item.title}</h3>
                                <p className='text-sm text-secondary'>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Links */}
            <section className='py-16 bg-bg-light'>
                <div className='container-custom'>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                        <Link href='/program' className='card group hover:border-primary-blue'>
                            <h3 className='font-bold text-xl mb-2 group-hover:text-primary-blue transition-colors'>
                                Дізнатися більше про програму →
                            </h3>
                            <p className='text-secondary'>
                                Детальна інформація про умови, етапи та переваги програми
                            </p>
                        </Link>

                        <Link href='/categories' className='card group hover:border-primary-blue'>
                            <h3 className='font-bold text-xl mb-2 group-hover:text-primary-blue transition-colors'>
                                Переглянути категорії постраждалих →
                            </h3>
                            <p className='text-secondary'>
                                Фізичні особи, бізнес, громади та інші категорії учасників
                            </p>
                        </Link>

                        <Link href='/conditions' className='card group hover:border-primary-blue'>
                            <h3 className='font-bold text-xl mb-2 group-hover:text-primary-blue transition-colors'>
                                Умови участі в програмі →
                            </h3>
                            <p className='text-secondary'>
                                Вимоги до учасників, документи та часті питання
                            </p>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
