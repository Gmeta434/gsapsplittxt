"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { SplitText } from "gsap/SplitText";

// register
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(SplitText);

const Page = () => {
    const text = useRef();
    const petuah = useRef();
    useGSAP(() => {
        let name = SplitText.create(text.current, {
            type: "words, chars, lines",
        });
        let words = SplitText.create(petuah.current, {
            type: "words, chars, lines",
        });
        gsap.from(name.words, {
            opacity: 0,
            // rotation: "random(-90, 80)",
            duration: 1,
            ease: "shine.out",
            stagger: 0.15,
        });
        gsap.from(words.words, {
            opacity: 0,
            // rotation: "random(-90, 80)",
            duration: 1,
            ease: "shine.out",
            stagger: 0.15,
        });
    });
    return (
        <div className="bg-[#dddddd] h-screen flex items-center justify-center flex-col gap-1.5 box-sizing">
            <h1
                className="text-4xl font-inter text-[#242323] font-bold text-[60px] uppercase "
                ref={petuah}
            >
                Welcome to the Page
            </h1>
            <p
                className="font-inter text-[#242323] text-[20px] relative"
                ref={text}
            >
                Steve Jobs
            </p>
        </div>
    );
};

export default Page;
