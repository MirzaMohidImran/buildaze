// Google Analytics 4, same property as the previous buildaze.com site.
// Live domain only, so previews and localhost never pollute the reports.
// EEA, UK and Switzerland start with analytics cookies denied (Consent Mode v2).
// Form leads are sent as "generate_lead" from public/assets/js/vespra.js.
const GA_ID = 'G-SXMYZ684LN';
const EU = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH'];

const CODE = `(function(){
if(!/(^|\\.)buildaze\\.com$/.test(location.hostname))return;
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(EU)}});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}');
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
var n=h.indexOf('tel:')===0?'phone_click':h.indexOf('https://wa.me/')===0?'whatsapp_click':h.indexOf('mailto:')===0?'email_click':'';
if(n)gtag('event',n,{event_category:'engagement'});
},true);
})();`;

export default function GoogleTag() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
