import type { Metadata, Viewport } from "next";
import { inter, jetbrainsMono, fraunces } from "@/lib/fonts";
import { AccentProvider } from "@/components/AccentProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Nav } from "@/components/Nav";
import { CONTACT_EMAIL, GITHUB_HREF, LINKEDIN_HREF, SITE_URL } from "@/lib/site";
import "./globals.css";

const OG_IMAGE = `${SITE_URL}/assets/images/site-preview.png`;
const OG_IMAGE_ALT = "Hero section for Naveen Lakkaram's personal site";
const SHORT_DESCRIPTION =
  "Software Engineer. 5+ years building backend APIs, microservices, and cloud infrastructure on AWS and Azure. MS Computer Science, University of Central Missouri.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Naveen Lakkaram - Software Engineer",
  description:
    "Naveen Kumar Lakkaram - Software Engineer. Backend APIs, microservices, and cloud infrastructure automation on AWS and Azure.",
  keywords: [
    "Naveen Lakkaram",
    "Naveen Kumar Lakkaram",
    "software engineer",
    "backend developer",
    "full stack developer",
    "Spring Boot",
    "Java",
    "AWS",
    "Azure",
    "Kubernetes",
    "microservices",
    "computer science",
    "devops",
  ],
  applicationName: "Naveen Lakkaram",
  authors: [{ name: "Naveen Kumar Lakkaram", url: SITE_URL }],
  creator: "Naveen Kumar Lakkaram",
  publisher: "Naveen Kumar Lakkaram",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "profile",
    siteName: "Naveen Lakkaram",
    locale: "en_US",
    url: SITE_URL,
    title: "Naveen Lakkaram - Software Engineer",
    description: SHORT_DESCRIPTION,
    firstName: "Naveen",
    lastName: "Lakkaram",
    images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naveen Lakkaram - Software Engineer",
    description: SHORT_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: OG_IMAGE_ALT }],
  },
  appleWebApp: {
    capable: true,
    title: "Naveen Lakkaram",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#EEEEEF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

// schema.org graph for search/social crawlers.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Naveen Kumar Lakkaram",
      givenName: "Naveen",
      familyName: "Lakkaram",
      url: `${SITE_URL}/`,
      email: `mailto:${CONTACT_EMAIL}`,
      jobTitle: "Software Engineer",
      description:
        "Software Engineer with 5+ years building backend APIs, microservices, and cloud infrastructure automation on AWS and Azure.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "St. Louis",
        addressRegion: "MO",
        addressCountry: "US",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Central Missouri",
        url: "https://www.ucmo.edu/",
      },
      worksFor: {
        "@type": "Organization",
        name: "CloudSky Software",
      },
      knowsAbout: [
        "Software Engineering",
        "Backend Development",
        "Spring Boot",
        "Microservices",
        "Cloud Infrastructure",
        "AWS",
        "Azure",
        "Kubernetes",
        "DevOps",
        "CI/CD",
      ],
      sameAs: [LINKEDIN_HREF, GITHUB_HREF],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Naveen Lakkaram",
      description:
        "Personal site of Naveen Kumar Lakkaram - Software Engineer specializing in backend APIs, microservices, and cloud infrastructure.",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
      author: { "@id": `${SITE_URL}/#person` },
      copyrightHolder: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: "Naveen Lakkaram - Software Engineer",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#person` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

// root layout wires global fonts, smooth scrolling, nav, and temporary mobile fallback.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{
              var A=[{n:'azure',b:'#0B6BFF',w:'#3D8CFF',s:'#BFDBFF'},{n:'ignite',b:'#FF5A00',w:'#FF7A2E',s:'#FFD3B0'},{n:'charge',b:'#E31C79',w:'#F2478F',s:'#FBC7DE'},{n:'volt',b:'#7C3AED',w:'#9863F5',s:'#DDD0FB'},{n:'sprout',b:'#3F9E1F',w:'#5CC22F',s:'#C9EDB5'},{n:'forge',b:'#D69200',w:'#F0AC1B',s:'#F7DE9B'},{n:'deep',b:'#0E8A82',w:'#17ADA2',s:'#A6E8E1'}];
              var i=Math.floor(Math.random()*A.length);var a=A[i];window.__bootAccentIndex=i;
              var r=document.documentElement;
              r.style.setProperty('--color-accent',a.b);r.style.setProperty('--color-accent-warm',a.w);r.style.setProperty('--color-accent-soft',a.s);r.setAttribute('data-accent',a.n);
              var h=location.hash;var L={about:'about',experience:'experience',projects:'projects',contact:'contact',hero:'naveen',main:'naveen'};var label='naveen';
              if(h&&h!=='#'){var key=h.slice(1).toLowerCase();label=L[key]||h.slice(1);window.__bootHash=h;history.replaceState(null,'',location.pathname+location.search);}
              var st=document.createElement('style');
              st.textContent='@keyframes rp-dot{0%,70%,100%{opacity:0.25}35%{opacity:1}}';
              document.head.appendChild(st);
              var d=document.createElement('div');d.id='__boot-curtain';
              d.style.cssText='position:fixed;inset:0;background:'+a.b+';z-index:250;transform:translate3d(0,0,0);transition:transform 620ms cubic-bezier(0.83,0,0.17,1);will-change:transform;display:flex;align-items:center;justify-content:center;overflow:hidden';
              var s=document.createElement('div');
              s.style.cssText="font-family:var(--font-display),'Times New Roman',serif;font-style:italic;font-weight:400;font-size:clamp(3.5rem,12vw,10rem);line-height:1;letter-spacing:-0.02em;color:#fff;font-variation-settings:'opsz' 144,'SOFT' 80,'WONK' 1;opacity:0;transition:opacity 360ms ease 80ms;white-space:nowrap";
              var w=document.createElement('span');w.textContent=label;s.appendChild(w);
              var mkdot=function(delay){var dt=document.createElement('span');dt.textContent='.';dt.style.cssText='opacity:0.25;animation:rp-dot 1.3s ease-in-out '+delay+' infinite';return dt;};
              s.appendChild(mkdot('0s'));s.appendChild(mkdot('0.18s'));s.appendChild(mkdot('0.36s'));
              d.appendChild(s);
              (document.body||document.documentElement).appendChild(d);
              requestAnimationFrame(function(){s.style.opacity='1';});
            }catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="grain" suppressHydrationWarning>
        <AccentProvider>
          <SmoothScrollProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-[var(--color-text)] focus:px-3 focus:py-2 focus:text-[var(--color-bg)]"
            >
              skip to content
            </a>
            <Nav />
            {children}
          </SmoothScrollProvider>
        </AccentProvider>
      </body>
    </html>
  );
}
