"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Mail, MessageCircle, MapPin, ArrowRight } from "lucide-react";

const ContactPage = () => {
    return (
        <div className="bg-white min-h-screen">
            <Navbar isStatic={true} />
            
            <main className="pt-32 pb-24">
                {/* Header Section */}
                <section className="container mx-auto px-6 mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] mb-4 block text-black/40">
                            GET IN TOUCH
                        </span>
                        <h1 className="text-[15vw] md:text-[12vw] font-black tracking-tighter leading-[0.8] uppercase mb-8">
                            CONTACT <br />
                            <span className="text-corase-outline">ARCHIVE</span>
                        </h1>
                        <p className="max-w-xl text-sm md:text-base font-medium text-black/60 leading-relaxed">
                            For order inquiries, collaboration requests, or archival questions. 
                            Our support team is available Monday through Friday, 9AM—4PM EST.
                        </p>
                    </motion.div>
                </section>

                {/* Content Grid */}
                <section className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest">Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="YOUR NAME"
                                        className="w-full border-b border-black/10 py-4 text-xs font-bold uppercase tracking-tighter focus:outline-none focus:border-black transition-colors bg-transparent"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest">Email</label>
                                    <input 
                                        type="email" 
                                        placeholder="EMAIL ADDRESS"
                                        className="w-full border-b border-black/10 py-4 text-xs font-bold uppercase tracking-tighter focus:outline-none focus:border-black transition-colors bg-transparent"
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest">Inquiry Type</label>
                                <select className="w-full border-b border-black/10 py-4 text-xs font-bold uppercase tracking-tighter focus:outline-none focus:border-black transition-colors bg-transparent appearance-none rounded-none">
                                    <option>ORDER INQUIRY</option>
                                    <option>GENERAL FEEDBACK</option>
                                    <option>PRESS & MEDIA</option>
                                    <option>WHOLESALE</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest">Message</label>
                                <textarea 
                                    rows={4}
                                    placeholder="HOW CAN WE HELP?"
                                    className="w-full border-b border-black/10 py-4 text-xs font-bold uppercase tracking-tighter focus:outline-none focus:border-black transition-colors bg-transparent resize-none"
                                />
                            </div>

                            <button type="submit" className="btn-corase w-full md:w-fit flex items-center justify-between gap-12 group">
                                SEND MESSAGE
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info & Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="space-y-16"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-black/40">
                                    <Mail size={16} strokeWidth={2.5} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Email</span>
                                </div>
                                <p className="text-sm font-bold uppercase tracking-tighter">SUPPORT@CORASE.COM</p>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-black/40">
                                    <MessageCircle size={16} strokeWidth={2.5} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Social</span>
                                </div>
                                <p className="text-sm font-bold uppercase tracking-tighter">@CORASE_ARCHIVE</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-black/40">
                                    <MapPin size={16} strokeWidth={2.5} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">HQ</span>
                                </div>
                                <p className="text-sm font-bold uppercase tracking-tighter">NEW YORK CITY, NY</p>
                            </div>
                        </div>

                        {/* Established Box */}
                        <div className="p-12 border border-black/5 bg-ash relative overflow-hidden group">
                            <div className="relative z-10">
                                <span className="text-[9px] font-black opacity-30 uppercase tracking-[0.3em] mb-4 block">
                                    BRAND LEGACY
                                </span>
                                <h3 className="text-4xl font-black tracking-tighter uppercase leading-none mb-2">
                                    ESTABLISHED <br /> 
                                    <span className="text-corase-outline text-5xl">2026</span>
                                </h3>
                                <p className="text-[10px] font-bold text-black/40 uppercase leading-relaxed max-w-[200px]">
                                    DEFINING THE NEW ARCHIVE FOR THE CONTEMPORARY COLLECTOR.
                                </p>
                            </div>
                            
                            {/* Decorative background number */}
                            <span className="absolute -bottom-10 -right-4 text-[120px] font-black text-black/[0.03] select-none italic">
                                26
                            </span>
                        </div>
                    </motion.div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default ContactPage;
