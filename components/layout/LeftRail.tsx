"use client";

import {
  SiGithub,
  SiPostgresql,
  SiRedis,
  SiMongodb,
} from "react-icons/si";
import {
  Box,
  Layers,
  Network,
} from "lucide-react";

export default function LeftRail() {
  return (
    <aside className="w-14 flex items-center justify-center">
      <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-md px-2 py-3 flex flex-col items-center">
        
        {/* GitHub */}
        <IconWrapper>
          <SiGithub size={18} className="text-white" />
        </IconWrapper>

        {/* Postgres */}
        <IconWrapper>
          <SiPostgresql size={18} className="text-[#336791]" />
        </IconWrapper>

        {/* Redis */}
        <IconWrapper>
          <SiRedis size={18} className="text-[#dc382d]" />
        </IconWrapper>

        {/* MongoDB */}
        <IconWrapper>
          <SiMongodb size={18} className="text-[#47a248]" />
        </IconWrapper>

        <IconWrapper>
          <Box size={18} style={{ color: "oklch(70.7% 0.022 261.325)" }} />
        </IconWrapper>

        <IconWrapper>
          <Layers size={18} style={{ color: "oklch(90.5% 0.182 98.111)" }} />
        </IconWrapper>

        <IconWrapper>
            <Network
            size={18}
            style={{ color: "oklch(79.2% 0.209 151.711)" }}
            />
        </IconWrapper>

      </div>
    </aside>
  );
}

function IconWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="
      w-9 h-9 
      flex items-center justify-center
      rounded-lg
      hover:bg-white/10
      transition
      cursor-pointer
    ">
      {children}
    </div>
  );
}
