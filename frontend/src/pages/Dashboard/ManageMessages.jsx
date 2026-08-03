import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../../services/api";
import "./ManageMessages.css";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

function ManageMessages() {

    const { t, i18n } = useTranslation();

    const isFR = i18n.language.startsWith("fr");

    const [messages, setMessages] = useState([]);

    useEffect(() => {
        getMessages();
    }, []);

    const getMessages = async () => {

        try {

            const res = await API.get("/contact");

            setMessages(
                Array.isArray(res.data)
                    ? res.data
                    : res.data.messages || []
            );

        } catch (error) {

            console.log(error);

        }

    };

    const markRead = async (id) => {

        try {

            await API.put(`/contact/${id}/read`);

            getMessages();

        } catch (error) {

            console.log(error);

        }

    };

    const deleteMessage = async (id) => {

        const result = await Swal.fire({

            title: t("messages.delete"),

            text: t("messages.confirmDelete"),

            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#d33",

            cancelButtonColor: "#3085d6",

            confirmButtonText: t("common.yes"),

            cancelButtonText: t("common.cancel")

        });

        if (!result.isConfirmed) return;

        try {

            await API.delete(`/contact/${id}`);

            toast.success(t("messages.deleted"));

            getMessages();

        } catch (error) {

            console.log(error);

            toast.error(

                error.response?.data?.message ||

                t("common.error")

            );

        }

    };

    return (

        <div className="manage-messages">

            <h1>
                {t("messages.manage")}
            </h1>

            {

                messages.length === 0 ?

                    (

                        <p className="empty">

                            {t("messages.empty")}

                        </p>

                    )

                    :

                    messages.map((msg) => {

                        const subject = isFR
                            ? msg.subjectFr
                            : msg.subjectEn;

                        const message = isFR
                            ? msg.messageFr
                            : msg.messageEn;

                        return (

                            <div
                                key={msg._id}
                                className={
                                    msg.isRead
                                        ? "message-card read"
                                        : "message-card"
                                }
                            >

                                <div className="message-header">

                                    <h3>{msg.name}</h3>

                                    <span>

                                        {new Date(msg.createdAt).toLocaleDateString(

                                            isFR ? "fr-FR" : "en-US"

                                        )}

                                    </span>

                                </div>

                                <p>📧 {msg.email}</p>

                                <h4>{subject}</h4>

                                <p className="message-text">
                                    {message}
                                </p>

                                <div className="message-actions">

                                    {

                                        !msg.isRead &&

                                        <button
                                            onClick={() => markRead(msg._id)}
                                        >
                                            ✅ {t("messages.markRead")}
                                        </button>

                                    }

                                    <a
                                        href={`mailto:${msg.email}?subject=Re: ${subject}`}
                                    >
                                        📧 {t("messages.reply")}
                                    </a>

                                    <button
                                        className="delete"
                                        onClick={() => deleteMessage(msg._id)}
                                    >
                                        🗑 {t("messages.delete")}
                                    </button>

                                </div>

                            </div>

                        );

                    })

            }

        </div>

    );

}

export default ManageMessages;