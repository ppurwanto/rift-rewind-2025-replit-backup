import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import poroImage from "@assets/generated_images/Adorable_Poro_character_33d7451a.png";

export default function Poro() {
  const [isJumping, setIsJumping] = useState(false);
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setIsJumping(true);
    setClicks(prev => prev + 1);
    
    setTimeout(() => setIsJumping(false), 600);
  };

  return (
    <div className="fixed bottom-8 left-8 z-50" data-testid="poro-container">
      <motion.div
        className="cursor-pointer relative"
        animate={{
          y: isJumping ? [-20, 0] : 0,
          rotate: isJumping ? [0, -10, 10, -5, 5, 0] : 0,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        data-testid="poro-character"
      >
        <img
          src={poroImage}
          alt="Poro"
          className="w-24 h-24 object-contain drop-shadow-2xl"
        />
        
        {clicks > 0 && clicks % 5 === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 0.5 }}
            animate={{ opacity: [0, 1, 0], y: -40, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
          >
            <Heart className="h-8 w-8 text-red-500" fill="currentColor" />
          </motion.div>
        )}
      </motion.div>
      
      {isJumping && (
        <motion.div
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
        />
      )}
    </div>
  );
}
