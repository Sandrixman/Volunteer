"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useSearchParams } from "next/navigation"

// ВАЖЛИВО: Після налаштування Google Apps Script, вставте URL сюди
const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbx8n-pHqFUsA-4YA68K-clL1UoTUCHQ9efR6t-bztmb72Pn6IMEDhb8XFK78-VaLV2H/exec"
// Інструкція в файлі: google-apps-script.js

const applicationSchema = z.object({
    fullName: z.string().min(3, "Введіть повне ПІБ"),
    category: z.string().min(1, "Оберіть категорію"),
    email: z.string().email("Введіть коректний email"),
    phone: z.string().min(10, "Введіть коректний номер телефону"),
})

type ApplicationFormData = z.infer<typeof applicationSchema>

const categories = [
    { value: "all_citizens", label: "Всі громадяни України (моральна шкода)" },
    { value: "idp", label: "Тимчасово переміщені особи" },
    { value: "damaged_housing", label: "Громадяни у яких окуповане, знищене або пошкоджено житло" },
    { value: "military", label: "Військові" },
    { value: "business_damaged", label: "Юридичні особи у яких було окуповане або знищене майно" },
]

export default function ApplicationForm() {
    const searchParams = useSearchParams()
    const categoryFromUrl = searchParams.get("category") || ""

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [applicationNumber, setApplicationNumber] = useState("")

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
    } = useForm<ApplicationFormData>({
        resolver: zodResolver(applicationSchema),
        defaultValues: {
            category: categoryFromUrl,
        },
    })

    // Встановлюємо категорію з URL при завантаженні компонента
    useEffect(() => {
        if (categoryFromUrl) {
            setValue("category", categoryFromUrl)
        }
    }, [categoryFromUrl, setValue])

    const onSubmit = async (data: ApplicationFormData) => {
        setIsSubmitting(true)

        try {
            // Відправка на Google Apps Script
            const formData = new FormData()
            formData.append("fullName", data.fullName)
            formData.append("category", data.category)
            formData.append("email", data.email)
            formData.append("phone", data.phone)

            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                body: formData,
            })

            const result = await response.json()

            if (result.result === "success") {
                setApplicationNumber(result.row || `#${Math.floor(Math.random() * 100000)}`)
            } else {
                throw new Error(result.error || "Помилка відправки")
            }

            setSubmitSuccess(true)
            reset()
            window.scrollTo({ top: 0, behavior: "smooth" })
        } catch (error) {
            console.error("Submission error:", error)
            alert("Сталася помилка при відправці. Спробуйте ще раз або зв’яжіться з нами.")
        } finally {
            setIsSubmitting(false)
        }
    }

    if (submitSuccess) {
        return (
            <div className='container-custom py-16'>
                <div className='max-w-2xl mx-auto card bg-green-50 border-green-200 text-center'>
                    <div className='text-6xl mb-4'>✅</div>
                    <h2 className='text-3xl font-bold mb-4 text-green-800'>Заявку надіслано!</h2>
                    <p className='text-lg text-gray-700 mb-4'>
                        Дякуємо! Ваша заявка успішно зареєстрована в системі.
                    </p>
                    <p className='text-gray-600 mb-6'>
                        Номер заявки:{" "}
                        <span className='font-mono font-bold text-xl'>{applicationNumber}</span>
                    </p>
                    <p className='text-gray-600 mb-6'>
                        Ми зв’яжемося з вами протягом 3-5 робочих днів на вказаний контакт.
                    </p>
                    <button onClick={() => setSubmitSuccess(false)} className='btn-primary'>
                        Подати ще одну заявку
                    </button>
                </div>
            </div>
        )
    }

    return (
        <main className='py-16'>
            <div className='container-custom'>
                {/* Header */}
                <div className='max-w-4xl mx-auto text-center mb-12'>
                    <h1 className='text-4xl md:text-5xl font-bold mb-6'>Подати заявку</h1>
                    <p className='text-xl text-text-secondary'>
                        Заповніть форму нижче, і ми зв’яжемося з вами найближчим часом
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)} className='max-w-2xl mx-auto'>
                    <div className='card space-y-6'>
                        {/* Category */}
                        <div>
                            <label className='block font-medium mb-2'>
                                Категорія<span className='text-red-500'>*</span>
                            </label>
                            <select
                                {...register("category")}
                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-base'
                            >
                                <option value=''>Оберіть категорію</option>
                                {categories.map((cat) => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                            {errors.category && (
                                <p className='text-red-500 text-sm mt-1'>
                                    {errors.category.message}
                                </p>
                            )}
                        </div>

                        {/* Full Name */}
                        <div>
                            <label className='block font-medium mb-2'>
                                ПІБ<span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='text'
                                {...register("fullName")}
                                placeholder='Іванов Іван Іванович'
                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-base'
                            />
                            {errors.fullName && (
                                <p className='text-red-500 text-sm mt-1'>
                                    {errors.fullName.message}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className='block font-medium mb-2'>
                                Email<span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='email'
                                {...register("email")}
                                placeholder='example@mail.com'
                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-base'
                            />
                            {errors.email && (
                                <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className='block font-medium mb-2'>
                                Телефон<span className='text-red-500'>*</span>
                            </label>
                            <input
                                type='tel'
                                {...register("phone")}
                                placeholder='+380 XX XXX XX XX'
                                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-base'
                            />
                            {errors.phone && (
                                <p className='text-red-500 text-sm mt-1'>{errors.phone.message}</p>
                            )}
                        </div>

                        {/* Info */}
                        <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
                            <p className='text-sm text-gray-700'>
                                ℹ️ Після відправки заявки наш менеджер зв’яжеться з вами для
                                уточнення деталей та надання подальших інструкцій.
                            </p>
                        </div>

                        {/* Submit */}
                        <button
                            type='submit'
                            disabled={isSubmitting}
                            className='btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {isSubmitting ? "Надсилання..." : "Надіслати заявку"}
                        </button>
                    </div>
                </form>

                {/* Additional info */}
                <div className='max-w-2xl mx-auto mt-8'>
                    <div className='card bg-gray-50'>
                        <h3 className='font-bold mb-3'>Що далі?</h3>
                        <ol className='space-y-2 text-sm text-text-secondary'>
                            <li>1️⃣ Ви отримаєте номер заявки</li>
                            <li>2️⃣ Протягом 3-5 робочих днів з вами зв’яжеться менеджер</li>
                            <li>
                                3️⃣ Менеджер уточнить деталі та надасть список необхідних документів
                            </li>
                            <li>
                                4️⃣ Після перевірки документів буде прийнято рішення про допомогу
                            </li>
                        </ol>
                    </div>
                </div>
            </div>
        </main>
    )
}
