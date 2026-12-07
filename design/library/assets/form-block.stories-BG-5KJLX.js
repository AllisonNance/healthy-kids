import{a as s,h as a,c as w}from"./html-DdHMX-R3.js";import{c as g}from"./common-text-properties.template-C1BOh1Cp.js";import{u as k}from"./view-helpers-BKh3ZDYZ.js";const h=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,""),C=(e,t,r,d)=>{const o=`${t}_${r}`,l=w("umbraco-forms-field",h(e.caption),e.type.toLowerCase(),e.mandatory&&"mandatory"),n=e.tooltip?`${o}_description`:null,i=e.mandatory?' aria-required="true" required':"",u=e.mandatory?a` <span class="umbraco-forms-indicator">${d}</span>`:"",f=e.tooltip?a`<span class="umbraco-forms-tooltip help-block" id="${o}_description">${e.tooltip}</span>`:"",$=a`<span class="field-validation-valid" data-valmsg-for="${o}" data-valmsg-replace="true"></span>`;if(e.type==="checkboxList"||e.type==="radioButtonList"){const c=e.type==="checkboxList"?"checkbox":"radio";return a`
        <fieldset class="${l}">
            <legend class="umbraco-forms-label">${e.caption}${u}</legend>
            ${f}
            <div class="umbraco-forms-field-wrapper">
                <div class="${c==="checkbox"?"checkboxlist":"radiobuttonlist"}" id="${o}">
                    ${(e.prevalues??[]).map((b,y)=>a`
                    <div>
                        <input type="${c}" name="${o}" id="${o}_${y}" value="${b}"${s("aria-describedby",n)} />
                        <label for="${o}_${y}">${b}</label>
                    </div>`)}
                </div>
                ${$}
            </div>
        </fieldset>`}if(e.type==="dataConsent")return a`
        <div class="${l}">
            <div class="umbraco-forms-field-wrapper">
                <input type="checkbox" name="${o}" id="${o}" value="true"${i} />
                <label for="${o}">${e.caption}${u}</label>
                ${$}
            </div>
        </div>`;const v=e.type==="longAnswer"?a`<textarea name="${o}" id="${o}" rows="2" cols="20"${s("placeholder",e.placeholder)}${s("aria-describedby",n)}${i}></textarea>`:e.type==="dropdown"?a`<select name="${o}" id="${o}"${s("aria-describedby",n)}${i}>
                    <option value="">${e.placeholder??"Select an option"}</option>
                    ${(e.prevalues??[]).map(c=>a`<option value="${c}">${c}</option>`)}
                </select>`:a`<input type="${e.type==="email"?"email":e.type==="telephone"?"tel":"text"}" name="${o}" id="${o}" class="text" value="" maxlength="255"${s("placeholder",e.placeholder)}${s("aria-describedby",n)}${i} />`;return a`
        <div class="${l}">
            <label for="${o}" class="umbraco-forms-label">${e.caption}${u}</label>
            ${f}
            <div class="umbraco-forms-field-wrapper">
                ${v}
                ${$}
            </div>
        </div>`},x=e=>{const t=k("umbraco_form");return a`
<div id="${t}" class="umbraco-forms-form ${h(e.name)} umbraco-forms-default">
    <form action="#" method="post" enctype="multipart/form-data">
        <div class="umbraco-forms-page">
            ${e.fieldsets.map((r,d)=>a`
            <fieldset class="umbraco-forms-fieldset" id="${t}_fs${d}">
                ${r.caption&&a`<legend>${r.caption}</legend>`}
                <div class="row-fluid">
                    ${r.containers.map((o,l)=>a`
                    <div class="umbraco-forms-container col-md-${12/r.containers.length}">
                        ${o.fields.map((n,i)=>C(n,t,`${d}${l}${i}`,e.indicator??"(Required)"))}
                    </div>`)}
                </div>
            </fieldset>`)}
            <div class="umbraco-forms-navigation row-fluid">
                <div class="col-md-12">
                    <button type="submit" class="btn primary" name="__next" data-form-navigate="next">${e.submitCaption}</button>
                </div>
            </div>
        </div>
    </form>
</div>`},T=(e,t={})=>e.form?a`
<section class="block form-block"${s("id",t.anchorLink)}>
    <div class="block-inner stack-md">
        ${g(e)}
        ${x(e.form)}
    </div>
</section>`:"",_={blockTitle:"Volunteer with Healthy Kids",blockDescription:"<p>Tell us a little about yourself and we will match you with events and programs near you. It takes about two minutes.</p>",form:{name:"Volunteer sign-up",submitCaption:"Sign up",fieldsets:[{containers:[{fields:[{caption:"First name",type:"shortAnswer",mandatory:!0},{caption:"Email address",type:"email",mandatory:!0,tooltip:"We will only use this to contact you about volunteering."}]},{fields:[{caption:"Last name",type:"shortAnswer",mandatory:!0},{caption:"Phone number",type:"telephone"}]}]},{caption:"How would you like to help?",containers:[{fields:[{caption:"Nearest program location",type:"dropdown",mandatory:!0,placeholder:"Choose a location",prevalues:["Downtown","Eastside","Northfield","Riverside","Online only"]},{caption:"Interests",type:"checkboxList",prevalues:["Family cooking classes","After-school play","Fun runs and events","School visits"]},{caption:"When are you available?",type:"radioButtonList",prevalues:["Weekdays","Weekends","Either"]},{caption:"Anything else we should know?",type:"longAnswer"},{caption:"I agree to the Healthy Kids volunteer guidelines and privacy policy.",type:"dataConsent",mandatory:!0}]}]}]}},A={blockTitle:"Contact us",form:{name:"Contact",submitCaption:"Send message",fieldsets:[{containers:[{fields:[{caption:"Your name",type:"shortAnswer",mandatory:!0},{caption:"Email address",type:"email",mandatory:!0},{caption:"Topic",type:"dropdown",placeholder:"Choose a topic",prevalues:["Programs","Volunteering","Donations","Something else"]},{caption:"Message",type:"longAnswer",mandatory:!0}]}]}]}},B={title:"Blocks/Form",tags:["autodocs"],render:({content:e,settings:t})=>T(e,t),parameters:{docs:{description:{component:'A heading and an Umbraco Forms form, with fields styled from Figma "Inputs". Razor: `Views/Partials/blocklist/Components/formBlock.cshtml`; the form markup is what Umbraco Forms renders with its default theme. The sample does not submit.'}}},args:{content:_,settings:{}}},p={name:"Two columns, with sections"},m={args:{content:A}},I=["TwoColumnsWithSections","OneColumn"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Two columns, with sections'
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    content: formContact
  }
}`,...m.parameters?.docs?.source}}};export{m as OneColumn,p as TwoColumnsWithSections,I as __namedExportsOrder,B as default};
