import { Helmet } from 'react-helmet-async'
import { SITE, STATS, VALUE_PROPS, CERTIFICATIONS } from '../content/site'

export default function About() {
  return (
    <>
      <Helmet>
        <title>About {SITE.shortName} | Oahu Concrete Contractor</title>
        <meta
          name="description"
          content={`${SITE.businessName} has been pouring concrete on Oahu since ${SITE.founded}. Crew of ${SITE.crewSize}, two pump trucks. License ${SITE.license}. ACI Certified.`}
        />
      </Helmet>

      {/* DARK HERO */}
      <section className="section section--dark page-top">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="section-eyebrow">About</span>
          <h1 className="section-heading section-heading--center" style={{ fontSize: 'var(--text-h1)' }}>
            Smart Builds Start with Smart Prep
          </h1>
          <p className="section-lede" style={{ marginInline: 'auto', textAlign: 'center', maxWidth: '64ch' }}>
            {SITE.crewSize} crew members, two pump trucks, zero labor brokers. Pouring commercial and residential concrete across Oahu since {SITE.founded}. Every job starts with a soil check and ends with a signed warranty.
          </p>
        </div>
      </section>

      {/* WHO ARE WE */}
      <section className="section section--surface">
        <div className="container">
          <div className="split">
            <div>
              <span className="section-eyebrow">Our Story</span>
              <h2 className="section-heading">16 Years. One Island. 412 Pours.</h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', lineHeight: 1.7, maxWidth: '60ch' }}>
                {SITE.ownerBioLong}
              </p>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', lineHeight: 1.7, maxWidth: '60ch' }}>
                We handle commercial warehouse slabs and residential driveways with the same process: test the soil, design the sub-base, pour to spec, and warranty the result. The crew you meet at the site walk is the crew on your pour day.
              </p>
            </div>
            <div className="values-card">
              {VALUE_PROPS.map((v) => (
                <div className="values-card__item" key={v.title}>
                  <span className="values-card__check" aria-hidden="true">{'\u2713'}</span>
                  <div>
                    <p className="values-card__title">{v.title}</p>
                    <p className="values-card__copy">{v.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CREW RELIABILITY STRIP */}
      <section className="section section--dark" style={{ paddingBlock: 'clamp(2rem, 4vw, 3.5rem)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <p className="stat-strip__num">12</p>
              <p className="stat-strip__label">Crew Members</p>
            </div>
            <div>
              <p className="stat-strip__num">2</p>
              <p className="stat-strip__label">Pump Trucks</p>
            </div>
            <div>
              <p className="stat-strip__num">6:00am</p>
              <p className="stat-strip__label">Start Time</p>
            </div>
            <div>
              <p className="stat-strip__num">9 yr</p>
              <p className="stat-strip__label">Avg Crew Tenure</p>
            </div>
          </div>
        </div>
      </section>

      {/* STAT STRIP */}
      <section className="section section--dark" style={{ paddingBlock: 'clamp(3rem, 6vw, 5rem)' }}>
        <div className="container">
          <div className="stat-strip">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="stat-strip__num">{s.num}</p>
                <p className="stat-strip__label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT TYPE BREAKDOWN */}
      <section className="section section--surface">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 1rem + 3vw, 3rem)' }}>
            <span className="section-eyebrow">By the Numbers</span>
            <h2 className="section-heading section-heading--center">412 Pours. Here is Where They Went.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', textAlign: 'center' }}>
            {[
              { num: '187', label: 'Commercial' },
              { num: '146', label: 'Residential' },
              { num: '52', label: 'Retaining Walls' },
              { num: '27', label: 'Decorative' },
            ].map((item) => (
              <div key={item.label} style={{ padding: '1.5rem', border: '1px solid var(--color-border)' }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 3vw, 3rem)', color: 'var(--color-accent)', lineHeight: 1 }}>{item.num}</p>
                <p style={{ marginTop: '0.5rem', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section section--soft">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 1rem + 3vw, 3rem)' }}>
            <span className="section-eyebrow">Credentials</span>
            <h2 className="section-heading section-heading--center">Licensed. Insured. ACI Certified.</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {CERTIFICATIONS.map((c) => (
              <div key={c.label} style={{ padding: '1.5rem', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '1.125rem' }}>{c.label}</p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK CTA */}
      <section className="section section--dark">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-heading section-heading--center" style={{ fontSize: 'clamp(2rem, 1rem + 4vw, 4rem)' }}>
            Ready to Build?
          </h2>
          <p className="section-lede" style={{ marginInline: 'auto', textAlign: 'center', marginBottom: '2.5rem' }}>
            Site walks take about forty-five minutes. Written estimate within three business days. No obligation.
          </p>
          <div style={{ display: 'inline-flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="/#contact" className="btn btn--white">Schedule a Site Walk</a>
            <a href={SITE.phoneHref} className="btn btn--outline-white">Call {SITE.phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
