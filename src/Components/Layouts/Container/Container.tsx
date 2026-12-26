import { type JSX } from "react"
import s from "./Styles.module.css"

const Container = (props: {children: JSX.Element[] | JSX.Element}) => {
    return (
        <div className={s.container}>
            {props.children}
        </div>
    )
}

export default Container