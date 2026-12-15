import{b as a}from"./iframe-Dpebou7o.js";import{o as n}from"./if-defined-DLNkpkXv.js";import{c}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const b={title:"Components/Toolbar",component:"modus-wc-toolbar",parameters:{layout:"padded"}},m={render:s=>a`
<modus-wc-toolbar custom-class="${n(s["custom-class"])}">
  <div slot="start">Start</div>
  <div slot="center">Center</div>
  <div slot="end">End</div>
</modus-wc-toolbar>
    `},o={...m},t={render:s=>{if(!customElements.get("toolbar-shadow-host")){const e=c({componentTag:"modus-wc-toolbar",propsMapper:(d,r)=>{const l=r;l.customClass=d["custom-class"]||"",r.hasChildNodes()||(r.innerHTML='<div slot="start">Start</div><div slot="center">Center</div><div slot="end">End</div>')}});customElements.define("toolbar-shadow-host",e)}return a`<toolbar-shadow-host
      .props=${{...s}}
    ></toolbar-shadow-host>`}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('toolbar-shadow-host')) {
      const ToolbarShadowHost = createShadowHostClass<ToolbarArgs>({
        componentTag: 'modus-wc-toolbar',
        propsMapper: (v: ToolbarArgs, el: HTMLElement) => {
          const toolbarEl = el as unknown as {
            customClass: string;
          };
          toolbarEl.customClass = v['custom-class'] || '';
          if (!el.hasChildNodes()) {
            el.innerHTML = '<div slot="start">Start</div><div slot="center">Center</div><div slot="end">End</div>';
          }
        }
      });
      customElements.define('toolbar-shadow-host', ToolbarShadowHost);
    }
    return html\`<toolbar-shadow-host
      .props=\${{
      ...args
    }}
    ></toolbar-shadow-host>\`;
  }
}`,...t.parameters?.docs?.source}}};const w=["Default","ShadowDomParent"];export{o as Default,t as ShadowDomParent,w as __namedExportsOrder,b as default};
