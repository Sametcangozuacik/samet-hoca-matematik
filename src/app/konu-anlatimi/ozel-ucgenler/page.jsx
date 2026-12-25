import React from "react";
import TopicArticle, { Example } from "@/components/topicArticle/topicArticle";
import { getArticle } from "@/data/articles";
import { pageMetadata } from "@/data/site";

const ARTICLE = getArticle("/konu-anlatimi/ozel-ucgenler");

export const metadata = pageMetadata(ARTICLE);

const LINE = { fill: "none", stroke: "#333", strokeWidth: 2, strokeLinejoin: "round" };
const FILL = { ...LINE, fill: "rgba(10, 255, 148, 0.16)" };

// Triangle drawings with their side labels: [x, y, text]
const FIGURES = [
  {
    label: "Kenarları k, k kök 3 ve 2k olan 30-60-90 üçgeni",
    caption: "30° – 60° – 90°",
    points: "30,140 203.2,140 30,40",
    rightAngle: "30,126 44,126 44,140",
    texts: [
      [15, 95, "k"],
      [108, 160, "k√3"],
      [126, 80, "2k"],
      [158, 134, "30°"],
      [44, 74, "60°"],
    ],
  },
  {
    label: "Kenarları k, k ve k kök 2 olan 45-45-90 üçgeni",
    caption: "45° – 45° – 90°",
    points: "50,140 160,140 50,30",
    rightAngle: "50,126 64,126 64,140",
    texts: [
      [35, 90, "k"],
      [105, 160, "k"],
      [116, 80, "k√2"],
      [122, 134, "45°"],
      [62, 66, "45°"],
    ],
  },
  {
    label: "Dik köşeden hipotenüse h yüksekliği çizilmiş üçgen; hipotenüs p ve k parçalarına ayrılıyor",
    caption: "Öklid: h² = p·k",
    points: "15,140 210,140 75,50",
    extra: "75,50 75,140",
    rightAngle: "75,128 87,128 87,140",
    texts: [
      [45, 160, "p"],
      [142, 160, "k"],
      [84, 105, "h"],
      [34, 92, "c"],
      [150, 88, "b"],
    ],
  },
];

function Figures() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0 0 1rem" }}>
      {FIGURES.map(({ label, caption, points, extra, rightAngle, texts }) => (
        <figure
          key={caption}
          style={{
            flex: "1 1 210px",
            margin: 0,
            padding: "0.75rem",
            backgroundColor: "#fff",
            borderRadius: 12,
            textAlign: "center",
          }}
        >
          <svg viewBox="0 0 225 170" role="img" aria-label={label} style={{ maxWidth: 240 }}>
            <polygon points={points} style={FILL} />
            {extra && <polyline points={extra} style={{ ...LINE, strokeDasharray: "5 4" }} />}
            <polyline points={rightAngle} style={{ ...LINE, strokeWidth: 1.5 }} />
            {texts.map(([x, y, text]) => (
              <text
                key={`${x}-${y}`}
                x={x}
                y={y}
                fill="#333"
                fontSize={text.endsWith("°") ? 12 : 16}
                textAnchor="middle"
              >
                {text}
              </text>
            ))}
          </svg>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function SpecialTriangles() {
  return (
    <TopicArticle
      article={ARTICLE}
      intro="Kenarları ya da açıları belli bir orana uyan dik üçgenlere özel üçgen denir. Oranı bilince uzun işlem yapmadan bütün kenarları bulursun."
    >
      <h2>Pisagor bağıntısı</h2>
      <p>
        Bir dik üçgende dik kenarların kareleri toplamı hipotenüsün karesine eşittir:{" "}
        <strong>
          b<sup>2</sup> + c<sup>2</sup> = a<sup>2</sup>
        </strong>
        . Burada a, 90°’nin karşısındaki kenardır.
      </p>
      <p>Sık çıkan kenar üçlüleri ve onların katları:</p>
      <ul>
        <li>3 – 4 – 5 (katları: 6 – 8 – 10, 9 – 12 – 15)</li>
        <li>5 – 12 – 13</li>
        <li>8 – 15 – 17</li>
        <li>7 – 24 – 25</li>
      </ul>

      <h2>Açılarına göre özel üçgenler ve Öklid</h2>
      <Figures />
      <ul>
        <li>
          <strong>30-60-90:</strong> 30°’nin karşısı k ise 90°’nin karşısı 2k, 60°’nin karşısı
          k√3 olur.
        </li>
        <li>
          <strong>45-45-90:</strong> Dik kenarlar eşittir. Hipotenüs, dik kenarın √2 katıdır.
        </li>
        <li>
          <strong>15-75-90:</strong> Hipotenüse ait yükseklik, hipotenüsün dörtte biridir.
        </li>
      </ul>

      <h2>Muhteşem üçlü</h2>
      <p>
        Dik üçgende dik köşeden hipotenüsün ortasına çizilen kenarortay, hipotenüsün yarısına
        eşittir. Böylece hipotenüsün iki yarısı ve kenarortay birbirine eşit olur, ortaya iki
        ikizkenar üçgen çıkar.
      </p>

      <h2>Öklid bağıntıları</h2>
      <p>
        Dik köşeden hipotenüse inen yükseklik h, hipotenüsü p ve k uzunluklarına ayırıyorsa:
      </p>
      <ul>
        <li>
          h<sup>2</sup> = p · k
        </li>
        <li>
          c<sup>2</sup> = p · a (c, p tarafındaki dik kenar)
        </li>
        <li>
          b<sup>2</sup> = k · a (b, k tarafındaki dik kenar)
        </li>
      </ul>

      <h2>Çözümlü örnekler</h2>
      <Example title="Örnek 1: Merdiven">
        <p>
          13 metrelik bir merdiven, ayağı duvardan 5 metre uzakta olacak şekilde dik bir duvara
          dayanıyor. Merdivenin tepesi yerden kaç metre yüksektedir?
        </p>
        <p>
          5 – 12 – 13 üçgeni oluşur. Cevap <strong>12 metre</strong>.
        </p>
      </Example>
      <Example title="Örnek 2: 30-60-90">
        <p>Açıları 30°, 60°, 90° olan bir üçgenin hipotenüsü 10 cm’dir. Alanı kaç cm²’dir?</p>
        <p>
          2k = 10 ise k = 5’tir. Dik kenarlar 5 ve 5√3 olur. Alan = (5 · 5√3) ÷ 2 ={" "}
          <strong>25√3/2 cm²</strong>.
        </p>
      </Example>
      <Example title="Örnek 3: Karenin köşegeni">
        <p>Köşegeni 6√2 cm olan karenin alanı kaç cm²’dir?</p>
        <p>
          Köşegen kareyi iki tane 45-45-90 üçgenine ayırır. k√2 = 6√2 ise k = 6, alan 6 · 6 ={" "}
          <strong>36 cm²</strong> olur.
        </p>
      </Example>
      <Example title="Örnek 4: Öklid">
        <p>
          Bir dik üçgende hipotenüse ait yükseklik, hipotenüsü 4 cm ve 9 cm’lik iki parçaya
          ayırıyor. Üçgenin alanı kaç cm²’dir?
        </p>
        <p>
          h<sup>2</sup> = 4 · 9 = 36, yani h = 6 cm’dir. Hipotenüs 4 + 9 = 13 cm olduğundan alan
          = (13 · 6) ÷ 2 = <strong>39 cm²</strong>.
        </p>
      </Example>

      <h2>Sık yapılan hatalar</h2>
      <ul>
        <li>k√3’ü 90°’nin karşısına yazmak. En uzun kenar her zaman 2k’dır.</li>
        <li>Pisagor’da en uzun kenarı dik kenar gibi toplamaya katmak.</li>
        <li>Öklid’i dik açı olmayan üçgende kullanmak.</li>
      </ul>
    </TopicArticle>
  );
}
