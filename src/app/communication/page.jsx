import React from "react";
import CommunicationPage from "../../components/CommunicationPage/CommunicationPage";
import { pageMetadata } from "@/data/site";


export const metadata = pageMetadata({
  title: "İletişim | Ankara Matematik Özel Ders | Lokasyon Matematik",
  description:
    "Ankara’da yüz yüze veya online matematik özel dersi için telefon, WhatsApp ya da form ile ulaşın. Ücretsiz tanışma dersinizi planlayalım.",
  path: "/communication",
});

export default function Communication() {
    return (
        <CommunicationPage />
    )
}
