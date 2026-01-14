import { useState, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingWhatsApp = () => {
    const [isOpen, setIsOpen] = useState(false);
    const phoneNumber = "919360592815";
    const defaultMessage = "Hi Sruthi Designer, I would like to know more about your services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

    // Auto-open after delay to engage user
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="bg-white dark:bg-zinc-900 w-[300px] sm:w-[350px] rounded-2xl shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800"
                    >
                        {/* Header */}
                        <div className="bg-[#128C7E] p-4 flex items-center gap-3">
                            <div className="relative">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-serif text-lg">
                                    S
                                </div>
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-[#128C7E] rounded-full"></div>
                            </div>
                            <div className="text-white">
                                <h3 className="font-bold text-sm">Sruthi Designer</h3>
                                <p className="text-xs opacity-90">Typically replies instantly</p>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="ml-auto text-white/80 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6 bg-[#E5DDD5] bg-opacity-30 min-h-[140px] flex flex-col gap-4">
                            <div className="bg-white dark:bg-zinc-800 p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl shadow-sm text-sm text-zinc-700 dark:text-zinc-200 max-w-[85%] self-start border border-black/5">
                                Hello! 👋 Welcome to Sruthi Designer. <br />
                                How can we help you with your stitching needs today?
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium py-3 rounded-full transition-colors shadow-lg shadow-green-500/20"
                            >
                                <MessageCircle className="w-5 h-5 fill-current" />
                                Start Chat
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-[#25D366]/40 hover:shadow-2xl transition-all duration-300 group"
            >
                <div className="relative">
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div
                                key="close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <X className="w-8 h-8" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="chat"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <MessageCircle className="w-8 h-8 fill-current" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Pulse Notification Ring when closed */}
                {!isOpen && (
                    <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping -z-10 pointer-events-none"></span>
                )}
            </motion.button>
        </div>
    );
};

export default FloatingWhatsApp;
