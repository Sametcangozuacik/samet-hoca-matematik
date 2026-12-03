import React from "react";
import styles from "./aboutus.module.scss";
import Head from "next/head";

export default function AboutUs() {
    return (
        <div className={styles.aboutUs}>
            <Head>
                <title>Hakkımızda | Lokasyon Matematik</title>
                <meta
                    name="description"
                    content="Lokasyon Matematik, Gazi Üniversitesi öğrencileri tarafından geliştirilen bir eğitim projesidir. Matematik alanında bireysel ve etkili öğrenme çözümleri sunarak başarıyı artırmayı hedefliyoruz."
                />
                <meta
                    name="keywords"
                    content="Lokasyon Matematik, Gazi Üniversitesi, matematik eğitimi, özel ders, eğitim projeleri"
                />
            </Head>
            <h1>Hakkımızda</h1>
            <p>
                Lokasyon Matematik, Gazi Üniversitesi’nin dinamik öğrencileri tarafından hayata geçirilen yenilikçi bir eğitim projesidir. Matematik alanındaki akademik birikimimizi ve deneyimimizi, öğrencilerin gerçek ihtiyaçlarına doğrudan yanıt veren modern bir öğrenme platformu oluşturmak için bir araya getirdik. Temel amacımız; öğrencilere ezberden uzak, sağlam bir matematik temeli kazandırarak akademik hedeflerine güvenle ulaşmalarını sağlamaktır.
            </p>
            <p>
                Matematik pek çok öğrenci için karmaşık ve göz korkutucu görünebilir; ancak doğru yöntemle her öğrencinin bu dersi anlayabileceğine ve başarabileceğine inanıyoruz. Bu yaklaşımla, her öğrencinin kendi öğrenme hızına ve stiline göre şekillenen esnek ve kişiselleştirilmiş ders programları sunuyoruz. Böylece öğrencilerimiz zorlandıkları konuları adım adım aşarken matematikle kalıcı ve pozitif bir bağ kuruyor.
            </p>
            <p>
                Eğitim kadromuz, Gazi Üniversitesi’nde öğrenim gören ve alanına hakim genç eğitmenlerden oluşuyor. Öğrencilerimize yalnızca formül veya konu anlatmakla kalmıyor; onlara rehberlik ederek derse olan meraklarını ve motivasyonlarını canlı tutuyoruz. Analitik düşünme becerilerini destekleyerek problemlere ezber kalıpların ötesinde, farklı açılardan yaklaşabilmelerini sağlıyoruz.
            </p>
            <p>
                Öğrenme sürecini klasik ders kalıplarının dışına taşıyor; dijital araçlar ve etkileşimli materyallerle zenginleştirilmiş içerikler sunuyoruz. Hazırladığımız güncel kaynaklar sayesinde öğrencilerimiz derslere pasif bir dinleyici olarak değil, aktif bir katılımcı olarak dahil oluyor ve verimli bir çalışma deneyimi yaşıyor.
            </p>
            <p>
                Başarıya giden bu yolculukta en güçlü destekçiniz olmayı hedefliyoruz. Önceliğimiz yalnızca sınavlarda yüksek netlere ulaşmanız değil; matematiği gerçekten sevmeniz ve bu alanda kalıcı bir özgüven kazanmanızdır. Matematiği her öğrencinin hayatında bir başarı hikayesine dönüştürmek için yanınızdayız.
            </p>
        </div>
    );
}