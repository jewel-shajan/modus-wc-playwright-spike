import{b as r}from"./iframe-BVrWL6_i.js";import{o as a}from"./if-defined-Bd62HY8L.js";import{c as d}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const w={title:"Components/Forms/Input Label",component:"modus-wc-input-label",args:{"label-text":"Label",required:!1,size:"md"},argTypes:{size:{control:{type:"select"},options:["sm","md","lg"]}}},u={render:e=>r`
    <modus-wc-input-label
      for-id=${a(e["for-id"])}
      custom-class=${a(e["custom-class"])}
      label-text=${a(e["label-text"])}
      ?required=${e.required}
      size=${e.size}
      sub-label-text=${a(e["sub-label-text"])}
    ></modus-wc-input-label>
  `},o={...u},n={...u,args:{required:!0}},l={render:e=>{if(!customElements.get("input-label-shadow-host")){const i=d({componentTag:"modus-wc-input-label",propsMapper:(t,p)=>{const s=p;s.forId=t["for-id"]??"",s.customClass=t["custom-class"]||"",s.labelText=t["label-text"]??"",s.required=!!t.required,s.size=t.size??"md",s.subLabelText=t["sub-label-text"]??""}});customElements.define("input-label-shadow-host",i)}return r`<input-label-shadow-host
      .props=${{...e}}
    ></input-label-shadow-host>`}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    required: true
  }
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for input-label component
    if (!customElements.get('input-label-shadow-host')) {
      const InputLabelShadowHost = createShadowHostClass<InputLabelArgs>({
        componentTag: 'modus-wc-input-label',
        propsMapper: (v: InputLabelArgs, el: HTMLElement) => {
          const inputLabelEl = el as unknown as {
            forId: string;
            customClass: string;
            labelText: string;
            required: boolean;
            size: string;
            subLabelText: string;
          };
          inputLabelEl.forId = v['for-id'] ?? '';
          inputLabelEl.customClass = v['custom-class'] || '';
          inputLabelEl.labelText = v['label-text'] ?? '';
          inputLabelEl.required = Boolean(v.required);
          inputLabelEl.size = v.size ?? 'md';
          inputLabelEl.subLabelText = v['sub-label-text'] ?? '';
        }
      });
      customElements.define('input-label-shadow-host', InputLabelShadowHost);
    }
    return html\`<input-label-shadow-host
      .props=\${{
      ...args
    }}
    ></input-label-shadow-host>\`;
  }
}`,...l.parameters?.docs?.source}}};const f=["Default","Required","ShadowDomParent"];export{o as Default,n as Required,l as ShadowDomParent,f as __namedExportsOrder,w as default};
