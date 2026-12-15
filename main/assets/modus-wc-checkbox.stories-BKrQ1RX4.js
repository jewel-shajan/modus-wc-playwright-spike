import{b as r}from"./iframe-BVrWL6_i.js";import{o as a}from"./if-defined-Bd62HY8L.js";import{r as l}from"./decorator-YNGFAeKI.js";import{c as m}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const k={title:"Components/Forms/Checkbox",component:"modus-wc-checkbox",args:{"custom-class":"",disabled:!1,indeterminate:!1,label:"Label",name:"",required:!1,size:"md",value:!0},argTypes:{size:{control:{type:"select"},options:["sm","md","lg"]}},decorators:[l],parameters:{actions:{handles:["inputBlur","inputChange","inputFocus"]}}},t={render:e=>r`
      <modus-wc-checkbox
        custom-class=${a(e["custom-class"])}
        ?disabled=${e.disabled}
        .indeterminate=${e.indeterminate}
        input-id=${a(e["input-id"])}
        input-tab-index=${a(e["input-tab-index"])}
        label=${a(e.label)}
        name=${a(e.name)}
        ?required=${e.required}
        size=${a(e.size)}
        .value=${e.value}
      ></modus-wc-checkbox>
    `},s={render:e=>{if(!customElements.get("checkbox-shadow-host")){const c=m({componentTag:"modus-wc-checkbox",propsMapper:(n,d)=>{const o=d;o.customClass=n["custom-class"]||"",o.disabled=!!n.disabled,o.indeterminate=!!n.indeterminate,o.inputId=n["input-id"]??"",o.inputTabIndex=n["input-tab-index"]??0,o.label=n.label??"",o.name=n.name??"",o.required=!!n.required,o.size=n.size??"",o.value=!!n.value}});customElements.define("checkbox-shadow-host",c)}return r`<checkbox-shadow-host
      .props=${{...e}}
    ></checkbox-shadow-host>`}},i={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled\n  input model. See the Form Inputs [documentation]([Angular](?path=/docs/documentation-form-inputs--docs) for\n  additional info and examples.\n  - The `checked` prop is now `value` in 2.0.\n  - The `checkboxClick` event is now `inputChange` in 2.0.\n  - Size values have changed from verbose names (`small`, `medium`) to abbreviations (`sm`, `md`, `lg`).\n\n#### Prop Mapping\n\n| 1.0 Prop         | 2.0 Prop      | Notes                                   |\n|------------------|---------------|-----------------------------------------|\n| aria-label       | aria-label    |                                         |\n| checked          | value         |                                         |\n| disabled         | disabled      |                                         |\n| indeterminate    | indeterminate |                                         |\n| label            | label         |                                         |\n| size             | size          | `small` → `sm`, `medium` → `md` |\n| stop-propagation |               | Not carried over                        |\n\n#### Event Mapping\n\n| 1.0 Event     | 2.0 Event   | Notes                                                 |\n|---------------|-------------|-------------------------------------------------------|\n| checkboxClick | inputChange | Event now emits `InputEvent` instead of `boolean` |\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>r`<div></div>`};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-checkbox
        custom-class=\${ifDefined(args['custom-class'])}
        ?disabled=\${args.disabled}
        .indeterminate=\${args.indeterminate}
        input-id=\${ifDefined(args['input-id'])}
        input-tab-index=\${ifDefined(args['input-tab-index'])}
        label=\${ifDefined(args.label)}
        name=\${ifDefined(args.name)}
        ?required=\${args.required}
        size=\${ifDefined(args.size)}
        .value=\${args.value}
      ></modus-wc-checkbox>
    \`;
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for checkbox component
    if (!customElements.get('checkbox-shadow-host')) {
      const CheckboxShadowHost = createShadowHostClass<CheckboxArgs>({
        componentTag: 'modus-wc-checkbox',
        propsMapper: (v: CheckboxArgs, el: HTMLElement) => {
          const checkboxEl = el as unknown as {
            customClass: string;
            disabled: boolean;
            indeterminate: boolean;
            inputId: string;
            inputTabIndex: number;
            label: string;
            name: string;
            required: boolean;
            size: string;
            value: boolean;
          };
          checkboxEl.customClass = v['custom-class'] || '';
          checkboxEl.disabled = Boolean(v.disabled);
          checkboxEl.indeterminate = Boolean(v.indeterminate);
          checkboxEl.inputId = v['input-id'] ?? '';
          checkboxEl.inputTabIndex = v['input-tab-index'] ?? 0;
          checkboxEl.label = v.label ?? '';
          checkboxEl.name = v.name ?? '';
          checkboxEl.required = Boolean(v.required);
          checkboxEl.size = v.size ?? '';
          checkboxEl.value = Boolean(v.value);
        }
      });
      customElements.define('checkbox-shadow-host', CheckboxShadowHost);
    }
    return html\`<checkbox-shadow-host
      .props=\${{
      ...args
    }}
    ></checkbox-shadow-host>\`;
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
#### Breaking Changes

  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled
  input model. See the Form Inputs [documentation]([Angular](?path=/docs/documentation-form-inputs--docs) for
  additional info and examples.
  - The \\\`checked\\\` prop is now \\\`value\\\` in 2.0.
  - The \\\`checkboxClick\\\` event is now \\\`inputChange\\\` in 2.0.
  - Size values have changed from verbose names (\\\`small\\\`, \\\`medium\\\`) to abbreviations (\\\`sm\\\`, \\\`md\\\`, \\\`lg\\\`).

#### Prop Mapping

| 1.0 Prop         | 2.0 Prop      | Notes                                   |
|------------------|---------------|-----------------------------------------|
| aria-label       | aria-label    |                                         |
| checked          | value         |                                         |
| disabled         | disabled      |                                         |
| indeterminate    | indeterminate |                                         |
| label            | label         |                                         |
| size             | size          | \\\`small\\\` → \\\`sm\\\`, \\\`medium\\\` → \\\`md\\\` |
| stop-propagation |               | Not carried over                        |

#### Event Mapping

| 1.0 Event     | 2.0 Event   | Notes                                                 |
|---------------|-------------|-------------------------------------------------------|
| checkboxClick | inputChange | Event now emits \\\`InputEvent\\\` instead of \\\`boolean\\\` |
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
}`,...i.parameters?.docs?.source}}};const g=["Default","ShadowDomParent","Migration"];export{t as Default,i as Migration,s as ShadowDomParent,g as __namedExportsOrder,k as default};
