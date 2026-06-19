'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Avatar, Badge, Button, GlassChip, Icon, Photo, SectionLabel } from '@/components/ui';
import { ARTICLES, type Article } from '@/lib/catalog';

function Bullets({ items }: { items: string[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
      {items.map((it) => (
        <div key={it} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ flex: 'none', marginTop: 2 }}>
            <Icon name="checkCircle" size={17} color="var(--trust)" />
          </span>
          <span style={{ fontSize: 15, color: 'var(--text-body)', lineHeight: 1.55 }}>{it}</span>
        </div>
      ))}
    </div>
  );
}

export function ArticleDetailScreen({ article }: { article: Article }) {
  const t = useTranslations('article');

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div style={{ paddingBottom: 36 }}>
      <div className="um-container-narrow" style={{ paddingTop: 14 }}>
        <Link href="/guides" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 700, color: 'var(--brand)', marginBottom: 14 }}>
          <Icon name="chevL" size={16} color="var(--brand)" />
          {t('backToGuides')}
        </Link>

        <Photo
          src={article.photo}
          keyword={article.title}
          h={280}
          tone={article.tone}
          radius="var(--radius-xl)"
          overlay="linear-gradient(180deg, rgba(6,32,90,0) 45%, rgba(6,32,90,0.55) 100%)"
        >
          <GlassChip left={16} top={16}>{article.cat}</GlassChip>
        </Photo>

        <h1 style={{ fontSize: 'clamp(24px, 3.4vw, 36px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.16, color: 'var(--text-strong)', marginTop: 20, textWrap: 'balance' }}>{article.title}</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, flexWrap: 'wrap' }}>
          <Avatar name={article.author} size="sm" />
          <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>{t('by', { author: article.author })}</span>
          <span style={{ fontSize: 13, color: 'var(--text-faint)' }}>·</span>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{t('published', { date: article.date })}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--text-muted)' }}>
            <Icon name="clock" size={14} color="var(--text-muted)" />
            {t('readTime', { read: article.read })}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 26 }}>
          {article.sections.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 style={{ fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 800, letterSpacing: '-0.01em', color: 'var(--text-strong)', marginBottom: 12 }}>{section.heading}</h2>
              )}
              {section.paragraphs.map((p, j) => (
                <p key={j} style={{ fontSize: 15.5, color: 'var(--text-body)', lineHeight: 1.7, marginTop: j === 0 ? 0 : 12 }}>{p}</p>
              ))}
              {section.bullets && <Bullets items={section.bullets} />}
            </section>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 30, background: 'var(--grad-hero)', color: '#fff', borderRadius: 'var(--radius-xl)', padding: 'clamp(20px, 3vw, 28px)' }}>
          <div style={{ fontSize: 'clamp(18px, 2.2vw, 23px)', fontWeight: 800, letterSpacing: '-0.01em', textWrap: 'balance' }}>{t('ctaTitle')}</div>
          <p style={{ fontSize: 14.5, opacity: 0.9, marginTop: 8, lineHeight: 1.5 }}>{t('ctaBody')}</p>
          <Link href="/simulateur" style={{ display: 'inline-block', marginTop: 16 }}>
            <Button variant="accent" size="lg" iconRight={<Icon name="arrowR" size={19} color="#fff" />}>
              {t('cta')}
            </Button>
          </Link>
        </div>

        {/* RELATED */}
        <section style={{ marginTop: 30 }}>
          <SectionLabel style={{ marginBottom: 12 }}>{t('related')}</SectionLabel>
          <div className="um-grid-2">
            {related.map((a) => (
              <Link
                key={a.slug}
                href={`/guides/${a.slug}`}
                style={{ display: 'flex', gap: 12, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: 10, color: 'inherit' }}
              >
                <Photo src={a.photo} keyword={a.title} h={72} tone={a.tone} style={{ width: 96, flex: 'none', borderRadius: 'var(--radius-md)' }} />
                <div style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <Badge tone="neutral" size="sm">{a.cat}</Badge>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)', marginTop: 6, lineHeight: 1.3 }}>{a.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
