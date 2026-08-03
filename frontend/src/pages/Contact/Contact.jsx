import { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";

import API from "../../services/api";

import "./Contact.css";

function Contact() {

    const { t } = useTranslation();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        subject: "",
        message: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

        const data = {

            name: formData.name,
            email: formData.email,

            subjectFr: formData.subject,
            subjectEn: formData.subject,

            messageFr: formData.message,
            messageEn: formData.message

        };

        await API.post("/contact", data);

        toast.success(t("contact.sent"));

        setFormData({

            name: "",
            email: "",
            subject: "",
            message: ""

        });

    } catch (error) {

        console.log(error);

        toast.error(

            error.response?.data?.message ||

            t("contact.error")

        );

    } finally {

        setLoading(false);

    }

};
    return (

        <section className="contact">

            <div className="contact-container">

                <h1>

                    {t("contact.title")}

                </h1>

                <p className="contact-subtitle">

                    {t("contact.subtitle")}

                </p>

                <form onSubmit={handleSubmit}>

                    <div className="input-box">

                        <input

                            type="text"

                            name="name"

                            placeholder={t("contact.name")}

                            value={formData.name}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="input-box">

                        <input

                            type="email"

                            name="email"

                            placeholder={t("contact.email")}

                            value={formData.email}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="input-box">

                        <input

                            type="text"

                            name="subject"

                            placeholder={t("contact.subject")}

                            value={formData.subject}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="input-box">

                        <textarea

                            name="message"

                            rows="7"

                            placeholder={t("contact.message")}

                            value={formData.message}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <button

                        type="submit"

                        disabled={loading}

                    >

                        {

                            loading

                                ?

                                t("contact.sending")

                                :

                                t("contact.send")

                        }

                    </button>

                </form>

            </div>

        </section>

    );

}

export default Contact;