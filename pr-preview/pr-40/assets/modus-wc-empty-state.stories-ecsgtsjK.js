import{b as d}from"./iframe-Dpebou7o.js";import{o as m}from"./if-defined-DLNkpkXv.js";import{i as _}from"./keyed--E6zpnSJ.js";import{r as b}from"./decorator-YNGFAeKI.js";import{c as S}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";import"./directive-DoeGSK_T.js";const g={selection_plus:{displayName:"Selection plus",path:"illustrations/compact/selection-plus.svg",category:"compact",layoutVariant:"compact"},symbol_info:{displayName:"Symbol info",path:"illustrations/compact/symbol-info.svg",category:"compact",layoutVariant:"compact"},add_user:{displayName:"Add user",path:"illustrations/compact/add-user.svg",category:"compact",layoutVariant:"compact"},landscape:{displayName:"Landscape",path:"illustrations/landscape/landscape.svg",category:"landscape",layoutVariant:"illustration"},api:{displayName:"API",path:"illustrations/api/api.svg",category:"api",layoutVariant:"illustration"},api_plugin:{displayName:"API plugin",path:"illustrations/api/api-plugin.svg",category:"api",layoutVariant:"illustration"},documents_empty:{displayName:"Documents empty",path:"illustrations/documents/documents-empty.svg",category:"documents",layoutVariant:"illustration"},cloud_access:{displayName:"Cloud access",path:"illustrations/clouds/cloud-access.svg",category:"clouds",layoutVariant:"illustration"},store_settings:{displayName:"Store settings",path:"illustrations/stores/store-settings.svg",category:"stores",layoutVariant:"illustration"},error_404:{displayName:"404 error",path:"illustrations/errors/error-404.svg",category:"errors",layoutVariant:"error"},error_404_page:{displayName:"404 page",path:"illustrations/errors/error-404-page.svg",category:"errors",layoutVariant:"error"}},u={compact:"selection_plus",illustration:"landscape",error:"error_404"};function y(t){return Object.entries(g).filter(([,e])=>e.layoutVariant===t).map(([e])=>e)}const v=Object.keys(g),h=y("compact"),I=y("illustration"),f=y("error"),R={title:"Components/Empty State",component:"modus-wc-empty-state",decorators:[b],args:{variant:"compact",illustration:u.compact,heading:"Title for Empty State",subtitle:"Subtitle","action-label":"Action"},argTypes:{variant:{control:{type:"select"},options:["compact","illustration","error"]},illustration:{control:{type:"select"},options:v,table:{type:{summary:"EmptyStateIllustration"}}}},parameters:{actions:{handles:["actionClick"]},docs:{description:{component:"Use the `illustration` prop to choose a bundled graphic. Allowed values depend on `variant`. **Default** exposes all layout variants; **Compact**, **Illustration**, and **Error404** stories limit controls to that variant’s illustrations."}}}},o={render:(t,e)=>d`${_(e.id,d`
        <modus-wc-empty-state
          variant="${t.variant}"
          .illustration=${t.illustration}
          heading="${t.heading}"
          subtitle="${m(t.subtitle)}"
          action-label="${m(t["action-label"])}"
          custom-class="${m(t["custom-class"])}"
          @actionClick=${a=>a}
        ></modus-wc-empty-state>
      `)}`},n={...o,parameters:{docs:{description:{story:"Playground with `variant` (`compact`, `illustration`, `error`) and the full illustration list. Pick a layout variant, then choose any bundled illustration (mismatches fall back to that variant’s default)."}}}},r={...o,argTypes:{variant:{control:!1,table:{disable:!0}},illustration:{control:{type:"select"},options:h,table:{type:{summary:"EmptyStateIllustration"}}}},parameters:{docs:{description:{story:'`variant="compact"`. `illustration` options: `selection_plus`, `symbol_info`, `add_user`. Default illustration: `selection_plus`.'}}},args:{variant:"compact",illustration:u.compact}},l={...o,argTypes:{variant:{control:!1,table:{disable:!0}},illustration:{control:{type:"select"},options:I,table:{type:{summary:"EmptyStateIllustration"}}}},parameters:{docs:{description:{story:'`variant="illustration"`. `illustration` options: `landscape`, `api`, `api_plugin`, `documents_empty`, `cloud_access`, `store_settings`. Default: `landscape`.'}}},args:{variant:"illustration",illustration:u.illustration}},i={...o,argTypes:{variant:{control:!1,table:{disable:!0}},illustration:{control:{type:"select"},options:f,table:{type:{summary:"EmptyStateIllustration"}}}},parameters:{docs:{description:{story:'`variant="error"`. `illustration` options: `error_404`, `error_404_page`. Default: `error_404`.'}}},args:{variant:"error",illustration:u.error,heading:"404 Page Not Found",subtitle:"Helpful message that conveys the purpose of the screen. (max of 3 Lines) This is where line three will be!"}},c={...o,argTypes:{variant:{control:!1,table:{disable:!0}},illustration:{control:{type:"select"},options:h,table:{type:{summary:"EmptyStateIllustration"}}}},parameters:{docs:{description:{story:"Compact layout without an action button. `illustration` options match **Compact**."}}},args:{variant:"compact",illustration:"selection_plus",heading:"Nothing here yet",subtitle:"Create your first item to populate this view.","action-label":void 0}},p={render:t=>{if(!customElements.get("empty-state-shadow-host")){const e=S({componentTag:"modus-wc-empty-state",propsMapper:(a,T)=>{const s=T;s.variant=a.variant,s.illustration=a.illustration,s.heading=a.heading,s.subtitle=a.subtitle,s.actionLabel=a["action-label"],s.customClass=a["custom-class"]||""}});customElements.define("empty-state-shadow-host",e)}return d`<empty-state-shadow-host
      .props=${{...t}}
    ></empty-state-shadow-host>`}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Template,
  parameters: {
    docs: {
      description: {
        story: 'Playground with \`variant\` (\`compact\`, \`illustration\`, \`error\`) and the full illustration list. Pick a layout variant, then choose any bundled illustration (mismatches fall back to that variant’s default).'
      }
    }
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  ...Template,
  argTypes: {
    variant: {
      control: false,
      table: {
        disable: true
      }
    },
    illustration: {
      control: {
        type: 'select'
      },
      options: COMPACT_ILLUSTRATION_OPTIONS,
      table: {
        type: {
          summary: 'EmptyStateIllustration'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`variant="compact"\`. \`illustration\` options: \`selection_plus\`, \`symbol_info\`, \`add_user\`. Default illustration: \`selection_plus\`.'
      }
    }
  },
  args: {
    variant: 'compact',
    illustration: DEFAULT_ILLUSTRATION_BY_VARIANT.compact
  }
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Template,
  argTypes: {
    variant: {
      control: false,
      table: {
        disable: true
      }
    },
    illustration: {
      control: {
        type: 'select'
      },
      options: ILLUSTRATION_LAYOUT_OPTIONS,
      table: {
        type: {
          summary: 'EmptyStateIllustration'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`variant="illustration"\`. \`illustration\` options: \`landscape\`, \`api\`, \`api_plugin\`, \`documents_empty\`, \`cloud_access\`, \`store_settings\`. Default: \`landscape\`.'
      }
    }
  },
  args: {
    variant: 'illustration',
    illustration: DEFAULT_ILLUSTRATION_BY_VARIANT.illustration
  }
}`,...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Template,
  argTypes: {
    variant: {
      control: false,
      table: {
        disable: true
      }
    },
    illustration: {
      control: {
        type: 'select'
      },
      options: ERROR_ILLUSTRATION_OPTIONS,
      table: {
        type: {
          summary: 'EmptyStateIllustration'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: '\`variant="error"\`. \`illustration\` options: \`error_404\`, \`error_404_page\`. Default: \`error_404\`.'
      }
    }
  },
  args: {
    variant: 'error',
    illustration: DEFAULT_ILLUSTRATION_BY_VARIANT.error,
    heading: '404 Page Not Found',
    subtitle: 'Helpful message that conveys the purpose of the screen. (max of 3 Lines) This is where line three will be!'
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...Template,
  argTypes: {
    variant: {
      control: false,
      table: {
        disable: true
      }
    },
    illustration: {
      control: {
        type: 'select'
      },
      options: COMPACT_ILLUSTRATION_OPTIONS,
      table: {
        type: {
          summary: 'EmptyStateIllustration'
        }
      }
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Compact layout without an action button. \`illustration\` options match **Compact**.'
      }
    }
  },
  args: {
    variant: 'compact',
    illustration: 'selection_plus',
    heading: 'Nothing here yet',
    subtitle: 'Create your first item to populate this view.',
    'action-label': undefined
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    if (!customElements.get('empty-state-shadow-host')) {
      const EmptyStateShadowHost = createShadowHostClass<EmptyStateArgs>({
        componentTag: 'modus-wc-empty-state',
        propsMapper: (v: EmptyStateArgs, el: HTMLElement) => {
          const emptyStateEl = el as unknown as {
            variant: EmptyStateVariant;
            illustration?: EmptyStateIllustration;
            heading: string;
            subtitle?: string;
            actionLabel?: string;
            customClass: string;
          };
          emptyStateEl.variant = v.variant;
          emptyStateEl.illustration = v.illustration;
          emptyStateEl.heading = v.heading;
          emptyStateEl.subtitle = v.subtitle;
          emptyStateEl.actionLabel = v['action-label'];
          emptyStateEl.customClass = v['custom-class'] || '';
        }
      });
      customElements.define('empty-state-shadow-host', EmptyStateShadowHost);
    }
    return html\`<empty-state-shadow-host
      .props=\${{
      ...args
    }}
    ></empty-state-shadow-host>\`;
  }
}`,...p.parameters?.docs?.source}}};const P=["Default","Compact","Illustration","Error404","WithoutAction","ShadowDomParent"];export{r as Compact,n as Default,i as Error404,l as Illustration,p as ShadowDomParent,c as WithoutAction,P as __namedExportsOrder,R as default};
