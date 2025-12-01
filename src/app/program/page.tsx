import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Програма відновлення | Детальна інформація",
  description: "Детальний опис програми відновлення: що таке програма, види компенсацій, етапи роботи",
};

export default function ProgramPage() {
  return (
    <main className="py-16">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Програма відновлення
          </h1>
          <p className="text-xl text-text-secondary">
            Комплексна підтримка для відновлення після втрат
          </p>
        </div>

        {/* What is it */}
        <section className="mb-16">
          <div className="card max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Що таке програма відновлення?</h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-4">
              Програма «Відновлення» - це державно-громадська ініціатива, спрямована на
              відшкодування втрат та підтримку громадян і бізнесу, які постраждали внаслідок
              війни. Програма покриває широкий спектр пошкоджень та втрат.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              Ми надаємо не лише фінансову підтримку, а й юридичний супровід, консультації
              та допомогу на всіх етапах відновлення.
            </p>
          </div>
        </section>

        {/* Types of Compensation */}
        <section className="mb-16">
          <h2 className="section-title">Види компенсації</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="card">
              <div className="text-4xl mb-4">🏠</div>
              <h3 className="text-xl font-bold mb-3">Житло та нерухомість</h3>
              <ul className="text-text-secondary space-y-2">
                <li>• Часткове або повне руйнування житла</li>
                <li>• Пошкодження комунальної інфраструктури</li>
                <li>• Втрата доступу до житла</li>
              </ul>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">🏭</div>
              <h3 className="text-xl font-bold mb-3">Бізнес та майно</h3>
              <ul className="text-text-secondary space-y-2">
                <li>• Пошкодження виробничих потужностей</li>
                <li>• Втрата обладнання та товарів</li>
                <li>• Упущена вигода через зупинку діяльності</li>
              </ul>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">🚗</div>
              <h3 className="text-xl font-bold mb-3">Транспорт</h3>
              <ul className="text-text-secondary space-y-2">
                <li>• Пошкодження або знищення автомобілів</li>
                <li>• Сільськогосподарська техніка</li>
                <li>• Комерційний транспорт</li>
              </ul>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">🌾</div>
              <h3 className="text-xl font-bold mb-3">Сільське господарство</h3>
              <ul className="text-text-secondary space-y-2">
                <li>• Знищення врожаю</li>
                <li>• Пошкодження земельних ділянок</li>
                <li>• Втрата худоби та птиці</li>
              </ul>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mb-16">
          <h2 className="section-title">Схема роботи програми</h2>
          <p className="section-subtitle">
            Чіткий та прозорий процес від подачі заяви до отримання допомоги
          </p>

          <div className="max-w-4xl mx-auto mt-12 space-y-6">
            {[
              {
                step: 1,
                title: "Реєстрація / подача заяви",
                desc: "Заповніть онлайн-форму та завантажте необхідні документи. Ви отримаєте номер заявки для відстеження статусу.",
              },
              {
                step: 2,
                title: "Перевірка документів",
                desc: "Наша команда перевіряє достовірність наданої інформації та комплектність документів. Термін: 5-7 робочих днів.",
              },
              {
                step: 3,
                title: "Оцінка збитків",
                desc: "Експерти проводять оцінку розміру завданої шкоди на основі наданих документів та, за потреби, виїзної інспекції.",
              },
              {
                step: 4,
                title: "Прийняття рішення",
                desc: "Комісія розглядає заявку та приймає рішення про надання компенсації. Ви отримуєте повідомлення про результат.",
              },
            ].map((item) => (
              <div key={item.step} className="card flex gap-6">
                <div className="flex-shrink-0 w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-text-secondary">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-16">
          <h2 className="section-title">Переваги програми</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="card text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Швидкий розгляд</h3>
              <p className="text-text-secondary">
                Середній термін розгляду заявки - 14 робочих днів
              </p>
            </div>

            <div className="card text-center">
              <div className="text-5xl mb-4">👨‍⚖️</div>
              <h3 className="text-xl font-bold mb-3">Юридичний супровід</h3>
              <p className="text-text-secondary">
                Безкоштовні консультації юристів на всіх етапах
              </p>
            </div>

            <div className="card text-center">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3">Онлайн-сервіси</h3>
              <p className="text-text-secondary">
                Відстеження статусу заявки та комунікація онлайн
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <div className="card max-w-2xl mx-auto bg-blue-50 border-blue-200">
            <h2 className="text-2xl font-bold mb-4">Готові подати заяву?</h2>
            <p className="text-text-secondary mb-6">
              Ознайомтеся з категоріями та умовами участі або подайте заяву зараз
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/categories" className="btn-secondary">
                Переглянути категорії
              </Link>
              <Link href="/apply" className="btn-primary">
                Подати заяву
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
