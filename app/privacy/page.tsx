import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Keowee Market & Creamery collects, uses and protects your information.",
};

// Matches what the site actually does today (forms, pickup bag in the browser, no analytics or ad trackers).
// TODO(owner): attorney review before launch; update if analytics or payments are added.
export default function PrivacyPage() {
  return (
    <LegalPage label="Privacy" title="Privacy Policy" updated="October 23, 2026">
      <p>
        Keowee Market &amp; Creamery (&quot;we&quot;, &quot;us&quot;) runs this website and our store at {site.street}, {site.city},{" "}
        {site.region} {site.postal}. This policy explains what we collect, why, and the choices you have.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Pickup orders:</strong> your name, phone, email, pickup day and time, the items you choose and any notes.
        </li>
        <li>
          <strong>Catering requests and supplier applications:</strong> the contact and business details you type into those forms.
        </li>
        <li>
          <strong>Basic technical data:</strong> like any website, our hosting provider receives your IP address and browser type
          when you visit. We use this to keep the site running and to stop spam.
        </li>
      </ul>
      <p>
        Your pickup bag is saved in your own browser (local storage) so it&apos;s still there if you come back. It isn&apos;t sent
        to us until you place the order. We don&apos;t use advertising trackers or sell data.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To prepare your pickup order and contact you about it.</li>
        <li>To reply to catering requests and supplier applications.</li>
        <li>To protect the site from abuse.</li>
      </ul>

      <h2>Who helps us</h2>
      <p>
        We use a small number of service providers to run the site: website hosting and email delivery for form
        notifications. They may only use your information to provide that service to us.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Order and form details are kept as long as needed to serve you and for normal business records.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          Email <a href={`mailto:${site.email}`}>{site.email}</a> to ask what we have about you, or to correct or delete it.
        </li>
      </ul>

      <h2>Children</h2>
      <p>This site isn&apos;t meant for children under 13, and we don&apos;t knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>If we change this policy we&apos;ll update the date at the top of this page.</p>

      <h2>Contact</h2>
      <p>
        Keowee Market &amp; Creamery, {site.street}, {site.city}, {site.region} {site.postal} ·{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
    </LegalPage>
  );
}
