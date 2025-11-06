import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import hextechCrystal from "@assets/generated_images/Hextech_crystal_flower_logo_5cf54e84.png";

export default function Entry() {
  const [, setLocation] = useLocation();
  const [tagline, setTagline] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tagline.trim()) {
      sessionStorage.setItem("userTagline", tagline);
      setLocation("/home");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagline.trim()) {
      handleSubmit(e as any);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1128] via-[#0d1741] to-[#0a1128] flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(13,23,65,0.8),rgba(10,17,40,1))]" />
      
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-12 relative"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 rounded-full blur-3xl"
          />
          <img
            src={hextechCrystal}
            alt="Hextech Crystal"
            className="w-64 h-64 object-contain drop-shadow-[0_0_50px_rgba(0,212,255,0.6)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-full max-w-md"
        >
          <Input
            type="text"
            placeholder="ENTER YOUR TAGLINE..."
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            onKeyPress={handleKeyPress}
            className="h-14 text-center text-sm tracking-widest uppercase bg-transparent border-2 border-accent/50 focus:border-accent text-foreground placeholder:text-muted-foreground/50 rounded-full"
            data-testid="input-tagline"
          />
        </motion.div>
      </div>
    </div>
  );
}
