import{a as d,c as e,h as m}from"./html-DdHMX-R3.js";import{c as l}from"./common-text-properties.template-C1BOh1Cp.js";import{i as r,v as n}from"./media.template-XA-72bMa.js";import{g}from"./view-helpers-BKh3ZDYZ.js";const f=(a,i={})=>{const s=!!a.media,t=i.setImageAlignment?i.setImageAlignment:s?"image-left":"",c=s?"":g(i.textAlignSetting),o=s?"cta-grid":"";return m`
<section class="block cta"${d("id",i.anchorLink)}>
    <div class="block-inner">
        <div class="${e("grid",o)}">
            <div class="${e("cta-content","stack-md",t)}">
                ${l(a,{className:c})}
            </div>
            ${s&&m`
            <div>
                ${a.media.type==="image"?r(a.media):n(a.media)}
            </div>`}
        </div>
    </div>
</section>`};export{f as c};
