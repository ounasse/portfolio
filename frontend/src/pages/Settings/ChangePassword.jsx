import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import "./ChangePassword.css";

function ChangePassword() {

    const navigate = useNavigate();

    const { t } = useTranslation();

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (newPassword !== confirmPassword) {

            setError(t("changePassword.confirmError"));

            return;

        }

        try {

            const res = await API.put(
                "/auth/change-password",
                {
                    oldPassword,
                    newPassword
                }
            );

            setSuccess(
                res.data.message ||
                t("changePassword.success")
            );

            setOldPassword("");
            setNewPassword("");
            setConfirmPassword("");

            setTimeout(() => {

                localStorage.removeItem("token");
                localStorage.removeItem("role");

                navigate("/login");

            }, 2000);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                t("common.error")
            );

        }

    };

    return (

        <div className="change-password">

            <div className="change-password-card">

                <h1>
                    {t("changePassword.title")}
                </h1>

                <form onSubmit={handleSubmit}>

                    <input
                        type="password"
                        placeholder={t("changePassword.old")}
                        value={oldPassword}
                        onChange={(e) => {
                            setOldPassword(e.target.value);
                            setError("");
                        }}
                        required
                    />

                    <input
                        type="password"
                        placeholder={t("changePassword.new")}
                        value={newPassword}
                        onChange={(e) => {
                            setNewPassword(e.target.value);
                            setError("");
                        }}
                        required
                    />

                    <input
                        type="password"
                        placeholder={t("changePassword.confirm")}
                        value={confirmPassword}
                        onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            setError("");
                        }}
                        required
                    />

                    <button type="submit">
                        {t("changePassword.submit")}
                    </button>

                </form>

                {success && (
                    <p className="success">
                        {success}
                    </p>
                )}

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

            </div>

        </div>

    );

}

export default ChangePassword;