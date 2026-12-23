import React from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

const MAIN_COLLAGE_SRC = '/blossom.jpg';

const COPY = {
  ru: {
    kicker: 'BLOSSOM ATELIER • ТАШКЕНТ',
    title: 'О нас и доставка',
    manifestoAccent: 'Blossom',
    lead: 'BLOSSOM — это мир цветов, нежности и красоты. Мы создаём уникальные букеты, уделяя внимание каждой детали: от гармоничного сочетания оттенков до изящной упаковки. Верим, что цветы способны передавать самые искренние чувства, создавать особенные моменты и превращать обычные дни в маленькие праздники.',
    worldTitle: 'Мир BLOSSOM',
    worldTag: 'ATELIER EDITION',
    pillarsTitle: 'Как мы работаем',
    pillars: [
      {
        num: '01',
        title: 'Отбор стеблей',
        text: 'Работаем с охлаждёнными поставками и проверяем плотность бутона, листву и длину стебля до сборки.',
      },
      {
        num: '02',
        title: 'Архитектура и цвет',
        text: 'Собираем композиции с чистым силуэтом, контрастом фактур и стойкостью в вазе от 7 дней.',
      },
      {
        num: '03',
        title: 'Упаковка и открытка',
        text: 'Фирменные ленты, плотные пакеты и аккуратные конверты для тёплых слов без лишнего шума.',
      },
    ],
    careTitle: 'Уход за букетом',
    careItems: [
      'Обновите срез под углом 45° острым ножом перед тем, как поставить цветы в воду.',
      'Используйте прохладную чистую воду и меняйте её каждые 1–2 дня.',
      'Держите композицию вдали от прямого солнца, батарей и сквозняков.',
    ],
    zonesTitle: 'Зоны доставки',
    ctaTitle: 'Нужен индивидуальный букет или оформление события?',
    ctaText: 'Напишите нам — подберём палитру, формат и точное время доставки.',
    ctaPrimary: 'Перейти в каталог',
    ctaSecondary: 'Связаться с нами',
  },
  en: {
    kicker: 'BLOSSOM ATELIER • TASHKENT',
    title: 'About & Delivery',
    manifestoAccent: 'Blossom',
    lead: 'BLOSSOM is a world of flowers, tenderness, and beauty. We craft one-of-a-kind bouquets with attention to every detail — from balanced color harmonies to refined wrapping. We believe flowers carry the sincerest emotions, shape unforgettable moments, and turn ordinary days into small celebrations.',
    worldTitle: 'The World of BLOSSOM',
    worldTag: 'ATELIER EDITION',
    pillarsTitle: 'How We Craft',
    pillars: [
      {
        num: '01',
        title: 'Stem Selection',
        text: 'We source chilled arrivals and inspect bud tightness, foliage, and stem balance before arranging.',
      },
      {
        num: '02',
        title: 'Silhouette & Palette',
        text: 'Every bouquet is composed for editorial proportions, texture contrast, and 7+ day vase life.',
      },
      {
        num: '03',
        title: 'Packaging & Notes',
        text: 'Signature ribbons, structured totes, and tactile envelopes for handwritten messages.',
      },
    ],
    careTitle: 'Bouquet Care',
    careItems: [
      'Trim stems at a 45° angle with a sharp blade before placing them in fresh water.',
      'Refill with cool, clean water and change it every 1–2 days.',
      'Keep away from direct sunlight, radiators, and drafts.',
    ],
    zonesTitle: 'Delivery Zones',
    ctaTitle: 'Planning a custom bouquet or event florals?',
    ctaText: 'Reach out and we will tailor the palette, proportions, and delivery window.',
    ctaPrimary: 'Shop Catalog',
    ctaSecondary: 'Contact Us',
  },
  uz: {
    kicker: 'BLOSSOM ATELYESI • TOSHKENT',
    title: 'Biz va yetkazish',
    manifestoAccent: 'Blossom',
    lead: 'BLOSSOM — bu gullar, nafislik va go‘zallik olami. Biz har bir detalga — ranglar uyg‘unligidan tortib nafis o‘ramgacha — e’tibor qaratib, betakror guldastalar yaratamiz. Gullar eng samimiy hislarni yetkazishiga va oddiy kunlarni bayramga aylantirishiga ishonamiz.',
    worldTitle: 'BLOSSOM olami',
    worldTag: 'ATELIER EDITION',
    pillarsTitle: 'Ish jarayonimiz',
    pillars: [
      {
        num: '01',
        title: 'Gullarni tanlash',
        text: 'Sovutilgan partiyalarni qabul qilamiz va yig‘ishdan oldin g‘uncha hamda poyalarni tekshiramiz.',
      },
      {
        num: '02',
        title: 'Shakl va rang',
        text: 'Har bir guldasta uyg‘un shakl, kontrast va 7+ kunlik tazelik uchun tuziladi.',
      },
      {
        num: '03',
        title: 'O‘ram va tabrik',
        text: 'Firma lentalari, mustahkam paketlar va tabrik xatlari uchun nafis konvertlar.',
      },
    ],
    careTitle: 'Guldastani parvarishlash',
    careItems: [
      'Suvga qo‘yishdan oldin poyalarni 45° burchak ostida o‘tkir pichoq bilan kesing.',
      'Salqin va toza suv quying hamda har 1–2 kunda yangilab turing.',
      'To‘g‘ridan-to‘g‘ri quyosh nuri, isitgich va yelvizakdan uzoqroq tuting.',
    ],
    zonesTitle: 'Yetkazish hududlari',
    ctaTitle: 'Maxsus guldasta yoki tadbir bezagi kerakmi?',
    ctaText: 'Bizga yozing — rang uyg‘unligi, hajm va yetkazish vaqtini kelishib olamiz.',
    ctaPrimary: 'Katalogga o‘tish',
    ctaSecondary: 'Bog‘lanish',
  },
};

const DELIVERY_ZONES = [
  { zone: 'Mirzo Ulugbek & Yunusabad', eta: '45–75 min', fee: '35,000 UZS' },
  { zone: 'Yakkasaray & Shaykhontohur', eta: '40–70 min', fee: '35,000 UZS' },
  { zone: 'Chilonzor & Sergeli', eta: '60–95 min', fee: '45,000 UZS' },
  { zone: 'Boutique Pickup (Tashkent)', eta: 'Ready in 30 min', fee: 'Free' },
];

export default function Page4() {
  const { lang, t } = useBlossom();
  const copy = COPY[lang] || COPY.ru;

  return (
    <div>
      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="card-meta">{copy.kicker}</p>
              <h2>{copy.title}</h2>
            </div>
            <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
          </div>

          <div
            className="blossom-card"
            style={{
              padding: '38px 28px',
              textAlign: 'center',
              alignItems: 'center',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
            }}
          >
            <span
              className="font-script"
              style={{
                fontSize: 'clamp(2.8rem, 5vw, 4rem)',
                lineHeight: 0.9,
                color: 'var(--burgundy-accent)',
                marginBottom: '12px',
              }}
            >
              {copy.manifestoAccent}
            </span>
            <p
              className="font-editorial"
              style={{
                margin: 0,
                maxWidth: '58ch',
                fontStyle: 'italic',
                fontSize: 'clamp(1.32rem, 2.1vw, 1.72rem)',
                lineHeight: 1.52,
                color: 'var(--text-primary)',
              }}
            >
              {copy.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>{copy.worldTitle}</h2>
          </div>

          <article className="blossom-card" style={{ padding: '18px' }}>
            <div className="card-media" style={{ margin: 0, aspectRatio: 'auto' }}>
              <img
                src={MAIN_COLLAGE_SRC}
                alt={copy.lead}
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
              />
            </div>
            <div
              className="card-body"
              style={{
                textAlign: 'center',
                alignItems: 'center',
                padding: '26px 20px 16px',
              }}
            >
              <div className="card-meta" style={{ gap: '14px' }}>
                <span>{copy.worldTag}</span>
                <span>•</span>
                <span>BLOSSOM</span>
              </div>
              <p
                className="font-editorial"
                style={{
                  margin: '6px 0 0',
                  maxWidth: '60ch',
                  fontStyle: 'italic',
                  fontSize: 'clamp(1.22rem, 1.9vw, 1.58rem)',
                  lineHeight: 1.55,
                  color: 'var(--bg-surface)',
                }}
              >
                {copy.lead}
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="band-peach">
        <div className="container">
          <div className="section-header">
            <h2>{copy.pillarsTitle}</h2>
          </div>
          <div className="grid-3">
            {copy.pillars.map((item) => (
              <div key={item.num} className="stat-card">
                <span className="card-meta">{item.num}</span>
                <h3 className="card-title">{item.title}</h3>
                <p className="muted-price">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-pink">
        <div className="container">
          <div className="section-header">
            <h2>{copy.zonesTitle}</h2>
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

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>{copy.careTitle}</h2>
          </div>
          <div className="grid-3">
            {copy.careItems.map((tip, idx) => (
              <div key={tip} className="stat-card">
                <span className="card-meta">0{idx + 1}</span>
                <p className="muted-price">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-plum">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>{copy.ctaTitle}</h2>
              <p className="muted-price">{copy.ctaText}</p>
            </div>
            <div className="btn-row">
              <Link to="/catalog" className="btn-primary">{copy.ctaPrimary}</Link>
              <Link to="/contact" className="btn-secondary">{copy.ctaSecondary}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}