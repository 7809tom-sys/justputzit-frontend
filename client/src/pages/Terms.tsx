import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { seoTagsFor } from "@shared/seoRoutes";
import { LegalPageLayout, LegalSection, legalList } from "@/components/LegalPageLayout";

// Customer-facing Terms; keep in sync with the product and the Privacy Policy. The wording is not a
// substitute for advice from a Wisconsin-licensed attorney, especially for liability and payment terms.
const EFFECTIVE_DATE = "December 14, 2026";

const TOC = [
  { id: "acceptance", label: "Acceptance" },
  { id: "eligibility", label: "Eligibility and accounts" },
  { id: "what-is", label: "What Just Putzit is" },
  { id: "safety", label: "Safety and meeting in person" },
  { id: "conduct", label: "User conduct" },
  { id: "content", label: "Your content" },
  { id: "ai", label: "AI features and Sally" },
  { id: "third-parties", label: "Events and third parties" },
  { id: "payments", label: "Bookings and payments" },
  { id: "organizations", label: "Organization pages and invites" },
  { id: "reports", label: "Reports and enforcement" },
  { id: "removal", label: "Account removal" },
  { id: "changes", label: "Service and terms changes" },
  { id: "disclaimers", label: "Disclaimers" },
  { id: "liability", label: "Limitation of liability" },
  { id: "indemnity", label: "Indemnity" },
  { id: "law", label: "Governing law" },
  { id: "contact", label: "Contact" },
];

export default function Terms() {
  useSEO(seoTagsFor("/terms"));

  return (
    <LegalPageLayout
      title="Terms of Service"
      effectiveDate={EFFECTIVE_DATE}
      toc={TOC}
      intro={
        <p>
          These Terms describe the rules for using Just Putzit, including the website, the installable web app,
          and related services. Please read them together with our{" "}
          <Link href="/privacy" className="text-primary underline underline-offset-2">Privacy Policy</Link>{" "}
          and{" "}
          <Link href="/safety" className="text-primary underline underline-offset-2">Safety &amp; Trust</Link>{" "}
          page.
        </p>
      }
    >
      <LegalSection id="acceptance" title="Acceptance">
        <p>
          These Terms of Service (these “Terms”) are an agreement between you and Just Putzit (“Just Putzit,”
          “we,” “us,” or “our”) covering justputzit.com, our installable web app, and related services
          (together, the “Service”). By creating an account, accessing, or using the Service, you agree to
          these Terms and acknowledge our Privacy Policy. If you do not agree, do not use the Service. If you
          use the Service on behalf of an organization, you confirm that you are authorized to bind it.
        </p>
      </LegalSection>

      <LegalSection id="eligibility" title="Eligibility and your account">
        <p>
          Just Putzit is only for people who are 18 years of age or older and can form a binding contract. By
          using the Service, you confirm that you meet these requirements and are not barred from using the
          Service by law. You agree to provide accurate, current information and keep it up to date.
        </p>
        <p>
          You are responsible for your account credentials and any passkey you register. Do not share them, and
          tell us promptly at{" "}
          <a href="mailto:support@justputzit.com" className="text-primary underline underline-offset-2">support@justputzit.com</a>{" "}
          if you believe your account has been accessed without permission.
        </p>
        <p>
          We may ask you to complete a location check or other verification, and some features may be
          unavailable until you do. A verification step confirms only the limited information described when
          you complete it; it is not a guarantee of anyone’s identity, intentions, or safety. We may refuse,
          suspend, or remove an account, or restrict features, as described in these Terms.
        </p>
      </LegalSection>

      <LegalSection id="what-is" title="What Just Putzit is">
        <p>
          Just Putzit helps adults discover local people, events, places, and plans. Features may include
          AI-assisted matchmaking, messaging, public events and activities, community groups, campus pools,
          Gym Buddy, and optional bookings or sponsored listings. We may add, change, or remove features over
          time.
        </p>
        <p>
          Just Putzit is not a venue, event organizer, payment escrow, background-check service, or emergency
          service. We do not conduct criminal background checks. We do not guarantee that a member is who they
          claim to be, that a match will respond, or that an event, venue, or listing is accurate, available,
          or suitable for you. You are responsible for evaluating people, places, and plans before acting on
          them.
        </p>
      </LegalSection>

      <LegalSection id="safety" title="Safety and meeting in person">
        <p>
          Your safety matters. Use the in-app connection settings, report, and block tools, and trust your
          judgment. When meeting someone, meet in a public place, tell a trusted person where you are going
          and when you expect to return, arrange your own transportation, and leave if you feel uncomfortable.
          Never share financial account details, passwords, verification codes, or other sensitive information
          with another member.
        </p>
        <p>
          In-app reports are for moderation review and are not an emergency response channel. If you are in
          immediate danger, contact local emergency services first. Read our{" "}
          <Link href="/safety" className="text-primary underline underline-offset-2">Safety &amp; Trust</Link>{" "}
          page for more about the controls available to you.
        </p>
      </LegalSection>

      <LegalSection id="conduct" title="User conduct">
        <p>You agree to use Just Putzit lawfully and respectfully. You will not:</p>
        <ul className={legalList}>
          <li>harass, threaten, stalk, intimidate, or harm another person;</li>
          <li>impersonate someone else, misrepresent an organization you do not represent, or use another person’s photos or information without permission;</li>
          <li>post illegal, hateful, exploitative, or non-consensual content;</li>
          <li>solicit money, run scams, spam members, or use bots, scraping, or other automated means to access or collect data from the Service;</li>
          <li>collect, sell, or share other members’ information or use it for marketing;</li>
          <li>attempt to access an account, admin tool, private record, or system you are not authorized to use, or interfere with the security or operation of the Service;</li>
          <li>create another account to evade a suspension or removal, or help someone else do so; or</li>
          <li>arrange a meeting with someone under 18, or violate the rules of a venue, event, or booking you attend through the Service.</li>
        </ul>
        <p>
          You also agree to follow the rules and instructions of any venue, event organizer, or booking
          provider you find through the Service.
        </p>
      </LegalSection>

      <LegalSection id="content" title="Your content">
        <p>
          You retain ownership of the text, photos, voice messages, and other content you submit to the
          Service (“Your Content”). You grant Just Putzit a worldwide, non-exclusive, royalty-free license to
          host, store, reproduce, format, display, and distribute Your Content as needed to operate and
          provide the Service and the features you choose to use—for example, showing your profile to other
          members or displaying an event you submit.
        </p>
        <p>
          This license ends when you delete Your Content or close your account, except for copies already
          shared with others, backup or archival copies, and records we must keep for legal, safety, or
          security reasons. You confirm that you have the rights needed to grant this license. Content you
          post publicly—such as a public event or organization page—may be viewed by anyone, including
          through search engines.
        </p>
      </LegalSection>

      <LegalSection id="ai" title="AI features and Sally">
        <p>
          Some features are powered by AI, including Sally, our matchmaking guide. Sally is not a human
          member or a Just Putzit employee. When you use these features, your prompts, messages, profile
          details, interests, and preferences may be processed by our systems and third-party AI providers to
          generate responses, compatibility insights, and plan suggestions.
        </p>
        <p>
          AI output may be inaccurate, incomplete, or unexpected. Do not rely on it for legal, medical,
          financial, safety, or other professional advice, and do not share highly sensitive information—such
          as government identification numbers, financial account numbers, or health information—in free-text
          fields. Safety and moderation features may combine automated signals with human review. You remain
          responsible for your decisions and for the plans you make.
        </p>
      </LegalSection>

      <LegalSection id="third-parties" title="Events, venues, and third-party services">
        <p>
          Event listings, venue details, maps, ticket links, calendars, and other content may come from
          third-party sources, public feeds, organizers, or other members. They may be incomplete, outdated,
          or inaccurate. We do not control third-party venues, organizers, ticket sellers, or websites, and we
          are not responsible for their acts, omissions, or content. Their own terms and privacy policies
          apply.
        </p>
        <p>
          Before attending an event or visiting a venue, confirm the date, time, location, cost, age
          requirements, accessibility, and availability with the official source. Ticket and reservation links
          may take you to a separate third-party service.
        </p>
      </LegalSection>

      <LegalSection id="payments" title="Bookings, payments, and sponsored placements">
        <p>
          Some features may require payment, such as booking a marketplace activity or purchasing a sponsored
          placement. Prices, fees, taxes, and other material terms will be shown before you complete checkout.
          Payments are processed by third-party payment processors such as Stripe. We do not store full
          payment card numbers.
        </p>
        <p>
          Unless the checkout states otherwise, charges are one-time. Cancellation and rescheduling of a
          booking may be subject to the rules shown when you book and the venue’s or organizer’s own terms.
          Sponsored listings are clearly labeled; sponsorship does not guarantee attendance, matches, or
          results. Refunds are available where required by law or where the listing or checkout says so. If
          you believe you were charged in error, contact support@justputzit.com.
        </p>
      </LegalSection>

      <LegalSection id="organizations" title="Organization pages and invites">
        <p>
          A congregation, club, nonprofit, or other organization may request a page. A page becomes active
          only after the organization’s email is verified and a Just Putzit administrator approves the claim.
          Invite links do not enroll anyone automatically; a member opts in only by choosing to join.
          Organizers can see aggregate community totals, such as how many people opted in, but they cannot
          see member names, profiles, messages, bookings, or real-time locations. Public events submitted by
          an organizer stay unpublished until an administrator approves them.
        </p>
        <p>
          Organization contacts must have authority to act for the organization, keep their information
          accurate, and promptly tell us if that authority changes. We may remove a page or claim if
          verification fails or a dispute arises.
        </p>
      </LegalSection>

      <LegalSection id="reports" title="Reports, blocking, and enforcement">
        <p>
          Use the in-app report and block tools if something feels wrong. Blocking ends the connection in both
          directions and prevents the blocked member from contacting or matching with you through the Service;
          it does not erase what that person already saw or copied. Reports are routed to our moderation
          process and are not shared with the reported member.
        </p>
        <p>
          We may review content and reports, remove content, limit visibility, restrict features, or suspend
          or remove accounts when we believe it is appropriate to protect members, enforce these Terms, or
          comply with law. We may preserve and disclose information as described in our Privacy Policy. We
          are not obligated to monitor every post, message, profile, or event, and we may not act on every
          report.
        </p>
      </LegalSection>

      <LegalSection id="removal" title="Account removal">
        <p>
          You may ask us to close your account by emailing support@justputzit.com. We may suspend or remove an
          account that breaks these Terms, creates a safety risk, or is used by someone who is not allowed to
          use the Service. Removing an account does not by itself delete records we must keep for safety,
          security, legal, or payment reasons, and it does not delete content another member already saw or
          copied.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Service availability and changes to these terms">
        <p>
          We may add, change, suspend, or discontinue all or part of the Service, including features that are
          labeled as new, beta, or experimental. We do not guarantee that the Service will always be
          available, uninterrupted, or error-free.
        </p>
        <p>
          We may update these Terms from time to time. When we make material changes, we will post the
          updated Terms with a new effective date and provide additional notice where appropriate. Changes
          take effect when posted unless the updated Terms say otherwise. If you continue to use the Service
          after changes take effect, you accept the updated Terms. If you do not agree, stop using the
          Service.
        </p>
      </LegalSection>

      <LegalSection id="disclaimers" title="Disclaimers">
        <p>
          To the fullest extent permitted by law, the Service is provided “as is” and “as available,” without
          warranties of any kind, express or implied, including warranties of merchantability, fitness for a
          particular purpose, title, non-infringement, accuracy, availability, or uninterrupted or
          error-free operation. We do not warrant the conduct of members, venues, organizers, or other third
          parties, or that any match, event, booking, or plan will be available or meet your expectations.
          Some jurisdictions do not allow certain disclaimers, so some of the above may not apply to you.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="Limitation of liability">
        <p>
          Just Putzit is provided as available. We do not promise uninterrupted service, a particular match,
          or the conduct of any member, venue, gym, or organization. To the fullest extent allowed by law,
          Just Putzit and its owner and operators are not liable for indirect, incidental, special,
          consequential, exemplary, or punitive damages, or for loss of profits, data, goodwill, or
          opportunities, arising out of or related to your use of the Service. We are not liable for
          injuries, losses, or disputes that arise from a meetup, event, venue, booking, or third-party place
          you choose to visit or use. Nothing in these Terms limits liability that Wisconsin law does not
          allow us to limit.
        </p>
      </LegalSection>

      <LegalSection id="indemnity" title="Indemnity">
        <p>
          To the extent permitted by law, you agree to defend, indemnify, and hold harmless Just Putzit and its
          owner and operators from and against third-party claims, damages, liabilities, and expenses
          (including reasonable attorneys’ fees) arising out of your breach of these Terms, your misuse of
          the Service, Your Content, or your violation of law or the rights of another person, except to the
          extent caused by our own negligence or willful misconduct.
        </p>
      </LegalSection>

      <LegalSection id="law" title="Governing law">
        <p>
          These Terms are governed by the laws of the State of Wisconsin, without regard to conflict-of-law
          rules. Courts located in Wisconsin are the venue for disputes about these Terms, except where
          applicable law requires otherwise.
        </p>
        <p>
          Before filing a claim, you agree to contact us at support@justputzit.com and make a good-faith
          effort to resolve the dispute informally. Nothing in these Terms prevents either party from seeking
          injunctive relief, using small claims court where available, or contacting a government agency.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact">
        <p>Questions about these Terms can be sent to:</p>
        <div className="mt-3 rounded-xl border border-border bg-muted/50 p-4">
          <p className="font-semibold text-foreground">Just Putzit</p>
          <p className="text-muted-foreground">
            Email:{" "}
            <a href="mailto:support@justputzit.com" className="text-primary underline underline-offset-2">support@justputzit.com</a>
          </p>
          <p className="text-muted-foreground">
            Phone: <a href="tel:+12622213103" className="text-primary underline underline-offset-2">(262) 221-3103</a>
          </p>
          <p className="text-muted-foreground">Website: www.justputzit.com</p>
        </div>
      </LegalSection>
    </LegalPageLayout>
  );
}
