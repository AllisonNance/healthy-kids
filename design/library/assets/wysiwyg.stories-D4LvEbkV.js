import{w as i}from"./wysiwyg.template-d3xkPNSf.js";import{p as o}from"./design-site-DcKDpQyC.js";import"./html-DdHMX-R3.js";import"./common-text-properties.template-C1BOh1Cp.js";import"./gallery-controls.template-DNX8JJtc.js";import"./view-helpers-BKh3ZDYZ.js";const l={wysiwygItems:[{textContent:'<h2>Why sleep matters for growing kids</h2><p class="large">Sleep is when children’s bodies grow and their brains sort out everything they learned that day. Kids who sleep well find it easier to focus, manage big feelings and stay healthy.</p><p>Most school-age children need 9 to 12 hours of sleep a night, and teenagers need 8 to 10. Busy schedules, screens and late homework can quietly cut into that time.</p><h3>Signs your child needs more sleep</h3><ul><li>Trouble waking up on school days</li><li>Falling asleep in the car or in class</li><li>More meltdowns or irritability than usual</li><li>Trouble paying attention</li><li>Sleeping much longer on weekends</li></ul><p>If you notice any of these, <a href="'+o()+'">try our bedtime routine planner</a>. Small, steady changes make the biggest difference.</p><p class="flex-ctas"><a href="'+o()+'" class="btn-primary">Get the sleep guide</a><a href="'+o()+'" class="btn-secondary">Find a program</a></p>'}]},n={blockTitle:"Our programs",wysiwygItems:[{textContent:"<h3>Healthy Schools</h3><p>Lesson plans, activity breaks and healthy snack ideas for classrooms from kindergarten to grade 8.</p>"},{textContent:"<h3>Family Kitchen</h3><p>Free cooking classes where parents and kids learn simple, affordable meals together.</p>"},{textContent:"<h3>Play Every Day</h3><p>After-school and summer programs that make an hour of active play easy and fun.</p>"},{textContent:"<h3>Healthy Minds</h3><p>Tools that help families and teachers talk with kids about feelings, stress and friendships.</p>"}]},p={title:"Blocks/WYSIWYG",tags:["autodocs"],render:({content:a,settings:r})=>i(a,r),parameters:{docs:{description:{component:'Rich text in one centered column (Figma "WYSIWYG Block"), one to four columns, or a carousel of rich-text slides. Razor: `Views/Partials/blocklist/Components/wYSIWYGBlock.cshtml`. The heading and background theme are proposed fields, not in the CMS yet.'}}},args:{content:l,settings:{}}},e={},s={name:"Four columns, subtle background",args:{content:n,settings:{gridLayout:"four-column",blockTheme:"subtle"}}},t={args:{content:{...n,wysiwygItems:n.wysiwygItems.slice(0,2)},settings:{gridLayout:"two-column"}}},y=["OneColumn","FourColumnsSubtle","TwoColumns"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"{}",...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Four columns, subtle background',
  args: {
    content: wysiwygColumns,
    settings: {
      gridLayout: 'four-column',
      blockTheme: 'subtle'
    }
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    content: {
      ...wysiwygColumns,
      wysiwygItems: wysiwygColumns.wysiwygItems.slice(0, 2)
    },
    settings: {
      gridLayout: 'two-column'
    }
  }
}`,...t.parameters?.docs?.source}}};export{s as FourColumnsSubtle,e as OneColumn,t as TwoColumns,y as __namedExportsOrder,p as default};
