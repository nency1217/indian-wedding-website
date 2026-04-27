import { motion } from 'motion/react';

interface WatercolorFloralProps {
  position?: 'top' | 'bottom';
  className?: string;
}

export function WatercolorFloral({ position = 'top', className = '' }: WatercolorFloralProps) {
  return (
    <div className={`absolute ${position === 'top' ? 'top-0' : 'bottom-0'} left-0 right-0 pointer-events-none z-10 ${className}`}>
      <svg
        viewBox="0 0 1440 380"
        className={`w-full h-auto ${position === 'bottom' ? 'rotate-180' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          {/* Gradient for wisteria flowers */}
          <linearGradient id="wisteria1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="wisteria2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e9d5ff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#d8b4fe" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="wisteria3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ddd6fe" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="leaf1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#86efac" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="leaf2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="leaf3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="gold1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.5" />
          </linearGradient>
          <filter id="watercolor" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
          </filter>
          <filter id="softBlur">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>

        {/* ===== LEFT SIDE CLUSTER ===== */}
        <g filter="url(#watercolor)">
          {/* Left branch */}
          <motion.path
            d="M0,0 Q60,40 80,120 Q90,160 70,200"
            stroke="#6b7280" strokeWidth="2.5" fill="none" strokeOpacity="0.3"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M40,0 Q100,60 130,150 Q140,190 120,240"
            stroke="#6b7280" strokeWidth="2" fill="none" strokeOpacity="0.25"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.1 }}
          />

          {/* Left leaves */}
          <motion.ellipse cx="30" cy="30" rx="28" ry="14" fill="url(#leaf1)" transform="rotate(-30 30 30)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }} />
          <motion.ellipse cx="70" cy="15" rx="32" ry="13" fill="url(#leaf2)" transform="rotate(-55 70 15)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }} />
          <motion.ellipse cx="15" cy="70" rx="24" ry="11" fill="url(#leaf3)" transform="rotate(-20 15 70)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }} />
          <motion.ellipse cx="100" cy="40" rx="26" ry="12" fill="url(#leaf1)" transform="rotate(-45 100 40)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }} />
          <motion.ellipse cx="55" cy="90" rx="22" ry="10" fill="url(#leaf2)" transform="rotate(-15 55 90)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }} />

          {/* Left wisteria flower clusters - cascading down */}
          {/* Cluster 1 */}
          <motion.circle cx="50" cy="100" r="8" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }} />
          <motion.circle cx="55" cy="120" r="7" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="48" cy="138" r="6" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="53" cy="155" r="5.5" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="50" cy="170" r="5" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />
          <motion.circle cx="52" cy="183" r="4" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />
          <motion.circle cx="49" cy="195" r="3.5" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }} />

          {/* Cluster 2 */}
          <motion.circle cx="95" cy="80" r="9" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }} />
          <motion.circle cx="90" cy="100" r="8" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }} />
          <motion.circle cx="97" cy="118" r="7" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="92" cy="135" r="6" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="95" cy="150" r="5" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="93" cy="162" r="4" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />

          {/* Cluster 3 - leftmost */}
          <motion.circle cx="15" cy="90" r="7" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="18" cy="108" r="6" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="14" cy="123" r="5" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="17" cy="136" r="4" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />

          {/* Gold accent dots - left */}
          <motion.circle cx="35" cy="60" r="3" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0.4, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }} />
          <motion.circle cx="80" cy="50" r="2.5" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.6, 0.3, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} />
          <motion.circle cx="110" cy="70" r="2" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0.35, 0.7] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }} />
        </g>

        {/* ===== LEFT-CENTER CLUSTER ===== */}
        <g filter="url(#watercolor)">
          <motion.path
            d="M200,0 Q240,50 260,130 Q270,180 250,240"
            stroke="#6b7280" strokeWidth="2" fill="none" strokeOpacity="0.2"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.3 }}
          />
          <motion.ellipse cx="220" cy="20" rx="30" ry="13" fill="url(#leaf1)" transform="rotate(-40 220 20)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }} />
          <motion.ellipse cx="250" cy="35" rx="26" ry="12" fill="url(#leaf3)" transform="rotate(-60 250 35)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }} />
          <motion.ellipse cx="195" cy="55" rx="22" ry="10" fill="url(#leaf2)" transform="rotate(-25 195 55)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }} />

          {/* Flowers */}
          <motion.circle cx="230" cy="80" r="8" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="225" cy="100" r="7" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="233" cy="118" r="6" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="228" cy="133" r="5" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />
          <motion.circle cx="231" cy="146" r="4" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />

          <motion.circle cx="265" cy="90" r="7" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="260" cy="108" r="6" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="268" cy="124" r="5" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />

          <motion.circle cx="205" cy="75" r="2.5" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0.35, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.3 }} />
        </g>

        {/* ===== CENTER-LEFT SPARSE ===== */}
        <g filter="url(#watercolor)">
          <motion.ellipse cx="380" cy="12" rx="24" ry="11" fill="url(#leaf2)" transform="rotate(-50 380 12)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }} />
          <motion.ellipse cx="420" cy="25" rx="20" ry="9" fill="url(#leaf1)" transform="rotate(-35 420 25)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }} />

          <motion.circle cx="400" cy="55" r="6" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="395" cy="70" r="5" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />
          <motion.circle cx="398" cy="83" r="4" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />

          <motion.circle cx="370" cy="35" r="2" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.6, 0.3, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.8 }} />
        </g>

        {/* ===== RIGHT SIDE CLUSTER (mirrored) ===== */}
        <g filter="url(#watercolor)">
          {/* Right branches */}
          <motion.path
            d="M1440,0 Q1380,40 1360,120 Q1350,160 1370,200"
            stroke="#6b7280" strokeWidth="2.5" fill="none" strokeOpacity="0.3"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M1400,0 Q1340,60 1310,150 Q1300,190 1320,240"
            stroke="#6b7280" strokeWidth="2" fill="none" strokeOpacity="0.25"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.1 }}
          />

          {/* Right leaves */}
          <motion.ellipse cx="1410" cy="30" rx="28" ry="14" fill="url(#leaf1)" transform="rotate(30 1410 30)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }} />
          <motion.ellipse cx="1370" cy="15" rx="32" ry="13" fill="url(#leaf2)" transform="rotate(55 1370 15)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }} />
          <motion.ellipse cx="1425" cy="70" rx="24" ry="11" fill="url(#leaf3)" transform="rotate(20 1425 70)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }} />
          <motion.ellipse cx="1340" cy="40" rx="26" ry="12" fill="url(#leaf1)" transform="rotate(45 1340 40)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }} />
          <motion.ellipse cx="1385" cy="90" rx="22" ry="10" fill="url(#leaf2)" transform="rotate(15 1385 90)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }} />

          {/* Right wisteria clusters */}
          <motion.circle cx="1390" cy="100" r="8" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }} />
          <motion.circle cx="1385" cy="120" r="7" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="1392" cy="138" r="6" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="1387" cy="155" r="5.5" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="1390" cy="170" r="5" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />
          <motion.circle cx="1388" cy="183" r="4" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />
          <motion.circle cx="1391" cy="195" r="3.5" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }} />

          {/* Cluster 2 right */}
          <motion.circle cx="1345" cy="80" r="9" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }} />
          <motion.circle cx="1350" cy="100" r="8" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }} />
          <motion.circle cx="1343" cy="118" r="7" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="1348" cy="135" r="6" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="1345" cy="150" r="5" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="1347" cy="162" r="4" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />

          {/* Cluster 3 - rightmost */}
          <motion.circle cx="1425" cy="90" r="7" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="1422" cy="108" r="6" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="1426" cy="123" r="5" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="1423" cy="136" r="4" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />

          {/* Gold accent dots - right */}
          <motion.circle cx="1405" cy="60" r="3" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.8, 0.4, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }} />
          <motion.circle cx="1360" cy="50" r="2.5" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.6, 0.3, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} />
          <motion.circle cx="1330" cy="70" r="2" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0.35, 0.7] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }} />
        </g>

        {/* ===== RIGHT-CENTER CLUSTER ===== */}
        <g filter="url(#watercolor)">
          <motion.path
            d="M1240,0 Q1200,50 1180,130 Q1170,180 1190,240"
            stroke="#6b7280" strokeWidth="2" fill="none" strokeOpacity="0.2"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.3 }}
          />
          <motion.ellipse cx="1220" cy="20" rx="30" ry="13" fill="url(#leaf1)" transform="rotate(40 1220 20)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }} />
          <motion.ellipse cx="1190" cy="35" rx="26" ry="12" fill="url(#leaf3)" transform="rotate(60 1190 35)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }} />
          <motion.ellipse cx="1245" cy="55" rx="22" ry="10" fill="url(#leaf2)" transform="rotate(25 1245 55)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }} />

          <motion.circle cx="1210" cy="80" r="8" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }} />
          <motion.circle cx="1215" cy="100" r="7" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="1207" cy="118" r="6" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="1212" cy="133" r="5" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />
          <motion.circle cx="1209" cy="146" r="4" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />

          <motion.circle cx="1175" cy="90" r="7" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }} />
          <motion.circle cx="1180" cy="108" r="6" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="1172" cy="124" r="5" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />

          <motion.circle cx="1235" cy="75" r="2.5" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.7, 0.35, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.3 }} />
        </g>

        {/* ===== CENTER-RIGHT SPARSE ===== */}
        <g filter="url(#watercolor)">
          <motion.ellipse cx="1060" cy="12" rx="24" ry="11" fill="url(#leaf2)" transform="rotate(50 1060 12)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }} />
          <motion.ellipse cx="1020" cy="25" rx="20" ry="9" fill="url(#leaf1)" transform="rotate(35 1020 25)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }} />

          <motion.circle cx="1040" cy="55" r="6" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }} />
          <motion.circle cx="1045" cy="70" r="5" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }} />
          <motion.circle cx="1042" cy="83" r="4" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />

          <motion.circle cx="1070" cy="35" r="2" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.6, 0.3, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.8 }} />
        </g>

        {/* ===== TOP CENTER TRAILING ELEMENTS ===== */}
        <g filter="url(#watercolor)">
          {/* Sparse top center decorations */}
          <motion.ellipse cx="550" cy="5" rx="18" ry="8" fill="url(#leaf2)" transform="rotate(-30 550 5)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }} />
          <motion.circle cx="560" cy="30" r="4" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />
          <motion.circle cx="557" cy="42" r="3" fill="url(#wisteria1)"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }} />

          <motion.ellipse cx="890" cy="5" rx="18" ry="8" fill="url(#leaf1)" transform="rotate(30 890 5)"
            initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }} />
          <motion.circle cx="880" cy="30" r="4" fill="url(#wisteria3)"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }} />
          <motion.circle cx="883" cy="42" r="3" fill="url(#wisteria2)"
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }} />

          {/* Extra scattered gold */}
          <motion.circle cx="650" cy="8" r="1.5" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.5, 0.25, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1.5 }} />
          <motion.circle cx="790" cy="8" r="1.5" fill="url(#gold1)"
            initial={{ opacity: 0 }} animate={{ opacity: [0, 0.5, 0.25, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }} />
        </g>
      </svg>
    </div>
  );
}
