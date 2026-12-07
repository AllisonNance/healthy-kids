import{a as m,h as n}from"./html-DdHMX-R3.js";import{c as p}from"./common-text-properties.template-C1BOh1Cp.js";import{g,a as u,u as h}from"./view-helpers-BKh3ZDYZ.js";import{p as f}from"./design-site-DcKDpQyC.js";const y=(e,o={})=>{const a=h("accordion"),c=o.textAlignSetting?g(o.textAlignSetting):"",l=o.gridLayout?u(o.gridLayout):"grid-eq-2",d=String(!!o.openOneItemAtAtime);return n`
<section class="block"${m("id",o.anchorLink)}>
    <div class="block-inner">
        <div class="accordion-container grid ${l} stack-xl">
            ${p(e,{className:c})}
            ${e.accordionItems.length>0&&n`
            <ul role="presentation"
                class="accordion-list"
                data-accordion-list
                data-one-open-at-a-time="${d}">
                ${e.accordionItems.map((i,t)=>n`
                <li role="presentation" class="accordion-list-item">
                    <h3 class="accordion-item" id="Accordion_heading_${a}_${t}">
                        <button class="accordion-trigger"
                                type="button"
                                id="Accordion_trigger_${a}_${t}"
                                aria-controls="Accordion_content_${a}_${t}"
                                aria-expanded="false">
                            <span class="h5-style">${i.heading}</span>
                        </button>
                    </h3>
                    <div class="accordion-panel"
                         role="region"
                         id="Accordion_content_${a}_${t}"
                         aria-hidden="true"
                         aria-labelledby="Accordion_heading_${a}_${t}" inert>
                        <div class="accordion-panel-content">
                            ${i.textContent&&n`
                            <div class="accordion-panel-content-inner rich-text">
                                ${i.textContent}
                            </div>`}
                        </div>
                    </div>
                </li>`)}
            </ul>`}
        </div>
    </div>
</section>`},k={blockTitle:"Questions families ask us",blockDescription:"<p>Quick answers about our programs. Still have a question? Our team is happy to help.</p>",primaryCtaLink:{url:f(),name:"Contact us"},accordionItems:[{heading:"Are Healthy Kids programs free?",textContent:"<p>Yes. Our family programs and school resources are free, thanks to donors and community partners. Some events ask for a small registration so we can plan for the right number of people.</p>"},{heading:"What ages are the programs for?",textContent:"<p>Most programs are for children from 3 to 14 and the adults who care for them. Each program page lists the ages it is designed for.</p>"},{heading:"How do I bring Healthy Schools to my school?",textContent:"<p>Any teacher or school staff member can sign up. You will get a welcome kit and a new activity pack each month of the school year.</p>"},{heading:"Can I volunteer with my family?",textContent:"<p>Yes. Many events welcome volunteers of all ages; children under 16 volunteer with a parent or guardian.</p>"}]},b={title:"Blocks/Accordion",tags:["autodocs"],render:({content:e,settings:o})=>y(e,o),parameters:{docs:{description:{component:"Expandable list of questions or topics. Razor: `Views/Partials/blocklist/Components/AccordionBlock.cshtml`."}}},args:{content:k,settings:{}}},r={name:"50/50"},s={args:{settings:{gridLayout:"one-column"}}},C=["TwoColumn","OneColumn"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: '50/50'
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    settings: {
      gridLayout: 'one-column'
    }
  }
}`,...s.parameters?.docs?.source}}};export{s as OneColumn,r as TwoColumn,C as __namedExportsOrder,b as default};
