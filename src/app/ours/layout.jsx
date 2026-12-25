import JsonLd from "@/components/jsonLd/jsonLd";
import { breadcrumbSchema, pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: "Samet Hoca Kimdir? | Ankara Matematik Özel Ders",
  description:
    "8 yılı aşkın birebir ders deneyimi, ezberden uzak eğitim yaklaşımı, sıkça sorulan sorular ve öğrenci başarıları.",
  path: "/ours",
});

export default function OursLayout({ children }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema({ name: "Biz Kimiz?", path: "/ours" })} />
      {children}
    </>
  );
}
