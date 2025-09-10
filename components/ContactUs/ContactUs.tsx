// import React from "react";
// import Image from "next/image";

//   const teamMembers = [
//     { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "SsinghZ7_be22@thapar.edu", phone: "91+9899984692" },
//     { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "SsinghZ7_be22@thapar.edu", phone: "91+9899984692" },
//     { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "SsinghZ7_be22@thapar.edu", phone: "91+9899984692" },
//     { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "SsinghZ7_be22@thapar.edu", phone: "91+9899984692" },
//     { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "SsinghZ7_be22@thapar.edu", phone: "91+9899984692" },
//     { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "SsinghZ7_be22@thapar.edu", phone: "91+9899984692" },
//   ];

// export default function ContactPage() {
//   return (
//     <div className="relative w-full h-100 flex flex-col items-center justify-between">
//       {/* Background */}
//       <Image
//         src="/images/ContactUs/bg.png"
//         alt="Background"
//         layout="fill"
//         objectFit="cover"
//         className="-z-10"
//       />

//       {/* Yellow Box with Names */}
//       <div className="relative mt-8">
// 		<div className="w-screen bg-[#CB850D] h-24 flex items-center justify-center text-black rounded-4xl shadow-[2px_4px_10px_rgba(0,0,0,1)] ">
//           {teamMembers.map((member, index) => (
//             <div
//               key={index}
//               className="m-2 text-center px-8"
//             >
//               <h3 className="font-bold text-md">{member.name}</h3>
//               <p className="text-sm">{member.title}</p>
//               <a
//                 href={`mailto:${member.email}`}
//                 className="text-sm no-underline block"
//               >
//                 {member.email}
//               </a>
//               <a
//                 href={`tel:${member.phone}`}
//                 className="text-sm no-underline  block"
//               >
//                 {member.phone}
//               </a>
//             </div>
//           ))}
// 		</div>
//       </div>

//       {/* Bottom Shape with Logo */}
// <div className="relative w-full flex justify-center items-end">
//   {/* Background shape */}
//   <Image
//     src="/images/ContactUs/semi_circle.png"
//     alt="Bottom Shape"
//     width={1000}
//     height={300}
//     className="absolute bottom-0"
//   />

//   {/* Logo */}
//   <Image
//     src="/images/ContactUs/sat.png"
//     alt="Logo"
//     width={1200}
//     height={500}
//     className="absolute bottom-4"
//   />

//   <div className="absolute bottom-8 right-65">
//     <div className="w-40 bg-blue-950 h-12 flex items-center justify-center text-[#CB850D] text-xl rounded-2xl shadow-[2px_4px_10px_rgba(0,0,0,1)]">
//       Contact Us
//     </div>
//   </div>
//   <div className="absolute bottom-8 left-15 flex flex-row gap-8">
// 	<Image 
// 	src="/images/ContactUs/Facebook.png"
// 	alt=""
// 	width="48"
// 	height="100" />
// 	<Image 
// 	src="/images/ContactUs/Instagram.png"
// 	alt="hyperlink"
// 	width="48"
// 	height="100"
// 	/>
// 	<Image 
// 	src="/images/ContactUs/Linkedin.png"
// 	alt="hyperlink"
// 	width="48"
// 	height="100"
// 	/>
// 	<Image 
// 	src="/images/ContactUs/Youtube.png"
// 	alt="hyperlink"
// 	width="48"
// 	height="100"
// 	/>	

//   </div>
//   <div className="absolute bottom-8 right-35 ">
// 	<Image 
// 	src="/images/ContactUs/TI.png"
// 	alt="hyperlink"
// 	width="48"
// 	height="100"
// 	/>
//   </div>
// </div>


//     </div>
//   );
// }

import Image from "next/image";

const teamMembers = [
  { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "91+9899984692" },
  { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "91+9899984692" },
  { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "91+9899984692" },
  { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "91+9899984692" },
  { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "91+9899984692" },
  { name: "Siddhant Singh", title: "Overall Student Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "91+9899984692" }
  // { name: "Pancham Agarwal", title: "Technical Events", email: "pagarwal_be22@thapar.edu", phone: "+91-8920455673" },
  // { name: "Gurman Kaur", title: "Deputy Overall Student Coordinator", email: "gkaur5_be22@thapar.edu", phone: "+91-7817842904" },
  // { name: "Jeevanshu Agarwal", title: "DOSC ", email: "jagarwal_be22@thapar.edu", phone: "+91-9352296275" },
  // { name: "Harsh Malhotra", title: "Outreach Coordinator", email: "ssinghZ7_be22@thapar.edu", phone: "+91-9650058469" },
  // { name: "Divyaman Singh", title: "Cultural Events Coordinattor", email: "dsingh12_be22@thapar.edu", phone: "+91-9882779137" },
];

const socialLinks = [
          {
          image: "Facebook",
          url: "https://www.facebook.com/saturnalia.thapar/" 
          },
          {
          image: "Instagram",
          url: "https://www.instagram.com/saturnalia.thapar/?hl=en" 
          },
          {
          image: "Linkedin",
          url: "https://www.linkedin.com/company/saturnalia-annual-techno-cultural-festival/posts/?feedView=all" 
          },
          {
          image: "Youtube",
          url: "https://www.youtube.com/channel/UCZv84Q5t_ESkpSnNlt5H0lg/featured" 
          },
          ];

export default function ContactFooter() {
  return (
    <footer className="relative w-full ">
		<div className="relative w-full h-screen sm:h-100 md:h-100 lg:h-100 flex flex-col items-center justify-between ">
     {/* Background */}
     <Image
       src="/images/ContactUs/bg.png"
       alt="Background"
       layout="fill"
       objectFit="cover"
       className="-z-10"
    />
      {/* Yellow Box with Names */}
      <div className="bg-[#CB850D] py-6 px-2 md:px-8 min-w-screen flex flex-wrap justify-center gap-6 rounded-5xl shadow-[2px_4px_10px_rgba(0,0,0,1)] mt-8 font-semibold text-gray-900 ">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="text-center min-w-[180px] max-w-[220px]"
          >
            <h3 className="font-bold text-md">{member.name}</h3>
            <p className="text-sm ">({member.title})</p>
            <a
              href={`mailto:${member.email}`}
              className="text-xs no-underline block break-words"
            >
              {member.email}
            </a>
            <a
              href={`tel:${member.phone}`}
              className="text-xs no-underline block"
            >
              {member.phone}
            </a>
          </div>
        ))}
      </div>

      {/* Bottom Shape with Logo */}
      <div className="relative w-full flex justify-center items-end mt-8">
        {/* Background shape */}
        <Image
          src="/images/ContactUs/semi_circle.png"
          alt="Bottom Shape"
          width={1500}
          height={500}
          className="absolute  bottom-0"
        />

        {/* Logo */}
        <Image
          src="/images/ContactUs/sat.png"
          alt="Logo"
          width={1800}
          height={600}
          className="absolute bottom-6 max-w-[90%] h-auto"
        />

        {/* Contact Us Button */}
        <div className="absolute bottom-8 right-14 md:right-35">
          <div className="w-24 md:w-40 bg-blue-950 h-8 md:h-12 flex items-center justify-center text-[#CB850D] text-md md:text-xl rounded-2xl shadow-lg">
            Contact Us
          </div>
        </div>

        {/* Social Icons */}
        <div className="absolute bottom-8 left-4 md:left-12 flex flex-row gap-4 md:gap-8">
          {socialLinks.map((social, i) => (
            <a
            key={social.image} 
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            >
              <div key={i} className="icon-wrapper w-26 h-26 md:w-15 md:h-15">
                  <Image
                    src={`/images/ContactUs/${social.image}.png`}
                    alt={social.image}
                    width={24} 
                    height={24}
                    className="md:w-12 md:h-12" 
                  />
              </div>
            </a>
          ))}
        </div>

        {/* TI Logo */}
        <div className="absolute bottom-8 right-4 md:right-4">
          <Image
            src="/images/ContactUs/TI.png"
            alt="TI Logo"
            width={24}
            height={24}
            className="md:w-12 md:h-12"
          />
        </div>
      </div>
	  </div>
    </footer>
  );
}



