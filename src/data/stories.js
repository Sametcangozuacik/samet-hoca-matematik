// Before and after stories, shown on the home page and in the achievements tab.
// "chart" feeds the home page graph; "max" is the full score, so the line is drawn to scale.
export const TRANSFORMATION_STORIES = [
  {
    id: "story-1",
    exam: "YKS (TYT-AYT)",
    student: "İrem K. — 12. Sınıf Sayısal",
    before: "13,5 TYT Neti",
    after: "28,5 TYT Neti",
    chart: { from: 13.5, to: 28.5, max: 40, label: "TYT neti", gain: "+15 net" },
    duration: "6 Ay · Haftada 4 Saat",
    strategy: "Temel işlem hızı çalışması, haftalık 2 deneme analizi ve yeni nesil problem çalışması ile Türkiye 18.400.'sü olarak mühendislik hedefine ulaşıldı."
  },
  {
    id: "story-2",
    exam: "LGS Matematik",
    student: "Mert A. — 8. Sınıf",
    before: "10 Doğru / 5 Yanlış",
    after: "18 Doğru / 1 Yanlış",
    chart: { from: 10, to: 18, max: 20, label: "LGS Matematik doğrusu", gain: "+8 doğru" },
    duration: "5 Ay · Haftada 3 Saat",
    strategy: "Mantık-muhakeme sorularında okuduğunu anlama teknikleri ve konu eksiklerini kapatan kişiselleştirilmiş soru bankası takibi."
  },
  {
    id: "story-3",
    exam: "Okul Takviye",
    student: "Ceren B. — 9. Sınıf",
    before: "52 Dönem Notu",
    after: "89 Dönem Notu",
    chart: { from: 52, to: 89, max: 100, label: "Dönem notu", gain: "+37 puan" },
    duration: "1 Dönem · Haftada 2 Saat",
    strategy: "Yazılı öncesi konu özetleri, düzenli ödev kontrolü ve eksik kazanımların birebir telafisi."
  }
];
