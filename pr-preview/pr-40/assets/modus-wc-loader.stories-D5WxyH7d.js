import{b as r}from"./iframe-Dpebou7o.js";import{o as s}from"./if-defined-DLNkpkXv.js";import{c as w}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const z={title:"Components/Loader",component:"modus-wc-loader",args:{color:"primary","custom-class":"",size:"md",variant:"spinner"},argTypes:{color:{control:{type:"select"},options:["primary","secondary","accent","neutral","info","success","warning","error"]},size:{control:{type:"select"},options:["xs","sm","md","lg"]},variant:{control:{type:"select"},options:["ball","bars","dots","infinity","ring","spinner"]}}},n={render:e=>r`
      <modus-wc-loader
        aria-label="Loading spinner"
        color="${e.color}"
        custom-class="${s(e["custom-class"])}"
        size="${e.size}"
        variant="${e.variant}"
      ></modus-wc-loader>
    `},t={render:e=>r`
      <modus-wc-loader
        aria-label="Loading ball"
        color="${e.color}"
        custom-class="${s(e["custom-class"])}"
        size="md"
        variant="ball"
      ></modus-wc-loader>
    `},d={render:e=>r`
      <modus-wc-loader
        aria-label="Loading bars"
        color="${e.color}"
        custom-class="${s(e["custom-class"])}"
        size="md"
        variant="bars"
      ></modus-wc-loader>
    `},c={render:e=>r`
      <modus-wc-loader
        aria-label="Loading dots"
        color="${e.color}"
        custom-class="${s(e["custom-class"])}"
        size="md"
        variant="dots"
      ></modus-wc-loader>
    `},l={render:e=>r`
      <modus-wc-loader
        aria-label="Loading infinity symbol"
        color="${e.color}"
        custom-class="${s(e["custom-class"])}"
        size="md"
        variant="infinity"
      ></modus-wc-loader>
    `},i={render:e=>r`
      <modus-wc-loader
        aria-label="Loading ring"
        color="${e.color}"
        custom-class="${s(e["custom-class"])}"
        size="md"
        variant="ring"
      ></modus-wc-loader>
    `},m={render:e=>{if(!customElements.get("loader-shadow-host")){const p=w({componentTag:"modus-wc-loader",propsMapper:(o,g)=>{const a=g;a.color=o.color,a.customClass=o["custom-class"]||"",a.size=o.size,a.variant=o.variant}});customElements.define("loader-shadow-host",p)}return r`<loader-shadow-host
      .props=${{...e}}
    ></loader-shadow-host>`}},u={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - **Color value changes**: `dark` and `tertiary` values from 1.0 have been removed.\n  1.0 value `danger` has been renamed to `error` in 2.0. Values `accent`, `info`, and `neutral` are new options in 2.0.\n  - In 1.0 `size` used direct CSS size value strings (e.g., `'12rem'`). In 2.0 `size` is now defined by predefined values (`xs`, `sm`, `md`, `lg`), and CSS can be used for custom sizes.\n  - Added new `variant` prop to specify the loader type in 2.0.\n\n#### Prop Mapping\n\n| 1.0 Prop | 2.0 Prop | Notes                                                                                                  |\n|----------|----------|--------------------------------------------------------------------------------------------------------|\n| color    | color    | `dark` and `tertiary` from version 1.0 have been removed, `danger` has been renamed to `error` |\n| size     | size     | Now uses predefined sizes (`xs`, `sm`, `md`, `lg`), use CSS for custom sizes.                  |\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>r`<div></div>`};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-loader
        aria-label="Loading spinner"
        color="\${args.color}"
        custom-class="\${ifDefined(args['custom-class'])}"
        size="\${args.size}"
        variant="\${args.variant}"
      ></modus-wc-loader>
    \`;
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-loader
        aria-label="Loading ball"
        color="\${args.color}"
        custom-class="\${ifDefined(args['custom-class'])}"
        size="md"
        variant="ball"
      ></modus-wc-loader>
    \`;
  }
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-loader
        aria-label="Loading bars"
        color="\${args.color}"
        custom-class="\${ifDefined(args['custom-class'])}"
        size="md"
        variant="bars"
      ></modus-wc-loader>
    \`;
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-loader
        aria-label="Loading dots"
        color="\${args.color}"
        custom-class="\${ifDefined(args['custom-class'])}"
        size="md"
        variant="dots"
      ></modus-wc-loader>
    \`;
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-loader
        aria-label="Loading infinity symbol"
        color="\${args.color}"
        custom-class="\${ifDefined(args['custom-class'])}"
        size="md"
        variant="infinity"
      ></modus-wc-loader>
    \`;
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-loader
        aria-label="Loading ring"
        color="\${args.color}"
        custom-class="\${ifDefined(args['custom-class'])}"
        size="md"
        variant="ring"
      ></modus-wc-loader>
    \`;
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('loader-shadow-host')) {
      const LoaderShadowHost = createShadowHostClass<LoaderArgs>({
        componentTag: 'modus-wc-loader',
        propsMapper: (v: LoaderArgs, el: HTMLElement) => {
          const loaderEl = el as unknown as {
            color: string;
            customClass: string;
            size: string;
            variant: string;
          };
          loaderEl.color = v.color;
          loaderEl.customClass = v['custom-class'] || '';
          loaderEl.size = v.size;
          loaderEl.variant = v.variant;
        }
      });
      customElements.define('loader-shadow-host', LoaderShadowHost);
    }
    return html\`<loader-shadow-host
      .props=\${{
      ...args
    }}
    ></loader-shadow-host>\`;
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"{\n  parameters: {\n    docs: {\n      description: {\n        story: `\n#### Breaking Changes\n\n  - **Color value changes**: \\`dark\\` and \\`tertiary\\` values from 1.0 have been removed.\n  1.0 value \\`danger\\` has been renamed to \\`error\\` in 2.0. Values \\`accent\\`, \\`info\\`, and \\`neutral\\` are new options in 2.0.\n  - In 1.0 \\`size\\` used direct CSS size value strings (e.g., \\`'12rem'\\`). In 2.0 \\`size\\` is now defined by predefined values (\\`xs\\`, \\`sm\\`, \\`md\\`, \\`lg\\`), and CSS can be used for custom sizes.\n  - Added new \\`variant\\` prop to specify the loader type in 2.0.\n\n#### Prop Mapping\n\n| 1.0 Prop | 2.0 Prop | Notes                                                                                                  |\n|----------|----------|--------------------------------------------------------------------------------------------------------|\n| color    | color    | \\`dark\\` and \\`tertiary\\` from version 1.0 have been removed, \\`danger\\` has been renamed to \\`error\\` |\n| size     | size     | Now uses predefined sizes (\\`xs\\`, \\`sm\\`, \\`md\\`, \\`lg\\`), use CSS for custom sizes.                  |\n        `\n      }\n    },\n    // To hide the actual story rendering and only show docs:\n    controls: {\n      disable: true\n    },\n    canvas: {\n      disable: true\n    }\n  },\n  // Simple render function or leave it empty\n  render: () => html`<div></div>`\n}",...u.parameters?.docs?.source}}};const y=["Default","Ball","Bars","Dots","Infinity","Ring","ShadowDomParent","Migration"];export{t as Ball,d as Bars,n as Default,c as Dots,l as Infinity,u as Migration,i as Ring,m as ShadowDomParent,y as __namedExportsOrder,z as default};
