import{s as c,p as r}from"./design-site-DcKDpQyC.js";import{p as n}from"./page-layout.template-DIC0oOeC.js";import{h as a,a as p}from"./html-DdHMX-R3.js";import{c as m}from"./content-area-placeholder.template-CqnBN854.js";const v=e=>{if(e.source==="native")return a`
    <div class="video-full-bleed" data-header-video-wrapper data-video-type="native" aria-hidden="true">
        <div class="video-full-bleed-container video-native">
            <figure class="media-video video-native">
                <video aria-label="hit space to toggle play/pause" aria-describedby="videosummary-${e.title}" muted loop data-header-video>
                    <source data-src="${e.videoId}" type="video/mp4">
                </video>
            </figure>
        </div>
        <div class="video-full-bleed-overlay" data-header-video-overlay><!-- intentionally empty overlay click to play/pause --></div>
    </div>`;const t=e.source==="youtube"?`https://www.youtube.com/embed/${e.videoId}?autoplay=1&controls=0&rel=0&modestbranding=1&loop=1&fs=0&iv_load_policy=3&autohide=0&enablejsapi=1&widgetid=1&mute=1&showinfo=0`:`https://player.vimeo.com/video/${e.videoId}?autoplay=1&loop=1&muted=1&background=1`;return a`
    <div class="video-full-bleed" data-header-video-wrapper data-video-type="${e.source}" aria-hidden="true">
        <div class="video-full-bleed-container video-iframe">
            <iframe data-header-video="${e.source}" id="${e.videoId}" width="640" height="360" data-src="${t}" frameborder="0" allow="autoplay; fullscreen" title="${e.title}"></iframe>
        </div>
        <div class="video-full-bleed-overlay" data-header-video-overlay><!-- intentionally empty overlay click to play/pause --></div>
    </div>`},d=(e,t,i,o=!1)=>a`
        <button class="btn btn-icon-round${o?" hide":""}" data-header-video-${e}>
            <svg focusable="false" role="presentation" aria-hidden="true" class="svg-icon video-controls-btn">
                <use xlink:href="#icon-${t}"></use>
            </svg>
            <span class="visually-hidden">${i}</span>
        </button>`,u=()=>a`
    <div class="video-full-bleed-controls">
        ${d("unmute","unmute","Unmute")}
        ${d("mute","mute","Mute",!0)}
        ${d("pause","pause","Pause")}
        ${d("play","play","Play",!0)}
    </div>`,s=(e,t)=>e?.url&&e?.name?a`<a href="${e.url}"${p("target",e.target)} class="${t}">${e.name}</a>`:"",h=e=>{const t=e.media?.type==="image",i=e.media?.type==="video"?e.media:null,o=!!i,l=!!(e.primaryCtabutton||e.secondaryCtabutton);return a`
<section class="page-header page-header-home">
    <div class="page-header-home-wrapper"${o?" data-header-video-container":""}>

        <div class="page-header-home-content">
            <div class="page-header-home-content-container">
                <div class="page-header-home-card stack-md">
                    <div class="stack-sm">
                        ${e.pretitle&&a`<p class="pretitle">${e.pretitle}</p>`}
                        <h1 class="page-header-home-title">${e.pageTitle}</h1>
                    </div>
                    ${!!e.pageDescription&&a`<div class="rich-text">${e.pageDescription}</div>`}
                    ${l&&a`
                    <div class="flex-ctas">
                        ${s(e.primaryCtabutton,"btn-primary btn-arrow")}
                        ${s(e.secondaryCtabutton,"btn-secondary btn-arrow")}
                    </div>`}
                </div>
                ${o&&u()}
            </div>
        </div>

        <div class="page-header-media-container">
            ${t&&e.media?.type==="image"&&a`
            <div class="page-header-image">
                <img src="${e.media.url}" alt="${e.media.alt}"
                     style="object-position: ${e.media.focalPoint??"50% 50%"};" fetchpriority="high" />
            </div>`}
            ${i?.fallbackImage&&a`
            <div class="header-video-image-container full-bleed-image" data-header-video-image aria-hidden="true">
                <img src="${i.fallbackImage.url}" alt="${i.fallbackImage.alt}"
                     style="object-position: ${i.fallbackImage.focalPoint??"50% 50%"};" fetchpriority="high" />
            </div>`}
            ${i&&v(i)}
            <div class="full-bleed-overlay"></div>
        </div>

    </div>
</section>`},g={type:"image",url:c("photos/family-smiles.jpg"),alt:"Two young children laughing together.",focalPoint:"50% 40%"},y={pretitle:"Healthy Kids",pageTitle:"Helping every kid grow up healthy",pageDescription:"<p>We work with families, schools and healthcare partners so kids can eat well, stay active and feel their best, at home, in class and in their community.</p>",primaryCtabutton:{url:r(),name:"Find a program"},secondaryCtabutton:{url:r(),name:"Ways to give"},media:g},k={render:()=>n([h(y),m()].join(""))};export{y as a,g as b,k as c,h};
