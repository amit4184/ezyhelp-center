import React from 'react';
import Layout from '@theme/Layout';
import styles from '../index.module.css';

const productDesigners = [
  {
    title: 'フォトブックデザイナー',
    description: 'フォトブックのブランク選択、テンプレート作成、公開フローを確認します。',
    link: '/ec-designer/photobook-designer/overview',
  },
  {
    title: 'プリントデザイナー',
    description: 'Web-to-print向けのブランク選択とテンプレート作成を確認します。',
    link: '/ec-designer/print-designer/choose-a-blank',
  },
  {
    title: 'カレンダーデザイナー',
    description: 'カレンダーのブランク選択と再利用できるテンプレートを確認します。',
    link: '/ec-designer/calendar-designer/choose-a-blank',
  },
  {
    title: 'カスタム商品デザイナー',
    description: 'デコール、アパレル、DTF、ギフトなどのブランク選択を確認します。',
    link: '/ec-designer/custom-product-designer/choose-a-blank',
  },
];

const commonTasks = [
  {
    title: '最初の商品を作成する',
    link: '/ec-designer/product-setup/create-a-product',
  },
  {
    title: 'フォトブックを設定する',
    link: '/ec-designer/photobook-designer/overview',
  },
  {
    title: 'カレンダーのブランクを選ぶ',
    link: '/ec-designer/calendar-designer/choose-a-blank',
  },
  {
    title: 'テンプレートを作成する',
    link: '/ec-designer/photobook-designer/photobook-designer-template-creator',
  },
  {
    title: 'オンラインストアを接続する',
    link: '/ec-designer/publish-update-connect/connect-your-online-store',
  },
  {
    title: '商品を公開する',
    link: '/ec-designer/publish-update-connect/publish-download-product',
  },
];

const topics = [
  {
    title: 'はじめに',
    description: '最初の商品を作成する前に基本を確認します。',
    link: '/ec-designer/get-started/overview',
  },
  {
    title: '商品デザイナー',
    description: '4つの商品デザイナーと、それぞれが対応する用途を確認します。',
    link: '/ec-designer/photobook-designer/overview',
  },
  {
    title: '商品ワークフロー',
    description: '商品の作成、公開、更新を行います。',
    link: '/ec-designer/product-setup/create-a-product',
  },
  {
    title: 'テンプレートと素材',
    description: 'レイアウト、背景、クリップアート、マスクを管理します。',
    link: '/ec-designer/creative-assets/create-page-layouts',
  },
  {
    title: '商品設定',
    description: '属性、カテゴリ、用途、3Dプレビュー、UI設定を管理します。',
    link: '/ec-designer/advanced-setup/set-product-attributes',
  },
  {
    title: '公開とストア接続',
    description: 'ストア接続、WordPress、Shopify関連の設定を確認します。',
    link: '/ec-designer/publish-update-connect/connect-your-online-store',
  },
  {
    title: '開発者アクセス',
    description: 'API、SDK、カスタム連携のアクセスを申請します。',
    link: 'https://www.ezycreate.com/developers/',
  },
];

function GuideLink({title, link}) {
  return (
    <a className={styles.guideLink} href={link}>
      <span>{title}</span>
    </a>
  );
}

function TopicCard({title, description, link}) {
  return (
    <a className={styles.topicCard} href={link}>
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  );
}

export default function Home() {
  return (
    <Layout
      title="ヘルプセンター"
      description="商品の作成、テンプレート、ストア接続、サポートに関するガイド。">
      <header className={styles.heroBanner}>
        <div className="container">
          <p className={styles.eyebrow}>Ezycreate Help Center</p>
          <h1 className={styles.heroTitle}>ヘルプセンター</h1>
          <p className={styles.heroSubtitle}>
            フォトブックデザイナー、プリントデザイナー、カレンダーデザイナー、カスタム商品デザイナー、
            テンプレート、ストア接続、商品公開、サポートに関するガイドを探せます。
          </p>
          <div id="support" className={styles.supportPanel}>
            <div>
              <strong>お困りですか？</strong>
              <span>サポートメールまたはリクエスト送信からお問い合わせください。</span>
            </div>
            <div className={styles.supportActions}>
              <a href="mailto:support@ezycreate.com">support@ezycreate.com</a>
              <a href="https://www.ezycreate.com/contact/">リクエストを送信</a>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <h2>商品スイート</h2>
            </div>
            <div className={styles.productGrid}>
              {productDesigners.map((topic) => (
                <TopicCard key={topic.title} {...topic} />
              ))}
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <h2>よく使うタスク</h2>
            </div>
            <div className={styles.guidesList}>
              {commonTasks.map((guide) => (
                <GuideLink key={guide.title} {...guide} />
              ))}
            </div>
          </div>
        </section>
        <section className={`${styles.section} ${styles.mutedSection}`}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <h2>トピックから探す</h2>
            </div>
            <div className={styles.topicsGrid}>
              {topics.map((topic) => (
                <TopicCard key={topic.title} {...topic} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
