import{p,s as u}from"./design-site-DcKDpQyC.js";import{p as m}from"./page-layout.template-DIC0oOeC.js";import{p as h}from"./page-hero.template-B4JcTVOG.js";import{h as l,a as b}from"./html-DdHMX-R3.js";import{g as v}from"./gallery-controls.template-DNX8JJtc.js";import"./site.data-dLQwmheP.js";import"./view-helpers-BKh3ZDYZ.js";const f=e=>new Date(`${e}T12:00:00`).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),c=(e,t)=>e&&l`
    <div class="${t}">
        <img src="${e.url}" alt="" style="object-position: ${e.focalPoint??"50% 50%"};" />
    </div>`,y=e=>l`
<section class="blog-featured block-theme theme-neutral" aria-labelledby="blog-featured-title">
    <div class="blog-featured-inner">
        <h2 class="h4-style blog-featured-title" id="blog-featured-title">${e.title}</h2>
        <div class="gallery media-gallery">
            <div class="splide" data-gallery data-gallery-type="grid" data-grid-size="${Math.min(e.articles.length,4)}" aria-label="Featured articles">
                ${v()}
                <div class="splide__track">
                    <ul class="splide__list">
                        ${e.articles.map(t=>l`
                        <li class="splide__slide blog-featured-item">
                            ${c(t.image,"blog-featured-image")}
                            <div class="stack-sm">
                                ${t.pretitle&&l`<p class="blog-featured-pretitle">${t.pretitle}</p>`}
                                <h3 class="h5-style"><a href="${t.url}">${t.title}</a></h3>
                            </div>
                        </li>`)}
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>`,d=(e,t)=>l`
<div class="blog-filters">
    <div class="blog-filters-heading">
        <div class="stack-xs">
            <h2 class="h3-style">${e.filtersText.header}</h2>
            <p class="blog-filters-count">Showing: ${e.articles.length} of ${e.totalArticlesCount} results</p>
        </div>
        <button type="button" class="un-button hyperlink blog-filters-reset">${e.filtersText.resetFiltersText}</button>
    </div>
    <details class="blog-filters-group" open>
        <summary class="blog-filters-group-toggle">${e.filtersText.categoryFilterText}</summary>
        <div class="blog-filters-options">
            ${e.categoryFilterValues.map((o,s)=>l`
            <div>
                <input type="checkbox" value="${o}" id="${t}CategoryFilter_${s}" />
                <label for="${t}CategoryFilter_${s}">${o}</label>
            </div>`)}
        </div>
    </details>
    <div class="blog-filters-date">
        <label for="${t}BlogDateFilter">Filter by date</label>
        <select id="${t}BlogDateFilter">
            <option value="">${e.filtersText.dateFilterText}</option>
            ${e.publishDateFilterValues.map(o=>l`<option value="${o}">${o}</option>`)}
        </select>
    </div>
</div>`,$=e=>l`
<li class="blog-listing-item">
    <div class="blog-listing-item-grid">
        <div class="blog-listing-info">
            <div class="blog-listing-text">
                <h3 class="h4-style"><a href="${e.url}">${e.title}</a></h3>
                ${e.description&&l`<div class="rich-text">${e.description}</div>`}
            </div>
            <p class="blog-listing-meta">
                ${e.pretitle&&l`<span class="blog-listing-meta-category">${e.pretitle}</span>
                <span class="blog-listing-meta-divider" aria-hidden="true">·</span>`}
                <time datetime="${e.publishDate}">${f(e.publishDate)}</time>
            </p>
        </div>
        ${c(e.image,"blog-listing-image")}
    </div>
</li>`,F=e=>{const o=Array.from({length:e.pageCount},(s,g)=>g+1).filter(s=>s<=4||s===e.pageCount);return l`
<nav aria-label="Pagination">
    <ul class="blog-listing-pagination">
        ${e.currentPage>1&&l`
        <li class="previous"><a href="${e.pageUrl}" aria-label="Previous page" rel="prev">Previous</a></li>`}
        ${o.map((s,g)=>l`
        ${g>0&&s-o[g-1]>1&&l`<li class="break"><span aria-hidden="true">…</span></li>`}
        <li${s===e.currentPage?' class="selected"':""}>
            <a href="${e.pageUrl}" class="blog-listing-pagination-link"${b("aria-current",s===e.currentPage?"page":null)}
               aria-label="${s===e.currentPage?`Page ${s} is your current page`:`Page ${s}`}">${s}</a>
        </li>`)}
        ${e.currentPage<e.pageCount&&l`
        <li class="next"><a href="${e.pageUrl}" aria-label="Next page" rel="next">Next</a></li>`}
    </ul>
</nav>`},k=e=>l`
<div class="blog-listing">
    <div class="blog-listing-inner">
        <div class="blog-listing-grid">
            <details class="blog-filters-mobile">
                <summary class="blog-filters-toggle">${e.filtersText.header}</summary>
                <div class="blog-filters-panel">${d(e,"mobile")}</div>
            </details>
            <div class="blog-filters-desktop">${d(e,"desktop")}</div>
            <div class="blog-listing-results">
                <ul class="blog-listing-list">
                    ${e.articles.map($)}
                </ul>
                ${e.pageCount>1&&F(e)}
            </div>
        </div>
    </div>
</div>`,i=(e,t)=>({type:"image",url:u(`photos/${e}`),alt:"",focalPoint:t}),a=p(),r="family-smiles.jpg",w=[{pretitle:"Healthy habits",title:"Five ways to get kids moving every day",image:i(r),url:a,publishDate:"2026-10-14"},{pretitle:"Events",title:"Registration opens for the spring Family Fun Run",image:i(r,"30% 50%"),url:a,publishDate:"2026-10-08"},{pretitle:"Nutrition",title:"Packing a lunch kids will actually eat",image:i(r,"70% 40%"),url:a,publishDate:"2026-09-30"}],D=[{pretitle:"Healthy habits",title:"Five ways to get kids moving every day",description:"<p>Active play helps kids sleep better, focus in class and feel good. These ideas fit into busy family schedules.</p>",image:i(r),url:a,publishDate:"2026-10-14"},{pretitle:"Press release",title:"Healthy Kids announces the spring Family Fun Run",description:"<p>Races, games and healthy snacks for kids of all ages, with every registration supporting programs in local schools.</p>",image:i(r,"30% 50%"),url:a,publishDate:"2026-10-08"},{pretitle:"Nutrition",title:"Packing a lunch kids will actually eat",description:"<p>Simple, balanced lunch ideas for school days, plus tips for getting kids involved in the kitchen.</p>",image:i(r,"70% 40%"),url:a,publishDate:"2026-09-30"},{pretitle:"Schools",title:"New classroom wellness kits for the school year",description:"<p>Free lesson plans, movement breaks and mindfulness activities for teachers, ready to use from day one.</p>",image:i(r,"50% 75%"),url:a,publishDate:"2026-09-22"},{pretitle:"Well-being",title:"Building a bedtime routine that works",description:"<p>Small changes that lead to calmer evenings, easier mornings and better rest for the whole family.</p>",image:i(r,"40% 30%"),url:a,publishDate:"2026-09-10"},{pretitle:"Family stories",title:"How one school made recess the best part of the day",description:"<p>Teachers, parents and volunteers share what changed when their school joined the Active Recess program.</p>",image:i(r,"70% 50%"),url:a,publishDate:"2026-08-27"}],T={render:()=>m([h({pageTitle:"News and resources",theme:"neutral"}),y({title:"Featured",articles:w}),k({filtersText:{header:"Filters",resetFiltersText:"Reset filters",categoryFilterText:"Result type",dateFilterText:"All dates"},categoryFilterValues:["News","Press releases","Healthy habits","Family stories"],publishDateFilterValues:["October 2026","September 2026","August 2026","July 2026"],articles:D,totalArticlesCount:58,currentPage:1,pageCount:10,pageUrl:p()})].join(""))},N={title:"Pages/Blog Landing",parameters:{docs:{description:{component:"News listing: featured articles, filters and the article list. Razor: `Views/BlogLandingPage.cshtml` with the `apps/blog` React app."}}}},n={render:T.render},S=["Template"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: blogLanding.render
}`,...n.parameters?.docs?.source}}};export{n as Template,S as __namedExportsOrder,N as default};
