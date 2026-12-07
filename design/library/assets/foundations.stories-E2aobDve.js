import{h as a}from"./html-DdHMX-R3.js";import{b as d}from"./site.data-dLQwmheP.js";import"./design-site-DcKDpQyC.js";const l=e=>{const s=new Map;for(const t of Array.from(document.styleSheets)){let o;try{o=t.cssRules}catch{continue}for(const c of Array.from(o))if(!(!(c instanceof CSSStyleRule)||c.selectorText!==":root"))for(const y of Array.from(c.style))y.startsWith(e)&&s.set(y.slice(e.length),c.style.getPropertyValue(y).trim())}return Array.from(s,([t,o])=>({name:t,value:o}))},b=e=>e.replace(/-/g," ").replace(/^\w/,s=>s.toUpperCase()),v=()=>{const e=new Map;for(const s of l("--token-color-")){const t=s.name.split("-")[0];e.set(t,[...e.get(t)??[],s])}return Array.from(e,([s,t])=>({group:s,tokens:t}))},S=(e=3)=>{const s=v();return s.length?a`
    <p>From the Figma variables, synced by <code>/design-tokens</code>. In SCSS use the named settings in
    <code>1.settings/$colors.scss</code> (or <code>$token-color-&lt;name&gt;</code>); in themed blocks use
    <code>var(--color-text)</code> and the other theme properties.</p>
    ${s.map(({group:t,tokens:o})=>a`
    <div class="stack-sm">
        <h${e} class="h5-style">${b(t)}</h${e}>
        <ul class="sg-swatches">
            ${o.map(c=>a`
            <li class="stack-xs">
                <div class="sg-swatch-chip" style="background: var(--token-color-${c.name});"></div>
                <p class="bold">${c.name}</p>
                <p class="small"><code>${c.value}</code></p>
            </li>`)}
        </ul>
    </div>`)}`:a`<p>No color tokens found. Run <code>/design-tokens</code>.</p>`},$=[...[1,2,3,4,5,6].map(e=>({label:`Heading ${e}`,className:`h${e}-style`,use:`<h${e}> or .h${e}-style`,sample:"The quick brown fox jumps over the lazy dog"})),{label:"Body large",className:"large",use:".large",sample:"Clear, well-paced copy helps people find what they need and act on it."},{label:"Body",className:"",use:"<p>",sample:"Clear, well-paced copy helps people find what they need and act on it."},{label:"Body small",className:"small",use:".small",sample:"Clear, well-paced copy helps people find what they need and act on it."},{label:"Pretitle",className:"pretitle",use:".pretitle",sample:"Pretitle"}],k=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),w=()=>a`
    <p>Measured from the rendered text at this window width (mobile sizes apply below the <code>small</code>
    breakpoint; see <code>1.settings/$typography-maps.scss</code>).</p>
    <div>
        ${$.map(e=>a`
        <div class="sg-type-row">
            <div class="stack-xs">
                <p class="bold">${e.label}</p>
                <p class="small"><code>${k(e.use)}</code></p>
                <p class="small" data-sg-type-spec></p>
            </div>
            <p class="${e.className}" data-sg-type-sample="${e.label}">${e.sample}</p>
        </div>`)}
    </div>
    <div class="stack-xs">
        <p class="bold">Rich text (<code>.rich-text</code>, CMS editor output)</p>
        <div class="rich-text">
            <p>Body copy with <a href="#">a link</a>, <strong>bold</strong> and <em>italic</em>.</p>
            <ul><li>First list item</li><li>Second list item</li></ul>
        </div>
    </div>`,x=e=>{const s=getComputedStyle(e),t=parseFloat(s.fontSize),o=parseFloat(s.lineHeight);return{family:s.fontFamily.split(",")[0].replace(/["']/g,""),size:`${t}px / ${+(t/16).toFixed(3)}rem`,weight:s.fontWeight,lineHeight:Number.isNaN(o)?s.lineHeight:`${+(o/t).toFixed(2)}`}},T=e=>Array.from(e.querySelectorAll("[data-sg-type-sample]")).map(s=>{const t=x(s),o=s.parentElement?.querySelector("[data-sg-type-spec]");return o&&(o.textContent=`${t.family} · ${t.size} · ${t.weight} · ${t.lineHeight}`),{label:s.dataset.sgTypeSample??"",...t}}),B=()=>a`
    <p>Global button classes from <code>4.global</code>; colors per state come from the button configs in
    <code>1.settings/$colors.scss</code>. Hover and focus them to see the states.</p>
    <div class="flex-ctas">
        <a href="#" class="btn-primary">Primary</a>
        <a href="#" class="btn-secondary">Secondary</a>
        <a href="#" class="btn-link">Link button</a>
    </div>
    <div class="flex-ctas">
        <button type="button" class="btn-primary" disabled>Primary disabled</button>
        <button type="button" class="btn-secondary" disabled>Secondary disabled</button>
    </div>
    <p class="small"><code>.btn-primary</code> · <code>.btn-secondary</code> · <code>.btn-link</code></p>`,f=()=>l("--sg-theme-").map(e=>e.name),C=()=>a`
    <p>Each theme is a class (<code>.theme-&lt;name&gt;</code>) from <code>1.settings/$themes.scss</code>. The page
    theme goes on <code>&lt;body&gt;</code>; a block can carry its own.</p>
    <div class="sg-panels">
        ${f().map(e=>a`
        <div class="theme-${e} sg-panel stack-sm">
            <p class="small"><code>.theme-${e}</code></p>
            <p class="h4-style">${b(e)} theme</p>
            <p>Body text with <a href="#">a link</a>.</p>
            <div class="flex-ctas">
                <a href="#" class="btn-primary">Primary</a>
                <a href="#" class="btn-secondary">Secondary</a>
            </div>
        </div>`)}
    </div>`,N=()=>{const e=l("--sg-spacing-"),s=l("--sg-radius-");return a`
    <p>Spacing settings from <code>1.settings/$constants.scss</code>. Prefer the layout classes
    (<code>stack-xs</code> … <code>stack-xl</code>, <code>grid</code>, <code>flex-ctas</code>) over new margins.</p>
    <div class="sg-table-wrap">
        <table class="sg-table">
            <thead><tr><th scope="col">SCSS</th><th scope="col">Value</th><th scope="col"><span class="visually-hidden">Sample</span></th></tr></thead>
            <tbody>
                ${e.map(t=>a`
                <tr>
                    <td><code>$${t.name}</code></td>
                    <td><code>${t.value}</code></td>
                    <td style="width: 60%;"><div class="sg-bar" style="width: ${t.value};"></div></td>
                </tr>`)}
            </tbody>
        </table>
    </div>
    <div class="flex-ctas">
        ${s.map(t=>a`
        <div class="stack-xs">
            <div class="sg-radius-sample" style="border-radius: ${t.value};"></div>
            <p class="small"><code>$${t.name}</code><br /><code>${t.value}</code></p>
        </div>`)}
    </div>`},F=()=>a`
    <p>From <code>1.settings/$breakpoints.scss</code>. Styles are desktop-first: <code>@include media(&lt;name&gt;)</code>
    applies at that width and below, <code>media-min</code> above it. Storybook's viewport toolbar uses the same widths.</p>
    <div class="sg-table-wrap">
        <table class="sg-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Width</th><th scope="col">SCSS</th></tr></thead>
            <tbody>
                ${l("--sg-breakpoint-").map(e=>a`
                <tr>
                    <td>${b(e.name)}</td>
                    <td><code>${e.value}</code></td>
                    <td><code>@include media(${e.name})</code></td>
                </tr>`)}
            </tbody>
        </table>
    </div>`,P=["dark","blue"],A=()=>a`
    <p>Saved in <code>Static/stories/public/stories-assets/brand/</code>; the header and footer use it through
    <code>siteBrand</code> in <code>layout/site.data.ts</code>.</p>
    <div class="sg-panels">
        ${["light",...f().filter(e=>e!=="light")].map(e=>{const s=P.includes(e)&&d.logoReversed?d.logoReversed:d.logo;return a`
        <div class="theme-${e} sg-panel sg-logo-panel">
            <img src="${s.url}" alt="${d.name} logo on the ${e} theme" />
        </div>`})}
    </div>`,E={title:"Foundations",parameters:{layout:"padded",docs:{description:{component:`Brand foundations. The same sections make up the design-site style guide (/design/style-guide/); see
foundations.template.ts for where each value is read from.`}}}},r=(e,s)=>a`
<div class="stack-lg">
    <h1 class="h3-style">${e}</h1>
    ${s}
</div>`,n={render:()=>r("Colors",S(2))},i={render:()=>r("Typography",w()),play:({canvasElement:e})=>{T(e)}},p={render:()=>r("Buttons",B())},m={render:()=>r("Themes",C())},g={name:"Spacing and radius",render:()=>r("Spacing and radius",N())},h={render:()=>r("Breakpoints",F())},u={render:()=>r("Logo",A())},L=["Colors","Typography","Buttons","Themes","Spacing","Breakpoints","Logo"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => page('Colors', colorsSection(2))
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => page('Typography', typographySection()),
  play: ({
    canvasElement
  }) => {
    fillTypeSpecs(canvasElement);
  }
}`,...i.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => page('Buttons', buttonsSection())
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => page('Themes', themesSection())
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Spacing and radius',
  render: () => page('Spacing and radius', spacingSection())
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => page('Breakpoints', breakpointsSection())
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => page('Logo', logoSection())
}`,...u.parameters?.docs?.source}}};export{h as Breakpoints,p as Buttons,n as Colors,u as Logo,g as Spacing,m as Themes,i as Typography,L as __namedExportsOrder,E as default};
