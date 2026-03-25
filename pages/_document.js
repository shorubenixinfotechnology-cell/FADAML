import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Disable Next.js dev tools */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                // Disable Next.js dev tools
                window.__NEXT_DEVTOOLS_DISABLED__ = true;
                
                // Remove any existing dev tools iframe
                const removeDevTools = () => {
                  const devTools = document.getElementById('__next-dev-tools');
                  if (devTools) {
                    devTools.remove();
                  }
                };
                
                // Run on initial load
                removeDevTools();
                
                // Also run after a short delay to catch any dynamically added elements
                setTimeout(removeDevTools, 1000);
                
                // Listen for any new elements added to the DOM
                const observer = new MutationObserver((mutations) => {
                  mutations.forEach((mutation) => {
                    if (mutation.addedNodes.length) {
                      removeDevTools();
                    }
                  });
                });
                
                observer.observe(document.body, {
                  childList: true,
                  subtree: true
                });
              }
            `,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
