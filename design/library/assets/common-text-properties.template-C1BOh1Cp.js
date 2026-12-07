import{c as k,h as a,a as $}from"./html-DdHMX-R3.js";const C=(s,r={})=>{const i=!!s.pretitle,e=!!s.blockTitle,l=!!s.blockDescription,t=i||e||l,p=t||!!s.primaryCtaLink,d=!!s.primaryCtaLink&&!r.hideCta,c=r.headingLevel??"h2",h=r.preTitleCssClass??"pretitle";return p?a`
    <div class="${k("stack",r.className)}">
        ${t&&a`
        <div class="stack">
            ${(i||e)&&a`
            <div class="stack-sm">
                ${i&&a`<p class="${h}">${s.pretitle}</p>`}
                ${e&&a`<${c}${$("class",r.headingCssClass)}>${s.blockTitle}</${c}>`}
            </div>`}
            ${l&&a`
            <div class="rich-text">
                ${s.blockDescription}
            </div>`}
        </div>`}
        ${d&&a`
        <div class="flex-ctas">
            <a href="${s.primaryCtaLink.url}"${$("target",s.primaryCtaLink.target)} class="btn-primary">${s.primaryCtaLink.name}</a>
        </div>`}
    </div>`:""};export{C as c};
