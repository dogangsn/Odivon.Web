'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import Link from '@/components/plain-link';
import { usePathname } from 'next/navigation';
import { Globe2, Sun, Moon, ChevronDown, ArrowUpRight } from 'lucide-react';
import { messages, isLocale, localeInfo, locales, type Locale } from '@/lib/messages';
import { isLoaded, loadLocale } from '@/lib/i18n';
import { ui } from '@/lib/ui-messages';
import { CookieConsent, openCookieSettings } from '@/components/cookie-consent';
import { LiveSupport } from '@/components/live-support';
import { SocialLinks } from '@/components/social-links';
import { consentMessages, shellMessages } from '@/lib/consent-messages';
import { metaFor } from '@/lib/page-meta';
import { productKeywords } from '@/lib/product-seo';
import { products } from '@/lib/products';
import { blogPosts } from '@/lib/blog-posts';
import { site } from '@/lib/site';
import { usePartnerRef } from '@/lib/partner-ref';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem } from '@/components/ui/dropdown-menu';

type Theme = 'light' | 'dark';
const languageNamesTr: Record<Locale, string> = { tr: 'Türkçe', en: 'İngilizce', de: 'Almanca', ru: 'Rusça', ar: 'Arapça', fr: 'Fransızca', es: 'İspanyolca' };
const Preferences = createContext({locale:'tr' as Locale, theme:'dark' as Theme});
export const usePreferences = () => useContext(Preferences);
export function SiteShell({children}:{children:ReactNode}) {
 const [locale,setLocale]=useState<Locale>('tr');
 const [theme,setTheme]=useState<Theme>('dark');
 const pathname=usePathname();
 usePartnerRef(); // keeps ?ref= from partner links for 60 days, on any page
 const t=messages[locale], u=ui[locale], s=shellMessages[locale];
 const mailto=`mailto:${site.email}?subject=${encodeURIComponent(s.mailSubject)}`;
 useEffect(()=>{try {const l=localStorage.getItem('odivon-language');if(isLocale(l))loadLocale(l).then(()=>setLocale(l),()=>{});}catch{} setTheme(document.documentElement.dataset.theme==='light'?'light':'dark');},[]);
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=localeInfo[locale].dir;const path=pathname.replace(/\/$/,'')||'/';const meta=metaFor(path,locale,products,productKeywords,blogPosts);document.title=meta.title;document.querySelector('meta[name="description"]')?.setAttribute('content',meta.description);},[locale,pathname]);
 function chooseLocale(v:unknown){if(!isLocale(v))return;try{localStorage.setItem('odivon-language',v);}catch{} if(isLoaded(v))setLocale(v);else loadLocale(v).then(()=>setLocale(v),()=>{});}
 function chooseTheme(v:unknown){if(v!=='light'&&v!=='dark')return;setTheme(v);document.documentElement.dataset.theme=v;try{localStorage.setItem('odivon-theme',v);}catch{}}
 const brand=<a href="/" className="brand" aria-label={t.home}><span className="brand-symbol" aria-hidden="true"/>odivon<span className="brand-dot" aria-hidden="true">.</span></a>;
 return <Preferences.Provider value={{locale,theme}}>
 <a className="skip-link" href="#main">{t.skip}</a>
 <header className="header wrap">{brand}<nav aria-label={t.nav}><a href="/" className="nav-home" aria-current={pathname==='/'?'page':undefined}>{u.home}</a><a href="/urunler" aria-current={pathname==='/urunler'?'page':undefined}>{t.products}</a><a href="/partnerlik" className="nav-partner" aria-current={pathname==='/partnerlik'?'page':undefined}>{u.partnerNav}<span className="nav-badge" aria-label={u.partnerBadgeLabel}>{u.partnerBadge}</span></a><a href="/blog" aria-current={pathname.startsWith('/blog')?'page':undefined}>Blog</a><a href="/#odivon">{t.about}</a><a href="/#iletisim">{t.contact}</a></nav><div className="preference-controls"><a className="header-cta" href={mailto}>{s.cta}<ArrowUpRight size={16}/></a>
 <DropdownMenu><DropdownMenuTrigger className="theme-trigger preference-trigger" aria-label={`${u.theme}: ${u[theme]}`}><span className="theme-icon" key={theme}>{theme==='dark'?<Moon size={18}/>:<Sun size={18}/>}</span></DropdownMenuTrigger><DropdownMenuContent className="preference-menu" align="end" sideOffset={12}><div className="menu-heading">{u.theme}</div><DropdownMenuRadioGroup value={theme} onValueChange={chooseTheme}><DropdownMenuRadioItem className="preference-option" value="light"><Sun size={18}/>{u.light}</DropdownMenuRadioItem><DropdownMenuRadioItem className="preference-option" value="dark"><Moon size={18}/>{u.dark}</DropdownMenuRadioItem></DropdownMenuRadioGroup></DropdownMenuContent></DropdownMenu>
 <DropdownMenu><DropdownMenuTrigger className="language-trigger preference-trigger" aria-label={`${u.language}: ${localeInfo[locale].name}`}><Globe2 className="globe-icon" size={17}/><span key={locale} className="language-name">{localeInfo[locale].name}</span><ChevronDown className="menu-chevron" size={14}/></DropdownMenuTrigger><DropdownMenuContent className="preference-menu language-menu" align="end" sideOffset={12}><div className="menu-heading">{u.language}<span>{u.choose}</span></div><DropdownMenuRadioGroup value={locale} onValueChange={chooseLocale}>{locales.map(code=><DropdownMenuRadioItem key={code} value={code} className="preference-option" lang={code}><span className="locale-code">{code.toUpperCase()}</span><span>{localeInfo[code].name}<small>{locale==='tr'?languageNamesTr[code]:localeInfo[code].english}</small></span></DropdownMenuRadioItem>)}</DropdownMenuRadioGroup></DropdownMenuContent></DropdownMenu>
 </div></header>
 <div className="page-transition" key={`${pathname}-${locale}`}>{children}</div>
 <footer className="wrap"><div className="footer-top">{brand}<p>{t.footer}</p><SocialLinks /><a href="#main">{t.top}<ArrowUpRight size={17}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Odivon</span><a href={`mailto:${site.email}`}>{site.email}</a><a href={site.phoneHref}>{site.phone}</a><span>{site.address.full}</span><span>{u.productFooter}</span><nav className="footer-legal" aria-label={s.legalNav}><Link href="/blog">Blog</Link><Link href="/partnerlik">{u.partnerProgram}</Link><Link href="/gizlilik-politikasi">{s.privacy}</Link><Link href="/kullanim-sartlari">{s.terms}</Link><button type="button" onClick={openCookieSettings}>{consentMessages[locale].reopen}</button></nav></div></footer>
 <CookieConsent locale={locale}/>
 <LiveSupport locale={locale}/>
 </Preferences.Provider>;
}

