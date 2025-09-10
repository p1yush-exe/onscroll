"use client";

import ChatbotMain from "@/components/Chatbot/ChatBoxMain";
import LandingNew from "@/components/LandingNew";
import AboutUsSection from "@/components/About-Us/AboutUs";
import ContactUsSection from "@/components/ContactUs/ContactUs";
import VideoPlayer from "@/components/VideoComponent/VideoComponent";
import FAQSection from "@/components/Faq/faq";
import PageWrapper from "@/components/pagewrapper";

export default function Page() {
	return (
		<PageWrapper>
			<div className=" relative overflow-x-hidden">
				<ChatbotMain />
				<LandingNew />
				<AboutUsSection />
				<VideoPlayer />
				<FAQSection />
				<ContactUsSection />
			</div>
		</PageWrapper>
	);
}