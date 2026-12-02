import { Helmet } from '@dr.pogodin/react-helmet';
import { about } from 'virtual:content';
import { Phone, MapPin } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us — Tennessee AG Structures | Cookeville, TN</title>
        <meta
          name="description"
          content="Tennessee AG Structures is a Cookeville-based pole barn builder serving the Upper Cumberland. Local crew, honest quotes, TAEP-approved builds. 931-277-6349." />
        
        <link rel="canonical" href="https://tennesseeagstructures.com/about" />
        <meta property="og:title" content="About Us — Tennessee AG Structures" />
        <meta property="og:description" content="Local pole barn builders based in Cookeville, TN. Serving 12 counties across the Upper Cumberland with honest pricing and TAEP-approved builds." />
        <meta property="og:type" content="website" />
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section className="relative min-h-[420px] flex items-end overflow-hidden pt-28">
          <img
            src="/airo-assets/images/pages/about/hero"
            alt="Tennessee farmland landscape"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
            fetchPriority="high" />
          
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, hsl(var(--overlay-dark-top) / 0.3) 0%, hsl(var(--overlay-dark-bottom) / 0.78) 100%)' }} />
          
          <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 w-full">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'hsl(var(--primary))' }}>
              
              About Us
            </p>
            <h1
              className="text-5xl md:text-7xl mb-4 leading-none"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--white))' }}>
              
              {about.heroHeadline}
            </h1>
            <p className="text-lg max-w-2xl" style={{ color: 'hsl(var(--white) / 0.85)' }}>
              {about.heroSub}
            </p>
          </div>
        </section>

        {/* ── STATS BAR ── */}
        <div style={{ background: 'hsl(var(--primary))' }}>
          <div className="max-w-6xl mx-auto px-6 py-6 text-center">
            <p
              className="text-2xl md:text-3xl tracking-wide"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary-foreground))' }}>
              
              Proudly Serving Middle and Eastern Tennessee
            </p>
          </div>
        </div>

        {/* ── OUR STORY ── */}
        <section className="py-20" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <div>
                <p
                  className="text-sm font-semibold uppercase tracking-widest mb-2"
                  style={{ color: 'hsl(var(--primary))' }}>
                  
                  Who We Are
                </p>
                <h2
                  className="text-4xl md:text-5xl mb-8"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  
                  {about.storyHeadline}
                </h2>
                {about.storyBody.map((para) =>
                <p key={para.id} className="text-base leading-relaxed mb-5" style={{ color: 'hsl(var(--foreground))' }}>
                    {para.text}
                  </p>
                )}
                <a
                  href="tel:9312776349"
                  className="inline-flex items-center gap-2 mt-2 py-3 px-7 rounded-lg font-bold text-sm uppercase tracking-wider transition-opacity hover:opacity-90"
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                  
                  <Phone className="w-4 h-4" />
                  <span>Call Now — 931-277-6349</span>
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden h-56 col-span-2">
                  <img
                    src="/airo-assets/images/pages/about/team-build"
                    alt="Tennessee AG Structures crew building a pole barn"
                    className="w-full h-full object-cover"
                    loading="lazy" />
                  
                </div>
                <div className="rounded-xl overflow-hidden h-44">
                  <img
                    src="/airo-assets/images/pages/about/cookeville"
                    alt="Cookeville Tennessee community"
                    className="w-full h-full object-cover"
                    loading="lazy" />
                  
                </div>
                <div className="rounded-xl overflow-hidden h-44">
                  <img
                    src="/airo-assets/images/pages/about/values"
                    alt="Local business handshake"
                    className="w-full h-full object-cover"
                    loading="lazy" />
                  
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── THE TENNESSEE AG DIFFERENCE ── */}
        <section className="py-20" style={{ background: 'hsl(var(--charcoal))' }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-2"
                style={{ color: 'hsl(var(--primary))' }}>
                
                Why Choose Us
              </p>
              <h2
                className="text-4xl md:text-5xl mb-3"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--background))' }}>
                
                {about.valuesHeadline}
              </h2>
              <p className="text-base max-w-xl mx-auto" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {about.valuesSub}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {about.values.map((val) =>
              <div
                key={val.id}
                className="rounded-xl p-7 border"
                style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {val.desc}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── SERVICE AREA ── */}
        <section className="py-20" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl">
              <p
                className="text-sm font-semibold uppercase tracking-widest mb-2"
                style={{ color: 'hsl(var(--primary))' }}>
                
                Where We Build
              </p>
              <h2
                className="text-4xl md:text-5xl mb-4"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                
                {about.serviceAreaHeadline}
              </h2>
              <p className="text-base mb-8 leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                {about.serviceAreaSub}
              </p>
              <div className="flex items-start gap-3 mb-6">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                <div>
                  <div className="font-bold text-sm mb-0.5">Address</div>
                  <div className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>Crossville, TN — Cumberland County</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" style={{ color: 'hsl(var(--primary))' }} />
                <a
                  href={`tel:${about.phone}`}
                  className="font-bold text-base"
                  style={{ color: 'hsl(var(--primary))' }}>
                  
                  {about.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 text-center" style={{ background: 'hsl(var(--charcoal))' }}>
          <div className="max-w-2xl mx-auto px-6">
            <h2
              className="text-4xl md:text-5xl mb-4"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--background))' }}>
              
              {about.ctaHeadline}
            </h2>
            <p className="text-lg mb-8" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {about.ctaSub}
            </p>
            <a
              href="tel:9312776349"
              className="inline-flex items-center gap-2 py-4 px-10 rounded-lg font-bold text-base uppercase tracking-wider transition-opacity hover:opacity-90 mb-5"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
              
              <Phone className="w-4 h-4" />
              <span>{about.ctaButton}</span>
            </a>
            <div className="flex items-center justify-center gap-2 mt-2">
              
              

              
            </div>
          </div>
        </section>
      </main>
    </>);

}