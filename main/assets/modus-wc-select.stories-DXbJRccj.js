import{b as i}from"./iframe-BVrWL6_i.js";import{o}from"./if-defined-Bd62HY8L.js";import{r as h}from"./decorator-YNGFAeKI.js";import{c as v}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";var c=Object.freeze,f=Object.defineProperty,m=(e,d)=>c(f(e,"raw",{value:c(e.slice())})),p,u;const g=[{label:"Select an option",value:"",hidden:!0},{label:"Option 1",value:"1"},{label:"Option 2",value:"2"},{label:"Option 3",value:"3"}],x={title:"Components/Forms/Select",component:"modus-wc-select",args:{bordered:!0,disabled:!1,label:"Label",options:g,size:"md",value:""},argTypes:{feedback:{description:"Feedback prop for input components",table:{type:{detail:`
            Interface: IInputFeedbackProp
            Properties:
            - level ('error' | 'info' | 'success' | 'warning'): The feedback level
            - message (string, optional): The feedback message
          `}}},"input-aria-invalid":{control:{type:"select"},options:["true","false"]},options:{description:"Array of option objects for the select dropdown",table:{type:{detail:`
            Interface: ISelectOption
            Properties:
            - disabled (boolean, optional): Whether the option is disabled and cannot be selected
            - hidden (boolean, optional): Whether the option is hidden from the dropdown list
            - label (string): Display text for the option
            - value (string): The value of the option
          `}}},size:{control:{type:"select"},options:["xs","sm","md","lg","xl"]}},decorators:[h],parameters:{actions:{handles:["inputBlur","inputChange","inputFocus"]}}},a={render:e=>i(p||(p=m([`
    <modus-wc-select
      ?bordered=`,`
      custom-class=`,`
      ?disabled=`,`
      .feedback=`,`
      input-aria-invalid=`,`
      input-id=`,`
      input-tab-index=`,`
      label=`,`
      name=`,`
      .options=`,`
      ?required=`,`
      size=`,`
      .value=`,`
    ></modus-wc-select>
    <script>
      {
        const options = [
          { label: 'Select an option', value: '', hidden: true },
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
          { label: 'Option 3', value: '3' },
        ];
        // Adding this block to show how to set options via JS
        // const select = document.querySelector('modus-wc-select');
        // select.options = options;
      }
    <\/script>
  `])),e.bordered,o(e["custom-class"]),e.disabled,e.feedback,o(e["input-aria-invalid"]),o(e["input-id"]),o(e["input-tab-index"]),o(e.label),o(e.name),e.options,e.required,o(e.size),e.value)},w={level:"error",message:"Value is required."},s={render:e=>i(u||(u=m([`
    <modus-wc-select
      .feedback=`,`
      id="error-select"
      label=`,`
      .options=`,`
      ?required=`,`
      .value=`,`
    ></modus-wc-select>
    <script>
      // Adding this block to show how to set feedback via JS
      // const select = document.getElementById('error-select');
      // select.feedback = { level: 'error', message: 'Value is required.' };
    <\/script>
  `])),w,o(e.label),[],!0,e.value)},r={render:e=>{if(!customElements.get("select-shadow-host")){const d=v({componentTag:"modus-wc-select",propsMapper:(n,b)=>{const t=b;t.bordered=!!n.bordered,t.customClass=n["custom-class"]||"",t.disabled=!!n.disabled,t.inputId=n["input-id"]||"",t.inputTabIndex=n["input-tab-index"]||0,t.label=n.label||"",t.name=n.name||"",t.options=n.options,t.required=!!n.required,t.size=n.size||"md",t.value=n.value}});customElements.define("select-shadow-host",d)}return i`<select-shadow-host
      .props=${{...e}}
    ></select-shadow-host>`}},l={parameters:{docs:{description:{story:`
#### Breaking Changes

  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled
  input model. See the Form Inputs [documentation](/docs/documentation-form-inputs--docs) for
  additional info and examples.
  - The options format has changed to use a standardized \`ISelectOption\` object array.
  - Size values have changed from verbose names (\`medium\`, \`large\`) to abbreviations (\`sm\`, \`md\`, \`lg\`).

#### Prop Mapping

| 1.0 Prop              | 2.0 Prop            | Notes                                                |
|-----------------------|---------------------|------------------------------------------------------|
| aria-label            | aria-label          |                                                      |
| disabled              | disabled            |                                                      |
| error-text            | feedback.message    | Use \`feedback\` level                               |
| helper-text           |                     | Not carried over                                     |
| label                 | label               |                                                      |
| options               | options             | Format changed to require array of \`ISelectOption\` objects |
| options-display-prop  |                     | Not carried over                                     |
| placeholder           |                     | Not carried over                                     |
| required              | required            |                                                      |
| size                  | size                | \`medium\` → \`md\`, \`large\` → \`lg\`              |
| valid-text            | feedback.message    | Use \`feedback\` level                               |
| value                 | value               |                                                      |

#### Event Mapping

| 1.0 Event    | 2.0 Event   | Notes            |
|--------------|-------------|------------------|
| valueChange  | inputChange |                  |
| inputBlur    | inputBlur   |                  |
        `}},controls:{disable:!0},canvas:{disable:!0}},render:()=>i`<div></div>`};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <modus-wc-select
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      ?disabled=\${args.disabled}
      .feedback=\${args.feedback}
      input-aria-invalid=\${ifDefined(args['input-aria-invalid'])}
      input-id=\${ifDefined(args['input-id'])}
      input-tab-index=\${ifDefined(args['input-tab-index'])}
      label=\${ifDefined(args.label)}
      name=\${ifDefined(args.name)}
      .options=\${args.options}
      ?required=\${args.required}
      size=\${ifDefined(args.size)}
      .value=\${args.value}
    ></modus-wc-select>
    <script>
      {
        const options = [
          { label: 'Select an option', value: '', hidden: true },
          { label: 'Option 1', value: '1' },
          { label: 'Option 2', value: '2' },
          { label: 'Option 3', value: '3' },
        ];
        // Adding this block to show how to set options via JS
        // const select = document.querySelector('modus-wc-select');
        // select.options = options;
      }
    <\/script>
  \`
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => html\`
    <modus-wc-select
      .feedback=\${errorFeedback}
      id="error-select"
      label=\${ifDefined(args.label)}
      .options=\${[]}
      ?required=\${true}
      .value=\${args.value}
    ></modus-wc-select>
    <script>
      // Adding this block to show how to set feedback via JS
      // const select = document.getElementById('error-select');
      // select.feedback = { level: 'error', message: 'Value is required.' };
    <\/script>
  \`
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for select component
    if (!customElements.get('select-shadow-host')) {
      const SelectShadowHost = createShadowHostClass<SelectArgs>({
        componentTag: 'modus-wc-select',
        propsMapper: (v: SelectArgs, el: HTMLElement) => {
          const selectEl = el as unknown as {
            bordered: boolean;
            customClass: string;
            disabled: boolean;
            feedback: IInputFeedbackProp;
            inputId: string;
            inputTabIndex: number;
            label: string;
            name: string;
            options: ISelectOption[];
            required: boolean;
            size: string;
            value: string;
          };
          selectEl.bordered = Boolean(v.bordered);
          selectEl.customClass = v['custom-class'] || '';
          selectEl.disabled = Boolean(v.disabled);
          selectEl.inputId = v['input-id'] || '';
          selectEl.inputTabIndex = v['input-tab-index'] || 0;
          selectEl.label = v.label || '';
          selectEl.name = v.name || '';
          selectEl.options = v.options;
          selectEl.required = Boolean(v.required);
          selectEl.size = v.size || 'md';
          selectEl.value = v.value;
        }
      });
      customElements.define('select-shadow-host', SelectShadowHost);
    }
    return html\`<select-shadow-host
      .props=\${{
      ...args
    }}
    ></select-shadow-host>\`;
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
#### Breaking Changes

  - In 1.0 input state was maintained by the component. 2.0 components encourage users to follow a controlled
  input model. See the Form Inputs [documentation](/docs/documentation-form-inputs--docs) for
  additional info and examples.
  - The options format has changed to use a standardized \\\`ISelectOption\\\` object array.
  - Size values have changed from verbose names (\\\`medium\\\`, \\\`large\\\`) to abbreviations (\\\`sm\\\`, \\\`md\\\`, \\\`lg\\\`).

#### Prop Mapping

| 1.0 Prop              | 2.0 Prop            | Notes                                                |
|-----------------------|---------------------|------------------------------------------------------|
| aria-label            | aria-label          |                                                      |
| disabled              | disabled            |                                                      |
| error-text            | feedback.message    | Use \\\`feedback\\\` level                               |
| helper-text           |                     | Not carried over                                     |
| label                 | label               |                                                      |
| options               | options             | Format changed to require array of \\\`ISelectOption\\\` objects |
| options-display-prop  |                     | Not carried over                                     |
| placeholder           |                     | Not carried over                                     |
| required              | required            |                                                      |
| size                  | size                | \\\`medium\\\` → \\\`md\\\`, \\\`large\\\` → \\\`lg\\\`              |
| valid-text            | feedback.message    | Use \\\`feedback\\\` level                               |
| value                 | value               |                                                      |

#### Event Mapping

| 1.0 Event    | 2.0 Event   | Notes            |
|--------------|-------------|------------------|
| valueChange  | inputChange |                  |
| inputBlur    | inputBlur   |                  |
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
}`,...l.parameters?.docs?.source}}};const y=["Default","WithErrorFeedback","ShadowDomParent","Migration"];export{a as Default,l as Migration,r as ShadowDomParent,s as WithErrorFeedback,y as __namedExportsOrder,x as default};
