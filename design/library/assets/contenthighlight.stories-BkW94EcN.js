import{c as p,a as v,h as a}from"./html-DdHMX-R3.js";import{c as S}from"./common-text-properties.template-C1BOh1Cp.js";import{a as b,v as H}from"./media.template-XA-72bMa.js";import{g as T}from"./gallery-controls.template-DNX8JJtc.js";import{a as I,g as L,b as x}from"./view-helpers-BKh3ZDYZ.js";import{p as _,s as A}from"./design-site-DcKDpQyC.js";const C=e=>a`
    <div class="stack-md contenthighlight-item-inner">
        <div class="stack-sm">
            ${e.subtitle&&a`<p class="contenthighlight-item-subtitle">${e.subtitle}</p>`}
            <h3 class="h5-style">${e.title}</h3>
        </div>
        ${e.description&&a`<div class="rich-text">${e.description}</div>`}
        ${e.link&&a`
        <div>
            <a class="btn-primary" href="${e.link.url}"${v("target",e.link.target)}>${e.link.name}</a>
        </div>`}
    </div>`,z=(e,t)=>a`
    <article class="${p("stack-md contenthighlight-item",t)}">
        ${e.media?.type==="image"&&b(e.media,"image-landscape")}
        ${e.media?.type==="video"&&H(e.media)}
        ${C(e)}
    </article>`,B=(e,t,i)=>{const l=e.media?.type==="image"?e.media:e.media?.type==="video"?e.media.fallbackImage:null;return a`
    <li class="media-gallery-item splide__slide" id="gallery-${t}-${i}">
        <div class="media-container">
            <div class="media-item media-item-gallery contenthighlight-item stack-md">
                ${l&&a`
                <figure>
                    <div class="media-item-container">
                        ${b(l,"image-landscape")}
                    </div>
                </figure>`}
                ${C(e)}
            </div>
        </div>
        <div class="splide__slide__container"></div>
    </li>`};let F=0;const E=(e,t={})=>{const i=I(t.gridLayout),l=i==="grid-col-1"?"single-item-layout":"",$=L(t.textAlignSetting),s=e.highlightItems??[],f=`contenthighlight-${F++}`;return a`
<section class="${p("block",x(t.blockTheme))}"${v("id",t.anchorLink)}>
    <div class="block-inner stack-xl">
        ${S(e,{className:$})}
        ${s.length>0&&i!=="grid-carousel"&&a`
        <div class="grid ${i}">
            ${s.map(u=>z(u,l))}
        </div>`}
        ${s.length>0&&i==="grid-carousel"&&a`
        <div class="media-gallery">
            <div class="${s.length>1?"media-gallery-container":""}">
                <div class="${p("gallery",s.length===1&&"media-gallery-static")}">
                    <div class="splide" data-gallery data-gallery-type="grid" data-autoplay="false" data-grid-size="${t.carouselSize&&t.carouselSize>0?t.carouselSize:4}">
                        <div class="splide__track">
                            ${T()}
                            <ul class="splide__list">
                                ${s.map((u,w)=>B(u,f,w))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>`}
    </div>
</section>`},n=(e,t)=>({type:"image",url:A("photos/family-smiles.jpg"),alt:e,focalPoint:t}),y=[{media:n("Two young children laughing together."),subtitle:"Nutrition",title:"Healthy meals kids will eat",description:"<p>Simple swaps and quick recipes that get more fruit and vegetables on the table.</p>"},{media:n("Two young children smiling at the camera.","30% 40%"),subtitle:"Active play",title:"An hour of play every day",description:"<p>Easy ways to build movement into school days, weekends and family time.</p>"},{media:n("Two children laughing outdoors.","70% 40%"),subtitle:"Sleep",title:"Bedtime routines that work",description:"<p>How much sleep children need at each age, and how to help them get it.</p>"},{media:n("Two young children laughing together.","50% 30%"),subtitle:"Wellbeing",title:"Talking with kids about feelings",description:"<p>Conversation starters that help children name their feelings and ask for help.</p>"},{media:n("Two young children smiling at the camera.","40% 60%"),subtitle:"Checkups",title:"Getting ready for a checkup",description:"<p>What happens at each well-child visit, and the questions to bring along.</p>"},{media:n("Two children laughing outdoors.","60% 50%"),subtitle:"Schools",title:"Healthy habits in the classroom",description:"<p>Free lesson plans and activities for teachers, from kindergarten to grade 8.</p>"}],k={blockTitle:"Healthy habits start at home",blockDescription:"<p>Practical, family-tested ideas for helping kids eat well, stay active and feel their best.</p>",primaryCtaLink:{url:_(),name:"Explore resources for families"}},o={...k,highlightItems:y.slice(0,3)},P={...k,highlightItems:y.slice(0,4)},q={...k,highlightItems:y},R={title:"Blocks/Content Highlight",tags:["autodocs"],render:({content:e,settings:t})=>E(e,t),parameters:{docs:{description:{component:'A heading and cards with an image, subtitle (proposed), title, description and optional link, in a grid or a carousel (Figma "Content Highlight Block"). Razor: `Views/Partials/blocklist/Components/ContentHighlightBlock.cshtml`.'}}},args:{content:o,settings:{gridLayout:"three-column"}}},r={},c={name:"50/50",args:{content:{...o,highlightItems:o.highlightItems.slice(0,2)},settings:{gridLayout:"two-column"}}},d={args:{content:{...o,highlightItems:o.highlightItems.slice(0,1)},settings:{gridLayout:"one-column"}}},g={args:{content:P,settings:{gridLayout:"four-column"}}},h={name:"Carousel (5+ cards)",args:{content:q,settings:{gridLayout:"carousel",carouselSize:3}}},m={name:"Centered heading, subtle background",args:{settings:{gridLayout:"three-column",textAlignSetting:"text-center",blockTheme:"subtle"}}},V=["ThreeColumn","TwoColumn","SingleItem","FourColumn","Carousel","CenteredHeadingSubtle"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '50/50',
  args: {
    content: {
      ...contentHighlightCards,
      highlightItems: contentHighlightCards.highlightItems.slice(0, 2)
    },
    settings: {
      gridLayout: 'two-column'
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    content: {
      ...contentHighlightCards,
      highlightItems: contentHighlightCards.highlightItems.slice(0, 1)
    },
    settings: {
      gridLayout: 'one-column'
    }
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    content: contentHighlightFourCards,
    settings: {
      gridLayout: 'four-column'
    }
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Carousel (5+ cards)',
  args: {
    content: contentHighlightCarouselCards,
    settings: {
      gridLayout: 'carousel',
      carouselSize: 3
    }
  }
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Centered heading, subtle background',
  args: {
    settings: {
      gridLayout: 'three-column',
      textAlignSetting: 'text-center',
      blockTheme: 'subtle'
    }
  }
}`,...m.parameters?.docs?.source}}};export{h as Carousel,m as CenteredHeadingSubtle,g as FourColumn,d as SingleItem,r as ThreeColumn,c as TwoColumn,V as __namedExportsOrder,R as default};
