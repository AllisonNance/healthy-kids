import{b as h,f as u,h as H}from"./page-layout.template-DIC0oOeC.js";import{s as y,a as f}from"./site.data-dLQwmheP.js";import{p as d}from"./page-hero.template-B4JcTVOG.js";import{h as g,a as p,b as P}from"./home.page-D70eokM_.js";import{s as v}from"./design-site-DcKDpQyC.js";import"./html-DdHMX-R3.js";import"./view-helpers-BKh3ZDYZ.js";import"./content-area-placeholder.template-CqnBN854.js";const T={title:"Layout",parameters:{docs:{description:{component:"Site layout (header, footer, from `Views/Partials/Navigation/`) and the page parts every template uses: breadcrumbs, the page hero (`Views/Partials/PageHero.cshtml`) and the Home hero (`Views/Home.cshtml`)."}}}},e={render:()=>`${H(y)}<div style="height: 120vh"></div>`},r={render:()=>h([{name:"Home",url:"#"},{name:"Solutions",url:"#"},{name:"Software and Digital Products",url:"#",isCurrentPage:!0}])},c={pretitle:"For families",pageTitle:"Healthy habits at home",pageDescription:"<p>Simple, everyday ideas to help kids eat well, move more and get the rest they need.</p>",primaryCtaLink:{url:"#",name:"Find a program"},secondaryCtaLink:{url:"#",name:"Download the family guide"}},l={type:"image",url:v("photos/family-smiles.jpg"),alt:"Two young children laughing together.",focalPoint:"50% 40%"},a={name:"Page hero, image right",render:()=>d({...c,media:l,imageAlignment:"image-right"})},o={name:"Page hero, image left",render:()=>d({...c,media:l,imageAlignment:"image-left"})},t={name:"Page hero, text only",render:()=>d(c)},n={name:"Page hero, centered",render:()=>d({...c,textAlignment:"text-center"})},s={name:"Home hero, image",render:()=>g(p)},m={name:"Home hero, video",render:()=>g({...p,media:{type:"video",source:"youtube",videoId:"pquZK5XMcTQ",title:"Healthy Kids sample video",fallbackImage:P}})},i={render:()=>u(f)},k=["Header","Breadcrumbs","PageHeroImageRight","PageHeroImageLeft","PageHeroTextOnly","PageHeroCentered","HomeHeroImage","HomeHeroVideo","Footer"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:'{\n  render: () => `${header(siteHeader)}<div style="height: 120vh"></div>`\n}',...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => breadcrumbs([{
    name: 'Home',
    url: '#'
  }, {
    name: 'Solutions',
    url: '#'
  }, {
    name: 'Software and Digital Products',
    url: '#',
    isCurrentPage: true
  }])
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Page hero, image right',
  render: () => pageHero({
    ...hero,
    media: heroImage,
    imageAlignment: 'image-right'
  })
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Page hero, image left',
  render: () => pageHero({
    ...hero,
    media: heroImage,
    imageAlignment: 'image-left'
  })
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Page hero, text only',
  render: () => pageHero(hero)
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Page hero, centered',
  render: () => pageHero({
    ...hero,
    textAlignment: 'text-center'
  })
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Home hero, image',
  render: () => homeHero(homeHeroContent)
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Home hero, video',
  render: () => homeHero({
    ...homeHeroContent,
    media: {
      type: 'video',
      source: 'youtube',
      // Placeholder video: Healthy Kids will supply its own video.
      videoId: 'pquZK5XMcTQ',
      title: 'Healthy Kids sample video',
      fallbackImage: homeHeroImage
    }
  })
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => footer(siteFooter)
}`,...i.parameters?.docs?.source}}};export{r as Breadcrumbs,i as Footer,e as Header,s as HomeHeroImage,m as HomeHeroVideo,n as PageHeroCentered,o as PageHeroImageLeft,a as PageHeroImageRight,t as PageHeroTextOnly,k as __namedExportsOrder,T as default};
