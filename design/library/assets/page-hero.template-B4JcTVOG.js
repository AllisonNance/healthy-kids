import{c as m,h as e,a as p}from"./html-DdHMX-R3.js";import{b as h,c,g as o}from"./view-helpers-BKh3ZDYZ.js";const d=(a,i)=>a?.url&&a?.name?e`<a href="${a.url}"${p("target",a.target)} class="${i}">${a.name}</a>`:"",b=a=>{const i=a.media?a.media.type==="image"?a.media:a.media.fallbackImage:null,t=!!a.pretitle,r=!!a.pageTitle,l=!!a.pageDescription,g=!!(a.primaryCtaLink||a.secondaryCtaLink),s=!!i;return!r&&!l&&!s?"":e`
    <div class="${m("block page-header-hero",h(a.theme))}">
        <div class="block-inner">
            <div class="${m("page-header-hero-grid",s&&"has-image",s?c(a.imageAlignment):o(a.textAlignment))}">
                <div class="page-header-hero-content stack-md">
                    ${(t||r)&&e`
                    <div class="stack-sm">
                        ${t&&e`<p class="pretitle">${a.pretitle}</p>`}
                        ${r&&e`<h1>${a.pageTitle}</h1>`}
                    </div>`}
                    ${l&&e`<div class="rich-text">${a.pageDescription}</div>`}
                    ${g&&e`
                    <div class="flex-ctas">
                        ${d(a.primaryCtaLink,"btn-primary btn-arrow")}
                        ${d(a.secondaryCtaLink,"btn-secondary btn-arrow")}
                    </div>`}
                </div>
                ${s&&e`
                <div class="page-header-hero-media">
                    <img src="${i.url}"
                         alt="${i.alt}"
                         style="object-position: ${i.focalPoint??"50% 50%"};"
                         fetchpriority="high" />
                </div>`}
            </div>
        </div>
    </div>`};export{b as p};
