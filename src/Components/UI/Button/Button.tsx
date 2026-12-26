import classnameUniter from "../../../Utils/ClassnameUniter/ClassnameUniter"
import s from "./Style.module.css"

interface IButtonProps {
    onClick: (e: Event) => void,
    text: string,
    style?: string,
    disabled?: false,
}

const Button = (props: IButtonProps) => {

    return (
        <button
            onClick={(e: any) => props.onClick(e)}
            className={props.style ? classnameUniter(s.button, props.style) : s.button}
            disabled={props.disabled}>

            {props.text}
        </button>
    )
}

export default Button