import{b as t}from"./iframe-BVrWL6_i.js";import{o as a}from"./if-defined-Bd62HY8L.js";import{c as d}from"./shadow-host-helper-DX0JvItv.js";import{g as i}from"./logo-constants-B_QIYMHH.js";import"./preload-helper-PPVm8Dsz.js";const x={title:"Components/Logo",component:"modus-wc-logo",args:{name:"trimble",emblem:!1},argTypes:{name:{control:{type:"select"},options:i()},emblem:{control:{type:"boolean"}}}},g={render:o=>t`
      <modus-wc-logo
        name="${o.name}"
        ?emblem="${o.emblem}"
        alt="${a(o.alt)}"
        custom-class="${a(o["custom-class"])}"
      ></modus-wc-logo>
    `},m={...g},l={render:()=>t`
      <style>
        .logo-small {
          width: 80px;
        }
        .logo-medium {
          width: 150px;
        }
        .logo-large {
          width: 250px;
        }
        .emblem-xs {
          width: 80px;
          height: 80px;
        }
        .emblem-sm {
          width: 150px;
          height: 150px;
        }
        .emblem-lg {
          width: 250px;
          height: 250px;
        }
      </style>
      <div style="display: flex; flex-direction: column; gap: 3rem;">
        <div>
          <h4>Full Logos - Custom Sizes</h4>
          <div
            style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;"
          >
            <modus-wc-logo
              name="trimble"
              custom-class="logo-small"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              custom-class="logo-medium"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              custom-class="logo-large"
            ></modus-wc-logo>
          </div>
        </div>

        <div>
          <h4>Emblems - Custom Sizes</h4>
          <div
            style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;"
          >
            <modus-wc-logo
              name="trimble"
              emblem
              custom-class="emblem-xs"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              emblem
              custom-class="emblem-sm"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              emblem
              custom-class="emblem-lg"
            ></modus-wc-logo>
          </div>
        </div>
        </div>
      </div>
    `},n={render:o=>{if(!customElements.get("logo-shadow-host")){const r=d({componentTag:"modus-wc-logo",propsMapper:(e,c)=>{const s=c;s.name=e.name,s.emblem=!!e.emblem,s.alt=e.alt??"",s.customClass=e["custom-class"]||""}});customElements.define("logo-shadow-host",r)}return t`<logo-shadow-host .props=${{...o}}></logo-shadow-host>`}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    return html\`
      <style>
        .logo-small {
          width: 80px;
        }
        .logo-medium {
          width: 150px;
        }
        .logo-large {
          width: 250px;
        }
        .emblem-xs {
          width: 80px;
          height: 80px;
        }
        .emblem-sm {
          width: 150px;
          height: 150px;
        }
        .emblem-lg {
          width: 250px;
          height: 250px;
        }
      </style>
      <div style="display: flex; flex-direction: column; gap: 3rem;">
        <div>
          <h4>Full Logos - Custom Sizes</h4>
          <div
            style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;"
          >
            <modus-wc-logo
              name="trimble"
              custom-class="logo-small"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              custom-class="logo-medium"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              custom-class="logo-large"
            ></modus-wc-logo>
          </div>
        </div>

        <div>
          <h4>Emblems - Custom Sizes</h4>
          <div
            style="display: flex; gap: 2rem; align-items: center; flex-wrap: wrap;"
          >
            <modus-wc-logo
              name="trimble"
              emblem
              custom-class="emblem-xs"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              emblem
              custom-class="emblem-sm"
            ></modus-wc-logo>
            <modus-wc-logo
              name="trimble"
              emblem
              custom-class="emblem-lg"
            ></modus-wc-logo>
          </div>
        </div>
        </div>
      </div>
    \`;
  }
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('logo-shadow-host')) {
      const LogoShadowHost = createShadowHostClass<LogoArgs>({
        componentTag: 'modus-wc-logo',
        propsMapper: (v: LogoArgs, el: HTMLElement) => {
          const logoEl = el as unknown as {
            name: string;
            emblem: boolean;
            alt: string;
            customClass: string;
          };
          logoEl.name = v.name;
          logoEl.emblem = Boolean(v.emblem);
          logoEl.alt = v.alt ?? '';
          logoEl.customClass = v['custom-class'] || '';
        }
      });
      customElements.define('logo-shadow-host', LogoShadowHost);
    }
    return html\`<logo-shadow-host .props=\${{
      ...args
    }}></logo-shadow-host>\`;
  }
}`,...n.parameters?.docs?.source}}};const v=["Default","CustomSizeWithClass","ShadowDomParent"];export{l as CustomSizeWithClass,m as Default,n as ShadowDomParent,v as __namedExportsOrder,x as default};
