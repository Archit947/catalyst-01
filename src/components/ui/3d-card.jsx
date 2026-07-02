import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/**
 * A responsive travel card with a 3D tilt effect on hover.
 * Uses inline styles for compatibility with this project's CSS setup.
 */
export const InteractiveTravelCard = React.forwardRef(
  ({ title, subtitle, imageUrl, actionText, href, onActionClick, style }, ref) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], ["10.5deg", "-10.5deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-10.5deg", "10.5deg"]);

    const handleMouseMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const { width, height, left, top } = rect;
      const xPct = (e.clientX - left) / width - 0.5;
      const yPct = (e.clientY - top) / height - 0.5;
      mouseX.set(xPct);
      mouseY.set(yPct);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          position: "relative",
          height: "26rem",
          width: "20rem",
          borderRadius: "1rem",
          background: "transparent",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.35)",
          border: "1px solid rgba(255,255,255,0.2)",
          flexShrink: 0,
          ...style,
        }}
      >
        {/* Inner layer — lifted via translateZ for depth */}
        <div
          style={{
            transform: "translateZ(50px)",
            transformStyle: "preserve-3d",
            position: "absolute",
            inset: "1rem",
            borderRadius: "0.75rem",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Background Image */}
          <img
            src={imageUrl}
            alt={`${title}, ${subtitle}`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "0.75rem",
            }}
          />

          {/* Dark gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "0.75rem",
              background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 40%, rgba(0,0,0,0.65) 100%)",
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
              padding: "1.25rem",
              color: "white",
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <motion.h2
                  style={{
                    transform: "translateZ(50px)",
                    margin: 0,
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: "white",
                  }}
                >
                  {title}
                </motion.h2>
                <motion.p
                  style={{
                    transform: "translateZ(40px)",
                    margin: "4px 0 0",
                    fontSize: "0.8rem",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.8)",
                    lineHeight: 1.4,
                  }}
                >
                  {subtitle}
                </motion.p>
              </div>

              <motion.a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: "2.5deg" }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Learn more about ${title}`}
                style={{
                  transform: "translateZ(60px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "2.25rem",
                  height: "2.25rem",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  flexShrink: 0,
                  textDecoration: "none",
                }}
              >
                <ArrowUpRight size={16} color="white" />
              </motion.a>
            </div>

            {/* Footer button */}
            <motion.button
              onClick={onActionClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                transform: "translateZ(40px)",
                width: "100%",
                padding: "0.65rem",
                borderRadius: "0.5rem",
                textAlign: "center",
                fontWeight: 600,
                fontSize: "0.875rem",
                color: "white",
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.22)",
                cursor: "pointer",
              }}
            >
              {actionText}
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }
);

InteractiveTravelCard.displayName = "InteractiveTravelCard";
