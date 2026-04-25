import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* ===========================
            EDIT DI SINI — Meta tags & SEO
            =========================== */}
        <meta charSet="UTF-8" />
        <meta name="description" content="HaloSiber — Security Researcher & Junior Cyber Security Engineer" />
        <meta name="keywords" content="security researcher, cyber security, python, network security" />
        <meta name="theme-color" content="#000000" />

        {/* Open Graph */}
        <meta property="og:title" content="HaloSiber" />
        <meta property="og:description" content="Security Researcher · Junior Cyber Security Engineer" />
        <meta property="og:type" content="website" />

        {/* Pixel fonts from Google */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />

        {/* Favicon - simple pixel */}
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22><rect width=%2216%22 height=%2216%22 fill=%22%23000%22/><rect x=%224%22 y=%224%22 width=%228%22 height=%228%22 fill=%22%2300FFFF%22/><rect x=%226%22 y=%226%22 width=%224%22 height=%224%22 fill=%22%23000%22/></svg>" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
