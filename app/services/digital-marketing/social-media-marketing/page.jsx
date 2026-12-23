import SvcPage from '@/components/svc/SvcPage';
import { CtaBand } from '@/components/svc/Blocks';
import { DvHead, DvBtn, DvTrust, DvBrief, DvSticky, DvFaq } from '@/components/svc/dev/DevKit';
import { MkCrumb, MkNav, MkSiblings, MkModels, MkHonest, MkProve, MkIsYou } from '@/components/svc/mkt/MkKit';
import { seoMeta, SeoLd, SeoAnswer, SeoGuide } from '@/components/svc/SeoKit';
import { MKT_SEO } from '@/components/svc/mkt/mktSeo';

const SEO = MKT_SEO['social-media-marketing'];
export const metadata = seoMeta(SEO);

const T = '08';
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// [day index, row, label, platform]
const POSTS = [
  [0, 0, 'Tip carousel', 'ig'], [1, 1, 'Client story', 'li'], [2, 0, 'Reel · behind the scenes', 'tt'], [3, 1, 'Product close-up', 'ig'],
  [4, 0, 'Founder post', 'li'], [5, 1, 'UGC repost', 'ig'], [1, 2, 'Live Q&A', 'fb'], [3, 2, 'How-to short', 'tt'], [6, 0, 'Weekly recap', 'ig'],
];

const PROBLEMS = [
  ['We post when someone remembers.', 'A monthly plan and calendar, approved in one go, then published on schedule.'],
  ['Our posts look different every time.', 'Templates and a visual system from our designers, so every post looks like you.'],
  ['We get likes, but no enquiries.', 'Content mixed on purpose: teach, show, prove — and ask clearly for the next step.'],
  ['We don’t know which platform matters.', 'We start where your buyers already spend time, not everywhere at once.'],
];

const PLATFORMS = [
  ['Instagram', 'Products, lifestyle and local brands', 'ig'],
  ['LinkedIn', 'B2B, founders and professional services', 'li'],
  ['TikTok', 'Products people can see in action', 'tt'],
  ['Facebook', 'Local communities and older buyers', 'fb'],
  ['YouTube Shorts', 'How-tos and product demos', 'yt'],
  ['Pinterest', 'Home, fashion, food and gifts', 'pi'],
];

const MIX = [['Teach', 40, 'Tips and how-tos that help'], ['Show', 30, 'Behind the scenes and products'], ['Prove', 20, 'Reviews, results, client stories'], ['Ask', 10, 'Offers and clear next steps']];

const FAQ = [
  ['Which platforms should we be on?', 'Only the ones your buyers use. Most businesses do better with two channels done well than five done badly. We recommend a mix in your plan.'],
  ['Who creates the content?', 'We plan, write and design it in-house, and edit photos and short videos. We can also work with what your team films.'],
  ['Do we approve posts before they go live?', 'Yes. You get the month’s calendar to approve in one go, and can comment on any post.'],
  ['Do you reply to comments and messages?', 'We can handle community management during working hours, with clear rules for what gets passed to your team.'],
  ['Will social media bring us leads?', 'It can, especially combined with paid social. We track clicks, enquiries and sales from social, not just likes and followers.'],
  ['How many posts per month?', 'It depends on platforms and goals. We agree a realistic number in your plan, and quality always comes first.'],
];
const FAQS = [...FAQ, ...SEO.faq];

export default function SocialPage() {
  return (
    <SvcPage body="page-dv page-mk page-sm">
      <SeoLd s={SEO} crumbs={[['Services', '/services'], ['Digital marketing', '/services/digital-marketing'], [SEO.name, SEO.path]]} faq={FAQS} />
      {/* HERO — a content calendar filling up for the week. */}
      <section className="dv-hero">
        <MkCrumb current="Social media marketing" />
        <div className="dv-hero__grid">
          <div>
            <h1 data-split="">{'Social media marketing, every week, '}<span className="it">on brand.</span></h1>
            <p className="dv-hero__lead" data-reveal="">Social media planned a month ahead, designed by our in-house team, approved by you in one go and published on schedule — reported in clicks and enquiries, not just likes.</p>
            <div className="dv-hero__ctas" data-reveal="" style={{ '--d': '.1s' }}>
              <DvBtn href="#brief">Get a free social plan</DvBtn>
              <DvBtn href="#mix" ghost>How we plan content ↓</DvBtn>
            </div>
            <DvTrust items={['Find us on Clutch', 'Designed in-house', 'You approve everything', 'Clicks & enquiries reported']} />
          </div>
          <div className="sm-cal" data-reveal="scale" aria-label="Sample weekly content calendar">
            <div className="sm-cal__hd mono"><span>Content calendar · week 2</span><em>Sample</em></div>
            <div className="sm-cal__grid">
              {DAYS.map((d) => <span key={d} className="sm-cal__d mono">{d}</span>)}
              {POSTS.map(([d, r, t, p], i) => (
                <span key={t} className={`sm-post sm-post--${p}`} style={{ gridColumn: d + 1, gridRow: r + 2, '--i': i }}><i aria-hidden="true"></i>{t}</span>
              ))}
            </div>
            <div className="sm-cal__ft mono"><span><i className="sm-dot sm-dot--ig"></i>Instagram <i className="sm-dot sm-dot--li"></i>LinkedIn <i className="sm-dot sm-dot--tt"></i>TikTok <i className="sm-dot sm-dot--fb"></i>Facebook</span><b>✓ 9 posts approved</b></div>
          </div>
        </div>
      </section>

      <MkNav current="social-media-marketing" />


      <SeoAnswer s={SEO} />

      <MkIsYou n="01" total={T} title={<>{'Consistent, '}<span className="it">not constant</span></>} lead="The four reasons social media stalls, and what we do about each one." items={PROBLEMS} />

      {/* 02 — Platforms. */}
      <section className="section wrap">
        <DvHead n="02" total={T} label="Where to show up" title={<>{'Two channels done well '}<span className="it">beat five done badly</span></>} lead="We pick platforms by where your buyers spend time and what you can keep up with." />
        <div className="sm-plats">
          {PLATFORMS.map(([t, p, k], i) => (
            <div key={t} className={`sm-plat sm-plat--${k}`} data-reveal="" style={{ '--d': `${(i % 3) * 0.06}s` }}>
              <span className="sm-plat__dot" aria-hidden="true"></span><b>{t}</b><p>Best for · {p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — Content mix. */}
      <section className="section wrap" id="mix">
        <div className="sm-mix">
          <div>
            <DvHead n="03" total={T} label="The content mix" title={<>{'Teach, show, prove, '}<span className="it">then ask</span></>} />
            <p className="sm-mix__p">Every month follows a planned mix, so your feed builds trust before it sells. We adjust the balance by what your audience responds to.</p>
          </div>
          <div className="sm-mix__v" data-reveal="" aria-label="Example content mix">
            {MIX.map(([t, v, p], i) => (
              <div key={t} className="sm-mix__r" style={{ '--v': `${v}%`, '--i': i }}>
                <div className="sm-mix__bar"><i></i><b>{t}</b><span className="mono">{v}%</span></div>
                <p>{p}</p>
              </div>
            ))}
            <span className="sm-mix__note mono">Example mix. Yours is set in your plan.</span>
          </div>
        </div>
      </section>

      <MkHonest n="04" total={T} />

      <MkProve n="05" total={T} kpis={['Clicks to your website', 'Enquiries and sales from social', 'Engagement rate per post', 'Reach among your target audience', 'Follower growth (secondary)']} />

      <MkModels n="06" total={T} title={<>{'Plan the month, '}<span className="it">then publish</span></>} />

      <SeoGuide s={SEO} />


      <DvFaq n="07" total={T} title={<>{'Social media '}<span className="it">questions</span></>} items={FAQS} />

      <DvBrief n="08" total={T} service="Social media marketing" title={<>{'Get a free '}<span className="it">social plan</span></>} lead="Tell us your business and where you post today. We’ll reply with the channels and content mix we’d start with." ask="What do you want social media to do for you?" extra={['handles', 'Your social handles']}
        groups={[
          ['Platforms', 'platforms', 'checkbox', [['ig', 'Instagram'], ['li', 'LinkedIn'], ['tt', 'TikTok'], ['fb', 'Facebook'], ['yt', 'YouTube'], ['unsure', 'Not sure']]],
        ]} cta="Get my plan" />

      <MkSiblings pick={['meta-ads', 'tiktok-ads', 'content-strategy', 'linkedin-ads', 'email-sms-marketing', 'web-analytics-data-tracking']} />

      <CtaBand title={<>{'Post less often. '}<span className="it">Mean more.</span></>} text="Book a free 30-minute call. We’ll look at your channels and show the plan we’d run for the next month." cta="Get a free social plan" />
      <DvSticky label="Get a free social plan" />
    </SvcPage>
  );
}
