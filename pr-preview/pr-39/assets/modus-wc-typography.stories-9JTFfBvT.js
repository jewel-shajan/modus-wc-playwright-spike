import{b as w}from"./iframe-BVrWL6_i.js";import{o as s}from"./if-defined-Bd62HY8L.js";import{c as S}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const a="The quick brown fox jumps over the lazy dog",z={title:"Components/Typography",component:"modus-wc-typography",args:{hierarchy:"p",label:a,size:"md",weight:"normal"},argTypes:{hierarchy:{control:{type:"select"},options:["h1","h2","h3","h4","h5","h6","p"]},size:{control:{type:"select"},options:["xs","sm","md","lg","xl","2xl","3xl","4xl","5xl","6xl","7xl","8xl","9xl"]},weight:{control:{type:"select"},options:["light","normal","semibold","bold"]}}},r={render:e=>w`
<modus-wc-typography
  custom-class=${s(e["custom-class"])}
  hierarchy=${e.hierarchy}
  label=${e.label}
  size=${s(e.size)}
  weight=${s(e.weight)}
  ></modus-wc-typography>
   `},n={...r},c={...r,args:{hierarchy:"h1",label:a}},h={...r,args:{hierarchy:"h2",label:a}},p={...r,args:{hierarchy:"h3",label:a}},l={...r,args:{hierarchy:"h4",label:a}},i={...r,args:{hierarchy:"h5",label:a}},m={...r,args:{hierarchy:"h6",label:a}},g={...r,args:{hierarchy:"p",label:a}},y={...r,args:{hierarchy:"p",label:"This text is set via the label prop"}},d={render:e=>w`
<modus-wc-typography
  custom-class=${s(e["custom-class"])}
  hierarchy=${e.hierarchy}
  size=${s(e.size)}
  weight=${s(e.weight)}
>
  This <u>text</u> is set using <em>slot</em>
</modus-wc-typography>
  `},u={render:e=>{if(!customElements.get("typography-shadow-host")){const b=S({componentTag:"modus-wc-typography",propsMapper:(o,T)=>{const t=T;t.customClass=o["custom-class"]||"",t.hierarchy=o.hierarchy,t.label=o.label,t.size=o.size??"md",t.weight=o.weight??"normal"}});customElements.define("typography-shadow-host",b)}return w`<typography-shadow-host
      .props=${{...e}}
    ></typography-shadow-host>`}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'h1',
    label: content
  }
}`,...c.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'h2',
    label: content
  }
}`,...h.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'h3',
    label: content
  }
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'h4',
    label: content
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'h5',
    label: content
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'h6',
    label: content
  }
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'p',
    label: content
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    hierarchy: 'p',
    label: 'This text is set via the label prop'
  }
}`,...y.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-typography
  custom-class=\${ifDefined(args['custom-class'])}
  hierarchy=\${args.hierarchy}
  size=\${ifDefined(args.size)}
  weight=\${ifDefined(args.weight)}
>
  This <u>text</u> is set using <em>slot</em>
</modus-wc-typography>
  \`;
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('typography-shadow-host')) {
      const TypographyShadowHost = createShadowHostClass<TypographyArgs>({
        componentTag: 'modus-wc-typography',
        propsMapper: (v: TypographyArgs, el: HTMLElement) => {
          const typographyEl = el as unknown as {
            customClass: string;
            hierarchy: string;
            label: string;
            size: string;
            weight: string;
          };
          typographyEl.customClass = v['custom-class'] || '';
          typographyEl.hierarchy = v.hierarchy;
          typographyEl.label = v.label;
          typographyEl.size = v.size ?? 'md';
          typographyEl.weight = v.weight ?? 'normal';
        }
      });
      customElements.define('typography-shadow-host', TypographyShadowHost);
    }
    return html\`<typography-shadow-host
      .props=\${{
      ...args
    }}
    ></typography-shadow-host>\`;
  }
}`,...u.parameters?.docs?.source}}};const E=["Default","Heading1","Heading2","Heading3","Heading4","Heading5","Heading6","Paragraph","WithLabel","WithSlot","ShadowDomParent"];export{n as Default,c as Heading1,h as Heading2,p as Heading3,l as Heading4,i as Heading5,m as Heading6,g as Paragraph,u as ShadowDomParent,y as WithLabel,d as WithSlot,E as __namedExportsOrder,z as default};
