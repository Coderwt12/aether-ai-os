import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, ExternalLink } from "lucide-react";

export default function Contact() {
  const contactData = {
    owner: "Kuldeep Singh Rawat",
    email: "kdeepsingh.rawat@gmail.com",
    phone: "+91 7042906240",
    location: "Greater Delhi Area",
    github: "https://github.com/Coderwt12",
    linkedin: "https://www.linkedin.com/in/kuldeepsinghrawat17",
    instagram: "https://instagram.com/__kuldeeprawat"
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full" id="contact-section">
      {/* 1. Core Profile Identity */}
      <div className="glass-panel p-5 border border-white/10 flex flex-col justify-between relative overflow-hidden">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 h-10 w-10 border-t border-r border-[#00E5FF]/40 rounded-tr-xl pointer-events-none" />
        
        <div>
          <span className="font-mono text-[9px] text-[#6D5BFF] font-bold tracking-widest uppercase">
            IDENTIFICATION SYSTEM
          </span>
          <h3 className="font-sans font-bold tracking-wider text-xl text-white mt-2">
            {contactData.owner}
          </h3>
          <p className="font-mono text-[10px] text-[#00E5FF]/60 uppercase tracking-widest mt-1">
            CREATOR / SENIOR FRONTEND ARCHITECT
          </p>
        </div>

        <div className="mt-8 space-y-3 font-mono text-[11px] text-[#7CF7FF]/80">
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-[#00E5FF]" />
            <a href={`mailto:${contactData.email}`} className="hover:text-[#00E5FF] transition-colors">
              {contactData.email}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 text-[#00E5FF]" />
            <a href={`tel:${contactData.phone}`} className="hover:text-[#00E5FF] transition-colors">
              {contactData.phone}
            </a>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 text-[#00E5FF]" />
            <span>{contactData.location}</span>
          </div>
        </div>

        <div className="text-[10px] font-mono text-white/30 border-t border-white/5 pt-3 mt-6">
          LEVEL 1 COGNITIVE CLEARED
        </div>
      </div>

      {/* 2. Decentralized Social Nodes */}
      <div className="glass-panel p-5 border border-white/10 flex flex-col justify-between relative">
        <div>
          <span className="font-mono text-[9px] text-[#00E5FF] font-bold tracking-widest uppercase">
            EXTERNAL SYNAPTIC LINKS
          </span>
          <p className="font-sans font-light text-white/60 text-xs mt-1.5 leading-relaxed">
            Select an external channel node to establish secure socket linkages directly with the creator.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          {/* GitHub Node */}
          <a
            href={contactData.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-[#05070A]/50 hover:border-[#00E5FF]/40 text-white/80 hover:text-white transition-all duration-300"
          >
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <Github className="h-4 w-4 text-[#00E5FF]" />
              <span>GITHUB</span>
            </div>
            <ExternalLink className="h-3.5 w-3.5 text-white/30" />
          </a>

          {/* LinkedIn Node */}
          <a
            href={contactData.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-[#05070A]/50 hover:border-[#00E5FF]/40 text-white/80 hover:text-white transition-all duration-300"
          >
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <Linkedin className="h-4 w-4 text-[#6D5BFF]" />
              <span>LINKEDIN</span>
            </div>
            <ExternalLink className="h-3.5 w-3.5 text-white/30" />
          </a>

          {/* Instagram Node */}
          <a
            href={contactData.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-[#05070A]/50 hover:border-[#FF4D67]/40 text-white/80 hover:text-white transition-all duration-300"
          >
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <Instagram className="h-4 w-4 text-[#FF4D67]" />
              <span>INSTAGRAM</span>
            </div>
            <ExternalLink className="h-3.5 w-3.5 text-white/30" />
          </a>
        </div>

        <div className="text-[10px] font-mono text-white/30 border-t border-white/5 pt-3 mt-6">
          TRANSMISSION_PROTOCOL: TLS v1.3
        </div>
      </div>
    </div>
  );
}
