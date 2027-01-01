import Column from "../../Layouts/Column/Column"
import Row from "../../Layouts/Row/Row"
import s from "./Styles.module.css"

const Footer = () => {

    return (
        <footer className={s.footer}>
            <label className={s.block_label}>Навигация</label>
            <Column gap={2} style={s.links}>
                <a href="#">Главная</a>
                <a href="#">Каталог</a>
                <a href="#">Мой профиль</a>
                <a href="#">О нас</a>
                <a href="#">Контакты</a>
            </Column>

            <div className={s.address}>
                <label>Профсоюзная ул., 56, Москваэтаж 2, офис 219</label>
            </div>

            <Row gap={20} style={s.bottom}>
                <a href="#">Политика конфиденциальности</a>
                <label>© 2027 Online-store</label>
            </Row>
        </footer>
    )
}

export default Footer