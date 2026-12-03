# Make "Try it here" work

Do step 1 first, because you need your portfolio's web address.

## 1. Publish the portfolio
Upload index.html to your portfolio repository and deploy it on Vercel. Copy the address, for example https://your-portfolio.vercel.app

## 2. Blog Award (required)
Give your coding tool EmbedBridge.tsx and this message. Replace PORTFOLIO_URL with your address, with no slash at the end.

> 1. Add the attached file as src/components/EmbedBridge.tsx.
> 2. In src/app/layout.tsx, import { Suspense } from "react" and EmbedBridge from "@/components/EmbedBridge". Inside <body>, just before <OfflineBanner />, add <Suspense fallback={null}><EmbedBridge /></Suspense>.
> 3. In next.config.ts, replace the header { key: "X-Frame-Options", value: "DENY" } with { key: "Content-Security-Policy", value: "frame-ancestors 'self' PORTFOLIO_URL" }. Change nothing else.
> 4. Run the build and tell me the result.

Line 3 lets only your portfolio load Blog Award inside a page. This was a client project, so tell the client about the change.

## 3. UNDERATED (needed for checkout to open on the real site)
Give your coding tool EmbedBridge.tsx and this message:

> Add the attached file as components/EmbedBridge.tsx. In app/layout.tsx, import it from "@/components/EmbedBridge" and add <EmbedBridge /> just inside <body>. Run the build and tell me the result.

## 4. Test on your phone and laptop
- Blog Award: Try it here, then Menu or Start voting. Register and log in should open the real site in a new tab.
- UNDERATED: Try it here, pick a product, add it to the cart, then checkout. Checkout should open the real site.
- Expect the cart to be empty in the new tab: browsers usually keep a site’s cart inside a preview separate from its normal visit. The preview is for showing the work; real buyers should use "Open real site" from the start.
