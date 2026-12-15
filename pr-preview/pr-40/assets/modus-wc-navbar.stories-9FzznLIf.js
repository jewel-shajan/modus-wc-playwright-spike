import{b as u}from"./iframe-Z3UhAWHx.js";import{o}from"./if-defined-ZaME3h_t.js";import{w as x}from"./decorator-CFz9kpuI.js";import{c as y}from"./shadow-host-helper-DX0JvItv.js";import{g as C}from"./logo-constants-B_QIYMHH.js";import"./preload-helper-PPVm8Dsz.js";var b=Object.freeze,S=Object.defineProperty,f=(n,a)=>b(S(n,"raw",{value:b(n.slice())})),h,g;const M={apps:"Apps",help:"Help",notifications:"Notifications",search:"Search"},k={avatarAlt:"Sonic",avatarSrc:"https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg",email:"sonic@trimble.com",name:"Sonic the Hedgehog"},I={ai:!0,apps:!0,help:!0,logo:!0,mainMenu:!0,notifications:!0,search:!0,searchInput:!0,user:!0},z={title:"Components/Navbar",component:"modus-wc-navbar",args:{condensed:!1,"search-debounce-ms":300,"text-overrides":M,"user-card":k,visibility:I,"logo-name":"trimble"},argTypes:{"text-overrides":{description:"Text replacements for navbar menu items",table:{type:{detail:`
            Interface: INavbarTextOverrides
            Properties:
            - apps (string, optional): Replaces the text for "Apps" in the condensed menu
            - help (string, optional): Replaces the text for "Help" in the condensed menu
            - notifications (string, optional): Replaces the text for "Notifications" in the condensed menu
            - search (string, optional): Replaces the text for "Search" in the condensed menu
          `}},control:{type:"object"}},"logo-name":{description:'The name of the logo to display. Defaults to "trimble".',table:{type:{summary:"LogoName"},defaultValue:{summary:"trimble"}},control:{type:"select"},options:C()},"user-card":{control:"object",table:{type:{detail:`
            Interface: IUserCard
            Properties:
            - avatarAlt (string, optional): The alt value to set on the avatar
            - avatarSrc (string, optional): The avatar image source value
            - email (string): The email address of the user
            - myTrimbleButton (string, optional): Text override for the Access MyTrimble button, allows for translation
            - name (string): The name of the user
            - signOutButton (string, optional): Text override for the Sign out button, allows for translation
          `}}},visibility:{control:"object",description:"Controls visibility of individual navbar buttons",table:{type:{detail:`
            Interface: INavbarVisibility
            Properties:
            - ai (boolean, optional): Controls visibility of the AI button
            - apps (boolean, optional): Controls visibility of the apps button
            - help (boolean, optional): Controls visibility of the help button
            - logo (boolean, optional): Controls visibility of the logo button; omit for visible
            - mainMenu (boolean, optional): Controls visibility of the main menu button
            - notifications (boolean, optional): Controls visibility of the notifications button
            - search (boolean, optional): Controls visibility of the search button
            - searchInput (boolean, optional): Controls visibility of the search input
            - user (boolean, optional): Controls visibility of the user button
          `}}}},decorators:[x],parameters:{actions:{handles:["aiClick","appsClick","appsMenuOpenChange","condensedMenuOpenChange","helpClick","mainMenuOpenChange","myTrimbleClick","notificationsMenuOpenChange","notificationsClick","searchChange","searchClick","searchInputOpenChange","signOutClick","trimbleLogoClick","userMenuOpenChange"]},layout:"padded"}},A={render:n=>u(h||(h=f([`
<style>
  div[id^='story--components-navbar--default'] {
    border: 1px dashed black;
    height: 360px;
    overflow: hidden;
  }
  [slot=main-menu] {
    background-color: #0063a3;
    color: white;
    height: 400px;
  }
</style>
<modus-wc-navbar
  ?apps-menu-open=`,`
  ?condensed=`,`
  ?condensed-menu-open=`,`
  custom-class=`,`
  ?main-menu-open=`,`
  ?notifications-menu-open=`,`
  search-debounce-ms=`,`
  ?search-input-open=`,`
  .textOverrides=`,`
  .userCard=`,`
  ?user-menu-open=`,`
  .visibility=`,`
  logo-name=`,`
>
  <div slot="main-menu">Main menu contents</div>
  <div slot="notifications">Notification contents</div>
  <div slot="apps">App drawer contents</div>
</modus-wc-navbar>
<script>
// Added this block to demonstrate how to handle navbar visibility settings using JavaScript.
//   const visibility = {
//     ai: true,
//     apps: true,
//     help: true,
//     logo: true,
//     mainMenu: true,
//     notifications: true,
//     search: true,
//     searchInput: true,
//     user: true,
//     };
//  const userCard = {
//   avatarAlt: 'Sonic',
//   avatarSrc: 'https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg',
//   email: 'sonic@trimble.com',
//   name: 'Sonic the Hedgehog',
// };
// const navbar = document.querySelector('modus-wc-navbar');
// navbar.visibility = visibility;
// navbar.userCard = userCard;
<\/script>

    `])),n["apps-menu-open"],n.condensed,n["condensed-menu-open"],o(n["custom-class"]),n["main-menu-open"],n["notifications-menu-open"],o(n["search-debounce-ms"]),n["search-input-open"],o(n["text-overrides"]),n["user-card"],n["user-menu-open"],n.visibility,n["logo-name"])},i={...A},r={render:n=>{function a(e){e.currentTarget.parentElement?.querySelector("#custom-user-menu")?.classList.toggle("hidden")}return u(g||(g=f([`
      <div id="custom-menu-and-slots">
        <style>
          #custom-menu-and-slots .modus-wc-navbar {
            align-items: center;
            display: flex;
            gap: 0.2rem;
            padding: 0 1rem;
            width: 100%;
          }
          .modus-wc-card-body {
            padding: 1rem;
          }
          #custom-menu-and-slots .modus-wc-navbar-center,
          #custom-menu-and-slots .modus-wc-navbar-end,
          #custom-menu-and-slots .modus-wc-navbar-start {
            align-items: center;
            display: flex;
            flex: 1;
          }
          #custom-menu-and-slots .modus-wc-navbar-center {
            background: #d9d9d969;
            justify-content: center;
          }
          #custom-menu-and-slots .modus-wc-navbar-end {
            background: #d9d9d969;
            justify-content: flex-end;
          }
          #custom-menu-and-slots .modus-wc-navbar-start {
            background: #d9d9d969;
            justify-content: flex-start;
          }
          #custom-user-menu {
            position: absolute;
            right: 10px;
            top: 50px;
            z-index: 1000;
          }
          #custom-user-menu.hidden {
            display: none;
          }
          .custom-user-email {
            font-size: 0.8rem;
          }
          .custom-user-icon {
            cursor: pointer;
            margin-inline-start: 8px;
            margin-inline-end: 8px;
            position: relative;
            top: 3px;
          }
          .custom-user-menu-header {
            border-bottom: 1px solid #e0e0e0;
            margin-bottom: 8px;
            padding: 8px 16px;
          }
          .custom-user-menu-title {
            font-weight: bold;
          }
          div[id^='story--components-navbar--custom-menu-and-slots'] {
            border: 1px dashed black;
            height: 365px;
          }
          .menu-item {
            align-items: center;
            cursor: pointer;
            display: flex;
            padding: 8px;
          }
          .slot-bg {
            align-items: center;
            display: flex;
            font-weight: 600;
            height: 40px;
            justify-content: center;
            opacity: 0.4;
          }
        </style>
        <modus-wc-navbar
          ?apps-menu-open=`,`
          ?condensed=`,`
          ?condensed-menu-open=`,`
          custom-class=`,`
          ?main-menu-open=`,`
          ?notifications-menu-open=`,`
          search-debounce-ms=`,`
          ?search-input-open=`,`
          .textOverrides=`,`
          .userCard=`,`
          ?user-menu-open=`,`
          .visibility=`,`
        >
          <div slot="main-menu">Main menu contents</div>
          <div slot="notifications">Notification contents</div>
          <div slot="apps">App drawer contents</div>

          <!-- Slots demonstration -->
          <div slot="start">
            <div class="slot-bg">Left slot</div>
          </div>
          <div slot="center">
            <div class="slot-bg">Center slot</div>
          </div>
          <div slot="end">
            <div class="slot-bg">Right slot</div>
            <div class="custom-user-icon" @click=`,`>
              <modus-wc-avatar
                alt="Sonic the Hedgehog"
                img-src="https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg"
                size="xs"
                shape="circle"
              ></modus-wc-avatar>
            </div>

            <!-- Custom user menu -->
            <modus-wc-card id="custom-user-menu" bordered="true">
              <div class="custom-user-menu-header">
                <div class="custom-user-menu-title">Custom Menu</div>
                <div class="custom-user-email">custom.user@example.com</div>
              </div>
              <div class="menu-item">
                <span class="menu-item-icon"
                  ><modus-wc-icon
                    name="settings_solid"
                    size="16px"
                  ></modus-wc-icon
                ></span>
                <span class="custom-user-icon">Account Settings</span>
              </div>
              <div class="menu-item">
                <span class="menu-item-icon"
                  ><modus-wc-icon
                    name="person_solid"
                    size="16px"
                  ></modus-wc-icon
                ></span>
                <span class="custom-user-icon">Profile</span>
              </div>
              <div class="menu-item">
                <span class="menu-item-icon"
                  ><modus-wc-icon name="sign_out" size="16px"></modus-wc-icon
                ></span>
                <span class="custom-user-icon">Logout</span>
              </div>
            </modus-wc-card>
          </div>
        </modus-wc-navbar>
      </div>
      <script>
        // Added this block to demonstrate how to toggle a custom user menu and manage navbar visibility settings using JavaScript.
        // const toggleCustomUserMenu = (e) => {
        //    const customIcon = e.currentTarget;
        //    const menu = customIcon.parentElement?.querySelector('#custom-user-menu');
        //    menu?.classList.toggle('hidden');
        // };
        //  const navbar = document.querySelector('modus-wc-navbar');
        //  const userIcon = document.querySelector('.custom-user-icon');
        //  if (userIcon) {
        //     userIcon.addEventListener('click', toggleCustomUserMenu);
        //   }
        //  if (navbar) {
        //   navbar.visibility = {
        //     ai: false,
        //     apps: false,
        //     help: false,
        //     logo: true,
        //     mainMenu: false,
        //     notifications: false,
        //     search: false,
        //     searchInput: false,
        //     user: false
        //   };
        // }
      <\/script>
    `])),n["apps-menu-open"],n.condensed,n["condensed-menu-open"],o(n["custom-class"]),n["main-menu-open"],n["notifications-menu-open"],o(n["search-debounce-ms"]),n["search-input-open"],o(n["text-overrides"]),n["user-card"],n["user-menu-open"],{ai:!1,apps:!1,help:!1,mainMenu:!1,notifications:!1,search:!1,searchInput:!1,user:!1},a)}},c={render:n=>u`
    <style>
      .logo-small .modus-wc-logo {
        width: 90px;
      }

      .logo-large .modus-wc-logo {
        width: 140px;
      }

      .wrapper {
        display: flex;
        flex-direction: column;
        gap: 40px;
        font-family: sans-serif;
      }

      .navbar-frame {
        border: 1px dashed black;
        height: 360px;
        width: 100%;
        overflow: hidden;
        box-sizing: border-box;
      }
      .navbar-frame-outer {
        border: 1px dashed black;
      }

      [slot='main-menu'] {
        background-color: #0063a3;
        color: white;
        height: 400px;
      }
    </style>

    <div class="wrapper">
      <div>
        <div class="navbar-frame-outer">
          <div class="navbar-frame">
            <modus-wc-navbar
              search-debounce-ms="300"
              logo-name="trimble"
              custom-class="logo-small"
              .userCard=${n["user-card"]}
            >
              <div slot="main-menu">Main menu contents</div>
              <div slot="notifications">Notification contents</div>
              <div slot="apps">App drawer contents</div>
            </modus-wc-navbar>
          </div>
        </div>
      </div>

      <div>
        <div class="navbar-frame-outer">
          <div class="navbar-frame">
            <modus-wc-navbar
              search-debounce-ms="300"
              logo-name="trimble"
              custom-class="logo-large"
              .userCard=${n["user-card"]}
            >
              <div slot="main-menu">Main menu contents</div>
              <div slot="notifications">Notification contents</div>
              <div slot="apps">App drawer contents</div>
            </modus-wc-navbar>
          </div>
        </div>
      </div>
    </div>
  `},d={render:n=>{if(!customElements.get("navbar-shadow-host")){const a=y({componentTag:"modus-wc-navbar",propsMapper:(e,s)=>{const t=s;if(t.condensed=!!e.condensed,t.customClass=e["custom-class"]||"",t.logoName=e["logo-name"],t.searchDebounceMs=e["search-debounce-ms"]??300,t.textOverrides=e["text-overrides"],t.userCard=e["user-card"],t.visibility=e.visibility,!s.querySelector('[slot="main-menu"]')){const l=document.createElement("div");l.setAttribute("slot","main-menu"),l.textContent="Main menu contents";const m=document.createElement("div");m.setAttribute("slot","notifications"),m.textContent="Notification contents";const p=document.createElement("div");p.setAttribute("slot","apps"),p.textContent="App drawer contents",s.appendChild(l),s.appendChild(m),s.appendChild(p);const w=s.getRootNode(),v=document.createElement("style");v.textContent=`
              :host {
                display: block;
                border: 1px dashed black;
                height: 360px;
                overflow: hidden;
              }
              [slot='main-menu'] {
                background-color: #0063a3;
                color: white;
                height: 400px;
              }
            `,w.appendChild(v)}}});customElements.define("navbar-shadow-host",a)}return u`<navbar-shadow-host
      .props=${{...n}}
    ></navbar-shadow-host>`}},L=["Default","CustomMenuAndSlots","CustomLogoSizes","ShadowDomParent"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{ ...Template }",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    function toggleCustomUserMenu(e) {
      const customIcon = e.currentTarget;
      const menu = customIcon.parentElement?.querySelector('#custom-user-menu');
      menu?.classList.toggle('hidden');
    }
    return html\`
      <div id="custom-menu-and-slots">
        <style>
          #custom-menu-and-slots .modus-wc-navbar {
            align-items: center;
            display: flex;
            gap: 0.2rem;
            padding: 0 1rem;
            width: 100%;
          }
          .modus-wc-card-body {
            padding: 1rem;
          }
          #custom-menu-and-slots .modus-wc-navbar-center,
          #custom-menu-and-slots .modus-wc-navbar-end,
          #custom-menu-and-slots .modus-wc-navbar-start {
            align-items: center;
            display: flex;
            flex: 1;
          }
          #custom-menu-and-slots .modus-wc-navbar-center {
            background: #d9d9d969;
            justify-content: center;
          }
          #custom-menu-and-slots .modus-wc-navbar-end {
            background: #d9d9d969;
            justify-content: flex-end;
          }
          #custom-menu-and-slots .modus-wc-navbar-start {
            background: #d9d9d969;
            justify-content: flex-start;
          }
          #custom-user-menu {
            position: absolute;
            right: 10px;
            top: 50px;
            z-index: 1000;
          }
          #custom-user-menu.hidden {
            display: none;
          }
          .custom-user-email {
            font-size: 0.8rem;
          }
          .custom-user-icon {
            cursor: pointer;
            margin-inline-start: 8px;
            margin-inline-end: 8px;
            position: relative;
            top: 3px;
          }
          .custom-user-menu-header {
            border-bottom: 1px solid #e0e0e0;
            margin-bottom: 8px;
            padding: 8px 16px;
          }
          .custom-user-menu-title {
            font-weight: bold;
          }
          div[id^='story--components-navbar--custom-menu-and-slots'] {
            border: 1px dashed black;
            height: 365px;
          }
          .menu-item {
            align-items: center;
            cursor: pointer;
            display: flex;
            padding: 8px;
          }
          .slot-bg {
            align-items: center;
            display: flex;
            font-weight: 600;
            height: 40px;
            justify-content: center;
            opacity: 0.4;
          }
        </style>
        <modus-wc-navbar
          ?apps-menu-open=\${args['apps-menu-open']}
          ?condensed=\${args.condensed}
          ?condensed-menu-open=\${args['condensed-menu-open']}
          custom-class=\${ifDefined(args['custom-class'])}
          ?main-menu-open=\${args['main-menu-open']}
          ?notifications-menu-open=\${args['notifications-menu-open']}
          search-debounce-ms=\${ifDefined(args['search-debounce-ms'])}
          ?search-input-open=\${args['search-input-open']}
          .textOverrides=\${ifDefined(args['text-overrides'])}
          .userCard=\${args['user-card']}
          ?user-menu-open=\${args['user-menu-open']}
          .visibility=\${{
            ai: false,
            apps: false,
            help: false,
            mainMenu: false,
            notifications: false,
            search: false,
            searchInput: false,
            user: false,
          }}
        >
          <div slot="main-menu">Main menu contents</div>
          <div slot="notifications">Notification contents</div>
          <div slot="apps">App drawer contents</div>

          <!-- Slots demonstration -->
          <div slot="start">
            <div class="slot-bg">Left slot</div>
          </div>
          <div slot="center">
            <div class="slot-bg">Center slot</div>
          </div>
          <div slot="end">
            <div class="slot-bg">Right slot</div>
            <div class="custom-user-icon" @click=\${toggleCustomUserMenu}>
              <modus-wc-avatar
                alt="Sonic the Hedgehog"
                img-src="https://i1.sndcdn.com/artworks-000405996468-wmh3uv-t500x500.jpg"
                size="xs"
                shape="circle"
              ></modus-wc-avatar>
            </div>

            <!-- Custom user menu -->
            <modus-wc-card id="custom-user-menu" bordered="true">
              <div class="custom-user-menu-header">
                <div class="custom-user-menu-title">Custom Menu</div>
                <div class="custom-user-email">custom.user@example.com</div>
              </div>
              <div class="menu-item">
                <span class="menu-item-icon"
                  ><modus-wc-icon
                    name="settings_solid"
                    size="16px"
                  ></modus-wc-icon
                ></span>
                <span class="custom-user-icon">Account Settings</span>
              </div>
              <div class="menu-item">
                <span class="menu-item-icon"
                  ><modus-wc-icon
                    name="person_solid"
                    size="16px"
                  ></modus-wc-icon
                ></span>
                <span class="custom-user-icon">Profile</span>
              </div>
              <div class="menu-item">
                <span class="menu-item-icon"
                  ><modus-wc-icon name="sign_out" size="16px"></modus-wc-icon
                ></span>
                <span class="custom-user-icon">Logout</span>
              </div>
            </modus-wc-card>
          </div>
        </modus-wc-navbar>
      </div>
      <script>
        // Added this block to demonstrate how to toggle a custom user menu and manage navbar visibility settings using JavaScript.
        // const toggleCustomUserMenu = (e) => {
        //    const customIcon = e.currentTarget;
        //    const menu = customIcon.parentElement?.querySelector('#custom-user-menu');
        //    menu?.classList.toggle('hidden');
        // };
        //  const navbar = document.querySelector('modus-wc-navbar');
        //  const userIcon = document.querySelector('.custom-user-icon');
        //  if (userIcon) {
        //     userIcon.addEventListener('click', toggleCustomUserMenu);
        //   }
        //  if (navbar) {
        //   navbar.visibility = {
        //     ai: false,
        //     apps: false,
        //     help: false,
        //     logo: true,
        //     mainMenu: false,
        //     notifications: false,
        //     search: false,
        //     searchInput: false,
        //     user: false
        //   };
        // }
      <\/script>
    \`;
  },
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => html\`
    <style>
      .logo-small .modus-wc-logo {
        width: 90px;
      }

      .logo-large .modus-wc-logo {
        width: 140px;
      }

      .wrapper {
        display: flex;
        flex-direction: column;
        gap: 40px;
        font-family: sans-serif;
      }

      .navbar-frame {
        border: 1px dashed black;
        height: 360px;
        width: 100%;
        overflow: hidden;
        box-sizing: border-box;
      }
      .navbar-frame-outer {
        border: 1px dashed black;
      }

      [slot='main-menu'] {
        background-color: #0063a3;
        color: white;
        height: 400px;
      }
    </style>

    <div class="wrapper">
      <div>
        <div class="navbar-frame-outer">
          <div class="navbar-frame">
            <modus-wc-navbar
              search-debounce-ms="300"
              logo-name="trimble"
              custom-class="logo-small"
              .userCard=\${args['user-card']}
            >
              <div slot="main-menu">Main menu contents</div>
              <div slot="notifications">Notification contents</div>
              <div slot="apps">App drawer contents</div>
            </modus-wc-navbar>
          </div>
        </div>
      </div>

      <div>
        <div class="navbar-frame-outer">
          <div class="navbar-frame">
            <modus-wc-navbar
              search-debounce-ms="300"
              logo-name="trimble"
              custom-class="logo-large"
              .userCard=\${args['user-card']}
            >
              <div slot="main-menu">Main menu contents</div>
              <div slot="notifications">Notification contents</div>
              <div slot="apps">App drawer contents</div>
            </modus-wc-navbar>
          </div>
        </div>
      </div>
    </div>
  \`,
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    if (!customElements.get('navbar-shadow-host')) {
      const NavbarShadowHost = createShadowHostClass<NavbarArgs>({
        componentTag: 'modus-wc-navbar',
        propsMapper: (v: NavbarArgs, el: HTMLElement) => {
          const navbarEl = el as unknown as {
            condensed: boolean;
            customClass: string;
            logoName: LogoName;
            searchDebounceMs: number;
            textOverrides: INavbarTextOverrides;
            userCard: INavbarUserCard;
            visibility: INavbarVisibility;
          };
          navbarEl.condensed = Boolean(v.condensed);
          navbarEl.customClass = v['custom-class'] || '';
          navbarEl.logoName = v['logo-name'];
          navbarEl.searchDebounceMs = v['search-debounce-ms'] ?? 300;
          navbarEl.textOverrides = v['text-overrides'] as INavbarTextOverrides;
          navbarEl.userCard = v['user-card'];
          navbarEl.visibility = v.visibility as INavbarVisibility;

          if (!el.querySelector('[slot="main-menu"]')) {
            const mainMenu = document.createElement('div');
            mainMenu.setAttribute('slot', 'main-menu');
            mainMenu.textContent = 'Main menu contents';

            const notifications = document.createElement('div');
            notifications.setAttribute('slot', 'notifications');
            notifications.textContent = 'Notification contents';

            const apps = document.createElement('div');
            apps.setAttribute('slot', 'apps');
            apps.textContent = 'App drawer contents';

            el.appendChild(mainMenu);
            el.appendChild(notifications);
            el.appendChild(apps);

            // Inject slot styles into shadow root (matches Default story styling)
            const shadowRoot = el.getRootNode() as ShadowRoot;
            const styleEl = document.createElement('style');
            styleEl.textContent = \`
              :host {
                display: block;
                border: 1px dashed black;
                height: 360px;
                overflow: hidden;
              }
              [slot='main-menu'] {
                background-color: #0063a3;
                color: white;
                height: 400px;
              }
            \`;
            shadowRoot.appendChild(styleEl);
          }
        },
      });
      customElements.define('navbar-shadow-host', NavbarShadowHost);
    }

    return html\`<navbar-shadow-host
      .props=\${{ ...args }}
    ></navbar-shadow-host>\`;
  },
}`,...d.parameters?.docs?.source}}};export{c as CustomLogoSizes,r as CustomMenuAndSlots,i as Default,d as ShadowDomParent,L as __namedExportsOrder,z as default};
