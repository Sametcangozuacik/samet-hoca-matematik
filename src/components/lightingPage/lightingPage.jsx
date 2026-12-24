import React from "react";
import styles from "./lightingPage.module.scss";

export default function LightingPage() {
  return (
    <div className={styles.lightingPage}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1>AYDINLATMA METNİ</h1>
          <p className={styles.lastUpdated}>Son Güncelleme: 25.12.2026</p>
        </header>

        <section className={styles.section}>
          <h2>1. Veri Sorumlusu</h2>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca,
            kişisel verileriniz veri sorumlusu olarak{" "}
            <strong>Lokasyon Matematik</strong> tarafından aşağıda açıklanan
            kapsamda işlenmektedir.
          </p>
        </section>

        <section className={styles.section}>
          <h2>2. Hangi Verileriniz İşleniyor?</h2>
          <p>
            Web sitemizi ziyaret etmeniz veya iletişim kanallarımız üzerinden
            bize ulaşmanız durumunda yalnızca şu veriler işlenebilir:
          </p>
          <ul>
            <li>
              <strong>İşlem Güvenliği Bilgileri:</strong> Site güvenliğini
              sağlamak amacıyla yasal olarak tutulan IP adresi, tarayıcı ve
              ziyaret kayıtları (loglar) ile temel çerez verileri.
            </li>
            <li>
              <strong>İletişim Bilgileri:</strong> İletişim formu veya e-posta
              yoluyla bize ulaşmanız halinde paylaştığınız ad, soyad, telefon
              numarası, e-posta adresi, seçtiğiniz konu ve mesaj içeriği.
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>3. İşleme Amacı ve Aktarım</h2>
          <p>
            Bu veriler; web sitesinin teknik olarak çalışması, bilgi güvenliğinin
            sağlanması, tarafımıza ilettiğiniz soru veya taleplerin
            yanıtlanması ve yasal yükümlülüklerin yerine getirilmesi amacıyla
            işlenir. Verileriniz reklam veya pazarlama amacıyla üçüncü taraflara
            satılmaz; yalnızca barındırma (hosting) ve e-posta iletim hizmeti
            sağlayıcıları ile yasal zorunluluk halinde yetkili kamu kurumlarıyla
            paylaşılabilir.
          </p>
          <p>
            İletişim formuna yazdığınız bilgiler, bize e-posta olarak
            ulaştırılması için <strong>EmailJS</strong> (EmailJS Pte. Ltd.)
            hizmeti üzerinden iletilir ve Gmail hesabımıza ulaşır. Bu
            hizmetlerin sunucuları yurt dışında bulunabilir.
          </p>
        </section>

        {process.env.NEXT_PUBLIC_GOOGLE_TAG_ID && (
          <section className={styles.section}>
            <h2>Reklam ve Ölçüm Çerezleri</h2>
            <p>
              Onay vermeniz halinde, reklamlarımızın ve site ziyaretlerinin
              ölçülmesi için Google çerezleri kullanılır; çerez bilgileri, IP
              adresi ve sitedeki tıklamalarınız Google’a aktarılır. Onay
              vermezseniz bu çerezler yüklenmez. Tercihinizi tarayıcınızdaki
              site verilerini silerek sıfırlayabilirsiniz.
            </p>
          </section>
        )}

        <section className={styles.section}>
          <h2>4. Saklama Süresi ve Haklarınız</h2>
          <p>
            Kişisel verileriniz, işleme amacının gerektirdiği süre ve yasal
            saklama süreleri boyunca muhafaza edilir; süre sonunda güvenli bir
            şekilde silinir veya anonim hale getirilir.
          </p>
          <p className={styles.contactNote}>
            KVKK’nın 11. maddesi kapsamındaki (verilerinizin işlenip
            işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme
            gibi) tüm haklarınız için bizimle{" "}
            <a href="mailto:lokasyonmatematik@gmail.com">lokasyonmatematik@gmail.com</a> adresi
            üzerinden iletişime geçebilirsiniz.
          </p>
        </section>
      </div>
    </div>
  );
}