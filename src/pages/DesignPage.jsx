import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

const DESIGN_GALLERY = [
  {
    id: 'design-1',
    code: '01',
    src: 'https://i.pinimg.com/736x/78/0f/81/780f8176c7211030f79165870cb66102.jpg',
    fallback: '/blossom1.jpg',
    tag: {
      ru: 'Референс 01',
      en: 'Reference 01',
      uz: 'Namuna 01',
    },
    title: {
      ru: 'Визуальный акцент BLOSSOM',
      en: 'BLOSSOM Visual Study',
      uz: 'BLOSSOM vizual uslubi',
    },
    desc: {
      ru: 'Сетка, настроение и цветовые акценты для оформления букета и ленты.',
      en: 'Mood, proportions, and accent tones for floral styling and feed.',
      uz: 'Guldasta va tasma uslubi uchun ranglar hamda kayfiyat.',
    },
  },
  {
    id: 'design-2',
    code: '02',
    src: 'https://i.pinimg.com/736x/77/82/c8/7782c8363310f71516ff25ad3b88f0b8.jpg',
    fallback: '/blossom2.jpg',
    tag: {
      ru: 'Референс 02',
      en: 'Reference 02',
      uz: 'Namuna 02',
    },
    title: {
      ru: 'Фактура и типографика',
      en: 'Texture & Typography',
      uz: 'Faktura va tipografiya',
    },
    desc: {
      ru: 'Сочетание мягких оттенков, каллиграфии и чистой геометрии карточек.',
      en: 'Soft tones paired with calligraphy and crisp card geometry.',
      uz: 'Yumshoq ranglar, xattotlik va kartochka geometriyasi.',
    },
  },
  {
    id: 'design-3',
    code: '03',
    src: 'https://i.pinimg.com/736x/3a/48/1b/3a481b36f1421594b805614da285c0e3.jpg',
    fallback: '/blossom3.jpg',
    tag: {
      ru: 'Референс 03',
      en: 'Reference 03',
      uz: 'Namuna 03',
    },
    title: {
      ru: 'Атмосфера подачи',
      en: 'Presentation Mood',
      uz: 'Taqdimot muhiti',
    },
    desc: {
      ru: 'Финальный штрих упаковки, свет и цельное впечатление от бренда.',
      en: 'Finishing wrap details, lighting, and cohesive brand feel.',
      uz: 'Yakuniy o‘ram detallari, yorug‘lik va yaxlit uslub.',
    },
  },
];

const COPY = {
  ru: {
    kicker: 'BLOSSOM MOODBOARD • PINTEREST ARCHIVE',
    title: 'Дизайн',
    lead: 'Подборка визуальных референсов и настроения бренда. Новые карточки добавляются по ссылкам из Pinterest в едином стиле BLOSSOM.',
    shop: 'В каталог',
    about: 'О нас',
    sectionTitle: 'Карточки вдохновения',
    noteTitle: 'Как добавлять новые ссылки',
    noteText: 'Залей картинку в Pinterest, скопируй прямую ссылку i.pinimg.com (или скинь сюда) — добавим новый объект в DESIGN_GALLERY.',
  },
  en: {
    kicker: 'BLOSSOM MOODBOARD • PINTEREST ARCHIVE',
    title: 'Design',
    lead: 'Curated visual references and brand mood. New cards are added from Pinterest links in the BLOSSOM system.',
    shop: 'Shop Catalog',
    about: 'About Us',
    sectionTitle: 'Moodboard Cards',
    noteTitle: 'Adding New Links',
    noteText: 'Pin your image, copy the direct i.pinimg.com URL (or drop it here), and add a new entry to DESIGN_GALLERY.',
  },
  uz: {
    kicker: 'BLOSSOM MOODBOARD • PINTEREST ARXIVI',
    title: 'Dizayn',
    lead: 'Brend kayfiyati va vizual namunalar. Yangi kartochkalar Pinterest havolalari asosida qo‘shiladi.',
    shop: 'Katalog',
    about: 'Biz haqimizda',
    sectionTitle: 'Ilhom kartochkalari',
    noteTitle: 'Yangi havola qo‘shish',
    noteText: 'Rasmni Pinterest’ga joylang, i.pinimg.com havolasini oling va DESIGN_GALLERY ro‘yxatiga qo‘shing.',
  },
};

export default function DesignPage() {
  const { lang } = useBlossom();
  const copy = COPY[lang] || COPY.ru;
  const [brokenIds, setBrokenIds] = useState({});

  const pick = (obj) => obj?.[lang] || obj?.ru || '';

  return (
    <div>
      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="card-meta">{copy.kicker}</p>
              <h2>{copy.title}</h2>
            </div>
            <div className="btn-row">
              <Link to="/catalog" className="btn-primary">{copy.shop}</Link>
              <Link to="/about" className="btn-secondary">{copy.about}</Link>
            </div>
          </div>

          <div
            className="blossom-card"
            style={{
              padding: '32px 24px',
              textAlign: 'center',
              alignItems: 'center',
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
            }}
          >
            <span
              className="font-script"
              style={{
                fontSize: 'clamp(2.6rem, 4.8vw, 3.8rem)',
                lineHeight: 0.9,
                color: 'var(--burgundy-accent)',
                marginBottom: '10px',
              }}
            >
              Blossom
            </span>
            <p
              className="font-editorial"
              style={{
                margin: 0,
                maxWidth: '58ch',
                fontStyle: 'italic',
                fontSize: 'clamp(1.2rem, 1.9vw, 1.55rem)',
                lineHeight: 1.55,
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
            <h2>{copy.sectionTitle}</h2>
          </div>

          <div className="grid-3">
            {DESIGN_GALLERY.map((item) => {
              const imgSrc = brokenIds[item.id] ? item.fallback : item.src;

              return (
                <article key={item.id} className="blossom-card">
                  <div className="card-media">
                    <img
                      src={imgSrc}
                      alt={pick(item.title)}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                    />
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span>{item.code}</span>
                      <span>{pick(item.tag)}</span>
                    </div>
                    <h3 className="card-title">{pick(item.title)}</h3>
                    <p className="muted-price">{pick(item.desc)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-pink">
        <div className="container">
          <div className="stat-card">
            <h3 className="card-title">{copy.noteTitle}</h3>
            <p className="muted-price">{copy.noteText}</p>
          </div>
        </div>
      </section>
    </div>
  );
}