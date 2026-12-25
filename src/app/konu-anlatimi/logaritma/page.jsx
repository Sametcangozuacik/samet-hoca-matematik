import React from "react";
import TopicArticle, { Example } from "@/components/topicArticle/topicArticle";
import { getArticle } from "@/data/articles";
import { pageMetadata } from "@/data/site";

const ARTICLE = getArticle("/konu-anlatimi/logaritma");

export const metadata = pageMetadata(ARTICLE);

// [name, rule, sample]
const RULES = [
  [
    "Çarpım",
    <>
      log<sub>a</sub>(x·y) = log<sub>a</sub>x + log<sub>a</sub>y
    </>,
    <>
      log<sub>6</sub>4 + log<sub>6</sub>9 = log<sub>6</sub>36 = 2
    </>,
  ],
  [
    "Bölüm",
    <>
      log<sub>a</sub>(x/y) = log<sub>a</sub>x − log<sub>a</sub>y
    </>,
    <>
      log<sub>2</sub>12 − log<sub>2</sub>3 = log<sub>2</sub>4 = 2
    </>,
  ],
  [
    "Kuvvet",
    <>
      log<sub>a</sub>(x<sup>n</sup>) = n·log<sub>a</sub>x
    </>,
    <>
      log<sub>2</sub>(8<sup>5</sup>) = 5·3 = 15
    </>,
  ],
  [
    "Tabanın kuvveti",
    <>
      log<sub>a<sup>m</sup></sub>x = (1/m)·log<sub>a</sub>x
    </>,
    <>
      log<sub>4</sub>8 = (1/2)·log<sub>2</sub>8 = 3/2
    </>,
  ],
  [
    "Taban değiştirme",
    <>
      log<sub>a</sub>b = log<sub>c</sub>b ÷ log<sub>c</sub>a
    </>,
    <>
      log<sub>2</sub>3 · log<sub>3</sub>16 = log<sub>2</sub>16 = 4
    </>,
  ],
];

export default function Logarithm() {
  return (
    <TopicArticle
      article={ARTICLE}
      intro="Logaritma, “tabanın kaçıncı kuvveti bu sayıyı verir?” sorusunun cevabıdır. Üslü ifadenin tersidir."
    >
      <h2>Logaritmanın tanımı</h2>
      <p>
        a &gt; 0, a ≠ 1 ve x &gt; 0 olmak üzere{" "}
        <strong>
          log<sub>a</sub>x = y ile a<sup>y</sup> = x
        </strong>{" "}
        aynı bilgidir. 2<sup>5</sup> = 32 olduğu için log<sub>2</sub>32 = 5’tir.
      </p>
      <p>Tanımdan hemen çıkan iki sonuç:</p>
      <ul>
        <li>
          log<sub>a</sub>1 = 0, çünkü a<sup>0</sup> = 1
        </li>
        <li>
          log<sub>a</sub>a = 1, çünkü a<sup>1</sup> = a
        </li>
      </ul>
      <p>
        Tabanı yazılmayan log x ifadesinde taban 10’dur. ln x ise tabanı e ≈ 2,718 olan doğal
        logaritmadır.
      </p>

      <h2>Logaritma kuralları</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Kural</th>
            <th scope="col">Yazılışı</th>
            <th scope="col">Örnek</th>
          </tr>
        </thead>
        <tbody>
          {RULES.map(([name, rule, sample]) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{rule}</td>
              <td>{sample}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Tanım kümesi nasıl bulunur?</h2>
      <p>Üç koşulun üçü de sağlanmalıdır:</p>
      <ol>
        <li>Logaritması alınan ifade 0’dan büyük olmalı.</li>
        <li>Taban 0’dan büyük olmalı.</li>
        <li>Taban 1’e eşit olmamalı.</li>
      </ol>

      <h2>Çözümlü örnekler</h2>
      <Example title="Örnek 1: Tanımdan hesaplama">
        <p>
          log<sub>2</sub>32 + log<sub>3</sub>(1/9) işleminin sonucu kaçtır?
        </p>
        <p>
          2<sup>5</sup> = 32 ve 3<sup>−2</sup> = 1/9 olduğundan sonuç 5 + (−2) ={" "}
          <strong>3</strong> olur.
        </p>
      </Example>
      <Example title="Örnek 2: Türünden yazma">
        <p>log 2 = a ve log 3 = b ise log 72 ifadesinin a ve b türünden eşiti nedir?</p>
        <p>
          72 = 2<sup>3</sup> · 3<sup>2</sup> olduğundan log 72 = 3·log 2 + 2·log 3 ={" "}
          <strong>3a + 2b</strong>.
        </p>
      </Example>
      <Example title="Örnek 3: Tanım kümesi">
        <p>
          log<sub>(x − 2)</sub>(7 − x) ifadesini tanımlı yapan kaç farklı x tam sayısı vardır?
        </p>
        <p>
          7 − x &gt; 0 için x &lt; 7, x − 2 &gt; 0 için x &gt; 2 olmalıdır. Taban 1 olamayacağı
          için x ≠ 3’tür. Geriye 4, 5 ve 6 kalır: <strong>3 tam sayı</strong>.
        </p>
      </Example>
      <Example title="Örnek 4: Logaritmalı denklem">
        <p>
          log<sub>2</sub>(x − 1) + log<sub>2</sub>(x + 1) = 3 denkleminin çözüm kümesi nedir?
        </p>
        <p>
          Çarpım kuralıyla log<sub>2</sub>(x<sup>2</sup> − 1) = 3, yani x<sup>2</sup> − 1 = 8 ve
          x = 3 ya da x = −3 bulunur. x = −3 için x − 1 negatif olur, bu kök alınmaz. Çözüm
          kümesi <strong>{"{3}"}</strong> olur.
        </p>
      </Example>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li>log(x + y) ifadesini log x + log y diye ayırmak. Kural yalnızca çarpımda geçerlidir.</li>
        <li>Denklemi çözüp kökleri baştaki ifadede denememek.</li>
        <li>Tanım kümesinde tabanın 1 olamayacağını unutmak.</li>
        <li>
          (log x)<sup>2</sup> ile log(x<sup>2</sup>) ifadelerini karıştırmak. Yalnızca
          ikincisinde kuvvet öne çıkar.
        </li>
      </ul>
    </TopicArticle>
  );
}
