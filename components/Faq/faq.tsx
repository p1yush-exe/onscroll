import Accordion from "./faqAccordian";
import styles from "./FAQs.module.css";
import faqData from "./faqData";
import { Key } from "react";

function Faqs() {
    return (
        <div className={styles.main} id="faq">
            <div className={styles.center}>
                <div style={{display: "flex", alignItems: "center"}}>
                    <h2 className={styles.heading}>FAQ</h2>
                </div>
                <div className={styles.accdiv}>
                    <div className={styles.half}>
                        {faqData
                            .slice(0, Math.ceil(faqData.length / 2))
                            .map((item: { question: string; answer: string; }, index: Key | null | undefined) => (
                                <Accordion
                                    key={index} // Adding a unique key
                                    title={item.question}
                                    content={item.answer}
                                />
                            ))}
                    </div>

                    {/* Second Half */}
                    <div className={styles.half}>
                        {faqData
                            .slice(Math.ceil(faqData.length / 2))
                            .map((item: { question: string; answer: string; }, index: number) => (
                                <Accordion
                                    key={index + faqData.length / 2} // Ensure keys are unique across both halves
                                    title={item.question}
                                    content={item.answer}
                                />
                            ))}
                    </div>
                </div>
            </div>
                    <div className={styles.faqGradientBridge} ></div>

        </div>
    );
}

export default Faqs;
