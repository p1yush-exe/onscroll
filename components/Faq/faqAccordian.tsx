import { useState } from "react";
import styles from "./FAQs.module.css"; // Importing CSS module

interface metadata {
    title: string;
    content: string;
}

const Accordion = ({ title, content }: metadata) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={styles.accordion}>
            <div className={styles.header} onClick={toggleAccordion}>
                <h2>{title}</h2>
                <button
                    className={styles.toggleButton}
                >
                    {isOpen ? "-" : "+"}
                </button>
            </div>
            <div className={`${styles.content} ${isOpen ? styles.open : ""}`}>
                <p>{content}</p>
            </div>
        </div>
    );
};

export default Accordion;
