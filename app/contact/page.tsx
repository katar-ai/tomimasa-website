import type { Metadata } from 'next';
import { SentenceText } from '@/components/sentence-text';
import { CheckCircle2, Phone } from 'lucide-react';
import { ContactForm } from './contact-form';
import { productionSiteUrl, siteConfig } from '../site-config';

export const metadata: Metadata = {
  title: { absolute: '富正｜お問い合わせ・施工のご相談' },
  description: '和歌山市の富正への左官工事・外構工事・DOTCON施工のご相談・お見積もりはこちら。お問い合わせフォームまたはお電話で承ります。',
  alternates: productionSiteUrl ? { canonical: '/contact' } : undefined,
  openGraph: { title: '富正｜お問い合わせ・施工のご相談', description: '和歌山市の富正への左官工事・外構工事・DOTCON施工のご相談・お見積もりはこちら。お問い合わせフォームまたはお電話で承ります。', url: '/contact', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', title: '富正｜お問い合わせ・施工のご相談', description: '和歌山市の富正への左官工事・外構工事・DOTCON施工のご相談・お見積もりはこちら。お問い合わせフォームまたはお電話で承ります。', images: ['/og.png'] },
};

const examples = [
  { image: '/assets/tomimasa/contact-example-exterior.webp', text: '新築の外構工事をお願いしたい' },
  { image: '/assets/tomimasa/contact-example-parking.webp', text: '駐車場・アプローチをつくりたい' },
  { image: '/assets/tomimasa/contact-example-wall.webp', text: 'ブロック塀・左官工事をお願いしたい' },
  { image: '/assets/tomimasa/contact-example-garden.webp', text: '庭まわり・植栽との組み合わせを相談したい' },
  { image: '/assets/tomimasa/contact-example-renovation.webp', text: '外構のリフォームをしたい' },
  { image: '/assets/tomimasa/contact-example-other.webp', text: 'その他のご相談' },
] as const;

export default function ContactPage() {
  return <main className="ct-page">
    <section className="ct-hero">
      <img src="/assets/tomimasa/contact-page-hero-opt.webp" srcSet="/assets/tomimasa/contact-page-hero-mobile.webp 900w, /assets/tomimasa/contact-page-hero-opt.webp 1600w" sizes="100vw" width="1600" height="900" alt="左官壁と木格子が印象的な和モダンの玄関ホール" fetchPriority="high" />
      <div className="ct-hero-shade" />
      <div className="tm-shell ct-hero-copy">
        <p className="ct-hero-lead"><SentenceText text={"暮らしに寄り添う。"} /></p>
        <span>CONTACT</span>
        <h1>お問い合わせ</h1>
        <p className="ct-hero-detail"><SentenceText text="左官工事・外構工事・Dotcon施工に関するご相談・お見積りなどお気軽にお問い合わせください。" /></p>
      </div>
    </section>

    <section className="ct-form-section">
      <div className="tm-shell ct-form-layout">
        <ContactForm />
      </div>
    </section>

    <section className="ct-examples">
      <div className="tm-shell">
        <header className="ct-section-heading">
          <p>CONSULTATION EXAMPLES</p>
          <h2 className="ct-no-underline">このような<span className="copy-tail">ご相談を</span><br className="sentence-break" />いただいて<span className="copy-tail">います</span></h2>
        </header>
        <div className="ct-example-grid">
          {examples.map(({ image, text }) => <article key={text}>
            <span><img src={image} width="260" height="221" alt="" loading="lazy" decoding="async" /></span><p><SentenceText text={text} /></p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="ct-support">
      <div className="tm-shell ct-support-grid">
        <article className="ct-support-card ct-phone-card">
          <p className="ct-kicker">PHONE</p>
          <h2>お電話での<span className="copy-tail">お問い合わせも</span><br className="sentence-break" /><span className="copy-tail">可能です</span></h2>
          <a className="ct-phone-number" href={siteConfig.phoneHref}><Phone />{siteConfig.phoneDisplay}</a>
          <p>受付時間　9:00〜18:00<span className="copy-tail">（日祝対応不可）</span></p>
          <a className="tm-button tm-button-dark ct-phone-button" href={siteConfig.phoneHref}><Phone />電話で問い合わせる<span>＞</span></a>
        </article>
        <article className="ct-support-card ct-promise-card">
          <p className="ct-kicker">OUR PROMISE</p>
          <h2>安心してご相談いただくために</h2>
          <ul>
            <li><CheckCircle2 /><span><SentenceText text={"通常、2〜3営業日以内にご連絡いたします。"} /></span></li>
            <li><CheckCircle2 /><span><SentenceText text={"現地調査が必要な場合は、日程を調整のうえ伺います。"} /></span></li>
            <li><CheckCircle2 /><span><SentenceText text={"お急ぎの場合は、お電話でご連絡ください。"} /></span></li>
            <li><CheckCircle2 /><span><SentenceText text={"営業・勧誘などのご連絡はご遠慮ください。"} /></span></li>
          </ul>
        </article>
      </div>
    </section>
  </main>;
}
