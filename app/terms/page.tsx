import Link from "next/link";

export const metadata = {
  title: "Terms | AlphaEcons",
  description: "Terms of use for AlphaEcons enquiries and consultations.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="container legal">
        <Link href="/" className="btn btn-ghost">
          Back to site
        </Link>
        <span className="eyebrow">Terms</span>
        <h1>Terms of Use</h1>
        <p>
          These placeholder terms are provided for launch readiness and should be reviewed before accepting paid bookings.
        </p>
        <h2>Enquiries and consultations</h2>
        <p>
          Submitting the form requests a free consultation. It does not create a paid tutoring contract or guarantee class availability.
        </p>
        <h2>Academic outcomes</h2>
        <p>
          AlphaEcons provides tuition, feedback, and exam preparation support. Grades depend on each student&apos;s effort, attendance, school context, and examination conditions.
        </p>
        <h2>Lesson arrangements</h2>
        <p>
          Class format, schedule, fees, cancellation terms, and materials should be confirmed in writing before paid lessons begin.
        </p>
        <h2>Website use</h2>
        <p>
          You may not misuse the website, interfere with the signup form, or submit false or abusive enquiries.
        </p>
        <h2>Contact</h2>
        <p>
          For terms or booking questions, email <a href="mailto:hello@alphaecons.com">hello@alphaecons.com</a>.
        </p>
      </div>
    </main>
  );
}
