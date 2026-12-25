import React from "react";
import TopicList from "@/components/programPage/topicList";

const TOPICS = [
  "Gerçek Sayılar ve Sayı Kümeleri",
  "Üslü ve Köklü İfadeler",
  "Aralıklar ve Özdeşlikler",
  "Doğrusal Fonksiyonlar",
  "Mutlak Değer Fonksiyonu",
  "Doğrusal Denklemler ve Eşitsizlikler",
  "Üçgende Açı ve Kenar İlişkileri",
  "Geometrik Dönüşümler",
  "Üçgenlerde Eşlik ve Benzerlik",
  "Tales, Öklid ve Pisagor Teoremleri",
  "Algoritma ve Mantık Bağlaçları",
  "Tek Nicel Değişkenli Veri Analizi",
  "Deneysel ve Teorik Olasılık",
];

export default function NinthGradePage() {
  return <TopicList title="9. Sınıf Matematik Konuları" topics={TOPICS} />;
}
