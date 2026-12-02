import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Star, Phone, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { home } from 'virtual:content';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
};

const categoryImages = [
'/airo-assets/images/pages/home/cat-horse-barn',
'/airo-assets/images/pages/home/cat-equipment',
'/airo-assets/images/pages/home/cat-residential',
'/airo-assets/images/pages/pricing/ag-hero'];


export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const siteUrl = 'https://tnagstructures.com';

  return (
    <>
      <Helmet>
        <title>Tennessee AG Structures — Barns &amp; Agricultural Buildings in Cookeville, TN</title>
        <meta
          name="description"
          content="Tennessee AG Structures builds custom barns, horse barns, hay storage, and equipment buildings for rural landowners in Cookeville and the Upper Cumberland." />
        
        <link rel="canonical" href={siteUrl} />
        <meta property="og:title" content="Tennessee AG Structures — Barns Built for Tennessee Land" />
        <meta property="og:description" content="Custom barns and agricultural structures in Cookeville, TN. Serving the Upper Cumberland for over 10 years." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <main>
        {/* ── HERO ── */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          <img
            src="/airo-assets/images/pages/home/hero"
            alt="Large barn on a Tennessee farm"
            className="absolute inset-0 w-full h-full object-cover"
            fetchPriority="high"
            loading="eager"
            width={1920}
            height={1080} />
          
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to bottom, hsl(var(--overlay-hero) / 0.72) 0%, hsl(var(--overlay-hero) / 0.55) 60%, hsl(var(--overlay-hero) / 0.75) 100%)`
            }} />
          

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white pt-32">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' as const }}
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: 'hsl(var(--primary))' }}>
              
              {home.hero.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: 'easeOut' as const }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}>
              
              {home.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46, ease: 'easeOut' as const }}
              className="text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
              
              {home.hero.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.58, ease: 'easeOut' as const }}
              className="flex flex-col sm:flex-row gap-4 justify-center">
              
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded transition-all duration-200 hover:brightness-110 active:scale-95"
                style={{ background: 'hsl(var(--primary))', color: "#ffffff" }}>
                
                {home.hero.ctaPrimary}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded border border-white/30 hover:bg-white/10 transition-all duration-200">
                
                {home.hero.ctaSecondary}
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ── BUILDING CATEGORIES ── */}
        <section className="py-xxl" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="text-center mb-14">
              
              <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-6xl font-bold leading-tight"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                
                Find the Building That Best Suits You
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-4 text-base max-w-xl mx-auto" style={{ color: 'hsl(var(--muted-foreground))' }}>
                From horse barns to equipment storage — we build structures that work as hard as you do.
              </motion.p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {home.categories.map((cat, i) =>
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: 'easeOut' as const }}>
                
                  <Link
                  to={cat.link as string}
                  className="group block rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300"
                  style={{ background: 'hsl(var(--card))' }}>
                  
                    <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                      <img
                      src={categoryImages[i]}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      width={500}
                      height={375} />
                    
                    </div>
                    <div className="p-5">
                      <h3
                      className="text-2xl font-bold mb-2"
                      style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      
                        {cat.title}
                      </h3>
                      <p className="text-sm leading-relaxed mb-4" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        {cat.description}
                      </p>
                      <span
                      className="inline-flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: 'hsl(var(--primary))' }}>
                      
                        Learn More <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* ── THE DIFFERENCE ── */}
        <section className="py-xxl" style={{ background: 'hsl(var(--charcoal))' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, ease: 'easeOut' as const }}>
                
                <p
                  className="text-xs font-semibold tracking-widest uppercase mb-4"
                  style={{ color: 'hsl(var(--primary))' }}>
                  
                  {home.difference.label}
                </p>
                <h2
                  className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6"
                  style={{ fontFamily: 'var(--font-heading)' }}>
                  
                  {home.difference.heading}
                </h2>
                <p className="text-base text-white/60 leading-relaxed max-w-md">
                  {home.difference.subheading}
                </p>
                <div className="mt-10">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white rounded border border-white/20 hover:bg-white/10 transition-all duration-200">
                    
                    About Our Company <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="flex flex-col gap-8">
                
                {home.difference.points.map((pt, i) =>
                <motion.div key={pt.id} variants={fadeUp} className="flex gap-5">
                    <div
                    className="w-8 h-8 rounded flex items-center justify-center shrink-0 mt-0.5 text-white font-bold text-sm"
                    style={{ background: 'hsl(var(--primary))' }}>
                    
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{pt.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{pt.body}</p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CTA BAR ── */}
        <section style={{ background: 'hsl(var(--primary))' }}>
          <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <p
              className="text-3xl md:text-4xl text-white"
              style={{ fontFamily: 'var(--font-heading)' }}>
              
              Call Today for Your Free Quote
            </p>
            <a
              href="tel:9312776349"
              className="text-3xl md:text-4xl font-bold text-white underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}>
              
              931-277-6349
            </a>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section className="py-xxl" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: 'easeOut' as const }}
              className="text-center mb-12">
              
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-3"
                style={{ color: 'hsl(var(--primary))' }}>
                
                What Our Customers Say
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                
                Learn Why People Continue to Trust Us
              </h2>
            </motion.div>

            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' as const }}
              className="rounded-xl p-8 md:p-12 mb-8 text-center"
              style={{ background: 'hsl(var(--background))' }}>
              
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: home.testimonials[activeTestimonial].rating }).map((_, i) =>
                <Star key={i} className="w-5 h-5 fill-current" style={{ color: 'hsl(var(--primary))' }} />
                )}
              </div>
              <blockquote
                className="text-xl md:text-2xl font-medium leading-snug mb-6"
                style={{ color: 'hsl(var(--foreground))' }}>
                
                <span>"{home.testimonials[activeTestimonial].quote}"</span>
              </blockquote>
              <footer className="text-sm font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>
                <span>{home.testimonials[activeTestimonial].author}</span>
                <span className="mx-2">·</span>
                <span>{home.testimonials[activeTestimonial].location}</span>
              </footer>
            </motion.div>

            <div className="flex justify-center gap-3">
              {home.testimonials.map((_, i) =>
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                aria-label={`View testimonial ${i + 1}`}
                className="w-2.5 h-2.5 rounded-full transition-all duration-200"
                style={{
                  background: i === activeTestimonial ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                  transform: i === activeTestimonial ? 'scale(1.3)' : 'scale(1)'
                }} />

              )}
            </div>
          </div>
        </section>

        {/* ── CTA BAND ── */}
        <section className="relative overflow-hidden py-xxxl">
          <img
            src="/airo-assets/images/pages/home/cta-background"
            alt="Tennessee farmland at golden hour"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={1600}
            height={700} />
          
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(to right, hsl(var(--overlay-cta) / 0.92) 0%, hsl(var(--overlay-cta) / 0.65) 55%, hsl(var(--overlay-cta) / 0.3) 100%)`
            }} />
          

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <div className="max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, ease: 'easeOut' as const }}
                className="text-5xl md:text-7xl font-bold text-white leading-tight mb-5"
                style={{ fontFamily: 'var(--font-heading)' }}>
                
                {home.cta.heading}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' as const }}
                className="text-base text-white/70 mb-10 leading-relaxed">
                
                {home.cta.subheading}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' as const }}
                className="flex flex-col sm:flex-row gap-4">
                
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded transition-all duration-200 hover:brightness-110 active:scale-95"
                  style={{ background: 'hsl(var(--primary))' }}>
                  
                  {home.cta.button}
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href={`tel:${home.cta.phone.replace(/\D/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white rounded border border-white/25 hover:bg-white/10 transition-all duration-200">
                  
                  <Phone className="w-4 h-4" />
                  <span>{home.cta.phone}</span>
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>);

}