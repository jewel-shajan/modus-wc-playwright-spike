import{b as S,s as ne}from"./iframe-Z3UhAWHx.js";import{o as f}from"./if-defined-ZaME3h_t.js";import{n as b}from"./ref-DA2Hjdxw.js";import"./preload-helper-PPVm8Dsz.js";import"./directive-DoeGSK_T.js";const de=`
<modus-wc-content-tree id="content-tree" aria-label="Content tree"></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // The application owns the data (the single source of truth).
  const nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  // Controlled state lives in the application.
  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1'];

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });
<\/script>
`,te=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
  selection-mode="multiple"
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  const nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1', '1-2'];
  let checkedNodeIds = ['1-2-1'];

  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const collectLeafIds = (node) =>
    node.children?.length
      ? node.children.flatMap(collectLeafIds)
      : [node.id];

  const setNodeChecked = (list, checkedIds, id, checked) => {
    const node = findNode(list, id);
    if (!node) return checkedIds;

    const next = new Set(checkedIds);
    collectLeafIds(node).forEach((leafId) =>
      checked ? next.add(leafId) : next.delete(leafId)
    );
    return [...next];
  };

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.checkedNodeIds = [...checkedNodeIds];
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('nodeCheckChange', (e) => {
    const { id, checked } = e.detail;
    checkedNodeIds = setNodeChecked(nodes, checkedNodeIds, id, checked);
    sync();
  });
<\/script>
`,oe=`
<!-- \`searchable\` renders the built-in search box; the toolbar's expand/collapse
     control stacks on its own row below it. Both are provided by the component. -->
<modus-wc-content-tree id="content-tree" aria-label="Content tree"></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  const nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  // Every node that has children — "expand all" opens all of them at once.
  const getExpandableNodeIds = (list) =>
    list.reduce((acc, node) => {
      const isLazyExpandable =
        !!node.hasChildren && node.children === undefined;
      const hasLoadedChildren = !!node.children?.length;

      if (hasLoadedChildren || isLazyExpandable) {
        acc.push(node.id);
        if (hasLoadedChildren) {
          acc.push(...getExpandableNodeIds(node.children));
        }
      }

      return acc;
    }, []);

  let selectedNodeId = '1-2-2';
  let expandedNodeIds = ['1', '1-2'];

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    // The component owns the search query internally; the app just enables it.
    tree.searchable = true;
    tree.toolbar = { expandCollapse: true };
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  // The toolbar's single expand/collapse-all toggle emits \`expandAllChange\`.
  tree.addEventListener('expandAllChange', (e) => {
    expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
    sync();
  });
<\/script>
`,se=`
<modus-wc-content-tree id="content-tree" aria-label="Content tree"></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // --- TreeStateManager-style immutable helpers (app owns the data) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getNodeLocation = (list, id, parentId) => {
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) return { parentId, index };
    for (const node of list) {
      if (node.children?.length) {
        const found = getNodeLocation(node.children, id, node.id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const addNode = (list, newNode, { parentId, index } = {}) => {
    if (!parentId) {
      const next = [...list];
      next.splice(index ?? next.length, 0, newNode);
      return next;
    }
    return list.map((node) => {
      if (node.id === parentId) {
        const children = node.children ? [...node.children] : [];
        children.splice(index ?? children.length, 0, newNode);
        return { ...node, children };
      }
      if (node.children?.length) {
        return { ...node, children: addNode(node.children, newNode, { parentId, index }) };
      }
      return node;
    });
  };

  const updateNode = (list, id, changes) =>
    list.map((node) => {
      if (node.id === id) return { ...node, ...changes };
      if (node.children?.length) {
        return { ...node, children: updateNode(node.children, id, changes) };
      }
      return node;
    });

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const cloneSubtree = (node, makeId) => ({
    ...node,
    id: makeId(),
    children: node.children?.map((c) => cloneSubtree(c, makeId)),
  });

  const duplicateNode = (list, id, makeId) => {
    const original = findNode(list, id);
    const location = getNodeLocation(list, id);
    if (!original || !location) return { nodes: list };
    const clone = cloneSubtree(original, makeId);
    return {
      nodes: addNode(list, clone, {
        parentId: location.parentId,
        index: location.index + 1,
      }),
      newId: clone.id,
    };
  };

  // Set a single node's OWN lock state (no data cascade). A locked parent
  // disables its subtree via the component's effective-disabled inheritance,
  // while each node keeps its own state — so unlocking a parent restores the
  // children to whatever they were before.
  const setNodeDisabled = (list, id, disabled) =>
    list.map((node) => {
      if (node.id === id) return { ...node, disabled };
      if (node.children?.length) {
        return { ...node, children: setNodeDisabled(node.children, id, disabled) };
      }
      return node;
    });

  // --- Controlled state, owned by the application ---
  let nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];
  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1', '1-2'];
  let editingNodeId = null;
  const freshIds = new Set();
  let idCounter = 0;
  const makeId = () => \`new-\${Date.now()}-\${idCounter++}\`;

  // Push every controlled prop from app state. Use \`null\` (not \`undefined\`) when
  // clearing \`editingNodeId\` — vanilla property assignment of \`undefined\` often
  // leaves the previous id on the host, so autofocus never re-arms.
  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.editingNodeId = editingNodeId;
  };

  const startEditing = (id, fresh) => {
    editingNodeId = id;
    if (fresh) freshIds.add(id);
    sync();
  };

  // Wait until the custom element is upgraded so the first prop assignments stick
  // (Storybook already has components defined; a standalone app may not).
  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('nodeEdit', (e) => {
    startEditing(e.detail.id, false);
  });

  tree.addEventListener('nodeDuplicate', (e) => {
    const result = duplicateNode(nodes, e.detail.id, makeId);
    nodes = result.nodes;
    if (result.newId) startEditing(result.newId, false);
    else sync();
  });

  tree.addEventListener('nodeAdd', (e) => {
    const { referenceId, position } = e.detail;
    const newId = makeId();
    const newNode = { id: newId, label: '' };
    if (position === 'child') {
      nodes = addNode(nodes, newNode, { parentId: referenceId });
      if (!expandedNodeIds.includes(referenceId)) {
        expandedNodeIds = [...expandedNodeIds, referenceId];
      }
    } else {
      const loc = getNodeLocation(nodes, referenceId);
      const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
      nodes = addNode(nodes, newNode, { parentId: loc?.parentId, index });
    }
    startEditing(newId, true);
  });

  tree.addEventListener('nodeDelete', (e) => {
    nodes = deleteNode(nodes, e.detail.id);
    sync();
  });

  tree.addEventListener('nodeRename', (e) => {
    const { id, label } = e.detail;
    nodes = updateNode(nodes, id, { label: label || 'Untitled' });
    freshIds.delete(id);
    editingNodeId = null;
    sync();
  });

  tree.addEventListener('nodeEditCancel', (e) => {
    const { id } = e.detail;
    if (freshIds.has(id)) nodes = deleteNode(nodes, id);
    freshIds.delete(id);
    editingNodeId = null;
    sync();
  });

  // The eye toggle flips a node's disabled state (cascading to descendants).
  tree.addEventListener('nodeVisibilityChange', (e) => {
    const { id, disabled } = e.detail;
    nodes = setNodeDisabled(nodes, id, disabled);
    sync();
  });
<\/script>
`,ie=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // --- TreeStateManager-style immutable helpers (app owns the data) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getNodeLocation = (list, id, parentId) => {
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) return { parentId, index };
    for (const node of list) {
      if (node.children?.length) {
        const found = getNodeLocation(node.children, id, node.id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const addNode = (list, newNode, { parentId, index } = {}) => {
    if (!parentId) {
      const next = [...list];
      next.splice(index ?? next.length, 0, newNode);
      return next;
    }
    return list.map((node) => {
      if (node.id === parentId) {
        const children = node.children ? [...node.children] : [];
        children.splice(index ?? children.length, 0, newNode);
        return { ...node, children };
      }
      if (node.children?.length) {
        return { ...node, children: addNode(node.children, newNode, { parentId, index }) };
      }
      return node;
    });
  };

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const moveNode = (list, id, target = {}) => {
    const node = findNode(list, id);
    if (!node) return list;
    return addNode(deleteNode(list, id), node, target);
  };

  // A node cannot be dropped into its own subtree (that would orphan it).
  const isDescendant = (list, ancestorId, nodeId) => {
    if (ancestorId === nodeId) return true;
    const ancestor = findNode(list, ancestorId);
    if (!ancestor?.children?.length) return false;
    return !!findNode(ancestor.children, nodeId);
  };

  // Resolve a relative drop (before/after = reorder siblings, inside = nest as
  // first child) into a new tree. Invalid moves return the input unchanged.
  const moveNodeRelative = (list, id, targetId, position) => {
    if (id === targetId) return list;
    const node = findNode(list, id);
    if (!node || !findNode(list, targetId)) return list;
    if (isDescendant(list, id, targetId)) return list;

    if (position === 'inside') {
      return moveNode(list, id, { parentId: targetId, index: 0 });
    }
    const without = deleteNode(list, id);
    const loc = getNodeLocation(without, targetId);
    if (!loc) return list;
    const index = loc.index + (position === 'after' ? 1 : 0);
    return addNode(without, node, { parentId: loc.parentId, index });
  };

  // --- Controlled state, owned by the application ---
  let nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];
  let selectedNodeId = '1-1';
  let expandedNodeIds = ['1', '1-2'];

  // Keyboard: focus a reorder handle, then Space or Enter to grab. Arrow keys
  // move the drop indicator (Right nests, Left promotes). Space or Enter drops
  // and emits \`nodeMove\`. Escape cancels; Tab cancels and continues tab order.
  //
  // Push every controlled prop from app state on each update (including
  // \`allowDragDrop\`, so it is not lost if sync runs before upgrade completes).
  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.allowDragDrop = true;
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  // Apply the drop, then keep a reparented target open so the moved node shows.
  tree.addEventListener('nodeMove', (e) => {
    const { id, targetId, position } = e.detail;
    nodes = moveNodeRelative(nodes, id, targetId, position);
    if (position === 'inside' && !expandedNodeIds.includes(targetId)) {
      expandedNodeIds = [...expandedNodeIds, targetId];
    }
    sync();
  });
<\/script>
`,ae=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  // Immutably set a node's children (marks lazy loading as complete). The app
  // owns the data; assign the result back to \`tree.nodes\`.
  const updateNode = (list, id, changes) =>
    list.map((node) => {
      if (node.id === id) return { ...node, ...changes };
      if (node.children?.length) {
        return { ...node, children: updateNode(node.children, id, changes) };
      }
      return node;
    });

  // --- Controlled state, owned by the application ---
  // Lazy nodes declare \`hasChildren: true\` but ship no \`children\` yet, so each
  // shows an expand chevron and defers its content until first opened.
  let nodes = [
    { id: 'documents', label: 'Documents', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
    { id: 'media', label: 'Media', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
    { id: 'empty', label: 'Empty Folder', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
    { id: 'readme', label: 'Read Me', icon: { name: 'info', variant: 'solid' } },
  ];
  let selectedNodeId = 'readme';
  let expandedNodeIds = [];

  // Children returned by the mock "server". The nested subfolder is itself lazy;
  // 'empty' resolves to [] and becomes a plain leaf once loaded.
  const loadChildren = (id) =>
    id === 'empty'
      ? []
      : [
          { id: id + '-1', label: 'First item', icon: { name: 'info', variant: 'solid' } },
          { id: id + '-2', label: 'Subfolder', icon: { name: 'folder_closed', variant: 'solid' }, hasChildren: true },
          { id: id + '-3', label: 'Last item', icon: { name: 'info', variant: 'solid' } },
        ];

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  // Fetch children on first expand, with a deliberate delay so the spinner is
  // visible. Assigning \`children\` (even []) ends the loading state.
  tree.addEventListener('nodeLoadChildren', (e) => {
    const { id } = e.detail;
    window.setTimeout(() => {
      nodes = updateNode(nodes, id, { children: loadChildren(id) });
      sync();
    }, 1200);
  });
<\/script>
`,le=`
<modus-wc-content-tree
  id="content-tree"
  aria-label="Content tree"
  selection-mode="multiple"
  searchable
></modus-wc-content-tree>

<script type="module">
  const tree = document.getElementById('content-tree');

  let nodes = [
    {
      id: '1',
      label: 'Project Files',
      icon: { name: 'folder_closed', variant: 'solid' },
      children: [
        { id: '1-1', label: 'Overview', icon: { name: 'info', variant: 'solid' } },
        {
          id: '1-2',
          label: 'Resources',
          icon: { name: 'folder_closed', variant: 'solid' },
          children: [
            { id: '1-2-1', label: 'Specifications', icon: { name: 'info', variant: 'solid' } },
            { id: '1-2-2', label: 'Search Index', icon: { name: 'search', variant: 'solid' } },
          ],
        },
        { id: '1-3', label: 'Archived', icon: { name: 'alert', variant: 'solid' } },
      ],
    },
    { id: '2', label: 'Settings', icon: { name: 'settings', variant: 'solid' } },
    { id: '3', label: 'Notifications', icon: { name: 'info', variant: 'solid' } },
  ];

  let expandedNodeIds = ['1', '1-2'];
  let selectedNodeId = '1-1';
  let checkedNodeIds = ['1-2-1'];

  // --- State Manager helpers (owned by the application) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const collectLeafIds = (node) =>
    node.children?.length ? node.children.flatMap(collectLeafIds) : [node.id];

  const setNodeChecked = (list, checkedIds, id, checked) => {
    const node = findNode(list, id);
    if (!node) return checkedIds;
    const next = new Set(checkedIds);
    collectLeafIds(node).forEach((leafId) =>
      checked ? next.add(leafId) : next.delete(leafId)
    );
    return [...next];
  };

  const getExpandableNodeIds = (list) =>
    list.reduce((acc, node) => {
      const isLazyExpandable =
        !!node.hasChildren && node.children === undefined;
      const hasLoadedChildren = !!node.children?.length;

      if (hasLoadedChildren || isLazyExpandable) {
        acc.push(node.id);
        if (hasLoadedChildren) {
          acc.push(...getExpandableNodeIds(node.children));
        }
      }

      return acc;
    }, []);

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const deleteNodes = (list, ids) =>
    ids.reduce((acc, id) => deleteNode(acc, id), list);

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.checkedNodeIds = [...checkedNodeIds];
    // Toolbar config: toggle each control on/off.
    tree.toolbar = { expandCollapse: true, delete: true };
    // Built-in search box that filters the tree internally.
    tree.searchable = true;
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...new Set([...expandedNodeIds, id])]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('nodeCheckChange', (e) => {
    const { id, checked } = e.detail;
    checkedNodeIds = setNodeChecked(nodes, checkedNodeIds, id, checked);
    sync();
  });

  // Expand-all / collapse-all from the toolbar toggle.
  tree.addEventListener('expandAllChange', (e) => {
    expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
    sync();
  });

  // Bulk delete of the checked nodes from the toolbar.
  tree.addEventListener('nodesDelete', (e) => {
    nodes = deleteNodes(nodes, e.detail.ids);
    checkedNodeIds = checkedNodeIds.filter((id) => !!findNode(nodes, id));
    sync();
  });
<\/script>
`,re=`
<style>
  .modus-wc-content-tree-empty-story {
    background-color: var(--modus-wc-color-base-page);
    display: flex;
    flex-direction: column;
    min-height: 24rem;
    width: 18rem;
  }

  .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree > modus-wc-tree-menu {
    display: none;
  }

  .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree {
    flex: 0 0 auto;
  }

  .modus-wc-content-tree-empty-story.is-empty .modus-wc-content-tree-empty-story-panel {
    align-items: center;
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--modus-wc-spacing-md);
    justify-content: center;
    padding: var(--modus-wc-spacing-lg);
  }

  .modus-wc-content-tree-empty-story:not(.is-empty) .modus-wc-content-tree-empty-story-panel {
    display: none;
  }

  .modus-wc-content-tree-empty-story-icon {
    color: var(--modus-wc-color-base-content-low-contrast);
    font-size: 4rem;
    line-height: 1;
    opacity: 0.6;
  }

  .modus-wc-content-tree-empty-story-title {
    color: var(--modus-wc-color-base-content-low-contrast);
    margin: 0;
    text-align: center;
  }
</style>

<div id="content-tree-shell" class="modus-wc-content-tree-empty-story is-empty">
  <modus-wc-content-tree id="content-tree" aria-label="Content tree" searchable></modus-wc-content-tree>
  <div id="content-tree-empty" class="modus-wc-content-tree-empty-story-panel">
    <modus-wc-icon
      custom-class="modus-wc-content-tree-empty-story-icon"
      decorative
      name="box_select"
      size="lg"
    ></modus-wc-icon>
    <modus-wc-typography
      custom-class="modus-wc-content-tree-empty-story-title"
      hierarchy="p"
      label="Empty content tree"
      size="lg"
    ></modus-wc-typography>
    <modus-wc-button id="create-node" color="primary" size="sm" variant="filled">
      <modus-wc-icon decorative name="add" size="xs"></modus-wc-icon>
      Create node
    </modus-wc-button>
  </div>
</div>

<script type="module">
  const tree = document.getElementById('content-tree');
  const shell = document.getElementById('content-tree-shell');
  const emptyPanel = document.getElementById('content-tree-empty');
  const createNodeButton = document.getElementById('create-node');

  // --- TreeStateManager-style immutable helpers (app owns the data) ---
  const findNode = (list, id) => {
    for (const node of list) {
      if (node.id === id) return node;
      if (node.children?.length) {
        const found = findNode(node.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getNodeLocation = (list, id, parentId) => {
    const index = list.findIndex((n) => n.id === id);
    if (index !== -1) return { parentId, index };
    for (const node of list) {
      if (node.children?.length) {
        const found = getNodeLocation(node.children, id, node.id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const getExpandableNodeIds = (list) =>
    list.reduce((acc, node) => {
      const isLazyExpandable =
        !!node.hasChildren && node.children === undefined;
      const hasLoadedChildren = !!node.children?.length;

      if (hasLoadedChildren || isLazyExpandable) {
        acc.push(node.id);
        if (hasLoadedChildren) {
          acc.push(...getExpandableNodeIds(node.children));
        }
      }

      return acc;
    }, []);

  const addNode = (list, newNode, { parentId, index } = {}) => {
    if (!parentId) {
      const next = [...list];
      next.splice(index ?? next.length, 0, newNode);
      return next;
    }
    return list.map((node) => {
      if (node.id === parentId) {
        const children = node.children ? [...node.children] : [];
        children.splice(index ?? children.length, 0, newNode);
        return { ...node, children };
      }
      if (node.children?.length) {
        return { ...node, children: addNode(node.children, newNode, { parentId, index }) };
      }
      return node;
    });
  };

  const updateNode = (list, id, changes) =>
    list.map((node) => {
      if (node.id === id) return { ...node, ...changes };
      if (node.children?.length) {
        return { ...node, children: updateNode(node.children, id, changes) };
      }
      return node;
    });

  const deleteNode = (list, id) =>
    list
      .filter((node) => node.id !== id)
      .map((node) =>
        node.children?.length
          ? { ...node, children: deleteNode(node.children, id) }
          : node
      );

  const cloneSubtree = (node, makeId) => ({
    ...node,
    id: makeId(),
    children: node.children?.map((c) => cloneSubtree(c, makeId)),
  });

  const duplicateNode = (list, id, makeId) => {
    const original = findNode(list, id);
    const location = getNodeLocation(list, id);
    if (!original || !location) return { nodes: list };
    const clone = cloneSubtree(original, makeId);
    return {
      nodes: addNode(list, clone, {
        parentId: location.parentId,
        index: location.index + 1,
      }),
      newId: clone.id,
    };
  };

  const setNodeDisabled = (list, id, disabled) =>
    list.map((node) => {
      if (node.id === id) return { ...node, disabled };
      if (node.children?.length) {
        return { ...node, children: setNodeDisabled(node.children, id, disabled) };
      }
      return node;
    });

  // --- Controlled state, owned by the application ---
  let nodes = [];
  let selectedNodeId = null;
  let expandedNodeIds = [];
  let editingNodeId = null;
  const freshIds = new Set();
  let idCounter = 0;
  const makeId = () => \`new-\${Date.now()}-\${idCounter++}\`;

  const sync = () => {
    tree.nodes = nodes;
    tree.selectedNodeId = selectedNodeId;
    tree.expandedNodeIds = [...expandedNodeIds];
    tree.editingNodeId = editingNodeId;
    tree.toolbar = { expandCollapse: true };
    shell.classList.toggle('is-empty', nodes.length === 0);
    emptyPanel.hidden = nodes.length > 0;
  };

  const startEditing = (id, fresh) => {
    editingNodeId = id;
    if (fresh) freshIds.add(id);
    sync();
  };

  const createFirstNode = () => {
    const newId = makeId();
    nodes = [
      {
        id: newId,
        label: '',
        icon: { name: 'folder_closed', variant: 'solid' },
      },
    ];
    selectedNodeId = newId;
    startEditing(newId, true);
  };

  await customElements.whenDefined('modus-wc-content-tree');
  sync();

  createNodeButton.addEventListener('buttonClick', createFirstNode);

  tree.addEventListener('nodeSelect', (e) => {
    selectedNodeId = e.detail.id;
    sync();
  });

  tree.addEventListener('nodeExpandChange', (e) => {
    const { id, expanded } = e.detail;
    expandedNodeIds = expanded
      ? [...expandedNodeIds, id]
      : expandedNodeIds.filter((x) => x !== id);
    sync();
  });

  tree.addEventListener('expandAllChange', (e) => {
    expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
    sync();
  });

  tree.addEventListener('nodeEdit', (e) => {
    startEditing(e.detail.id, false);
  });

  tree.addEventListener('nodeDuplicate', (e) => {
    const result = duplicateNode(nodes, e.detail.id, makeId);
    nodes = result.nodes;
    if (result.newId) startEditing(result.newId, false);
    else sync();
  });

  tree.addEventListener('nodeAdd', (e) => {
    const { referenceId, position } = e.detail;
    const newId = makeId();
    const newNode = { id: newId, label: '' };
    if (position === 'child') {
      nodes = addNode(nodes, newNode, { parentId: referenceId });
      if (!expandedNodeIds.includes(referenceId)) {
        expandedNodeIds = [...expandedNodeIds, referenceId];
      }
    } else {
      const loc = getNodeLocation(nodes, referenceId);
      const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
      nodes = addNode(nodes, newNode, { parentId: loc?.parentId, index });
    }
    startEditing(newId, true);
  });

  tree.addEventListener('nodeDelete', (e) => {
    nodes = deleteNode(nodes, e.detail.id);
    freshIds.delete(e.detail.id);
    if (!findNode(nodes, selectedNodeId)) selectedNodeId = nodes[0]?.id ?? null;
    sync();
  });

  tree.addEventListener('nodeRename', (e) => {
    const { id, label } = e.detail;
    nodes = updateNode(nodes, id, { label: label || 'Untitled' });
    freshIds.delete(id);
    editingNodeId = null;
    sync();
  });

  tree.addEventListener('nodeEditCancel', (e) => {
    const { id } = e.detail;
    if (freshIds.has(id)) nodes = deleteNode(nodes, id);
    freshIds.delete(id);
    editingNodeId = null;
    if (!findNode(nodes, selectedNodeId)) selectedNodeId = nodes[0]?.id ?? null;
    sync();
  });

  tree.addEventListener('nodeVisibilityChange', (e) => {
    const { id, disabled } = e.detail;
    nodes = setNodeDisabled(nodes, id, disabled);
    sync();
  });
<\/script>
`,y=(n,e)=>{for(const t of n){if(t.id===e)return t;if(t.children?.length){const s=y(t.children,e);if(s)return s}}},E=(n,e,t={})=>{const{parentId:s,index:d}=t;if(!s){const o=[...n];return o.splice(d??o.length,0,e),o}return n.map(o=>{if(o.id===s){const i=o.children?[...o.children]:[];return i.splice(d??i.length,0,e),{...o,children:i}}if(o.children?.length){const i=E(o.children,e,t);return i===o.children?o:{...o,children:i}}return o})},j=(n,e,t)=>{let s=!1;const d=n.map(o=>{if(o.id===e)return s=!0,{...o,...t};if(o.children?.length){const i=j(o.children,e,t);return i===o.children?o:(s=!0,{...o,children:i})}return o});return s?d:n},C=(n,e)=>n.filter(t=>t.id!==e).map(t=>{if(!t.children?.length)return t;const s=C(t.children,e);return s===t.children?t:{...t,children:s}}),ce=(n,e)=>e.reduce((t,s)=>C(t,s),n),he=(n,e,t={})=>{const s=y(n,e);if(!s)return n;const d=C(n,e);return E(d,s,t)},T=(n,e,t)=>{const s=n.findIndex(d=>d.id===e);if(s!==-1)return{parentId:t,index:s};for(const d of n)if(d.children?.length){const o=T(d.children,e,d.id);if(o)return o}},pe=(n,e,t)=>{if(e===t)return!0;const s=y(n,e);return s?.children?.length?!!y(s.children,t):!1},ue=(n,e,t,s)=>{if(e===t)return n;const d=y(n,e);if(!d||!y(n,t)||pe(n,e,t))return n;if(s==="inside")return Q(y(n,t))?n:he(n,e,{parentId:t,index:0});const o=C(n,e),i=T(o,t);if(!i)return n;const p=i.index+(s==="after"?1:0);return E(o,d,{parentId:i.parentId,index:p})},G=(n,e)=>({...n,id:e(),children:n.children?.map(t=>G(t,e))}),J=(n,e,t)=>{const s=y(n,e),d=T(n,e);if(!s||!d)return{nodes:n};const o=G(s,t);return{nodes:E(n,o,{parentId:d.parentId,index:d.index+1}),newId:o.id}},Q=n=>!!n.hasChildren&&n.children===void 0,X=n=>Q(n)?[]:n.children?.length?n.children.flatMap(X):[n.id],U=n=>n.reduce((e,t)=>{const s=!!t.hasChildren&&t.children===void 0,d=!!t.children?.length;return(d||s)&&(e.push(t.id),d&&e.push(...U(t.children))),e},[]),Z=(n,e,t,s)=>{const d=y(n,t);if(!d)return e;const o=new Set(e);return X(d).forEach(i=>s?o.add(i):o.delete(i)),[...o]},Y=(n,e,t)=>{let s=!1;const d=n.map(o=>{if(o.id===e)return o.disabled===t?o:(s=!0,{...o,disabled:t});if(o.children?.length){const i=Y(o.children,e,t);return i===o.children?o:(s=!0,{...o,children:i})}return o});return s?d:n};ne();const{action:me}=__STORYBOOK_MODULE_ACTIONS__,r=(n,e)=>t=>{me(n)(t),e(t)},fe=(n,e)=>{if(n.length!==e.length)return!1;const t=new Set(e);return n.every(s=>t.has(s))},$=(n,e)=>{const t=n.expandedNodeIds;Array.isArray(t)&&fe(t,e)||(n.expandedNodeIds=[...e])},W=(n,e)=>{e.searchable!==void 0&&(n.searchable=e.searchable),e.toolbar!==void 0&&(n.toolbar=e.toolbar),e.filter!==void 0&&(n.filter=e.filter),e["allow-drag-drop"]!==void 0&&(n.allowDragDrop=e["allow-drag-drop"])},N=(n,e="solid")=>({name:n,variant:e}),v=[{id:"1",label:"Project Files",icon:N("folder_closed"),children:[{id:"1-1",label:"Overview",icon:N("info")},{id:"1-2",label:"Resources",icon:N("folder_closed"),children:[{id:"1-2-1",label:"Specifications",icon:N("info")},{id:"1-2-2",label:"Search Index",icon:N("search")}]},{id:"1-3",label:"Archived",icon:N("alert")}]},{id:"2",label:"Settings",icon:N("settings")},{id:"3",label:"Notifications",icon:N("info")}],ve={title:"Components/Content Tree",component:"modus-wc-content-tree",args:{"selection-mode":"single",size:"md"},argTypes:{"selection-mode":{control:{type:"select"},options:["single","multiple"]},size:{control:{type:"select"},options:["sm","md","lg"]},bordered:{control:"boolean"},searchable:{control:"boolean"},filter:{control:"text"},toolbar:{control:"object",description:"Configures the optional toolbar rendered above the tree.",table:{type:{detail:`
            Interface: IContentTreeToolbar
            Properties:
            - expandCollapse (boolean, optional): Show the expand-all / collapse-all toggle button
            - delete (boolean, optional): Show the delete button (enabled only when nodes are checked in multi-select)
          `}}},"allow-drag-drop":{control:"boolean"}}},R={parameters:{docs:{source:{code:de}}},render:n=>{let e,t="1-1",s=["1"];const d=()=>{e&&(e.nodes=v,e.selectedNodeId=t,$(e,s))},o=r("nodeSelect",p=>{t=p.detail.id,d()}),i=r("nodeExpandChange",p=>{const{id:h,expanded:c}=p.detail;s=c?[...s,h]:s.filter(m=>m!==h),d()});return S`
    <modus-wc-content-tree
      ${b(p=>{e=p??void 0,d()})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      custom-class=${f(n["custom-class"])}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${o}
      @nodeExpandChange=${i}
    ></modus-wc-content-tree>`}},Ie={nodes:[],selectedNodeId:void 0,expandedNodeIds:[],editingNodeId:void 0,freshIds:new Set,idCounter:0},_={args:{searchable:!0,toolbar:{expandCollapse:!0}},parameters:{docs:{source:{code:re}}},render:n=>{let e,t,s;const d=Ie,o=()=>`new-${Date.now()}-${d.idCounter++}`,i=()=>{const l=d.nodes.length===0;t?.classList.toggle("is-empty",l),s&&(s.hidden=!l),e&&(e.nodes=d.nodes,e.selectedNodeId=d.selectedNodeId,$(e,d.expandedNodeIds),e.editingNodeId=d.editingNodeId,W(e,n))},p=(l,a)=>{d.editingNodeId=l,a&&d.freshIds.add(l),i()},h=()=>{const l=o();d.nodes=[{id:l,label:"",icon:N("folder_closed")}],d.selectedNodeId=l,p(l,!0)},c=r("nodeSelect",l=>{d.selectedNodeId=l.detail.id,i()}),m=r("nodeExpandChange",l=>{const{id:a,expanded:u}=l.detail;d.expandedNodeIds=u?[...new Set([...d.expandedNodeIds,a])]:d.expandedNodeIds.filter(x=>x!==a),i()}),g=r("expandAllChange",l=>{d.expandedNodeIds=l.detail.expanded?U(d.nodes):[],i()}),I=r("nodeEdit",l=>{p(l.detail.id,!1)}),w=r("nodeDuplicate",l=>{const a=J(d.nodes,l.detail.id,o);d.nodes=a.nodes,a.newId?p(a.newId,!1):i()}),k=r("nodeAdd",l=>{const{referenceId:a,position:u}=l.detail,x=o(),L={id:x,label:""};if(u==="child")d.nodes=E(d.nodes,L,{parentId:a}),d.expandedNodeIds.includes(a)||(d.expandedNodeIds=[...d.expandedNodeIds,a]);else{const D=T(d.nodes,a),z=(D?.index??0)+(u==="below"?1:0);d.nodes=E(d.nodes,L,{parentId:D?.parentId,index:z})}p(x,!0)}),A=r("nodeDelete",l=>{d.nodes=C(d.nodes,l.detail.id),d.freshIds.delete(l.detail.id),y(d.nodes,d.selectedNodeId??"")||(d.selectedNodeId=d.nodes[0]?.id),i()}),H=r("nodeRename",l=>{const{id:a,label:u}=l.detail;d.nodes=j(d.nodes,a,{label:u||"Untitled"}),d.freshIds.delete(a),d.editingNodeId=void 0,i()}),K=r("nodeEditCancel",l=>{const{id:a}=l.detail;d.freshIds.has(a)&&(d.nodes=C(d.nodes,a)),d.freshIds.delete(a),d.editingNodeId=void 0,y(d.nodes,d.selectedNodeId??"")||(d.selectedNodeId=d.nodes[0]?.id),i()}),q=r("nodeVisibilityChange",l=>{const{id:a,disabled:u}=l.detail;d.nodes=Y(d.nodes,a,u),i()});return S`
    <style>
      .modus-wc-content-tree-empty-story {
        background-color: var(--modus-wc-color-base-page);
        display: flex;
        flex-direction: column;
        min-height: 24rem;
        width: 18rem;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree > modus-wc-tree-menu {
        display: none;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree {
        flex: 0 0 auto;
      }

      .modus-wc-content-tree-empty-story.is-empty .modus-wc-content-tree-empty-story-panel {
        align-items: center;
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        gap: var(--modus-wc-spacing-md);
        justify-content: center;
        padding: var(--modus-wc-spacing-lg);
      }

      .modus-wc-content-tree-empty-story:not(.is-empty) .modus-wc-content-tree-empty-story-panel {
        display: none;
      }

      .modus-wc-content-tree-empty-story-icon {
        color: var(--modus-wc-color-base-content-low-contrast);
        font-size: 4rem;
        line-height: 1;
        opacity: 0.6;
      }

      .modus-wc-content-tree-empty-story-title {
        color: var(--modus-wc-color-base-content-low-contrast);
        margin: 0;
        text-align: center;
      }
    </style>
    <div
      class="modus-wc-content-tree-empty-story is-empty"
      ${b(l=>{t=l??void 0,i()})}
    >
      <modus-wc-content-tree
        ${b(l=>{e=l??void 0,i()})}
        aria-label="Content tree"
        ?bordered=${n.bordered}
        custom-class=${f(n["custom-class"])}
        selection-mode=${f(n["selection-mode"])}
        size=${f(n.size)}
        @nodeSelect=${c}
        @nodeExpandChange=${m}
        @expandAllChange=${g}
        @nodeEdit=${I}
        @nodeDuplicate=${w}
        @nodeAdd=${k}
        @nodeDelete=${A}
        @nodeRename=${H}
        @nodeEditCancel=${K}
        @nodeVisibilityChange=${q}
      ></modus-wc-content-tree>
      <div
        class="modus-wc-content-tree-empty-story-panel"
        ${b(l=>{s=l??void 0,i()})}
      >
        <modus-wc-icon
          custom-class="modus-wc-content-tree-empty-story-icon"
          decorative
          name="box_select"
          size="lg"
        ></modus-wc-icon>
        <modus-wc-typography
          custom-class="modus-wc-content-tree-empty-story-title"
          hierarchy="p"
          label="Empty content tree"
          size="lg"
        ></modus-wc-typography>
        <modus-wc-button
          color="primary"
          size="sm"
          variant="filled"
          @buttonClick=${h}
        >
          <modus-wc-icon decorative name="add" size="xs"></modus-wc-icon>
          Create node
        </modus-wc-button>
      </div>
    </div>`}},M={args:{"selection-mode":"multiple"},parameters:{docs:{source:{code:te}}},render:n=>{let e,t="1-1",s=["1","1-2"],d=["1-2-1"];const o=()=>{e&&(e.nodes=v,e.selectedNodeId=t,$(e,s),e.checkedNodeIds=[...d])},i=r("nodeSelect",c=>{t=c.detail.id,o()}),p=r("nodeExpandChange",c=>{const{id:m,expanded:g}=c.detail;s=g?[...s,m]:s.filter(I=>I!==m),o()}),h=r("nodeCheckChange",c=>{const{id:m,checked:g}=c.detail;d=Z(v,d,m,g),o()});return S`
    <modus-wc-content-tree
      ${b(c=>{e=c??void 0,o()})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      custom-class=${f(n["custom-class"])}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${i}
      @nodeExpandChange=${p}
      @nodeCheckChange=${h}
    ></modus-wc-content-tree>`}},B={args:{"selection-mode":"multiple",searchable:!0,toolbar:{expandCollapse:!0,delete:!0}},parameters:{docs:{source:{code:le}}},render:n=>{let e,t=structuredClone(v),s="1-1",d=["1","1-2"],o=["1-2-1"];const i=()=>{e&&(e.nodes=t,e.selectedNodeId=s,$(e,d),e.checkedNodeIds=[...o],W(e,n))},p=r("nodeSelect",I=>{s=I.detail.id,i()}),h=r("nodeExpandChange",I=>{const{id:w,expanded:k}=I.detail;d=k?[...new Set([...d,w])]:d.filter(A=>A!==w),i()}),c=r("nodeCheckChange",I=>{const{id:w,checked:k}=I.detail;o=Z(t,o,w,k),i()}),m=r("expandAllChange",I=>{d=I.detail.expanded?U(t):[],i()}),g=r("nodesDelete",I=>{t=ce(t,I.detail.ids),o=o.filter(w=>!!y(t,w)),i()});return S`
    <modus-wc-content-tree
      ${b(I=>{e=I??void 0,i()})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      custom-class=${f(n["custom-class"])}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${p}
      @nodeExpandChange=${h}
      @nodeCheckChange=${c}
      @expandAllChange=${m}
      @nodesDelete=${g}
    ></modus-wc-content-tree>`}},P={args:{searchable:!0,toolbar:{expandCollapse:!0}},parameters:{docs:{source:{code:oe}}},render:n=>{let e,t="1-2-2",s=["1","1-2"];const d=()=>{e&&(e.nodes=v,e.selectedNodeId=t,$(e,s),W(e,n))},o=r("nodeSelect",h=>{t=h.detail.id,d()}),i=r("nodeExpandChange",h=>{const{id:c,expanded:m}=h.detail;s=m?[...new Set([...s,c])]:s.filter(g=>g!==c),d()}),p=r("expandAllChange",h=>{s=h.detail.expanded?U(v):[],d()});return S`
    <modus-wc-content-tree
      ${b(h=>{e=h??void 0,d()})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${o}
      @nodeExpandChange=${i}
      @expandAllChange=${p}
    ></modus-wc-content-tree>`}},F={parameters:{docs:{source:{code:se}}},render:n=>{let e,t=structuredClone(v),s="1-1",d=["1","1-2"],o;const i=new Set;let p=0;const h=()=>`new-${Date.now()}-${p++}`,c=()=>{e&&(e.nodes=t,e.selectedNodeId=s,$(e,d),e.editingNodeId=o)},m=(a,u)=>{o=a,u&&i.add(a),c()},g=r("nodeSelect",a=>{s=a.detail.id,c()}),I=r("nodeExpandChange",a=>{const{id:u,expanded:x}=a.detail;d=x?[...d,u]:d.filter(L=>L!==u),c()}),w=r("nodeEdit",a=>{m(a.detail.id,!1)}),k=r("nodeDuplicate",a=>{const u=J(t,a.detail.id,h);t=u.nodes,u.newId?m(u.newId,!1):c()}),A=r("nodeAdd",a=>{const{referenceId:u,position:x}=a.detail,L=h(),D={id:L,label:""};if(x==="child")t=E(t,D,{parentId:u}),d.includes(u)||(d=[...d,u]);else{const z=T(t,u),ee=(z?.index??0)+(x==="below"?1:0);t=E(t,D,{parentId:z?.parentId,index:ee})}m(L,!0)}),H=r("nodeDelete",a=>{t=C(t,a.detail.id),i.delete(a.detail.id),c()}),K=r("nodeRename",a=>{const{id:u,label:x}=a.detail;t=j(t,u,{label:x||"Untitled"}),i.delete(u),o=void 0,c()}),q=r("nodeEditCancel",a=>{const{id:u}=a.detail;i.has(u)&&(t=C(t,u)),i.delete(u),o=void 0,c()}),l=r("nodeVisibilityChange",a=>{const{id:u,disabled:x}=a.detail;t=Y(t,u,x),c()});return S`
    <modus-wc-content-tree
      ${b(a=>{e=a??void 0,c()})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      custom-class=${f(n["custom-class"])}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${g}
      @nodeExpandChange=${I}
      @nodeEdit=${w}
      @nodeDuplicate=${k}
      @nodeAdd=${A}
      @nodeDelete=${H}
      @nodeRename=${K}
      @nodeEditCancel=${q}
      @nodeVisibilityChange=${l}
    ></modus-wc-content-tree>`}},V={args:{"allow-drag-drop":!0},parameters:{docs:{description:{story:`
Keyboard reordering uses the same drop rules as pointer drag.

1. Tab to a row's reorder handle.
2. Press Space or Enter to grab. The row fades, as with pointer drag, and the indicator starts at its original position.
3. Arrow Up and Arrow Down move the indicator. Arrow Right nests into the row above the indicator. Arrow Left moves the indicator out one level.
4. Press Space or Enter to drop. The tree emits \`nodeMove\` (nothing moves when dropped on the original position).
5. Press Escape to cancel, or Tab to cancel and move focus on.

When a parent row has focus (not grabbed), Arrow Right expands it and Arrow Left collapses it.
        `},source:{code:ie}}},render:n=>{let e,t=structuredClone(v),s="1-1",d=["1","1-2"];const o=()=>{e&&(e.nodes=t,e.selectedNodeId=s,$(e,d),W(e,n))},i=r("nodeSelect",c=>{s=c.detail.id,o()}),p=r("nodeExpandChange",c=>{const{id:m,expanded:g}=c.detail;d=g?[...new Set([...d,m])]:d.filter(I=>I!==m),o()}),h=r("nodeMove",c=>{const{id:m,targetId:g,position:I}=c.detail;t=ue(t,m,g,I),I==="inside"&&!d.includes(g)&&(d=[...d,g]),o()});return S`
    <modus-wc-content-tree
      ${b(c=>{e=c??void 0,o()})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      custom-class=${f(n["custom-class"])}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${i}
      @nodeExpandChange=${p}
      @nodeMove=${h}
    ></modus-wc-content-tree>`}},ge=()=>[{id:"documents",label:"Documents",icon:N("folder_closed"),hasChildren:!0},{id:"media",label:"Media",icon:N("folder_closed"),hasChildren:!0},{id:"empty",label:"Empty Folder",icon:N("folder_closed"),hasChildren:!0},{id:"readme",label:"Read Me",icon:N("info")}],Ne={nodes:ge(),selectedNodeId:"readme",expandedNodeIds:[],pendingLoadIds:new Set},xe=n=>n==="empty"?[]:[{id:`${n}-1`,label:"First item",icon:N("info")},{id:`${n}-2`,label:"Subfolder",icon:N("folder_closed"),hasChildren:!0},{id:`${n}-3`,label:"Last item",icon:N("info")}],O={parameters:{docs:{source:{code:ae}}},render:n=>{let e;const t=Ne,s=()=>{e&&(e.nodes=t.nodes,e.selectedNodeId=t.selectedNodeId,$(e,t.expandedNodeIds))},d=r("nodeSelect",p=>{t.selectedNodeId=p.detail.id,s()}),o=r("nodeExpandChange",p=>{const{id:h,expanded:c}=p.detail;t.expandedNodeIds=c?[...new Set([...t.expandedNodeIds,h])]:t.expandedNodeIds.filter(m=>m!==h),s()}),i=r("nodeLoadChildren",p=>{const{id:h}=p.detail;t.pendingLoadIds.has(h)||(t.pendingLoadIds.add(h),window.setTimeout(()=>{t.nodes=j(t.nodes,h,{children:xe(h)}),t.pendingLoadIds.delete(h),s()},1200))});return S`
    <modus-wc-content-tree
      ${b(p=>{if(!p){e=void 0;return}const h=p;e!==h&&(e=h,s())})}
      aria-label="Content tree"
      ?bordered=${n.bordered}
      custom-class=${f(n["custom-class"])}
      selection-mode=${f(n["selection-mode"])}
      size=${f(n.size)}
      @nodeSelect=${d}
      @nodeExpandChange=${o}
      @nodeLoadChildren=${i}
    ></modus-wc-content-tree>`}},Se=["Default","BuildTree","MultiSelect","Toolbar","SearchFilter","TransactionalMenu","DragAndDrop","LazyLoading"];R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: contentTreeDefaultSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1'];

    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = sampleNodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        expandedNodeIds = expanded
          ? [...expandedNodeIds, id]
          : expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        treeEl = (el as ContentTreeElement) ?? undefined;
        sync();
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
    ></modus-wc-content-tree>\`;
  },
}`,...R.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    searchable: true,
    toolbar: { expandCollapse: true },
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeBuildSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    let shellEl: HTMLElement | undefined;
    let emptyPanelEl: HTMLElement | undefined;
    const state = buildTreeStoryState;
    const makeId = () => \`new-\${Date.now()}-\${state.idCounter++}\`;

    const sync = () => {
      const isEmpty = state.nodes.length === 0;
      shellEl?.classList.toggle('is-empty', isEmpty);
      if (emptyPanelEl) emptyPanelEl.hidden = !isEmpty;
      if (!treeEl) return;
      treeEl.nodes = state.nodes;
      treeEl.selectedNodeId = state.selectedNodeId;
      syncExpandedNodeIds(treeEl, state.expandedNodeIds);
      treeEl.editingNodeId = state.editingNodeId;
      applyControlArgs(treeEl, args);
    };

    const startEditing = (id: string, fresh: boolean) => {
      state.editingNodeId = id;
      if (fresh) state.freshIds.add(id);
      sync();
    };

    const createFirstNode = () => {
      const newId = makeId();
      state.nodes = [
        {
          id: newId,
          label: '',
          icon: treeIcon('folder_closed'),
        },
      ];
      state.selectedNodeId = newId;
      startEditing(newId, true);
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        state.selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        state.expandedNodeIds = expanded
          ? [...new Set([...state.expandedNodeIds, id])]
          : state.expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    const handleExpandAll = withStoryAction(
      'expandAllChange',
      (e: CustomEvent<{ expanded: boolean }>) => {
        state.expandedNodeIds = e.detail.expanded
          ? getExpandableNodeIds(state.nodes)
          : [];
        sync();
      }
    );

    const handleEdit = withStoryAction(
      'nodeEdit',
      (e: CustomEvent<{ id: string }>) => {
        startEditing(e.detail.id, false);
      }
    );

    const handleDuplicate = withStoryAction(
      'nodeDuplicate',
      (e: CustomEvent<{ id: string }>) => {
        const result = duplicateNode(state.nodes, e.detail.id, makeId);
        state.nodes = result.nodes;
        if (result.newId) startEditing(result.newId, false);
        else sync();
      }
    );

    const handleAdd = withStoryAction(
      'nodeAdd',
      (
        e: CustomEvent<{
          referenceId: string;
          position: 'above' | 'below' | 'child';
        }>
      ) => {
        const { referenceId, position } = e.detail;
        const newId = makeId();
        const newNode: ITreeNode = { id: newId, label: '' };

        if (position === 'child') {
          state.nodes = addNode(state.nodes, newNode, {
            parentId: referenceId,
          });
          if (!state.expandedNodeIds.includes(referenceId)) {
            state.expandedNodeIds = [...state.expandedNodeIds, referenceId];
          }
        } else {
          const loc = getNodeLocation(state.nodes, referenceId);
          const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
          state.nodes = addNode(state.nodes, newNode, {
            parentId: loc?.parentId,
            index,
          });
        }
        startEditing(newId, true);
      }
    );

    const handleDelete = withStoryAction(
      'nodeDelete',
      (e: CustomEvent<{ id: string }>) => {
        state.nodes = deleteNode(state.nodes, e.detail.id);
        state.freshIds.delete(e.detail.id);
        if (!findNode(state.nodes, state.selectedNodeId ?? '')) {
          state.selectedNodeId = state.nodes[0]?.id;
        }
        sync();
      }
    );

    const handleRename = withStoryAction(
      'nodeRename',
      (e: CustomEvent<{ id: string; label: string }>) => {
        const { id, label } = e.detail;
        state.nodes = updateNode(state.nodes, id, {
          label: label || 'Untitled',
        });
        state.freshIds.delete(id);
        state.editingNodeId = undefined;
        sync();
      }
    );

    const handleEditCancel = withStoryAction(
      'nodeEditCancel',
      (e: CustomEvent<{ id: string }>) => {
        const { id } = e.detail;
        if (state.freshIds.has(id)) state.nodes = deleteNode(state.nodes, id);
        state.freshIds.delete(id);
        state.editingNodeId = undefined;
        if (!findNode(state.nodes, state.selectedNodeId ?? '')) {
          state.selectedNodeId = state.nodes[0]?.id;
        }
        sync();
      }
    );

    const handleVisibilityChange = withStoryAction(
      'nodeVisibilityChange',
      (e: CustomEvent<{ id: string; disabled: boolean }>) => {
        const { id, disabled } = e.detail;
        state.nodes = setNodeDisabled(state.nodes, id, disabled);
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <style>
      .modus-wc-content-tree-empty-story {
        background-color: var(--modus-wc-color-base-page);
        display: flex;
        flex-direction: column;
        min-height: 24rem;
        width: 18rem;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree > modus-wc-tree-menu {
        display: none;
      }

      .modus-wc-content-tree-empty-story.is-empty modus-wc-content-tree {
        flex: 0 0 auto;
      }

      .modus-wc-content-tree-empty-story.is-empty .modus-wc-content-tree-empty-story-panel {
        align-items: center;
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        gap: var(--modus-wc-spacing-md);
        justify-content: center;
        padding: var(--modus-wc-spacing-lg);
      }

      .modus-wc-content-tree-empty-story:not(.is-empty) .modus-wc-content-tree-empty-story-panel {
        display: none;
      }

      .modus-wc-content-tree-empty-story-icon {
        color: var(--modus-wc-color-base-content-low-contrast);
        font-size: 4rem;
        line-height: 1;
        opacity: 0.6;
      }

      .modus-wc-content-tree-empty-story-title {
        color: var(--modus-wc-color-base-content-low-contrast);
        margin: 0;
        text-align: center;
      }
    </style>
    <div
      class="modus-wc-content-tree-empty-story is-empty"
      \${ref((el) => {
        shellEl = (el as HTMLElement | undefined) ?? undefined;
        sync();
      })}
    >
      <modus-wc-content-tree
        \${ref((el) => {
          treeEl = (el as ContentTreeElement) ?? undefined;
          sync();
        })}
        aria-label="Content tree"
        ?bordered=\${args.bordered}
        custom-class=\${ifDefined(args['custom-class'])}
        selection-mode=\${ifDefined(args['selection-mode'])}
        size=\${ifDefined(args.size)}
        @nodeSelect=\${handleSelect}
        @nodeExpandChange=\${handleExpandChange}
        @expandAllChange=\${handleExpandAll}
        @nodeEdit=\${handleEdit}
        @nodeDuplicate=\${handleDuplicate}
        @nodeAdd=\${handleAdd}
        @nodeDelete=\${handleDelete}
        @nodeRename=\${handleRename}
        @nodeEditCancel=\${handleEditCancel}
        @nodeVisibilityChange=\${handleVisibilityChange}
      ></modus-wc-content-tree>
      <div
        class="modus-wc-content-tree-empty-story-panel"
        \${ref((el) => {
          emptyPanelEl = (el as HTMLElement | undefined) ?? undefined;
          sync();
        })}
      >
        <modus-wc-icon
          custom-class="modus-wc-content-tree-empty-story-icon"
          decorative
          name="box_select"
          size="lg"
        ></modus-wc-icon>
        <modus-wc-typography
          custom-class="modus-wc-content-tree-empty-story-title"
          hierarchy="p"
          label="Empty content tree"
          size="lg"
        ></modus-wc-typography>
        <modus-wc-button
          color="primary"
          size="sm"
          variant="filled"
          @buttonClick=\${createFirstNode}
        >
          <modus-wc-icon decorative name="add" size="xs"></modus-wc-icon>
          Create node
        </modus-wc-button>
      </div>
    </div>\`;
  },
}`,..._.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    'selection-mode': 'multiple',
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeMultiSelectSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    let checkedNodeIds: string[] = ['1-2-1'];

    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = sampleNodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      treeEl.checkedNodeIds = [...checkedNodeIds];
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        expandedNodeIds = expanded
          ? [...expandedNodeIds, id]
          : expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    const handleCheckChange = withStoryAction(
      'nodeCheckChange',
      (e: CustomEvent<{ id: string; checked: boolean }>) => {
        const { id, checked } = e.detail;
        checkedNodeIds = setNodeChecked(
          sampleNodes,
          checkedNodeIds,
          id,
          checked
        );
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        treeEl = (el as ContentTreeElement) ?? undefined;
        sync();
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeCheckChange=\${handleCheckChange}
    ></modus-wc-content-tree>\`;
  },
}`,...M.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    'selection-mode': 'multiple',
    searchable: true,
    toolbar: { expandCollapse: true, delete: true },
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeToolbarSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    // A private copy so bulk deletes never mutate the shared sampleNodes.
    let nodes: ITreeNode[] = structuredClone(sampleNodes);
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    let checkedNodeIds: string[] = ['1-2-1'];

    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = nodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      treeEl.checkedNodeIds = [...checkedNodeIds];
      applyControlArgs(treeEl, args);
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        expandedNodeIds = expanded
          ? [...new Set([...expandedNodeIds, id])]
          : expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    const handleCheckChange = withStoryAction(
      'nodeCheckChange',
      (e: CustomEvent<{ id: string; checked: boolean }>) => {
        const { id, checked } = e.detail;
        checkedNodeIds = setNodeChecked(nodes, checkedNodeIds, id, checked);
        sync();
      }
    );

    // Expand-all / collapse-all: set every expandable id, or clear to collapse.
    const handleExpandAll = withStoryAction(
      'expandAllChange',
      (e: CustomEvent<{ expanded: boolean }>) => {
        expandedNodeIds = e.detail.expanded ? getExpandableNodeIds(nodes) : [];
        sync();
      }
    );

    // Bulk delete: remove the checked branches, then drop any now-missing ids
    // from the checked set so the selection stays consistent.
    const handleNodesDelete = withStoryAction(
      'nodesDelete',
      (e: CustomEvent<{ ids: string[] }>) => {
        nodes = deleteNodes(nodes, e.detail.ids);
        checkedNodeIds = checkedNodeIds.filter((id) => !!findNode(nodes, id));
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        treeEl = (el as ContentTreeElement) ?? undefined;
        sync();
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeCheckChange=\${handleCheckChange}
      @expandAllChange=\${handleExpandAll}
      @nodesDelete=\${handleNodesDelete}
    ></modus-wc-content-tree>\`;
  },
}`,...B.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    searchable: true,
    toolbar: { expandCollapse: true },
  },
  parameters: {
    docs: {
      source: {
        code: contentTreeSearchFilterSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    let selectedNodeId = '1-2-2';
    let expandedNodeIds: string[] = ['1', '1-2'];

    // Search is handled by the component itself (\`searchable\`); the app only
    // owns node/selection/expansion state. The toolbar's expand/collapse toggle
    // renders on its own row below the search box.
    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = sampleNodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      applyControlArgs(treeEl, args);
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        expandedNodeIds = expanded
          ? [...new Set([...expandedNodeIds, id])]
          : expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    // The toolbar's single expand/collapse-all toggle emits \`expandAllChange\`;
    // the app applies it to its own expansion state.
    const handleExpandAll = withStoryAction(
      'expandAllChange',
      (e: CustomEvent<{ expanded: boolean }>) => {
        expandedNodeIds = e.detail.expanded
          ? getExpandableNodeIds(sampleNodes)
          : [];
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        treeEl = (el as ContentTreeElement) ?? undefined;
        sync();
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @expandAllChange=\${handleExpandAll}
    ></modus-wc-content-tree>\`;
  },
}`,...P.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: contentTreeTransactionalMenuSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    // A private copy so the shared sampleNodes stays untouched across stories.
    let nodes: ITreeNode[] = structuredClone(sampleNodes);
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];
    let editingNodeId: string | undefined;
    // Ids assigned to nodes created via the menu; used to discard empty cancels.
    const freshIds = new Set<string>();
    let idCounter = 0;
    const makeId = () => \`new-\${Date.now()}-\${idCounter++}\`;

    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = nodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      treeEl.editingNodeId = editingNodeId;
    };

    const startEditing = (id: string, fresh: boolean) => {
      editingNodeId = id;
      if (fresh) freshIds.add(id);
      sync();
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        expandedNodeIds = expanded
          ? [...expandedNodeIds, id]
          : expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    const handleEdit = withStoryAction(
      'nodeEdit',
      (e: CustomEvent<{ id: string }>) => {
        startEditing(e.detail.id, false);
      }
    );

    const handleDuplicate = withStoryAction(
      'nodeDuplicate',
      (e: CustomEvent<{ id: string }>) => {
        const result = duplicateNode(nodes, e.detail.id, makeId);
        nodes = result.nodes;
        if (result.newId) startEditing(result.newId, false);
        else sync();
      }
    );

    const handleAdd = withStoryAction(
      'nodeAdd',
      (
        e: CustomEvent<{
          referenceId: string;
          position: 'above' | 'below' | 'child';
        }>
      ) => {
        const { referenceId, position } = e.detail;
        const newId = makeId();
        const newNode: ITreeNode = { id: newId, label: '' };

        if (position === 'child') {
          nodes = addNode(nodes, newNode, { parentId: referenceId });
          if (!expandedNodeIds.includes(referenceId)) {
            expandedNodeIds = [...expandedNodeIds, referenceId];
          }
        } else {
          const loc = getNodeLocation(nodes, referenceId);
          const index = (loc?.index ?? 0) + (position === 'below' ? 1 : 0);
          nodes = addNode(nodes, newNode, { parentId: loc?.parentId, index });
        }
        startEditing(newId, true);
      }
    );

    const handleDelete = withStoryAction(
      'nodeDelete',
      (e: CustomEvent<{ id: string }>) => {
        nodes = deleteNode(nodes, e.detail.id);
        freshIds.delete(e.detail.id);
        sync();
      }
    );

    const handleRename = withStoryAction(
      'nodeRename',
      (e: CustomEvent<{ id: string; label: string }>) => {
        const { id, label } = e.detail;
        nodes = updateNode(nodes, id, { label: label || 'Untitled' });
        freshIds.delete(id);
        editingNodeId = undefined;
        sync();
      }
    );

    const handleEditCancel = withStoryAction(
      'nodeEditCancel',
      (e: CustomEvent<{ id: string }>) => {
        const { id } = e.detail;
        // Discard a freshly added node that was never named.
        if (freshIds.has(id)) nodes = deleteNode(nodes, id);
        freshIds.delete(id);
        editingNodeId = undefined;
        sync();
      }
    );

    // The eye toggle flips the node's OWN lock state; a locked parent disables
    // its subtree via the component's effective-disabled inheritance, while each
    // node keeps its own state (so unlocking a parent restores the children).
    const handleVisibilityChange = withStoryAction(
      'nodeVisibilityChange',
      (e: CustomEvent<{ id: string; disabled: boolean }>) => {
        const { id, disabled } = e.detail;
        nodes = setNodeDisabled(nodes, id, disabled);
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        treeEl = (el as ContentTreeElement) ?? undefined;
        sync();
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeEdit=\${handleEdit}
      @nodeDuplicate=\${handleDuplicate}
      @nodeAdd=\${handleAdd}
      @nodeDelete=\${handleDelete}
      @nodeRename=\${handleRename}
      @nodeEditCancel=\${handleEditCancel}
      @nodeVisibilityChange=\${handleVisibilityChange}
    ></modus-wc-content-tree>\`;
  },
}`,...F.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    'allow-drag-drop': true,
  },
  parameters: {
    docs: {
      description: {
        story: \`
Keyboard reordering uses the same drop rules as pointer drag.

1. Tab to a row's reorder handle.
2. Press Space or Enter to grab. The row fades, as with pointer drag, and the indicator starts at its original position.
3. Arrow Up and Arrow Down move the indicator. Arrow Right nests into the row above the indicator. Arrow Left moves the indicator out one level.
4. Press Space or Enter to drop. The tree emits \\\`nodeMove\\\` (nothing moves when dropped on the original position).
5. Press Escape to cancel, or Tab to cancel and move focus on.

When a parent row has focus (not grabbed), Arrow Right expands it and Arrow Left collapses it.
        \`,
      },
      source: {
        code: contentTreeDragAndDropSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    // A private copy so the shared sampleNodes stays untouched across stories.
    let nodes: ITreeNode[] = structuredClone(sampleNodes);
    let selectedNodeId = '1-1';
    let expandedNodeIds: string[] = ['1', '1-2'];

    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = nodes;
      treeEl.selectedNodeId = selectedNodeId;
      syncExpandedNodeIds(treeEl, expandedNodeIds);
      applyControlArgs(treeEl, args);
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        expandedNodeIds = expanded
          ? [...new Set([...expandedNodeIds, id])]
          : expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    // Apply the move to the app-owned data, then keep a reparented target open
    // so the moved node is visible inside it.
    const handleMove = withStoryAction(
      'nodeMove',
      (
        e: CustomEvent<{
          id: string;
          targetId: string;
          position: 'before' | 'after' | 'inside';
        }>
      ) => {
        const { id, targetId, position } = e.detail;
        nodes = moveNodeRelative(nodes, id, targetId, position);
        if (position === 'inside' && !expandedNodeIds.includes(targetId)) {
          expandedNodeIds = [...expandedNodeIds, targetId];
        }
        sync();
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        treeEl = (el as ContentTreeElement) ?? undefined;
        sync();
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeMove=\${handleMove}
    ></modus-wc-content-tree>\`;
  },
}`,...V.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      source: {
        code: contentTreeLazyLoadingSourceCode,
      },
    },
  },
  render: (args) => {
    let treeEl: ContentTreeElement | undefined;
    const state = lazyLoadingStoryState;

    const sync = () => {
      if (!treeEl) return;
      treeEl.nodes = state.nodes;
      treeEl.selectedNodeId = state.selectedNodeId;
      syncExpandedNodeIds(treeEl, state.expandedNodeIds);
    };

    const handleSelect = withStoryAction(
      'nodeSelect',
      (e: CustomEvent<{ id: string }>) => {
        state.selectedNodeId = e.detail.id;
        sync();
      }
    );

    const handleExpandChange = withStoryAction(
      'nodeExpandChange',
      (e: CustomEvent<{ id: string; expanded: boolean }>) => {
        const { id, expanded } = e.detail;
        state.expandedNodeIds = expanded
          ? [...new Set([...state.expandedNodeIds, id])]
          : state.expandedNodeIds.filter((x) => x !== id);
        sync();
      }
    );

    // Fetch children on first expand, with a deliberate delay so the spinner is
    // visible. Assigning \`children\` (even \`[]\`) ends the loading state.
    const handleLoadChildren = withStoryAction(
      'nodeLoadChildren',
      (e: CustomEvent<{ id: string }>) => {
        const { id } = e.detail;
        if (state.pendingLoadIds.has(id)) return;
        state.pendingLoadIds.add(id);
        window.setTimeout(() => {
          state.nodes = updateNode(state.nodes, id, {
            children: lazyLoadChildren(id),
          });
          state.pendingLoadIds.delete(id);
          sync();
        }, 1200);
      }
    );

    // prettier-ignore
    return html\`
    <modus-wc-content-tree
      \${ref((el) => {
        if (!el) {
          treeEl = undefined;
          return;
        }
        const next = el as ContentTreeElement;
        if (treeEl !== next) {
          treeEl = next;
          sync();
        }
      })}
      aria-label="Content tree"
      ?bordered=\${args.bordered}
      custom-class=\${ifDefined(args['custom-class'])}
      selection-mode=\${ifDefined(args['selection-mode'])}
      size=\${ifDefined(args.size)}
      @nodeSelect=\${handleSelect}
      @nodeExpandChange=\${handleExpandChange}
      @nodeLoadChildren=\${handleLoadChildren}
    ></modus-wc-content-tree>\`;
  },
}`,...O.parameters?.docs?.source}}};export{_ as BuildTree,R as Default,V as DragAndDrop,O as LazyLoading,M as MultiSelect,P as SearchFilter,B as Toolbar,F as TransactionalMenu,Se as __namedExportsOrder,ve as default};
