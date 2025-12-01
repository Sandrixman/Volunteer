import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    title: "Категорії постраждалих | Програма «Відновлення»",
    description: "Категорії учасників програми: фізичні особи, бізнес, громади, ВПО та інші",
}

const categories = [
    {
        id: "all_citizens",
        title: "Всі громадяни України",
        subtitle: "Моральна шкода",
        icon: "🇺🇦",
        description:
            "Компенсація за моральну шкоду, завдану внаслідок військової агресії, постійного стресу та порушення звичного укладу життя.",
        covered: ["Психологічна реабілітація", "Моральна компенсація", "Соціальна підтримка"],
        documents: ["Паспорт громадянина України", "ІПН"],
    },
    {
        id: "idp",
        title: "Тимчасово переміщені особи",
        subtitle: "ВПО",
        icon: "🧳",
        description:
            "Допомога громадянам, які були змушені покинути свої домівки через бойові дії або окупацію.",
        covered: ["Витрати на переїзд", "Оренда житла", "Втрачене майно першої необхідності"],
        documents: ["Паспорт та ІПН", "Довідка ВПО", "Документи про склад сім’ї"],
    },
    {
        id: "damaged_housing",
        title: "Пошкоджене житло",
        subtitle: "Окуповане, знищене або пошкоджене",
        icon: "🏠",
        description:
            "Компенсація власникам житлової нерухомості, яка постраждала внаслідок бойових дій, ракетних обстрілів або знаходиться в окупації.",
        covered: ["Ремонтні роботи", "Відбудова житла", "Компенсація вартості знищеного майна"],
        documents: [
            "Право власності на житло",
            "Акт обстеження (за наявності)",
            "Фотофіксація пошкоджень",
            "Витяг з реєстру (Дія)",
        ],
    },
    {
        id: "military",
        title: "Військові",
        subtitle: "Захисники та захисниці",
        icon: "🛡️",
        description:
            "Спеціальні програми підтримки для військовослужбовців Збройних Сил України та інших формувань.",
        covered: ["Лікування та реабілітація", "Соціальні виплати", "Пільгове кредитування"],
        documents: [
            "УБД або військовий квиток",
            "Довідка про поранення (за потреби)",
            "Паспорт та ІПН",
        ],
    },
    {
        id: "business_damaged",
        title: "Юридичні особи",
        subtitle: "Знищене або окуповане майно",
        icon: "🏭",
        description:
            "Компенсація збитків підприємствам, чиї активи були знищені, пошкоджені або залишились на окупованій території.",
        covered: ["Втрачене обладнання", "Пошкоджені приміщення", "Товарні запаси"],
        documents: [
            "Виписка з ЄДР",
            "Балансова довідка про активи",
            "Акти інвентаризації",
            "Заява до поліції/СБУ",
        ],
    },
]

export default function CategoriesPage() {
    return (
        <main className='py-16'>
            <div className='container-custom'>
                {/* Header */}
                <div className='max-w-4xl mx-auto text-center mb-16'>
                    <h1 className='text-4xl md:text-5xl font-bold mb-6'>Категорії постраждалих</h1>
                    <p className='text-xl text-text-secondary'>
                        Оберіть свою категорію, щоб дізнатися про умови та необхідні документи
                    </p>
                </div>

                {/* Categories Grid */}
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16'>
                    {categories.map((category) => (
                        <div key={category.id} className='card h-full flex flex-col'>
                            <div className='flex items-start gap-4 mb-4'>
                                <div className='text-5xl flex-shrink-0'>{category.icon}</div>
                                <div>
                                    <h2 className='text-2xl font-bold mb-2'>{category.title}</h2>
                                    <p className='text-text-secondary'>{category.description}</p>
                                </div>
                            </div>

                            <div className='flex-grow space-y-6'>
                                <div>
                                    <h3 className='font-bold mb-2 text-primary-blue'>
                                        Що покривається:
                                    </h3>
                                    <ul className='space-y-2'>
                                        {category.covered.map((item, idx) => (
                                            <li
                                                key={idx}
                                                className='flex items-start gap-2 text-sm text-gray-700'
                                            >
                                                <span className='text-green-500 font-bold flex-shrink-0'>
                                                    ✓
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className='mb-6'>
                                    <h3 className='font-bold mb-2 text-primary-blue'>
                                        Необхідні документи:
                                    </h3>
                                    <ul className='space-y-1'>
                                        {category.documents.map((doc, idx) => (
                                            <li
                                                key={idx}
                                                className='text-text-secondary text-sm flex items-start gap-2'
                                            >
                                                <span className='text-primary-blue flex-shrink-0'>
                                                    •
                                                </span>
                                                <span>{doc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className='mt-6 pt-6 border-t border-gray-100'>
                                <Link
                                    href={`/apply?category=${category.id}`}
                                    className='btn-primary w-full text-center block'
                                >
                                    Подати заявку
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className='card max-w-4xl mx-auto bg-blue-50 border-blue-200'>
                    <h2 className='text-2xl font-bold mb-4 text-center'>
                        Не знайшли свою категорію?
                    </h2>
                    <p className='text-text-secondary text-center mb-6'>
                        Якщо ваша ситуація не підпадає під жодну з категорій, але ви постраждали
                        внаслідок війни, зв’яжіться з нами для консультації.
                    </p>
                    <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                        <Link href='/contacts' className='btn-secondary'>
                            Зв’язатися з нами
                        </Link>
                        <Link href='/apply' className='btn-primary'>
                            Подати заяву
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    )
}
