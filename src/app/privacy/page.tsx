import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy · clupai" },
  description:
    "How clupai, a software company in Melbourne, collects, uses and protects personal information, on this site and in client projects. Written to follow the Australian Privacy Principles.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "26 December 2026";

// Every claim here was checked against the code or a recorded decision on 26 Dec 2026.
// Change this page in the same commit as anything that changes what the site collects or who receives it.
// Text that follows a closing tag and contains an entity (&rsquo;) loses its leading space when built,
// so those spots end the tag's line with {" "}.
const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: (
      <>
        <p>
          This site, <strong>clupai.com</strong>, is operated by Samridh Limbu
          trading as clupai (<strong>&ldquo;clupai&rdquo;</strong>,{" "}
          <strong>&ldquo;we&rdquo;</strong>, <strong>&ldquo;us&rdquo;</strong>{" "}
          or <strong>&ldquo;our&rdquo;</strong>), a software company based in
          Melbourne, Australia.
        </p>
        <ul>
          <li>
            <strong>ABN:</strong> 56 228 849 452
          </li>
          <li>
            <strong>Location:</strong> Melbourne, Victoria, Australia
          </li>
          <li>
            <strong>Contact:</strong>{" "}
            <a href="mailto:hello@clupai.com">hello@clupai.com</a>
          </li>
        </ul>
        <p>
          We&rsquo;re a small business, so parts of the Privacy Act 1988 (Cth)
          may not strictly apply to us. We&rsquo;ve chosen to handle personal
          information in line with the Australian Privacy Principles (APPs)
          anyway. This policy explains what we collect, why, who sees it and the
          choices you have.
        </p>
      </>
    ),
  },
  {
    id: "what-this-covers",
    heading: "What this policy covers",
    body: (
      <>
        <p>It applies when:</p>
        <ul>
          <li>
            you visit clupai.com, take the Build Risk Check, book a call or
            email us;
          </li>
          <li>you&rsquo;re a client of ours, or you work for one;</li>
          <li>
            your information is inside a system we build or work on for a
            client;
          </li>
          <li>you work with us as a contractor.</li>
        </ul>
        <p>
          The products we link to from our{" "}
          <Link href="/products">products page</Link>{" "}
          run on their own sites. This policy doesn&rsquo;t cover them. If you
          work with us through Upwork, Upwork&rsquo;s own privacy policy covers
          what happens on its platform.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    heading: "Information we collect",
    body: (
      <>
        <p>
          You choose what to give us. The check asks for a name and an email
          address before it shows your result, and we need both to email it to
          you or to book a call.
        </p>
        <h3>The Build Risk Check</h3>
        <p>
          The check asks what you&rsquo;re building, how far along it is,
          who&rsquo;s building it, whether you have a fixed price and date, what
          a three-month delay would mean, who is waiting for it, who decides and
          what you&rsquo;ve set aside for it. To send your result we ask for
          your name and email address, and a mobile number if you want to give
          one. If you arrived from the idea toy at <a href="/play">/play</a>,
          the one-line idea you made there comes with it, and you can edit or
          clear it before you send.
        </p>
        <p>
          The check works out your score, and whether it offers you a call,
          automatically from your answers. Whatever it says, you can email us
          instead.
        </p>
        <p>
          Your answers are also held in a code in the address of your result
          page, so anyone you share that link with can see the result.
        </p>
        <h3>Bookings</h3>
        <p>
          When you book a call, we and our scheduling provider collect your
          name, your email address and the time you chose, along with the
          project type and budget range from your check. A mobile number is
          optional, and we don&rsquo;t pass it to the scheduling provider.
        </p>
        <h3>Emails and calls</h3>
        <p>
          We keep the emails you send us and may take notes on a call. We
          don&rsquo;t record calls without asking you first.
        </p>
        <h3>Clients and contractors</h3>
        <p>
          If you become a client, we hold what we need to work with you and
          invoice you: names and contact details, business details such as an
          ABN and billing address, the agreement, and records of invoices and
          payments. For contractors we hold contact details, an ABN, invoices
          and the bank details needed to pay them. We don&rsquo;t see or store
          card numbers.
        </p>
        <h3>Information collected automatically</h3>
        <p>
          When you visit the site, we and our analytics providers collect
          standard technical information: pages viewed, the page that referred
          you, your approximate location worked out from your IP address, and
          your device and browser type. They also receive the address of each
          page you view. The address of a result page includes the code for
          your answers, and a link from the idea toy includes the idea text, so
          those providers can receive them too. We don&rsquo;t put your name or
          contact details in a page address that reaches them. Google Analytics,
          and the Meta pixel if we turn it on, receive none of this once you say
          no to them. In the places where we ask first, they receive none of it
          until you say yes. See{" "}
          <a href="#cookies-analytics">Cookies and analytics</a>.
        </p>
        <p>
          When you submit a form, we use your IP address for a short time to
          limit repeat submissions. The Build Risk Check also runs a bot test,
          Cloudflare Turnstile, which looks at your IP address and signals from
          your browser.
        </p>
        <h3>Saved in your browser</h3>
        <p>
          The check saves your progress in your browser so you can pick up where
          you left off. Once you send it, the name, email address and mobile
          number you entered are kept for that browser tab so the booking form
          arrives filled in. For that tab we also keep the idea from the toy and
          whether you closed the check prompt. Your cookie choice is kept in
          your browser too, so it carries over to your next visit. Clearing the
          site&rsquo;s data in your browser removes all of it.
        </p>
        <p>
          If the check offers you a call, the link in your results email carries
          your name and email address, so the booking form is filled in when you
          open it. They sit in a part of the link that browsers don&rsquo;t send
          to a server. Anyone you forward that email or link to will see them.
        </p>
        <h3>From other sources</h3>
        <p>
          If we meet through Upwork, we see your Upwork profile, your job post
          and our messages there. Someone may refer you to us. We may also hold
          business contact details taken from public sources, such as a
          business&rsquo;s listing or its own website, for example to prepare
          for a conversation with you. We don&rsquo;t buy contact lists.
        </p>
        <h3>Sensitive information</h3>
        <p>
          We don&rsquo;t ask for sensitive information, such as health details,
          and we ask you not to send it through our forms. If a project involves
          it, we agree in writing how it will be handled before we touch it.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    heading: "How we use your information",
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>prepare and send your Build Risk Check result;</li>
          <li>respond to your enquiry and prepare for your call;</li>
          <li>scope, quote, deliver and support the work you engage us for;</li>
          <li>invoice you, get paid and pay the people who work with us;</li>
          <li>
            send confirmation and transactional emails relating to your enquiry,
            booking or project;
          </li>
          <li>operate, improve and secure the site;</li>
          <li>measure how our site, our content and our ads perform;</li>
          <li>
            keep records and meet our legal, tax and regulatory obligations.
          </li>
        </ul>
        <p>
          We do not sell your personal information, and we do not use it for
          purposes unrelated to those above without telling you first.
        </p>
      </>
    ),
  },
  {
    id: "client-project-data",
    heading: "Client project data",
    body: (
      <>
        <p>
          When we build or work on software for a client, the data in it belongs
          to the client. That data can include personal information about the
          client&rsquo;s own customers or staff. We handle it for the client, on
          their instructions, and only to do that client&rsquo;s project. If you
          are a customer or staff member of one of our clients, ask them first
          about your information. We will help them respond.
        </p>
        <p>These are the rules we work by:</p>
        <ul>
          <li>
            <strong>Least access.</strong> We ask for, and use, only the data
            and access the job needs.
          </li>
          <li>
            <strong>Your accounts first.</strong>{" "}
            Wherever possible the data stays in the client&rsquo;s own accounts,
            such as their hosting, code repository and file storage. Client data
            goes on one of our devices only if the device is encrypted and
            approved for that job.
          </li>
          <li>
            <strong>No secrets in code.</strong> Passwords, keys and access
            tokens are never saved in a code repository.
          </li>
          <li>
            <strong>AI tools.</strong>{" "}
            We put client data or confidential code into an AI tool only where
            the project agreement allows it. Where it does and names no tool, we
            use only tools from Anthropic, OpenAI or Google, set so the provider
            doesn&rsquo;t train its models on that data. Anything else is agreed
            in writing first.
          </li>
          <li>
            <strong>Who works on it.</strong> Anyone who works on a project with
            us signs confidentiality and data handling terms before they see
            anything. Nobody else is brought onto a job unless we have approved
            that person in writing for that job.
          </li>
          <li>
            <strong>When the project ends.</strong> We return or securely delete
            our copies of client data and confirm it in writing. We keep the
            records we must keep by law, such as agreements and invoices.
          </li>
          <li>
            <strong>If something goes wrong.</strong> If we learn that client
            data has been lost, leaked or misused, we tell the client as soon as
            we can.
          </li>
        </ul>
        <p>
          If you have your own data processing agreement, we will work under it.
          We show client work in our portfolio only where the client has agreed
          or the work is already public, and without client data or confidential
          information.
        </p>
      </>
    ),
  },
  {
    id: "marketing",
    heading: "Marketing messages",
    body: (
      <p>
        Our marketing is what we publish and the ads we run. We don&rsquo;t send
        cold marketing emails. We reply by email to the enquiry you sent us, and
        we may call you if you gave us a phone number. We do not add you to a
        marketing list without your consent, and any marketing email we send
        carries an unsubscribe link that we honour. We do not send marketing
        text messages.
      </p>
    ),
  },
  {
    id: "cookies-analytics",
    heading: "Cookies and analytics",
    body: (
      <>
        <p>
          We measure traffic and site speed with Vercel Analytics and Vercel
          Speed Insights. They run on every visit and don&rsquo;t use cookies.
        </p>
        <p>
          Google Analytics sets cookies. Whether we ask before it loads depends
          on where you visit from.
        </p>
        <ul>
          <li>
            <strong>
              The European Union, the European Economic Area, the United Kingdom
              and Switzerland:
            </strong>{" "}
            we ask first. Google Analytics loads only if you say yes. If you say
            no, or don&rsquo;t answer, it stays off.
          </li>
          <li>
            <strong>Everywhere else:</strong> we don&rsquo;t ask. Google
            Analytics is on unless you turn it off with the Cookies link at the
            bottom of this page.
          </li>
        </ul>
        <p>
          To tell which applies, the site looks up the country your IP address
          points to when you arrive without a saved choice. Our host, Vercel,
          works that out. We use it only for this and don&rsquo;t store it. If
          we can&rsquo;t tell where you are, we ask.
        </p>
        <p>
          The site works the same either way. When Google Analytics is on, it
          shows us which pages get read and what gets used on them, such as
          scrolling down a page or following a link to another site. We also
          tell it when a check is finished or a call is booked, without your
          name or contact details.
        </p>
        <p>
          We keep your choice in your browser, and it lasts about six months.
          When a yes runs out in a place where we ask first, we ask again. When
          a no runs out, we ask again wherever you are, and Google Analytics
          stays off until you answer. If your browser clears the site&rsquo;s
          data, we no longer know your choice and start again as for a first
          visit. You can change your choice at any time with the Cookies link at
          the bottom of this page. If you switch to no, we delete the cookies
          these tools set for this site.
        </p>
        <p>
          If we run ads on Meta, we turn on the Meta pixel to measure them. It
          follows the same rules as Google Analytics, and a no covers both.
          Where we ask first, a yes given before the pixel was added
          doesn&rsquo;t count for it, so we ask again. The pixel sets its own
          cookie and tells Meta when someone
          visits the site, finishes the check or books a call, along with the
          address of the page, so Meta can match that to people who saw our ads.
          We don&rsquo;t send it your name, email address or phone number. You
          can also manage this in your{" "}
          <a
            href="https://www.facebook.com/adpreferences"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meta ad settings
          </a>
          .
        </p>
        <p>
          You can also block or delete cookies in your browser settings, and
          Google offers the{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Analytics Opt-out Browser Add-on
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "who-we-share-with",
    heading: "Who we share it with",
    body: (
      <>
        <p>
          We share personal information only with the people and service
          providers that help us run the business and the site. They currently
          include:
        </p>
        <ul>
          <li>
            <strong>Vercel:</strong> website hosting, analytics, performance
            monitoring, and the country lookup for the cookie question;
          </li>
          <li>
            <strong>Google:</strong> site usage measurement (Google Analytics),
            and the calendar invite and video call for a booked call (Google
            Calendar and Google Meet);
          </li>
          <li>
            <strong>Resend and Hostinger:</strong> sending our transactional
            emails and hosting our mailbox;
          </li>
          <li>
            <strong>Cal.com:</strong> call scheduling and bookings;
          </li>
          <li>
            <strong>Upstash and Cloudflare Turnstile:</strong> rate limiting and
            abuse protection on our forms;
          </li>
          <li>
            <strong>Telegram:</strong> an instant alert to our team when a check
            or booking comes in, with the details you submitted;
          </li>
          <li>
            <strong>Meta:</strong>{" "}
            measuring our ads, if we&rsquo;re running them;
          </li>
          <li>
            <strong>Notion and GitHub:</strong> project notes, documents and
            code;
          </li>
          <li>
            <strong>Upwork:</strong> contracts, messages and payments for
            clients we work with there;
          </li>
          <li>
            <strong>Wise and Stripe:</strong> invoices and payments. Stripe only
            if we send you a card payment link;
          </li>
          <li>
            <strong>AI providers such as Anthropic, OpenAI and Google:</strong> tools we
            use in our day-to-day work, like drafting and coding. Client data
            goes to them only as set out under{" "}
            <a href="#client-project-data">Client project data</a>;
          </li>
          <li>
            <strong>Contractors:</strong> people who work on a project with us,
            under written confidentiality terms;
          </li>
          <li>
            <strong>Advisers:</strong> our accountant, lawyer or insurer, where
            they need it to do their work.
          </li>
        </ul>
        <p>
          Some of these providers, such as Google and Meta, also use what they
          collect for their own purposes, under their own privacy policies.
        </p>
        <p>
          We may also disclose information where required by law, to protect our
          rights, or as part of a sale or restructure of the business, including
          if we move the business into a company. We do not sell your
          information to third parties.
        </p>
      </>
    ),
  },
  {
    id: "overseas",
    heading: "Overseas disclosure",
    body: (
      <p>
        Most of the providers listed above store or process information on
        servers outside Australia, mainly in the United States and Europe, and
        in some cases in other countries where they run their systems. Where
        this happens, we take reasonable steps to ensure your information is
        handled in line with this policy and applicable privacy law. The rights
        in this policy apply wherever you live. If your local law gives you
        more, for example in the EU or the UK, say so in your email and we will
        handle your request under it.
      </p>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep it",
    body: (
      <>
        <p>
          We keep personal information only for as long as we need it for the
          purpose it was collected, or for as long as the law requires us to.
        </p>
        <ul>
          <li>
            <strong>Enquiries and check results:</strong>{" "}
            while we&rsquo;re in conversation and for a reasonable time after, in
            case you come back. Ask and we&rsquo;ll delete them sooner.
          </li>
          <li>
            <strong>Agreements, invoices and payment records:</strong> at least
            five years, for tax law.
          </li>
          <li>
            <strong>Client project data:</strong> returned or deleted when the
            project ends, as set out above.
          </li>
          <li>
            <strong>IP addresses used to limit form submissions:</strong> a few
            hours.
          </li>
          <li>
            <strong>Consent and opt-out records:</strong> kept so we can
            continue to honour your choices.
          </li>
        </ul>
        <p>
          When information is no longer needed, we take reasonable steps to
          delete or de-identify it.
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "How we protect it",
    body: (
      <>
        <p>
          We take reasonable steps to protect personal information from misuse,
          loss, and unauthorised access, modification or disclosure. That
          includes limiting access to the people who need it, keeping client
          data in the client&rsquo;s own accounts where we can, and choosing
          providers with a sound security record.
        </p>
        <p>
          No method of transmission or storage is completely secure, so we
          cannot guarantee absolute security. If something goes wrong with your
          information and it is likely to cause you serious harm, we will tell
          you promptly and say what we are doing about it.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    heading: "Your rights and choices",
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>access the personal information we hold about you;</li>
          <li>correct information that is inaccurate or out of date;</li>
          <li>stop sending you messages, at any time;</li>
          <li>
            delete your information, where we are not required to keep it.
          </li>
        </ul>
        <p>
          To make a request or a complaint, email{" "}
          <a href="mailto:hello@clupai.com">hello@clupai.com</a>. We reply
          within one Australian business day, and we will complete your request
          or answer your complaint within 30 days. We don&rsquo;t charge for
          it. For a general question you don&rsquo;t have to tell us who you
          are.
        </p>
        <p>
          If you are not satisfied with how we handle a privacy matter, you can
          contact the Office of the Australian Information Commissioner (OAIC) at{" "}
          <a
            href="https://www.oaic.gov.au"
            target="_blank"
            rel="noopener noreferrer"
          >
            oaic.gov.au
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <p>
        The site and our services are intended for businesses and adults. We do
        not knowingly collect personal information from children. If you believe
        a child has provided us with information, please contact us and we will
        delete it.
      </p>
    ),
  },
  {
    id: "third-party-links",
    heading: "Links to other sites",
    body: (
      <p>
        Our site may link to other websites and tools that we do not control.
        This policy does not cover those sites. We encourage you to read the
        privacy policy of any site you visit through a link from ours.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time as our practices, providers
        or the law change. When we do, we will update the date at the top of
        this page. Significant changes will be reflected here, so please check
        back occasionally.
      </p>
    ),
  },
  {
    id: "contact",
    heading: "Contact us",
    body: (
      <p>
        Questions about this policy or your personal information? Email us at{" "}
        <a href="mailto:hello@clupai.com">hello@clupai.com</a> and we will reply
        within one Australian business day. You can also read our{" "}
        <Link href="/terms">Terms of Service</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={UPDATED}
      intro="This policy explains what information we collect when you use clupai.com, get in touch or work with us, how we use it, and the choices you have."
      sections={sections}
    />
  );
}
