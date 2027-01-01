import{b as h}from"./iframe-9d7aBhBL.js";import{o as s}from"./if-defined-oqQDXXPY.js";import{w as g}from"./decorator-C9-BrV6F.js";import"./preload-helper-PPVm8Dsz.js";const f=["center","top","bottom","left","right","top left","top right","bottom left","bottom right"],m="https://images.pexels.com/photos/5146774/pexels-photo-5146774.jpeg",b={title:"Components/Image",component:"modus-wc-image",args:{src:m,alt:"A zebra drinks from a pond",fit:"default",shape:"square",size:"md","crop-position":"center"},argTypes:{"crop-position":{control:{type:"select"},options:f},fit:{control:{type:"select"},options:["default","contain","scale-down","none"]},shape:{control:{type:"select"},options:["square","rounded"]},size:{control:{type:"select"},options:["sm","md","lg","xl"]}},decorators:[g],parameters:{actions:{handles:["imageLoad","imageError"]},docs:{description:{component:"\nA resilient atomic image component wrapping the native `<img>` tag with consistent sizing tokens,\naspect-ratio control, an accessible error fallback, and WCAG 2.2 compliance."}}}},e={render:t=>h`
    <modus-wc-image
      src=${t.src}
      alt=${s(t.alt)}
      size=${s(t.size)}
      shape=${s(t.shape)}
      fit=${s(t.fit)}
      crop-position=${s(t["crop-position"])}
      custom-class=${s(t["custom-class"])}
    ></modus-wc-image>
  `},o={...e,parameters:{docs:{description:{story:'Default rendering with `fit="default"` and `size="md"` (288×192 px). The image fills the fixed box completely — non-matching aspect ratios are **cropped** equally from the center edges with no distortion.'}}}},i={...e,args:{fit:"contain"},parameters:{docs:{description:{story:'`fit="contain"` — the image scales down to fit **entirely** inside the hard-locked box while preserving its original aspect ratio. Areas not covered by the image show the background (letterbox/pillarbox effect).'}}}},a={...e,args:{fit:"scale-down"},parameters:{docs:{description:{story:'`fit="scale-down"` — the container uses `max-width / max-height` from the `size` token instead of hard-locked dimensions. If the image is larger than the target it is scaled down proportionally; if smaller it renders at its intrinsic size. The box shrinks to fit the image.'}}}},n={...e,args:{fit:"none"},parameters:{docs:{description:{story:'`fit="none"` — the image renders at its **intrinsic pixel size** with no scaling applied. The container is still hard-locked to the `size` token dimensions, so any part of the image that exceeds the box is clipped by `overflow: hidden`.'}}}},r={...e,args:{shape:"rounded"},parameters:{docs:{description:{story:'Applies a `16 px` border-radius to the image container via `shape="rounded"`. All size variants use the same radius value.'}}}},c={render:()=>h`
    <div
      style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-end;"
    >
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          sm — 128×128 px
        </p>
        <modus-wc-image
          src=${m}
          alt="Small"
          size="sm"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          md — 288×192 px (default)
        </p>
        <modus-wc-image
          src=${m}
          alt="Medium"
          size="md"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          lg — 384×256 px
        </p>
        <modus-wc-image
          src=${m}
          alt="Large"
          size="lg"
          fit="default"
        ></modus-wc-image>
      </div>
    </div>
  `,parameters:{docs:{description:{story:'\nAll available size tokens side by side (xl omitted for layout reasons — it is 1486×384 px).\nFor `fit="scale-down"` these values act as `max-width / max-height` constraints rather than fixed dimensions.\n\n| `size` | Width | Height |\n|---------|-------|--------|\n| `sm` | 128 px | 128 px |\n| `md` *(default)* | 288 px | 192 px |\n| `lg` | 384 px | 256 px |\n| `xl` | 1486 px | 384 px |\n        '}}}},p={...e,args:{alt:""},parameters:{docs:{description:{story:"When `alt` is empty or whitespace-only the image is treated as decorative: an empty `alt` attribute is set so screen readers skip it."}}}},d={...e,args:{"crop-position":"top"},parameters:{docs:{description:{story:'`crop-position` maps to CSS `object-position` and controls which part of the image stays visible when it is cropped (`fit="default"`) or letterboxed (`fit="contain"`). Defaults to `center` for backward compatibility. Use the **crop-position** control to try `top`, `bottom`, `left`, `right`, and compound values such as `top left`.\n\n**Note:** For custom offsets (e.g. percentage values), set `custom-class` and target `.modus-wc-image-img` with `object-position` in your stylesheet.'}}}},l={...e,args:{src:"https://example.com/this-image-does-not-exist.png",alt:"A missing image"},parameters:{docs:{description:{story:"When the image URL fails to load the broken image icon is hidden and a `modus-wc-icon` fallback (`image_disabled`) is rendered; the container keeps the accessible name from `alt`."}}}},v=["Default","FitContain","FitScaleDown","FitNone","Rounded","AllSizes","DecorativeImage","CropPosition","ErrorFallback"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Template,
  parameters: {
    docs: {
      description: {
        story:
          'Default rendering with \`fit="default"\` and \`size="md"\` (288×192 px). The image fills the fixed box completely — non-matching aspect ratios are **cropped** equally from the center edges with no distortion.',
      },
    },
  },
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: { fit: 'contain' },
  parameters: {
    docs: {
      description: {
        story:
          '\`fit="contain"\` — the image scales down to fit **entirely** inside the hard-locked box while preserving its original aspect ratio. Areas not covered by the image show the background (letterbox/pillarbox effect).',
      },
    },
  },
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: { fit: 'scale-down' },
  parameters: {
    docs: {
      description: {
        story:
          '\`fit="scale-down"\` — the container uses \`max-width / max-height\` from the \`size\` token instead of hard-locked dimensions. If the image is larger than the target it is scaled down proportionally; if smaller it renders at its intrinsic size. The box shrinks to fit the image.',
      },
    },
  },
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: { fit: 'none' },
  parameters: {
    docs: {
      description: {
        story:
          '\`fit="none"\` — the image renders at its **intrinsic pixel size** with no scaling applied. The container is still hard-locked to the \`size\` token dimensions, so any part of the image that exceeds the box is clipped by \`overflow: hidden\`.',
      },
    },
  },
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: { shape: 'rounded' },
  parameters: {
    docs: {
      description: {
        story:
          'Applies a \`16 px\` border-radius to the image container via \`shape="rounded"\`. All size variants use the same radius value.',
      },
    },
  },
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => html\`
    <div
      style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-end;"
    >
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          sm — 128×128 px
        </p>
        <modus-wc-image
          src=\${SAMPLE_IMAGE}
          alt="Small"
          size="sm"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          md — 288×192 px (default)
        </p>
        <modus-wc-image
          src=\${SAMPLE_IMAGE}
          alt="Medium"
          size="md"
          fit="default"
        ></modus-wc-image>
      </div>
      <div>
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600;">
          lg — 384×256 px
        </p>
        <modus-wc-image
          src=\${SAMPLE_IMAGE}
          alt="Large"
          size="lg"
          fit="default"
        ></modus-wc-image>
      </div>
    </div>
  \`,
  parameters: {
    docs: {
      description: {
        story: \`
All available size tokens side by side (xl omitted for layout reasons — it is 1486×384 px).
For \\\`fit="scale-down"\\\` these values act as \\\`max-width / max-height\\\` constraints rather than fixed dimensions.

| \\\`size\\\` | Width | Height |
|---------|-------|--------|
| \\\`sm\\\` | 128 px | 128 px |
| \\\`md\\\` *(default)* | 288 px | 192 px |
| \\\`lg\\\` | 384 px | 256 px |
| \\\`xl\\\` | 1486 px | 384 px |
        \`,
      },
    },
  },
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: { alt: '' },
  parameters: {
    docs: {
      description: {
        story:
          'When \`alt\` is empty or whitespace-only the image is treated as decorative: an empty \`alt\` attribute is set so screen readers skip it.',
      },
    },
  },
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{\n  ...Template,\n  args: { 'crop-position': 'top' },\n  parameters: {\n    docs: {\n      description: {\n        story:\n          '`crop-position` maps to CSS `object-position` and controls which part of the image stays visible when it is cropped (`fit=\"default\"`) or letterboxed (`fit=\"contain\"`). Defaults to `center` for backward compatibility. Use the **crop-position** control to try `top`, `bottom`, `left`, `right`, and compound values such as `top left`.\\n\\n**Note:** For custom offsets (e.g. percentage values), set `custom-class` and target `.modus-wc-image-img` with `object-position` in your stylesheet.',\n      },\n    },\n  },\n}",...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    src: 'https://example.com/this-image-does-not-exist.png',
    alt: 'A missing image',
  },
  parameters: {
    docs: {
      description: {
        story:
          'When the image URL fails to load the broken image icon is hidden and a \`modus-wc-icon\` fallback (\`image_disabled\`) is rendered; the container keeps the accessible name from \`alt\`.',
      },
    },
  },
}`,...l.parameters?.docs?.source}}};export{c as AllSizes,d as CropPosition,p as DecorativeImage,o as Default,l as ErrorFallback,i as FitContain,n as FitNone,a as FitScaleDown,r as Rounded,v as __namedExportsOrder,b as default};
