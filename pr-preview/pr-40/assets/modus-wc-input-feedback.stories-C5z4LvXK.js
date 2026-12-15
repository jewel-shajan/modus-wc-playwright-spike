import{b as r}from"./iframe-Z3UhAWHx.js";import{o as s}from"./if-defined-ZaME3h_t.js";import{c as i}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const h={title:"Components/Forms/Input Feedback",component:"modus-wc-input-feedback",args:{level:"error",message:"Uh oh. You done messed up.",size:"md"},argTypes:{level:{control:{type:"select"},options:["error","info","success","warning"]},size:{control:{type:"select"},options:["sm","md","lg"]}}},m={render:e=>r`
<modus-wc-input-feedback
  custom-class=${s(e["custom-class"])}
  icon=${s(e.icon)}
  level=${e.level}
  message=${s(e.message)}
  size=${s(e.size)}
>
</modus-wc-input-feedback>
    `},t={...m},a={render:e=>r`
<modus-wc-input-feedback
  custom-class=${s(e["custom-class"])}
  icon='calendar_check'
  level='success'
  message='Event added to calendar!'
  size=${s(e.size)}
>
</modus-wc-input-feedback>
    `},c={render:e=>{if(!customElements.get("input-feedback-shadow-host")){const d=i({componentTag:"modus-wc-input-feedback",propsMapper:(n,u)=>{const o=u;o.customClass=n["custom-class"]||"",o.icon=n.icon??"",o.level=n.level,o.message=n.message??"",o.size=n.size??"md"}});customElements.define("input-feedback-shadow-host",d)}return r`<input-feedback-shadow-host
      .props=${{...e}}
    ></input-feedback-shadow-host>`}},b=["Default","WithCustomModusIcon","ShadowDomParent"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{ ...Template }",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    // prettier-ignore
    return html\`
<modus-wc-input-feedback
  custom-class=\${ifDefined(args['custom-class'])}
  icon='calendar_check'
  level='success'
  message='Event added to calendar!'
  size=\${ifDefined(args.size)}
>
</modus-wc-input-feedback>
    \`;
  },
}`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    // Create a unique shadow host for input-feedback component
    if (!customElements.get('input-feedback-shadow-host')) {
      const InputFeedbackShadowHost = createShadowHostClass<InputFeedbackArgs>({
        componentTag: 'modus-wc-input-feedback',
        propsMapper: (v: InputFeedbackArgs, el: HTMLElement) => {
          const inputFeedbackEl = el as unknown as {
            customClass: string;
            icon: string;
            level: string;
            message: string;
            size: string;
          };
          inputFeedbackEl.customClass = v['custom-class'] || '';
          inputFeedbackEl.icon = v.icon ?? '';
          inputFeedbackEl.level = v.level;
          inputFeedbackEl.message = v.message ?? '';
          inputFeedbackEl.size = v.size ?? 'md';
        },
      });
      customElements.define(
        'input-feedback-shadow-host',
        InputFeedbackShadowHost
      );
    }

    return html\`<input-feedback-shadow-host
      .props=\${{ ...args }}
    ></input-feedback-shadow-host>\`;
  },
}`,...c.parameters?.docs?.source}}};export{t as Default,c as ShadowDomParent,a as WithCustomModusIcon,b as __namedExportsOrder,h as default};
