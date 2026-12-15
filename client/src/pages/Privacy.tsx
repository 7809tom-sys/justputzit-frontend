import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { seoTagsFor } from "@shared/seoRoutes";
import { LegalPageLayout, LegalSection, legalList } from "@/components/LegalPageLayout";

// Customer-facing Privacy Policy; keep the provider list and data practices in sync with the app.
// Have privacy counsel review it before entering new markets or adding new data uses.
const EFFECTIVE_DATE = "December 14, 2026";

const TOC = [
  { id: "scope", label: "Scope" },
  { id: "age", label: "Age requirement and children" },
  { id: "collect", label: "Information we collect" },
  { id: "use", label: "How we use information" },
  { id: "ai", label: "AI features and Sally" },
  { id: "share", label: "When we share information" },
  { id: "cookies", label: "Cookies and analytics" },
  { id: "security", label: "How we protect information" },
  { id: "retention", label: "Retention and account deletion" },
  { id: "rights", label: "Your privacy rights" },
  { id: "international", label: "International processing and links" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact", label: "Contact" },
];

export default function Privacy() {
  useSEO(seoTagsFor("/privacy"));

  return (
    <LegalPageLayout
      title="Privacy Policy"
      effectiveDate={EFFECTIVE_DATE}
      toc={TOC}
      intro={
        <p>
          This Privacy Policy explains how Just Putzit handles personal information when you use
          justputzit.com, our installable web app, and related services (the “Service”). It applies to
          visitors, members, and people who contact us. It does not cover third-party websites, venues, event
          organizers, ticket sellers, or other services you reach through links. Please also read our{" "}
          <Link href="/terms" className="text-primary underline underline-offset-2">Terms of Service</Link>{" "}
          and{" "}
          <Link href="/safety" className="text-primary underline underline-offset-2">Safety &amp; Trust</Link>{" "}
          page.
        </p>
      }
    >
      <LegalSection id="scope" title="Scope">
        <p>
          Just Putzit is responsible for the information described in this Privacy Policy. This policy
          explains what we collect, why we collect it, how we use and share it, and the choices available to
          you. If you do not agree with this Privacy Policy, do not use the Service.
        </p>
      </LegalSection>

      <LegalSection id="age" title="Age requirement and children">
        <p>
          Just Putzit is for people 18 years of age or older. We do not knowingly collect personal
          information from anyone under 18. If we learn that an account belongs to someone under 18, or that
          we collected information from a child, we will close the account and delete the information as
          required by law. If you believe a child has used Just Putzit, please contact
          support@justputzit.com.
        </p>
      </LegalSection>

      <LegalSection id="collect" title="Information we collect">
        <p>We collect information in the following categories:</p>
        <ul className={legalList}>
          <li>
            <strong className="font-semibold text-foreground">Account information.</strong> Your name, email
            address, password or sign-in credentials handled through our authentication provider, city and
            state, and any other information you provide when creating or updating your account.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Profile and preferences.</strong> Your display
            name, avatar, bio, photos, gender, birthday or age, interests, connection preferences (such as
            dating, friendship, or Gym Buddy), first-meet comfort, relationship goals, and the answers and
            feedback you give to Sally.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Activity and communications.</strong> Your
            matches, messages (including voice messages where available), event RSVPs, saved events and
            bookmarks, community groups, campus-pool participation, Gym Buddy activity, bookings and
            purchases, reports, support requests, and content you submit for events, groups, or organization
            pages.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Location information.</strong> Your city or ZIP
            code, approximate location derived from your IP address, and—when you grant permission or complete
            a location check—device location and the location associated with a photo you upload. We use
            location to show local events and venues, calculate distances, and confirm that you are in your
            claimed city. If you complete a location check with a photo, we may keep that photo and its
            location as part of your verification record and profile.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Verification and device information.</strong>{" "}
            Verification status, optional passkey credentials if that feature is enabled, IP address, browser
            and device type, pages and features you use, timestamps, security logs, and local storage or
            service-worker data used to keep you signed in and run the installable app.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Payment information.</strong> Payments are
            processed by third-party payment processors such as Stripe. We receive limited transaction
            information, such as purchase status, amount, and payment identifiers, and do not store full
            payment card numbers.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Third-party sign-in.</strong> If you continue
            with Google, Google may share information such as your name, email address, account identifier,
            and profile image, as described on Google’s consent screen.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Public and aggregated information.</strong>
            Information you make public, such as an event or organization page, and aggregated or
            de-identified information we create from Service usage that does not identify you.
          </li>
        </ul>
        <p>
          We collect some information automatically when you use the Service and some directly from you. We
          do not access your device’s contacts unless you choose to use a contact-picker feature to invite
          specific people. We may receive information about you from service providers, such as Google for
          sign-in and Stripe for payments.
        </p>
      </LegalSection>

      <LegalSection id="use" title="How we use information">
        <p>We use the information described above to:</p>
        <ul className={legalList}>
          <li>create, maintain, and secure your account;</li>
          <li>show your profile to other members and enable matches, messages, groups, events, and plans;</li>
          <li>personalize local event, activity, venue, and match recommendations;</li>
          <li>complete bookings and purchases, process payments, and send related confirmations;</li>
          <li>verify your location, prevent fraud and misuse, moderate content, and support member safety;</li>
          <li>respond to support requests, investigate reports, and enforce our Terms of Service;</li>
          <li>send service updates and, where permitted, information about features, events, or offers (you can opt out of marketing messages at any time);</li>
          <li>understand how the Service is used, diagnose problems, and improve features; and</li>
          <li>comply with legal obligations, respond to legal process, and protect the rights, property, and safety of Just Putzit, our members, and others.</li>
        </ul>
        <p>
          Where the law requires a legal basis for processing, we rely on performing our agreement with you,
          our legitimate interests in operating and protecting the Service, your consent (for example, for
          optional device permissions or marketing), and compliance with legal obligations.
        </p>
      </LegalSection>

      <LegalSection id="ai" title="AI features and Sally">
        <p>
          Some features are powered by AI, including Sally, our matchmaking guide. Your prompts, messages,
          interests, preferences, and profile details may be processed by our systems and third-party AI
          providers, such as Google Gemini, to generate responses, compatibility insights, and plan
          suggestions.
        </p>
        <p>
          AI output may be inaccurate or incomplete. Please do not include highly sensitive information—such
          as government identification numbers, financial account numbers, or health information—in free-text
          fields. We may keep records of AI interactions to operate the feature, maintain quality, and
          investigate safety or abuse issues.
        </p>
      </LegalSection>

      <LegalSection id="share" title="When we share information">
        <p>We do not sell your personal information. We may share it as follows:</p>
        <ul className={legalList}>
          <li>
            <strong className="font-semibold text-foreground">With other members and visitors.</strong> Your
            profile, public posts, and messages are shared as needed for features you use. Your email address,
            password, payment details, and account settings are not shown to other members. We may show a
            city or distance rather than your precise location.
          </li>
          <li>
            <strong className="font-semibold text-foreground">With service providers.</strong> Vendors that
            help us host and operate the Service—such as Vercel (hosting), Railway and our database provider
            (API and data hosting), Supabase (authentication and file storage), Stripe (payments), Resend
            (email delivery), MapTiler and OpenStreetMap/Nominatim (maps and place search), ipapi.co
            (approximate location), Google (sign-in, Gemini, and fonts), and Umami if analytics is enabled—may
            process information for us. We require providers to protect it and use it only for the services
            they provide to us.
          </li>
          <li>
            <strong className="font-semibold text-foreground">With venues, organizers, and booking partners.</strong>{" "}
            If you book an activity or reserve a listing, we may share the information needed to process and
            honor that booking with the venue, organizer, or payment processor, as described in that flow.
            Their own privacy practices may also apply.
          </li>
          <li>
            <strong className="font-semibold text-foreground">With sponsors and advertisers.</strong> We may
            provide aggregate, de-identified insights—such as approximate age bands or interest categories
            with minimum group sizes so individuals cannot reasonably be identified. We do not give sponsors
            member names, profiles, messages, or precise locations.
          </li>
          <li>
            <strong className="font-semibold text-foreground">For legal, safety, and security reasons.</strong>{" "}
            We may access, preserve, or disclose information if we believe it is necessary to comply with law
            or legal process, investigate or address fraud, abuse, or safety concerns, enforce our Terms, or
            protect the rights, property, or safety of Just Putzit, our members, or others.
          </li>
          <li>
            <strong className="font-semibold text-foreground">In a business change.</strong> If Just Putzit is
            involved in a merger, acquisition, financing, reorganization, insolvency, or sale of assets,
            information may be transferred as part of that transaction, subject to this Privacy Policy or a
            successor policy. We will provide notice where required by law.
          </li>
        </ul>
        <p>
          We do not share your personal information with third parties for their own cross-context behavioral
          advertising, and we do not use precise location or private message content for advertising.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="Cookies, local storage, and analytics">
        <p>
          We use cookies and similar technologies, including browser local storage and a service worker, to
          keep you signed in, remember preferences, protect your account, and make the installable app work.
          These technologies are essential to the Service. We may also use privacy-focused analytics, such as
          Umami, to understand aggregate usage and improve the Service; our analytics setup does not use
          third-party advertising trackers.
        </p>
        <p>
          You can control cookies and local storage through your browser settings. Clearing them may sign you
          out or remove preferences. We do not currently respond to browser Do Not Track signals. You can
          also manage device permissions—such as location, camera, or photos—in your device or browser
          settings; some features may not work without them.
        </p>
      </LegalSection>

      <LegalSection id="security" title="How we protect information">
        <p>
          We use administrative, technical, and physical safeguards designed to protect personal information,
          including encrypted connections and access controls. No method of transmission or storage is
          completely secure, and we cannot guarantee that unauthorized access will never occur. If you
          believe your account or information has been compromised, contact us promptly at
          support@justputzit.com. We will provide notices required by applicable law.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="Retention and account deletion">
        <p>
          We keep personal information while your account is active and as needed to provide the Service,
          maintain safety, prevent fraud, resolve disputes, and meet legal, tax, and accounting obligations.
          If you ask us to close your account, we will deactivate or delete it and associated information
          from our active systems, subject to these retention needs.
        </p>
        <p>
          Some information may remain in backups for a limited period, in security and moderation records, in
          transaction records, or because another member already saw or copied it. To request account closure
          or deletion, email support@justputzit.com.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="Your privacy rights and choices">
        <p>Depending on where you live, you may have the right to:</p>
        <ul className={legalList}>
          <li>request access to the personal information we hold about you;</li>
          <li>ask us to correct inaccurate information or update your profile directly in the app;</li>
          <li>ask us to delete your account or certain information;</li>
          <li>request a portable copy of information you gave us;</li>
          <li>object to or request that we restrict certain processing;</li>
          <li>withdraw consent for optional processing, such as location access or marketing emails; and</li>
          <li>not be discriminated against for exercising your privacy rights.</li>
        </ul>
        <p>
          To make a request, contact support@justputzit.com. We may need to verify your identity before
          completing a request. You may also use an authorized agent where the law allows; we may ask for
          proof of authorization.
        </p>
        <p>
          <strong className="font-semibold text-foreground">California residents.</strong> If you are a
          California resident, you may have rights under the California Consumer Privacy Act (as amended by
          the CPRA), including the right to know, delete, correct, and obtain a copy of personal information,
          and to opt out of sale or sharing. We do not sell personal information or share it for cross-context
          behavioral advertising. You may designate an authorized agent and you will not be discriminated
          against for exercising these rights.
        </p>
        <p>
          <strong className="font-semibold text-foreground">Other regions.</strong> If the laws of your state
          or country give you additional rights—such as a right to appeal a denied request or to complain to
          your local data protection authority—you can contact us at support@justputzit.com to exercise them.
        </p>
      </LegalSection>

      <LegalSection id="international" title="International processing and third-party links">
        <p>
          Just Putzit is operated in the United States, and our service providers may process information in
          the United States and other countries. By using the Service, you understand that information may be
          processed in locations where privacy laws may differ from those where you live. Where required by
          law, we use appropriate safeguards for cross-border transfers.
        </p>
        <p>
          The Service contains links to third-party websites, maps, ticket sellers, venues, event organizers,
          and other services. Their privacy practices are governed by their own policies. We are not
          responsible for the privacy practices of those third parties.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="Changes to this policy">
        <p>
          We may update this Privacy Policy from time to time. When we make material changes, we will post
          the updated policy with a new effective date and provide additional notice where appropriate. Please
          review this page periodically. If you continue to use the Service after an updated policy takes
          effect, you accept the updated policy.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact">
        <p>For privacy questions or requests, please contact us:</p>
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
