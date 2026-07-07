export default function TermsAndConditions() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-36
         text-gray-800">
            <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>

            <Section title="Introduction">
                Welcome to TripVerse Travel. By accessing our website
                <a href="www.TripVerseTravel.online" className="text-blue-700" target="_blank"> www.TripVerseTravel.online </a>
                and using our services, you agree to comply with and be bound by the following
                terms and conditions.

            </Section>

            <Section title="Services">
                <ul className="list-disc ml-6">
                    <li>Flight bookings</li>
                    <li>Holiday packages</li>
                    <li>Visa services</li>
                    <li>Train & bus bookings</li>
                    <li>Hotel reservations</li>
                </ul>
                <p className="mt-2">
                    We act as an intermediary between customers and service providers (airlines, hotels, embassies, etc.).
                </p>
            </Section>

            <Section title="Booking Policy">
                <ul className="list-disc ml-6">
                    <li>All bookings are subject to availability.</li>
                    <li>Prices may change without prior notice due to airline or supplier updates.</li>
                    <li>A booking is confirmed only after full or partial payment is received.</li>
                </ul>
            </Section>

            <Section title="Payment Terms">
                <ul className="list-disc ml-6">
                    <li>Customers must pay as per the invoice provided.</li>
                    <li> Payment can be made via UPI, bank transfer, or other accepted methods.
                    </li>
                    <li>Failure to complete payment may result in cancellation.
                    </li>
                </ul>
            </Section>

            <Section title="Cancellation Policy">
                <ul className="list-disc ml-6">
                    <li>Cancellation charges depend on airline/hotel/vendor policies.
                    </li>
                    <li>TripVerse Travel may charge a service fee on cancellations.
                    </li>
                    <li> Refund timelines vary (7–30 working days).</li>

                </ul>
            </Section>

            <Section title="Travel Documents">
                <ul className="list-disc ml-6">
                    <li>Customers are responsible for valid passport, visa, and ID proof.</li>
                    <li>TripVerse Travel is not liable for denied boarding or visa rejection.</li>
                </ul>


            </Section>

            <Section title="Liability">
                <ul className="list-disc ml-6">
                    <li> We are not responsible for delays, cancellations, or changes caused by airlines or third parties.
                    </li>
                    <li>We are not liable for loss, injury, or damage during travel.
                    </li>
                </ul>
            </Section>



            <Section title="Changes to Terms">
                We reserve the right to update these terms at any time without prior notice.

            </Section>

            <Section title="User Responsibility">
                <ul className="list-disc ml-6">
                    <li>Provide accurate information</li>
                    <li>Follow travel rules and regulations
                    </li>
                    <li>Respect local laws during travel</li>
                </ul>
            </Section>

            
        </div>
    );
}

function Section({ title, children }) {
    return (
        <div className="mt-6">
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <div className="text-gray-700">{children}</div>
        </div>
    );
}