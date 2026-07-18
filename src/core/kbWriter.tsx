import { JSXElementConstructor, PropsWithChildren, ReactElement, ReactNode } from "react";
import { KBLayout, KBLayoutName } from "./kbLayouts";
import { KBProse } from "./types/KBTypes";
import { KBNum } from "./types/KBTypes";



type BehaviorProp = {
    layout? : KBLayoutName | KBLayout,
    distance?: number,
    clumsiness?: KBNum.Int0To100
    speed?:KBNum.Int0To100,
}

type ProseMirrorType = {

}

type KBWriterProps = {
    behavior?: BehaviorProp,
    proseMirror?: Object,
    children?: ChildNode,
}

export const KBWriter = ({behavior, proseMirror, children}:KBWriterProps) => {


    // ProseMirror
    if (proseMirror && !children) return(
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