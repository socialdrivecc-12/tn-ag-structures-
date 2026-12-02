import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "description": z.string(),
        "link": z.string()
      })),
      "difference": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "points": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "body": z.string()
        }))
      }),
      "testimonials": z.array(z.object({
        "id": z.string(),
        "quote": z.string(),
        "author": z.string(),
        "location": z.string(),
        "rating": z.number()
      })),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "pricing": z.object({
        "label": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "packages": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "size": z.string(),
          "price": z.string(),
          "description": z.string(),
          "features": z.array(z.string())
        })),
        "cta": z.string(),
        "note": z.string()
      }),
      "cta": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string(),
        "button": z.string(),
        "phone": z.string(),
        "phoneLabel": z.string()
      })
    }),
    pricing: z.object({
      "phone": z.string(),
      "tabs": z.array(z.string()),
      "commonSizesNote": z.string(),
      "heroImages": z.object({
        "agricultural": z.string(),
        "commercial": z.string(),
        "residential": z.string(),
        "taep": z.string()
      }),
      "agricultural": z.object({
        "heroHeadline": z.string(),
        "heroSub": z.string(),
        "buildings": z.array(z.object({
          "id": z.string(),
          "size": z.string(),
          "sqft": z.string(),
          "price": z.string(),
          "tag": z.string(),
          "image": z.string(),
          "description": z.string(),
          "features": z.array(z.string())
        })),
        "customHeadline": z.string(),
        "customSub": z.string(),
        "customOptions": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "desc": z.string()
        }))
      }),
      "commercial": z.object({
        "heroHeadline": z.string(),
        "heroSub": z.string(),
        "buildings": z.array(z.object({
          "id": z.string(),
          "size": z.string(),
          "sqft": z.string(),
          "price": z.string(),
          "tag": z.string(),
          "image": z.string(),
          "description": z.string(),
          "features": z.array(z.string())
        })),
        "customHeadline": z.string(),
        "customSub": z.string(),
        "customOptions": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "desc": z.string()
        }))
      }),
      "residential": z.object({
        "heroHeadline": z.string(),
        "heroSub": z.string(),
        "buildings": z.array(z.object({
          "id": z.string(),
          "size": z.string(),
          "sqft": z.string(),
          "price": z.string(),
          "tag": z.string(),
          "image": z.string(),
          "description": z.string(),
          "features": z.array(z.string())
        })),
        "customHeadline": z.string(),
        "customSub": z.string(),
        "customOptions": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "desc": z.string()
        }))
      }),
      "taep": z.object({
        "heroHeadline": z.string(),
        "heroSub": z.string(),
        "whatIsHeadline": z.string(),
        "whatIsBody": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        })),
        "howWeHelpHeadline": z.string(),
        "howWeHelpItems": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "desc": z.string()
        })),
        "ctaNote": z.string(),
        "ctaButton": z.string()
      }),
      "ctaHeadline": z.string(),
      "ctaSub": z.string(),
      "ctaButton": z.string(),
      "ctaPhoneLabel": z.string()
    }),
    about: z.object({
      "heroHeadline": z.string(),
      "heroSub": z.string(),
      "storyHeadline": z.string(),
      "storyBody": z.array(z.object({
        "id": z.string(),
        "text": z.string()
      })),
      "valuesHeadline": z.string(),
      "valuesSub": z.string(),
      "values": z.array(z.object({
        "id": z.string(),
        "num": z.string(),
        "title": z.string(),
        "desc": z.string()
      })),
      "serviceAreaHeadline": z.string(),
      "serviceAreaSub": z.string(),
      "counties": z.array(z.object({
        "id": z.string(),
        "name": z.string()
      })),
      "ctaHeadline": z.string(),
      "ctaSub": z.string(),
      "ctaButton": z.string(),
      "phone": z.string()
    }),
    gallery: z.object({
      "heroHeadline": z.string(),
      "heroSub": z.string(),
      "ctaHeadline": z.string(),
      "ctaSub": z.string(),
      "ctaButton": z.string(),
      "phone": z.string(),
      "photos": z.array(z.object({
        "id": z.string(),
        "src": z.string(),
        "alt": z.string()
      }))
    }),
    contact: z.object({
      "heroHeadline": z.string(),
      "heroSub": z.string(),
      "phone": z.string(),
      "email": z.string(),
      "address": z.string(),
      "serviceArea": z.string(),
      "formHeadline": z.string(),
      "formSub": z.string(),
      "successHeadline": z.string(),
      "successBody": z.string(),
      "buildingTypes": z.array(z.string()),
      "howDidYouHear": z.array(z.string())
    })
  }
};
export type Schemas = typeof schemas;