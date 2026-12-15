import{b as s}from"./iframe-Dpebou7o.js";import{o}from"./if-defined-DLNkpkXv.js";import{c as h}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const g={title:"Components/Skeleton",component:"modus-wc-skeleton",args:{"custom-class":"",height:"1.5rem",shape:"rectangle",width:"100%"},argTypes:{shape:{control:{type:"select"},options:["circle","rectangle"]}},parameters:{layout:"padded"}},r={render:e=>s`
      <modus-wc-skeleton
        custom-class=${o(e["custom-class"])}
        height=${o(e.height)}
        shape=${o(e.shape)}
        width=${o(e.width)}
      ></modus-wc-skeleton>
    `},l={render:()=>s`
      <modus-wc-skeleton
        height="5rem"
        shape="circle"
        width="5rem"
      ></modus-wc-skeleton>
    `},a={render:()=>s`
      <modus-wc-skeleton height="5rem" width="5rem"></modus-wc-skeleton>
    `},c={render:()=>s`
<style>
  .skeleton-container {
    width: 13rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .skeleton-profile {
    display: flex;
    gap: 1rem;
  }

  .skeleton-text {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
<div class="skeleton-container">
  <div class="skeleton-profile">
    <modus-wc-skeleton
      height="4rem"
      shape="circle"
      width="4rem"
    ></modus-wc-skeleton>
    <div class="skeleton-text">
      <modus-wc-skeleton width="5rem"></modus-wc-skeleton>
      <modus-wc-skeleton width="7rem"></modus-wc-skeleton>
    </div>
  </div>
  <modus-wc-skeleton height="8rem"></modus-wc-skeleton>
</div>
    `},d={render:e=>{if(!customElements.get("skeleton-shadow-host")){const m=h({componentTag:"modus-wc-skeleton",propsMapper:(n,i)=>{const t=i;t.customClass=n["custom-class"]||"",t.height=n.height??"1.5rem",t.shape=n.shape??"rectangle",t.width=n.width??"100%"}});customElements.define("skeleton-shadow-host",m)}return s`<skeleton-shadow-host
      .props=${{...e}}
    ></skeleton-shadow-host>`}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => {
    return html\`
      <modus-wc-skeleton
        custom-class=\${ifDefined(args['custom-class'])}
        height=\${ifDefined(args.height)}
        shape=\${ifDefined(args.shape)}
        width=\${ifDefined(args.width)}
      ></modus-wc-skeleton>
    \`;
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    return html\`
      <modus-wc-skeleton
        height="5rem"
        shape="circle"
        width="5rem"
      ></modus-wc-skeleton>
    \`;
  }
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => {
    return html\`
      <modus-wc-skeleton height="5rem" width="5rem"></modus-wc-skeleton>
    \`;
  }
}`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    // prettier-ignore
    return html\`
<style>
  .skeleton-container {
    width: 13rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .skeleton-profile {
    display: flex;
    gap: 1rem;
  }

  .skeleton-text {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
<div class="skeleton-container">
  <div class="skeleton-profile">
    <modus-wc-skeleton
      height="4rem"
      shape="circle"
      width="4rem"
    ></modus-wc-skeleton>
    <div class="skeleton-text">
      <modus-wc-skeleton width="5rem"></modus-wc-skeleton>
      <modus-wc-skeleton width="7rem"></modus-wc-skeleton>
    </div>
  </div>
  <modus-wc-skeleton height="8rem"></modus-wc-skeleton>
</div>
    \`;
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('skeleton-shadow-host')) {
      const SkeletonShadowHost = createShadowHostClass<SkeletonArgs>({
        componentTag: 'modus-wc-skeleton',
        propsMapper: (v: SkeletonArgs, el: HTMLElement) => {
          const skeletonEl = el as unknown as {
            customClass: string;
            height: string;
            shape: string;
            width: string;
          };
          skeletonEl.customClass = v['custom-class'] || '';
          skeletonEl.height = v.height ?? '1.5rem';
          skeletonEl.shape = v.shape ?? 'rectangle';
          skeletonEl.width = v.width ?? '100%';
        }
      });
      customElements.define('skeleton-shadow-host', SkeletonShadowHost);
    }
    return html\`<skeleton-shadow-host
      .props=\${{
      ...args
    }}
    ></skeleton-shadow-host>\`;
  }
}`,...d.parameters?.docs?.source}}};const f=["Default","Circle","Square","Composed","ShadowDomParent"];export{l as Circle,c as Composed,r as Default,d as ShadowDomParent,a as Square,f as __namedExportsOrder,g as default};
