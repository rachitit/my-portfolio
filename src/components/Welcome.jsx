import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHT = {
    subtitle: { min: 100, max: 400, base: 100 },
    title: { min: 400, max: 900, base: 400 },
};

const renderText = (text, className, baseWeight) => {
    return [...text].map((char, i) => (
        <span
            key={i}
            className={className}
            style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
        >
      {char === " " ? "\u00A0" : char}
    </span>
    ));
};

const setupTextHover = (container, type) => {
    if (!container) return;

    const letters = container.querySelectorAll("span");
    const { min, max, base } = FONT_WEIGHT[type];

    gsap.set(letters, {
        fontVariationSettings: `'wght' ${base}`,
    });

    const handleMouseMove = (e) => {
        const bounds = container.getBoundingClientRect();
        const mouseX = e.clientX - bounds.left;

        letters.forEach((letter) => {
            const { left, width } = letter.getBoundingClientRect();
            const letterCenter = left - bounds.left + width / 2;

            const distance = Math.abs(mouseX - letterCenter);
            const intensity = Math.exp(-(distance ** 2) / 1500);

            const weight = min + (max - min) * intensity;

            gsap.to(letter, {
                fontVariationSettings: `'wght' ${weight}`,
                duration: 0.2,
                ease: "power3.out",
            });
        });
    };

    const handleMouseLeave = () => {
        gsap.to(letters, {
            fontVariationSettings: `'wght' ${base}`,
            duration: 0.6,
            ease: "power3.out",
        });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
    };
};

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        const cleanupTitle = setupTextHover(titleRef.current, "title");
        const cleanupSubtitle = setupTextHover(subtitleRef.current, "subtitle");

        return () => {
            cleanupTitle?.();
            cleanupSubtitle?.();
        };
    }, []);

    return (
        <section id="welcome">
            <p ref={subtitleRef}>
                {renderText(
                    "Hey, I'm Rachit  Welcome to my",
                    "text-3xl font-georama",
                    100
                )}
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
