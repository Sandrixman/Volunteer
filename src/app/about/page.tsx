import { Metadata } from "next"

export const metadata: Metadata = {
    title: "Про нас | Програма «Відновлення»",
    description: "Інформація про організацію, місія, цілі та основні принципи програми відновлення",
}

export default function AboutPage() {
    return (
        <main className='py-16'>
            <div className='container-custom'>
                {/* Header */}
                <div className='max-w-4xl mx-auto text-center mb-16'>
                    <h1 className='text-4xl md:text-5xl font-bold mb-6'>Про нас</h1>
                    <p className='text-xl text-text-secondary'>
                        Ми — організація, створена для підтримки тих, хто постраждав внаслідок війни
                    </p>
                </div>

                {/* Mission */}
                <section className='mb-16'>
                    <div className='card max-w-4xl mx-auto'>
                        <h2 className='text-3xl font-bold mb-6 text-center'>Наша місія</h2>
                        <p className='text-lg text-text-secondary leading-relaxed mb-4'>
                            Програма «Відновлення» створена з метою надання комплексної підтримки
                            громадянам та бізнесу, які постраждали внаслідок війни. Ми прагнемо
                            забезпечити швидку, прозору та ефективну систему компенсації втрат та
                            відновлення нормального життя.
                        </p>
                        <p className='text-lg text-text-secondary leading-relaxed'>
                            Наша команда складається з досвідчених юристів, економістів та
                            соціальних працівників, які працюють заради того, щоб кожен постраждалий
                            отримав необхідну допомогу та підтримку.
                        </p>
                    </div>
                </section>

                {/* Principles */}
                <section className='mb-16'>
                    <h2 className='section-title'>Наші принципи</h2>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-8'>
                        <div className='card text-center'>
                            <div className='text-5xl mb-4'>🔍</div>
                            <h3 className='text-xl font-bold mb-3'>Прозорість</h3>
                            <p className='text-text-secondary'>
                                Відкрита та зрозуміла процедура розгляду заяв. Ви завжди знаєте, на
                                якому етапі перебуває ваша заявка.
                            </p>
                        </div>

                        <div className='card text-center'>
                            <div className='text-5xl mb-4'>⚖️</div>
                            <h3 className='text-xl font-bold mb-3'>Законність</h3>
                            <p className='text-text-secondary'>
                                Всі наші дії здійснюються у відповідності з чинним законодавством
                                України та міжнародними стандартами.
                            </p>
                        </div>

                        <div className='card text-center'>
                            <div className='text-5xl mb-4'>🔒</div>
                            <h3 className='text-xl font-bold mb-3'>Конфіденційність</h3>
                            <p className='text-text-secondary'>
                                Ваші персональні дані захищені та використовуються виключно для
                                обробки заяви відповідно до законодавства.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Partners */}
                <section className='mb-16'>
                    <h2 className='section-title'>Наші партнери</h2>
                    <p className='section-subtitle'>
                        Ми співпрацюємо з провідними організаціями та установами
                    </p>

                    <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mt-8'>
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className='card flex items-center justify-center h-32'>
                                <div className='text-gray-400 text-sm'>Логотип партнера {i}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Documents */}
                <section>
                    <div className='card max-w-4xl mx-auto'>
                        <h2 className='text-2xl font-bold mb-4'>Документи</h2>
                        <ul className='space-y-3'>
                            <li>
                                <a
                                    href='#'
                                    className='text-primary-blue hover:underline flex items-center gap-2'
                                >
                                    <span>📄</span> Статутні документи організації
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-primary-blue hover:underline flex items-center gap-2'
                                >
                                    <span>📊</span> Звіт про діяльність за 2024 рік
                                </a>
                            </li>
                            <li>
                                <a
                                    href='#'
                                    className='text-primary-blue hover:underline flex items-center gap-2'
                                >
                                    <span>📋</span> Положення про програму відновлення
                                </a>
                            </li>
                        </ul>
                    </div>
                </section>
            </div>
        </main>
    )
}
