import React from "react";
import TopicList from "@/components/programPage/topicList";

const TOPICS = [
  "Temel Kavramlar",
  "Sayı Basamakları",
  "Bölme ve Bölünebilme",
  "EBOB – EKOK",
  "Rasyonel Sayılar",
  "Basit Eşitsizlikler",
  "Mutlak Değer",
  "Üslü Sayılar",
  "Köklü Sayılar",
  "Çarpanlara Ayırma",
  "Oran Orantı",
  "Denklem Çözme",
  "Problemler",
  "Kümeler – Kartezyen Çarpım",
  "Mantık",
  "Fonksiyonlar",
  "Permütasyon ve Kombinasyon",
  "Olasılık",
];

export default function AlesExamPage() {
  return <TopicList title="KPSS & ALES Matematik Konuları" topics={TOPICS} open />;
}
