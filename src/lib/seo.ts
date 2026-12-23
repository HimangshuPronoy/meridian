export const SITE_ORIGIN = 'https://meridiancoveragegroup.netlify.app';
const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.jpg`;

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function getSeoMetaForPath(rawPath: string, hash: string): RouteSeoMeta {
  const path = rawPath.replace(/\/+$/, '') || '/';

  if (hash === '#/privacy' || path === '/privacy') {
    return {
      title: 'Privacy Policy | Meridian Coverage Group',
      description:
        'Learn how Meridian Coverage Group LLC collects, uses, protects, and respects your personal and SMS consent information.',
      canonicalPath: '/privacy',
    };
  }

  if (hash === '#/terms' || path === '/terms' || path === '/disclosures') {
    return {
      title: 'Terms of Service & Disclosures | Meridian Coverage Group',
      description:
        'Terms of service, licensing disclosures (FL License #L139720), and SMS program details for Meridian Coverage Group LLC.',
      canonicalPath: '/terms',
    };
  }

  if (path === '/health') {
    return {
      title: 'Health Insurance Quotes | Meridian Coverage Group',
      description:
        'Compare ACA Marketplace and private health insurance plans with a licensed Meridian Coverage Group representative by text or call.',
      canonicalPath: '/health',
    };
  }

  if (path === '/private-health') {
    return {
      title: 'Private Health Insurance Options | Meridian Coverage Group',
      description:
        'Explore off-exchange private health coverage alternatives side by side with ACA Marketplace options.',
      canonicalPath: '/private-health',
    };
  }

  if (path === '/life') {
    return {
      title: 'Life Insurance Quotes | Meridian Coverage Group',
      description:
        'Explore term life, whole life, and final-expense options tailored to your household with a licensed representative.',
      canonicalPath: '/life',
    };
  }

  if (path === '/dental-vision') {
    return {
      title: 'Dental & Vision Insurance | Meridian Coverage Group',
      description:
        'Add preventive dental care, exams, glasses, and contact lens benefits for your household in under a minute.',
      canonicalPath: '/dental-vision',
    };
  }

  if (path === '/quote' || path === '/quotes' || path === '/get-quotes') {
    return {
      title: 'Free Insurance Quote Check | Meridian Coverage Group',
      description:
        'Request health insurance, life, dental, and vision options in 60 seconds. Guided by licensed representatives — call (773) 647-6575.',
      canonicalPath: '/quote',
      robots: path === '/quote' ? 'index, follow' : 'noindex, follow',
    };
  }

  return {
    title: 'Meridian Coverage Group — Health Insurance, Life, Dental & Vision',
    description:
      'Compare ACA Marketplace and private health insurance, life, dental, and vision options with licensed Meridian Coverage Group representatives. Call (773) 647-6575.',
    canonicalPath: '/',
  };
}

export function applyRouteSeo(rawPath: string, hash: string) {
  const meta = getSeoMetaForPath(rawPath, hash);
  const canonicalUrl = `${SITE_ORIGIN}${meta.canonicalPath}`;

  document.title = meta.title;
  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[name="robots"]', 'name', 'robots', meta.robots ?? 'index, follow');
  setCanonical(canonicalUrl);

  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[property="og:image"]', 'property', 'og:image', OG_IMAGE_URL);

  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', OG_IMAGE_URL);
}
