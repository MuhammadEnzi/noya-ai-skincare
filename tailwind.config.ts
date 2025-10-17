import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark futuristic theme
        background: "#000000",
        "background-secondary": "#0a0a0a",
        "background-tertiary": "#1a1a1a",
        foreground: "#FFFFFF",
        "foreground-secondary": "#E0E0E0",
        muted: "#888888",
        
        // Enhanced Purple Gradient Palette (Eye-catching & Elegant)
        "purple-deep": "#2D1B69",
        "purple-royal": "#4A148C",
        "purple-vibrant": "#7B1FA2",
        "purple-bright": "#9C27B0",
        "purple-electric": "#AB47BC",
        "purple-neon": "#BA68C8",
        "purple-glow": "#CE93D8",
        "purple-light": "#E1BEE7",
        
        // Complementary neon colors
        "neon-pink": "#FF0080",
        "neon-cyan": "#00FFFF",
        "neon-purple": "#B53FFF",
        "neon-violet": "#8B5FFF", 
        "neon-magenta": "#FF3FFF",
        "neon-lavender": "#C67FFF",
        "electric-blue": "#0066FF",
        "hot-magenta": "#FF1493",
        
        // Legacy support
        "purple-primary": "#9C27B0",
        "purple-secondary": "#B53FFF",
        "purple-dark": "#2D1B69",
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Nunito', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // Elegant Purple Gradients (Eye-catching & Professional)
        "gradient-purple": "linear-gradient(135deg, #2D1B69 0%, #9C27B0 50%, #B53FFF 100%)",
        "gradient-purple-soft": "linear-gradient(135deg, #4A148C 0%, #7B1FA2 50%, #AB47BC 100%)",
        "gradient-purple-vibrant": "linear-gradient(135deg, #7B1FA2 0%, #B53FFF 50%, #C67FFF 100%)",
        "gradient-purple-electric": "linear-gradient(135deg, #2D1B69 0%, #B53FFF 50%, #FF3FFF 100%)",
        
        // Sophisticated Multi-color Gradients  
        "gradient-royal": "linear-gradient(135deg, #2D1B69 0%, #4A148C 25%, #7B1FA2 50%, #9C27B0 75%, #B53FFF 100%)",
        "gradient-cosmic": "linear-gradient(135deg, #2D1B69 0%, #7B1FA2 30%, #B53FFF 60%, #C67FFF 100%)",
        "gradient-mystic": "linear-gradient(45deg, #2D1B69, #9C27B0, #B53FFF, #C67FFF, #E1BEE7)",
        
        // Futuristic combinations
        "gradient-cyberpunk": "linear-gradient(135deg, #B53FFF 0%, #00FFFF 50%, #FF0080 100%)",
        "gradient-neon": "linear-gradient(45deg, #B53FFF, #C67FFF, #FF3FFF, #8B5FFF)",
        "gradient-holographic": "linear-gradient(270deg, #2D1B69, #7B1FA2, #B53FFF, #C67FFF, #E1BEE7, #2D1B69)",
        "gradient-electric": "linear-gradient(135deg, #4A148C 0%, #B53FFF 50%, #FF3FFF 100%)",
        
        // POWERFUL Background Effects 💥
        "gradient-explosive": "radial-gradient(circle at 30% 40%, #2D1B69 0%, #7B1FA2 25%, #B53FFF 50%, #C67FFF 75%, #E1BEE7 100%)",
        "gradient-plasma": "conic-gradient(from 180deg at 50% 50%, #2D1B69, #B53FFF, #FF0080, #00FFFF, #B53FFF, #2D1B69)",
        "gradient-energy": "linear-gradient(135deg, #2D1B69 0%, #B53FFF 20%, #FF0080 40%, #00FFFF 60%, #C67FFF 80%, #E1BEE7 100%)",
        "gradient-storm": "radial-gradient(ellipse at top, #2D1B69, transparent), radial-gradient(ellipse at bottom, #B53FFF, transparent)",
        
        // Animated Gradients
        "gradient-wave": "linear-gradient(270deg, #2D1B69 0%, #7B1FA2 25%, #B53FFF 50%, #C67FFF 75%, #E1BEE7 100%)",
        "gradient-aurora": "linear-gradient(45deg, rgba(45,27,105,0.8) 0%, rgba(181,63,255,0.6) 25%, rgba(198,127,255,0.8) 50%, rgba(225,190,231,0.6) 75%, rgba(181,63,255,0.8) 100%)",
        
        // Enhanced Glassmorphism
        "glass-gradient": "linear-gradient(135deg, rgba(156, 39, 176, 0.15) 0%, rgba(181, 63, 255, 0.1) 100%)",
        "glass-dark": "linear-gradient(135deg, rgba(45, 27, 105, 0.8) 0%, rgba(123, 31, 162, 0.4) 100%)",
        "glass-purple": "linear-gradient(135deg, rgba(156, 39, 176, 0.2) 0%, rgba(181, 63, 255, 0.12) 100%)",
        "glass-electric": "linear-gradient(135deg, rgba(181, 63, 255, 0.25) 0%, rgba(198, 127, 255, 0.15) 50%, rgba(225, 190, 231, 0.1) 100%)",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        // Elegant Purple Shadows
        'purple-soft': '0 4px 20px rgba(156, 39, 176, 0.3), 0 0 40px rgba(181, 63, 255, 0.2)',
        'purple-medium': '0 8px 30px rgba(156, 39, 176, 0.4), 0 0 60px rgba(181, 63, 255, 0.3)',
        'purple-intense': '0 12px 40px rgba(156, 39, 176, 0.5), 0 0 80px rgba(181, 63, 255, 0.4)',
        'purple-glow': '0 0 20px #B53FFF, 0 0 40px #B53FFF, 0 0 60px #B53FFF',
        'purple-electric': '0 0 25px #C67FFF, 0 0 50px #B53FFF, 0 0 75px #9C27B0',
        
        // Neon effects
        'neon-pink': '0 0 20px #FF0080, 0 0 40px #FF0080, 0 0 60px #FF0080',
        'neon-cyan': '0 0 20px #00FFFF, 0 0 40px #00FFFF, 0 0 60px #00FFFF',
        'neon-purple': '0 0 20px #B53FFF, 0 0 40px #B53FFF, 0 0 60px #B53FFF',
        
        // Glass effects with purple tint
        'glass': '0 8px 32px 0 rgba(45, 27, 105, 0.3), 0 4px 16px 0 rgba(156, 39, 176, 0.2)',
        'glass-intense': '0 12px 40px 0 rgba(45, 27, 105, 0.4), 0 8px 24px 0 rgba(156, 39, 176, 0.3)',
        'holographic': '0 0 50px rgba(181, 63, 255, 0.6), inset 0 0 50px rgba(156, 39, 176, 0.2)',
        
        // INSANE Shadow Effects 🔥💥
        'shadow-explosive': '0 0 50px #B53FFF, 0 0 100px #C67FFF, 0 0 150px rgba(181, 63, 255, 0.4), inset 0 0 50px rgba(198, 127, 255, 0.2)',
        'shadow-electric': '0 0 30px #B53FFF, 0 0 60px #B53FFF, 0 0 90px #C67FFF, 0 5px 20px rgba(181, 63, 255, 0.6)',
        'shadow-plasma': '0 0 40px #FF0080, 0 0 80px #B53FFF, 0 0 120px #00FFFF, inset 0 0 30px rgba(181, 63, 255, 0.3)',
        'shadow-cosmic': '0 20px 80px rgba(45, 27, 105, 0.6), 0 10px 40px rgba(181, 63, 255, 0.4), 0 0 60px rgba(198, 127, 255, 0.3)',
        'shadow-energy': '0 0 100px rgba(181, 63, 255, 0.8), 0 0 200px rgba(198, 127, 255, 0.4), inset 0 0 100px rgba(225, 190, 231, 0.1)',
        
        // Multi-layered Depth
        'shadow-ultra': '0 25px 100px rgba(45, 27, 105, 0.7), 0 15px 60px rgba(181, 63, 255, 0.5), 0 5px 30px rgba(198, 127, 255, 0.3), inset 0 2px 10px rgba(225, 190, 231, 0.2)',
        'shadow-dimension': '0 30px 120px rgba(45, 27, 105, 0.8), 0 20px 80px rgba(123, 31, 162, 0.6), 0 10px 40px rgba(181, 63, 255, 0.4), 0 0 80px rgba(198, 127, 255, 0.2)',
        
        // Legacy enhanced
        'card-purple': '0 15px 40px rgba(45, 27, 105, 0.4), 0 8px 25px rgba(156, 39, 176, 0.3), inset 0 2px 5px rgba(181, 63, 255, 0.15)',
        'floating': '0 30px 80px rgba(45, 27, 105, 0.5), 0 15px 50px rgba(156, 39, 176, 0.4)',
      },
      animation: {
        // POWERFUL Gradient Animations
        "gradient-x": "gradient-x 15s ease infinite",
        "gradient-xy": "gradient-xy 3s ease infinite",
        "gradient-shift": "gradient-shift 8s ease-in-out infinite",
        "rainbow-flow": "rainbow-flow 6s linear infinite",
        
        // INSANE Text Effects  
        "holographic": "holographic 4s ease-in-out infinite",
        "text-glow": "text-glow 3s ease-in-out infinite",
        "electric-pulse": "electric-pulse 1.5s ease-in-out infinite",
        "neon-flicker": "neon-flicker 2s ease-in-out infinite",
        
        // MIND-BLOWING Hover Effects
        "morph": "morph 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        "zoom-rotate": "zoom-rotate 0.5s ease-out",
        "elastic": "elastic 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "bounce-in": "bounce-in 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        
        // 3D Transform Effects
        "rotate-3d": "rotate-3d 10s linear infinite",
        "flip-3d": "flip-3d 2s ease-in-out infinite",
        "perspective-shift": "perspective-shift 8s ease-in-out infinite",
        
        // Particle & Energy Effects
        "pulse-neon": "pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "energy-wave": "energy-wave 4s ease-in-out infinite",
        "particle-burst": "particle-burst 3s ease-out infinite",
        "lightning": "lightning 0.1s ease-in-out infinite",
        
        // Motion Effects
        "float": "float 6s ease-in-out infinite",
        "drift": "drift 15s ease-in-out infinite",
        "orbit": "orbit 20s linear infinite",
        "spiral": "spiral 12s ease-in-out infinite",
        
        // Entrance Animations
        "fade-in": "fade-in 0.8s ease-out",
        "slide-up": "slide-up 0.8s ease-out", 
        "slide-explosive": "slide-explosive 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "scale-in": "scale-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        
        // Legacy
        "slide-in-left": "slide-in-left 1s ease-out",
        "slide-in-right": "slide-in-right 1s ease-out",
        "bounce-slow": "bounce 3s infinite",
        "spin-slow": "spin 8s linear infinite",
        "typing": "typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        "gradient-xy": {
          "0%, 100%": {
            "background-size": "400% 400%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        "holographic": {
          "0%": { transform: "rotateY(0deg)", filter: "hue-rotate(0deg)" },
          "33%": { filter: "hue-rotate(120deg)" },
          "66%": { filter: "hue-rotate(240deg)" },
          "100%": { transform: "rotateY(360deg)", filter: "hue-rotate(360deg)" },
        },
        "pulse-neon": {
          "0%, 100%": {
            opacity: "1",
            transform: "scale(1)",
          },
          "50%": {
            opacity: "0.8",
            transform: "scale(1.05)",
          },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "glow": {
          "from": {
            "text-shadow": "0 0 20px #ff0080, 0 0 30px #ff0080, 0 0 40px #ff0080",
          },
          "to": {
            "text-shadow": "0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff, 0 0 40px #00ffff",
          },
        },
        "fade-in": {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "slide-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(50px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "slide-in-left": {
          "0%": {
            opacity: "0",
            transform: "translateX(-100px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "slide-in-right": {
          "0%": {
            opacity: "0",
            transform: "translateX(100px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "typing": {
          "from": { width: "0" },
          "to": { width: "100%" },
        },
        "blink-caret": {
          "from, to": { "border-color": "transparent" },
          "50%": { "border-color": "#00ffff" },
        },
        
        // POWERFUL NEW ANIMATIONS 🚀💥
        "gradient-shift": {
          "0%": { 
            "background-position": "0% 50%",
            "background-size": "200% 200%",
            "filter": "hue-rotate(0deg) brightness(1)"
          },
          "25%": { 
            "background-position": "100% 50%",
            "filter": "hue-rotate(90deg) brightness(1.2)"
          },
          "50%": { 
            "background-position": "100% 100%",
            "filter": "hue-rotate(180deg) brightness(1.1)"
          },
          "75%": { 
            "background-position": "0% 100%",
            "filter": "hue-rotate(270deg) brightness(1.3)"
          },
          "100%": { 
            "background-position": "0% 50%",
            "filter": "hue-rotate(360deg) brightness(1)"
          }
        },
        
        "rainbow-flow": {
          "0%": { "filter": "hue-rotate(0deg) saturate(1.5) brightness(1.2)" },
          "25%": { "filter": "hue-rotate(90deg) saturate(1.8) brightness(1.4)" },
          "50%": { "filter": "hue-rotate(180deg) saturate(2) brightness(1.6)" },
          "75%": { "filter": "hue-rotate(270deg) saturate(1.8) brightness(1.4)" },
          "100%": { "filter": "hue-rotate(360deg) saturate(1.5) brightness(1.2)" }
        },
        
        "text-glow": {
          "0%": { 
            "text-shadow": "0 0 10px #B53FFF, 0 0 20px #B53FFF, 0 0 30px #B53FFF",
            "transform": "scale(1)"
          },
          "50%": { 
            "text-shadow": "0 0 20px #C67FFF, 0 0 40px #C67FFF, 0 0 60px #C67FFF, 0 0 80px #E1BEE7",
            "transform": "scale(1.02)"
          },
          "100%": { 
            "text-shadow": "0 0 10px #B53FFF, 0 0 20px #B53FFF, 0 0 30px #B53FFF",
            "transform": "scale(1)"
          }
        },
        
        "electric-pulse": {
          "0%": { 
            "box-shadow": "0 0 20px #B53FFF, inset 0 0 20px rgba(181, 63, 255, 0.1)",
            "transform": "scale(1) rotate(0deg)"
          },
          "25%": { 
            "box-shadow": "0 0 40px #C67FFF, 0 0 60px #B53FFF, inset 0 0 30px rgba(181, 63, 255, 0.3)",
            "transform": "scale(1.02) rotate(1deg)"
          },
          "50%": { 
            "box-shadow": "0 0 60px #E1BEE7, 0 0 80px #C67FFF, 0 0 100px #B53FFF, inset 0 0 40px rgba(181, 63, 255, 0.4)",
            "transform": "scale(1.05) rotate(0deg)"
          },
          "75%": { 
            "box-shadow": "0 0 40px #C67FFF, 0 0 60px #B53FFF, inset 0 0 30px rgba(181, 63, 255, 0.3)",
            "transform": "scale(1.02) rotate(-1deg)"
          },
          "100%": { 
            "box-shadow": "0 0 20px #B53FFF, inset 0 0 20px rgba(181, 63, 255, 0.1)",
            "transform": "scale(1) rotate(0deg)"
          }
        },
        
        "neon-flicker": {
          "0%, 100%": { "opacity": "1", "filter": "brightness(1)" },
          "2%": { "opacity": "0.8", "filter": "brightness(1.2)" },
          "4%": { "opacity": "1", "filter": "brightness(0.9)" },
          "8%": { "opacity": "0.9", "filter": "brightness(1.1)" },
          "10%": { "opacity": "1", "filter": "brightness(1)" },
          "92%": { "opacity": "1", "filter": "brightness(1)" },
          "94%": { "opacity": "0.9", "filter": "brightness(1.1)" },
          "96%": { "opacity": "1", "filter": "brightness(0.95)" },
          "98%": { "opacity": "0.95", "filter": "brightness(1.05)" }
        },
        
        "morph": {
          "0%": { "transform": "scale(1) rotate(0deg)" },
          "50%": { "transform": "scale(1.1) rotate(5deg)" },
          "100%": { "transform": "scale(1.15) rotate(0deg)" }
        },
        
        "zoom-rotate": {
          "0%": { "transform": "scale(1) rotate(0deg)" },
          "50%": { "transform": "scale(1.2) rotate(180deg)" },
          "100%": { "transform": "scale(1.1) rotate(360deg)" }
        },
        
        "rotate-3d": {
          "0%": { "transform": "rotateX(0deg) rotateY(0deg) rotateZ(0deg)" },
          "25%": { "transform": "rotateX(15deg) rotateY(90deg) rotateZ(0deg)" },
          "50%": { "transform": "rotateX(0deg) rotateY(180deg) rotateZ(15deg)" },
          "75%": { "transform": "rotateX(-15deg) rotateY(270deg) rotateZ(0deg)" },
          "100%": { "transform": "rotateX(0deg) rotateY(360deg) rotateZ(0deg)" }
        },
        
        "energy-wave": {
          "0%": { 
            "transform": "scale(1)",
            "opacity": "0.8",
            "filter": "blur(0px)"
          },
          "50%": { 
            "transform": "scale(1.5)",
            "opacity": "0.4",
            "filter": "blur(5px)"
          },
          "100%": { 
            "transform": "scale(2)",
            "opacity": "0",
            "filter": "blur(10px)"
          }
        },
        
        "particle-burst": {
          "0%": { 
            "transform": "scale(0.5) rotate(0deg)",
            "opacity": "0"
          },
          "10%": { 
            "opacity": "1"
          },
          "50%": { 
            "transform": "scale(1.2) rotate(180deg)",
            "opacity": "0.8"
          },
          "100%": { 
            "transform": "scale(2) rotate(360deg)",
            "opacity": "0"
          }
        },
        
        "lightning": {
          "0%, 90%, 100%": { 
            "opacity": "0",
            "transform": "scaleX(0)"
          },
          "5%, 85%": { 
            "opacity": "1",
            "transform": "scaleX(1)"
          }
        },
        
        "drift": {
          "0%": { "transform": "translateX(0px) translateY(0px) rotate(0deg)" },
          "25%": { "transform": "translateX(50px) translateY(-30px) rotate(90deg)" },
          "50%": { "transform": "translateX(0px) translateY(-60px) rotate(180deg)" },
          "75%": { "transform": "translateX(-50px) translateY(-30px) rotate(270deg)" },
          "100%": { "transform": "translateX(0px) translateY(0px) rotate(360deg)" }
        },
        
        "orbit": {
          "0%": { "transform": "rotate(0deg) translateX(100px) rotate(0deg)" },
          "100%": { "transform": "rotate(360deg) translateX(100px) rotate(-360deg)" }
        },
        
        "spiral": {
          "0%": { 
            "transform": "rotate(0deg) scale(1)",
            "opacity": "0.7"
          },
          "50%": { 
            "transform": "rotate(180deg) scale(1.5)",
            "opacity": "1"
          },
          "100%": { 
            "transform": "rotate(360deg) scale(1)",
            "opacity": "0.7"
          }
        },
        
        "slide-explosive": {
          "0%": {
            "opacity": "0",
            "transform": "translateY(100px) scale(0.8)"
          },
          "60%": {
            "opacity": "1",
            "transform": "translateY(-20px) scale(1.1)"
          },
          "100%": {
            "opacity": "1",
            "transform": "translateY(0) scale(1)"
          }
        },
        
        "scale-in": {
          "0%": {
            "opacity": "0",
            "transform": "scale(0.5) rotate(-180deg)"
          },
          "50%": {
            "opacity": "0.8",
            "transform": "scale(1.1) rotate(-90deg)"
          },
          "100%": {
            "opacity": "1",
            "transform": "scale(1) rotate(0deg)"
          }
        },
      },
    },
  },
  plugins: [],
} satisfies Config;