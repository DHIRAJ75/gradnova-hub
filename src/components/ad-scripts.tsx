'use client';

import { useEffect } from 'react';

export function AdScripts() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const script1 = document.createElement('script');
    script1.dataset.zone = '10683246';
    script1.src = 'https://nap5k.com/tag.min.js';
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.dataset.zone = '10683261';
    script2.src = 'https://gizokraijaw.net/vignette.min.js';
    document.body.appendChild(script2);

    const script3 = document.createElement('script');
    script3.src = 'https://pl28845209.effectivegatecpm.com/f0/8e/07/f08e072e10f1eec2c836e008f495b067.js';
    document.body.appendChild(script3);

    return () => {
      if (script1.parentNode) script1.parentNode.removeChild(script1);
      if (script2.parentNode) script2.parentNode.removeChild(script2);
      if (script3.parentNode) script3.parentNode.removeChild(script3);
    };
  }, []);

  return null;
}
