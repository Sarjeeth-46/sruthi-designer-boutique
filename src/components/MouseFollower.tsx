import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const MouseFollower = () => {
    const [isHovering, setIsHovering] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth trail effect
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Check if hovering over interactive elements
            const target = e.target as HTMLElement;
            const isInteractive =
                target.closest('button') ||
                target.closest('a') ||
                target.closest('.cursor-pointer') ||
                window.getComputedStyle(target).cursor === 'pointer';

            setIsHovering(!!isInteractive);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Hide on mobile/touch devices
    if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

    return (
        <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9999]"
            style={{
                x: springX,
                y: springY,
                translateX: '-2px',
                translateY: '-2px',
            }}
        >
            <motion.div
                animate={{
                    scale: isHovering ? 1.2 : 1,
                    rotate: isHovering ? -15 : 0,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="relative filter drop-shadow-sm"
            >
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ overflow: 'visible' }}
                >
                    <defs>
                        <linearGradient id="needleMetal" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#E5E7EB" />
                            <stop offset="50%" stopColor="#9CA3AF" />
                            <stop offset="100%" stopColor="#4B5563" />
                        </linearGradient>
                    </defs>

                    {/* Minimal Thread Trail */}
                    <motion.path
                        d="M22 6 C 26 2, 30 8, 25 12"
                        stroke="#BE123C"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        fill="none"
                        initial={{ pathLength: 0.5, opacity: 0.6 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                    />

                    {/* Minimal Needle Body (Tip near 0,0) */}
                    <path
                        d="M24 4 L 26 6 L 4 28 L 2 26 Z"
                        fill="url(#needleMetal)"
                        stroke="#374151"
                        strokeWidth="0.5"
                    />

                    {/* Minimal Eye */}
                    <ellipse cx="24" cy="6" rx="0.8" ry="1.5" transform="rotate(-45 24 6)" fill="#1F2937" />

                    {/* Thread through Eye */}
                    <path
                        d="M21 9 Q 24 6 27 3"
                        stroke="#BE123C"
                        strokeWidth="1"
                        strokeLinecap="round"
                        fill="none"
                    />
                </svg>
            </motion.div>
        </motion.div>
    );
};

export default MouseFollower;
