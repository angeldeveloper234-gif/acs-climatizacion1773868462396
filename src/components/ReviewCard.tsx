import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
    name: string;
    role: string;
    text: string;
    tags: string[];
    delay?: number;
}

export function ReviewCard({ name, role, text, tags, delay = 0 }: ReviewCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className="bg-[#111010] border border-white/5 p-8 md:p-10 hover:border-[#2563EB]/30 transition-all duration-500 group relative overflow-hidden rounded-none"
        >
            <Quote
                size={80}
                className="absolute -top-2 -right-2 text-[#2563EB]/5 group-hover:text-[#2563EB]/10 transition-colors"
                fill="currentColor"
            />

            <div className="flex flex-col h-full relative z-10">
                <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, index) => (
                        <Star key={index} size={16} className="fill-[#2563EB] text-[#2563EB]" />
                    ))}
                </div>

                <p className="text-lg md:text-xl font-sans font-light text-zinc-300 leading-relaxed mb-8 flex-1 group-hover:text-white transition-colors italic">
                    "{text}"
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map((tag, idx) => (
                        <span key={idx} className="bg-[#2563EB]/10 text-[#2563EB] text-[10px] uppercase tracking-widest font-bold px-3 py-1 border border-[#2563EB]/20">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                    <div className="w-11 h-11 bg-[#2563EB]/20 flex items-center justify-center text-[#2563EB] font-display font-bold text-xl flex-shrink-0">
                        {name.charAt(0)}
                    </div>
                    <div>
                        <p className="text-white font-display text-sm font-bold tracking-wider uppercase">
                            {name}
                        </p>
                        <p className="text-zinc-500 text-[10px] uppercase tracking-widest mt-0.5">
                            {role}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}