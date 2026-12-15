import{b as o}from"./iframe-BVrWL6_i.js";import{o as c}from"./if-defined-Bd62HY8L.js";import{r as m}from"./decorator-YNGFAeKI.js";import{c as l}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const w={title:"Components/Avatar",component:"modus-wc-avatar",args:{alt:"Example avatar","img-src":"https://i.pinimg.com/474x/73/54/79/7354794bf3873c3ef2666f778da4bcac.jpg",shape:"circle",initials:"",size:"md"},argTypes:{shape:{control:{type:"select"},options:["circle","square"]},size:{control:{type:"select"},options:["xs","sm","md","lg","xl"]}},decorators:[m],parameters:{actions:{handles:["imageLoadError"]}}},p={render:a=>o`
      <modus-wc-avatar
        alt="${a.alt}"
        custom-class="${c(a["custom-class"])}"
        img-src="${a["img-src"]}"
        initials="${a.initials}"
        shape="${a.shape}"
        size="${a.size}"
      ></modus-wc-avatar>
    `},r={...p},e={render:a=>{if(!customElements.get("avatar-shadow-host")){const n=l({componentTag:"modus-wc-avatar",propsMapper:(s,i)=>{const t=i;t.alt=s.alt,t.customClass=s["custom-class"]||"",t.imgSrc=s["img-src"],t.initials=s.initials,t.shape=s.shape,t.size=s.size}});customElements.define("avatar-shadow-host",n)}return o`<avatar-shadow-host
      .props=${{...a}}
    ></avatar-shadow-host>`}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  ...Template
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('avatar-shadow-host')) {
      const AvatarShadowHost = createShadowHostClass<AvatarArgs>({
        componentTag: 'modus-wc-avatar',
        propsMapper: (v: AvatarArgs, el: HTMLElement) => {
          const avatarEl = el as unknown as {
            alt: string;
            customClass: string;
            imgSrc: string;
            initials: string;
            shape: string;
            size: string;
          };
          avatarEl.alt = v.alt;
          avatarEl.customClass = v['custom-class'] || '';
          avatarEl.imgSrc = v['img-src'];
          avatarEl.initials = v.initials;
          avatarEl.shape = v.shape;
          avatarEl.size = v.size;
        }
      });
      customElements.define('avatar-shadow-host', AvatarShadowHost);
    }
    return html\`<avatar-shadow-host
      .props=\${{
      ...args
    }}
    ></avatar-shadow-host>\`;
  }
}`,...e.parameters?.docs?.source}}};const E=["Default","ShadowDomParent"];export{r as Default,e as ShadowDomParent,E as __namedExportsOrder,w as default};
