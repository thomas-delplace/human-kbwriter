# Tiptap — cheatsheet de parsing

Cette fiche sert de contrat pour un composant qui reçoit un document Tiptap au format JSON. La fixture [`tiptap/une-charogne.tiptap.json`](./tiptap/une-charogne.tiptap.json) couvre déjà les titres, paragraphes, retours à la ligne, marques imbriquées, citation, séparateur et indice.

## 1. Le point essentiel : Tiptap utilise ProseMirror

Tiptap stocke son document dans un nœud ProseMirror et `editor.getJSON()` renvoie cet arbre au format JSON. Les deux formats ont donc la même structure générale : une racine `doc`, des nœuds dans `content` et des marques dans `marks`.

La différence se trouve surtout dans le **schéma** : Tiptap le construit à partir des extensions enregistrées dans l'éditeur. Le nom JSON d'un nœud ou d'une marque vient de son extension.

Exemples usuels :

| Intention | ProseMirror courant | Tiptap courant |
| --- | --- | --- |
| Gras | `strong` | `bold` |
| Italique | `em` | `italic` |
| Indice | extension personnalisée fréquente | `subscript` avec `@tiptap/extension-subscript` |

Il ne faut donc pas renommer aveuglément les types à l'entrée : le composant doit connaître le schéma ou le registre d'extensions utilisé par l'éditeur source.

## 2. Forme minimale du JSON

Tiptap expose directement le type `JSONContent` :

```ts
import type { JSONContent } from '@tiptap/core'
```

Une représentation autonome minimale reste utile si `human-kbwriter` ne doit pas dépendre de Tiptap :

```ts
type TiptapMark = {
  type: string
  attrs?: Record<string, unknown>
}

type TiptapNode = {
  type?: string
  attrs?: Record<string, unknown>
  content?: TiptapNode[]
  marks?: TiptapMark[]
  text?: string
}
```

Règles structurelles à valider avant le rendu :

- la racine est un objet de `type: "doc"` ;
- `content`, lorsqu'il existe, est un tableau ;
- un nœud `text` possède une chaîne `text` et n'a pas de `content` ;
- l'ordre des éléments de `content` est significatif ;
- `marks` concerne les nœuds inline acceptés par le schéma ;
- `attrs` dépend des extensions installées et de leur configuration ;
- un contenu JSON syntaxiquement valide peut rester incompatible avec les extensions de l'éditeur cible.

## 3. Lire et charger le contenu

Récupérer le document courant :

```ts
const json = editor.getJSON()
```

Fournir un contenu initial :

```ts
import { Editor } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Subscript from '@tiptap/extension-subscript'
import content from './tiptap/une-charogne.tiptap.json'

const editor = new Editor({
  extensions: [StarterKit, Subscript],
  content,
  enableContentCheck: true,
  onContentError({ error }) {
    console.error('Invalid Tiptap content', error)
  },
})
```

Remplacer le document après l'initialisation :

```ts
editor.commands.setContent(content, {
  errorOnInvalidContent: true,
  emitUpdate: false,
})
```

`setContent` remplace tout le document. Pour une insertion partielle, utiliser plutôt `insertContent` ou `insertContentAt`.

## 4. Nœuds à prévoir

`StarterKit` fournit le socle suivant :

| Type JSON | Extension | Rendu ou effet attendu |
| --- | --- | --- |
| `doc` | `Document` | Fragment racine |
| `text` | `Text` | Texte à afficher ou à découper pour l'animation |
| `paragraph` | `Paragraph` | `<p>` |
| `heading` | `Heading` | `<h1>` à `<h6>` selon `attrs.level` et la configuration |
| `hardBreak` | `HardBreak` | `<br>` et rupture explicite dans la frappe |
| `blockquote` | `Blockquote` | `<blockquote>` pouvant contenir plusieurs blocs |
| `horizontalRule` | `HorizontalRule` | `<hr>` ; n'émet aucun caractère |
| `bulletList` | `BulletList` | `<ul>` |
| `orderedList` | `OrderedList` | `<ol>` ; départ éventuel dans `attrs.start` |
| `listItem` | `ListItem` | `<li>` contenant un ou plusieurs blocs |
| `codeBlock` | `CodeBlock` | `<pre><code>` ; préserver espaces et sauts de ligne |

Attention aux noms en camelCase : les extensions Tiptap intégrées utilisent notamment `hardBreak`, `horizontalRule`, `bulletList`, `orderedList`, `listItem` et `codeBlock`, là où un schéma ProseMirror peut choisir des noms en snake_case.

Les images, tableaux, mentions, listes de tâches, surlignages et autres fonctionnalités demandent des extensions supplémentaires. Leur présence dans un JSON n'installe pas automatiquement l'extension correspondante.

## 5. Marques à prévoir

`StarterKit` fournit notamment :

| Type JSON | Extension | Rendu attendu |
| --- | --- | --- |
| `bold` | `Bold` | `<strong>` |
| `italic` | `Italic` | `<em>` |
| `underline` | `Underline` | `<u>` |
| `strike` | `Strike` | `<s>` |
| `code` | `Code` | `<code>` inline |
| `link` | `Link` | `<a>` après validation de `attrs.href` |

Extensions fréquentes hors `StarterKit` :

| Type JSON | Package | Rendu attendu |
| --- | --- | --- |
| `subscript` | `@tiptap/extension-subscript` | `<sub>` |
| `superscript` | `@tiptap/extension-superscript` | `<sup>` |
| `highlight` | `@tiptap/extension-highlight` | `<mark>` |
| `textStyle` | `@tiptap/extension-text-style` | Porte des attributs comme la couleur |

Un même nœud texte peut cumuler plusieurs marques :

```json
{
  "type": "text",
  "marks": [{ "type": "bold" }, { "type": "italic" }],
  "text": "important"
}
```

Conserver l'ordre du tableau `marks`, ou appliquer une priorité stable et documentée, permet d'obtenir un rendu déterministe.

## 6. Parcours récursif

Le moteur peut rester indépendant de React et de Tiptap en transformant le JSON en unités internes :

```ts
function visit(node: TiptapNode, path: number[] = []): RenderUnit[] {
  switch (node.type) {
    case 'doc':
    case 'blockquote':
    case 'paragraph':
    case 'heading':
      return (node.content ?? []).flatMap((child, index) =>
        visit(child, [...path, index]),
      )

    case 'text':
      return [{ kind: 'text', text: node.text ?? '', marks: node.marks ?? [], path }]

    case 'hardBreak':
      return [{ kind: 'break', path }]

    case 'horizontalRule':
      return [{ kind: 'atom', type: 'horizontalRule', path }]

    default:
      return handleUnknownNode(node, path)
  }
}
```

Dans le vrai composant, il faut conserver les frontières de blocs. Aplatir tout le document en une seule chaîne ferait perdre les paragraphes, listes, citations et styles.

## 7. Valider avec les mêmes extensions

La validation la plus fiable utilise le schéma réellement construit par Tiptap :

```ts
import { getSchema } from '@tiptap/core'
import StarterKit from '@tiptap/starter-kit'
import Subscript from '@tiptap/extension-subscript'

const schema = getSchema([StarterKit, Subscript])
const node = schema.nodeFromJSON(content)
node.check()
```

Dans un éditeur, `enableContentCheck: true` permet aussi de recevoir `onContentError`. Pour `setContent`, `errorOnInvalidContent: true` force une erreur au lieu d'accepter silencieusement un contenu invalide.

Ces validations ne dispensent pas d'une politique applicative : taille maximale, profondeur maximale, nœuds autorisés, filtrage des URL et comportement face aux extensions inconnues.

## 8. Points spécifiques à une animation de frappe

- Découper le texte par **grappes de graphèmes** avec `Intl.Segmenter`, pas par unités UTF-16.
- Ne pas ajouter d'espace entre deux nœuds `text` : les espaces utiles sont déjà présents dans `text`.
- Traiter `hardBreak` comme une unité explicite, distincte d'une séparation de blocs.
- Conserver les marques actives pendant la révélation progressive du texte.
- Décider comment apparaissent les nœuds atomiques tels que `horizontalRule`, `image` ou `mention`.
- Mémoriser l'arbre normalisé pour éviter de reparcourir tout le document à chaque caractère.
- Prévoir pause, reprise, annulation, affichage immédiat et `prefers-reduced-motion`.
- Définir le comportement lorsqu'un nouvel `editor.getJSON()` arrive pendant l'animation.
- Utiliser un chemin stable ou un identifiant explicite pour suivre chaque unité.
- Ne pas lier le moteur de frappe à l'instance `Editor` si seule une fixture JSON est nécessaire.

## 9. Sécurité et tolérance

- Ne pas rendre le texte avec `dangerouslySetInnerHTML` ; conserver les nœuds `text` comme chaînes React.
- Autoriser explicitement les protocoles utiles pour `link.attrs.href` et refuser notamment `javascript:`.
- Filtrer les sources d'images ou de médias et prévoir un texte alternatif.
- Ne pas transférer aveuglément `attrs` vers les props DOM ou les styles CSS.
- Fixer des limites de profondeur, de nombre de nœuds et de taille totale si le document est externe.
- Prévoir une stratégie pour un type inconnu : erreur stricte, fallback visible, ou parcours de ses enfants avec diagnostic.
- Garder les extensions de sauvegarde et de lecture synchronisées ; une extension manquante peut entraîner la perte d'un nœud, d'une marque ou d'un attribut.

Exemple de fallback :

```ts
function handleUnknownNode(node: TiptapNode, path: number[]): RenderUnit[] {
  console.warn(`Unsupported Tiptap node at ${path.join('.')}: ${node.type}`)

  return (node.content ?? []).flatMap((child, index) =>
    visit(child, [...path, index]),
  )
}
```

## 10. Extensions nécessaires pour cette fixture

La fixture de *Une Charogne* utilise :

- nœuds : `doc`, `heading`, `paragraph`, `text`, `hardBreak`, `blockquote`, `horizontalRule` ;
- marques : `bold`, `italic`, `subscript`.

Configuration minimale :

```ts
import StarterKit from '@tiptap/starter-kit'
import Subscript from '@tiptap/extension-subscript'

const extensions = [StarterKit, Subscript]
```

`StarterKit` couvre tous les types de la fixture sauf `subscript`. Il ne faut pas enregistrer une seconde fois une extension déjà présente dans `StarterKit`, car Tiptap refuse les doublons de nom.

## 11. Tests à ne pas oublier

- document vide et paragraphe vide ;
- texte simple, accents, apostrophes, emoji et graphèmes combinés ;
- plusieurs marques sur le même texte ;
- marque inconnue et nœud inconnu ;
- `hardBreak` consécutifs et séparation de blocs ;
- niveau de titre absent, invalide, hors limites ou désactivé dans `StarterKit.configure` ;
- listes imbriquées et blockquote contenant plusieurs paragraphes ;
- code avec espaces et retours à la ligne ;
- lien sûr et lien avec protocole interdit ;
- extension requise absente au chargement ;
- document très profond ou volumineux ;
- changement de document, démontage et annulation pendant l'animation ;
- mouvement réduit, affichage instantané et rendu serveur si nécessaire.

Pour la fixture, un test de contrat peut vérifier que le schéma `[StarterKit, Subscript]` accepte le JSON, que les 12 strophes sont conservées et que les deux marques `subscript` sont présentes.

## 12. Checklist d'intégration

- [ ] Contrat TypeScript public (`JSONContent` ou type autonome)
- [ ] Liste d'extensions source connue et versionnée
- [ ] Validation avec le schéma Tiptap correspondant
- [ ] Registre explicite des renderers de nœuds
- [ ] Registre explicite des renderers de marques
- [ ] Parcours récursif avec chemins stables
- [ ] Conservation des blocs et des `hardBreak`
- [ ] Segmentation Unicode correcte pour la frappe
- [ ] Politique pour types et attributs inconnus
- [ ] Filtrage des URL et attributs DOM/CSS
- [ ] États vide, invalide, lecture, pause, fin et erreur
- [ ] Annulation propre au démontage ou au changement de contenu
- [ ] Accessibilité et `prefers-reduced-motion`
- [ ] Tests unitaires du parseur et test de schéma avec la fixture

## Références officielles

- [Concepts et format JSON](https://tiptap.dev/docs/editor/core-concepts/introduction)
- [Schéma et validation du contenu](https://tiptap.dev/docs/editor/core-concepts/schema)
- [StarterKit et extensions incluses](https://tiptap.dev/docs/editor/extensions/functionality/starterkit)
- [`setContent`](https://tiptap.dev/docs/editor/api/commands/content/set-content)
- [Extension Subscript](https://tiptap.dev/docs/editor/extensions/marks/subscript)
