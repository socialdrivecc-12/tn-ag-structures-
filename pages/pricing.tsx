import { useState, useEffect } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Link, useSearchParams } from 'react-router';
import { pricing } from 'virtual:content';
import { Phone, CheckCircle2, ChevronRight, Ruler, DollarSign, BadgeCheck, HardHat, Landmark } from 'lucide-react';

type TabType = 'Agricultural' | 'Residential' | 'TAEP';

const taepIcons = [BadgeCheck, HardHat, Landmark];

function getHeroSrc(tab: TabType): string {
  if (tab === 'Agricultural') return pricing.heroImages.agricultural;
  if (tab === 'Residential') return pricing.heroImages.residential;
  return pricing.heroImages.taep;
}

function getHeroAlt(tab: TabType): string {
  if (tab === 'Agricultural') return 'Agricultural pole barn';
  if (tab === 'Residential') return 'Residential garage and workshop';
  return 'TAEP agricultural pole barn';
}

function getTabData(tab: TabType) {
  if (tab === 'Agricultural') return pricing.agricultural;
  return pricing.residential;
}

export default function PricingPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') as TabType ?? 'Agricultural';
  const validTabs: TabType[] = ['Agricultural', 'Residential', 'TAEP'];
  const [activeTab, setActiveTab] = useState<TabType>(
    validTabs.includes(initialTab) ? initialTab : 'Agricultural'
  );

  // Sync tab if query param changes (e.g. back/forward navigation)
  useEffect(() => {
    const tab = searchParams.get('tab') as TabType;
    if (tab && validTabs.includes(tab)) setActiveTab(tab);
  }, [searchParams]);

  const isTaep = activeTab === 'TAEP';
  const tabData = getTabData(activeTab);

  return (
    <>
      <Helmet>
        <title>Pricing & Packages — Tennessee AG Structures</title>
        <meta
          name="description"
          content="Agricultural, commercial, and residential pole barn pricing from Tennessee AG Structures. Common sizes from 24x24 to 50x80. Free estimates — 931-277-6349." />
        
        <link rel="canonical" href="https://tennesseeagstructures.com/pricing" />
        <meta property="og:title" content="Pricing & Packages — Tennessee AG Structures" />
        <meta property="og:description" content="Honest, upfront pricing on ag, commercial, and residential pole barns in the Upper Cumberland. TAEP-approved builds. Free estimates." />
        <meta property="og:type" content="website" />
      </Helmet>

      <main>
        {/* ── HERO with tab switcher ── */}
        <section className="relative pt-28 min-h-[340px] flex flex-col justify-end overflow-hidden">
          <img
            src={getHeroSrc(activeTab)}
            alt={getHeroAlt(activeTab)}
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high" />
          
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, hsl(var(--overlay-dark-top) / 0.45) 0%, hsl(var(--overlay-dark-bottom) / 0.72) 100%)' }} />
          
          <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-0 w-full">
            <div className="flex flex-wrap gap-2 mb-0">
              {pricing.tabs.map((tab) =>
              <button
                key={tab}
                onClick={() => setActiveTab(tab as TabType)}
                className="px-5 py-2.5 text-sm font-bold uppercase tracking-widest rounded-t-lg transition-all duration-200"
                style={{
                  background: activeTab === tab ? 'hsl(var(--primary))' : 'hsl(var(--white) / 0.15)',
                  color: activeTab === tab ? 'hsl(var(--primary-foreground))' : 'hsl(var(--white) / 0.85)',
                  borderBottom: activeTab === tab ? '3px solid hsl(var(--primary))' : '3px solid transparent'
                }}>
                
                  {tab}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Tab header bar ── */}
        <div style={{ background: 'hsl(var(--charcoal))' }}>
          <div className="max-w-6xl mx-auto px-6 py-10">
            <h1
              className="text-4xl md:text-5xl mb-3"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--background))' }}>
              
              {isTaep ? pricing.taep.heroHeadline : tabData.heroHeadline}
            </h1>
            <p className="text-base max-w-2xl" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {isTaep ? pricing.taep.heroSub : tabData.heroSub}
            </p>
          </div>
        </div>

        {/* ── TAEP TAB CONTENT ── */}
        {isTaep &&
        <>
            <section className="py-16" style={{ background: 'hsl(var(--background))' }}>
              <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--primary))' }}>
                      State Cost-Share Program
                    </p>
                    <h2 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      {pricing.taep.whatIsHeadline}
                    </h2>
                    {pricing.taep.whatIsBody.map((para) =>
                  <p key={para.id} className="text-base leading-relaxed mb-4" style={{ color: 'hsl(var(--foreground))' }}>
                        {para.text}
                      </p>
                  )}
                  </div>
                  <div className="rounded-xl p-8 border" style={{ background: 'hsl(var(--charcoal))', borderColor: 'hsl(var(--border))' }}>
                    <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'hsl(var(--primary))' }}>
                      Quick Facts
                    </p>
                    <ul className="space-y-4">
                      {[
                    'Administered by the Tennessee Department of Agriculture',
                    'Cost-share reimbursement after project completion & inspection',
                    'Covers hay storage, livestock shelters, and equipment buildings',
                    'Rates and caps vary by practice type and county',
                    'Must be pre-approved before construction begins'].
                    map((fact, i) =>
                    <li key={i} className="flex items-start gap-3 text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'hsl(var(--primary))' }} />
                          <span>{fact}</span>
                        </li>
                    )}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16" style={{ background: 'hsl(var(--muted))' }}>
              <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pricing.taep.howWeHelpItems.map((item, i) => {
                  const Icon = taepIcons[i % taepIcons.length];
                  return (
                    <div key={item.id} className="rounded-xl p-6 border flex flex-col" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ background: 'hsl(var(--primary))' }}>
                          <Icon className="w-5 h-5" style={{ color: 'hsl(var(--primary-foreground))' }} />
                        </div>
                        <span className="font-bold text-sm mb-2">{item.label}</span>
                        <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.desc}</p>
                      </div>);

                })}
                </div>
              </div>
            </section>

            <section className="py-16" style={{ background: 'hsl(var(--background))' }}>
              <div className="max-w-3xl mx-auto px-6 text-center">
                <div className="rounded-xl p-6 mb-10 border text-left" style={{ background: 'hsl(var(--muted))', borderColor: 'hsl(var(--border))' }}>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    <strong style={{ color: 'hsl(var(--foreground))' }}>Important: </strong>
                    {pricing.taep.ctaNote}
                  </p>
                </div>
                <Link
                to="/contact"
                className="inline-flex items-center gap-2 py-4 px-10 rounded-lg font-bold text-base uppercase tracking-wider transition-opacity hover:opacity-90 mb-4"
                style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                
                  <span>{pricing.taep.ctaButton}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Phone className="w-4 h-4" style={{ color: 'hsl(var(--primary))' }} />
                  <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>Or call us at</span>
                  <a href={`tel:${pricing.phone}`} className="text-sm font-bold" style={{ color: 'hsl(var(--primary))' }}>
                    {pricing.phone}
                  </a>
                </div>
              </div>
            </section>
          </>
        }

        {/* ── AG / BARNDOMINIUM / COMMERCIAL / RESIDENTIAL TAB CONTENT ── */}
        {!isTaep &&
        <>
            {/* Common sizes note */}
            <div style={{ background: 'hsl(var(--primary))' }}>
              <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-3">
                <Ruler className="w-4 h-4 shrink-0" style={{ color: 'hsl(var(--primary-foreground))' }} />
                <p className="text-sm font-medium" style={{ color: 'hsl(var(--primary-foreground))' }}>
                  {pricing.commonSizesNote}
                </p>
              </div>
            </div>

            {/* Building cards */}
            <section className="py-16" style={{ background: 'hsl(var(--background))' }}>
              <div className="max-w-6xl mx-auto px-6">

                {/* Residential — single "Call for Pricing" box */}
                {activeTab === 'Residential' ?
              <div className="flex justify-center">
                    <div
                  className="rounded-xl border w-full max-w-xl text-center p-12 flex flex-col items-center gap-6"
                  style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                  
                      <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: 'hsl(var(--primary))' }}>
                    
                        <Phone className="w-7 h-7" style={{ color: 'hsl(var(--primary-foreground))' }} />
                      </div>
                      <div>
                        <h2
                      className="text-4xl md:text-5xl mb-3"
                      style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      
                          Call for Pricing &amp; Quotes
                        </h2>
                        <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          Residential garages and workshops are priced based on size, site conditions, and your chosen options. Reach out for a free, no-pressure estimate tailored to your property.
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                        <a
                      href={`tel:${pricing.phone}`}
                      className="flex items-center justify-center gap-2 py-3 px-8 rounded-lg font-bold text-sm uppercase tracking-wider transition-opacity hover:opacity-90"
                      style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                      
                          <Phone className="w-4 h-4" />
                          <span>{pricing.phone}</span>
                        </a>
                        <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 py-3 px-8 rounded-lg font-bold text-sm uppercase tracking-wider transition-opacity hover:opacity-90"
                      style={{ background: 'hsl(var(--charcoal))', color: 'hsl(var(--background))' }}>
                      
                          <span>Call Now for Free Quote</span>
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div> : (

              /* Agricultural & Commercial — standard three cards */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tabData.buildings.map((building) =>
                <div
                  key={building.id}
                  className="rounded-xl overflow-hidden border flex flex-col"
                  style={{
                    borderColor: building.tag === 'Most Popular' ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                    background: 'hsl(var(--card))'
                  }}>
                  
                        <div className="p-6 flex flex-col flex-1">
                          <div className="mb-4">
                            <span
                        className="inline-block px-3 py-1 rounded text-xs font-bold uppercase tracking-wider"
                        style={{
                          background: building.tag === 'Most Popular' ? 'hsl(var(--primary))' : 'hsl(var(--charcoal))',
                          color: 'hsl(var(--background))'
                        }}>
                        
                              {building.tag}
                            </span>
                          </div>
                          <div className="flex items-end justify-between mb-1">
                            <span className="text-4xl font-black" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                              {building.size}
                            </span>
                            <span className="text-sm font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
                              {building.sqft}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-4">
                            <DollarSign className="w-4 h-4" style={{ color: 'hsl(var(--primary))' }} />
                            <span className="text-2xl font-bold" style={{ color: 'hsl(var(--primary))' }}>
                              {building.price}
                            </span>
                            <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>starting</span>
                          </div>
                          <ul className="space-y-2 mb-6 flex-1">
                            {building.features.map((feat, fi) =>
                      <li key={fi} className="flex items-center gap-2 text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                                <span>{feat}</span>
                              </li>
                      )}
                          </ul>
                          <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 py-3 px-5 rounded-lg font-bold text-sm uppercase tracking-wider transition-opacity hover:opacity-90"
                      style={{
                        background: building.tag === 'Most Popular' ? 'hsl(var(--primary))' : 'hsl(var(--charcoal))',
                        color: 'hsl(var(--background))'
                      }}>
                      
                            <span>Get a Quote</span>
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                )}
                  </div>)
              }
              </div>
            </section>

            {/* Custom Options */}
            <section className="py-20" style={{ background: 'hsl(var(--muted))' }}>
              <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: 'hsl(var(--primary))' }}>
                      Custom Options
                    </p>
                    <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      {tabData.customHeadline}
                    </h2>
                    <p className="text-base mb-8" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {tabData.customSub}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {tabData.customOptions.map((opt) =>
                    <div key={opt.id} className="rounded-lg p-4 border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                            <span className="font-bold text-sm">{opt.label}</span>
                          </div>
                          <p className="text-xs pl-6" style={{ color: 'hsl(var(--muted-foreground))' }}>{opt.desc}</p>
                        </div>
                    )}
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <img
                    src="/airo-assets/images/pages/pricing/custom-options"
                    alt="Custom barn build options"
                    className="w-full h-80 object-cover"
                    loading="lazy" />
                  
                  </div>
                </div>
              </div>
            </section>

            {/* TAEP callout banner (not shown on TAEP or Residential tabs) */}
            {activeTab !== 'Residential' &&
          <div style={{ background: 'hsl(var(--charcoal))' }}>
                <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <BadgeCheck className="w-6 h-6 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                    <p className="text-sm font-medium" style={{ color: 'hsl(var(--background))' }}><strong>TAEP Builds</strong> — We build to Tennessee Agricultural Enhancement Program specs. 

                </p>
                  </div>
                  <button
                onClick={() => setActiveTab('TAEP')}
                className="shrink-0 px-5 py-2 rounded-lg text-sm font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                
                    Learn About TAEP
                  </button>
                </div>
              </div>
          }
          </>
        }

        {/* ── CTA ── */}
        <section className="py-20 text-center" style={{ background: 'hsl(var(--charcoal))' }}>
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--background))' }}>
              {pricing.ctaHeadline}
            </h2>
            <p className="text-lg mb-8" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {pricing.ctaSub}
            </p>
            <Link
              to="/contact"
              className="inline-block py-4 px-10 rounded-lg font-bold text-base uppercase tracking-wider transition-opacity hover:opacity-90 mb-5"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
              
              {pricing.ctaButton}
            </Link>
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" style={{ color: 'hsl(var(--primary))' }} />
              <span className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{pricing.ctaPhoneLabel}</span>
              <a href={`tel:${pricing.phone}`} className="text-sm font-bold" style={{ color: 'hsl(var(--primary))' }}>
                {pricing.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>);

}