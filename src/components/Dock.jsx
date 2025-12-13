import { useEffect, useRef } from "react";
import { dockApps } from "#constants/index.js";

const Dock = () => {
    const dockRef = useRef(null);

    const toggleApp = ({ id, canOpen }) => {
        if (!canOpen) return;
        console.log("Open app:", id);
    };

    useEffect(() => {
        const dock = dockRef.current;
        if (!dock) return;

        const handleMouseMove = (e) => {
            const icons = dock.querySelectorAll(".dock-icon");

            icons.forEach((icon) => {
                if (icon.disabled) return;

                const rect = icon.getBoundingClientRect();
                const center = rect.left + rect.width / 2;
                const distance = Math.abs(e.clientX - center);

                const scale = Math.max(1, 1.6 - distance / 180);
                icon.style.transform = `scale(${scale})`;
            });
        };

        const reset = () => {
            dock.querySelectorAll(".dock-icon").forEach((icon) => {
                icon.style.transform = "scale(1)";
            });
        };

        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", reset);

        return () => {
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", reset);
        };
    }, []);

    return (
        <section id="dock">
            <div ref={dockRef} className="dock-container">
                {dockApps.map(({ id, name, icon, canOpen }) => (
                    <div
                        key={id}
                        className="relative flex justify-center group"
                    >
                        {/* Label (macOS-style) */}
                        <div className="absolute -top-10 opacity-0 scale-95 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
                            <div className="bg-white/90 backdrop-blur-md text-black text-xs font-medium px-3 py-1 rounded-md shadow-lg whitespace-nowrap">
                                {name}
                            </div>
                        </div>

                        {/* Icon */}
                        <button
                            type="button"
                            className="dock-icon transition-transform duration-150"
                            aria-label={name}
                            disabled={!canOpen}
                            onClick={() => toggleApp({ id, canOpen })}
                        >
                            <img
                                src={`/images/${icon}`}
                                alt={name}
                                loading="lazy"
                                className={canOpen ? "" : "opacity-60"}
                            />
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Dock;
