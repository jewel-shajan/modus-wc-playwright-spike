import{b as r}from"./iframe-BVrWL6_i.js";import{o as n}from"./if-defined-Bd62HY8L.js";import{c}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const h={title:"Components/Status",component:"modus-wc-status",args:{label:"",pulse:!0,variant:"active"},argTypes:{label:{control:"text"},pulse:{control:{type:"boolean"}},variant:{control:{type:"select"},name:"Status variant",options:["active","warning","danger"]}},parameters:{layout:"centered"}},e={render:s=>r`
    <modus-wc-status
      custom-class="${n(s["custom-class"])}"
      label="${n(s.label)}"
      .pulse=${s.pulse}
      variant="${s.variant}"
    ></modus-wc-status>
  `},o={render:s=>{if(!customElements.get("status-shadow-host")){const u=c({componentTag:"modus-wc-status",propsMapper:(t,l)=>{const a=l;a.customClass=t["custom-class"]||"",a.label=t.label||"",a.pulse=t.pulse,a.variant=t.variant}});customElements.define("status-shadow-host",u)}return r`<status-shadow-host
      .props=${{...s}}
    ></status-shadow-host>`}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <modus-wc-status
      custom-class="\${ifDefined(args['custom-class'])}"
      label="\${ifDefined(args.label)}"
      .pulse=\${args.pulse}
      variant="\${args.variant}"
    ></modus-wc-status>
  \`
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('status-shadow-host')) {
      const StatusShadowHost = createShadowHostClass<StatusArgs>({
        componentTag: 'modus-wc-status',
        propsMapper: (v: StatusArgs, el: HTMLElement) => {
          const statusEl = el as unknown as {
            customClass: string;
            label: string;
            pulse: boolean;
            variant: string;
          };
          statusEl.customClass = v['custom-class'] || '';
          statusEl.label = v.label || '';
          statusEl.pulse = v.pulse;
          statusEl.variant = v.variant;
        }
      });
      customElements.define('status-shadow-host', StatusShadowHost);
    }
    return html\`<status-shadow-host
      .props=\${{
      ...args
    }}
    ></status-shadow-host>\`;
  }
}`,...o.parameters?.docs?.source}}};const w=["Default","ShadowDomParent"];export{e as Default,o as ShadowDomParent,w as __namedExportsOrder,h as default};
