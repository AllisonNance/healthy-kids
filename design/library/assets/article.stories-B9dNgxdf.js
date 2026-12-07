import{s as l,p as s}from"./design-site-DcKDpQyC.js";import{p as o}from"./page-layout.template-DIC0oOeC.js";import{c as d,h as a,a as c}from"./html-DdHMX-R3.js";import{b as n}from"./view-helpers-BKh3ZDYZ.js";import{w as m}from"./wysiwyg.template-d3xkPNSf.js";import{c as h}from"./cta-block.template-B5dBp1kE.js";import"./site.data-dLQwmheP.js";import"./common-text-properties.template-C1BOh1Cp.js";import"./gallery-controls.template-DNX8JJtc.js";import"./media.template-XA-72bMa.js";const p=e=>new Date(`${e}T12:00:00`).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}),g=e=>{const t=e.media?e.media.type==="image"?e.media:e.media.fallbackImage:null,i=!!(e.authorName||e.articlePublicationDate);return a`
<div class="${d("block article-header",n("neutral"))}">
    <div class="block-inner">
        <div class="article-header-grid${t?" has-image":""}">
            <div class="article-header-content">
                <div class="article-header-text">
                    <div class="stack-sm">
                        ${e.pretitle&&a`<p class="article-header-pretitle">${e.pretitle}</p>`}
                        <h1 class="h2-style">${e.pageTitle}</h1>
                    </div>
                    ${!!e.pageDescription&&a`<div class="rich-text">${e.pageDescription}</div>`}
                </div>
                ${i&&a`
                <div class="article-header-author">
                    ${e.authorImage&&a`
                    <img class="article-header-author-image" src="${e.authorImage.url}" alt=""
                         style="object-position: ${e.authorImage.focalPoint??"50% 50%"};" />`}
                    <div class="article-header-author-text">
                        ${e.authorName&&a`<p class="article-header-author-name">${e.authorName}</p>`}
                        ${e.articlePublicationDate&&a`
                        <p><time datetime="${e.articlePublicationDate}">${p(e.articlePublicationDate)}</time></p>`}
                    </div>
                </div>`}
            </div>
            ${t&&a`
            <div class="article-header-media">
                <img src="${t.url}" alt="${t.alt}"
                     style="object-position: ${t.focalPoint??"50% 50%"};" fetchpriority="high" />
            </div>`}
        </div>
    </div>
</div>`},u=(e,t=[])=>a`
<div class="article-body">
    <div class="article-body-inner">
        <div class="article-content">
            ${e}
        </div>
        ${t.length>0&&a`
        <aside class="article-related" aria-labelledby="article-related-title">
            <h2 class="article-related-title h6-style" id="article-related-title">Related articles</h2>
            <ul class="article-related-list">
                ${t.map(i=>a`
                <li class="article-related-item">
                    ${i.image&&a`
                    <img src="${i.image.url}" alt="" style="object-position: ${i.image.focalPoint??"50% 50%"};" />`}
                    <div class="stack-xs">
                        <h3 class="h6-style"><a href="${i.link.url}"${c("target",i.link.target)}>${i.title}</a></h3>
                        ${i.description&&a`<p>${i.description}</p>`}
                    </div>
                </li>`)}
            </ul>
        </aside>`}
    </div>
</div>`,y={pretitle:"Healthy habits",pageTitle:"Five ways to get kids moving every day",pageDescription:"<p>Active play helps kids sleep better, focus in class and feel good. These simple ideas fit into busy family schedules.</p>",authorName:"Maya Torres, Family Programs Manager",authorImage:{type:"image",url:l("people/headshot-placeholder.svg"),alt:""},articlePublicationDate:"2026-10-14",media:{type:"image",url:l("photos/family-smiles.jpg"),alt:"Two young children laughing together.",focalPoint:"50% 40%"}},k={wysiwygItems:[{textContent:'<p>Most parents know that kids need to move, but finding the time is another story. Between school, homework and screens, active play can slip off the schedule. The good news: it does not have to be a big production. Short bursts of movement add up over the day.</p><p>Active play is any time kids are up and moving, from a walk to school to a dance party in the kitchen. It builds strong muscles and bones, helps with sleep and gives kids a healthy way to work through big feelings.</p><h2>Ideas that fit a busy week</h2><p>Try a few of these and see what your family enjoys. The best activity is the one kids want to do again tomorrow.</p><ul><li>Walk or bike part of the way to school when you can.</li><li>Turn chores into a race, like a ten-minute toy pick-up challenge.</li><li>Keep a ball, jump rope or sidewalk chalk by the door.</li><li>Take a family walk after dinner a few nights a week.</li><li>Let kids pick a weekend outing, like a park, pool or hiking trail.</li></ul><h2>Make it a family habit</h2><p>Kids copy what they see, so moving together is one of the easiest ways to make it stick. Keep it fun, keep it flexible and celebrate small wins. Looking for more ideas? <a href="'+s()+'">Find a Healthy Kids program near you</a>.</p>'}]},f=[{title:"Packing a lunch kids will actually eat",description:"Simple, balanced ideas for school days.",image:{type:"image",url:l("photos/family-smiles.jpg"),alt:"",focalPoint:"30% 50%"},link:{url:s(),name:"Packing a lunch kids will actually eat"}},{title:"Building a bedtime routine that works",description:"Small changes for calmer evenings and better sleep.",image:{type:"image",url:l("photos/family-smiles.jpg"),alt:""},link:{url:s(),name:"Building a bedtime routine that works"}},{title:"Talking with kids about big feelings",description:"How to listen, name emotions and help kids cope.",image:{type:"image",url:l("photos/family-smiles.jpg"),alt:"",focalPoint:"70% 50%"},link:{url:s(),name:"Talking with kids about big feelings"}}],b={pretitle:"Find a program",blockTitle:"Bring Healthy Kids to your family",blockDescription:"<p>Search our free programs, classes and events for kids and families near you.</p>",primaryCtaLink:{url:s(),name:"Find a program"}},v={render:()=>o([g(y),u(m(k),f),h(b,{textAlignSetting:"text-center"})].join(""))},A={title:"Pages/Article",parameters:{docs:{description:{component:"News or blog article: header with author and date, the article blocks beside related articles. Razor: `Views/ArticlePage.cshtml`."}}}},r={render:v.render},L=["Template"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: articlePage.render
}`,...r.parameters?.docs?.source}}};export{r as Template,L as __namedExportsOrder,A as default};
