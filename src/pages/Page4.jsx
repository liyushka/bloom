import React from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

const ABOUT_CARDS = [
  // Row 1 — blossom1.jpg
  {
    id: 'about-1',
    src: '/blossom1.jpg',
    pos: '0% 50%',
    title: {
      en: 'Boutique Facade',
      ru: 'Фасад бутика',
      uz: 'Butik fasadi',
    },
    desc: {
      en: 'Awning blooms, warm lanterns, and an inviting entrance in Tashkent.',
      ru: 'Цветочный козырёк, тёплый свет и узнаваемый вход в ателье.',
      uz: 'Gulli soyabon, iliq chiroqlar va shinam kirish qismi.',
    },
  },
  {
    id: 'about-2',
    src: '/blossom1.jpg',
    pos: '50% 50%',
    title: {
      en: 'Satin & Grosgrain Ribbons',
      ru: 'Ленты Cherry & Pink',
      uz: 'Atlas va lenta to‘plami',
    },
    desc: {
      en: 'Custom printed ribbons in deep cherry and cotton-candy shades.',
      ru: 'Фирменные ленты в оттенках вишнёвой колы и сахарной ваты.',
      uz: 'Olcha va pushti tusdagi maxsus yozuvli lentalar.',
    },
  },
  {
    id: 'about-3',
    src: '/blossom1.jpg',
    pos: '100% 50%',
    title: {
      en: 'Gift Tote Packaging',
      ru: 'Подарочный пакет',
      uz: 'Sovg‘a paketi',
    },
    desc: {
      en: 'Structured boxes and bags designed to carry stems upright.',
      ru: 'Плотные пакеты и коробки, сохраняющие форму композиции.',
      uz: 'Guldasta shaklini saqlovchi mustahkam sovg‘a paketlari.',
    },
  },

  // Row 2 — blossom2.jpg
  {
    id: 'about-4',
    src: '/blossom2.jpg',
    pos: '0% 50%',
    title: {
      en: 'Signature Brand Card',
      ru: 'Фирменная карточка',
      uz: 'Firma kartochkasi',
    },
    desc: {
      en: 'Cotton-candy stationery with bow emblem and editorial typography.',
      ru: 'Нежно-розовая полиграфия с бантиком и каллиграфией BLOSSOM.',
      uz: 'Bantikli va nafis tipografiyali pushti firma kartochkasi.',
    },
  },
  {
    id: 'about-5',
    src: '/blossom2.jpg',
    pos: '50% 50%',
    title: {
      en: 'QR & Social Insert',
      ru: 'Визитки и QR-код',
      uz: 'Vizitka va QR-kod',
    },
    desc: {
      en: 'Double-sided cards linking straight to our storefront and socials.',
      ru: 'Двусторонние визитки с быстрым переходом на сайт и соцсети.',
      uz: 'Sayt va ijtimoiy tarmoqlarga o‘tuvchi ikki tomonlama vizitkalar.',
    },
  },
  {
    id: 'about-6',
    src: '/blossom2.jpg',
    pos: '100% 50%',
    title: {
      en: 'Florist Atelier Look',
      ru: 'Образ флориста',
      uz: 'Florist libosi',
    },
    desc: {
      en: 'Cherry-cola apron and soft blush wrapping for daily studio work.',
      ru: 'Бордовый фартук и пудровая упаковка для ежедневной работы.',
      uz: 'Kundalik ish uchun bordo fartuk va nafis o‘ram.',
    },
  },

  // Row 3 — blossom3.jpg
  {
    id: 'about-7',
    src: '/blossom3.jpg',
    pos: '0% 50%',
    title: {
      en: 'Hand-Tied Bouquet',
      ru: 'Авторский букет',
      uz: 'Mualliflik guldastasi',
    },
    desc: {
      en: 'Layered blush roses and hydrangeas finished with a dark bow.',
      ru: 'Воздушные розы и гортензии с акцентом на тёмном банте.',
      uz: 'To‘q bantikli nozik atirgullar va gortenziya guldastasi.',
    },
  },
  {
    id: 'about-8',
    src: '/blossom3.jpg',
    pos: '50% 50%',
    title: {
      en: 'Reception Corner',
      ru: 'Зона приёма',
      uz: 'Kutib olish burchagi',
    },
    desc: {
      en: 'Marble counter, sculptural arch, and fresh seasonal stems.',
      ru: 'Мраморная стойка, арка с логотипом и свежие букеты дня.',
      uz: 'Marmar peshtaxta, logotipli arka va yangi gullar.',
    },
  },
  {
    id: 'about-9',
    src: '/blossom3.jpg',
    pos: '100% 50%',
    title: {
      en: 'Embossed Note Envelope',
      ru: 'Конверт с тиснением',
      uz: 'Bo‘rttirma konvert',
    },
    desc: {
      en: 'Tactile envelope for handwritten wishes accompanying every order.',
      ru: 'Тактильный конверт для тёплой записки к каждому заказу.',
      uz: 'Har bir buyurtma uchun tabrik xati solinadigan konvert.',
    },
  },
];

const DELIVERY_ZONES = [
  { zone: 'Mirzo Ulugbek & Yunusabad', eta: '45–75 min', fee: '35,000 UZS' },
  { zone: 'Yakkasaray & Shaykhontohur', eta: '40–70 min', fee: '35,000 UZS' },
  { zone: 'Chilonzor & Sergeli', eta: '60–95 min', fee: '45,000 UZS' },
  { zone: 'Boutique Pickup (Tashkent)', eta: 'Ready in 30 min', fee: 'Free' },
];

export default function Page4() {
  const { lang, t } = useBlossom();

  const pick = (obj) => obj?.[lang] || obj?.en || '';

  return (
    <div>
      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="card-meta">BLOSSOM ATELIER</p>
              <h2>{t.nav.about}</h2>
            </div>
            <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
          </div>
          <p className="hero-copy">
            {lang === 'ru'
              ? 'Мы собираем букеты из свежих поставок, продумываем упаковку до мелочей и доставляем заказы с бережным контролем температуры.'
              : lang === 'uz'
                ? 'Biz yangi gullardan guldastalar tuzamiz, har bir detalni o‘ylaymiz va buyurtmalarni ehtiyotkorlik bilan yetkazamiz.'
                : 'We craft bouquets from chilled arrivals, design every packaging detail intentionally, and deliver with care.'}
          </p>
        </div>
      </section>

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>
              {lang === 'ru' ? 'Атмосфера и детали бутика' : lang === 'uz' ? 'Butik muhiti va detallar' : 'Studio World & Details'}
            </h2>
          </div>

          <div className="grid-3">
            {ABOUT_CARDS.map((card, idx) => (
              <article key={card.id} className="blossom-card">
                <div className="card-media" style={{ margin: '8px 8px 0' }}>
                  <div
                    role="img"
                    aria-label={pick(card.title)}
                    style={{
                      width: '100%',
                      height: '100%',
                      backgroundImage: `url("${card.src}")`,
                      backgroundSize: '312% 108%',
                      backgroundPosition: card.pos,
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span>0{idx + 1}</span>
                    <span>BLOSSOM</span>
                  </div>
                  <h3 className="card-title">{pick(card.title)}</h3>
                  <p className="muted-price">{pick(card.desc)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-pink">
        <div className="container">
          <div className="section-header">
            <h2>{t.home.deliveryZones}</h2>
          </div>
          <div className="grid-2">
            {DELIVERY_ZONES.map((z) => (
              <div key={z.zone} className="stat-card">
                <h3 className="card-title">{z.zone}</h3>
                <p className="muted-price">{z.eta}</p>
                <p className="card-price">{z.fee}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}