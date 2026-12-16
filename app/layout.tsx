import "./globals.css";
const title =
    "Leonardo Gabriel | Desenvolvedor Full Stack, APIs e Inteligência Artificial",
  description =
    "Desenvolvedor Full Stack em Jaciara, MT. Projetos com React, Node.js, APIs REST, inteligência artificial, automação e integrações empresariais com ERP Sankhya.",
  images = ["https://leogabriel.shop/og.png"];
export const metadata = {
  title,
  description,
  alternates: { canonical: "https://leogabriel.shop/" },
  openGraph: {
    title,
    description,
    images,
    url: "https://leogabriel.shop/",
    type: "website",
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title, description, images },
  icons: { icon: "/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Leonardo Gabriel",
              jobTitle: "Desenvolvedor Full Stack",
              url: "https://leogabriel.shop/",
              image: "https://leogabriel.shop/leonardo.webp",
              sameAs: [
                "https://github.com/leo9694",
                "https://www.linkedin.com/in/leonardo-gabriel-42a861210/",
              ],
              knowsAbout: [
                "React",
                "Node.js",
                "APIs REST",
                "Inteligência artificial",
                "Integração de sistemas",
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
