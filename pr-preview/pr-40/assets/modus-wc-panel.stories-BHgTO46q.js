import{b as c}from"./iframe-Z3UhAWHx.js";import{o as m}from"./if-defined-ZaME3h_t.js";import{c as r}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const v={title:"Components/Panel",component:"modus-wc-panel",args:{"custom-class":"",width:"250px",height:"500px",floating:!1},parameters:{layout:"padded"},argTypes:{floating:{control:{type:"boolean"}}}},t={args:{width:"250px",height:"500px",floating:!1},render:e=>c`
<style>
  .panel-section {
    padding: 12px;
  }
</style>
<modus-wc-panel custom-class="${m(e["custom-class"])}" width="${m(e.width)}" height="${m(e.height)}" ?floating="${e.floating}">
  <modus-wc-menu slot="header">  
    <modus-wc-menu-item label="Home" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="home"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu size="lg" slot="body">
    <modus-wc-menu-item label="Dashboard" value="dashboard"></modus-wc-menu-item>
    <modus-wc-menu-item label="Projects" value="projects"></modus-wc-menu-item>
    <modus-wc-menu-item label="Team" value="team"></modus-wc-menu-item>
    <modus-wc-menu-item label="Calendar" value="calendar"></modus-wc-menu-item>
    <modus-wc-menu-item label="Documents" value="documents"></modus-wc-menu-item>
    <modus-wc-menu-item label="Reports" value="reports"></modus-wc-menu-item>
    <modus-wc-menu-item label="Analytics" value="analytics"></modus-wc-menu-item>
    <modus-wc-menu-item label="Messages" value="messages"></modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu slot="footer">   
    <modus-wc-menu-item label="Settings" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="settings"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>
</modus-wc-panel>
    `},u={args:{width:"250px",height:"500px",floating:!0},render:e=>c`
<style>
  .panel-section {
    padding: 12px;
  }
</style>
<modus-wc-panel custom-class="${m(e["custom-class"])}" width="${m(e.width)}" height="${m(e.height)}" ?floating="${e.floating}">
  <modus-wc-menu slot="header">
    <modus-wc-menu-item label="Menu" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="menu"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu size="lg" slot="body">
    <modus-wc-menu-item label="Files" value="files"></modus-wc-menu-item>
    <modus-wc-menu-item label="Inbox" value="inbox"></modus-wc-menu-item>
    <modus-wc-menu-item label="Starred" value="starred"></modus-wc-menu-item>
    <modus-wc-menu-item label="Recent" value="recent"></modus-wc-menu-item>
    <modus-wc-menu-item label="Shared" value="shared"></modus-wc-menu-item>
    <modus-wc-menu-item label="Archive" value="archive"></modus-wc-menu-item>
    <modus-wc-menu-item label="Trash" value="trash"></modus-wc-menu-item>
    <modus-wc-menu-item label="Settings" value="settings"></modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu slot="footer">
    <modus-wc-menu-item label="Help" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="help"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>
</modus-wc-panel>
    `},a={args:{width:"250px",height:"auto"},render:e=>c`
<modus-wc-panel custom-class="${m(e["custom-class"])}" width="${m(e.width)}" height="${m(e.height)}" ?floating="${e.floating}">
  <modus-wc-menu size="lg" slot="body">
    <modus-wc-menu-item label="Dashboard" value="dashboard"></modus-wc-menu-item>
    <modus-wc-menu-item label="Projects" value="projects"></modus-wc-menu-item>
    <modus-wc-menu-item label="Team" value="team"></modus-wc-menu-item>
    <modus-wc-menu-item label="Calendar" value="calendar"></modus-wc-menu-item>
    <modus-wc-menu-item label="Documents" value="documents"></modus-wc-menu-item>
    <modus-wc-menu-item label="Reports" value="reports"></modus-wc-menu-item>
    <modus-wc-menu-item label="Analytics" value="analytics"></modus-wc-menu-item>
    <modus-wc-menu-item label="Messages" value="messages"></modus-wc-menu-item>
    <modus-wc-menu-item label="Tasks" value="tasks"></modus-wc-menu-item>
  </modus-wc-menu>
</modus-wc-panel>
    `},l={render:e=>{if(!customElements.get("panel-shadow-host")){const w=r({componentTag:"modus-wc-panel",propsMapper:(s,n)=>{const o=n;if(o.customClass=s["custom-class"]||"",o.width=s.width??"250px",o.height=s.height??"500px",o.floating=!!s.floating,!n.hasChildNodes()){const d=n.getRootNode();if(d instanceof ShadowRoot&&!d.querySelector("#panel-section-style")){const i=document.createElement("style");i.id="panel-section-style",i.textContent=".panel-section { padding: 12px; }",d.appendChild(i)}n.innerHTML=`
<modus-wc-menu slot="header">
  <modus-wc-menu-item label="Home" custom-class="panel-section">
    <modus-wc-icon slot="start-icon" name="home"></modus-wc-icon>
  </modus-wc-menu-item>
</modus-wc-menu>
<modus-wc-menu size="lg" slot="body">
  <modus-wc-menu-item label="Dashboard" value="dashboard"></modus-wc-menu-item>
  <modus-wc-menu-item label="Projects" value="projects"></modus-wc-menu-item>
  <modus-wc-menu-item label="Team" value="team"></modus-wc-menu-item>
  <modus-wc-menu-item label="Calendar" value="calendar"></modus-wc-menu-item>
  <modus-wc-menu-item label="Documents" value="documents"></modus-wc-menu-item>
  <modus-wc-menu-item label="Reports" value="reports"></modus-wc-menu-item>
  <modus-wc-menu-item label="Analytics" value="analytics"></modus-wc-menu-item>
  <modus-wc-menu-item label="Messages" value="messages"></modus-wc-menu-item>
</modus-wc-menu>
<modus-wc-menu slot="footer">
  <modus-wc-menu-item label="Settings" custom-class="panel-section">
    <modus-wc-icon slot="start-icon" name="settings"></modus-wc-icon>
  </modus-wc-menu-item>
</modus-wc-menu>`}}});customElements.define("panel-shadow-host",w)}return c`<panel-shadow-host .props=${{...e}}></panel-shadow-host>`}},f=["Default","Floating","BodyOnly","ShadowDomParent"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    width: '250px',
    height: '500px',
    floating: false,
  },
  render: (args) => {
    // prettier-ignore
    return html\`
<style>
  .panel-section {
    padding: 12px;
  }
</style>
<modus-wc-panel custom-class="\${ifDefined(args['custom-class'])}" width="\${ifDefined(args.width)}" height="\${ifDefined(args.height)}" ?floating="\${args.floating}">
  <modus-wc-menu slot="header">  
    <modus-wc-menu-item label="Home" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="home"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu size="lg" slot="body">
    <modus-wc-menu-item label="Dashboard" value="dashboard"></modus-wc-menu-item>
    <modus-wc-menu-item label="Projects" value="projects"></modus-wc-menu-item>
    <modus-wc-menu-item label="Team" value="team"></modus-wc-menu-item>
    <modus-wc-menu-item label="Calendar" value="calendar"></modus-wc-menu-item>
    <modus-wc-menu-item label="Documents" value="documents"></modus-wc-menu-item>
    <modus-wc-menu-item label="Reports" value="reports"></modus-wc-menu-item>
    <modus-wc-menu-item label="Analytics" value="analytics"></modus-wc-menu-item>
    <modus-wc-menu-item label="Messages" value="messages"></modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu slot="footer">   
    <modus-wc-menu-item label="Settings" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="settings"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>
</modus-wc-panel>
    \`;
  },
}`,...t.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    width: '250px',
    height: '500px',
    floating: true,
  },
  render: (args) => {
    // prettier-ignore
    return html\`
<style>
  .panel-section {
    padding: 12px;
  }
</style>
<modus-wc-panel custom-class="\${ifDefined(args['custom-class'])}" width="\${ifDefined(args.width)}" height="\${ifDefined(args.height)}" ?floating="\${args.floating}">
  <modus-wc-menu slot="header">
    <modus-wc-menu-item label="Menu" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="menu"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu size="lg" slot="body">
    <modus-wc-menu-item label="Files" value="files"></modus-wc-menu-item>
    <modus-wc-menu-item label="Inbox" value="inbox"></modus-wc-menu-item>
    <modus-wc-menu-item label="Starred" value="starred"></modus-wc-menu-item>
    <modus-wc-menu-item label="Recent" value="recent"></modus-wc-menu-item>
    <modus-wc-menu-item label="Shared" value="shared"></modus-wc-menu-item>
    <modus-wc-menu-item label="Archive" value="archive"></modus-wc-menu-item>
    <modus-wc-menu-item label="Trash" value="trash"></modus-wc-menu-item>
    <modus-wc-menu-item label="Settings" value="settings"></modus-wc-menu-item>
  </modus-wc-menu>

  <modus-wc-menu slot="footer">
    <modus-wc-menu-item label="Help" custom-class="panel-section">
      <modus-wc-icon slot="start-icon" name="help"></modus-wc-icon>
    </modus-wc-menu-item>
  </modus-wc-menu>
</modus-wc-panel>
    \`;
  },
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    width: '250px',
    height: 'auto',
  },
  render: (args) => {
    // prettier-ignore
    return html\`
<modus-wc-panel custom-class="\${ifDefined(args['custom-class'])}" width="\${ifDefined(args.width)}" height="\${ifDefined(args.height)}" ?floating="\${args.floating}">
  <modus-wc-menu size="lg" slot="body">
    <modus-wc-menu-item label="Dashboard" value="dashboard"></modus-wc-menu-item>
    <modus-wc-menu-item label="Projects" value="projects"></modus-wc-menu-item>
    <modus-wc-menu-item label="Team" value="team"></modus-wc-menu-item>
    <modus-wc-menu-item label="Calendar" value="calendar"></modus-wc-menu-item>
    <modus-wc-menu-item label="Documents" value="documents"></modus-wc-menu-item>
    <modus-wc-menu-item label="Reports" value="reports"></modus-wc-menu-item>
    <modus-wc-menu-item label="Analytics" value="analytics"></modus-wc-menu-item>
    <modus-wc-menu-item label="Messages" value="messages"></modus-wc-menu-item>
    <modus-wc-menu-item label="Tasks" value="tasks"></modus-wc-menu-item>
  </modus-wc-menu>
</modus-wc-panel>
    \`;
  },
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    if (!customElements.get('panel-shadow-host')) {
      const PanelShadowHost = createShadowHostClass<PanelArgs>({
        componentTag: 'modus-wc-panel',
        propsMapper: (v: PanelArgs, el: HTMLElement) => {
          const panelEl = el as unknown as {
            customClass: string;
            width: string;
            height: string;
            floating: boolean;
          };
          panelEl.customClass = v['custom-class'] || '';
          panelEl.width = v.width ?? '250px';
          panelEl.height = v.height ?? '500px';
          panelEl.floating = Boolean(v.floating);
          if (!el.hasChildNodes()) {
            // Inject .panel-section style into the shadow root since the
            // global <style> block can't cross the shadow DOM boundary
            const shadowRoot = el.getRootNode();
            if (
              shadowRoot instanceof ShadowRoot &&
              !shadowRoot.querySelector('#panel-section-style')
            ) {
              const style = document.createElement('style');
              style.id = 'panel-section-style';
              style.textContent = '.panel-section { padding: 12px; }';
              shadowRoot.appendChild(style);
            }
            el.innerHTML = \`
<modus-wc-menu slot="header">
  <modus-wc-menu-item label="Home" custom-class="panel-section">
    <modus-wc-icon slot="start-icon" name="home"></modus-wc-icon>
  </modus-wc-menu-item>
</modus-wc-menu>
<modus-wc-menu size="lg" slot="body">
  <modus-wc-menu-item label="Dashboard" value="dashboard"></modus-wc-menu-item>
  <modus-wc-menu-item label="Projects" value="projects"></modus-wc-menu-item>
  <modus-wc-menu-item label="Team" value="team"></modus-wc-menu-item>
  <modus-wc-menu-item label="Calendar" value="calendar"></modus-wc-menu-item>
  <modus-wc-menu-item label="Documents" value="documents"></modus-wc-menu-item>
  <modus-wc-menu-item label="Reports" value="reports"></modus-wc-menu-item>
  <modus-wc-menu-item label="Analytics" value="analytics"></modus-wc-menu-item>
  <modus-wc-menu-item label="Messages" value="messages"></modus-wc-menu-item>
</modus-wc-menu>
<modus-wc-menu slot="footer">
  <modus-wc-menu-item label="Settings" custom-class="panel-section">
    <modus-wc-icon slot="start-icon" name="settings"></modus-wc-icon>
  </modus-wc-menu-item>
</modus-wc-menu>\`;
          }
        },
      });
      customElements.define('panel-shadow-host', PanelShadowHost);
    }

    return html\`<panel-shadow-host .props=\${{ ...args }}></panel-shadow-host>\`;
  },
}`,...l.parameters?.docs?.source}}};export{a as BodyOnly,t as Default,u as Floating,l as ShadowDomParent,f as __namedExportsOrder,v as default};
