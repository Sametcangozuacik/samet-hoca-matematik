import React from "react";
import TopicList from "@/components/programPage/topicList";

const TOPICS = [
  "Doğal Sayılar",
  "Doğal Sayılarda Toplama İşlemi",
  "Doğal Sayılarda Çıkarma İşlemi",
  "Doğal Sayılarda Çarpma İşlemi",
  "Doğal Sayılarda Bölme İşlemi",
  "Kesirler",
  "Zaman Ölçme",
  "Veri Toplama ve Değerlendirme",
  "Geometrik Şekil ve Cisimler",
  "Uzunluk Ölçme",
  "Çevre Ölçme ve Alan Ölçme",
  "Sıvı Ölçme",
];

export default function FourClass() {
  return <TopicList title="4. Sınıf Matematik Konuları" topics={TOPICS} open />;
}
