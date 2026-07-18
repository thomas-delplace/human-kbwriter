import { JSXElementConstructor, PropsWithChildren, ReactElement, ReactNode } from "react"
import { KBLayout } from "../core/kbLayouts"
import { KB } from "../core/types/KBTypes"

export const KBWriter = ({behavior, proseMirror, tipTap, children}:KB.WriterProps.List) => {


    // ProseMirror
    if (proseMirror && !children) return(
        <>
            {}
        </>
    )

    // tipTap
    if (tipTap && !children) return(
        <>
            {}
        </>
    )

    // HTML Children
    else return(
        <>
            {children}
        </>
    )
}