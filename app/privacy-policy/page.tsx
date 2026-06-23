import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — BRIQ Foundation",
  description:
    "BRIQ Foundation Privacy Policy for WhatsApp Business communications.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">

        {/* Back link */}
        <Link
          href="/"
          className="inline-block mb-8 text-sm text-blue-600 hover:underline"
        >
          &larr; Back to Home
        </Link>

        {/* Header */}
        <header className="mb-10 border-b border-gray-200 pb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Privacy Policy
          </h1>
          <p className="text-lg font-semibold text-gray-700">Briq Foundation</p>
          <p className="text-sm text-gray-500 mt-1">
            WhatsApp Business Communication
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Last Updated: June 23, 2026
          </p>
        </header>

        <div className="space-y-10 text-gray-800 leading-relaxed">

          {/* 1. Introduction */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              1. Introduction
            </h2>
            <p className="mb-3">
              This Privacy Policy explains how personal information is collected,
              used, stored, shared, and protected when you communicate with Briq
              Foundation through WhatsApp or any other channel it operates.
            </p>
            <p className="mb-3">
              This WhatsApp CRM system and AI-assisted communication platform is
              built and maintained by <strong>AI Digital Tamizha</strong>, a
              technology service provider, on behalf of <strong>Briq Foundation</strong>,
              a real estate services company operating in Chennai, Tamil Nadu, India,
              specialising in land acquisition and property development consulting
              for landowners in the Chennai metropolitan region.
            </p>
            <p className="mb-3">
              Briq Foundation uses WhatsApp Business (via Meta&apos;s WhatsApp Business
              Platform / Cloud API) as its primary communication channel with
              customers. The WhatsApp number used for business communications is
              registered under Briq Foundation&apos;s WhatsApp Business Account (WABA).
              This same number may also be used for standard WhatsApp messaging in a
              coexistence model, meaning the number supports both regular WhatsApp
              usage and automated WhatsApp Business API messaging as permitted by
              Meta&apos;s policies.
            </p>
            <p className="mb-3">
              AI Digital Tamizha, as the technology provider, processes data strictly
              on Briq Foundation&apos;s behalf and instructions, and does not use customer
              data for its own independent purposes.
            </p>
            <p>
              By initiating or continuing a conversation with Briq Foundation on
              WhatsApp, you acknowledge that you have read and understood this Privacy
              Policy.
            </p>
          </section>

          {/* 2. Who We Are */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              2. Who We Are (Data Controller)
            </h2>
            <div className="bg-gray-50 rounded-lg p-5 space-y-2 text-sm font-mono">
              <p><span className="font-semibold text-gray-700">Business Name:</span> Briq Foundation</p>
              <p><span className="font-semibold text-gray-700">Nature of Work:</span> Real Estate — Land, villa, apartment, commercial building &amp; Property Consulting (Chennai, India)</p>
              <p>
                <span className="font-semibold text-gray-700">Contact Email:</span>{" "}
                <a
                  href="mailto:crmbriqfoundation@gmail.com"
                  className="text-blue-600 hover:underline"
                >
                  crmbriqfoundation@gmail.com
                </a>
              </p>
              <p><span className="font-semibold text-gray-700">WhatsApp Number:</span> +91 73054 39695</p>
            </div>
            <div className="mt-4 bg-gray-50 rounded-lg p-5 space-y-2 text-sm font-mono">
              <p className="font-semibold text-gray-700 not-italic">Technology Platform Provider (Data Processor):</p>
              <p><span className="font-semibold text-gray-700">Name:</span> AI Digital Tamizha</p>
              <p><span className="font-semibold text-gray-700">Role:</span> Builds and operates the WhatsApp CRM, AI assistant, and related infrastructure on behalf of Briq Foundation</p>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              If you have any questions about this Privacy Policy or your personal
              data, please contact Briq Foundation at the email address above.
            </p>
          </section>

          {/* 3. Information We Collect */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              3. Information We Collect
            </h2>
            <p className="mb-4">
              We collect information directly provided by you and information
              generated through your interaction with our team and automated systems.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  3.1 Contact &amp; Identity Information
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                  <li>Full name</li>
                  <li>WhatsApp phone number (used as your unique identifier in our system)</li>
                  <li>Email address (if voluntarily shared)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  3.2 Property &amp; Business Information
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                  <li>Land location and street address (if shared)</li>
                  <li>Land size or area details</li>
                  <li>Location preferences for property</li>
                  <li>Whether you own land in Chennai</li>
                  <li>Whether you are the decision-maker for the property</li>
                  <li>Estimated project start date</li>
                  <li>Budget range (if discussed)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  3.3 Communication Data
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                  <li>All messages exchanged with us via WhatsApp (text, images, documents)</li>
                  <li>Message timestamps and delivery status</li>
                  <li>Media files you share with us (brochures, property photos, documents)</li>
                  <li>Names of any WhatsApp message templates we sent to you</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  3.4 Appointment &amp; Engagement Data
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                  <li>Site visit appointment details (date, time, location, notes)</li>
                  <li>Appointment status (scheduled, completed, cancelled)</li>
                  <li>Business event history (e.g., when you first contacted us, when a visit was booked, when follow-up messages were sent)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  3.5 Lead Qualification Data
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                  <li>Your lead status as assessed by our team (new / active / in progress / lost / successful)</li>
                  <li>Internal notes and reason codes about the stage of your enquiry</li>
                  <li>AI-generated classification and notes about your conversation</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  3.6 Automated Interaction Data
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm ml-2">
                  <li>Whether your conversation is currently handled by our AI assistant or a human agent</li>
                  <li>Response timestamps for automated and manual replies</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 4. How We Collect Information */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              4. How We Collect Information
            </h2>
            <p className="mb-4">
              We collect information through the following means:
            </p>
            <ol className="space-y-3 list-none">
              <li>
                <span className="font-semibold">a) Direct Messaging —</span> When
                you send us a WhatsApp message, we receive and store your phone
                number and message content.
              </li>
              <li>
                <span className="font-semibold">b) Our Website or Partner Forms —</span>{" "}
                If you submit an enquiry via a third-party CRM (such as 3Sigma) or a
                web form that is connected to our system, your details may be
                imported into our WhatsApp CRM automatically.
              </li>
              <li>
                <span className="font-semibold">c) Conversations with Our Team —</span>{" "}
                Information shared verbally or in writing during sales conversations
                is recorded in our system.
              </li>
              <li>
                <span className="font-semibold">d) AI-Assisted Conversations —</span>{" "}
                An AI assistant (OpenRouter) operated on our behalf by our technology
                platform provider, AI Digital Tamizha, may process your messages to
                generate responses or classify your lead status. The AI uses your
                recent message history as context. It does not make binding decisions
                about you without human oversight.
              </li>
              <li>
                <span className="font-semibold">e) Automated Reminder Messages —</span>{" "}
                We may send you appointment reminders and re-engagement messages via
                WhatsApp using pre-approved templates from Meta.
              </li>
            </ol>
          </section>

          {/* 5. How We Use Your Information */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              5. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use your personal information for the following purposes:
            </p>
            <ol className="space-y-3 list-none">
              <li>
                <span className="font-semibold">a) Customer Communication —</span>{" "}
                To respond to your enquiries, provide property information, and answer
                questions about our real estate services.
              </li>
              <li>
                <span className="font-semibold">b) Appointment Management —</span>{" "}
                To schedule, confirm, remind, and follow up on site visit appointments
                for land or property locations.
              </li>
              <li>
                <span className="font-semibold">c) Lead Management &amp; Follow-Up —</span>{" "}
                To track the progress of your enquiry and send appropriate follow-up
                communications at relevant intervals.
              </li>
              <li>
                <span className="font-semibold">d) AI-Powered Assistance —</span>{" "}
                To provide faster, more accurate responses using an AI assistant,
                operated by our technology platform provider (AI Digital Tamizha),
                which processes your recent message history to generate contextually
                relevant replies.
              </li>
              <li>
                <span className="font-semibold">e) Document Sharing —</span>{" "}
                To send you property brochures, site plans, and other documents
                relevant to your enquiry.
              </li>
              <li>
                <span className="font-semibold">f) Service Improvement —</span>{" "}
                To review conversation quality, track performance metrics, and improve
                our customer communication workflows.
              </li>
              <li>
                <span className="font-semibold">g) Legal &amp; Compliance —</span>{" "}
                To maintain records as required by applicable Indian laws and
                regulations.
              </li>
            </ol>
            <div className="mt-5 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm">
              <p className="font-semibold text-yellow-800 mb-2">
                We do NOT use your personal information for:
              </p>
              <ul className="list-disc list-inside space-y-1 text-yellow-700">
                <li>Selling or renting your data to third parties</li>
                <li>Unrelated advertising or marketing</li>
                <li>Any purpose that conflicts with Meta&apos;s WhatsApp Business Policy</li>
              </ul>
            </div>
          </section>

          {/* 6. Legal Basis */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              6. Legal Basis for Processing
            </h2>
            <p className="mb-4">
              We process your personal data on the following legal bases under
              applicable data protection law:
            </p>
            <ol className="space-y-3 list-none">
              <li>
                <span className="font-semibold">a) Consent —</span> By initiating or
                continuing a WhatsApp conversation with us, you consent to receiving
                communications and having your data processed as described in this
                policy. You may withdraw consent at any time by asking us to stop
                messaging you.
              </li>
              <li>
                <span className="font-semibold">b) Contractual Necessity —</span>{" "}
                Processing is necessary to manage your property enquiry, book
                appointments, and fulfill the service you requested.
              </li>
              <li>
                <span className="font-semibold">c) Legitimate Interests —</span> We
                have a legitimate business interest in maintaining records of
                communications and following up with prospective customers who have
                expressed interest in our services.
              </li>
            </ol>
          </section>

          {/* 7. WhatsApp Business Platform */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              7. WhatsApp Business Platform — Specific Disclosures
            </h2>
            <p className="mb-4">
              Our use of the WhatsApp Business Platform is governed by Meta&apos;s
              WhatsApp Business Terms of Service and Commerce Policy. The following
              disclosures apply specifically to our WhatsApp-based communications:
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  7.1 Coexistence Usage
                </h3>
                <p className="text-sm">
                  The WhatsApp phone number associated with our WABA is used in
                  coexistence mode. This means the same number supports both standard
                  WhatsApp messaging and WhatsApp Business API (automated) messaging.
                  Messages sent through the API are subject to Meta&apos;s Messaging Policy
                  and template approval process.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  7.2 Message Templates
                </h3>
                <p className="text-sm">
                  Automated messages (such as appointment reminders, re-engagement
                  messages, and welcome messages) are sent using Meta-approved message
                  templates. You will only receive template messages if you have
                  previously interacted with us or opted in to receive communications.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  7.3 Message Storage
                </h3>
                <p className="text-sm">
                  All WhatsApp messages exchanged with us are stored in a secure
                  database (Supabase, hosted on cloud infrastructure) managed by our
                  technology platform provider, AI Digital Tamizha, on our behalf.
                  Meta does not retain message history on your behalf after delivery.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  7.4 Opt-Out
                </h3>
                <p className="text-sm">
                  You may opt out of WhatsApp communications at any time by replying
                  &quot;STOP&quot; or by contacting us directly at{" "}
                  <a
                    href="mailto:crmbriqfoundation@gmail.com"
                    className="text-blue-600 hover:underline"
                  >
                    crmbriqfoundation@gmail.com
                  </a>
                  . After opting out, we will cease proactive messaging. Your
                  historical data may be retained for legal and audit purposes.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  7.5 AI Processing
                </h3>
                <p className="text-sm">
                  An AI assistant, operated by our technology platform provider (AI
                  Digital Tamizha), may automatically respond to your WhatsApp
                  messages during business hours or when human agents are unavailable.
                  You will not receive false claims that you are speaking with a human.
                  If you wish to speak only with a human agent, you may request this
                  at any time and we will disable the AI for your conversation.
                </p>
              </div>
            </div>
          </section>

          {/* 8. Data Sharing */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              8. Data Sharing &amp; Third Parties
            </h2>
            <p className="mb-4">
              We do not sell, trade, or rent your personal information. We may share
              your data with the following parties only as necessary:
            </p>
            <ol className="space-y-4 list-none">
              <li>
                <span className="font-semibold">a) Meta Platforms, Inc. —</span>{" "}
                Your messages pass through WhatsApp&apos;s infrastructure, which is
                operated by Meta. Meta&apos;s data handling is governed by their own{" "}
                <a
                  href="https://www.whatsapp.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </a>
                .
              </li>
              <li>
                <span className="font-semibold">b) AI Digital Tamizha (Technology Platform Provider) —</span>{" "}
                AI Digital Tamizha builds and operates our WhatsApp CRM, AI
                assistant, and related infrastructure on our behalf, acting strictly
                as a data processor under our instructions. AI Digital Tamizha does
                not use your data for its own independent purposes.
              </li>
              <li>
                <span className="font-semibold">c) OpenRouter —</span> Recent message
                content may be sent to our AI provider (OpenRouter) for generating
                automated responses. This is limited to recent conversation history
                required for contextual replies. We do not send more data than
                necessary.
              </li>
              <li>
                <span className="font-semibold">d) Supabase (Database &amp; Storage Provider) —</span>{" "}
                Your data is stored in Supabase, a cloud database provider. Supabase
                processes data strictly as a data processor on our behalf.
              </li>
              <li>
                <span className="font-semibold">e) 3Sigma CRM (Lead Import) —</span>{" "}
                If you submitted an enquiry through a 3Sigma-connected form, your
                contact details may have been forwarded to us via a secure webhook
                integration.
              </li>
              <li>
                <span className="font-semibold">f) Legal Authorities —</span> We may
                disclose your data to law enforcement or regulatory bodies when
                required by law or to protect our legal rights.
              </li>
            </ol>
            <p className="mt-4 text-sm text-gray-600">
              All third-party providers, including AI Digital Tamizha, are bound by
              appropriate data processing agreements and are not permitted to use your
              data for their own purposes.
            </p>
          </section>

          {/* 9. Data Retention */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              9. Data Retention
            </h2>
            <p className="mb-4">
              We retain your personal information for as long as it is necessary to
              fulfill the purposes described in this policy:
            </p>
            <div className="bg-gray-50 rounded-lg p-5 space-y-2 text-sm">
              <div className="flex gap-4">
                <span className="font-semibold text-gray-700 min-w-[160px]">Active Leads:</span>
                <span>Retained for the duration of the enquiry and for 3 years after the last interaction, for follow-up and audit.</span>
              </div>
              <div className="flex gap-4">
                <span className="font-semibold text-gray-700 min-w-[160px]">Closed/Lost Leads:</span>
                <span>Retained for 2 years after the conversation is closed.</span>
              </div>
              <div className="flex gap-4">
                <span className="font-semibold text-gray-700 min-w-[160px]">Message History:</span>
                <span>Retained for 3 years from the date of the message.</span>
              </div>
              <div className="flex gap-4">
                <span className="font-semibold text-gray-700 min-w-[160px]">Appointment Data:</span>
                <span>Retained for 3 years from the appointment date.</span>
              </div>
              <div className="flex gap-4">
                <span className="font-semibold text-gray-700 min-w-[160px]">Cron/System Logs:</span>
                <span>Retained for 1 year for operational and audit purposes.</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              After the retention period, data is securely deleted or anonymized.
            </p>
            <p className="mt-2 text-sm text-gray-600">
              You may request earlier deletion of your data by contacting us at{" "}
              <a
                href="mailto:crmbriqfoundation@gmail.com"
                className="text-blue-600 hover:underline"
              >
                crmbriqfoundation@gmail.com
              </a>
              . We will honor such requests unless retention is required by law.
            </p>
          </section>

          {/* 10. Data Security */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              10. Data Security
            </h2>
            <p className="mb-4">
              We, along with our technology platform provider AI Digital Tamizha,
              take reasonable technical and organisational measures to protect your
              personal data against unauthorised access, loss, or misuse:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm ml-2">
              <li>
                All data is stored in a cloud database (Supabase) with Row-Level
                Security (RLS) policies enabled. No public read/write access is
                permitted.
              </li>
              <li>
                All server-side API calls use a service role key; no client-side
                database access is allowed.
              </li>
              <li>
                Our web dashboard is protected by session-based authentication with
                secure cookies. Unauthenticated access to any route is blocked by
                middleware.
              </li>
              <li>
                WhatsApp webhook requests are verified using Meta&apos;s HMAC signature
                verification before any processing occurs.
              </li>
              <li>
                All communications between the server and external services (WhatsApp
                API, AI providers, Supabase) occur over HTTPS/TLS.
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Despite these measures, no system is completely secure. If you have
              concerns about the security of your data, please contact us immediately.
            </p>
          </section>

          {/* 11. Your Rights */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              11. Your Rights
            </h2>
            <p className="mb-4">
              Under applicable law (including the Digital Personal Data Protection
              Act, India, 2023), you have the following rights regarding your personal
              data:
            </p>
            <ol className="space-y-3 list-none">
              <li>
                <span className="font-semibold">a) Right to Access —</span> You may
                request a copy of the personal data we hold about you.
              </li>
              <li>
                <span className="font-semibold">b) Right to Correction —</span> You
                may request that we correct inaccurate or incomplete personal data.
              </li>
              <li>
                <span className="font-semibold">c) Right to Erasure —</span> You may
                request deletion of your personal data, subject to legal retention
                obligations.
              </li>
              <li>
                <span className="font-semibold">d) Right to Withdraw Consent —</span>{" "}
                You may withdraw your consent to receive WhatsApp messages at any time
                by contacting us or replying &quot;STOP&quot; to any message.
              </li>
              <li>
                <span className="font-semibold">e) Right to Object —</span> You may
                object to certain types of data processing, such as AI-assisted
                responses, by requesting human-only handling.
              </li>
              <li>
                <span className="font-semibold">f) Right to Complain —</span> If you
                believe your data has been mishandled, you may file a complaint with
                the relevant data protection authority in India.
              </li>
            </ol>
            <p className="mt-4 text-sm text-gray-600">
              To exercise any of these rights, please contact us at:{" "}
              <a
                href="mailto:crmbriqfoundation@gmail.com"
                className="text-blue-600 hover:underline"
              >
                crmbriqfoundation@gmail.com
              </a>
            </p>
            <p className="mt-2 text-sm text-gray-600">
              We will respond to all legitimate requests within 30 days.
            </p>
          </section>

          {/* 12. Children's Privacy */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              12. Children&apos;s Privacy
            </h2>
            <p>
              Our services are intended solely for adults (18 years and above) who
              are property owners or prospective real estate customers. We do not
              knowingly collect personal data from individuals under the age of 18.
              If we discover that a minor has provided us with personal data, we will
              delete it promptly.
            </p>
          </section>

          {/* 13. Changes to Policy */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              13. Changes to This Privacy Policy
            </h2>
            <p className="mb-3">
              We may update this Privacy Policy from time to time to reflect changes
              in our practices or legal requirements. When we do, we will update the
              &quot;Last Updated&quot; date at the top of this document.
            </p>
            <p className="mb-3">
              If material changes are made, we may notify you via WhatsApp or other
              communication channels. Your continued use of our WhatsApp service after
              changes take effect constitutes acceptance of the updated policy.
            </p>
            <p>We encourage you to review this policy periodically.</p>
          </section>

          {/* 14. Contact Us */}
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              14. Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions, concerns, or requests regarding this Privacy
              Policy or the handling of your personal data, please contact us:
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-5 space-y-2 text-sm">
              <p>
                <span className="font-semibold text-gray-700">Business:</span>{" "}
                Briq Foundation
              </p>
              <p>
                <span className="font-semibold text-gray-700">Email:</span>{" "}
                <a
                  href="mailto:crmbriqfoundation@gmail.com"
                  className="text-blue-600 hover:underline"
                >
                  crmbriqfoundation@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold text-gray-700">WhatsApp:</span>{" "}
                +91 73054 39695
              </p>
              <p>
                <span className="font-semibold text-gray-700">Location:</span>{" "}
                Mudichur, Chennai, Tamil Nadu, India
              </p>
              <hr className="border-blue-200 my-2" />
              <p>
                <span className="font-semibold text-gray-700">Technology Platform Provider:</span>{" "}
                AI Digital Tamizha{" "}
                <span className="text-gray-500">(for technical / platform queries)</span>
              </p>
            </div>
          </section>

        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-gray-200 text-center text-sm text-gray-400">
          <p>Briq Foundation — Committed to Transparent Data Practices</p>
          <p className="mt-1">Last Updated: June 23, 2026</p>
        </footer>
      </div>
    </main>
  );
}
