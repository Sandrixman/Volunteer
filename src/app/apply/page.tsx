import { Metadata } from "next";
import { Suspense } from "react";
import ApplicationForm from "@/components/ApplicationForm";

export const metadata: Metadata = {
  title: "Подати заявку | Програма «Відновлення»",
  description: "Заповніть форму заявки на отримання допомоги за програмою відновлення",
};

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="container-custom py-16 text-center">Завантаження...</div>}>
      <ApplicationForm />
    </Suspense>
  );
}
