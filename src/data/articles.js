// Topic articles under /konu-anlatimi. "program" is the program page that links to the article,
// "test" is the matching PDF test in src/data/tests.js.
export const ARTICLES = [
  {
    path: "/konu-anlatimi/olasilik",
    name: "Olasılık",
    title: "Olasılık Nasıl Hesaplanır? 8. Sınıf Konu Anlatımı ve Örnekler",
    description:
      "Basit olayların olma olasılığı nedir, nasıl hesaplanır? Formül, kesin ve imkânsız olay, torba, zar ve kart örnekleriyle 8. sınıf LGS olasılık konu anlatımı.",
    heading: "Olasılık Nasıl Hesaplanır?",
    level: "8. Sınıf · LGS",
    program: "ortaokul",
    test: "/tests/grade-8/probability-50-questions.pdf",
  },
  {
    path: "/konu-anlatimi/ebob-ekok",
    name: "EBOB – EKOK",
    title: "EBOB – EKOK Nasıl Bulunur? Konu Anlatımı ve Örnekler",
    description:
      "EBOB ve EKOK nedir, nasıl bulunur, problemde hangisi kullanılır? Bölme tablosu, sık yapılan hatalar ve çözümlü örneklerle 8. sınıf EBOB-EKOK konu anlatımı.",
    heading: "EBOB – EKOK Nasıl Bulunur?",
    level: "8. Sınıf · LGS",
    program: "ortaokul",
  },
  {
    path: "/konu-anlatimi/ozel-ucgenler",
    name: "Özel Üçgenler",
    title: "Özel Üçgenler Konu Anlatımı: 30-60-90, 45-45-90 ve Pisagor",
    description:
      "Pisagor bağıntısı, 3-4-5 üçgeni, 30-60-90 ve 45-45-90 kuralları, muhteşem üçlü ve Öklid. Şekilli, çözümlü örneklerle TYT özel üçgenler konu anlatımı.",
    heading: "Özel Üçgenler",
    level: "TYT · Geometri",
    program: "universite-hazirlik",
    test: "/tests/geometry/special-triangles-70-questions-solved.pdf",
  },
  {
    path: "/konu-anlatimi/logaritma",
    name: "Logaritma",
    title: "Logaritma Konu Anlatımı: Kurallar, Tanım Kümesi ve Örnekler",
    description:
      "Logaritma nedir, kuralları nelerdir? Taban değiştirme, tanım kümesi, logaritmalı denklemler ve sık yapılan hatalar. Çözümlü örneklerle AYT logaritma konu anlatımı.",
    heading: "Logaritma Nedir, Nasıl Çözülür?",
    level: "12. Sınıf · AYT",
    program: "universite-hazirlik",
    test: "/tests/grade-12/logarithm-60-questions.pdf",
  },
];

export function getArticle(path) {
  return ARTICLES.find((article) => article.path === path);
}
