import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHT = {
    subtitle: { min: 100, max: 400, base: 100 },
    title: { min: 400, max: 900, base: 400 },
};

const renderText = (text, className, baseWeight) =>
    [...text].map((char, i) => (
        <span
            key={i}
            className={`${className} inline-block`}
            style={{
                fontVariationSettings: `'wght' ${baseWeight}`,
                willChange: "transform, font-variation-settings",
            }}
        >
      {char === " " ? "\u00A0" : char}
    </span>
    ));

const setupMagneticText = (container, type) => {
    if (!container) return;

    const letters = container.querySelectorAll("span");
    const { max, base } = FONT_WEIGHT[type];

    const handleMove = (e) => {
        const bounds = container.getBoundingClientRect();
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        letters.forEach((letter) => {
            const rect = letter.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const dx = mouseX - centerX;
            const dy = mouseY - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Magnetic strength
            const maxDistance = 120;
            const strength = Math.max(0, 1 - distance / maxDistance);

            const x = dx * strength * 0.15;
            const y = dy * strength * 0.15;

            const weight = base + (max - base) * strength;

            gsap.to(letter, {
                x,
                y,
                fontVariationSettings: `'wght' ${weight}`,
                duration: 0.25,
                ease: "power3.out",
            });
        });
    };

    const reset = () => {
        letters.forEach((letter) => {
            gsap.to(letter, {
                x: 0,
                y: 0,
                fontVariationSettings: `'wght' ${base}`,
                duration: 0.4,
                ease: "power3.out",
            });
        });
    };

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", reset);

    return () => {
        container.removeEventListener("mousemove", handleMove);
        container.removeEventListener("mouseleave", reset);
    };
};

const Welcome = () => {
    const hoverTextRef = useRef(null);
    const titleRef = useRef(null);

    useGSAP(() => {
        const cleanups = [
            setupMagneticText(hoverTextRef.current, "subtitle"),
            setupMagneticText(titleRef.current, "title"),
        ];

        return () => cleanups.forEach((fn) => fn && fn());
    }, []);

    return (
        <section id="welcome">
            <p className="text-3xl font-georama">
                Hey, I'm Rachit! -&nbsp;
                <span ref={hoverTextRef} className="inline-block">
          {renderText("Welcome to my", "", 100)}
        </span>
            </p>

            <h1 ref={titleRef} className="mt-7">
                {renderText("portfolio", "text-9xl italic font-georama", 400)}
            </h1>

            <div className="small-screen">
                <p>My Portfolio is designed for tablet/desktop screens only.</p>
            </div>
        </section>
    );
};

export default Welcome;
