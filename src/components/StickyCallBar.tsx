import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { config } from '@/config';

export const StickyCallBar: React.FC = () => {
    const { whatsapp, phone } = config.demoUser;
    
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-0 left-0 right-0 z-40 sm:hidden grid grid-cols-2 h-16 bg-[#111010]/90 backdrop-blur-xl border-t border-white/10"
        >
            <a
                href={`tel:${phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 text-white border-r border-white/10 active:bg-white/5 transition-colors"
            >
                <Phone size={18} className="text-[#2563EB]" />
                <span className="text-xs font-bold uppercase tracking-widest font-display">Llamar</span>
            </a>
            <a
                href={`https://wa.me/${whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 text-white active:bg-white/5 transition-colors"
            >
                <MessageSquare size={18} className="text-[#2563EB]" />
                <span className="text-xs font-bold uppercase tracking-widest font-display">WhatsApp</span>
            </a>
        </motion.div>
    );
};