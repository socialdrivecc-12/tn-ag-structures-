import { Helmet } from '@dr.pogodin/react-helmet';
import { Phone, MapPin } from 'lucide-react';
import { contact } from 'virtual:content';

export default function ContactPage() {
  const siteUrl = 'https://tnagstructures.com';

  return (
    <>
      <Helmet>
        <title>Contact Us — Tennessee AG Structures | 931-277-6349</title>
        <meta
          name="description"
          content="Get in touch with Tennessee AG Structures. Call 931-277-6349 or email us for a free, no-pressure estimate on barns, commercial buildings, and residential garages across the Upper Cumberland." />
        
        <link rel="canonical" href={`${siteUrl}/contact`} />
        <meta property="og:title" content="Contact Tennessee AG Structures" />
        <meta property="og:description" content="Call or email us for a free estimate. Serving Middle and Eastern Tennessee from Cookeville, TN." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/contact`} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section
          className="pt-32 pb-16 text-center"
          style={{ background: 'hsl(var(--charcoal))' }}>
          
          <div className="max-w-3xl mx-auto px-6">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: 'hsl(var(--primary))' }}>
              
              {contact.serviceArea}
            </p>
            <h1
              className="text-5xl md:text-7xl font-bold text-white leading-none mb-5"
              style={{ fontFamily: 'var(--font-heading)' }}>
              
              {contact.heroHeadline}
            </h1>
            <p className="text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: 'hsl(var(--white) / 0.65)' }}>
              {contact.heroSub}
            </p>
          </div>
        </section>

        {/* ── ORANGE BAR ── */}
        <div style={{ background: 'hsl(var(--primary))' }}>
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-2 text-center">
            <p
              className="text-xl md:text-2xl text-white"
              style={{ fontFamily: 'var(--font-heading)' }}>Call us directly —


            </p>
            <a
              href="tel:9312776349"
              className="text-xl md:text-2xl font-bold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}>
              
              {contact.phone}
            </a>
          </div>
        </div>

        {/* ── CONTACT INFO ── */}
        <section className="py-xxl" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-3xl mx-auto px-6">
            <div className="mb-12">
              <h2
                className="text-3xl md:text-5xl font-bold mb-4 leading-tight"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                
                We're Easy to Reach
              </h2>
              <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                Give us a call or send an email. We'll get back to you within one business day with a free, no-pressure estimate.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {/* Phone */}
              <a
                href="tel:9312776349"
                className="flex items-start gap-5 p-6 rounded-xl border group transition-colors hover:border-primary"
                style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'hsl(var(--primary) / 0.12)' }}>
                  
                  <Phone className="w-5 h-5" style={{ color: 'hsl(var(--primary))' }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(var(--muted-foreground))' }}>Phone</div>
                  <div
                    className="text-xl font-bold group-hover:underline"
                    style={{ color: 'hsl(var(--foreground))' }}>
                    
                    {contact.phone}
                  </div>
                  <div className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    Best way to reach us — we pick up
                  </div>
                </div>
              </a>

              {/* Location */}
              <div
                className="flex items-start gap-5 p-6 rounded-xl border"
                style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'hsl(var(--primary) / 0.12)' }}>
                  
                  <MapPin className="w-5 h-5" style={{ color: 'hsl(var(--primary))' }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'hsl(var(--muted-foreground))' }}>address</div>
                  <div className="text-xl font-bold" style={{ color: 'hsl(var(--foreground))' }}>
                    {contact.address}
                  </div>
                  <div className="text-sm mt-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {contact.serviceArea}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>);

}