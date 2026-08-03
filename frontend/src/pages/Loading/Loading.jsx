import { useLoading } from "../../context/LoadingContext";
import { useTranslation } from "react-i18next";
import "./Loading.css";

function Loading() {

    const { loading } = useLoading();
    const { t } = useTranslation();

    if (!loading) return null;

    return (
        <div className="loading-overlay">

            <div className="loader">

                <div className="orbit"></div>

                <div className="center-circle">
                    <span>M.O</span>
                </div>

            </div>

            <p className="loading-text">
                {t("loading.text")}
                <span className="dots">
                    <span>.</span>
                    <span>.</span>
                    <span>.</span>
                </span>
            </p>

        </div>
    );
}

export default Loading;