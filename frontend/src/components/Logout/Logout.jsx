import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";

function Logout() {

    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleLogout = async () => {

        const result = await Swal.fire({

            title: t("navbar.logout"),

            text: t("logout.confirm"),

            icon: "question",

            showCancelButton: true,

            confirmButtonColor: "#d33",

            cancelButtonColor: "#3085d6",

            confirmButtonText: t("common.yes"),

            cancelButtonText: t("common.cancel")

        });

        if (!result.isConfirmed) return;

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/login");

    };

    return (

        <button
            className="logout-btn"
            onClick={handleLogout}
        >

            🚪 {t("navbar.logout")}

        </button>

    );

}

export default Logout;