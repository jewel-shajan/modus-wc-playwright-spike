import{b as p}from"./iframe-Dpebou7o.js";import{o as n}from"./if-defined-DLNkpkXv.js";import{r as m}from"./decorator-YNGFAeKI.js";import"./preload-helper-PPVm8Dsz.js";const c=[{appName:"trimble"},{appName:"siteworks"},{appName:"earthworks"},{appName:"worksmanager"},{appName:"connect"},{appName:"unity"},{appName:"trade_service_live"},{appName:"livecount"},{appName:"supplier_xchange"},{appName:"projectsight"},{appName:"app_xchange"},{appName:"sketchup"},{appName:"pay"},{appName:"copilot"},{appName:"stabicad"}],g={title:"Components/App Menu",component:"modus-wc-app-menu",args:{layout:"list",apps:c},argTypes:{"custom-class":{control:"text"},layout:{control:{type:"select"},options:["list","grid"]},apps:{control:"object"},draggedItemPos:{table:{disable:!0}},grabbedItemPos:{table:{disable:!0}},isEditMode:{table:{disable:!0}}},decorators:[m],parameters:{actions:{handles:["layoutChange","itemsOrderChange","itemClick"]},docs:{description:{component:`
A customizable app menu component that displays application links in list or grid layout.

The component uses the modus-wc-panel component for layout , supports dual viewing (List and Grid) modes and allows reordering via drag-and-drop and keyboard in edit mode.
        `}}}},o=e=>`<modus-wc-app-menu></modus-wc-app-menu>

<script>
  ${`const apps = ${JSON.stringify(e.apps,null,2)};`}

  const element = document.querySelector('modus-wc-app-menu');
  element.apps = apps;${e.layout?`
  element.layout = '${e.layout}';`:""}

  element.addEventListener('layoutChange', (event) => {
    console.log('Layout changed:', event.detail);
  });
  element.addEventListener('itemsOrderChange', (event) => {
    console.log('Items order changed:', event.detail);
  });
  element.addEventListener('itemClick', (event) => {
    console.log('Item clicked:', event.detail);
  });
<\/script>
`,r={parameters:{docs:{source:{transform:(e,{args:a})=>o(a)}}},render:e=>p`
      <div style="min-height: 400px;">
        <modus-wc-app-menu
          custom-class=${n(e["custom-class"])}
          layout=${n(e.layout)}
          .apps=${e.apps}
        ></modus-wc-app-menu>
      </div>
    `},t={...r,parameters:{docs:{description:{story:"App menu displayed in list layout."},source:{transform:(e,{args:a})=>o(a)}}}},s={...r,args:{layout:"grid"},parameters:{docs:{description:{story:"App menu in grid layout showing all app emblems."},source:{transform:(e,{args:a})=>o(a)}}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  ...Template,
  parameters: {
    docs: {
      description: {
        story: 'App menu displayed in list layout.'
      },
      source: {
        transform: (_src, {
          args
        }: {
          args: AppMenuArgs;
        }) => getSourceCode(args)
      }
    }
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    layout: 'grid'
  },
  parameters: {
    docs: {
      description: {
        story: 'App menu in grid layout showing all app emblems.'
      },
      source: {
        transform: (_src, {
          args
        }: {
          args: AppMenuArgs;
        }) => getSourceCode(args)
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const y=["Default","GridLayout"];export{t as Default,s as GridLayout,y as __namedExportsOrder,g as default};
