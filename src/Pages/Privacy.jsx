export default function PrivacyPolicy() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-32 text-gray-800">
            <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

            <Section title="Information We Collect">
                Name, phone number, email, travel preferences, and payment details(secured).
            </Section>

            <Section title="How We Use Information">
                <ul className="list-disc ml-6">
                    <li>To process bookings
                    </li>
                    <li>To provide customer support
                    </li>
                    <li>To send updates and offers</li>
                </ul>
            </Section>

            <Section title="Data Protection">

                We use secure systems to protect your personal data and do not sell your information to third parties.
            </Section>

            <Section title="Cookies">
                Our website may use cookies to improve user experience.
            </Section>
        </div>
    );
}

function Section({ title, children }) {
    return (
        <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p>{children}</p>
        </div>
    );
}