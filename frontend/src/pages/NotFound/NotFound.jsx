import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./NotFound.css";

function NotFound() {

    const { t } = useTranslation();

    return (

        <div className="not-found">

            <h1>404</h1>

            <h2>
                {t("notFound.title")}
            </h2>

            <p>
                {t("notFound.description")}
            </p>

            <Link to="/" className="home-btn">

                {t("notFound.button")}

            </Link>

        </div>

    );

}

export default NotFound;