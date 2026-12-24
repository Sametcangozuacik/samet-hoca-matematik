import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: "Biz Kimiz? | Lokasyon Matematik",
  description:
    "8 yılı aşkın birebir ders deneyimi, ezberden uzak eğitim yaklaşımı, sıkça sorulan sorular ve öğrenci başarıları.",
  path: "/ours",
});

export default function OursLayout({ children }) {
  return children;
}
