import{b as s}from"./iframe-Z3UhAWHx.js";import{o as a}from"./if-defined-ZaME3h_t.js";import{w as c}from"./decorator-CFz9kpuI.js";import{c as m}from"./shadow-host-helper-DX0JvItv.js";import"./preload-helper-PPVm8Dsz.js";const d={firstPage:"First page",lastPage:"Last page",nextPage:"Next page",page:"Page {0}",previousPage:"Previous page"},f={title:"Components/Pagination",component:"modus-wc-pagination",args:{"aria-label-values":d,count:5,"custom-class":"",page:1,size:"md"},argTypes:{"aria-label-values":{control:"object",description:"Custom aria label values for pagination buttons",table:{type:{detail:`
            Interface: IAriaLabelValues
            Properties:
            - firstPage (string, optional): Aria label for the first page button
            - lastPage (string, optional): Aria label for the last page button
            - nextPage (string, optional): Aria label for the next page button
            - page (string, optional): Aria label for the page number button. Use {0} as placeholder for the page number
            - previousPage (string, optional): Aria label for the previous page button
          `}}},size:{control:{type:"select"},options:["xs","sm","md","lg","xl"]}},decorators:[c],parameters:{actions:{handles:["pageChange"]},docs:{description:{component:`
## Event Interface Documentation

The pageChange event emits an object with the following interface:

\`\`\`typescript
interface IPageChange {
  /** The number of the newly selected page */
  newPage: number;
  /** The number of the previously selected page */
  prevPage: number;
}
\`\`\`
        `}}}},o={render:e=>s`
    <modus-wc-pagination
      .ariaLabelValues=${e["aria-label-values"]}
      count=${e.count}
      custom-class=${a(e["custom-class"])}
      next-button-text="${a(e["next-button-text"])}"
      page=${e.page}
      prev-button-text="${a(e["prev-button-text"])}"
      size=${a(e.size)}
    ></modus-wc-pagination>
  `},i={args:{count:1e6,page:123456},render:e=>s`
    <modus-wc-pagination
      .ariaLabelValues=${e["aria-label-values"]}
      count=${e.count}
      custom-class=${a(e["custom-class"])}
      next-button-text="${a(e["next-button-text"])}"
      page=${e.page}
      prev-button-text="${a(e["prev-button-text"])}"
      size=${a(e.size)}
    ></modus-wc-pagination>
  `},r={parameters:{controls:{disable:!0}},render:e=>s`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${["xs","sm","md","lg","xl"].map(g=>s`
          <modus-wc-pagination
            .ariaLabelValues=${e["aria-label-values"]}
            count=${e.count}
            page=${e.page}
            size=${g}
          ></modus-wc-pagination>
        `)}
    </div>
  `},p={render:e=>{if(!customElements.get("pagination-shadow-host")){const g=m({componentTag:"modus-wc-pagination",propsMapper:(t,u)=>{const n=u;n.ariaLabelValues=t["aria-label-values"],n.count=t.count,n.customClass=t["custom-class"]||"",n.nextButtonText=t["next-button-text"]??"",n.page=t.page,n.prevButtonText=t["prev-button-text"]??"",n.size=t.size??"md"}});customElements.define("pagination-shadow-host",g)}return s`<pagination-shadow-host
      .props=${{...e}}
    ></pagination-shadow-host>`}},l={parameters:{docs:{description:{story:"\n#### Breaking Changes\n\n  - In 1.0 the pagination component incorporated ellipses to indicate page skips. In 2.0, the component\n  has been simplified to only show at most 5 page buttons relative to current page with previous/next\n  and first/last navigation buttons.\n  - In 1.0 the `active-page` prop was used, while 2.0 uses `page` instead.\n  - The `pageChange` event in 1.0 emitted just the page number value. In 2.0, it emits an object\n  with `newPage` and `prevPage` properties.\n  - Size values have changed from verbose names (`small`, `medium`, `large`) to abbreviations (`xs`, `sm`, `md`, `lg`, `xl`).\n\n#### Prop Mapping\n\n| 1.0 Prop              | 2.0 Prop           | Notes                                                       |\n|-----------------------|--------------------|-------------------------------------------------------------|\n| active-page           | page               |                                                             |\n| aria-label            | aria-label         |                                                             |\n| max-page              | count              |                                                             |\n| min-page              |                    | Not carried over, minimum page is always 1                  |\n| next-page-button-text | next-button-text   |                                                             |\n| prev-page-button-text | prev-button-text   |                                                             |\n| size                  | size               | `small` → `sm`, `medium` → `md`, `large` → `lg`. Supported values: `xs`, `sm`, `md`, `lg`, `xl` |\n\n#### Event Mapping\n\n| 1.0 Event   | 2.0 Event   | Notes                                                   |\n|-------------|-------------|---------------------------------------------------------|\n| pageChange  | pageChange  | Now emits an object with `newPage` and `prevPage`   |\n        "}},controls:{disable:!0},canvas:{disable:!0}},render:()=>s`<div></div>`},$=["Default","LargePageNumbers","AllSizes","ShadowDomParent","Migration"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args) => html\`
    <modus-wc-pagination
      .ariaLabelValues=\${args['aria-label-values']}
      count=\${args.count}
      custom-class=\${ifDefined(args['custom-class'])}
      next-button-text="\${ifDefined(args['next-button-text'])}"
      page=\${args.page}
      prev-button-text="\${ifDefined(args['prev-button-text'])}"
      size=\${ifDefined(args.size)}
    ></modus-wc-pagination>
  \`,
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    count: 1000000,
    page: 123456,
  },
  render: (args) => html\`
    <modus-wc-pagination
      .ariaLabelValues=\${args['aria-label-values']}
      count=\${args.count}
      custom-class=\${ifDefined(args['custom-class'])}
      next-button-text="\${ifDefined(args['next-button-text'])}"
      page=\${args.page}
      prev-button-text="\${ifDefined(args['prev-button-text'])}"
      size=\${ifDefined(args.size)}
    ></modus-wc-pagination>
  \`,
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: { disable: true },
  },
  render: (args) => html\`
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      \${['xs', 'sm', 'md', 'lg', 'xl'].map(
        (size) => html\`
          <modus-wc-pagination
            .ariaLabelValues=\${args['aria-label-values']}
            count=\${args.count}
            page=\${args.page}
            size=\${size}
          ></modus-wc-pagination>
        \`
      )}
    </div>
  \`,
}`,...r.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    if (!customElements.get('pagination-shadow-host')) {
      const PaginationShadowHost = createShadowHostClass<PaginationArgs>({
        componentTag: 'modus-wc-pagination',
        propsMapper: (v: PaginationArgs, el: HTMLElement) => {
          const paginationEl = el as unknown as {
            ariaLabelValues: IAriaLabelValues | undefined;
            count: number;
            customClass: string;
            nextButtonText: string;
            page: number;
            prevButtonText: string;
            size: string;
          };
          paginationEl.ariaLabelValues = v['aria-label-values'];
          paginationEl.count = v.count;
          paginationEl.customClass = v['custom-class'] || '';
          paginationEl.nextButtonText = v['next-button-text'] ?? '';
          paginationEl.page = v.page;
          paginationEl.prevButtonText = v['prev-button-text'] ?? '';
          paginationEl.size = v.size ?? 'md';
        },
      });
      customElements.define('pagination-shadow-host', PaginationShadowHost);
    }

    return html\`<pagination-shadow-host
      .props=\${{ ...args }}
    ></pagination-shadow-host>\`;
  },
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{\n  parameters: {\n    docs: {\n      description: {\n        story: `\n#### Breaking Changes\n\n  - In 1.0 the pagination component incorporated ellipses to indicate page skips. In 2.0, the component\n  has been simplified to only show at most 5 page buttons relative to current page with previous/next\n  and first/last navigation buttons.\n  - In 1.0 the \\`active-page\\` prop was used, while 2.0 uses \\`page\\` instead.\n  - The \\`pageChange\\` event in 1.0 emitted just the page number value. In 2.0, it emits an object\n  with \\`newPage\\` and \\`prevPage\\` properties.\n  - Size values have changed from verbose names (\\`small\\`, \\`medium\\`, \\`large\\`) to abbreviations (\\`xs\\`, \\`sm\\`, \\`md\\`, \\`lg\\`, \\`xl\\`).\n\n#### Prop Mapping\n\n| 1.0 Prop              | 2.0 Prop           | Notes                                                       |\n|-----------------------|--------------------|-------------------------------------------------------------|\n| active-page           | page               |                                                             |\n| aria-label            | aria-label         |                                                             |\n| max-page              | count              |                                                             |\n| min-page              |                    | Not carried over, minimum page is always 1                  |\n| next-page-button-text | next-button-text   |                                                             |\n| prev-page-button-text | prev-button-text   |                                                             |\n| size                  | size               | \\`small\\` → \\`sm\\`, \\`medium\\` → \\`md\\`, \\`large\\` → \\`lg\\`. Supported values: \\`xs\\`, \\`sm\\`, \\`md\\`, \\`lg\\`, \\`xl\\` |\n\n#### Event Mapping\n\n| 1.0 Event   | 2.0 Event   | Notes                                                   |\n|-------------|-------------|---------------------------------------------------------|\n| pageChange  | pageChange  | Now emits an object with \\`newPage\\` and \\`prevPage\\`   |\n        `,\n      },\n    },\n    controls: { disable: true },\n    canvas: { disable: true },\n  },\n  render: () => html`<div></div>`,\n}",...l.parameters?.docs?.source}}};export{r as AllSizes,o as Default,i as LargePageNumbers,l as Migration,p as ShadowDomParent,$ as __namedExportsOrder,f as default};
