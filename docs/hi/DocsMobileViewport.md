# Product Mobile Viewport Check

Ye check `/`, `/doc`, `/readme`, `/studio`, `/examples/`, aur `/examples/react-basic/` ke small-screen product experience ko protect karta hai.

## Kya Verify Hota Hai

- product, docs, Studio, examples, aur React routes Vite ke through browser-loadable HTML return karein
- homepage navigation gayab hone ke bajay visible aur swipe-safe rahe
- docs aur readme layouts `760px` ke neeche one column ho jayein
- sticky sidebars mobile par normal document flow me aa jayein
- search input overflow ke bina shrink ho sake
- code blocks page todne ke bajay horizontal scroll use karein
- live example panels topic content ke neeche stack hon
- React canvas narrow container me logical aspect ratio preserve kare
- Studio app panels one column me stack hon, primary actions scroll-safe rahen, aur artboard viewport ke andar rahe

## Run

```bash
npm run test:browser:mobile
```

`test:browser:mobile-docs` compatibility alias ke roop me available hai. Check local Vite server start karta hai, protected routes ko HTTP se open karta hai, aur phone-width product CSS contracts audit karta hai.

## Manual Browser Check

DevTools device mode me `390px` width par open karo aur check karo:

- sidebar content ke upar aaye aur readable rahe
- search input aur button width me fit hon
- long code blocks horizontally scroll hon
- next/previous buttons clean stack hon
- live control panels content ke sath overlap na karein
- homepage ke Docs aur Examples links reachable rahen
- React Canvas aur WebGL modes same aspect ratio rakhein
- Studio grid stack ho aur panels scrollable rahein
