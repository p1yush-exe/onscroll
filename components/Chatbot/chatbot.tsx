import React, { useState, useRef, useEffect } from "react";
import styles from "./chatbot.module.css";
import bot from "./Assets/bot.png";
import send from "./Assets/send.png";
import cancel from "./Assets/cancel.png";
import Image from "next/image";

interface Message {
	text: string;
	sender: "user" | "bot";
}

const ChatBot: React.FC<any> = ({ propFnc }: { propFnc: () => void }) => {
	const [messages, setMessages] = useState<Message[]>([
		{
			text: "I'm Atlas, here to guide you through Thapar's biggest fest!",
			sender: "bot",
		},
	]);
	const [input, setInput] = useState<string>("");
	const messagesEndRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);

	const handleSendMessage = async () => {
		if (input.trim()) {
			const newUserMessage: Message = { text: input, sender: "user" };
			setMessages([...messages, newUserMessage]);
			setInput("");

			try {
				const response = await fetch("/api/chat", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ message: input }),
				});

				if (!response.ok) {
					throw new Error(`Proxy error: ${response.status}`);
				}

				const data = await response.json();
				if (data.response) {
					const newBotMessage: Message = { text: data.response, sender: "bot" };
					setMessages((msgs) => [...msgs, newBotMessage]);
				} else if (data.error) {
					setMessages((msgs) => [
						...msgs,
						{ text: `Error: ${data.error}`, sender: "bot" },
					]);
				}
			} catch (error) {
				console.error("Error fetching response:", error);
				setMessages((msgs) => [
					...msgs,
					{ text: "Sorry, something went wrong.", sender: "bot" },
				]);
			}
		}
	};

	return (
		<div className={styles.chatbot}>
			<div className={styles.header}>
				<div>
					<img
						src={bot.src}
						alt=""
					/>
					<h4 style={{ color: "black" }}>Atlas</h4>
				</div>
				<img
					onClick={propFnc}
					src={cancel.src}
					alt=""
				/>
			</div>

			<div className={styles.messages}>
				{messages.map((msg, index) => (
					<div
						key={index}
						className={styles[msg.sender]}
						style={{
							maxWidth: "80%",
							wordWrap: "break-word",
							overflowWrap: "break-word",
							whiteSpace: "pre-wrap",
							color: "",
						}}
					>
						{msg.text}
					</div>
				))}
				<div ref={messagesEndRef} />
			</div>

			<div className={styles.inputArea}>
				<div className={styles.input}>
					<input
						type="text"
						style={{ color: "black" }}
						placeholder="Type your Message Here..."
						value={input}
						onChange={(e) => setInput(e.target.value)}
						onKeyDown={(event) =>
							event.key === "Enter" && handleSendMessage()
						}
					/>
					<button onClick={handleSendMessage}>
						<Image
							src={send}
							alt="Send"
							width={24}
							height={24}
						/>
					</button>
				</div>
			</div>
		</div>
	);
};

export default ChatBot;
