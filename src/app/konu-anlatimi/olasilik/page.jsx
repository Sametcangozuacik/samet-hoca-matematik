import React from "react";
import TopicArticle, { Example } from "@/components/topicArticle/topicArticle";
import { getArticle } from "@/data/articles";
import { pageMetadata } from "@/data/site";

const ARTICLE = getArticle("/konu-anlatimi/olasilik");

export const metadata = pageMetadata(ARTICLE);

export default function Probability() {
  return (
    <TopicArticle
      article={ARTICLE}
      intro="Olasılık, bir olayın gerçekleşme şansını 0 ile 1 arasında bir sayıyla gösterir. İstenen durumların sayısı, bütün durumların sayısına bölünür."
    >
      <h2>Olasılık formülü</h2>
      <p>
        <strong>Olasılık = istenen durum sayısı ÷ tüm olası durum sayısı</strong>
      </p>
      <p>
        Bu formül, her çıktının gelme şansı eşitse kullanılır. Örneğin hilesiz bir zarda altı
        yüzün de gelme şansı aynıdır; bu yüzden 5 gelme olasılığı 1/6’dır.
      </p>

      <h2>Kesin, imkânsız ve eşit olasılıklı olaylar</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Olay (bir zar atılıyor)</th>
            <th scope="col">Olasılık</th>
            <th scope="col">Türü</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>7’den küçük gelmesi</td>
            <td>6/6 = 1</td>
            <td>Kesin olay</td>
          </tr>
          <tr>
            <td>8 gelmesi</td>
            <td>0/6 = 0</td>
            <td>İmkânsız olay</td>
          </tr>
          <tr>
            <td>Çift gelmesi</td>
            <td>3/6 = 1/2</td>
            <td>Tek gelmesiyle eşit olasılıklı</td>
          </tr>
        </tbody>
      </table>
      <p>
        Bir olayın olasılığı hiçbir zaman 0’dan küçük ya da 1’den büyük olamaz. Sonuç 5/4 gibi
        bir sayı çıktıysa pay ile payda karışmıştır.
      </p>

      <h2>Olmama olasılığı</h2>
      <p>
        Bir olayın olma ve olmama olasılıklarının toplamı 1’dir. Yağmur yağma olasılığı 0,3 ise
        yağmama olasılığı 1 − 0,3 = <strong>0,7</strong> olur.
      </p>

      <h2>Soru çözerken izlenecek yol</h2>
      <ol>
        <li>Bütün olası durumları say. Bu sayı paydaya yazılır.</li>
        <li>Soruda istenen durumları say. Bu sayı paya yazılır.</li>
        <li>Kesri sadeleştir ve sonucun 0 ile 1 arasında olduğunu kontrol et.</li>
      </ol>

      <h2>Çözümlü örnekler</h2>
      <Example title="Örnek 1: Torbadan top çekme">
        <p>
          Bir torbada özdeş 5 kırmızı, 3 mavi ve 4 yeşil top vardır. Rastgele çekilen bir topun
          kırmızı olmama olasılığı kaçtır?
        </p>
        <p>
          Toplam 5 + 3 + 4 = 12 top vardır. Kırmızı olmayanlar 3 + 4 = 7 tanedir. Olasılık{" "}
          <strong>7/12</strong> olur.
        </p>
      </Example>
      <Example title="Örnek 2: Kart seçme">
        <p>
          1’den 20’ye kadar numaralandırılmış 20 karttan biri rastgele seçiliyor. Seçilen
          sayının 3’ün katı olma olasılığı kaçtır?
        </p>
        <p>
          3’ün katları 3, 6, 9, 12, 15 ve 18 olmak üzere 6 tanedir. Olasılık 6/20 ={" "}
          <strong>3/10</strong> olur.
        </p>
      </Example>
      <Example title="Örnek 3: Olasılığı değiştirme">
        <p>
          Bir torbada özdeş 6 sarı ve 4 mor top vardır. Sarı top çekme olasılığının 3/4 olması
          için torbaya kaç sarı top eklenmelidir?
        </p>
        <p>
          Mor topların sayısı değişmez. Sarı olasılığı 3/4 olduğunda mor olasılığı 1/4 olur. 4
          mor top bütün topların dörtte biriyse toplam 16 top olmalıdır. Torbada 10 top
          bulunduğundan <strong>6 sarı top</strong> eklenir.
        </p>
      </Example>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li>Paydaya bütün durumlar yerine yalnızca kalan durumları yazmak.</li>
        <li>Torbaya top eklenince yalnızca payı artırmak; toplam da artar.</li>
        <li>1’i asal sayı kabul etmek. Zarda asal sayılar 2, 3 ve 5’tir.</li>
      </ul>
    </TopicArticle>
  );
}
