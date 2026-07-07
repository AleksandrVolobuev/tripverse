export default function RefundPolicy() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-36 text-gray-800">
            <h1 className="text-3xl font-bold mb-6">
                Refund & Cancellation Policy
            </h1>

            <Section title="Refund Policy">
                <ul className="list-disc ml-6">
                    <li>Refunds are processed as per airline, hotel, and vendor rules.</li>
                    <li>Service charges are non-refundable.
                    </li>
                    <li>Refund time: 7–30 working days.
                    </li>
                    <li>No refund on last-minute cancellations (as per supplier rules).</li>
                </ul>
            </Section>

            <Section title="Cancellation Policy">
                <ul className="list-disc ml-6">
                    <li>Customer must inform cancellation via email or WhatsApp.
                    </li>
                    <li>Charges apply based on timing of cancellation.
                    </li>
                    <li>Some bookings may be non-refundable.

                    </li>
                </ul>
            </Section>
        </div>
    );
}

function Section({ title, children }) {
    return (
        <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <div>{children}</div>
        </div>
    );
}