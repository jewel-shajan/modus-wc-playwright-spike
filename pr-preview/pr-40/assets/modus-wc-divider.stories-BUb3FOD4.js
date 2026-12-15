import{b as r}from"./iframe-Dpebou7o.js";import{o as d}from"./if-defined-DLNkpkXv.js";import{c as l}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const u={title:"Components/Divider",component:"modus-wc-divider",args:{color:"tertiary",content:"","custom-class":"",orientation:"vertical",position:"center",responsive:!0},argTypes:{color:{control:{type:"select"},options:["primary","secondary","tertiary","high-contrast","success","warning","danger"]},content:{control:"text"},"custom-class":{control:"text"},orientation:{control:{type:"select"},options:["horizontal","vertical"]},position:{control:{type:"select"},options:["start","center","end"]},responsive:{control:{type:"boolean"}}},parameters:{layout:"padded"}},c={render:o=>r`
    <modus-wc-divider
      color="${o.color}"
      content="${o.content}"
      custom-class="${d(o["custom-class"])}"
      orientation="${o.orientation}"
      position="${o.position}"
      responsive="${o.responsive}"
      style="${o.orientation==="horizontal"?"display: flex; height: 100px":""}"
    ></modus-wc-divider>
  `},s={...c},i={render:o=>{if(!customElements.get("divider-shadow-host")){const a=l({componentTag:"modus-wc-divider",propsMapper:(e,n)=>{const t=n;t.color=e.color,t.content=e.content,t.customClass=e["custom-class"]||"",t.orientation=e.orientation,t.position=e.position,t.responsive=!!e.responsive,e.orientation==="horizontal"?(n.style.display="flex",n.style.height="100px"):(n.style.display="",n.style.height="")}});customElements.define("divider-shadow-host",a)}return r`<divider-shadow-host
      .props=${{...o}}
    ></divider-shadow-host>`}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('divider-shadow-host')) {
      const DividerShadowHost = createShadowHostClass<DividerArgs>({
        componentTag: 'modus-wc-divider',
        propsMapper: (v: DividerArgs, el: HTMLElement) => {
          const dividerEl = el as unknown as {
            color: string;
            content: string;
            customClass: string;
            orientation: string;
            position: string;
            responsive: boolean;
          };
          dividerEl.color = v.color;
          dividerEl.content = v.content;
          dividerEl.customClass = v['custom-class'] || '';
          dividerEl.orientation = v.orientation;
          dividerEl.position = v.position;
          dividerEl.responsive = Boolean(v.responsive);
          // Mirror the Default story: apply display:flex + height on the
          // modus-wc-divider element itself so the inner div gets its height
          if (v.orientation === 'horizontal') {
            el.style.display = 'flex';
            el.style.height = '100px';
          } else {
            el.style.display = '';
            el.style.height = '';
          }
        }
      });
      customElements.define('divider-shadow-host', DividerShadowHost);
    }
    return html\`<divider-shadow-host
      .props=\${{
      ...args
    }}
    ></divider-shadow-host>\`;
  }
}`,...i.parameters?.docs?.source}}};const y=["Default","ShadowDomParent"];export{s as Default,i as ShadowDomParent,y as __namedExportsOrder,u as default};
