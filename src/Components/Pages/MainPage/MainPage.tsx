import Container from "../../Layouts/Container/Container"
import Footer from "../../Widgets/Footer/Footer"
import Header from "../../Widgets/Header/Header"
import Main from "../../Widgets/Main/Main"
// import s from "./Styles.module.css"

const MainPage = () => {

    return (
        <Container>
            <Header/>
            <Main>
                <h1>Hello world!</h1>
            </Main>
            <Footer/>
        </Container>
    )
}

export default MainPage