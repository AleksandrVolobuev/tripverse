import { Check } from "lucide-react";

export default function Disclaimer() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-36 text-gray-800">
            <h1 className="text-3xl font-bold mb-6">Disclaimer</h1>

            <ul className="list-disc ml-6">
                <li>Prices are subject to change without notice.
                </li>
                <li> Images on website are for representation purposes only.
                </li>
                <li>Travel schedules may vary.
                </li>
            </ul>

       
                <h1 className="text-3xl mt-10 font-bold mb-6">Visa Disclaimer</h1>

                <p>
                    Visa approval is at the sole discretion of the embassy.
                    We only assist in documentation and application process.
                    Fees are non-refundable in case of rejection.

            </p>

            <h1 className="text-3xl font-bold mt-10 mb-6">Payment Security</h1>

            <ul className="list-disc  ml-6">
                <li>All payments are verified manually.</li>
                <li>Customers must share payment proof after transaction.
                </li>
                <li>
                    TripVerse Travel is not responsible for wrong payments made to unauthorized accounts.

                </li>
            </ul>



            <h2 className="text-3xl font-bold mt-10 mb-6">
                Contact for Legal Queries
            </h2>




            <h2 className="text-3xl font-bold mt-10 mb-6">
                Policy Updates
            </h2>

            <p> We may update our policies anytime. Users are advised to review this page regularly.
            </p>


            </div>
     
    );
}