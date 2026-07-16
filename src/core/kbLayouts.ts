type KBLayoutLine = string[]

type KBLayoutType = {
   id: string
   label: string
   locales: string | readonly string[]
   script: string
   direction: "ltr" | "rtl"
   matrix: readonly KBLayoutLine[]
}

type KBListType = Record < string, KBLayoutType >

/**
 * Represents a keyboard layout used to locate neighboring keys.
 *
 * A layout combines identifying metadata with an approximate matrix of the
 * keyboard's unmodified keys. Empty strings in the matrix represent spacing
 * or missing physical keys.
 *
 * @example
 * const layout = new KBLayout({
 *    id: "en-US-qwerty",
 *    label: "US QWERTY",
 *    locales: "en-US",
 *    script: "Latn",
 *    direction: "ltr",
 *    matrix: [["q", "w", "e", "r", "t", "y"]]
 * })
 *
 * layout.nearby("e", 1)
 */
export class KBLayout {

   /** Stable identifier of the layout. */
   readonly id: string

   /** Human-readable name of the layout. */
   readonly label: string

   /** Locale or locales commonly associated with the layout. */
   readonly locales: string | readonly string[]

   /** Unicode script code used by the layout, such as `Latn`. */
   readonly script: string

   /** Reading direction of the script used by the layout. */
   readonly direction: "ltr" | "rtl"

   /** Approximate row-and-column representation of the unmodified keys. */
   readonly matrix: readonly KBLayoutLine[]

   /**
    * Creates a keyboard layout.
    *
    * @param layout - Layout metadata and its approximate key matrix.
    */
   constructor(layout: KBLayoutType) {
      this.id = layout.id
      this.label = layout.label
      this.locales = layout.locales
      this.script = layout.script
      this.direction = layout.direction
      this.matrix = layout.matrix
   }

   /**
    * Finds keys near a character in the layout matrix.
    *
    * @param char - Character whose neighboring keys should be returned.
    * @param distance - Maximum lookup distance. Defaults to `1`.
    * @returns The neighboring characters, or `false` when `char` is not present in the layout.
    * @throws {TypeError} When an argument is missing or has an unsupported type.
    * @throws {Error} When `distance` is not a positive integer.
    */
   nearby(char: string, distance = 1): string[] | false {
      /* Ici toute la mécanique de sélection des lettres */

      try {

         // check the values of arguments
         if (!char) throw new TypeError('KBLayout.nearby() - "char" cannot be falsy')
         if (typeof char !== "string") throw new TypeError('KBLayout.nearby() - "char" must be a "string"')
         if (typeof distance !== "number") throw new TypeError('KBLayout.nearby() - "distance" must be a number')
         if (!Number.isInteger(distance) || distance < 1) throw new Error('KBLayout.nearby() - "distance" must be a positive integer')

         char = char.toLowerCase()

         let charPos: {
            line: number,
            column: number
         } | undefined

         // find position of char on the keyboard layout
         search:
            for (let line = 0; line < this.matrix.length; line++) {
               const row = this.matrix[line]
               for (let column = 0; column < row.length; column++) {
                  if (row[column] === char) {
                     charPos = {
                        line,
                        column
                     }
                     break search
                  }
               }
            }
         // check at last if the character was never found
         if (!charPos) return false

         let nearbyChars: string[] = []

         // reduce range of iteration at char index +/- distance
         const firstLine = Math.max(0, charPos.line - distance);
         const lastLine = Math.min(
            this.matrix.length - 1,
            charPos.line + distance,
         );

         for (let line = firstLine; line <= lastLine; line++) {

            // reduce range of iteration at char index +/- distance
            const row = this.matrix[line]
            const firstColumn = Math.max(0, charPos.column - distance)
            const lastColumn = Math.min(row.length - 1, charPos.column + distance)

            for (let column = firstColumn; column <= lastColumn; column++) {
               const candidate = row[column]
               if (candidate === "") continue
               if (candidate === char) continue
               nearbyChars.push(candidate)
            }
         }

         return nearbyChars

      } catch (e: unknown) {
         if (e instanceof TypeError || e instanceof Error) console.error(`${e.name} : ${e.message} \n ${e.stack}`)
         throw e
      }
   }
}

/**
 * Registry of the keyboard layouts supported by human-kbwriter.
 *
 * Each layout describes the unmodified keys using an approximate
 * row-and-column representation of the physical keyboard.
 *
 * @example
 * const layout = KBList.qwertyUs;
 */
export const KBList = {
   /** Standard US QWERTY keyboard layout. */
   qwertyUs: new KBLayout({
      id: "en-US-qwerty",
      label: "US QWERTY",
      locales: "en-US",
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
         ["", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "\\"],
         ["", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"],
         ["", "", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", ""]
      ]
   }),
   /** Standard UK QWERTY keyboard layout. */
   qwertyUk: new KBLayout({
      id: "en-GB-qwerty",
      label: "UK QWERTY",
      locales: "en-GB",
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
         ["", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]"],
         ["", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "#"],
         ["", "\\", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", ""]
      ]
   }),
   /** Traditional French AZERTY keyboard layout. */
   azertyLegacy: new KBLayout({
      id: "fr-FR-azerty-legacy",
      label: "French AZERTY (Legacy)",
      locales: "fr-FR",
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["²", "&", "é", '"', "'", "(", "-", "è", "_", "ç", "à", ")", "="],
         ["", "a", "z", "e", "r", "t", "y", "u", "i", "o", "p", "^", "$"],
         ["", "q", "s", "d", "f", "g", "h", "j", "k", "l", "m", "ù", "*"],
         ["", "<", "w", "x", "c", "v", "b", "n", ",", ";", ":", "!", ""]
      ]
   }),
   /** French AZERTY keyboard layout standardized by NF Z71-300. */
   azertyStandard: new KBLayout({
      id: "fr-FR-azerty-standard",
      label: "French AZERTY (Standard)",
      locales: "fr-FR",
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["@", "à", "é", "è", "ê", "(", ")", "‘", "’", "«", "»", "'", "^"],
         ["", "a", "z", "e", "r", "t", "y", "u", "i", "o", "p", "-", "+"],
         ["", "q", "s", "d", "f", "g", "h", "j", "k", "l", "m", "/", "*"],
         ["", "<", "w", "x", "c", "v", "b", "n", ".", ",", ":", ";", ""]
      ]
   }),
   /** Belgian AZERTY keyboard layout for French and Dutch locales. */
   azertyBelgian: new KBLayout({
      id: "fr-BE-azerty",
      label: "Belgian AZERTY",
      locales: ["fr-BE", "nl-BE"],
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["²", "&", "é", '"', "'", "(", "§", "è", "!", "ç", "à", ")", "-"],
         ["", "a", "z", "e", "r", "t", "y", "u", "i", "o", "p", "^", "$"],
         ["", "q", "s", "d", "f", "g", "h", "j", "k", "l", "m", "ù", "µ"],
         ["", "<", "w", "x", "c", "v", "b", "n", ",", ";", ":", "=", ""]
      ]
   }),
   /** Canadian Multilingual Standard QWERTY keyboard layout. */
   qwertyCanadianMultilingual: new KBLayout({
      id: "fr-CA-qwerty-multilingual",
      label: "Canadian Multilingual Standard",
      locales: ["fr-CA", "en-CA"],
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["/", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
         ["", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "^", "ç"],
         ["", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "è", "à"],
         ["", "ù", "z", "x", "c", "v", "b", "n", "m", ",", ".", "é", ""]
      ]
   }),
   /** Traditional Canadian French QWERTY keyboard layout. */
   qwertyCanadianFrenchLegacy: new KBLayout({
      id: "fr-CA-qwerty-legacy",
      label: "Canadian French (Legacy)",
      locales: "fr-CA",
      script: "Latn",
      direction: "ltr",
      matrix: [
         ["°", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
         ["", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "^", "ç"],
         ["", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "è", "à"],
         ["", "ù", "z", "x", "c", "v", "b", "n", "m", ",", ".", "é", ""]
      ]
   })
} satisfies KBListType

export type KBLayoutName =
    | "qwertyUs"
    | "qwertyUk"
    | "azertyLegacy"
    | "azertyStandard"
    | "azertyBelgian"
    | "qwertyCanadianMultilingual"
    | "qwertyCanadianFrenchLegacy"