import { useEffect, useState } from "react";
import "./ScrollToTopButton.css";

function ScrollToTopButton() {

    const [show, setShow] = useState(false);

    useEffect(() => {

        const handleScroll = () => {

            if (window.scrollY > 300) {
                setShow(true);
            } else {
                setShow(false);
            }

        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    const scrollTop = () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    };

    return (

        show && (

            <button
                className="scroll-top-btn"
                onClick={scrollTop}
            >
                ↑
            </button>

        )

    );

}

export default ScrollToTopButton;