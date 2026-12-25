import React from "react";
import TopicList from "@/components/programPage/topicList";

const MATH_TOPICS = [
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
  "Polinomlar",
  "2.Dereceden Denklemler",
  "Permütasyon ve Kombinasyon",
  "Olasılık",
];

const GEOMETRY_TOPICS = [
  "Temel Kavramlar",
  "Doğruda Açılar",
  "Üçgende Açılar",
  "Özel Üçgenler",
  "Açıortay",
  "Kenarortay",
  "Eşlik ve Benzerlik",
  "Üçgende Alan",
  "Üçgende Benzerlik",
  "Açı Kenar Bağıntıları",
  "Özel Dörtgenler",
  "Çember ve Daire",
  "Analitik Geometri",
  "Katı Cisimler",
  "Çemberin Analitiği",
];

export default function CoreCompetencyPage() {
  return (
    <>
      <TopicList title="TYT Matematik Konuları" topics={MATH_TOPICS} />
      <TopicList title="TYT Geometri Konuları" topics={GEOMETRY_TOPICS} />
    </>
  );
}
