import{b as n}from"./iframe-BVrWL6_i.js";import{o as s}from"./if-defined-Bd62HY8L.js";import{r as h}from"./decorator-YNGFAeKI.js";import{c as v}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const I=`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    label="Tree Item"
    size="md"
    value="treeItem"
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
`,S=`
<modus-wc-tree-menu>
  <modus-wc-tree-item label="Tree Item" size="md" value="treeItem">
    <modus-wc-icon slot="start" name="alert" size="sm"></modus-wc-icon>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
`,g=`
<modus-wc-tree-menu>
  <modus-wc-tree-item label="Tree Item" value="treeItem">
    <modus-wc-icon slot="start" name="folder" size="sm"></modus-wc-icon>
    <modus-wc-dropdown-menu
      slot="end"
      button-variant="borderless"
      button-size="sm"
      button-shape="circle"
      button-aria-label="More options"
    >
      <modus-wc-icon slot="button" decorative name="more_vertical" size="sm"></modus-wc-icon>
      <modus-wc-menu-item slot="menu" label="Rename" value="rename"></modus-wc-menu-item>
      <modus-wc-menu-item slot="menu" label="Duplicate" value="duplicate"></modus-wc-menu-item>
      <modus-wc-menu-item slot="menu" label="Delete" value="delete"></modus-wc-menu-item>
    </modus-wc-dropdown-menu>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
`,$=`
<modus-wc-tree-menu size="sm">
  <modus-wc-tree-item label="Tree Item" value="treeItem">
    <modus-wc-icon slot="start" name="search"></modus-wc-icon>
    <div slot="end" style="display: flex; align-items: center;">
      <div
        style="width: 1px; background: currentColor; opacity: 0.3; margin-inline-end: 4px; align-self: stretch;"
      ></div>
      <modus-wc-button variant="borderless" size="sm" aria-label="Open folder">
        <modus-wc-icon name="folder_closed" size="sm"></modus-wc-icon>
        <modus-wc-icon name="chevron_right" size="sm"></modus-wc-icon>
      </modus-wc-button>
    </div>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
`,f=`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    checkbox="true"
    label="Tree Item"
    value="treeItem"
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
`,z=`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    label="Tree Item"
    tooltip-content="Tooltip content"
    value="treeItem"
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
`,x=`
<tree-item-shadow-host></tree-item-shadow-host>
<script>
  // Register once — see Storybook story implementation for the full shadow-host class.
  const host = document.querySelector('tree-item-shadow-host');
  host.props = {
    label: 'Tree Item',
    size: 'md',
    value: 'treeItem',
  };
<\/script>
`,W={title:"Components/Tree Item",component:"modus-wc-tree-item",args:{label:"Tree Item",size:"md",value:"treeItem"},argTypes:{size:{control:{type:"select"},options:["sm","md","lg"]},"tooltip-position":{control:{type:"select"},options:["auto","top","right","bottom","left"]}},decorators:[h],parameters:{actions:{handles:["itemSelect"]}}},C={parameters:{docs:{source:{code:I}}},render:e=>n`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    ?bordered=${e.bordered}
    ?block-expand=${e["block-expand"]}
    ?checkbox=${e.checkbox}
    custom-class=${s(e["custom-class"])}
    ?disabled=${e.disabled}
    ?focused=${e.focused}
    label=${e.label}
    ?selected=${e.selected}
    size=${e.size}
    sub-label=${s(e["sub-label"])}
    tooltip-content=${s(e["tooltip-content"])}
    tooltip-position=${s(e["tooltip-position"])}
    value=${e.value}
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
    `},c={...C},a={parameters:{docs:{source:{code:S}}},render:e=>n`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    ?bordered=${e.bordered}
    ?disabled=${e.disabled}
    label=${e.label}
    ?selected=${e.selected}
    size=${e.size}
    value=${e.value}
  >
    <modus-wc-icon slot="start" name="alert" size="sm"></modus-wc-icon>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
    `},l={parameters:{docs:{source:{code:g}}},render:e=>n`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    label=${e.label}
    value=${e.value}
  >
    <modus-wc-dropdown-menu
      slot="end"
      button-variant="borderless"
      button-size="sm"
      button-shape="circle"
      button-aria-label="More options"
    >
        <div slot="button">
          <modus-wc-icon name="more_vertical" size="sm"></modus-wc-icon>
        </div>
     <div slot="menu">
        <modus-wc-menu-item label="Rename" value="rename"></modus-wc-menu-item>
        <modus-wc-menu-item label="Duplicate" value="duplicate"></modus-wc-menu-item>
        <modus-wc-menu-item label="Delete" value="delete"></modus-wc-menu-item>
      </div>
    </modus-wc-dropdown-menu>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
    `},u={parameters:{docs:{source:{code:$}}},render:e=>n`
<modus-wc-tree-menu size="sm">
  <modus-wc-tree-item
    label=${e.label}
    value=${e.value}
  >
    <modus-wc-icon slot="start" name="search"></modus-wc-icon>
    <div slot="end" style="display: flex; align-items: center;">
      <div
        style="width: 1px; background: currentColor; opacity: 0.3; margin-inline-end: 4px; align-self: stretch;"
      ></div>
      <modus-wc-button
        variant="borderless"
        size="sm"
        aria-label="Open folder"
      >
        <modus-wc-icon name="folder_closed" size="sm"></modus-wc-icon>
        <modus-wc-icon name="chevron_right" size="sm"></modus-wc-icon>
      </modus-wc-button>
    </div>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
    `},d={args:{checkbox:!0},parameters:{docs:{source:{code:f}}},render:e=>n`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    ?checkbox=${e.checkbox}
    label=${e.label}
    value=${e.value}
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
    `},i={args:{"tooltip-content":"Tooltip content"},parameters:{docs:{source:{code:z}}},render:e=>n`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    label=${e.label}
    tooltip-content=${s(e["tooltip-content"])}
    value=${e.value}
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
    `},w={parameters:{docs:{source:{code:x}}},render:e=>{if(!customElements.get("tree-item-shadow-host")){const p=v({componentTag:"modus-wc-tree-menu",propsMapper:(t,r)=>{const b=r;b.ariaLabel="Shadow DOM Tree Menu";let m=r.querySelector("modus-wc-tree-item");m||(m=document.createElement("modus-wc-tree-item"),r.innerHTML="",r.appendChild(m));const o=m;o.bordered=!!t.bordered,o.blockExpand=!!t["block-expand"],o.checkbox=!!t.checkbox,o.customClass=t["custom-class"]||"",o.disabled=!!t.disabled,o.focused=!!t.focused,o.hasSubmenu=!!t["has-submenu"],o.label=t.label,o.selected=!!t.selected,o.size=t.size||"md",o.subLabel=t["sub-label"]||"",o.tooltipContent=t["tooltip-content"]||"",o.tooltipPosition=t["tooltip-position"]||"auto",o.value=t.value}});customElements.define("tree-item-shadow-host",p)}return n`<tree-item-shadow-host
      .props=${{...e}}
    ></tree-item-shadow-host>`}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...c.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: treeItemWithStartSlotSourceCode
      }
    }
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    ?bordered=\${args.bordered}
    ?disabled=\${args.disabled}
    label=\${args.label}
    ?selected=\${args.selected}
    size=\${args.size}
    value=\${args.value}
  >
    <modus-wc-icon slot="start" name="alert" size="sm"></modus-wc-icon>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
    \`;
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: treeItemWithEndSlotSourceCode
      }
    }
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    label=\${args.label}
    value=\${args.value}
  >
    <modus-wc-dropdown-menu
      slot="end"
      button-variant="borderless"
      button-size="sm"
      button-shape="circle"
      button-aria-label="More options"
    >
        <div slot="button">
          <modus-wc-icon name="more_vertical" size="sm"></modus-wc-icon>
        </div>
     <div slot="menu">
        <modus-wc-menu-item label="Rename" value="rename"></modus-wc-menu-item>
        <modus-wc-menu-item label="Duplicate" value="duplicate"></modus-wc-menu-item>
        <modus-wc-menu-item label="Delete" value="delete"></modus-wc-menu-item>
      </div>
    </modus-wc-dropdown-menu>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
    \`;
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: treeItemCustomSourceCode
      }
    }
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-tree-menu size="sm">
  <modus-wc-tree-item
    label=\${args.label}
    value=\${args.value}
  >
    <modus-wc-icon slot="start" name="search"></modus-wc-icon>
    <div slot="end" style="display: flex; align-items: center;">
      <div
        style="width: 1px; background: currentColor; opacity: 0.3; margin-inline-end: 4px; align-self: stretch;"
      ></div>
      <modus-wc-button
        variant="borderless"
        size="sm"
        aria-label="Open folder"
      >
        <modus-wc-icon name="folder_closed" size="sm"></modus-wc-icon>
        <modus-wc-icon name="chevron_right" size="sm"></modus-wc-icon>
      </modus-wc-button>
    </div>
  </modus-wc-tree-item>
</modus-wc-tree-menu>
    \`;
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    checkbox: true
  },
  parameters: {
    docs: {
      source: {
        code: treeItemWithCheckboxSourceCode
      }
    }
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    ?checkbox=\${args.checkbox}
    label=\${args.label}
    value=\${args.value}
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
    \`;
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    'tooltip-content': 'Tooltip content'
  },
  parameters: {
    docs: {
      source: {
        code: treeItemWithTooltipSourceCode
      }
    }
  },
  render: args => {
    // prettier-ignore
    return html\`
<modus-wc-tree-menu>
  <modus-wc-tree-item
    label=\${args.label}
    tooltip-content=\${ifDefined(args['tooltip-content'])}
    value=\${args.value}
  ></modus-wc-tree-item>
</modus-wc-tree-menu>
    \`;
  }
}`,...i.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: treeItemShadowDomParentSourceCode
      }
    }
  },
  render: args => {
    if (!customElements.get('tree-item-shadow-host')) {
      const TreeItemShadowHost = createShadowHostClass<TreeItemArgs>({
        componentTag: 'modus-wc-tree-menu',
        propsMapper: (v: TreeItemArgs, el: HTMLElement) => {
          const treeMenuEl = el as unknown as {
            ariaLabel: string;
          };
          treeMenuEl.ariaLabel = 'Shadow DOM Tree Menu';
          let treeItem = el.querySelector('modus-wc-tree-item');
          if (!treeItem) {
            treeItem = document.createElement('modus-wc-tree-item');
            el.innerHTML = '';
            el.appendChild(treeItem);
          }
          const treeItemEl = treeItem as unknown as {
            bordered: boolean;
            blockExpand: boolean;
            checkbox: boolean;
            customClass: string;
            disabled: boolean;
            focused: boolean;
            hasSubmenu: boolean;
            label: string;
            selected: boolean;
            size: string;
            subLabel: string;
            tooltipContent: string;
            tooltipPosition: string;
            value: string;
          };
          treeItemEl.bordered = Boolean(v.bordered);
          treeItemEl.blockExpand = Boolean(v['block-expand']);
          treeItemEl.checkbox = Boolean(v.checkbox);
          treeItemEl.customClass = v['custom-class'] || '';
          treeItemEl.disabled = Boolean(v.disabled);
          treeItemEl.focused = Boolean(v.focused);
          treeItemEl.hasSubmenu = Boolean(v['has-submenu']);
          treeItemEl.label = v.label;
          treeItemEl.selected = Boolean(v.selected);
          treeItemEl.size = v.size || 'md';
          treeItemEl.subLabel = v['sub-label'] || '';
          treeItemEl.tooltipContent = v['tooltip-content'] || '';
          treeItemEl.tooltipPosition = v['tooltip-position'] || 'auto';
          treeItemEl.value = v.value;
        }
      });
      customElements.define('tree-item-shadow-host', TreeItemShadowHost);
    }
    return html\`<tree-item-shadow-host
      .props=\${{
      ...args
    }}
    ></tree-item-shadow-host>\`;
  }
}`,...w.parameters?.docs?.source}}};const M=["Default","WithStartSlot","WithEndSlot","CustomTreeItem","WithCheckbox","WithTooltip","ShadowDomParent"];export{u as CustomTreeItem,c as Default,w as ShadowDomParent,d as WithCheckbox,l as WithEndSlot,a as WithStartSlot,i as WithTooltip,M as __namedExportsOrder,W as default};
