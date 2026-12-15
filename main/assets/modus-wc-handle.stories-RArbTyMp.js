import{b as o,r as f}from"./iframe-BVrWL6_i.js";import{o as i}from"./if-defined-Bd62HY8L.js";import{i as b}from"./keyed-B5LTMVKC.js";import"./preload-helper-PPVm8Dsz.js";import"./directive-DoeGSK_T.js";const g=f(`
  .handle-demo-container {
    display: flex;
    gap: 0;
  }

  .handle-demo-container.horizontal {
    height: 300px;
  }

  .handle-demo-container.vertical {
    flex-direction: column;
    height: 500px;
  }

  .handle-demo-panel {
    background-color: var(--modus-wc-color-base-100);
    overflow: auto;
  }

  .handle-demo-panel.initial-size-200 {
    width: 200px;
  }

  .handle-demo-panel.initial-height-200 {
    height: 200px;
  }

  .handle-demo-panel.initial-size-400 {
    width: 400px;
  }

  .handle-demo-panel.flex-fill {
    flex: 1;
  }

  .handle-demo-right-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0;
  }
`),S={title:"Components/Handle",component:"modus-wc-handle",args:{"button-color":"tertiary","button-size":"md","button-variant":"filled","custom-class":"","default-split":50,density:"comfortable","left-target":"",orientation:"vertical","right-target":"",size:"default",type:"bar"},argTypes:{"custom-class":{control:"text"},"default-split":{control:{type:"range",min:1,max:100,step:1}},density:{control:{type:"select"},options:["compact","comfortable","relaxed"]},"button-size":{control:{type:"select"},options:["sm","md","lg","xl"]},"button-color":{control:{type:"select"},options:["primary","secondary","tertiary","warning","danger"]},"button-variant":{control:{type:"select"},options:["borderless","filled","outlined"]},"left-target":{control:"text"},orientation:{control:{type:"select"},options:["horizontal","vertical"]},"right-target":{control:"text"},size:{control:{type:"select"},options:["default","lg","xl","2xl"]},type:{control:{type:"select"},options:["bar","button"]}},parameters:{layout:"padded"}},h=e=>o`
<modus-wc-handle
  custom-class="${i(e?.["custom-class"])}"
  default-split="${e?.["default-split"]}"
  density="${e?.density}"
  button-size="${e?.["button-size"]}"
  button-color="${e?.["button-color"]}"
  button-variant="${e?.["button-variant"]}"
  left-target="${i(e?.["left-target"])}"
  orientation="${i(e?.orientation)}"
  right-target="${i(e?.["right-target"])}"
  size="${e?.size}"
  type="${e?.type}"
></modus-wc-handle>
  `,c=(e,n,a,t="")=>o`
<div id="${e}" class="handle-demo-panel ${t}">
  <h3>${n}</h3>
  <p>${a}</p>
</div>
`,$=(e,n,a,t,r="")=>o`
<div id="${e}" class="handle-demo-panel ${r}">
  <h3>${n}</h3>
  <p>${a}</p>
  <p><strong>Keyboard:</strong> ${t}</p>
</div>
`,v=()=>Math.random().toString(36).substring(2,9),m=e=>{const n=e?.orientation??"horizontal",a=e?.type??"bar",t=n==="horizontal",r=v(),u=`panel-left-${r}`,y=`panel-right-${r}`;return o`
<style>${g}</style>
${b(n,o`
<div class="handle-demo-container ${t?"horizontal":"vertical"}">
  ${$(u,t?"Left Panel":"Top Panel","Drag the handle to resize this panel.",`Focus the handle and use ${t?"Left/Right":"Up/Down"} arrow keys to resize (5px per press, 15px with Shift).`,t?"initial-size-200":"initial-height-200")}
  ${h({orientation:n,size:e?.size??"default",density:e?.density??"comfortable",type:a,"default-split":e?.["default-split"]??50,"custom-class":e?.["custom-class"],"button-size":e?.["button-size"],"button-color":e?.["button-color"],"button-variant":e?.["button-variant"],"left-target":`#${u}`,"right-target":`#${y}`})}
  ${c(y,t?"Right Panel":"Bottom Panel","This panel will resize automatically when you drag the handle.","flex-fill")}
</div>
`)}`},l={render:e=>m(e)},s={render:e=>m({...e,orientation:e?.orientation??"horizontal",size:e?.size??"default",density:e?.density??"comfortable",type:"button"}),args:{type:"button"},parameters:{docs:{description:{story:`
Button type handle with customizable button properties.

**Button Properties Available:**
- \`button-size\`: sm, md, lg
- \`button-color\`: primary, secondary, tertiary, warning, danger
- \`button-variant\`: borderless, filled, outlined

**Keyboard Navigation:**
- Arrow keys: Move 5px per press
- Shift + Arrow keys: Move 15px per press

The button handle provides a more prominent visual indicator compared to the bar type.
        `}}}},d={render:()=>o`
<style>${g}</style>
<div class="handle-demo-container" style="height: 600px;">
  ${c("panel-one","One","Large left panel","initial-size-400")}
  ${h({orientation:"horizontal",size:"default",density:"comfortable",type:"bar","left-target":"#panel-one","right-target":"#right-container"})}
  <div id="right-container" class="handle-demo-right-container">
    ${c("panel-two","Two","Top right panel","initial-height-200")}
    ${h({orientation:"vertical",size:"default",density:"comfortable",type:"bar","left-target":"#panel-two","right-target":"#panel-three"})}
    ${c("panel-three","Three","Bottom right panel","flex-fill")}
  </div>
</div>
    `},p={render:e=>m(e)};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args?: HandleArgs) => Template(args)
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: (args?: HandleArgs) => {
    return Template({
      ...args,
      orientation: args?.orientation ?? 'horizontal',
      size: args?.size ?? 'default',
      density: args?.density ?? 'comfortable',
      type: 'button'
    });
  },
  args: {
    type: 'button'
  },
  parameters: {
    docs: {
      description: {
        story: \`
Button type handle with customizable button properties.

**Button Properties Available:**
- \\\`button-size\\\`: sm, md, lg
- \\\`button-color\\\`: primary, secondary, tertiary, warning, danger
- \\\`button-variant\\\`: borderless, filled, outlined

**Keyboard Navigation:**
- Arrow keys: Move 5px per press
- Shift + Arrow keys: Move 15px per press

The button handle provides a more prominent visual indicator compared to the bar type.
        \`
      }
    }
  }
}`,...s.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => {
    // prettier-ignore
    return html\`
<style>\${storyStyles}</style>
<div class="handle-demo-container" style="height: 600px;">
  \${PanelTemplate('panel-one', 'One', 'Large left panel', 'initial-size-400')}
  \${HandleTemplate({
      orientation: 'horizontal',
      size: 'default',
      density: 'comfortable',
      type: 'bar',
      'left-target': '#panel-one',
      'right-target': '#right-container'
    })}
  <div id="right-container" class="handle-demo-right-container">
    \${PanelTemplate('panel-two', 'Two', 'Top right panel', 'initial-height-200')}
    \${HandleTemplate({
      orientation: 'vertical',
      size: 'default',
      density: 'comfortable',
      type: 'bar',
      'left-target': '#panel-two',
      'right-target': '#panel-three'
    })}
    \${PanelTemplate('panel-three', 'Three', 'Bottom right panel', 'flex-fill')}
  </div>
</div>
    \`;
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args?: HandleArgs) => Template(args)
}`,...p.parameters?.docs?.source}}};const H=["Default","ButtonVariant","MultipleHandlesNested","ShadowDomParent"];export{s as ButtonVariant,l as Default,d as MultipleHandlesNested,p as ShadowDomParent,H as __namedExportsOrder,S as default};
