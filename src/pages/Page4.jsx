import React from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

const MAIN_COLLAGE_SRC = '/blossom.jpg';

const MANIFESTO_TEXT = {
  ru: 'BLOSSOM — это мир цветов, нежности и красоты. Мы создаём уникальные букеты, уделяя внимание каждой детали: от гармоничного сочетания оттенков до изящной упаковки. Верим, что цветы способны передавать самые искренние чувства, создавать особенные моменты и превращать обычные дни в маленькие праздники.',
  en: 'BLOSSOM is a world of flowers, tenderness, and beauty. We craft one-of-a-kind bouquets with attention to every detail — from balanced color harmonies to refined wrapping. We believe flowers carry the sincerest emotions, shape unforgettable moments, and turn ordinary days into small celebrations.',
  uz: 'BLOSSOM — bu gullar, nafislik va go‘zallik olami. Biz har bir detalga — ranglar uyg‘unligidan tortib nafis o‘ramgacha — e’tibor qaratib, betakror guldastalar yaratamiz. Gullar eng samimiy hislarni yetkazishiga va oddiy kunlarni bayramga aylantirishiga ishonamiz.',
};

const DELIVERY_ZONES = [
  { zone: 'Mirzo Ulugbek & Yunusabad', eta: '45–75 min', fee: '35,000 UZS' },
  { zone: 'Yakkasaray & Shaykhontohur', eta: '40–70 min', fee: '35,000 UZS' },
  { zone: 'Chilonzor & Sergeli', eta: '60–95 min', fee: '45,000 UZS' },
  { zone: 'Boutique Pickup (Tashkent)', eta: 'Ready in 30 min', fee: 'Free' },
];

export default function Page4() {
  const { lang, t } = useBlossom();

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
          <p className="hero-copy">{MANIFESTO_TEXT[lang] || MANIFESTO_TEXT.ru}</p>
        </div>
      </section>

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>
              {lang === 'ru'
                ? 'Мир BLOSSOM'
                : lang === 'uz'
                  ? 'BLOSSOM olami'
                  : 'The World of BLOSSOM'}
            </h2>
          </div>

          <article className="blossom-card" style={{ padding: '16px' }}>
            <div className="card-media" style={{ margin: 0, aspectRatio: 'auto' }}>
              <img
                src={MAIN_COLLAGE_SRC}
                alt="BLOSSOM — мир цветов, нежности и красоты"
                style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
              />
            </div>
            <div className="card-body">
              <div className="card-meta">
                <span>ATELIER EDITION</span>
                <span>BLOSSOM</span>
              </div>
              <p className="muted-price" style={{ fontSize: '1rem', lineHeight: 1.7 }}>
                {MANIFESTO_TEXT[lang] || MANIFESTO_TEXT.ru}
              </p>
            </div>
          </article>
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