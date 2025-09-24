// src/components/analytics/MetaPixel.tsx
"use client";

import { useEffect, Suspense } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import * as pixel from '@/lib/pixel';

const MetaPixel = () => {
  const pathname = usePathname();

  useEffect(() => {
    // تتبع مشاهدة الصفحة عند كل تغيير في المسار
    pixel.pageview();
  }, [pathname]);

  return (
    <>
      <Script
        id="fb-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixel.FB_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />
    </>
  );
};

// مكون وسيط للتعامل مع Suspense
const PixelSuspenseWrapper = () => {
    const pathname = usePathname();
    if (!pixel.FB_PIXEL_ID) {
        return null;
    }
    // Suspense ضروري لأن usePathname قد يتطلب ذلك في بعض الحالات
    return <Suspense fallback={null}><MetaPixel /></Suspense>;
}

export default PixelSuspenseWrapper;