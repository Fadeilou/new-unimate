'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/lib/i18n/routing';
import { Button, Icon, Money, SectionLabel, Select } from '@/components/ui';
import { StepHeader } from '@/components/patterns/StepHeader';
import { PriceRow } from '@/components/patterns/PriceSummary';
import { useCurrency } from '@/components/providers/CurrencyProvider';
import { getSchool, housingsForSchool, quoteRegistration, SCHOOLS } from '@/lib/catalog';
import { setEnrollment } from '@/lib/enrollment';

const DURATIONS = [1, 3, 6, 12];

export function EnrollScreen() {
  const t = useTranslations('enroll');
  const router = useRouter();
  const params = useSearchParams();
  const { convert } = useCurrency();

  const ecole = params.get('ecole') ?? '';
  const school = getSchool(ecole);
  const [months, setMonths] = useState(Number(params.get('months')) || 3);
  const [selected, setSelected] = useState<string[]>(() => {
    const h = params.get('housing');
    return h ? [h] : [];
  });

  const nearby = school ? housingsForSchool(school.id) : [];
  const quote = school ? quoteRegistration(school, months) : null;
  const tuition = quote ? convert(quote.tuitionEstimate) : null;

  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  const submit = () => {
    if (!school) return;
    setEnrollment({ schoolSlug: school.slug, months, housingSlugs: selected, paid: false });
    router.push(`/identite?ecole=${school.slug}&months=${months}`);
  };

  return (
    <div style={{ paddingBottom: 28 }}>
      <StepHeader
        step={t('step')}
        title={school ? t('title', { school: school.name }) : t('titleGeneric')}
        sub={t('sub')}
      />
      <div className="um-container-narrow" style={{ paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {!school ? (
          <Select
            label={t('chooseSchool')}
            placeholder={t('chooseSchool')}
            value=""
            options={SCHOOLS.map((s) => ({ value: s.slug, label: `${s.name} · ${s.area}` }))}
            onChange={(e) => router.replace(`/inscription?ecole=${e.target.value}&months=${months}`)}
          />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ width: 42, height: 42, borderRadius: 'var(--radius-sm)', background: 'var(--brand-subtle)', display: 'grid', placeItems: 'center', flex: 'none' }}>
              <Icon name="cap" size={20} color="var(--brand)" />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, color: 'var(--text-faint)', fontWeight: 700 }}>{t('schoolLabel')}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>{school.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{school.area}, {school.city}</div>
            </div>
            <Link href="/ecoles" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--brand)', flex: 'none' }}>{t('change')}</Link>
          </div>
        )}

        {/* DURATION */}
        <div>
          <SectionLabel style={{ marginBottom: 4 }}>{t('durationLabel')}</SectionLabel>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{t('durationHint')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {DURATIONS.map((m) => {
              const on = m === months;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setMonths(m)}
                  style={{ minHeight: 48, borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 700, border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand-subtle)' : 'var(--surface-card)', color: on ? 'var(--brand)' : 'var(--text-body)' }}
                >
                  {m} mois
                </button>
              );
            })}
          </div>
        </div>

        {/* FEE BREAKDOWN */}
        {quote && tuition && (
          <div>
            <SectionLabel style={{ marginBottom: 8 }}>{t('feeBreakdown')}</SectionLabel>
            <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: '8px 14px' }}>
              <PriceRow k={t('rowRegistration')} v={quote.schoolRegistration} />
              <PriceRow k={t('rowCommission')} v={quote.uniMateFee} />
              <div style={{ borderTop: '1px solid var(--border-default)', marginTop: 6, paddingTop: 4 }}>
                <PriceRow k={t('rowTotal')} v={quote.total} strong />
              </div>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>
              {t('tuitionNote', { tuition: `${tuition.value} ${tuition.code}` })}
            </p>
          </div>
        )}

        {/* TIER SERVICES */}
        {quote && (
          <div>
            <SectionLabel style={{ marginBottom: 8 }}>{t('tierLabel')}</SectionLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {quote.tier.services.map((s) => (
                <div key={s} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ flex: 'none', marginTop: 2 }}><Icon name="checkCircle" size={17} color="var(--trust)" /></span>
                  <span style={{ fontSize: 14, color: 'var(--text-body)', lineHeight: 1.45 }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOUSING OF INTEREST */}
        <div>
          <SectionLabel style={{ marginBottom: 4 }}>{t('housingLabel')}</SectionLabel>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{t('housingHint')}</p>
          {!school ? (
            <p style={{ fontSize: 13.5, color: 'var(--text-faint)' }}>{t('housingEmpty')}</p>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {nearby.map(({ housing, link }) => {
                  const on = selected.includes(housing.slug);
                  return (
                    <button
                      key={housing.id}
                      type="button"
                      onClick={() => toggle(housing.slug)}
                      aria-pressed={on}
                      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 'var(--radius-lg)', cursor: 'pointer', textAlign: 'left', width: '100%', fontFamily: 'var(--font-sans)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-default)', background: on ? 'var(--brand-subtle)' : 'var(--surface-card)' }}
                    >
                      <span
                        aria-hidden
                        style={{ width: 24, height: 24, flex: 'none', borderRadius: 'var(--radius-xs)', border: on ? '1.5px solid var(--brand)' : '1.5px solid var(--border-strong)', background: on ? 'var(--brand)' : 'var(--surface-card)', display: 'grid', placeItems: 'center' }}
                      >
                        {on && <Icon name="check" size={15} color="#fff" stroke={3} />}
                      </span>
                      <span style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: 'block', fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{housing.name}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>
                          <Icon name="walk" size={14} color="var(--text-muted)" />{link.distanceLabel}
                        </span>
                      </span>
                      <Money ghs={housing.monthlyRent} size={15} weight={700} />
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>{t('selectedCount', { count: selected.length })}</span>
              </div>
              <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5 }}>{t('housingNote')}</p>
            </>
          )}
        </div>

        <Button
          variant="accent"
          size="lg"
          block
          disabled={!school}
          iconRight={school ? <Icon name="arrowR" size={19} color="#fff" /> : null}
          onClick={submit}
        >
          {t('cta')}
        </Button>
      </div>
    </div>
  );
}
