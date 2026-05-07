import React from 'react';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const productDesigners = [
  {
    title: 'Photobook Designer',
    description: 'Choose photobook blanks, create templates, and publish photobook products.',
    link: '/ec-designer/photobook-designer/overview',
  },
  {
    title: 'Print Designer',
    description: 'Choose print blanks and create templates for web-to-print products.',
    link: '/ec-designer/print-designer/choose-a-blank',
  },
  {
    title: 'Calendar Designer',
    description: 'Choose calendar blanks and create reusable calendar templates.',
    link: '/ec-designer/calendar-designer/choose-a-blank',
  },
  {
    title: 'Custom Product Designer',
    description: 'Choose blanks for decor, apparel, DTF, gifts, and other custom products.',
    link: '/ec-designer/custom-product-designer/choose-a-blank',
  },
];

const commonTasks = [
  {
    title: 'Create your first product',
    link: '/ec-designer/product-setup/create-a-product',
  },
  {
    title: 'Set up a photobook',
    link: '/ec-designer/photobook-designer/overview',
  },
  {
    title: 'Choose a calendar blank',
    link: '/ec-designer/calendar-designer/choose-a-blank',
  },
  {
    title: 'Create a template',
    link: '/ec-designer/photobook-designer/photobook-designer-template-creator',
  },
  {
    title: 'Connect your online store',
    link: '/ec-designer/publish-update-connect/connect-your-online-store',
  },
  {
    title: 'Publish a product',
    link: '/ec-designer/publish-update-connect/publish-download-product',
  },
];

const topics = [
  {
    title: 'Start Here',
    description: 'Learn the basics before creating your first product.',
    link: '/ec-designer/get-started/overview',
  },
  {
    title: 'Product Designers',
    description: 'Browse the four product designers and the use cases each one supports.',
    link: '/ec-designer/photobook-designer/overview',
  },
  {
    title: 'Product Workflows',
    description: 'Create, publish, and update products.',
    link: '/ec-designer/product-setup/create-a-product',
  },
  {
    title: 'Templates & Assets',
    description: 'Manage layouts, backgrounds, clipart, and masks.',
    link: '/ec-designer/creative-assets/create-page-layouts',
  },
  {
    title: 'Product Configuration',
    description: 'Set attributes, categories, occasions, 3D previews, and UI options.',
    link: '/ec-designer/advanced-setup/set-product-attributes',
  },
  {
    title: 'Publishing & Store Connections',
    description: 'Connect stores and use WordPress or Shopify.',
    link: '/ec-designer/publish-update-connect/connect-your-online-store',
  },
  {
    title: 'Developer Access',
    description: 'Request API, SDK, or custom integration access.',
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
      title="Help Center"
      description="Guides for creating products, building templates, connecting stores, and getting support.">
      <header className={styles.heroBanner}>
        <div className="container">
          <p className={styles.eyebrow}>Ezycreate Help Center</p>
          <h1 className={styles.heroTitle}>Help Center</h1>
          <p className={styles.heroSubtitle}>
            Find guides for Photobook Designer, Print Designer, Calendar Designer,
            Custom Product Designer, templates, store connections,
            publishing products, and getting support.
          </p>
          <div id="support" className={styles.supportPanel}>
            <div>
              <strong>Need help?</strong>
              <span>Email support or submit a request and we will help you find the right path.</span>
            </div>
            <div className={styles.supportActions}>
              <a href="mailto:support@ezycreate.com">support@ezycreate.com</a>
              <a href="https://www.ezycreate.com/contact/">Submit a request</a>
            </div>
          </div>
        </div>
      </header>
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeading}>
              <h2>Product suite</h2>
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
              <h2>Common tasks</h2>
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
              <h2>Browse by topic</h2>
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
