import React from "react";
import { motion } from "framer-motion";

const WhatsAppButton = () => {
  const phoneNumber = "918848458223"; // Replace with your number
  const message = encodeURIComponent(
    "Hi, I would like your assistance and want to know more about your services."
  );
  const link = `https://wa.me/${phoneNumber}?text=${message}`;

  const handleClick = () => {
    window.open(link, "_blank");
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.2, rotate: 10 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 10,
      }}
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "#25D366",
        border: "none",
        padding: "14px",
        borderRadius: "50%",
        cursor: "pointer",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        zIndex: 50,
      }}
    >
      <motion.img
        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
        alt="WhatsApp"
        style={{ width: "28px", height: "28px" }}
        animate={{ rotate: [0, 10, -10, 0] }} // Subtle wiggle animation
        transition={{
          repeat: Infinity,
          repeatDelay: 4, // Wiggle every 4 seconds
          duration: 0.6,
        }}
      />
    </motion.button>
  );
};

export default WhatsAppButton;
