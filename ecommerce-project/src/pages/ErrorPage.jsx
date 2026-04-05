import { Header } from "../components/Header";
import './ErrorPage.css'

export function ErrorPage({cart}){
    return (
        <>
            <title>404 Page Not Found</title>
            <link rel="icon" type="image/svg+xml" href="images/home-favicon.png" />

            <Header cart={cart} />
            <p className="error">Page Not Found !!</p>
        </>
    );
}