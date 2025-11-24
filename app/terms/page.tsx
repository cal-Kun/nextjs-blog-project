import { SlideFadeDirectionWithExit } from "@/components/slideup";

export default function TermsPage() {
    return (
        <div className="min-h-screen px-6 py-12 sm:py-20 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
            <main className="max-w-3xl mx-auto space-y-10">
                <SlideFadeDirectionWithExit>
                    <h1 className="text-3xl font-bold text-center">Terms of Service</h1>
                </SlideFadeDirectionWithExit>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                    Effective date: July 31, 2025
                </p>

                <section className="space-y-6 text-sm sm:text-base">
                    <SlideFadeDirectionWithExit>
                        <p className="text-center">
                            These Terms of Service (&quot;Terms&quot;) govern your use of our website. By accessing or using our website, you agree to be bound by these Terms.
                        </p>
                    </SlideFadeDirectionWithExit>

                    {[
                        {
                            title: "1. Use of the Site",
                            content:
                                "You agree to use the website only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use of the website.",
                        },
                        {
                            title: "2. Intellectual Property",
                            content:
                                "All content on this site, including text, graphics, logos, and images, is the property of the website owner or its content suppliers and is protected by copyright laws.",
                        },
                        {
                            title: "3. User Content",
                            content:
                                "If the site allows user-generated content, you are solely responsible for the content you upload. You must not upload any content that is unlawful or violates the rights of others.",
                        },
                        {
                            title: "4. Links to Third Parties",
                            content:
                                "Our website may contain links to third-party websites. We are not responsible for the content or practices of any linked websites.",
                        },
                        {
                            title: "5. Termination",
                            content:
                                "We reserve the right to terminate or restrict your access to the website at our sole discretion, without notice or liability, for any reason.",
                        },
                        {
                            title: "6. Disclaimer",
                            content:
                                'The website is provided "as is" and without warranties of any kind. We do not guarantee that the site will be error-free or uninterrupted.',
                        },
                        {
                            title: "7. Changes to These Terms",
                            content:
                                "We may update these Terms at any time. Continued use of the site after changes constitutes your acceptance of the new Terms.",
                        },
                        {
                            title: "8. Contact Us",
                            content:
                                "If you have any questions about these Terms, please contact us via the information provided on the Contact page.",
                        },
                        {
                            title: "9. Limitation of Liability",
                            content:
                                "We shall not be held liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of the website.",
                        },
                        {
                            title: "10. Governing Law",
                            content:
                                "These Terms shall be governed by and construed in accordance with the laws of your jurisdiction, without regard to its conflict of law provisions.",
                        },
                    ].map(({ title, content }, index) => (
                        <div key={index} className="text-center">
                            <SlideFadeDirectionWithExit index={index}>
                                <h2 className="text-lg font-semibold mb-2">{title}</h2>
                                <p>{content}</p>
                            </SlideFadeDirectionWithExit>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
}
