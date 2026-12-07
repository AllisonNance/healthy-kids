const t=`/// <reference path="../entries/main">

// Design phase: \`ux\` or \`ui\`. The project's switch between the two rounds of design (docs/design-site.md § UX and UI
// phases). Change the value on the \`$design-phase\` line to \`ui\` when the UI designer starts; /design-tokens then
// brings in the client's brand.
//
// - ux: wireframe styling. Every brand color becomes the matching neutral gray and black becomes a true neutral, so
//   pages read as structure and content, not visual design. The design site and Storybook also show sample photos
//   and logos as gray placeholders (support/design-phase.ts reads this file).
// - ui: the brand from $tokens.scss, unchanged.
//
// \`!default\` lets the design site render one page in the other phase (/design/ui/<slug>/, /design/ux/<slug>/) from
// Static/design/phase-*.scss. Templates, blocks and SCSS are the same in both phases: only tokens and images change.
$design-phase: ux !default;

@if $design-phase == ux {
    $_ux-brand-to-neutral: (
        'ultra-light': $token-color-neutral-ultra-light,
        'light': $token-color-neutral-light,
        'semi-light': $token-color-neutral-semi-light,
        'medium': $token-color-neutral-semi-dark,
        'semi-dark': $token-color-neutral-dark,
        'dark': $token-color-neutral-ultra-dark,
        'ultra-dark': $token-color-neutral-ultra-dark,
    );

    $token-color-brand-ultra-light: map-get($_ux-brand-to-neutral, 'ultra-light') !global;
    $token-color-brand-light: map-get($_ux-brand-to-neutral, 'light') !global;
    $token-color-brand-semi-light: map-get($_ux-brand-to-neutral, 'semi-light') !global;
    $token-color-brand-medium: map-get($_ux-brand-to-neutral, 'medium') !global;
    $token-color-brand-semi-dark: map-get($_ux-brand-to-neutral, 'semi-dark') !global;
    $token-color-brand-dark: map-get($_ux-brand-to-neutral, 'dark') !global;
    $token-color-brand-ultra-dark: map-get($_ux-brand-to-neutral, 'ultra-dark') !global;

    // The template's black is a very dark navy; washes and shadows made from it tint gray images blue, so UX uses a
    // true neutral black at the same opacities
    $_ux-black: #111111;
    $token-color-base-black: $_ux-black !global;
    $token-color-transparent-black-4: rgba($_ux-black, 0.04) !global;
    $token-color-transparent-black-8: rgba($_ux-black, 0.08) !global;
    $token-color-transparent-black-30: rgba($_ux-black, 0.3) !global;
    $token-color-transparent-black-40: rgba($_ux-black, 0.4) !global;
    $token-color-transparent-black-50: rgba($_ux-black, 0.5) !global;
    $token-color-transparent-black-60: rgba($_ux-black, 0.6) !global;
    $token-color-transparent-black-70: rgba($_ux-black, 0.7) !global;
    $token-color-transparent-black-80: rgba($_ux-black, 0.8) !global;
    $token-color-transparent-black-90: rgba($_ux-black, 0.9) !global;

    // The swatch list (Storybook Foundations/Colors, the style guide) shows the same values
    @each $step, $value in $_ux-brand-to-neutral {
        $token-colors: map-merge($token-colors, ('brand-#{$step}': $value)) !global;
    }

    $token-colors: map-merge($token-colors, (
        'base-black': $token-color-base-black,
        'transparent-black-4': $token-color-transparent-black-4,
        'transparent-black-8': $token-color-transparent-black-8,
        'transparent-black-30': $token-color-transparent-black-30,
        'transparent-black-40': $token-color-transparent-black-40,
        'transparent-black-50': $token-color-transparent-black-50,
        'transparent-black-60': $token-color-transparent-black-60,
        'transparent-black-70': $token-color-transparent-black-70,
        'transparent-black-80': $token-color-transparent-black-80,
        'transparent-black-90': $token-color-transparent-black-90,
    )) !global;
}
`,o=/^\$design-phase:\s*ui\b/m.test(t)?"ui":"ux",r=()=>{if(typeof window>"u")return null;const a="./",n=(window.location.pathname.startsWith(a)?window.location.pathname.slice(a.length):"").split("/")[0];return n==="ui"||n==="ux"?n:null},l=r()??o,s=l==="ux",c=["photos/","people/","sponsors/"],b="wireframe/image-placeholder.svg",g=["style-guide","docs","blocks","library","internal","ui","ux"],k=a=>`./stories-assets/${s&&c.some(n=>a.startsWith(n))?b:a}`;[...Object.keys({"../pages/article/article.page.ts":0,"../pages/blog-landing/blog-landing.page.ts":0,"../pages/content-page/content-page.page.ts":0,"../pages/home/home.page.ts":0,"../pages/search/search.page.ts":0}).map(a=>a.split("/").pop().replace(".page.ts","")),...g];const i=a=>"#";export{i as p,k as s};
