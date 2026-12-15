import{b as i}from"./iframe-BVrWL6_i.js";import{o as u}from"./if-defined-Bd62HY8L.js";import{r as v}from"./decorator-YNGFAeKI.js";import{c as w}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";var l=Object.freeze,g=Object.defineProperty,b=(e,d)=>l(g(e,"raw",{value:l(e.slice())})),p;const a=[{description:"Item one description",icon:"alert",iconAriaLabel:"Alert",title:"Item One"},{description:"Item two description",icon:"alert",iconAriaLabel:"Alert",title:"Item Two"},{description:"Item three description",icon:"alert",iconAriaLabel:"Alert",title:"Item Three"}],I={title:"Components/Accordion",component:"modus-wc-accordion",decorators:[v],parameters:{actions:{handles:["expandedChange"]},layout:{padded:!0}}},x={render:e=>i(p||(p=b([`
<div style="padding: 20px;">
  <modus-wc-accordion custom-class=`,`>
    <modus-wc-collapse .options=`,`>
      <div slot="content">Collapse content</div>
    </modus-wc-collapse>
    <modus-wc-collapse .options=`,`>
      <div slot="content">Collapse content</div>
    </modus-wc-collapse>
    <modus-wc-collapse .options=`,`>
      <div slot="content">Collapse content</div>
    </modus-wc-collapse>
  </modus-wc-accordion>
</div>
<script>
{
  const collapseOptions = [
    {
      description: 'Item one description',
      icon: 'alert',
      iconAriaLabel: 'Alert',
      title: 'Item One',
    },
    {
      description: 'Item two description',
      icon: 'alert',
      iconAriaLabel: 'Alert',
      title: 'Item Two',
    },
    {
      description: 'Item three description',
      icon: 'alert',
      iconAriaLabel: 'Alert',
      title: 'Item Three',
    },
  ];
 // Adding this block to show how to set options via JS 
  // const items = document.querySelectorAll('modus-wc-collapse');
  // items.forEach((item, index) => {
  //  item.options = collapseOptions[index];
  // });
}
<\/script>
    `])),u(e["custom-class"]),a[0],a[1],a[2])},o={...x},n={render:()=>{if(!customElements.get("accordion-shadow-host")){const e=w({componentTag:"modus-wc-accordion",propsMapper:(d,s)=>{const m=s;m.customClass=d["custom-class"]||"",s.innerHTML="",a.forEach(h=>{const c=document.createElement("modus-wc-collapse");c.options=h;const r=document.createElement("div");r.setAttribute("slot","content"),r.textContent="Collapse content",c.appendChild(r),s.appendChild(c)})}});customElements.define("accordion-shadow-host",e)}return i`<accordion-shadow-host
      style="display: block; padding: 20px;"
      .props=${{}}
    ></accordion-shadow-host>`}},t={parameters:{docs:{description:{story:`
#### Breaking Changes

  - In 1.0 the accordion was composed of child accordion-item components. In 2.0 accordion children are collapse
  components.
  - The new accordion supports \`header\` and \`content\` slots to provide maximum flexibility.
  - Size values have changed from (\`condensed\`, \`standard\`) in 1.0 accordion-item to abbreviations (\`xs\`, \`sm\`, \`md\`, \`lg\`) in 2.0 collapse.

#### Prop Mapping

##### accordion

| 1.0 Prop           | 2.0 Prop           | Notes            |
|--------------------|--------------------|------------------|
| aria-label         | aria-label         |                  |

##### accordion-item → collapse

| 1.0 Prop           | 2.0 Prop            | Notes            |
|--------------------|---------------------|------------------|
| aria-label         | aria-label          |                  |
| disabled           |                     | Not carried over |
| expand-button-type |                     | Not carried over |
| expanded           | expanded            |                  |
| header-text        | options.title       |                  |
| icon               | options.icon        |                  |
| supporting-label   | options.description |                  |
| size               | options.size        |                  |

#### Event Mapping

##### accordion-item → accordion

The new accordion and collapse have their own events. We recommend using the
accordion events to migrate.

| 1.0 Event | 2.0 Event      | Notes            |
|-----------|----------------|------------------|
| closed    | expandedChange |                  |
| opened    | expandedChange |                  |
        `}},controls:{disable:!0},canvas:{disable:!0}},render:()=>i`<div></div>`};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => {
    // Create a unique shadow host for accordion component
    if (!customElements.get('accordion-shadow-host')) {
      const AccordionShadowHost = createShadowHostClass<AccordionArgs>({
        componentTag: 'modus-wc-accordion',
        propsMapper: (v: AccordionArgs, el: HTMLElement) => {
          const accordionEl = el as unknown as {
            customClass: string;
          };
          accordionEl.customClass = v['custom-class'] || '';

          // Create and append collapse elements (no whitespace between to avoid gaps)
          el.innerHTML = '';
          collapseOptions.forEach(options => {
            const collapse = document.createElement('modus-wc-collapse');
            (collapse as unknown as {
              options: ICollapseOptions;
            }).options = options;
            const contentDiv = document.createElement('div');
            contentDiv.setAttribute('slot', 'content');
            contentDiv.textContent = 'Collapse content';
            collapse.appendChild(contentDiv);
            el.appendChild(collapse);
          });
        }
      });
      customElements.define('accordion-shadow-host', AccordionShadowHost);
    }
    return html\`<accordion-shadow-host
      style="display: block; padding: 20px;"
      .props=\${{}}
    ></accordion-shadow-host>\`;
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: \`
#### Breaking Changes

  - In 1.0 the accordion was composed of child accordion-item components. In 2.0 accordion children are collapse
  components.
  - The new accordion supports \\\`header\\\` and \\\`content\\\` slots to provide maximum flexibility.
  - Size values have changed from (\\\`condensed\\\`, \\\`standard\\\`) in 1.0 accordion-item to abbreviations (\\\`xs\\\`, \\\`sm\\\`, \\\`md\\\`, \\\`lg\\\`) in 2.0 collapse.

#### Prop Mapping

##### accordion

| 1.0 Prop           | 2.0 Prop           | Notes            |
|--------------------|--------------------|------------------|
| aria-label         | aria-label         |                  |

##### accordion-item → collapse

| 1.0 Prop           | 2.0 Prop            | Notes            |
|--------------------|---------------------|------------------|
| aria-label         | aria-label          |                  |
| disabled           |                     | Not carried over |
| expand-button-type |                     | Not carried over |
| expanded           | expanded            |                  |
| header-text        | options.title       |                  |
| icon               | options.icon        |                  |
| supporting-label   | options.description |                  |
| size               | options.size        |                  |

#### Event Mapping

##### accordion-item → accordion

The new accordion and collapse have their own events. We recommend using the
accordion events to migrate.

| 1.0 Event | 2.0 Event      | Notes            |
|-----------|----------------|------------------|
| closed    | expandedChange |                  |
| opened    | expandedChange |                  |
        \`
      }
    },
    // To hide the actual story rendering and only show docs:
    controls: {
      disable: true
    },
    canvas: {
      disable: true
    }
  },
  // Simple render function or leave it empty
  render: () => html\`<div></div>\`
}`,...t.parameters?.docs?.source}}};const T=["Default","ShadowDomParent","Migration"];export{o as Default,t as Migration,n as ShadowDomParent,T as __namedExportsOrder,I as default};
