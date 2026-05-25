import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | AlphaEcons",
  description: "Privacy policy for AlphaEcons enquiries and student consultations.",
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="container legal">
        <Link href="/" className="btn btn-ghost">
          Back to site
        </Link>
        <span className="eyebrow">Privacy</span>
        <h1>Privacy Policy</h1>
        <p>
          This placeholder policy is written for AlphaEcons&apos; Singapore tuition enquiries and should be reviewed before launch.
        </p>
        <h2>Information we collect</h2>
        <p>
          When you submit the consultation form, we collect your role, name, email, phone number, preferred contact channel, year, school, subject, referral source, user agent, and a salted hash of your IP address for soft rate-limiting.
        </p>
        <h2>How we use it</h2>
        <p>
          We use this information to respond to enquiries, arrange consultations, plan lessons, protect the form from abuse, and maintain basic operational records.
        </p>
        <h2>Storage and access</h2>
        <p>
          Enquiry data is stored in Supabase and may be surfaced through Telegram notifications to the AlphaEcons operator. Access should be limited to people who need it to respond to enquiries or run classes.
        </p>
        <h2>Your rights</h2>
        <p>
          Under Singapore&apos;s Personal Data Protection Act, you may request access to, correction of, or deletion of your personal data, subject to applicable exceptions.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy requests, email <a href="mailto:hello@alphaecons.com">hello@alphaecons.com</a>.
        </p>
      </div>
    </main>
  );
}
