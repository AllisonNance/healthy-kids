import{h as s,a as r}from"./html-DdHMX-R3.js";import{s as h,a as g}from"./site.data-dLQwmheP.js";const u=(a,i)=>s`
        <svg focusable="false" role="presentation" class="${i}">
            <use xlink:href="#${a}"></use>
        </svg>`,c=(a,i="")=>a&&a.name?s`<a href="${a.url}"${r("target",a.target)}${r("class",i)}>${a.name}</a>`:"",f=a=>a.utilityLinks?.filter(i=>!i.buttonStyle)??[],p=a=>a.utilityLinks?.filter(i=>i.buttonStyle)??[],v=a=>{const i=f(a);return i.length?s`
    <nav aria-label="Utility Navigation" class="utility">
        <ul class="utility-list">
            ${i.map(e=>s`
            <li class="utility-list-item">
                <a href="${e.link.url}"${r("target",e.link.target)} class="utility-list-link">
                    ${e.iconUrl&&s`<span class="utility-list-icon utility-list-icon-svg" style="mask-image: url('${e.iconUrl}');" role="presentation" aria-hidden="true"></span>`}
                    <span class="utility-list-link-text">${e.link.name}</span>
                </a>
            </li>`)}
        </ul>
    </nav>`:""},k=a=>!a.searchLink?.url||!a.searchLink?.name?"":s`
                        <button class="un-button nav-search-btn nav-menu-search-btn" type="button" aria-controls="navSearch" aria-expanded="false" data-search-trigger>
                            <svg class="svg-icon-stroke nav-menu-trigger-icon nav-menu-trigger-search" focusable="false" aria-hidden="true">
                                <use xlink:href="#icon-search"></use>
                            </svg>
                            <svg focusable="false" role="presentation" class="svg-icon nav-menu-trigger-x nav-menu-trigger-icon">
                                <use xlink:href="#icon-close"></use>
                            </svg>
                            <span class="visually-hidden">${a.searchLink.name}</span>
                        </button>`,d=(a,i)=>{const e=p(a);return e.length?s`
                    <ul class="${i}">
                        ${e.map(l=>s`
                        <li><a href="${l.link.url}"${r("target",l.link.target)} class="btn-${l.buttonStyle}">${l.link.name}</a></li>`)}
                    </ul>`:""},m=(a,i=!1)=>{const e=i?"navItemMobile_":"navItem_";return a.map((l,o)=>{const $=!!l.primaryUrlContent?.length;return l.primaryLabel?s`
        <li data-nav-sub>
            ${l.directLink&&s`<a href="${l.directLink.url}"${r("target",l.directLink.target)} class="btn-primary"> ${l.directLink.name} </a>`}
            ${$&&s`
            <button class="nav-main-button" data-nav-desktop aria-controls="${e}${o}" aria-expanded="false" data-nav-button>${l.primaryLabel}</button>
            <button class="nav-main-button-mobile" data-nav-mobile aria-controls="${e}${o}" aria-expanded="false" data-nav-button>${l.primaryLabel}</button>
            <div class="nav-main-panel" inert id="${e}${o}">
                <div class="nav-main-panel-inner">
                    <h2 class="h5-style nav-main-panel-heading">
                        ${l.primaryLabel}
                    </h2>
                    <ul class="nav-main-sub ${l.primaryUrlContent.length>4?"nav-main-sub-5":""}">
                        ${l.primaryUrlContent.map(n=>s`
                        <li>
                            ${n.columnLink?.url&&n.columnLink?.name&&s`
                            <h3 class="h6-style nav-main-deep-heading">
                                ${c(n.columnLink)}
                            </h3>`}
                            ${!!n.linkList?.length&&s`
                            <ul class="nav-main-deep">
                                ${n.linkList.filter(t=>t.url&&t.name).map(t=>s`
                                <li>
                                    ${c(t,"nav-main-sub-link")}
                                </li>`)}
                            </ul>`}
                        </li>`)}
                    </ul>
                </div>
            </div>`}
        </li>`:""}).join("")},y=a=>s`
<header role="banner" class="mheader" id="navContainer">
    <div class="mheader-theme">
        ${v(a)&&s`
        <div class="mheader-utility">
            <div class="mheader-utility-inner">
                ${v(a)}
            </div>
        </div>`}
        <div class="mheader-inner">
            <nav class="nav-container" data-nav>
                <div class="nav-inner">
                    <a href="${a.homeUrl??"/"}" class="nav-main-logo">
                        ${a.headerLogo&&s`<img alt="${a.headerLogo.alt||"Home"}" src="${a.headerLogo.url}" />`}
                    </a>
                    <div class="nav">
                        ${a.navigationItems&&s`
                        <nav aria-label="Main" class="nav-main nav-main-links" data-nav-desktop>
                            <ul class="nav-main-list">
                                ${m(a.navigationItems)}
                            </ul>
                        </nav>`}
                        ${k(a)}
                        ${d(a,"nav-ctas")}
                        <div class="nav-main-mobilectas" data-nav-mobile>
                            <button type="button" class="un-button nav-menu-trigger" aria-controls="nav-mobile-menu" aria-expanded="false" data-nav-trigger>
                                ${u("icon-menu","nav-menu-trigger-icon nav-menu-trigger-open")}
                                ${u("icon-close","nav-menu-trigger-icon nav-menu-trigger-close")}
                                <span>${a.menuButtonText||"Menu"}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="nav-mobile-container" id="nav-mobile-menu" data-nav-mobile>
                    ${a.navigationItems&&s`
                    <ul class="nav-main-list nav-mobile">
                        ${m(a.navigationItems,!0)}
                    </ul>`}
                    ${d(a,"nav-mobile-ctas")}
                </div>
            </nav>
        </div>
    </div>

    <form method="GET" action="${a.searchLink?.url??"/search"}" id="navSearch" class="nav-menu-search" aria-hidden="true">
        <input id="query" class="nav-menu-search-input" type="search" name="query" placeholder="Search" />
        <label for="query" class="visually-hidden">Search Foundation</label>
        <button id="searchBtn" type="submit" class="btn-primary">Search</button>
    </form>
</header>`,b=(a,i)=>s`<a href="${a.url}"${r("target",a.target)} class="${i}">${a.name}</a>`,L=a=>s`
    <div class="footer-subscribe">
        <div class="footer-subscribe-inner">
            <div class="footer-subscribe-text">
                <h2 class="footer-subscribe-title">${a.title}</h2>
                ${a.text&&s`<p>${a.text}</p>`}
            </div>
            <form method="POST" action="${a.actionUrl}" class="footer-subscribe-form">
                <label for="footerSubscribeEmail" class="visually-hidden">${a.fieldLabel}</label>
                <input id="footerSubscribeEmail" class="footer-subscribe-input" type="email" name="email" autocomplete="email" placeholder="${a.fieldLabel}" required />
                <button type="submit" class="btn-secondary">${a.buttonText}</button>
            </form>
        </div>
    </div>`,x=a=>s`
<footer class="footer" role="contentinfo">
    ${a.subscribe&&L(a.subscribe)}
    <div class="block-inner footer-inner">
        <div class="footer-top">
            ${a.footerLogo&&s`
            <div class="footer-primary-logo">
                <a href="${a.homeUrl??"/"}">
                    <img alt="${a.footerLogo.alt||"Home"}" src="${a.footerLogo.url}" />
                </a>
            </div>`}
            ${!!a.socialLinks?.length&&s`
            <ul class="footer-social">
                ${a.socialLinks.map(i=>s`
                <li>
                    <a href="${i.link.url}"${r("target",i.link.target)} class="footer-social-link">
                        ${i.iconUrl&&s`<img src="${i.iconUrl}" alt="" />`}
                        <span class="visually-hidden">${i.link.name}</span>
                    </a>
                </li>`)}
            </ul>`}
        </div>
        ${!!a.columns?.length&&s`
        <nav aria-label="Footer" class="footer-nav">
            <ul class="footer-columns">
                ${a.columns.map(i=>s`
                <li class="footer-column">
                    ${i.columnLink?.url&&i.columnLink?.name&&s`
                    <h2 class="footer-column-heading">${b(i.columnLink,"footer-column-heading-link")}</h2>`}
                    ${!!i.linkList?.length&&s`
                    <ul class="footer-column-links">
                        ${i.linkList.filter(e=>e.url&&e.name).map(e=>s`
                        <li>${b(e,"footer-column-link")}</li>`)}
                    </ul>`}
                </li>`)}
            </ul>
        </nav>`}
        ${(a.footerLinks?.length||a.copyrightInfo)&&s`
        <div class="footer-primary">
            ${!!a.footerLinks?.length&&s`
            <ul class="footer-primary-links">
                ${a.footerLinks.map(i=>s`
                <li>
                    <a href="${i.url}">${i.name}</a>
                </li>`)}
            </ul>`}
            ${a.copyrightInfo&&s`
            <div class="footer-copyright">
                ${a.copyrightInfo}
            </div>`}
        </div>`}
    </div>
</footer>`,S=(a=[])=>a.length?s`
    <nav aria-label="Breadcrumb" class="breadcrumbs">
        <div class="block-inner">
            <ol class="breadcrumbs-list">
                ${a.map(i=>s`
                <li class="breadcrumbs-item">
                    ${i.isCurrentPage?s`<span class="breadcrumbs-current" aria-current="page">${i.name}</span>`:s`<a class="breadcrumbs-link" href="${i.url}">${i.name}</a>`}
                </li>`)}
            </ol>
        </div>
    </nav>`:"",C=(a,i={})=>s`
${y(i.header??h)}
<main id="mainContent">
    ${S(i.breadcrumbs)}
    ${a}
</main>
${x(i.footer??g)}`;export{S as b,x as f,y as h,C as p};
