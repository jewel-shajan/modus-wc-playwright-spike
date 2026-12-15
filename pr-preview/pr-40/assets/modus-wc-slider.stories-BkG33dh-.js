import{b as t}from"./iframe-Dpebou7o.js";import{o as s}from"./if-defined-DLNkpkXv.js";import{r as m}from"./decorator-YNGFAeKI.js";import{c as u}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const f={title:"Components/Forms/Slider",component:"modus-wc-slider",args:{"custom-class":"",disabled:!1,label:"Label",name:"",required:!1,size:"md",value:!0},argTypes:{size:{control:{type:"select"},options:["sm","md","lg"]}},decorators:[m],parameters:{actions:{handles:["inputBlur","inputChange","inputFocus"]}}},r={render:e=>t`
      <modus-wc-slider
        custom-class=${s(e["custom-class"])}
        ?disabled=${e.disabled}
        input-id=${s(e["input-id"])}
        input-tab-index=${s(e["input-tab-index"])}
        label=${s(e.label)}
        max=${s(e.max)}
        min=${s(e.min)}
        name=${s(e.name)}
        ?required=${e.required}
        size=${s(e.size)}
        step=${s(e.step)}
        .value=${e.value}
      ></modus-wc-slider>
    `},i={render:e=>{if(!customElements.get("slider-shadow-host")){const l=u({componentTag:"modus-wc-slider",propsMapper:(n,d)=>{const a=d;a.customClass=n["custom-class"]||"",a.disabled=!!n.disabled,a.inputId=n["input-id"]??"",a.inputTabIndex=n["input-tab-index"]??0,a.label=n.label??"",a.max=n.max??100,a.min=n.min??0,a.name=n.name??"",a.required=!!n.required,a.size=n.size??"md",a.step=n.step??1,a.value=typeof n.value=="number"?n.value:0}});customElements.define("slider-shadow-host",l)}return t`<slider-shadow-host
      .props=${{...e}}
    ></slider-shadow-host>`}},o={parameters:{docs:{description:{story:`
#### Breaking Changes

  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled
  input model. See the Form Inputs [documentation](/docs/documentation-form-inputs--docs) for additional info and examples.
  - Property names have changed: \`max-value\` → \`max\`, \`min-value\` → \`min\`.

#### Prop Mapping

| 1.0 Prop    | 2.0 Prop     | Notes |
|-------------|--------------|-------|
| aria-label  | aria-label   |       |
| disabled    | disabled     |       |
| label       | label        |       |
| max-value   | max          |       |
| min-value   | min          |       |
| value       | value        |       |

#### Event Mapping

| 1.0 Event   | 2.0 Event   | Notes            |
|-------------|-------------|------------------|
| valueChange |             | Not carried over |
| valueInput  | inputChange |                  |
        `}},controls:{disable:!0},canvas:{disable:!0}},render:()=>t`<div></div>`};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-slider
        custom-class=\${ifDefined(args['custom-class'])}
        ?disabled=\${args.disabled}
        input-id=\${ifDefined(args['input-id'])}
        input-tab-index=\${ifDefined(args['input-tab-index'])}
        label=\${ifDefined(args.label)}
        max=\${ifDefined(args.max)}
        min=\${ifDefined(args.min)}
        name=\${ifDefined(args.name)}
        ?required=\${args.required}
        size=\${ifDefined(args.size)}
        step=\${ifDefined(args.step)}
        .value=\${args.value}
      ></modus-wc-slider>
    \`;
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for slider component
    if (!customElements.get('slider-shadow-host')) {
      const SliderShadowHost = createShadowHostClass<SliderArgs>({
        componentTag: 'modus-wc-slider',
        propsMapper: (v: SliderArgs, el: HTMLElement) => {
          const sliderEl = el as unknown as {
            customClass: string;
            disabled: boolean;
            inputId: string;
            inputTabIndex: number;
            label: string;
            max: number;
            min: number;
            name: string;
            required: boolean;
            size: string;
            step: number;
            value: number;
          };
          sliderEl.customClass = v['custom-class'] || '';
          sliderEl.disabled = Boolean(v.disabled);
          sliderEl.inputId = v['input-id'] ?? '';
          sliderEl.inputTabIndex = v['input-tab-index'] ?? 0;
          sliderEl.label = v.label ?? '';
          sliderEl.max = v.max ?? 100;
          sliderEl.min = v.min ?? 0;
          sliderEl.name = v.name ?? '';
          sliderEl.required = Boolean(v.required);
          sliderEl.size = v.size ?? 'md';
          sliderEl.step = v.step ?? 1;
          sliderEl.value = typeof v.value === 'number' ? v.value : 0;
        }
      });
      customElements.define('slider-shadow-host', SliderShadowHost);
    }
    return html\`<slider-shadow-host
      .props=\${{
      ...args
    }}
    ></slider-shadow-host>\`;
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
#### Breaking Changes

  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled
  input model. See the Form Inputs [documentation](/docs/documentation-form-inputs--docs) for additional info and examples.
  - Property names have changed: \\\`max-value\\\` → \\\`max\\\`, \\\`min-value\\\` → \\\`min\\\`.

#### Prop Mapping

| 1.0 Prop    | 2.0 Prop     | Notes |
|-------------|--------------|-------|
| aria-label  | aria-label   |       |
| disabled    | disabled     |       |
| label       | label        |       |
| max-value   | max          |       |
| min-value   | min          |       |
| value       | value        |       |

#### Event Mapping

| 1.0 Event   | 2.0 Event   | Notes            |
|-------------|-------------|------------------|
| valueChange |             | Not carried over |
| valueInput  | inputChange |                  |
        \`
      }
    },
    controls: {
      disable: true
    },
    canvas: {
      disable: true
    }
  },
  render: () => html\`<div></div>\`
}`,...o.parameters?.docs?.source}}};const g=["Default","ShadowDomParent","Migration"];export{r as Default,o as Migration,i as ShadowDomParent,g as __namedExportsOrder,f as default};
