import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
import sidebars from '@site/sidebars';

const chapters = sidebars.tutorialSidebar
  .filter(item => typeof item === 'object' && item.type === 'category' && item.link && item.link.type === 'doc')
  .map((item: any) => ({
    label: item.label,
    link: `/docs/${item.link.id}`,
    description: (
      <ul>
        {item.items.map((subItem, subIdx) => {
          if (typeof subItem === 'string') {
            return <li key={subIdx}>{subItem.split('/').pop().replace(/-/g, ' ')}</li>;
          }
          return null;
        })}
      </ul>
    )
  }));

function ChapterCard({ label, link, description }) {
  return (
    <div className={styles.chapterCard}>
      <Link to={link} className={styles.chapterLink}>
        <h2>{label}</h2>
        <div>{description}</div>
      </Link>
    </div>
  );
}

export default function ChapterCards() {
  return (
    <section className={styles.chapterSection}>
      <div className="container">
        <div className={`row ${styles.chapterRow}`}>
          {chapters.map((chapter, idx) => (
            <ChapterCard key={idx} {...chapter} />
          ))}
        </div>
      </div>
    </section>
  );
}
