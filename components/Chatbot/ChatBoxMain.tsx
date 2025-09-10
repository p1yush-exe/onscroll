import ChatBot from "./chatbot";
import { useState, useEffect } from "react";
//import animation from "../../assets/Animation-test.gif";
import gsap from "gsap";
import styles from "./chatbot.module.css";
import bot from "./Assets/bot.png";

const ChatbotMain = () => {
  const [OpenChat, setOpenChat] = useState(false);
  const propFnc = () => {
    setOpenChat(false);
  };
  useEffect(() => {
    gsap.to(".botIcon", {
      y: "+=5",
      yoyo: true,
      repeat: -1,
      duration: 0.5,
      ease: "power1.inOut",
      delay: 0.5,
    });
  }, []);
  return (
    <div
      style={{
        zIndex: 100,
      }}
    >
      {OpenChat && (
        <div className={styles.chatBotmain}>
          <ChatBot propFnc={propFnc} />
        </div>
      )}
      {!OpenChat && (
        <img
          src={bot.src}
          onClick={() => setOpenChat(true)}
          alt="Chatbot Icon"
          className={styles.botIcon}
        />
      )}
    </div>
  );
};

export default ChatbotMain;
