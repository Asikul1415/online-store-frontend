import type { JSX } from "react/jsx-runtime"
import s from "./Styles.module.css"

const Main = (props: {children: JSX.Element[] | JSX.Element}) => {

    return (
        <main className={s.main}>
            {props.children}
        </main>
    )
}

export default Main