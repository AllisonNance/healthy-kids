import{p as a,s as n}from"./design-site-DcKDpQyC.js";import{p as h}from"./page-layout.template-DIC0oOeC.js";import{h as t}from"./html-DdHMX-R3.js";import"./site.data-dLQwmheP.js";const d=e=>new Date(`${e}T12:00:00`).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),p=e=>{const l=e.searchResults.length>0,o=e.totalResults===1?"result":"results";return t`
<section class="search-page-header block-theme theme-neutral">
    <div class="block-inner">
        <div class="search-page-header-inner">
            <h1 class="h3-style">${e.pageTitle}</h1>
            <form action="" method="get" class="search-page-form" role="search">
                <label for="searchPageQuery" class="visually-hidden">Search the site</label>
                <button type="submit" class="search-page-form-submit">
                    <svg focusable="false" aria-hidden="true" class="svg-icon-stroke"><use xlink:href="#icon-search"></use></svg>
                    <span class="visually-hidden">Search</span>
                </button>
                <input id="searchPageQuery" class="search-page-form-input" type="search" name="query" value="${e.query}" placeholder="Search" />
            </form>
            ${e.query&&t`
            <p class="search-page-count" aria-live="polite">${l?`Your search “${e.query}” gave ${e.totalResults} ${o}`:`No results found for “${e.query}”`}</p>`}
        </div>
    </div>
</section>

${l&&t`
<section class="search-page" aria-label="Search results">
    <div class="block-inner search-page-inner">
        <ul class="search-page-results">
            ${e.searchResults.map(s=>t`
            <li class="search-page-results-result">
                <div class="search-page-results-text">
                    <h2 class="h5-style"><a href="${s.url}">${s.name}</a></h2>
                    ${s.searchDescription&&t`<p class="search-page-results-description">${s.searchDescription}</p>`}
                    ${s.date&&t`
                    <p class="search-page-results-date"><time datetime="${s.date}">${d(s.date)}</time></p>`}
                </div>
                ${s.image&&t`
                <img class="search-page-results-image" src="${s.image.url}" alt=""
                     style="object-position: ${s.image.focalPoint??"50% 50%"};" />`}
            </li>`)}
        </ul>
        ${e.loadMoreUrl&&t`
        <div class="search-page-more">
            <a href="${e.loadMoreUrl}" class="btn-primary">Load more</a>
        </div>`}
    </div>
</section>`}`},r=(e,l)=>({type:"image",url:n(`photos/${e}`),alt:"",focalPoint:l}),i="family-smiles.jpg",m=[{name:"Healthy eating for kids",url:a(),searchDescription:"Easy, budget-friendly ideas for meals and snacks the whole family can enjoy.",image:r(i)},{name:"Packing a lunch kids will actually eat",url:a(),date:"2026-09-30",searchDescription:"Simple, balanced lunch ideas for school days, plus tips for getting kids involved in the kitchen.",image:r(i,"70% 40%")},{name:"Healthy school lunches",url:a(),searchDescription:"Resources for schools and cafeteria teams working to serve fresh, kid-friendly meals.",image:r(i,"50% 75%")},{name:"Recipes for kids",url:a(),searchDescription:"Kid-tested recipes with steps little helpers can do on their own.",image:r(i,"30% 40%")},{name:"Five ways to get kids moving every day",url:a(),date:"2026-10-14",searchDescription:"Active play helps kids sleep better, focus in class and feel good. These ideas fit into busy family schedules.",image:r(i,"40% 60%")},{name:"Snack ideas for after school",url:a(),date:"2026-09-10",searchDescription:"Quick, filling snacks that help kids refuel between school and evening activities.",image:r(i,"60% 30%")},{name:"Find a program",url:a(),searchDescription:"Search free Healthy Kids programs, classes and events by location, age or topic.",image:r(i,"80% 50%")},{name:"Family cooking nights",url:a(),date:"2026-08-12",searchDescription:"Hands-on cooking classes where kids and grown-ups make a healthy meal together.",image:r(i,"70% 40%")},{name:"Picky eaters: what to try next",url:a(),date:"2026-08-27",searchDescription:"Patient, low-pressure ways to help kids try new foods at their own pace.",image:r(i,"70% 50%")},{name:"Healthy eating resources for families",url:a(),searchDescription:"Guides, activity sheets and shopping lists to make healthy eating easier at home.",image:r(i,"30% 50%")}],u={render:()=>h(p({pageTitle:"Search",query:"healthy eating",totalResults:24,searchResults:m,loadMoreUrl:a()}))},v={title:"Pages/Search",parameters:{docs:{description:{component:"Site search: search field, result count and result cards. Razor: `Views/SearchPage.cshtml`."}}}},c={render:u.render},$=["Template"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: search.render
}`,...c.parameters?.docs?.source}}};export{c as Template,$ as __namedExportsOrder,v as default};
