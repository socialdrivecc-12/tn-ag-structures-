import { Helmet } from '@dr.pogodin/react-helmet';
import { Phone } from 'lucide-react';
import { gallery } from 'virtual:content';

export default function GalleryPage() {
  return (
    <>
      <Helmet>
        <title>Project Gallery — Tennessee AG Structures</title>
        <meta
          name="description"
          content="Browse completed barns, commercial buildings, and residential structures built by Tennessee AG Structures across the Upper Cumberland region." />
        
        <link rel="canonical" href="https://tennesseeagstructures.com/gallery" />
        <meta property="og:title" content="Project Gallery — Tennessee AG Structures" />
        <meta property="og:description" content="See our completed pole barns, commercial buildings, and residential garages built across the Upper Cumberland." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tennesseeagstructures.com/gallery" />
      </Helmet>

      <main>
        {/* Hero */}
        <section
          className="pt-28 pb-14"
          style={{ background: 'hsl(var(--charcoal))' }}>
          
          <div className="max-w-6xl mx-auto px-6">
            <p
              className="text-sm font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'hsl(var(--primary))' }}>
              
              Portfolio
            </p>
            <h1
              className="text-5xl md:text-7xl mb-4"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--background))' }}>
              
              {gallery.heroHeadline}
            </h1>
            <p
              className="text-base md:text-lg max-w-2xl"
              style={{ color: 'hsl(var(--muted-foreground))' }}>
              
              {gallery.heroSub}
            </p>
          </div>
        </section>

        {/* Photo grid */}
        <section className="py-16" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gallery.photos.map((photo) =>
              <div
                key={photo.id}
                className="overflow-hidden rounded-xl aspect-[4/3]"
                style={{ background: 'hsl(var(--muted))' }}>
                
                  <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={600} />
                
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center" style={{ background: 'hsl(var(--charcoal))' }}>
          <div className="max-w-2xl mx-auto px-6">
            <h2
              className="text-4xl md:text-5xl mb-4"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--background))' }}>
              
              {gallery.ctaHeadline}
            </h2>
            <p className="text-lg mb-8" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {gallery.ctaSub}
            </p>
            <a
              href="tel:9312776349"
              className="inline-flex items-center gap-2 py-4 px-10 rounded-lg font-bold text-base uppercase tracking-wider transition-opacity hover:opacity-90 mb-5"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
              
              <Phone className="w-4 h-4" />
              <span>{gallery.ctaButton}</span>
            </a>
            <div className="flex items-center justify-center gap-2 mt-2">
              
              
              





              
            </div>
          </div>
        </section>
      </main>
    </>);

}