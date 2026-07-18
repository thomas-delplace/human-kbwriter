# KBTypes Documentation

```
000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
000000000000000000000000000000000000                                                     0000
00000    0000    000         0000000    88888888888                                      0000
00000    000    0000   0000   000000        888                                          0000
00000    00    00000   0000   000000        888                                          0000
00000         000000         0000000        888  888  888 88888b.   .d88b.  .d8888b      0000
00000          00000   0000   000000        888  888  888 888 "88b d8P  Y8b 88K          0000
00000    000    0000   00000   00000        888  888  888 888  888 88888888 "Y8888b.     0000
00000    0000    000   0000    00000        888  Y88b 888 888 d88P Y8b.          X88     0000
00000    00000    00          000000        888   "Y88888 88888P"   "Y8888   88888P'     0000
000000000000000000000000000000000000                  888 888                            0000
0000000000000000000000000000000000000000000000   Y8b d88P 888   00000000000000000000000000000
00000000000000000000000000000000000000000000000   "Y88P"  888   00000000000000000000000000000
```

## KB.Keyboard namespace

###### `KB.Keyboard.Row`

Represents one horizontal row in an approximate keyboard matrix.
Empty strings may be used as placeholders to preserve the physical offset between rows.

**Explicit type annotation**
```ts
const homeRow: KB.Keyboard.Row = [
  '', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l',
]
```

**Validation using `satisfies`**
```ts
const numberRow = [
  '`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
] satisfies KB.Keyboard.Row
```

***

###### `KB.Keyboard.Layout`

Describes a keyboard layout using identifying metadata and an approximate matrix of unmodified keys.
Each nested row follows `KB.Keyboard.Row`; empty strings represent spacing or missing physical keys.

**Explicit type annotation**
```ts
const layout: KB.Keyboard.Layout = {
  id: 'en-US-compact-qwerty',
  label: 'Compact US QWERTY',
  locales: 'en-US',
  script: 'Latn',
  direction: 'ltr',
  matrix: [
    ['q', 'w', 'e', 'r', 't', 'y'],
    ['', 'a', 's', 'd', 'f', 'g'],
  ],
}
```

**Validation using `satisfies`**
```ts
const layout = {
  id: 'fr-BE-compact-azerty',
  label: 'Compact Belgian AZERTY',
  locales: ['fr-BE', 'nl-BE'],
  script: 'Latn',
  direction: 'ltr',
  matrix: [
    ['a', 'z', 'e', 'r', 't', 'y'],
    ['', 'q', 's', 'd', 'f', 'g'],
  ],
} satisfies KB.Keyboard.Layout
```

***

###### `KB.Keyboard.List`

Represents a string-keyed registry of keyboard layouts.
Every registry value must satisfy the `KB.Keyboard.Layout` contract.

**Explicit type annotation**
```ts
const customLayout: KB.Keyboard.Layout = {
  id: 'en-US-compact-qwerty',
  label: 'Compact US QWERTY',
  locales: 'en-US',
  script: 'Latn',
  direction: 'ltr',
  matrix: [['q', 'w', 'e', 'r', 't', 'y']],
}

const layouts: KB.Keyboard.List = {
  compactQwerty: customLayout,
}
```

**Validation using `satisfies`**
```ts
const layouts = {
  compactAzerty: {
    id: 'fr-FR-compact-azerty',
    label: 'Compact French AZERTY',
    locales: 'fr-FR',
    script: 'Latn',
    direction: 'ltr',
    matrix: [['a', 'z', 'e', 'r', 't', 'y']],
  },
} satisfies KB.Keyboard.List
```

***

###### `KB.Keyboard.Name`

Represents the name of a keyboard layout included in the built-in layout registry.
Pass a `KB.Keyboard.Layout` instead when using a custom layout.

**Explicit type annotation**
```ts
const layoutName: KB.Keyboard.Name = 'azertyStandard'
```

**Validation using `satisfies`**
```ts
const layoutName = 'qwertyCanadianMultilingual' satisfies KB.Keyboard.Name
```

***

## KB.WriterProps namespace


###### `KB.WriterProps.Behavior`

Configures the keyboard layout and typing-behavior values used by `KBWriter`.
A built-in layout name or a complete custom layout may be provided.

**Explicit type annotation**
```ts
const behavior: KB.WriterProps.Behavior = {
  layout: 'azertyStandard',
  distance: 1,
}
```

**Validation using `satisfies`**
```ts
const behavior = {
  layout: {
    id: 'en-US-compact-qwerty',
    label: 'Compact US QWERTY',
    locales: 'en-US',
    script: 'Latn',
    direction: 'ltr',
    matrix: [['q', 'w', 'e', 'r', 't', 'y']],
  },
  distance: 2,
} satisfies KB.WriterProps.Behavior
```

***

###### `KB.WriterProps.CompatibleHTMLElement`

Represents any native HTML element currently accepted as `KBWriter` child content.
Use `KB.WriterProps.CompatibleChildren` when passing a collection or a non-empty array.

**Explicit type annotation**
```ts
const paragraph: KB.WriterProps.CompatibleHTMLElement =
  document.createElement('p')
```

**Validation using `satisfies`**
```ts
const heading = document.createElement('h2') satisfies KB.WriterProps.CompatibleHTMLElement
```

***

###### `KB.WriterProps.NonEmptyCompatibleHTMLElementsArray`

Represents an array containing at least one `KB.WriterProps.CompatibleHTMLElement`.
The tuple shape prevents an empty array from satisfying this type.

**Explicit type annotation**
```ts
const elements: KB.WriterProps.NonEmptyCompatibleHTMLElementsArray = [
  document.createElement('p'),
]
```

**Validation using `satisfies`**
```ts
const elements = [
  document.createElement('p'),
  document.createElement('hr'),
] satisfies KB.WriterProps.NonEmptyCompatibleHTMLElementsArray
```

***

###### `KB.WriterProps.CompatibleChildren`

Represents the native HTML content accepted by the `children` property of `KBWriter`.
Content may be an `HTMLCollection`, one compatible element, or a non-empty array of compatible elements.

**Explicit type annotation**
```ts
const children: KB.WriterProps.CompatibleChildren =
  document.createElement('p')
```

**Validation using `satisfies`**
```ts
const children = [
  document.createElement('p'),
  document.createElement('span'),
] satisfies KB.WriterProps.CompatibleChildren
```

***

###### `KB.WriterProps.List`

Represents the complete props contract accepted by `KBWriter`.
It combines optional behavior settings with ProseMirror, TipTap, or compatible native HTML content.

**Explicit type annotation**
```ts
const paragraph = document.createElement('p')

const props: KB.WriterProps.List = {
  behavior: {
    layout: 'azertyStandard',
    distance: 1,
  },
  children: paragraph,
}
```

**Validation using `satisfies`**
```ts
const props = {
  behavior: { layout: 'qwertyUs' },
  proseMirror: { type: 'paragraph' },
} satisfies KB.WriterProps.List
```

***

## KB.Prose namespace

### **Nodes**

###### `KB.Prose.Node`

Represents any supported non-root ProseMirror inline or block node.
Use `KBProse.Doc` for the root document node.

**Explicit type annotation**
```ts
const node: KBProse.Node = {
  type: 'text',
  text: 'Hello',
}
```

**Validation using `satisfies`**
```ts
const node = {
  type: 'paragraph',
} satisfies KBProse.Node
```

***

###### `KB.Prose.Nodes`

Represents an ordered array of supported non-root ProseMirror nodes.
The array may contain both inline and block nodes.

**Explicit type annotation**
```ts
const nodes: KBProse.Nodes = [
  { type: 'paragraph' },
  { type: 'horizontal_rule' },
]
```

**Validation using `satisfies`**
```ts
const nodes = [
  { type: 'text', text: 'Hello' },
  { type: 'hard_break' },
] satisfies KBProse.Nodes
```

***

#### **Inline Nodes**

***

###### `KB.Prose.HardBreak`

Represents the `hard_break` node of a ProseMirror document.

**Explicit type annotation**
```ts
const myHardBreakNode: KBProse.HardBreak = {
  type: 'hard_break'
}
```

**Validation using `satisfies`**
```ts
const myHardBreakNode = {
  type: 'hard_break'
} satisfies KBProse.HardBreak
```

***

###### `KB.Prose.Image`

Represents the `image` node of a ProseMirror document.

**Explicit type annotation**
```ts
const myImageNode: KBProse.Image = {
  type: 'image',
  attrs:{
     src: 'url(/path/to/image.webp)'
  }
}
```

**Validation using `satisfies`**
```ts
const myImageNode = {
  type: 'image',
  attrs:{
     src: 'url(/path/to/image.webp)'
  }
} satisfies KBProse.Image
```

***

###### `KB.Prose.Text`

Represents the `text` node of a ProseMirror document.

**Explicit type annotation**
```ts
const myTextNode: KBProse.Text = {
  type: 'text',
  text: "My bold text",
  marks: [{ type: 'strong' }]
}
```

**Validation using `satisfies`**
```ts
const myTextNode = {
  type: 'text',
  text: "My bold text",
  marks: [{ type: 'strong' }]
} satisfies KBProse.Text
```

***

###### `KB.Prose.InlineNode`

Represents any supported ProseMirror node that can appear in inline content.

**Explicit type annotation**
```ts
const inlineNode: KBProse.InlineNode = {
  type: 'text',
  text: 'Hello',
}
```

**Validation using `satisfies`**
```ts
const inlineNode = {
  type: 'hard_break',
} satisfies KBProse.InlineNode
```

***

#### **Block Nodes**

***

###### `KB.Prose.BlockNode`

Represents any supported textual, container, or atomic ProseMirror block node.

**Explicit type annotation**
```ts
const blockNode: KBProse.BlockNode = {
  type: 'paragraph',
  content: [{ type: 'text', text: 'Hello' }],
}
```

**Validation using `satisfies`**
```ts
const blockNode = {
  type: 'horizontal_rule',
} satisfies KBProse.BlockNode
```

***

###### `KB.Prose.BlockNodes`

Represents an ordered array of supported ProseMirror block nodes.

**Explicit type annotation**
```ts
const blockNodes: KBProse.BlockNodes = [
  { type: 'heading', attrs: { level: 2 } },
  { type: 'paragraph' },
]
```

**Validation using `satisfies`**
```ts
const blockNodes = [
  { type: 'paragraph' },
  { type: 'horizontal_rule' },
] satisfies KBProse.BlockNodes
```

***

##### **Textual Block Nodes**

***

###### `KB.Prose.EmptyParagraph`

Represents a valid ProseMirror `paragraph` node with no inline content.

**Explicit type annotation**
```ts
const paragraph: KBProse.EmptyParagraph = {
  type: 'paragraph',
}
```

**Validation using `satisfies`**
```ts
const paragraph = {
  type: 'paragraph',
} satisfies KBProse.EmptyParagraph
```

***

###### `KB.Prose.NonEmptyParagraph`

Represents a ProseMirror `paragraph` node containing at least one inline node.

**Explicit type annotation**
```ts
const paragraph: KBProse.NonEmptyParagraph = {
  type: 'paragraph',
  content: [
    { type: 'text', text: 'Hello' },
  ],
}
```

**Validation using `satisfies`**
```ts
const paragraph = {
  type: 'paragraph',
  content: [
    { type: 'hard_break' },
  ],
} satisfies KBProse.NonEmptyParagraph
```

***

###### `KB.Prose.Paragraph`

Represents either an empty or non-empty ProseMirror `paragraph` node.

**Explicit type annotation**
```ts
const paragraph: KBProse.Paragraph = {
  type: 'paragraph',
}
```

**Validation using `satisfies`**
```ts
const paragraph = {
  type: 'paragraph',
  content: [
    { type: 'text', text: 'A paragraph' },
  ],
} satisfies KBProse.Paragraph
```

***

###### `KB.Prose.CodeBlock`

Represents a ProseMirror `code_block` node containing only unmarked text nodes.
Whitespace and line breaks stored in the text should be preserved when the node is rendered.

**Explicit type annotation**
```ts
const codeBlock: KBProse.CodeBlock = {
  type: 'code_block',
  content: [
    { type: 'text', text: 'const answer = 42' },
  ],
}
```

**Validation using `satisfies`**
```ts
const codeBlock = {
  type: 'code_block',
} satisfies KBProse.CodeBlock
```

***

###### `KB.Prose.Heading`

Represents a ProseMirror `heading` node with optional inline content and a heading level from `1` to `6`.
The level defaults to `1` when it is omitted by a compatible parser.

**Explicit type annotation**
```ts
const heading: KBProse.Heading = {
  type: 'heading',
  attrs: { level: 2 },
  content: [
    { type: 'text', text: 'Introduction' },
  ],
}
```

**Validation using `satisfies`**
```ts
const heading = {
  type: 'heading',
  attrs: { level: 3 },
} satisfies KBProse.Heading
```

***

###### `KB.Prose.TextBlockNode`

Represents any supported ProseMirror block node whose content is textual or inline.

**Explicit type annotation**
```ts
const textBlock: KBProse.TextBlockNode = {
  type: 'paragraph',
  content: [
    { type: 'text', text: 'Hello' },
  ],
}
```

**Validation using `satisfies`**
```ts
const textBlock = {
  type: 'heading',
  attrs: { level: 2 },
} satisfies KBProse.TextBlockNode
```

***

##### **Container Block Nodes**

***

###### `KB.Prose.Doc`

Represents the root `doc` node of a ProseMirror document.

**Explicit type annotation**
```ts
const myDoc: KBProse.Doc = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
    },
  ],
}
```

**Validation using `satisfies`**
```ts
const myDoc = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
    },
  ],
} satisfies KBProse.Doc
```

***

###### `KB.Prose.BlockQuote`

Represents a ProseMirror `blockquote` node containing nested document nodes.

**Explicit type annotation**
```ts
const blockQuote: KBProse.BlockQuote = {
  type: 'blockquote',
  content: [
    {
      type: 'paragraph',
      content: [
        { type: 'text', text: 'A quoted paragraph' },
      ],
    },
  ],
}
```

**Validation using `satisfies`**
```ts
const blockQuote = {
  type: 'blockquote',
  content: [{ type: 'paragraph' }],
} satisfies KBProse.BlockQuote
```

***

###### `KB.Prose.HorizontalRule`

Represents an atomic ProseMirror `horizontal_rule` block node.

**Explicit type annotation**
```ts
const horizontalRule: KBProse.HorizontalRule = {
  type: 'horizontal_rule',
}
```

**Validation using `satisfies`**
```ts
const horizontalRule = {
  type: 'horizontal_rule',
} satisfies KBProse.HorizontalRule
```

***

###### `KB.Prose.BulletList`

Represents a ProseMirror `bullet_list` node containing at least one `list_item` node.

**Explicit type annotation**
```ts
const bulletList: KBProse.BulletList = {
  type: 'bullet_list',
  content: [
    {
      type: 'list_item',
      content: [{ type: 'paragraph' }],
    },
  ],
}
```

**Validation using `satisfies`**
```ts
const bulletList = {
  type: 'bullet_list',
  content: [
    {
      type: 'list_item',
      content: [{ type: 'paragraph' }],
    },
  ],
} satisfies KBProse.BulletList
```

***

###### `KB.Prose.OrderedList`

Represents a ProseMirror `ordered_list` node containing at least one `list_item` node.

**Explicit type annotation**
```ts
const orderedList: KBProse.OrderedList = {
  type: 'ordered_list',
  content: [
    {
      type: 'list_item',
      content: [{ type: 'paragraph' }],
    },
  ],
}
```

**Validation using `satisfies`**
```ts
const orderedList = {
  type: 'ordered_list',
  content: [
    {
      type: 'list_item',
      content: [{ type: 'paragraph' }],
    },
  ],
} satisfies KBProse.OrderedList
```

***

###### `KB.Prose.ListItem`

Represents a ProseMirror `list_item` node whose first child is a paragraph.
Additional block nodes may follow that paragraph, including nested lists.

**Explicit type annotation**
```ts
const listItem: KBProse.ListItem = {
  type: 'list_item',
  content: [
    {
      type: 'paragraph',
      content: [{ type: 'text', text: 'First item' }],
    },
  ],
}
```

**A list item containing a nested list**
```ts
const listItem = {
  type: 'list_item',
  content: [
    { type: 'paragraph' },
    {
      type: 'bullet_list',
      content: [
        {
          type: 'list_item',
          content: [{ type: 'paragraph' }],
        },
      ],
    },
  ],
} satisfies KBProse.ListItem
```

***

###### `KB.Prose.ContainerBlockNode`

Represents any supported ProseMirror block node that contains other block or list-item nodes.

**Explicit type annotation**
```ts
const container: KBProse.ContainerBlockNode = {
  type: 'blockquote',
  content: [
    { type: 'paragraph' },
  ],
}
```

**Validation using `satisfies`**
```ts
const container = {
  type: 'bullet_list',
  content: [
    {
      type: 'list_item',
      content: [{ type: 'paragraph' }],
    },
  ],
} satisfies KBProse.ContainerBlockNode
```

***

#### **Marks**

***

###### `KB.Prose.LinkMark`

Represents a ProseMirror `link` mark with a required destination URL and an optional title.

**Explicit type annotation**
```ts
const linkMark: KBProse.LinkMark = {
  type: 'link',
  attrs: {
    href: 'https://example.com',
    title: 'Visit the example website',
  },
}
```

**Validation using `satisfies`**
```ts
const linkMark = {
  type: 'link',
  attrs: { href: 'https://example.com' },
} satisfies KBProse.LinkMark
```

***

###### `KB.Prose.Mark`

Represents any mark currently supported by the `KBProse` ProseMirror model.

**Explicit type annotation**
```ts
const mark: KBProse.Mark = {
  type: 'link',
  attrs: { href: 'https://example.com' },
}
```

**Validation using `satisfies`**
```ts
const mark = {
  type: 'subscript',
} satisfies KBProse.Mark
```

***

###### `KB.Prose.Marks`

Represents an ordered array of marks attached to a compatible ProseMirror inline node.

**Explicit type annotation**
```ts
const marks: KBProse.Marks = [
  { type: 'strong' },
  { type: 'em' },
]
```

**Validation using `satisfies`**
```ts
const marks = [
  {
    type: 'link',
    attrs: { href: 'https://example.com' },
  },
] satisfies KBProse.Marks
```

***

###### `KB.Prose.SimpleMark`

Represents a supported ProseMirror mark that does not require attributes.

**Explicit type annotation**
```ts
const strongMark: KBProse.SimpleMark = {
  type: 'strong',
}
```

**Validation using `satisfies`**
```ts
const emphasisMark = {
  type: 'em',
} satisfies KBProse.SimpleMark
```

***

###### `KB.Prose.TextMark`

Represents any supported mark that can be attached to a ProseMirror `text` node.

**Explicit type annotation**
```ts
const textMark: KBProse.TextMark = {
  type: 'link',
  attrs: { href: 'https://example.com' },
}
```

**Validation using `satisfies`**
```ts
const textMark = {
  type: 'strong',
} satisfies KBProse.TextMark
```

***

###### `KB.Prose.TextMarks`

Represents an ordered array of supported marks attached to a ProseMirror `text` node.

**Explicit type annotation**
```ts
const textMarks: KBProse.TextMarks = [
  { type: 'strong' },
  { type: 'em' },
]
```

**Validation using `satisfies`**
```ts
const textMarks = [
  {
    type: 'link',
    attrs: { href: 'https://example.com' },
  },
] satisfies KBProse.TextMarks
```

***

###### `KB.Prose.TextStyleMark`

Represents a ProseMirror `textStyle` mark with arbitrary style attributes.

**Explicit type annotation**
```ts
const colorMark: KBProse.TextStyleMark = {
  type: 'textStyle',
  attrs: { color: '#b42318' },
}
```

**Validation using `satisfies`**
```ts
const colorMark = {
  type: 'textStyle',
  attrs: { color: '#b42318' },
} satisfies KBProse.TextStyleMark
```

***

## KB.Num namespace

###### `KB.Num.Int0To10`

Represents a runtime-validated integer in the inclusive range from `0` to `10`.
Arbitrary numbers must be validated before they are treated as this branded type.

**Using the type in an API contract**
```ts
function setRetryCount(value: KBNum.Int0To10): void {
  // The value is known to be an integer between 0 and 10.
}
```

***

###### `KB.Num.Int0To100`

Represents a runtime-validated integer in the inclusive range from `0` to `100`.
Arbitrary numbers must be validated before they are treated as this branded type.

**Using the type in an API contract**
```ts
function setPercentage(value: KBNum.Int0To100): void {
  // The value is known to be an integer between 0 and 100.
}
```

***

###### `KB.Num.Int0To1000`

Represents a runtime-validated integer in the inclusive range from `0` to `1000`.
Arbitrary numbers must be validated before they are treated as this branded type.

**Using the type in an API contract**
```ts
function setDelay(value: KBNum.Int0To1000): void {
  // The value is known to be an integer between 0 and 1000.
}
```

***

###### `KB.Num.IntMinus10To10`

Represents a runtime-validated integer in the inclusive range from `-10` to `10`.
Arbitrary numbers must be validated before they are treated as this branded type.

**Using the type in an API contract**
```ts
function setSmallOffset(value: KBNum.IntMinus10To10): void {
  // The value is known to be an integer between -10 and 10.
}
```

***

###### `KB.Num.IntMinus100To100`

Represents a runtime-validated integer in the inclusive range from `-100` to `100`.
Arbitrary numbers must be validated before they are treated as this branded type.

**Using the type in an API contract**
```ts
function setOffset(value: KBNum.IntMinus100To100): void {
  // The value is known to be an integer between -100 and 100.
}
```

***

###### `KB.Num.IntMinus1000To1000`

Represents a runtime-validated integer in the inclusive range from `-1000` to `1000`.
Arbitrary numbers must be validated before they are treated as this branded type.

**Using the type in an API contract**
```ts
function setLargeOffset(value: KBNum.IntMinus1000To1000): void {
  // The value is known to be an integer between -1000 and 1000.
}
```
