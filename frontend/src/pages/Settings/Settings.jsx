import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "./Settings.css";

function Settings() {

    const { t } = useTranslation();

    return (

        <div className="settings-page">

            <h1>
                {t("settings.title")}
            </h1>

            <div className="settings-card">

                <Link
                    to="/dashboard/settings/change-password"
                    className="settings-link"
                >
                    🔑 {t("settings.changePassword")}
                </Link>

            </div>

        </div>

    );

}

export default Settings;