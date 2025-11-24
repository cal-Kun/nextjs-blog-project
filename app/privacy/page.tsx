import { SlideFadeDirectionWithExit } from "@/components/slideup"

export default function PrivacyPage() {
    return (
        <div className="min-h-screen px-6 py-12 sm:py-20 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900">
            <main className="max-w-3xl mx-auto space-y-10">
                <SlideFadeDirectionWithExit>
                    <h1 className="text-3xl font-bold text-center">Privacy Policy</h1>
                </SlideFadeDirectionWithExit>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                    Effective date: July 31, 2025
                </p>

                <section className="space-y-6 text-sm sm:text-base">
                    <SlideFadeDirectionWithExit>
                        <p className="text-center">
                            This Privacy Policy describes how we collect, use, and protect your personal information when you visit or use our website.
                        </p>
                    </SlideFadeDirectionWithExit>

                    {[
                        {
                            title: "1. Information We Collect",
                            content: "We may collect basic information such as your name, email address, and usage data when you interact with our website. This data may be collected through forms, cookies, or analytics tools.",
                        },
                        {
                            title: "2. How We Use Your Information",
                            content: "We use your information to operate and improve our website, respond to your inquiries, and provide a better user experience. We do not sell or rent your personal data to third parties.",
                        },
                        {
                            title: "3. Cookies and Tracking",
                            content: "Our website may use cookies or similar technologies to track user activity and gather user statistics. You can disable cookies through your browser settings if you prefer.",
                        },
                        {
                            title: "4. Data Protection",
                            content: "We take appropriate security measures to protect your information from unauthorized access, disclosure, or destruction. However, no method or transmission over the internet is 100% secure.",
                        },
                        {
                            title: "5. Third-Party Services",
                            content: "We may use third-party services (e.g., analytics tools or embedded content) that collect information according to their own privacy policies. We are not responsible for the data handling practices of third-party sites.",
                        },
                        {
                            title: "6. Your Rights",
                            content: "You have the right to access, update, or delete your personal information. To make a request, please contact us via the details on our Contact page.",
                        },
                        {
                            title: "7. Changes to This Policy",
                            content: "We may update this Privacy Policy from time to time. Changes will be posted on this page, and continued use of the site means you accept those changes.",
                        },
                        {
                            title: "8. Contact Us",
                            content: "If you have any questions or concerns about this Privacy Policy, please reach out using the contact information provided on the Contact page.",
                        },
                        {
                            title: "9. Data Retention",
                            content: "We retain your personal data only for as long as necessary to fulfill the purposes otlined in this Privacy Policy, unless a longer retention period is required by law",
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
    )
}