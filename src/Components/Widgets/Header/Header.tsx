import Button from "../../UI/Button/Button"
import s from "./Styles.module.css"

const Header = () => {
    
    return (
        <header className={s.header}>
            <div>
                <img src="/src/Assets/Images/logo.png" alt="logo"/>
            </div>

            <div className={s.text_container}>
                <h1>Online-store</h1>
            </div>

            <div className={s.buttons}>
                <Button onClick={() => ""} text="Войти" style={s.button}></Button>
                <Button onClick={() => ""} text="Зарегистрироваться" style={s.button}></Button>
            </div>
        </header>
    )
}

export default Header