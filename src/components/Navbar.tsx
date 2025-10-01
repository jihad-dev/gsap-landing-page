import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { navLinks } from "../../constants/index.js";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useGSAP(() => {
    gsap.to("nav", {
      // backgroundColor: "#00000080", // semi-transparent black
      backgroundColor: "fff", // semi-transparent black
      backdropFilter: "blur(10px)",
      duration: 0.6,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: document.documentElement, // whole page
        start: "top top", // when scrolling starts
        end: "200px top", // after 200px scroll
        scrub: true, // smooth scroll link
      },
    });
  });

  return (
    <nav className="fixed top-0 left-0 w-full px-6 py-4 z-50">
      <div className="flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="logo" className="h-8 w-auto" />
          <p className="text-white font-semibold">Velvet Pour</p>
        </a>

        <ul className="flex gap-6 text-white">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="hover:text-gray-300 transition">
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
export default Navbar;
