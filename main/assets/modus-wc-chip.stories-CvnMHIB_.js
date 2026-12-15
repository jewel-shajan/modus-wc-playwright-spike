import{b as s}from"./iframe-BVrWL6_i.js";import{o as a}from"./if-defined-Bd62HY8L.js";import{r as u}from"./decorator-YNGFAeKI.js";import{c as v}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const z={title:"Components/Chip",component:"modus-wc-chip",args:{label:"Chip",multiline:!1,"show-remove":!0,shape:"rectangle",size:"md",variant:"filled"},argTypes:{shape:{control:{type:"select"},options:["rectangle","circle"]},size:{control:{type:"select"},options:["sm","md","lg"]},variant:{control:{type:"select"},options:["filled","outline"]}},decorators:[u],parameters:{actions:{handles:["chipClick","chipRemove"]}}},w={render:e=>s` <modus-wc-chip
      aria-label="Chip example"
      active=${a(e.active)}
      disabled=${a(e.disabled)}
      has-error=${a(e["has-error"])}
      label=${e.label}
      ?multiline=${!!e.multiline}
      shape=${e.shape}
      show-remove=${a(e["show-remove"])}
      size=${e.size}
      variant=${e.variant}
    />`},r={...w},o={render:e=>s`
<modus-wc-chip
  aria-label="Chip example"
  active=${a(e.active)}
  disabled=${a(e.disabled)}
  has-error=${a(e["has-error"])}
  label=${e.label}
  ?multiline=${!!e.multiline}
  shape=${e.shape}
  show-remove=${a(e["show-remove"])}
  size=${e.size}
  variant=${e.variant}
>
  <modus-wc-avatar
    img-src="https://i.pinimg.com/474x/73/54/79/7354794bf3873c3ef2666f778da4bcac.jpg"
    alt="sonic the hedgehog"
  ></modus-wc-avatar>
</modus-wc-chip>
    `},l={render:e=>s`
<modus-wc-chip
  aria-label="Chip example"
  active=${a(e.active)}
  disabled=${a(e.disabled)}
  has-error=${a(e["has-error"])}
  label=${e.label}
  ?multiline=${!!e.multiline}
  shape=${e.shape}
  show-remove=${a(e["show-remove"])}
  size=${e.size}
  variant=${e.variant}
>
  <modus-wc-icon name="check" size="xs"></modus-wc-icon>
</modus-wc-chip>
    `},t={args:{label:"This chip has a longer label that wraps across multiple lines when constrained.",multiline:!0,"show-remove":!1},render:e=>s`
<style>
  .multiline-chip {
    max-width: 12rem;
  }
</style>

<modus-wc-chip
  aria-label="Multiline chip example"
  active=${a(e.active)}
  custom-class="multiline-chip"
  disabled=${a(e.disabled)}
  has-error=${a(e["has-error"])}
  label=${e.label}
  ?multiline=${!!e.multiline}
  shape=${e.shape}
  show-remove=${a(e["show-remove"])}
  size=${e.size}
  variant=${e.variant}
></modus-wc-chip>
    `},c={render:e=>s`
<modus-wc-chip
  aria-label="Chip example"
  active=${a(e.active)}
  disabled=${a(e.disabled)}
  has-error=${a(e["has-error"])}
  ?multiline=${!!e.multiline}
  shape=${e.shape}
  size=${e.size}
  variant=${e.variant}
>
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
  Chip
</modus-wc-chip>

<modus-wc-chip
  aria-label="Chip example"
  active=${a(e.active)}
  disabled=${a(e.disabled)}
  has-error=${a(e["has-error"])}
  ?multiline=${!!e.multiline}
  shape=${e.shape}
  show-remove="true"
  size=${e.size}
  variant=${e.variant}
>
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
  Chip
</modus-wc-chip>

<modus-wc-chip
  aria-label="Chip example"
  active=${a(e.active)}
  disabled=${a(e.disabled)}
  has-error=${a(e["has-error"])}
  ?multiline=${!!e.multiline}
  shape=${e.shape}
  size=${e.size}
  variant=${e.variant}
>
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
  Chip
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
</modus-wc-chip>
    `},h={render:e=>{if(!customElements.get("chip-shadow-host")){const m=v({componentTag:"modus-wc-chip",propsMapper:(n,p)=>{const i=p;i.ariaLabel="Click me chip",i.active=!!n.active,i.shape=n.shape||"rectangle",i.size=n.size,i.variant=n.variant,i.customClass=n["custom-class"]||"",i.disabled=!!n.disabled,i.hasError=!!n["has-error"],i.label=n.label,i.multiline=!!n.multiline,i.showRemove=!!n["show-remove"]}});customElements.define("chip-shadow-host",m)}return s`<chip-shadow-host .props=${{...e}}></chip-shadow-host>`}},d={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - `chip-style` prop has been renamed to `variant` and values changed from `solid` to `filled`.\n  - `closeClick` event has been renamed to `chipRemove`.\n  - `show-close` prop has been renamed to `show-remove`.\n  - Size values have changed from verbose names (`medium`, `small`) to abbreviations (`md`, `sm`).\n\n#### Prop Mapping\n\n| 1.0 Prop       | 2.0 Prop    | Notes                                             |\n|----------------|-------------|---------------------------------------------------|\n| active         | active      |                                                   |\n| advanced-chip  |             | Not carried over                                  |\n| aria-label     | aria-label  |                                                   |\n| chip-id        |             | Not carried over                                  |\n| chip-style     | variant     | `solid` → `filled`, `outline` → `outline` |\n| disabled       | disabled    |                                                   |\n| has-error      | has-error   |                                                   |\n| image-url      |             | Not carried over, use slot instead                |\n| max-width      |             | Not carried over, use CSS instead                 |\n| show-checkmark |             | Not carried over, use slot instead                |\n| show-close     | show-remove |                                                   |\n| size           | size        | `medium` → `md`, `small` → `sm`           |\n| value          | label       |                                                   |\n|                | shape       | New in 2.0: `rectangle` (default), `circle` |\n\n#### Event Mapping\n\n| 1.0 Event   | 2.0 Event   | Notes |\n|-------------|-------------|-------|\n| chipClick  | chipClick  |       |\n| closeClick | chipRemove |       |\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>s`<div></div>`};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-chip
  aria-label="Chip example"
  active=\${ifDefined(args.active)}
  disabled=\${ifDefined(args.disabled)}
  has-error=\${ifDefined(args['has-error'])}
  label=\${args.label}
  ?multiline=\${Boolean(args.multiline)}
  shape=\${args.shape}
  show-remove=\${ifDefined(args['show-remove'])}
  size=\${args.size}
  variant=\${args.variant}
>
  <modus-wc-avatar
    img-src="https://i.pinimg.com/474x/73/54/79/7354794bf3873c3ef2666f778da4bcac.jpg"
    alt="sonic the hedgehog"
  ></modus-wc-avatar>
</modus-wc-chip>
    \`;
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-chip
  aria-label="Chip example"
  active=\${ifDefined(args.active)}
  disabled=\${ifDefined(args.disabled)}
  has-error=\${ifDefined(args['has-error'])}
  label=\${args.label}
  ?multiline=\${Boolean(args.multiline)}
  shape=\${args.shape}
  show-remove=\${ifDefined(args['show-remove'])}
  size=\${args.size}
  variant=\${args.variant}
>
  <modus-wc-icon name="check" size="xs"></modus-wc-icon>
</modus-wc-chip>
    \`;
  }
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'This chip has a longer label that wraps across multiple lines when constrained.',
    multiline: true,
    'show-remove': false
  },
  render: args => {
    // prettier-ignore
    return html\`
<style>
  .multiline-chip {
    max-width: 12rem;
  }
</style>

<modus-wc-chip
  aria-label="Multiline chip example"
  active=\${ifDefined(args.active)}
  custom-class="multiline-chip"
  disabled=\${ifDefined(args.disabled)}
  has-error=\${ifDefined(args['has-error'])}
  label=\${args.label}
  ?multiline=\${Boolean(args.multiline)}
  shape=\${args.shape}
  show-remove=\${ifDefined(args['show-remove'])}
  size=\${args.size}
  variant=\${args.variant}
></modus-wc-chip>
    \`;
  }
}`,...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
<modus-wc-chip
  aria-label="Chip example"
  active=\${ifDefined(args.active)}
  disabled=\${ifDefined(args.disabled)}
  has-error=\${ifDefined(args['has-error'])}
  ?multiline=\${Boolean(args.multiline)}
  shape=\${args.shape}
  size=\${args.size}
  variant=\${args.variant}
>
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
  Chip
</modus-wc-chip>

<modus-wc-chip
  aria-label="Chip example"
  active=\${ifDefined(args.active)}
  disabled=\${ifDefined(args.disabled)}
  has-error=\${ifDefined(args['has-error'])}
  ?multiline=\${Boolean(args.multiline)}
  shape=\${args.shape}
  show-remove="true"
  size=\${args.size}
  variant=\${args.variant}
>
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
  Chip
</modus-wc-chip>

<modus-wc-chip
  aria-label="Chip example"
  active=\${ifDefined(args.active)}
  disabled=\${ifDefined(args.disabled)}
  has-error=\${ifDefined(args['has-error'])}
  ?multiline=\${Boolean(args.multiline)}
  shape=\${args.shape}
  size=\${args.size}
  variant=\${args.variant}
>
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
  Chip
  <modus-wc-icon name="heart" size="xs"></modus-wc-icon>
</modus-wc-chip>
    \`;
  }
}`,...c.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Create a unique shadow host for chip component
    if (!customElements.get('chip-shadow-host')) {
      const ChipShadowHost = createShadowHostClass<ChipArgs>({
        componentTag: 'modus-wc-chip',
        propsMapper: (v: ChipArgs, el: HTMLElement) => {
          const chipEl = el as unknown as {
            ariaLabel: string;
            active: boolean;
            customClass: string;
            disabled: boolean;
            hasError: boolean;
            label: string;
            multiline: boolean;
            shape: string;
            showRemove: boolean;
            size: string;
            variant: string;
          };
          chipEl.ariaLabel = 'Click me chip';
          chipEl.active = Boolean(v.active);
          chipEl.shape = v.shape || 'rectangle';
          chipEl.size = v.size;
          chipEl.variant = v.variant;
          chipEl.customClass = v['custom-class'] || '';
          chipEl.disabled = Boolean(v.disabled);
          chipEl.hasError = Boolean(v['has-error']);
          chipEl.label = v.label;
          chipEl.multiline = Boolean(v.multiline);
          chipEl.showRemove = Boolean(v['show-remove']);
        }
      });
      customElements.define('chip-shadow-host', ChipShadowHost);
    }
    return html\`<chip-shadow-host .props=\${{
      ...args
    }}></chip-shadow-host>\`;
  }
}`,...h.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{\n  parameters: {\n    docs: {\n      description: {\n        story: `\n#### Breaking Changes\n\n  - \\`chip-style\\` prop has been renamed to \\`variant\\` and values changed from \\`solid\\` to \\`filled\\`.\n  - \\`closeClick\\` event has been renamed to \\`chipRemove\\`.\n  - \\`show-close\\` prop has been renamed to \\`show-remove\\`.\n  - Size values have changed from verbose names (\\`medium\\`, \\`small\\`) to abbreviations (\\`md\\`, \\`sm\\`).\n\n#### Prop Mapping\n\n| 1.0 Prop       | 2.0 Prop    | Notes                                             |\n|----------------|-------------|---------------------------------------------------|\n| active         | active      |                                                   |\n| advanced-chip  |             | Not carried over                                  |\n| aria-label     | aria-label  |                                                   |\n| chip-id        |             | Not carried over                                  |\n| chip-style     | variant     | \\`solid\\` → \\`filled\\`, \\`outline\\` → \\`outline\\` |\n| disabled       | disabled    |                                                   |\n| has-error      | has-error   |                                                   |\n| image-url      |             | Not carried over, use slot instead                |\n| max-width      |             | Not carried over, use CSS instead                 |\n| show-checkmark |             | Not carried over, use slot instead                |\n| show-close     | show-remove |                                                   |\n| size           | size        | \\`medium\\` → \\`md\\`, \\`small\\` → \\`sm\\`           |\n| value          | label       |                                                   |\n|                | shape       | New in 2.0: \\`rectangle\\` (default), \\`circle\\` |\n\n#### Event Mapping\n\n| 1.0 Event   | 2.0 Event   | Notes |\n|-------------|-------------|-------|\n| chipClick  | chipClick  |       |\n| closeClick | chipRemove |       |\n        `\n      }\n    },\n    controls: {\n      disable: true\n    },\n    canvas: {\n      disable: true\n    }\n  },\n  render: () => html`<div></div>`\n}",...d.parameters?.docs?.source}}};const x=["Default","AvatarChip","CheckIconChip","Multiline","Composable","ShadowDomParent","Migration"];export{o as AvatarChip,l as CheckIconChip,c as Composable,r as Default,d as Migration,t as Multiline,h as ShadowDomParent,x as __namedExportsOrder,z as default};
