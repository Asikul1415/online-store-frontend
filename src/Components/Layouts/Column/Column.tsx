import type { JSX } from "react/jsx-runtime"
import s from "./Styles.module.css"
import classnameUniter from "../../../Utils/ClassnameUniter/ClassnameUniter"

const Column = (props: {gap: number, style?: string, children: JSX.Element | JSX.Element[]}) => {
    return (
        <div 
            className={props.style ? classnameUniter(s.column, props.style) : s.column} 
            style={{"gap": props.gap}}>
                
            {props.children}
        </div>
    )
}

export default Column