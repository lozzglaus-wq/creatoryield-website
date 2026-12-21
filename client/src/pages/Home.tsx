import { useState, type MouseEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Menu,
  X,
  Search,
  Layers3,
  ChartNoAxesCombined,
  KeyRound,
  MoveUpRight,
  Play,
} from "lucide-react";
import { Brand, SectionLabel } from "../components/creatoryield/Brand";
import Storefront, {
  productImages,
} from "../components/creatoryield/Storefront";
import EmailContactDialog, {
  contactEmail,
  contactHref,
} from "../components/creatoryield/EmailContactDialog";

const comparisons = [
  [
    "Charges a setup fee, and often a monthly retainer",
    "Free to you to build, with no monthly fee",
  ],
  [
    "Gets paid whether your shop earns or not",
    "Earns only when your shop earns",
  ],
  [
    "Products chosen around a single brief",
    "Products planned around your audience and approved by you",
  ],
  [
    "Hands over a finished job",
    "Keeps running and improving your shop, with a live dashboard",
  ],
];

const process = [
  {
    number: "01",
    icon: Search,
    title: "Research\nand plan.",
    copy: "We study your social media and your audience, then listen. You tell us what you use, what you’d stand behind and what you won’t touch. Together, we plan a shop around products your audience has a reason to buy.",
    points: [
      "Channel and audience research",
      "Your approval on the product selection",
      "A product plan with a commercial purpose",
    ],
    detail: "It starts with you.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Build\nyour shop.",
    copy: "We turn the plan into a high quality website on a domain set up for your channel, properly coded and designed around your channel and personality, so it feels like yours rather than a template. Every page makes browsing easy and helps Google understand and rank your site, with responsive layouts, clear structure and technical SEO from the start. Your recommendations get a permanent home that can attract visitors and earn on days you don't post.",
    points: [
      "Fast loading, properly coded pages",
      "Responsive on phone, tablet and desktop",
      "Clean site structure and internal linking",
      "Technical SEO, indexing setup and metadata",
      "Page speed tuned for visitors and search performance",
    ],
    detail: "Designed to sell. Built properly.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Manage\nand grow.",
    copy: "We use analytics to see which products earn their place. New recommendations get visibility, and proven performers stay easy to find. We read the data to adjust the layout, keep products current and review partner rates as your shop grows, and you see the same picture any time on your own live dashboard.",
    points: [
      "Analytics guide product placement",
      "New mentions and older favourites work together",
      "Products and partner rates kept under review",
      "Your own live dashboard, open any time",
    ],
    detail: "You create. We run the shop.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const openContact = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    setContactOpen(true);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="opening">
        <header className="site-header">
          <div className="shell header-inner">
            <Brand light />
            <nav
              className={`header-nav ${menuOpen ? "is-open" : ""}`}
              aria-label="Main navigation"
              id="main-navigation"
            >
              <a href="#approach" onClick={closeMenu}>
                Why it works
              </a>
              <a href="#process" onClick={closeMenu}>
                What we do
              </a>
              <a href="#pricing" onClick={closeMenu}>
                The numbers
              </a>
            </nav>
            <div className="header-controls">
              <a className="nav-contact header-contact" href={contactHref} onClick={openContact} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">
                Contact us
                <ArrowUpRight size={17} />
              </a>
              <button
                className="menu-toggle"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-topline">
            <p className="eyebrow">
              <span className="small-dot" /> IN THE CREATOR’S CORNER
            </p>
            <span className="hero-edition">
              CREATOR COMMERCE, DONE PROPERLY
            </span>
          </div>
          <h1 id="hero-title">
            Your shop, built free.
            <br /> We run it.{" "}
            <em>
              We share
              <br className="mobile-break" /> what it earns.
            </em>
          </h1>
          <div className="hero-lower">
            <div className="hero-copy">
              <p className="hero-description">
                We study your channel and audience, build your shop at no cost to
                you, then keep it working with clicks and sales. Your own links
                stay yours. We approach brands for you and share what the shop
                earns, on a split agreed with you.
              </p>
              <p className="hero-secondary">
                One place for the products you recommend. An income that can
                keep working between posts.
              </p>
              <div className="hero-actions">
                <a href="#approach" className="hero-explore">
                  See how it works
                  <ArrowDown size={16} />
                </a>
              </div>
              <div className="hero-assurances">
                <span>
                  <Check size={13} />
                  Free to build
                </span>
                <span>
                  <Check size={13} />
                  £0 monthly fee
                </span>
                <span>
                  <Check size={13} />
                  Your links stay yours
                </span>
              </div>
            </div>
            <Storefront />
          </div>
          <div className="hero-foot">
            <span>FOR YOUTUBERS & INFLUENCERS</span>
            <span className="hero-foot-right">
              YOUR RECOMMENDATIONS. YOUR RETURN.
              <MoveUpRight size={16} />
            </span>
          </div>
        </section>
      </div>

      <main id="main">
        <div className="statement-band">
          <div className="shell">
            <span>Your content moves on.</span>
            <em>Your shop keeps working.</em>
            <ArrowUpRight aria-hidden="true" />
          </div>
        </div>
        <section className="compound-section" id="approach">
          <div className="shell">
            <div className="compound-layout">
              <div className="compound-copy">
                <SectionLabel number="01">
                  ONE MENTION. MORE THAN ONE MOMENT.
                </SectionLabel>
                <h2>
                  Last spring’s favourite.
                  <br />
                  This week’s find.
                  <br />
                  <em>Both in the same shop.</em>
                </h2>
                <p>
                  The camera you raved about last spring can still be quietly
                  selling when you share your new headphones. New attention
                  doesn’t have to replace the old opportunity.
                </p>
                <p>
                  Your shop is one permanent destination in your bio, channel
                  and descriptions. Every mention can bring people to the whole
                  collection, not just the latest product.
                </p>
                <a className="text-link" href="#process">
                  Here’s how we build it
                  <ArrowUpRight size={18} />
                </a>
              </div>
              <div className="compound-visual">
                <div className="collection-heading">
                  <span>YOUR RECOMMENDATIONS</span>
                  <span>
                    ONE SHOP
                    <ArrowUpRight size={14} />
                  </span>
                </div>
                <div className="recommendation">
                  <div className="recommendation-image">
                    <img
                      src={productImages.camera}
                      alt="Compact camera recommended last spring"
                      loading="lazy"
                      width="110"
                      height="110"
                    />
                  </div>
                  <div className="recommendation-info">
                    <span className="timeline-date">LAST SPRING</span>
                    <h3>The camera you swear by</h3>
                    <p>Still part of your collection.</p>
                  </div>
                  <span className="selling">
                    <i />
                    Still earning
                  </span>
                </div>
                <div className="recommendation">
                  <div className="recommendation-image">
                    <img
                      src={productImages.headphones}
                      alt="Headphones added after a new recommendation"
                      loading="lazy"
                      width="110"
                      height="110"
                    />
                  </div>
                  <div className="recommendation-info">
                    <span className="timeline-date">THIS WEEK</span>
                    <h3>Your new everyday favourite</h3>
                    <p>New attention. Same destination.</p>
                  </div>
                  <span className="selling new">
                    <i />
                    Just added
                  </span>
                </div>
              </div>
            </div>
            <div className="mechanism-note">
              <span className="mechanism-icon">
                <Play size={17} />
              </span>
              <p>
                <strong>How the earnings work.</strong> When someone buys
                through a tracked link in your shop, a qualifying sale can earn
                commission. Links you already have keep paying you in full. We
                manage the products, placement and the brands we approach for
                you.
              </p>
            </div>
          </div>
        </section>

        <section className="comparison-section">
          <div className="shell comparison-layout">
            <div className="comparison-intro">
              <SectionLabel number="02">
                HOW ARE WE PAID?
              </SectionLabel>
              <h2>
                The difference
                <br />
                is who we
                <br />
                <em>share with.</em>
              </h2>
              <p>
                Most service providers are paid whatever your shop earns. We're
                your partner, so we only do well when you do. That changes what
                we prioritise, which products we choose and how we measure the
                work.
              </p>
            </div>
            <div className="comparison-table">
              <div className="comparison-column ordinary">
                <div className="comparison-title">
                  <span className="comparison-kicker">
                    A TYPICAL SERVICE PROVIDER
                  </span>
                  <h3>
                    Paid by you,
                    <br />
                    whatever happens.
                  </h3>
                </div>
                {comparisons.map(([ordinary]) => (
                  <div className="comparison-row" key={ordinary}>
                    <span className="neutral-bullet" />
                    {ordinary}
                  </div>
                ))}
              </div>
              <div className="comparison-column creator">
                <div className="comparison-title">
                  <span className="comparison-kicker">CREATORYIELD</span>
                  <h3>
                    Growing
                    <br />
                    <em>with you.</em>
                    <ArrowUpRight size={28} />
                  </h3>
                </div>
                {comparisons.map(([, creator]) => (
                  <div className="comparison-row" key={creator}>
                    <Check size={15} />
                    {creator}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="shell">
            <div className="process-heading">
              <div>
                <SectionLabel number="03">
                  A PLAN. A BUILD. AN ONGOING PARTNERSHIP.
                </SectionLabel>
                <h2>
                  Not just built.
                  <br />
                  <em>Built to be managed.</em>
                </h2>
              </div>
              <p>
                We do the research, build the shop and look after everything after. Where a brand runs an affiliate programme, we get you on it. Where they don't, or where we think you deserve a better rate, we go direct and negotiate. We keep every link live, swap in better deals and add new gear as you feature it. We also approach brands that fit your channel about paid partnerships and product deals, and we handle them from first email to signed agreement. Anything you land yourself stays yours. Your own links keep paying you in full, and the split on the rest is agreed with you before we build. You shape the plan and approve everything. Then you carry on creating.
              </p>
            </div>
            <div className="process-list">
              {process.map(
                ({ number, icon: Icon, title, copy, points, detail }) => (
                  <article className="process-step" key={number}>
                    <div className="step-number">
                      <span>{number}</span>
                      <Icon size={25} strokeWidth={1.3} />
                    </div>
                    <div className="step-title">
                      <h3>
                        {title.split("\n").map((line, i) => (
                          <span key={line}>
                            {i > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </h3>
                      <span className="step-detail">{detail}</span>
                    </div>
                    <div className="step-body">
                      <p>{copy}</p>
                      <ul>
                        {points.map(point => (
                          <li key={point}>
                            <Check size={14} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <section className="ownership-section" id="ownership">
          <div className="shell ownership-layout">
            <div className="ownership-title">
              <SectionLabel number="04">YOURS MEANS YOURS</SectionLabel>
              <h2>
                Your links
                <br />
                stay yours.
                <br />
                <em>We run the shop.</em>
              </h2>
              <p>
                We’re your growth partner, not a landlord. Free to you, with the
                split agreed with you.
              </p>
              <div className="ownership-mark" aria-hidden="true">
                <KeyRound size={32} />
                <span>
                  YOUR LINKS
                  <br />
                  STAY YOURS
                </span>
              </div>
            </div>
            <div className="ownership-details">
              <div>
                <span>01</span>
                <p>
                  <strong>Your own links are yours.</strong> Anything you
                  already earn from, like your Amazon or partner links, keeps
                  paying you in full.
                </p>
              </div>
              <div>
                <span>02</span>
                <p>
                  <strong>We own the site, and you can buy it.</strong> We build,
                  host and manage the shop. If you ever want to take it over, you
                  can buy it from us on the terms in the agreement.
                </p>
              </div>
              <div>
                <span>03</span>
                <p>
                  <strong>You decide what carries your name.</strong> We plan
                  the products with you. Nothing belongs in your shop that you
                  wouldn’t stand behind.
                </p>
              </div>
              <div>
                <span>04</span>
                <p>
                  <strong>It’s in writing before we start.</strong> The split,
                  dashboard access and buy-out terms are agreed before the
                  build.
                </p>
              </div>
              <p className="ownership-note">
                The split is agreed with each creator, based on channel size,
                audience and niche, so it’s worth it for both of us.
              </p>
            </div>
          </div>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="shell">
            <div className="pricing-heading">
              <div>
                <SectionLabel number="05">
                  THE NUMBERS, WITHOUT THE SMALL PRINT GAME
                </SectionLabel>
                <h2>
                  Free to build.
                  <br />
                  Then we earn
                  <br />
                  <em>when you do.</em>
                </h2>
              </div>
              <p>
                No setup fee and no monthly fee. We earn only when your shop
                does, which is why we keep improving it.
              </p>
            </div>
            <div className="pricing-panels">
              <article className="price-panel">
                <span className="price-label">SETUP</span>
                <strong className="price-figure">
                  £0<span>to you</span>
                </strong>
                <h3>From research to launch.</h3>
                <p>
                  We cover the channel research, product plan and full shop build.
                </p>
              </article>
              <article className="price-panel">
                <span className="price-label">MONTHLY AGENCY FEE</span>
                <strong className="price-figure">
                  £0<span>monthly</span>
                </strong>
                <h3>No monthly fees.</h3>
                <p>
                  You never pay us to keep the shop running. We're only paid from
                  what it earns.
                </p>
              </article>
              <article className="price-panel price-share">
                <span className="price-label">
                  YOUR SPLIT
                  <ArrowUpRight size={23} />
                </span>
                <h3>
                  Agreed with you,
                  <br />
                  <em>up front.</em>
                </h3>
                <p>
                  Based on channel size, audience and niche, so it’s worth it for
                  both of us. Your own links are always 100% yours.
                </p>
              </article>
            </div>
            <div className="pricing-bottom">
              <p>
                We build and run the site, so the domain and hosting are covered in
                the agreement. Your split, dashboard access and buy-out terms are
                set out in writing before launch, so there are no surprises.
              </p>
            </div>
          </div>
        </section>

        <section className="founder-section" id="founder">
          <div className="shell founder-layout">
            <div className="founder-copy">
              <SectionLabel number="06">BUILT FROM THE INSIDE</SectionLabel>
              <h2>
                Good creators.
                <br />
                <em>Missed opportunities.</em>
              </h2>
              <p>
                I've got a background in sales, marketing and web design, and
                I've spent a lot of time understanding how creators actually
                earn. I started CreatorYield because I kept watching talented
                people leave good money on the table. Knowing how to sell, how
                to build and how creators think, I knew I could help change
                that. Creators already do the hard part: earning people's
                attention and trust. I wanted to give them the commercial
                support to get more from it, while their channel and brand stay
                theirs.
              </p>
            </div>
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="shell">
            <p className="eyebrow">YOU’VE ALREADY BUILT THE AUDIENCE</p>
            <div className="closing-layout">
              <h2>
                They trust your picks.
                <br />
                <em>Let’s build your shop.</em>
              </h2>
            </div>
            <div className="closing-bottom">
              <p>
                Tell us about your channel. We’ll look at where a shop could
                fit.
              </p>
              <a className="action" href={contactHref} onClick={openContact} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">
                Start the conversation
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-main">
          <Brand light />
          <p>The agency in the creator’s corner.</p>
          <a href="#hero-title">
            Back to top
            <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} CreatorYield</span>
          <a className="footer-email" href={contactHref} onClick={openContact} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">{contactEmail}</a>
          <span>Your shop. Your return.</span>
        </div>
      </footer>
      <EmailContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </>
  );
}
