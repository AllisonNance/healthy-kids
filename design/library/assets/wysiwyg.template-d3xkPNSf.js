import{c as t,a as d,h as i}from"./html-DdHMX-R3.js";import{c as g}from"./common-text-properties.template-C1BOh1Cp.js";import{g as y}from"./gallery-controls.template-DNX8JJtc.js";import{a as m,b as v}from"./view-helpers-BKh3ZDYZ.js";let n=0;const k=(r,s={})=>{const e=m(s.gridLayout),l=(r.wysiwygItems??[]).filter(a=>!!a.textContent),o=`wysiwyg-${n++}`;return i`
<section class="${t("block wysiwyg",v(s.blockTheme))}"${d("id",s.anchorLink)}>
    <div class="block-inner stack-lg">
        ${g(r)}
        ${l.length>0&&e!=="grid-carousel"&&i`
        <div class="grid ${e}">
            ${l.map(a=>i`
            <div class="grid-item rich-text">
                ${a.textContent}
            </div>`)}
        </div>`}
        ${l.length>0&&e==="grid-carousel"&&i`
        <div class="${t("gallery",l.length===1?"media-gallery-static":"media-gallery")}">
            <div class="splide" data-gallery data-gallery-type="grid" data-grid-size="${s.carouselSize&&s.carouselSize>0?s.carouselSize:4}">
                ${y()}
                <div class="splide__track">
                    <ul class="splide__list">
                        ${l.map((a,c)=>i`
                        <li class="splide__slide" id="${o}-${c+1}">
                            <div class="rich-text">
                                ${a.textContent}
                            </div>
                        </li>`)}
                    </ul>
                </div>
                <div class="gallery-progress-container">
                    <div class="gallery-progress">
                        <div class="gallery-progress-bar"></div>
                    </div>
                </div>
            </div>
        </div>`}
    </div>
</section>`};export{k as w};
