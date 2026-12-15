import{b as r}from"./iframe-Z3UhAWHx.js";import{o as n}from"./if-defined-ZaME3h_t.js";import"./preload-helper-PPVm8Dsz.js";const u={title:"Components/Link",component:"modus-wc-link",args:{color:"primary",underline:"always"},argTypes:{color:{control:{type:"select"},options:["primary","secondary","tertiary","inherit","success","info","warning","danger"]},underline:{control:{type:"select"},options:["always","hover","none"]},target:{control:{type:"select"},options:["_blank","_self","_parent","_top"]}}},a={render:e=>r`
<modus-wc-link
  color="${e.color}"
  custom-class=${n(e["custom-class"])}
  href=${n(e.href)}
  rel=${n(e.rel)}
  target=${n(e.target)}
  title=${n(e.title)}
  underline="${e.underline}"
>Click me</modus-wc-link>
    `},o={...a},t={render:()=>r`
<div style="display: flex; flex-direction: column; gap: 8px;">
  ${["always","hover","none"].map(s=>r`
  <modus-wc-link underline="${s}">${s}</modus-wc-link>
  `)}
</div>
    `},i={args:{href:"https://www.trimble.com",target:"_blank"},render:e=>r`
<modus-wc-link
  href=${n(e.href)}
  target=${n(e.target)}
  aria-label="Visit Trimble website, opens in a new window"
>Trimble.com</modus-wc-link>
    `},l={render:()=>r`
<p style="color: var(--modus-wc-color-base-content);">
  Body text with an
  <modus-wc-link color="inherit">inherit color link</modus-wc-link>
  inline.
</p>
    `},p=["Default","Underline","ExternalLink","InheritColor"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Template,
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => {
    const underlines: LinkArgs['underline'][] = ['always', 'hover', 'none'];

    // prettier-ignore
    return html\`
<div style="display: flex; flex-direction: column; gap: 8px;">
  \${underlines.map(
    (underline) => html\`
  <modus-wc-link underline="\${underline}">\${underline}</modus-wc-link>
  \`
  )}
</div>
    \`;
  },
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    href: 'https://www.trimble.com',
    target: '_blank',
  },
  render: (args) => {
    // prettier-ignore
    return html\`
<modus-wc-link
  href=\${ifDefined(args.href)}
  target=\${ifDefined(args.target)}
  aria-label="Visit Trimble website, opens in a new window"
>Trimble.com</modus-wc-link>
    \`;
  },
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    // prettier-ignore
    return html\`
<p style="color: var(--modus-wc-color-base-content);">
  Body text with an
  <modus-wc-link color="inherit">inherit color link</modus-wc-link>
  inline.
</p>
    \`;
  },
}`,...l.parameters?.docs?.source}}};export{o as Default,i as ExternalLink,l as InheritColor,t as Underline,p as __namedExportsOrder,u as default};
