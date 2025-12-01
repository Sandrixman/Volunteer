import Link from "next/link"

export default function Footer() {
    return (
        <footer className='bg-gray-900 text-white relative'>
            {/* Орнамент зверху */}
            <div className='vyshyvanka-pattern absolute top-0 left-0 z-10'></div>

            <div className='pt-24 pb-8 relative z-0'>
                <div className='container-custom'>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
                        {/* About */}
                        <div>
                            <h3 className='text-white font-bold text-lg mb-4'>
                                Програма «Відновлення»
                            </h3>
                            <p className='text-sm text-gray-300'>
                                — виплати постраждалим українцям через споживче товариство
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className='text-white font-bold text-lg mb-4'>Швидкі посилання</h3>
                            <ul className='space-y-2 text-sm text-gray-300'>
                                <li>
                                    <Link
                                        href='/about'
                                        className='hover:text-white transition-colors'
                                    >
                                        Про нас
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href='/program'
                                        className='hover:text-white transition-colors'
                                    >
                                        Програма відновлення
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href='/apply'
                                        className='hover:text-white transition-colors'
                                    >
                                        Подати заяву
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href='/privacy'
                                        className='hover:text-white transition-colors'
                                    >
                                        Політика конфіденційності
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3 className='text-white font-bold text-lg mb-4'>Контакти</h3>
                            <ul className='space-y-2 text-sm text-gray-300'>
                                <li>Email: info@recovery.ua</li>
                                <li className='flex items-center gap-2'>
                                    <a
                                        href='https://t.me/shinhold'
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='hover:opacity-80 transition-opacity'
                                        aria-label='Telegram @shinhold'
                                    >
                                        <svg
                                            width='28'
                                            height='28'
                                            viewBox='0 0 24 24'
                                            fill='currentColor'
                                            xmlns='http://www.w3.org/2000/svg'
                                        >
                                            <path d='M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161l-1.785 8.417c-.134.601-.486.75-.984.466l-2.717-2.002-1.31 1.26c-.145.146-.267.268-.546.268l.195-2.767 5.046-4.558c.219-.195-.048-.304-.342-.109l-6.24 3.93-2.686-.839c-.584-.182-.595-.584.121-.864l10.5-4.048c.486-.182.913.109.748.865z' />
                                        </svg>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className='border-t border-gray-800 pt-8 text-center text-gray-400 text-sm'>
                        <p>
                            © {new Date().getFullYear()} Програма «Відновлення». Всі права захищено.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
