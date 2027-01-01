import type { JSX } from "react/jsx-runtime"
import s from "./Styles.module.css"
import classnameUniter from "../../../Utils/ClassnameUniter/ClassnameUniter"

const Row = (props: {gap: number, style?: string, children: JSX.Element | JSX.Element[]}) => {
    return (
        <div 
            className={props.style ? classnameUniter(s.row, props.style) : s.row} 
            style={{"gap": props.gap}}>
                
            {props.children}
        </div>
    )
}

export default Row