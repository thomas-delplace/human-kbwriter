/*0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000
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
00000000000000000000000000000000000000000000000   "Y88P"  888   000000000000000000000000000*/


/**
 * 
 * # KB namespace
 * 
 */
export namespace KB {}


/**
 * ***
 * 
 * ## KB.Keyboard namespace
 * 
 */
export namespace KB.Keyboard {

    /**
     * ## `KB.Keyboard.Row`
     *
     * Represents one horizontal row in an approximate keyboard matrix.
     * Empty strings may be used as placeholders to preserve the physical offset between rows.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const homeRow: KB.Keyboard.Row = [
     *   '', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l',
     * ]
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const numberRow = [
     *   '`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
     * ] satisfies KB.Keyboard.Row
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Row = string[]

    /**
     * ## `KB.Keyboard.Layout`
     *
     * Describes a keyboard layout using identifying metadata and an approximate matrix of unmodified keys.
     * Each nested row follows `KB.Keyboard.Row`; empty strings represent spacing or missing physical keys.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const layout: KB.Keyboard.Layout = {
     *   id: 'en-US-compact-qwerty',
     *   label: 'Compact US QWERTY',
     *   locales: 'en-US',
     *   script: 'Latn',
     *   direction: 'ltr',
     *   matrix: [
     *     ['q', 'w', 'e', 'r', 't', 'y'],
     *     ['', 'a', 's', 'd', 'f', 'g'],
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const layout = {
     *   id: 'fr-BE-compact-azerty',
     *   label: 'Compact Belgian AZERTY',
     *   locales: ['fr-BE', 'nl-BE'],
     *   script: 'Latn',
     *   direction: 'ltr',
     *   matrix: [
     *     ['a', 'z', 'e', 'r', 't', 'y'],
     *     ['', 'q', 's', 'd', 'f', 'g'],
     *   ],
     * } satisfies KB.Keyboard.Layout
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Layout = {
    id: string
    label: string
    locales: string | readonly string[]
    script: string
    direction: "ltr" | "rtl"
    matrix: readonly Row[]
    }

    /**
     * ## `KB.Keyboard.List`
     *
     * Represents a string-keyed registry of keyboard layouts.
     * Every registry value must satisfy the `KB.Keyboard.Layout` contract.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const customLayout: KB.Keyboard.Layout = {
     *   id: 'en-US-compact-qwerty',
     *   label: 'Compact US QWERTY',
     *   locales: 'en-US',
     *   script: 'Latn',
     *   direction: 'ltr',
     *   matrix: [['q', 'w', 'e', 'r', 't', 'y']],
     * }
     *
     * const layouts: KB.Keyboard.List = {
     *   compactQwerty: customLayout,
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const layouts = {
     *   compactAzerty: {
     *     id: 'fr-FR-compact-azerty',
     *     label: 'Compact French AZERTY',
     *     locales: 'fr-FR',
     *     script: 'Latn',
     *     direction: 'ltr',
     *     matrix: [['a', 'z', 'e', 'r', 't', 'y']],
     *   },
     * } satisfies KB.Keyboard.List
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type List = Record < string, Layout >

    /**
     * ## `KB.Keyboard.Name`
     *
     * Represents the name of a keyboard layout included in the built-in layout registry.
     * Pass a `KB.Keyboard.Layout` instead when using a custom layout.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const layoutName: KB.Keyboard.Name = 'azertyStandard'
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const layoutName = 'qwertyCanadianMultilingual' satisfies KB.Keyboard.Name
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Name =
        | "qwertyUs"
        | "qwertyUk"
        | "azertyLegacy"
        | "azertyStandard"
        | "azertyBelgian"
        | "qwertyCanadianMultilingual"
        | "qwertyCanadianFrenchLegacy"

    }


/**
 * ***
 * 
 * ## KB.WriterProps namespace
 * 
 */
export namespace KB.WriterProps {

    /**
     * ## `KB.WriterProps.Behavior`
     *
     * Configures the keyboard layout and typing-behavior values used by `KBWriter`.
     * A built-in layout name or a complete custom layout may be provided.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const behavior: KB.WriterProps.Behavior = {
     *   layout: 'azertyStandard',
     *   distance: 1,
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const behavior = {
     *   layout: {
     *     id: 'en-US-compact-qwerty',
     *     label: 'Compact US QWERTY',
     *     locales: 'en-US',
     *     script: 'Latn',
     *     direction: 'ltr',
     *     matrix: [['q', 'w', 'e', 'r', 't', 'y']],
     *   },
     *   distance: 2,
     * } satisfies KB.WriterProps.Behavior
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Behavior = {
        /** Name of a built-in layout, or a complete custom keyboard layout. */
        layout? : KB.Keyboard.Name | KB.Keyboard.Layout
        /** Maximum matrix distance used when looking up neighboring keys. */
        distance?: number,
        /** Clumsiness value represented by a validated integer from `0` to `100`. */
        clumsiness?: KB.Num.Int0To100
        /** Typing-speed value represented by a validated integer from `0` to `100`. */
        speed?:KB.Num.Int0To100
    }

    /**
     * ## `KB.WriterProps.CompatibleHTMLElement`
     *
     * Represents any native HTML element currently accepted as `KBWriter` child content.
     * Use `KB.WriterProps.CompatibleChildren` when passing a collection or a non-empty array.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const paragraph: KB.WriterProps.CompatibleHTMLElement =
     *   document.createElement('p')
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const heading = document.createElement('h2') satisfies KB.WriterProps.CompatibleHTMLElement
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type CompatibleHTMLElement =
        | HTMLParagraphElement
        | HTMLLinkElement
        | HTMLLabelElement
        | HTMLOListElement
        | HTMLUListElement
        | HTMLLIElement
        | HTMLHRElement
        | HTMLHeadingElement
        | HTMLSpanElement
        | HTMLQuoteElement
        | HTMLTableCaptionElement
        | HTMLInputElement
        | HTMLTableRowElement

    /**
     * ## `KB.WriterProps.NonEmptyCompatibleHTMLElementsArray`
     *
     * Represents an array containing at least one `KB.WriterProps.CompatibleHTMLElement`.
     * The tuple shape prevents an empty array from satisfying this type.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const elements: KB.WriterProps.NonEmptyCompatibleHTMLElementsArray = [
     *   document.createElement('p'),
     * ]
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const elements = [
     *   document.createElement('p'),
     *   document.createElement('hr'),
     * ] satisfies KB.WriterProps.NonEmptyCompatibleHTMLElementsArray
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type NonEmptyCompatibleHTMLElementsArray = [
        CompatibleHTMLElement,
        ...CompatibleHTMLElement[]
    ]

    /**
     * ## `KB.WriterProps.CompatibleChildren`
     *
     * Represents the native HTML content accepted by the `children` property of `KBWriter`.
     * Content may be an `HTMLCollection`, one compatible element, or a non-empty array of compatible elements.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const children: KB.WriterProps.CompatibleChildren =
     *   document.createElement('p')
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const children = [
     *   document.createElement('p'),
     *   document.createElement('span'),
     * ] satisfies KB.WriterProps.CompatibleChildren
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type CompatibleChildren = HTMLCollection | CompatibleHTMLElement | NonEmptyCompatibleHTMLElementsArray

    /**
     * ## `KB.WriterProps.List`
     *
     * Represents the complete props contract accepted by `KBWriter`.
     * It combines optional behavior settings with ProseMirror, TipTap, or compatible native HTML content.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const paragraph = document.createElement('p')
     *
     * const props: KB.WriterProps.List = {
     *   behavior: {
     *     layout: 'azertyStandard',
     *     distance: 1,
     *   },
     *   children: paragraph,
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const props = {
     *   behavior: { layout: 'qwertyUs' },
     *   proseMirror: { type: 'paragraph' },
     * } satisfies KB.WriterProps.List
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type List = {
        /** Keyboard and typing-behavior configuration. */
        behavior?: Behavior
        /** ProseMirror node supplied as structured content. */
        proseMirror?: KB.Prose.Node
        /** TipTap node supplied as structured content. */
        tipTap?: KB.TipTap.Node
        /** Compatible native HTML content. */
        children?: CompatibleChildren
    }
}

/**
 * ***
 * 
 * ## KB.Prose namespace
 * 
 * ### Nodes
 * ```
 * 
 * .Node
 * .Nodes
 * 
 * 
 * ```
 * 
 * #### *Inline Nodes*
 * ```
 * 
 *   .HardBreak
 *   .Image
 *   .Text
 * 
 *   ---
 *   
 *   .InlineNode 
 * 
 * 
 * ```
 * 
 * #### *Block Nodes*
 * 
 * ```
 * 
 *   .BlockNode 
 *   .BlockNodes
 * 
 * 
 * ```
 * 
 * #####  -> *(Textual Block Nodes)*
 * ```
 * 
 *      .EmptyParagraph
 *      .NonEmptyParagraph
 *      .Paragraph 
 * 
 *      ---
 *      
 *      .CodeBlock
 *      .Heading
 * 
 *      ---
 *      
 *      .TextBlockNode 
 * 
 * 
 * ```
 * 
 * #####  -> *(Container Block Nodes)*
 * ```
 * 
 *      .Doc
 * 
 *      ---
 *      
 *      .BlockQuote
 *      .HorizontalRule
 * 
 *      ---
 *      
 *      .BulletList
 *      .OrderedList
 *      .ListItem
 * 
 *      ---
 *      
 *      .ContainerBlockNode 
 * 
 * 
 * ```
 * 
 * #### *(Marks)*
 * ```
 * 
 *   .LinkMark
 *   .Mark 
 *   .Marks
 *   .SimpleMark
 *   .TextMark
 *   .TextMarks
 *   .TextStyleMark
 * 
 * 
 * 
 * ```
 *
 */
export namespace KB.Prose {

    /*********************************************************************************************************
    **********************************************************************************************************
    *********************************************     Marks     **********************************************
    **********************************************************************************************************
    *********************************************************************************************************/
    
    /**
     * ## `KBProse.TextStyleMark`
     *
     * Represents a ProseMirror `textStyle` mark with arbitrary style attributes.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const colorMark: KBProse.TextStyleMark = {
     *   type: 'textStyle',
     *   attrs: { color: '#b42318' },
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const colorMark = {
     *   type: 'textStyle',
     *   attrs: { color: '#b42318' },
     * } satisfies KBProse.TextStyleMark
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type TextStyleMark = {
        type : "textStyle",
        attrs : Record < string, unknown >
    }

    /**
     * ## `KBProse.LinkMark`
     *
     * Represents a ProseMirror `link` mark with a required destination URL and an optional title.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const linkMark: KBProse.LinkMark = {
     *   type: 'link',
     *   attrs: {
     *     href: 'https://example.com',
     *     title: 'Visit the example website',
     *   },
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const linkMark = {
     *   type: 'link',
     *   attrs: { href: 'https://example.com' },
     * } satisfies KBProse.LinkMark
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type LinkMark = {
        type : "link",
        attrs : {
            href: string,
            title? : string | null
        }
    }

    /**
     * ## `KBProse.SimpleMark`
     *
     * Represents a supported ProseMirror mark that does not require attributes.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const strongMark: KBProse.SimpleMark = {
     *   type: 'strong',
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const emphasisMark = {
     *   type: 'em',
     * } satisfies KBProse.SimpleMark
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type SimpleMark = {
        type :
            | "strong" 
            | "em" 
            | "underline" 
            | "strike" 
            | "code" 
            | "subscript" 
            | "superscript"
    }

    /**
     * ## `KBProse.TextMark`
     *
     * Represents any supported mark that can be attached to a ProseMirror `text` node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const textMark: KBProse.TextMark = {
     *   type: 'link',
     *   attrs: { href: 'https://example.com' },
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const textMark = {
     *   type: 'strong',
     * } satisfies KBProse.TextMark
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type TextMark =
        | TextStyleMark
        | SimpleMark
        | LinkMark

    /**
     * ## `KBProse.TextMarks`
     *
     * Represents an ordered array of supported marks attached to a ProseMirror `text` node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const textMarks: KBProse.TextMarks = [
     *   { type: 'strong' },
     *   { type: 'em' },
     * ]
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const textMarks = [
     *   {
     *     type: 'link',
     *     attrs: { href: 'https://example.com' },
     *   },
     * ] satisfies KBProse.TextMarks
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type TextMarks = TextMark[]

    /**
     * ## `KBProse.Mark`
     *
     * Represents any mark currently supported by the `KBProse` ProseMirror model.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const mark: KBProse.Mark = {
     *   type: 'link',
     *   attrs: { href: 'https://example.com' },
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const mark = {
     *   type: 'subscript',
     * } satisfies KBProse.Mark
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Mark = 
        | TextStyleMark
        | LinkMark
        | SimpleMark

    /**
     * ## `KBProse.Marks`
     *
     * Represents an ordered array of marks attached to a compatible ProseMirror inline node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const marks: KBProse.Marks = [
     *   { type: 'strong' },
     *   { type: 'em' },
     * ]
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const marks = [
     *   {
     *     type: 'link',
     *     attrs: { href: 'https://example.com' },
     *   },
     * ] satisfies KBProse.Marks
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Marks = Mark[]

    /****************************************************************************************************************
    *****************************************************************************************************************
    *********************************************     Atomic Nodes     **********************************************
    *****************************************************************************************************************
    ****************************************************************************************************************/

    /**
     * ## `KBProse.HorizontalRule`
     *
     * Represents an atomic ProseMirror `horizontal_rule` block node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const horizontalRule: KBProse.HorizontalRule = {
     *   type: 'horizontal_rule',
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const horizontalRule = {
     *   type: 'horizontal_rule',
     * } satisfies KBProse.HorizontalRule
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type HorizontalRule = {
        type : "horizontal_rule"
    }

    /****************************************************************************************************************
    *****************************************************************************************************************
    *********************************************     Inline nodes     **********************************************
    *****************************************************************************************************************
    ****************************************************************************************************************/

    /**
     * ## `KBProse.Text`
     *
     * Represents the `text` node of a ProseMirror document.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const myTextNode: KBProse.Text = {
     *   type: 'text',
     *   text: "My bold text",
     *   marks: [{ type: 'strong' }]
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const myTextNode = {
     *   type: 'text',
     *   text: "My bold text",
     *   marks: [{ type: 'strong' }]
     * } satisfies KBProse.Text
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Text = {
        type : "text"
        text : string,
        marks? : TextMarks
    }


    /**
     * ## `UnmarkedText`
     *
     * Represents an internal ProseMirror `text` node without marks, as required by `code_block` content.
     *
     * ***
     *
     * @example
     * ```ts
     * const codeText: UnmarkedText = {
     *   type: 'text',
     *   text: 'const answer = 42',
     * }
     * ```
     */
    type UnmarkedText = {
        type : "text",
        text : string
    }

    /**
     * ## `KBProse.HardBreak`
     *
     * Represents the `hard_break` node of a ProseMirror document.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const myHardBreakNode: KBProse.HardBreak = {
     *   type: 'hard_break'
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const myHardBreakNode = {
     *   type: 'hard_break'
     * } satisfies KBProse.HardBreak
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type HardBreak = {
        type : "hard_break"
        marks? : Marks
    }

    /**
     * ## `KBProse.Image`
     *
     * Represents the `image` node of a ProseMirror document.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const myImageNode: KBProse.Image = {
     *   type: 'image',
     *   attrs:{
     *      src: 'url(/path/to/image.webp)'
     *   }
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const myImageNode = {
     *   type: 'image',
     *   attrs:{
     *      src: 'url(/path/to/image.webp)'
     *   }
     * } satisfies KBProse.Image
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Image = {
        type : "image"
        attrs : Record <string, unknown> & { 
            src: string
        }
    }

    /**
     * ## `KBProse.InlineNode`
     *
     * Represents any supported ProseMirror node that can appear in inline content.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const inlineNode: KBProse.InlineNode = {
     *   type: 'text',
     *   text: 'Hello',
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const inlineNode = {
     *   type: 'hard_break',
     * } satisfies KBProse.InlineNode
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type InlineNode = 
        | Text 
        | HardBreak 
        | Image

    /*******************************************************************************************************************
    ********************************************************************************************************************
    *********************************************     Text BlockNodes     **********************************************
    ********************************************************************************************************************
    *******************************************************************************************************************/

    /**
     * ## `KBProse.EmptyParagraph`
     *
     * Represents a valid ProseMirror `paragraph` node with no inline content.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const paragraph: KBProse.EmptyParagraph = {
     *   type: 'paragraph',
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const paragraph = {
     *   type: 'paragraph',
     * } satisfies KBProse.EmptyParagraph
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type EmptyParagraph = {
        type : "paragraph"
    }

    /**
     * ## `KBProse.NonEmptyParagraph`
     *
     * Represents a ProseMirror `paragraph` node containing at least one inline node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const paragraph: KBProse.NonEmptyParagraph = {
     *   type: 'paragraph',
     *   content: [
     *     { type: 'text', text: 'Hello' },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const paragraph = {
     *   type: 'paragraph',
     *   content: [
     *     { type: 'hard_break' },
     *   ],
     * } satisfies KBProse.NonEmptyParagraph
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type NonEmptyParagraph = {
        type : "paragraph"
        content : NonEmptyArray<InlineNode>
    }

    /**
     * ## `KBProse.Paragraph`
     *
     * Represents either an empty or non-empty ProseMirror `paragraph` node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const paragraph: KBProse.Paragraph = {
     *   type: 'paragraph',
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const paragraph = {
     *   type: 'paragraph',
     *   content: [
     *     { type: 'text', text: 'A paragraph' },
     *   ],
     * } satisfies KBProse.Paragraph
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Paragraph = 
        | EmptyParagraph 
        | NonEmptyParagraph

    /**
     * ## `KBProse.Heading`
     *
     * Represents a ProseMirror `heading` node with optional inline content and a heading level from `1` to `6`.
     * The level defaults to `1` when it is omitted by a compatible parser.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const heading: KBProse.Heading = {
     *   type: 'heading',
     *   attrs: { level: 2 },
     *   content: [
     *     { type: 'text', text: 'Introduction' },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const heading = {
     *   type: 'heading',
     *   attrs: { level: 3 },
     * } satisfies KBProse.Heading
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Heading = {
        type : "heading"
        content? : InlineNode[]
        attrs? : Record <string, unknown> & { 
            level? : 
                | 1 
                | 2 
                | 3 
                | 4 
                | 5 
                | 6
        }
    }

    /**
     * ## `KBProse.CodeBlock`
     *
     * Represents a ProseMirror `code_block` node containing only unmarked text nodes.
     * Whitespace and line breaks stored in the text should be preserved when the node is rendered.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const codeBlock: KBProse.CodeBlock = {
     *   type: 'code_block',
     *   content: [
     *     { type: 'text', text: 'const answer = 42' },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const codeBlock = {
     *   type: 'code_block',
     * } satisfies KBProse.CodeBlock
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type CodeBlock = {
        type : "code_block"
        content? : UnmarkedText[]
    }

    /**
     * ## `KBProse.TextBlockNode`
     *
     * Represents any supported ProseMirror block node whose content is textual or inline.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const textBlock: KBProse.TextBlockNode = {
     *   type: 'paragraph',
     *   content: [
     *     { type: 'text', text: 'Hello' },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const textBlock = {
     *   type: 'heading',
     *   attrs: { level: 2 },
     * } satisfies KBProse.TextBlockNode
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type TextBlockNode = 
        | Paragraph 
        | Heading 
        | CodeBlock

    /************************************************************************************************************************
    *************************************************************************************************************************
    *********************************************     Container BlockNodes     **********************************************
    *************************************************************************************************************************
    ************************************************************************************************************************/

    /**
     * ## `KBProse.ContainerBlockNode`
     *
     * Represents any supported ProseMirror block node that contains other block or list-item nodes.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const container: KBProse.ContainerBlockNode = {
     *   type: 'blockquote',
     *   content: [
     *     { type: 'paragraph' },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const container = {
     *   type: 'bullet_list',
     *   content: [
     *     {
     *       type: 'list_item',
     *       content: [{ type: 'paragraph' }],
     *     },
     *   ],
     * } satisfies KBProse.ContainerBlockNode
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type ContainerBlockNode = 
        | BlockQuote
        | BulletList 
        | OrderedList 
        | ListItem

    /**
     * ## `KBProse.BlockQuote`
     *
     * Represents a ProseMirror `blockquote` node containing nested document nodes.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const blockQuote: KBProse.BlockQuote = {
     *   type: 'blockquote',
     *   content: [
     *     {
     *       type: 'paragraph',
     *       content: [
     *         { type: 'text', text: 'A quoted paragraph' },
     *       ],
     *     },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const blockQuote = {
     *   type: 'blockquote',
     *   content: [{ type: 'paragraph' }],
     * } satisfies KBProse.BlockQuote
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type BlockQuote = {
        type : "blockquote"
        content? : Nodes
    }

    /**
     * ## `KBProse.BulletList`
     *
     * Represents a ProseMirror `bullet_list` node containing at least one `list_item` node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const bulletList: KBProse.BulletList = {
     *   type: 'bullet_list',
     *   content: [
     *     {
     *       type: 'list_item',
     *       content: [{ type: 'paragraph' }],
     *     },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const bulletList = {
     *   type: 'bullet_list',
     *   content: [
     *     {
     *       type: 'list_item',
     *       content: [{ type: 'paragraph' }],
     *     },
     *   ],
     * } satisfies KBProse.BulletList
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type BulletList = {
        type : "bullet_list"
        content : NonEmptyArray<ListItem>
    }

    /**
     * ## `KBProse.OrderedList`
     *
     * Represents a ProseMirror `ordered_list` node containing at least one `list_item` node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const orderedList: KBProse.OrderedList = {
     *   type: 'ordered_list',
     *   content: [
     *     {
     *       type: 'list_item',
     *       content: [{ type: 'paragraph' }],
     *     },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const orderedList = {
     *   type: 'ordered_list',
     *   content: [
     *     {
     *       type: 'list_item',
     *       content: [{ type: 'paragraph' }],
     *     },
     *   ],
     * } satisfies KBProse.OrderedList
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type OrderedList = {
        type : "ordered_list"
        content : NonEmptyArray<ListItem>
    }

    /**
     * ## `KBProse.ListItem`
     *
     * Represents a ProseMirror `list_item` node whose first child is a paragraph.
     * Additional block nodes may follow that paragraph, including nested lists.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const listItem: KBProse.ListItem = {
     *   type: 'list_item',
     *   content: [
     *     {
     *       type: 'paragraph',
     *       content: [{ type: 'text', text: 'First item' }],
     *     },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **A list item containing a nested list**
     * ```ts
     * const listItem = {
     *   type: 'list_item',
     *   content: [
     *     { type: 'paragraph' },
     *     {
     *       type: 'bullet_list',
     *       content: [
     *         {
     *           type: 'list_item',
     *           content: [{ type: 'paragraph' }],
     *         },
     *       ],
     *     },
     *   ],
     * } satisfies KBProse.ListItem
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type ListItem = {
        type : "list_item"
        content : [
            Paragraph,
            ...DocBlockNode[]
        ]
    }

    /**************************************************************************************************************
    ***************************************************************************************************************
    *********************************************     BlockNodes     **********************************************
    ***************************************************************************************************************
    **************************************************************************************************************/

    /**
     * ## `KBProse.BlockNode`
     *
     * Represents any supported textual, container, or atomic ProseMirror block node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const blockNode: KBProse.BlockNode = {
     *   type: 'paragraph',
     *   content: [{ type: 'text', text: 'Hello' }],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const blockNode = {
     *   type: 'horizontal_rule',
     * } satisfies KBProse.BlockNode
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type BlockNode = 
        | TextBlockNode 
        | ContainerBlockNode
        | HorizontalRule

    /**
     * ## `KBProse.BlockNodes`
     *
     * Represents an ordered array of supported ProseMirror block nodes.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const blockNodes: KBProse.BlockNodes = [
     *   { type: 'heading', attrs: { level: 2 } },
     *   { type: 'paragraph' },
     * ]
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const blockNodes = [
     *   { type: 'paragraph' },
     *   { type: 'horizontal_rule' },
     * ] satisfies KBProse.BlockNodes
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type BlockNodes = BlockNode[]

    /*********************************************************************************************************
    **********************************************************************************************************
    *********************************************     Nodes     **********************************************
    **********************************************************************************************************
    *********************************************************************************************************/

    /**
     * ## `KBProse.Doc`
     *
     * Represents the root `doc` node of a ProseMirror document.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const myDoc: KBProse.Doc = {
     *   type: 'doc',
     *   content: [
     *     {
     *       type: 'paragraph',
     *     },
     *   ],
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const myDoc = {
     *   type: 'doc',
     *   content: [
     *     {
     *       type: 'paragraph',
     *     },
     *   ],
     * } satisfies KBProse.Doc
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Doc = {
        type : "doc"
        content: NonEmptyArray<DocBlockNode>
    }

    type NonEmptyArray<Value> = [
        Value,
        ...Value[],
    ]
    
    type DocBlockNode =
        | Paragraph
        | Heading
        | CodeBlock
        | BlockQuote
        | HorizontalRule
        | BulletList
        | OrderedList

    /**
     * ## `KBProse.Node`
     *
     * Represents any supported non-root ProseMirror inline or block node.
     * Use `KBProse.Doc` for the root document node.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const node: KBProse.Node = {
     *   type: 'text',
     *   text: 'Hello',
     * }
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const node = {
     *   type: 'paragraph',
     * } satisfies KBProse.Node
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Node = 
        | InlineNode 
        | BlockNode

    /**
     * ## `KBProse.Nodes`
     *
     * Represents an ordered array of supported non-root ProseMirror nodes.
     * The array may contain both inline and block nodes.
     *
     * ***
     *
     * @example
     * **Explicit type annotation**
     * ```ts
     * const nodes: KBProse.Nodes = [
     *   { type: 'paragraph' },
     *   { type: 'horizontal_rule' },
     * ]
     * ```
     *
     * ***
     *
     * @example
     * **Validation using `satisfies`**
     * ```ts
     * const nodes = [
     *   { type: 'text', text: 'Hello' },
     *   { type: 'hard_break' },
     * ] satisfies KBProse.Nodes
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Nodes = Node[]

}

export namespace KB.TipTap {

    export type Node = {

    }

}

/**
 * ***
 * 
 * ## KB.Num namespace
 * 
 * ```ts
 * KBNum.Int0To10
 *      .Int0To100
 *      .Int0To1000
 *      .IntMinus10To10
 *      .IntMinus100To100
 *      .IntMinus1000To1000
 * ```
 *
 */
export namespace KB.Num {

    /***************************************************************************************************************************
    ****************************************************************************************************************************
    *********************************************     Positive Integer Ranges     **********************************************
    ****************************************************************************************************************************
    ***************************************************************************************************************************/


    ////////////////////////////////////
    //    INTEGER BETWEEN 0 AND 10    //
    ////////////////////////////////////

    declare const Int0To10Brand: unique symbol

    function toInt0To10(value: number):Int0To10 {
        
        if (
            !Number.isInteger(value)
            || value < 0
            || value > 10
        ) throw new RangeError('Value must be an positive integer between smaller or equal to 10')

        return value as Int0To10

    }

    /**
     * ## `KBNum.Int0To10`
     *
     * Represents a runtime-validated integer in the inclusive range from `0` to `10`.
     * Arbitrary numbers must be validated before they are treated as this branded type.
     *
     * ***
     *
     * @example
     * **Using the type in an API contract**
     * ```ts
     * function setRetryCount(value: KBNum.Int0To10): void {
     *   // The value is known to be an integer between 0 and 10.
     * }
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Int0To10 =  number & {
        readonly [Int0To10Brand]: true
    }

    ///////////////////////////////////
    //   INTEGER BETWEEN 0 AND 100   //
    ///////////////////////////////////

    declare const Int0To100Brand: unique symbol

    function toInt0To100(value: number):Int0To100 {

        if (
            !Number.isInteger(value)
            || value < 0
            || value > 100
        ) throw new RangeError('Value must be an positive integer between smaller or equal to 100')
        
        return value as Int0To100

    }

    /**
     * ## `KBNum.Int0To100`
     *
     * Represents a runtime-validated integer in the inclusive range from `0` to `100`.
     * Arbitrary numbers must be validated before they are treated as this branded type.
     *
     * ***
     *
     * @example
     * **Using the type in an API contract**
     * ```ts
     * function setPercentage(value: KBNum.Int0To100): void {
     *   // The value is known to be an integer between 0 and 100.
     * }
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Int0To100 = number & {
        readonly [Int0To100Brand]: true
    }

    ////////////////////////////////////
    //   INTEGER BETWEEN 0 AND 1000   //
    ////////////////////////////////////

    declare const Int0To1000Brand: unique symbol

    function toInt0To1000(value: number):Int0To1000 {

        if (
            !Number.isInteger(value)
            || value < 0
            || value > 1000
        ) throw new RangeError('Value must be an positive integer between smaller or equal to 1000')
        
        return value as Int0To1000

    }

    /**
     * ## `KBNum.Int0To1000`
     *
     * Represents a runtime-validated integer in the inclusive range from `0` to `1000`.
     * Arbitrary numbers must be validated before they are treated as this branded type.
     *
     * ***
     *
     * @example
     * **Using the type in an API contract**
     * ```ts
     * function setDelay(value: KBNum.Int0To1000): void {
     *   // The value is known to be an integer between 0 and 1000.
     * }
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type Int0To1000 = number & {
        readonly [Int0To1000Brand]: true
    }

    /***************************************************************************************************************************
    ****************************************************************************************************************************
    *********************************************     Relative Integer Ranges     **********************************************
    ****************************************************************************************************************************
    ***************************************************************************************************************************/

    ////////////////////////////////////
    //   INTEGER BETWEEN -10 AND 10   //
    ////////////////////////////////////

    declare const IntMinus10To10Brand: unique symbol

    function toIntMinus10To10(value: number):IntMinus10To10 {

        if (
            !Number.isInteger(value)
            || value < -10
            || value > 10
        ) throw new RangeError('Value must be an relative integer between -10 and 10')
        
        return value as IntMinus10To10

    }

    /**
     * ## `KBNum.IntMinus10To10`
     *
     * Represents a runtime-validated integer in the inclusive range from `-10` to `10`.
     * Arbitrary numbers must be validated before they are treated as this branded type.
     *
     * ***
     *
     * @example
     * **Using the type in an API contract**
     * ```ts
     * function setSmallOffset(value: KBNum.IntMinus10To10): void {
     *   // The value is known to be an integer between -10 and 10.
     * }
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type IntMinus10To10 = number & {
        readonly [IntMinus10To10Brand]: true
    }

    //////////////////////////////////////
    //   INTEGER BETWEEN -100 AND 100   //
    //////////////////////////////////////

    declare const IntMinus100To100Brand: unique symbol

    function toIntMinus100To100(value: number):IntMinus100To100 {

        if (
            !Number.isInteger(value)
            || value < -100
            || value > 100
        ) throw new RangeError('Value must be an relative integer between -100 and 100')
        
        return value as IntMinus100To100

    }

    /**
     * ## `KBNum.IntMinus100To100`
     *
     * Represents a runtime-validated integer in the inclusive range from `-100` to `100`.
     * Arbitrary numbers must be validated before they are treated as this branded type.
     *
     * ***
     *
     * @example
     * **Using the type in an API contract**
     * ```ts
     * function setOffset(value: KBNum.IntMinus100To100): void {
     *   // The value is known to be an integer between -100 and 100.
     * }
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type IntMinus100To100 = number & {
        readonly [IntMinus100To100Brand]: true
    }

    ////////////////////////////////////////
    //   INTEGER BETWEEN -1000 AND 1000   //
    ////////////////////////////////////////

    declare const IntMinus1000To1000Brand: unique symbol

    function toIntMinus1000To1000(value: number):IntMinus1000To1000 {

        if (
            !Number.isInteger(value)
            || value < -1000
            || value > 1000
        ) throw new RangeError('Value must be an relative integer between -1000 and 1000')
        
        return value as IntMinus1000To1000

    }

    /**
     * ## `KBNum.IntMinus1000To1000`
     *
     * Represents a runtime-validated integer in the inclusive range from `-1000` to `1000`.
     * Arbitrary numbers must be validated before they are treated as this branded type.
     *
     * ***
     *
     * @example
     * **Using the type in an API contract**
     * ```ts
     * function setLargeOffset(value: KBNum.IntMinus1000To1000): void {
     *   // The value is known to be an integer between -1000 and 1000.
     * }
     * ```
     *
     * ***
     *
     * [Read the documentation](https://github.com/thomas-delplace/human-kbwriter/blob/main/README.md)
     */
    export type IntMinus1000To1000 = number & {
        readonly [IntMinus1000To1000Brand]: true
    }


}
