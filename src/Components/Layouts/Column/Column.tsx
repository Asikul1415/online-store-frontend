import type { JSX } from "react/jsx-runtime"
import s from "./Styles.module.css"

const Column = (props: {gap: number, children: JSX.Element | JSX.Element[]}) => {
    return (
        <div className={s.column} style={{"gap": props.gap}}>
            {props.children}
        </div>
    )
}

export default Column