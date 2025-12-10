import './globals.css'
import '../styles/themes.css'
import '../styles/color-system.css'
import { Inter } from 'next/font/google'
import AppLayout from '@/components/AppLayout'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AuraStyle - Premium Fashion',
  description: 'Discover contemporary fashion with sustainable luxury',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('aura-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var initialTheme = theme || (prefersDark ? 'dark' : 'light');
                  
                  document.documentElement.classList.add(initialTheme);
                  document.documentElement.setAttribute('data-theme', initialTheme);
                } catch (e) {
                  document.documentElement.classList.add('light');
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              })();
            `,
          }}
        />
        {/* Analytics: GA4 snippet if configured via env NEXT_PUBLIC_GA4_MEASUREMENT_ID */}
        {process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`}></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}', { send_page_view: true });
                `,
              }}
            />
          </>
        )}

        {/* PostHog snippet (if provided) */}
        {process.env.NEXT_PUBLIC_POSTHOG_API_KEY && (
          <>
            <script async src="https://unpkg.com/posthog-js@1.18.0/dist/posthog.min.js"></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  try {
                    window.posthog && window.posthog.init && window.posthog.init('${process.env.NEXT_PUBLIC_POSTHOG_API_KEY}', { api_host: 'https://app.posthog.com' });
                  } catch (e) {}
                `,
              }}
            />
          </>
        )}

        {/* Segment snippet (if provided) */}
        {process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY && (
          <>
            <script async src={`https://cdn.segment.com/analytics.js/v1/${process.env.NEXT_PUBLIC_SEGMENT_WRITE_KEY}/analytics.min.js`}></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  try { window.analytics && window.analytics.page && window.analytics.page(); } catch(e) {}
                `,
              }}
            />
          </>
        )}

        {/* GTM snippet (if provided) - dataLayer/gtm loader */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'? '&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID}');
              `,
            }}
          />
        )}
      </head>
      <body className={inter.className}>
        {/* GTM noscript fallback */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <noscript dangerouslySetInnerHTML={{ __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>` }} />
        )}
        <AppLayout>
          {children}
        </AppLayout>
      </body>
    </html>
  )
}