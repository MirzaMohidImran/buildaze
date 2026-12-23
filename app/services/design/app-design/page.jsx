import SvcPage from '@/components/svc/SvcPage';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { DESIGN_SEO } from '@/components/svc/design/designSeo';
import { SvcHero, Faq, CtaBand, MidCta } from '@/components/svc/Blocks';
import { DesignSwitch, CollabNote, QuickBrief, DesignSiblings } from '@/components/svc/design/DesignKit';

const SEO = DESIGN_SEO['app-design'];
export const metadata = seoMeta(SEO);

const PLATFORM = [
  ['Navigation', 'Tab bar, large titles, swipe back', 'Bottom nav or rail, system back', 'One pattern that respects both'],
  ['Components', 'Native iOS controls & sheets', 'Material 3 components', 'Shared kit with platform tweaks'],
  ['Typography', 'SF Pro, Dynamic Type', 'Roboto / your font, scalable text', 'Your brand font, both scales'],
  ['Gestures & haptics', 'Edge swipes, haptic feedback', 'Predictive back, ripples', 'Mapped per platform'],
  ['Store assets', 'App Store screenshots & preview', 'Play Store listing & feature graphic', 'Both sets, one look'],
];

const MAP = [
  ['Start', ['Splash', 'Welcome', 'Sign up', 'Log in', 'Permissions']],
  ['Onboarding', ['Goal picker', 'Preferences', 'First action']],
  ['Core', ['Home', 'Search', 'Detail', 'Create / book', 'Notifications']],
  ['Money', ['Plans', 'Checkout', 'Receipt']],
  ['You', ['Profile', 'Settings', 'Help']],
];

function Screen({ kind }) {
  if (kind === 'onboard') return (
    <div className="ds-scr ds-scr--onboard"><span className="ds-scr__dots"><i></i><i className="on"></i><i></i></span><div className="ds-scr__art"><svg data-art="orb"></svg></div><b>Set your goal</b><p></p><p className="s"></p><em>Continue</em></div>
  );
  if (kind === 'home') return (
    <div className="ds-scr ds-scr--home"><span className="ds-scr__top"><b>Hi, Sara</b><i></i></span><div className="ds-scr__card"><span>This week</span><strong>4 of 5</strong><u><s style={{ width: '80%' }}></s></u></div><div className="ds-scr__row"><i></i><p></p></div><div className="ds-scr__row"><i></i><p></p></div><nav><i className="on"></i><i></i><i></i><i></i></nav></div>
  );
  return (
    <div className="ds-scr ds-scr--pay"><span className="ds-scr__top"><b>Checkout</b></span><div className="ds-scr__line"><p></p><span>$24</span></div><div className="ds-scr__line"><p></p><span>$6</span></div><div className="ds-scr__line ds-scr__line--t"><b>Total</b><strong>$30</strong></div><div className="ds-scr__pay"><i></i>Pay</div></div>
  );
}

const FAQ = [
          ['Should we design for iOS, Android or both?', 'It depends on where your users are. Many teams start cross-platform with one design system and platform-specific details. We’ll recommend an approach on the call.'],
          ['How many screens will our app need?', 'A focused first release is often 15–25 screens plus their states. We map every screen before quoting, so the scope is clear.'],
          ['Can you redesign an app that’s already live?', 'Yes. We start from your reviews, analytics and the journeys that lose people, then redesign in stages so you can ship improvements quickly.'],
          ['Do you build the app as well?', 'Yes. Our development team builds iOS, Android and cross-platform apps from the same designs. See our app development service.'],
          ['What do we get at the end?', 'Figma files with every screen and state, a clickable prototype, a component library and store assets — ready for developers.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function AppDesignPage() {
  return (
    <SvcPage body="page-svc-design page-ds-app">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Design', '/services/design'], ['App design', SEO.path]]} faq={FAQS} />
      <SvcHero
        crumb="App design"
        parent={['Design', '/services/design']}
        title={<>{'Mobile app design'}<br /><span className="it">people open twice.</span></>}
        kicker="(App design) — iOS · Android · Cross-platform · MVP"
        lead="We design mobile apps around the few journeys that decide whether people stay — the first minute, the daily habit and the moment they pay."
        primary="Plan your app design"
        primaryHref="#brief"
        secondary="See the three moments ↓"
        secondaryHref="#moments"
      />
      <DesignSwitch current="app-design" />

      <SeoAnswer s={SEO} />

      {/* Signature: three phones, three moments that decide retention. */}
      <section className="section wrap" id="moments">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Three moments) — Where apps win or lose</span><h2 className="ds-h" data-split="">{'Designed for the '}<span className="it">moments that matter</span></h2></div>
          <p className="lead" data-reveal="">Most apps are judged in three places. We design these first, then everything around them.</p>
        </div>
        <div className="ds-phones">
          {[['onboard', '01', 'First run', 'Value in under a minute: no wall of permissions, one clear first action.'], ['home', '02', 'Daily use', 'A home screen that shows progress and the next step, so the habit forms.'], ['pay', '03', 'Money moment', 'Checkout and upgrades with no surprises, built for trust and one-thumb use.']].map(([k, n, t, p], i) => (
            <figure key={k} className="ds-phonefig" data-reveal="" style={{ '--d': `${i * 0.1}s` }}>
              <div className="ds-phone"><Screen kind={k} /></div>
              <figcaption><span className="mono c-sun">{n}</span><b>{t}</b><p>{p}</p></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Platform conventions table. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(Platforms) — Native feel, one product</span><h2 className="ds-h" data-split="">{'iOS, Android '}<span className="it">or both?</span></h2></div>
          <p className="lead" data-reveal="">Users notice when an app ignores their phone’s habits. We follow each platform’s guidelines while keeping your brand consistent.</p>
        </div>
        <div className="vcmp-wrap" data-reveal="">
          <table className="vcmp ds-plat">
            <thead><tr><th scope="col">Design area</th><th scope="col">iOS</th><th scope="col">Android</th><th scope="col" className="is-us">Cross-platform</th></tr></thead>
            <tbody>
              {PLATFORM.map(([a, ios, and, both]) => (
                <tr key={a}><th scope="row">{a}</th><td>{ios}</td><td>{and}</td><td className="is-us">{both}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <MidCta text="Have an app idea or an app that people don’t come back to? Show us — we’ll tell you on a free call which screens to design first." cta="Get a free app review" href="#brief" />

      {/* MVP screen map. */}
      <section className="section wrap">
        <div className="ds-top">
          <div><span className="ds-kicker mono" data-reveal="">(First release) — Example screen map</span><h2 className="ds-h" data-split="">{'Scoped screen '}<span className="it">by screen</span></h2></div>
          <p className="lead" data-reveal="">A focused first version is often 15–25 screens. We map yours before quoting, so you know exactly what gets designed.</p>
        </div>
        <div className="ds-map" data-reveal="">
          {MAP.map(([g, items], gi) => (
            <div key={g} className="ds-map__col">
              <span className="mono">{String(gi + 1).padStart(2, '0')} — {g}</span>
              {items.map((x) => <i key={x}>{x}</i>)}
            </div>
          ))}
          <div className="ds-map__total"><b>21</b><span className="mono">screens in this example — plus empty, loading and error states for each</span></div>
        </div>
      </section>

      {/* Store-ready assets. */}
      <section className="section wrap split-2">
        <div>
          <h2 className="ds-h" data-split="">{'Ready for the '}<span className="it">store</span></h2>
          <p className="lead" data-reveal="" style={{ marginTop: '28px', maxWidth: '440px' }}>Launch day needs more than screens. We design the assets that get your app found and downloaded.</p>
        </div>
        <ul className="ds-ticks" data-reveal="">
          <li><b>App icon</b><span>All sizes, light and dark, tested at tiny scale</span></li>
          <li><b>Store screenshots</b><span>Benefit-led frames for App Store and Google Play</span></li>
          <li><b>Feature graphic & preview</b><span>Listing visuals and a short preview storyboard</span></li>
          <li><b>Clickable prototype</b><span>For investors, testers and your developers</span></li>
          <li><b>Developer handover</b><span>Components, spacing, states and assets per platform</span></li>
        </ul>
      </section>

      <CollabNote />

      <SeoGuide s={SEO} />

      <Faq items={FAQS} />

      <QuickBrief
        service="App design"
        title={<>{'Tell us about '}<span className="it c-sun">your app</span></>}
        lead="Idea, prototype or live app — share where you are. We’ll reply with the screens we’d design first and a time for your free call."
        groups={[
          ['Platform', 'platform', 'radio', [['ios', 'iOS'], ['android', 'Android'], ['both', 'Both', true], ['unsure', 'Not sure']]],
          ['Stage', 'stage', 'radio', [['idea', 'Idea', true], ['designs', 'Some designs'], ['live', 'App is live']]],
        ]}
      />

      <DesignSiblings current="app-design" />

      <CtaBand
        title={<>{'Make it worth '}<br /><span className="it">opening again.</span></>}
        text="Tell us what your app needs to do. In a free 30-minute call we’ll map the first release and send a fixed quote within 3 working days."
        cta="Plan your app design"
      />
    </SvcPage>
  );
}
