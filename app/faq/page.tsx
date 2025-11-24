'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlideFadeDirectionWithExit } from "@/components/slideup";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "What is this website about?",
        answer: "This is demo blog built with Next.JS, using content from the JSONPlaceholder.",
    },
    {
        question: "Where do the blog posts come from?",
        answer: "All content is fetched in real-time from the public endpoint https://jsonplaceholder.typicode.com/posts.",
    },
    {
        question: "Can I submit my own blog posts?",
        answer: "Not at the moment. This is only a ui demo without backend functionality. However, full CRUD features can be added later.",
    },
    {
        question: "What technologies are used?",
        answer: "This project uses Next.JS (App Router), Tailwind CSS, Framer Motion, and the JSONPlaceholder API.",
    },
    {
        question: "How can I contact the developer?",
        answer: "Please refer to the Contact for more information.",
    },
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="min-h-screen px-6 py-12 sm:py-20 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
            <main className="max-w-3xl mx-auto space-y-10">
                <SlideFadeDirectionWithExit>
                    <h1 className="text-3xl font-bold text-center">Frequently Asked Questions</h1>
                </SlideFadeDirectionWithExit>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-blue-600 rounded-lg">
                            <SlideFadeDirectionWithExit>
                                <button
                                    onClick={() => toggle(index)}
                                    className="w-full flex justify-between items-center px-4 py-3 text-left text-gray-900 dark:text-gray-100 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                                >
                                    {faq.question}
                                    <motion.div
                                        animate={{ rotate: openIndex === index ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ChevronDown className="w-5 h-5" />
                                    </motion.div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {openIndex === index && (
                                        <motion.div
                                            key="content"
                                            initial="collapsed"
                                            animate="open"
                                            exit="collapsed"
                                            variants={{
                                                open: { height: "auto", opacity: 1 },
                                                collapsed: { height: 0, opacity: 0 },
                                            }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="px-4 overflow-hidden text-sm text-gray-600 dark:text-gray-400"
                                        >
                                            <div className="py-2">{faq.answer}</div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </SlideFadeDirectionWithExit>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
