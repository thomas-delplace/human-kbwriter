# ProseMirror — cheatsheet de parsing

Cette fiche sert de contrat pour un composant qui reçoit un document ProseMirror au format JSON. La fixture [`prosemirror/une-charogne.prosemirror.json`](./prosemirror/une-charogne.prosemirror.json) couvre déjà les titres, paragraphes, retours à la ligne, marques imbriquées, citation, séparateur et indice.

## 1. Ne pas confondre les deux parsings

- **Markdown vers ProseMirror** : un parseur Markdown transforme une source `.md` en document ProseMirror.
- **JSON ProseMirror vers composant** : le composant parcourt un arbre déjà normalisé et rend, anime ou sérialise ses nœuds.

La fixture est le résultat du premier parsing. `human-kbwriter` devra surtout gérer le second.

## 2. Forme minimale du JSON

```ts
type ProseMirrorMark = {
  type: string
  attrs?: Record<string, unknown>
}

type ProseMirrorNode = {
  type: string
  attrs?: Record<string, unknown>
  content?: ProseMirrorNode[]
  marks?: ProseMirrorMark[]
  text?: string
}
```

Règles structurelles à valider avant le rendu :

- la racine est un objet de `type: "doc"` ;
- `content`, lorsqu'il existe, est un tableau ;
- un nœud `text` possède une chaîne `text` et n'a pas de `content` ;
- `marks` ne s'applique normalement qu'au contenu inline ;
- `attrs` est optionnel et dépend entièrement du schéma ;
- l'ordre des éléments de `content` est significatif ;
- un document vide valide peut ne pas avoir de `content`.

## 3. Nœuds à prévoir

Socle recommandé :

| Type | `text` | `content` | `marks` | `attrs` | Rendu ou effet attendu |
| --- | --- | --- | --- | --- | --- |
| `doc` | Non | Optionnel¹ | Non | Selon le schéma | Fragment racine, jamais une balise visible obligatoire |
| `text` | **Obligatoire** | Non | Optionnel | Non en pratique | Texte à afficher ou à découper pour l'animation |
| `paragraph` | Non | Optionnel¹ | Non usuel² | Selon le schéma | `<p>` |
| `heading` | Non | Optionnel¹ | Non usuel² | Oui, généralement `level` | `<h1>` à `<h6>`, niveau borné entre 1 et 6 |
| `hard_break` | Non | Non | Optionnel² | Selon le schéma | `<br>` et véritable rupture dans la séquence de frappe |
| `blockquote` | Non | Optionnel¹ | Non usuel² | Selon le schéma | `<blockquote>` ; peut contenir plusieurs blocs |
| `horizontal_rule` | Non | Non | Non usuel² | Selon le schéma | `<hr>` ; n'émet aucun caractère |
| `bullet_list` | Non | Optionnel¹ | Non usuel² | Selon le schéma | `<ul>` |
| `ordered_list` | Non | Optionnel¹ | Non usuel² | Oui, généralement `order` | `<ol start>` ; `order` vaut souvent `1` par défaut |
| `list_item` | Non | Optionnel¹ | Non usuel² | Selon le schéma | `<li>` contenant un ou plusieurs blocs |
| `code_block` | Non | Optionnel¹ | Non usuel² | Selon le schéma | `<pre><code>` ; `content` contient normalement des nœuds `text` |
| `image` | Non | Non | Optionnel² | **Obligatoire**, au moins `src` | Élément atomique inline ; filtrer l'URL |

Dans ce tableau, une propriété « optionnelle » peut être absente du JSON. Cela ne signifie pas forcément que le nœud vide est accepté par le schéma.

1. `content` est omis par `Node.toJSON()` lorsque le nœud n'a aucun enfant. Le schéma peut néanmoins imposer un ou plusieurs enfants, par exemple avec `block+` ou `list_item+`.
2. `marks` désigne les marques attachées **au nœud lui-même**, pas celles de ses descendants. Elles concernent normalement les nœuds inline (`text`, `hard_break`, `image`, etc.) et ne sont valides que si le parent les autorise. Un schéma personnalisé pourrait autoriser des marques ailleurs, mais ce n'est pas l'usage courant.

Règle déterminante : `type: "text"` sélectionne la forme `text` + `marks?` et exclut `content`. Tous les autres types excluent la propriété `text`; ils utilisent éventuellement `content`, `attrs` et, pour certains nœuds inline, `marks`.

Selon le produit, anticiper également `table`, `table_row`, `table_cell`, `mention`, `emoji`, `task_list`, `task_item`, `video` ou tout autre nœud défini par le schéma de l'éditeur source.

Point important : le JSON ProseMirror n'a pas un vocabulaire universel. Les types réellement valides viennent toujours du **schéma** qui a créé le document.

## 4. Marques à prévoir

| Type            | Attributs fréquents               | Rendu attendu                             |
| ---             | ---                               | ---                                       |
| `strong`        |                                   | `<strong>`                                |
| `em`            |                                   | `<em>`                                    |
| `underline`     |                                   | `<u>`                                     |
| `strike`        |                                   | `<s>`                                     |
| `code`          |                                   | `<code>` inline                           |
| `link`          | `href`, `title`, parfois `target` | `<a>` après validation de l'URL           |
| `subscript`     |                                   | `<sub>`                                   |
| `superscript`   |                                   | `<sup>`                                   |
| `textStyle`     | `color`, etc.                     | Style filtré, jamais injecté aveuglément  |

Un même nœud texte peut avoir plusieurs marques. Le composant doit les composer sans supposer qu'il n'y en a qu'une :

```json
{
  "type": "text",
  "marks": [{ "type": "strong" }, { "type": "em" }],
  "text": "important"
}
```

Choisir un ordre de composition stable. Si l'ordre visuel est important, conserver celui du tableau `marks`; sinon, normaliser selon une priorité documentée pour obtenir un rendu déterministe.

## 5. Parcours récursif

Le moteur doit séparer deux responsabilités :

1. convertir chaque nœud en unités de rendu ou d'animation ;
2. rendre ces unités dans React.

Pseudo-code minimal :

```ts
function visit(node: ProseMirrorNode, path: number[] = []): RenderUnit[] {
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

    case 'hard_break':
      return [{ kind: 'break', path }]

    case 'horizontal_rule':
      return [{ kind: 'atom', type: 'horizontal_rule', path }]

    default:
      return handleUnknownNode(node, path)
  }
}
```

Dans le vrai composant, il faut conserver les frontières de blocs. Aplatir tout le document en une seule chaîne ferait perdre paragraphes, listes, citations et styles.

## 6. Points spécifiques à une animation de frappe

- Découper le texte par **grappes de graphèmes**, pas par unité UTF-16 : `Intl.Segmenter` évite de casser emoji, accents combinés et certaines écritures.
- Ne pas insérer automatiquement un espace entre deux nœuds `text` : les espaces sont déjà dans `text`.
- Traiter `hard_break` comme une unité explicite ; ne pas le confondre avec la séparation de deux blocs.
- Définir le comportement des nœuds atomiques : apparition immédiate, délai propre, ou attente de confirmation.
- Garder les marques actives lorsqu'un texte est révélé progressivement.
- Ne pas recréer tout le DOM à chaque caractère si le document est long ; mémoriser l'arbre normalisé et limiter les mises à jour.
- Prévoir `prefers-reduced-motion`, une vitesse à `0`, une action « afficher tout », pause, reprise et annulation au démontage.
- Décider ce qui se passe si la prop `document` change pendant l'animation : recommencer, continuer par diff, ou remplacer immédiatement.
- Émettre des événements stables : début, caractère/unité, bloc terminé, document terminé, annulation et erreur.
- Ne pas utiliser l'index visible comme seule identité durable. Un chemin tel que `0.3.2` convient à une fixture immuable ; des identifiants explicites sont préférables pour un document édité en direct.

## 7. Validation, sécurité et tolérance

- Valider le JSON à la frontière du composant, idéalement avec le schéma ProseMirror réel (`schema.nodeFromJSON(json)`) lorsque `prosemirror-model` fait partie de l'intégration.
- Sinon, faire une validation structurelle maison et maintenir une allowlist de nœuds, marques et attributs.
- Ne jamais passer le contenu dans `dangerouslySetInnerHTML` : les nœuds `text` doivent rester des chaînes React.
- Pour les liens, autoriser explicitement les protocoles utiles (`http:`, `https:`, éventuellement `mailto:`) et refuser notamment `javascript:`.
- Pour les images et médias, filtrer `src`, limiter si nécessaire les hôtes et prévoir `alt`.
- Ne pas convertir des attributs arbitraires en props DOM ou en styles CSS.
- Fixer une limite de profondeur, de nombre de nœuds et de taille de texte si le document peut être non fiable.
- Définir une politique pour l'inconnu : erreur stricte en développement, fallback visible ou contenu enfant seul en production. Ne jamais ignorer silencieusement sans diagnostic.

Exemple de fallback utile :

```ts
function handleUnknownNode(node: ProseMirrorNode, path: number[]): RenderUnit[] {
  console.warn(`Unsupported ProseMirror node at ${path.join('.')}: ${node.type}`)
  return (node.content ?? []).flatMap((child, index) =>
    visit(child, [...path, index]),
  )
}
```

## 8. Schéma nécessaire pour cette fixture

La fixture de *Une Charogne* utilise :

- nœuds : `doc`, `heading`, `paragraph`, `text`, `hard_break`, `blockquote`, `horizontal_rule` ;
- marques : `strong`, `em`, `subscript`.

`subscript` est une extension volontaire pour représenter les balises `<sub>` de la source. Elle n'appartient pas au `schema-basic` standard de ProseMirror. Si le document est chargé via `schema.nodeFromJSON`, il faut ajouter cette marque au schéma :

```ts
import type { MarkSpec } from 'prosemirror-model'

export const subscript: MarkSpec = {
  parseDOM: [{ tag: 'sub' }],
  toDOM() {
    return ['sub', 0]
  },
}
```

Autre stratégie possible : modéliser les appels de note avec un nœud atomique `footnote_reference` et un attribut `id`. Ce sera préférable si les notes deviennent interactives.

## 9. Tests à ne pas oublier

- document vide et paragraphe vide ;
- texte simple, accents, apostrophes, emoji et graphèmes combinés ;
- plusieurs marques sur le même texte ;
- marque inconnue et nœud inconnu ;
- `hard_break` consécutifs et séparation de blocs ;
- titre avec niveau absent, invalide ou hors limites ;
- listes imbriquées et blockquote contenant plusieurs paragraphes ;
- code avec espaces et retours à la ligne ;
- lien sûr et lien avec protocole interdit ;
- média sans attribut requis ;
- document très profond ou très volumineux ;
- changement de document, démontage et annulation en cours d'animation ;
- mode mouvement réduit et affichage instantané ;
- rendu serveur/hydratation si le package doit fonctionner en SSR.

Pour la fixture, un test de contrat peut au minimum vérifier que le JSON est valide, que tous les types rencontrés sont supportés, que les 12 strophes sont conservées et que les deux marques `subscript` sont présentes.

## 10. Checklist d'intégration

- [ ] Contrat TypeScript public pour le document, les nœuds et les marques
- [ ] Schéma ou validateur à la frontière
- [ ] Registre explicite des renderers de nœuds
- [ ] Registre explicite des renderers de marques
- [ ] Parcours récursif avec chemins stables
- [ ] Conservation des blocs et des `hard_break`
- [ ] Segmentation Unicode correcte pour la frappe
- [ ] Politique pour nœuds, marques et attributs inconnus
- [ ] Filtrage des URL et attributs DOM/CSS
- [ ] États vide, invalide, en cours, pause, terminé et erreur
- [ ] Annulation propre des timers au démontage ou au changement de prop
- [ ] Accessibilité et `prefers-reduced-motion`
- [ ] SSR/hydratation décidés explicitement
- [ ] Tests unitaires du parseur et tests de rendu avec la fixture
