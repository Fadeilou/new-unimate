'use client';

import { useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import {
  Avatar,
  Badge,
  Banner,
  Button,
  Card,
  Checkbox,
  GlassChip,
  Icon,
  Input,
  Money,
  Photo,
  SectionLabel,
  Select,
  Switch,
  TabBar,
  Timeline,
  TrustCallout,
  type BadgeTone,
  type ButtonVariant,
  type CardVariant,
  type IconName,
} from '@/components/ui';
import { PHOTOS } from '@/lib/data';

const ICON_NAMES: IconName[] = [
  'refund', 'lock', 'shield', 'chat', 'plane', 'chevD', 'chevR', 'arrowR',
  'star', 'cap', 'wallet', 'user', 'home', 'clock', 'doc', 'check',
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <SectionLabel>{title}</SectionLabel>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>{children}</div>;
}

const VARIANTS: ButtonVariant[] = ['primary', 'accent', 'secondary', 'ghost', 'success', 'danger'];
const BADGE_TONES: BadgeTone[] = ['neutral', 'brand', 'accent', 'success', 'warning', 'danger', 'trust', 'solid'];
const CARD_VARIANTS: CardVariant[] = ['plain', 'raised', 'flat', 'brand'];

function ButtonsSection() {
  return (
    <Section title="Buttons">
      <Row>
        {VARIANTS.map((v) => (
          <Button key={v} variant={v}>{v}</Button>
        ))}
      </Row>
      <Row>
        <Button size="sm">sm</Button>
        <Button size="md">md</Button>
        <Button size="lg">lg</Button>
        <Button loading>loading</Button>
        <Button disabled>disabled</Button>
      </Row>
      <Row>
        <Button iconLeft={<Icon name="chat" size={18} color="#fff" />}>icon left</Button>
        <Button variant="accent" iconRight={<Icon name="arrowR" size={18} color="#fff" />}>icon right</Button>
      </Row>
      <Button block variant="secondary">block</Button>
    </Section>
  );
}

function BadgesSection() {
  return (
    <Section title="Badges">
      <Row>
        {BADGE_TONES.map((t) => (
          <Badge key={t} tone={t}>{t}</Badge>
        ))}
      </Row>
      <Row>
        {BADGE_TONES.map((t) => (
          <Badge key={t} tone={t} dot>{t}</Badge>
        ))}
      </Row>
      <Row>
        <Badge size="sm">sm</Badge>
        <Badge size="md">md</Badge>
        <Badge tone="brand" icon={<Icon name="check" size={12} color="var(--blue-700)" />}>icon</Badge>
      </Row>
    </Section>
  );
}

function CardsSection() {
  return (
    <Section title="Cards">
      <div className="um-grid-2">
        {CARD_VARIANTS.map((v) => (
          <Card key={v} variant={v}>
            <div style={{ fontWeight: 700, color: v === 'brand' ? '#fff' : 'var(--text-strong)' }}>{v}</div>
            <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>Card variant {v}</div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function AvatarsSection() {
  return (
    <Section title="Avatar">
      <Row>
        <Avatar name="Awa Diop" size="sm" />
        <Avatar name="Awa Diop" size="md" />
        <Avatar name="Awa Diop" size="lg" />
        <Avatar name="Awa Diop" size="xl" />
        <Avatar name="Kwame Owusu" ring size="lg" />
        <Avatar name="Online" size="lg" status="online" />
        <Avatar name="Busy" size="lg" status="busy" />
        <Avatar src={PHOTOS.buddy.src} name="Photo" size="lg" />
      </Row>
    </Section>
  );
}

function BannersSection() {
  return (
    <Section title="Banner">
      <Banner tone="info" title="Info">Message d&apos;information neutre.</Banner>
      <Banner tone="success" title="Succès">Paiement confirmé avec succès.</Banner>
      <Banner tone="warning" title="Attention">Quelque chose requiert ton attention.</Banner>
      <Banner tone="danger" title="Erreur">Le paiement a échoué.</Banner>
      <Banner tone="trust" title="Sécurisé">Caution conservée en séquestre.</Banner>
    </Section>
  );
}

function TrustSection() {
  return (
    <Section title="TrustCallout">
      <TrustCallout icon="refund" title="Row · emphasis" emphasis>Refus de visa = remboursement intégral.</TrustCallout>
      <TrustCallout icon="lock" title="Row">Caution en séquestre.</TrustCallout>
      <div className="um-grid-2">
        <TrustCallout icon="support" variant="tile" title="Tile · support">Équipe bilingue 24/7.</TrustCallout>
        <TrustCallout icon="plane" variant="tile" title="Tile · plane">Accueil à l&apos;aéroport inclus.</TrustCallout>
      </div>
      <div className="um-grid-2">
        <TrustCallout icon="shield" variant="tile" title="Tile · shield">Écoles certifiées GTEC.</TrustCallout>
        <TrustCallout icon="check" variant="tile" title="Tile · check">Logements vérifiés sur place.</TrustCallout>
      </div>
    </Section>
  );
}

function FormsSection() {
  const [chk, setChk] = useState(true);
  const [sw, setSw] = useState(true);
  return (
    <Section title="Inputs & controls">
      <div className="um-grid-2">
        <Input label="Label" placeholder="Texte…" hint="Texte d'aide sous le champ." />
        <Input label="Avec erreur" placeholder="Texte…" error="Ce champ est invalide." />
        <Input label="Avec préfixe" placeholder="0.00" prefix={<span style={{ fontWeight: 700 }}>GHS</span>} />
        <Select label="Select" options={['Accra', 'Tema', 'Kumasi']} placeholder="Choisir une ville…" />
      </div>
      <Checkbox checked={chk} onChange={setChk} label="Checkbox avec description" description="Une explication courte sous le libellé." />
      <Checkbox checked={false} label="Checkbox non cochée" />
      <Switch checked={sw} onChange={setSw} label="Switch activé" />
      <Switch checked={false} label="Switch désactivé" disabled />
    </Section>
  );
}

function TimelineSection() {
  return (
    <Section title="Timeline">
      <Timeline
        steps={[
          { title: 'Done', caption: 'Étape terminée', status: 'done', meta: '12 mai' },
          { title: 'Active', caption: 'Étape en cours', status: 'active', meta: "Aujourd'hui" },
          { title: 'Upcoming', caption: 'Étape à venir', status: 'upcoming' },
        ]}
      />
    </Section>
  );
}

function TabBarSection() {
  const [active, setActive] = useState('home');
  return (
    <Section title="TabBar">
      <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <TabBar
          active={active}
          onChange={setActive}
          items={[
            { key: 'home', label: 'Accueil', icon: 'home' },
            { key: 'search', label: 'Rechercher', icon: 'search' },
            { key: 'packs', label: 'Packs', icon: 'packs', badge: true },
            { key: 'journey', label: 'Suivi', icon: 'journey' },
            { key: 'profile', label: 'Profil', icon: 'profile' },
          ]}
        />
      </div>
    </Section>
  );
}

function MiscSection() {
  return (
    <Section title="Money · Photo · GlassChip">
      <Row>
        <Money ghs={250} />
        <Money ghs={1980} size={32} />
        <Money ghs={2400} size={20} color="var(--brand)" />
      </Row>
      <div className="um-grid-2">
        <Photo src={PHOTOS.roomA.src} keyword={PHOTOS.roomA.keyword} h={150} tone="warm">
          <GlassChip left={12} bottom={12}><Icon name="star" size={13} color="#fff" />4,8</GlassChip>
        </Photo>
        <Photo keyword="fallback sans src" h={150} tone="slate" />
      </div>
    </Section>
  );
}

function IconsSection() {
  return (
    <Section title="Icons">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))', gap: 10 }}>
        {ICON_NAMES.map((n) => (
          <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 12, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)' }}>
            <Icon name={n} size={22} color="var(--text-strong)" />
            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{n}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function KitchenSinkScreen() {
  const t = useTranslations('kitchensink');
  return (
    <div className="um-container" style={{ paddingTop: 24, paddingBottom: 48, display: 'flex', flexDirection: 'column', gap: 32 }}>
      <header>
        <h1 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 800, color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>{t('title')}</h1>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', marginTop: 6 }}>{t('sub')}</p>
      </header>
      <ButtonsSection />
      <BadgesSection />
      <CardsSection />
      <AvatarsSection />
      <BannersSection />
      <TrustSection />
      <FormsSection />
      <TimelineSection />
      <TabBarSection />
      <MiscSection />
      <IconsSection />
    </div>
  );
}
