import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, Check, ChevronRight, CircleHelp, CloudUpload, Globe2, Leaf, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Welcome to Haseeb · Set up your accounting" },
    { name: "description", content: "A fresh start for your business. Set up your Haseeb accounting workspace, one simple step at a time." },
    { property: "og:title", content: "Welcome to Haseeb" },
    { property: "og:description", content: "Set up your accounting workspace, one simple step at a time." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Welcome,
});

function Welcome() {
  const [arabic, setArabic] = useState(false);
  const [dialog, setDialog] = useState<"help" | "continue" | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const t = (en: string, ar: string) => arabic ? ar : en;

  return (
    <div className="onboarding-shell" dir={arabic ? "rtl" : "ltr"}>
      <aside className="story-panel">
        <a className="brand" href="/" aria-label="Haseeb home"><span className="brand-mark">h<span>.</span></span><span>haseeb<span className="brand-dot">.</span></span></a>
        <div className="story-content">
          <div className="eyebrow"><span className="little-line" />{t("A FRESH START", "بداية جديدة")}</div>
          <h2>{t("Good business starts with", "الأعمال الجيدة تبدأ بـ")} <span>{t("clear numbers.", "أرقام واضحة.")}</span></h2>
          <p>{t("Less time on the books. More time on what you love. Let’s get you set up for the journey ahead.", "وقت أقل للمحاسبة، ووقت أكثر لما تحب. لنجهّزك لرحلتك القادمة.")}</p>
          <div className="ledger-illustration" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="floating-square"><Sparkles size={23} /></div>
            <div className="ledger-card">
              <div className="ledger-heading"><span className="mini-brand">h.</span><span>{t("Your business, at a glance", "أعمالك في لمحة")}</span><span className="ledger-dots">•••</span></div>
              <div className="ledger-label">{t("A little more clarity", "المزيد من الوضوح")}</div>
              <div className="abstract-amount"><span /><span /><span /></div>
              <div className="chart-bars">{[29, 43, 37, 58, 51, 72, 66, 90, 83, 108].map((height, i) => <span key={i} style={{ height }} />)}</div>
              <div className="chart-baseline" />
              <div className="ledger-footer"><span className="skeleton-line" /><span className="skeleton-line short" /></div>
            </div>
            <div className="balance-chip"><span><Check size={17} /></span><div>{t("Everything in balance", "كل شيء متوازن")}<small>{t("That’s a good feeling.", "شعور رائع.")}</small></div></div>
          </div>
        </div>
        <div className="story-bottom"><Leaf size={17} /><span>{t("A little simpler. A lot clearer.", "أبسط بكثير. أوضح بكثير.")}</span></div>
      </aside>

      <div className="setup-panel">
        <header className="topbar"><span>{t("LET’S GET YOU STARTED", "لنبدأ معاً")}</span><button className="help-button" onClick={() => setDialog("help")}><CircleHelp size={17} />{t("Need a hand?", "تحتاج مساعدة؟")}</button></header>
        <main className="setup-main">
          <nav className="stepper" aria-label={t("Setup progress", "تقدم الإعداد")}>
            <div className="step active" aria-current="step"><span>1</span><p>{t("Welcome", "مرحباً")}</p></div><div className="step-line" />
            <div className="step"><span>2</span><p>{t("Company details", "تفاصيل الشركة")}</p></div><div className="step-line" />
            <div className="step"><span>3</span><p>{t("Preferences", "التفضيلات")}</p></div>
          </nav>
          <section className="welcome-content">
            <div className="welcome-symbol"><Sparkles size={25} strokeWidth={1.6} /></div>
            <div className="section-label">{t("YOUR NEXT CHAPTER", "فصلك القادم")}</div>
            <h1>{t("Welcome to Haseeb", "مرحباً بك في حسيب")}<span className="heading-dot">.</span></h1>
            <p className="intro">{t("Let’s make accounting feel a little easier.", "لنجعل المحاسبة أسهل قليلاً.")}<br />{t("First, tell us where you’re starting from.", "أخبرنا أولاً من أين تبدأ.")}</p>
            <div className="choices" role="group" aria-label={t("Your starting point", "نقطة البداية")}>
              <button className="choice selected" aria-pressed="true" aria-label={t("Brand new company, selected", "شركة جديدة، محددة")} onClick={() => {}}>
                <span className="choice-icon"><Building2 size={27} strokeWidth={1.6} /></span><span className="choice-check"><Check size={12} strokeWidth={3} /></span>
                <strong>{t("Brand new company", "شركة جديدة")}</strong><span className="choice-description">{t("A clean slate for your business.", "بداية جديدة لأعمالك.")}<br />{t("Start fresh with Haseeb.", "ابدأ من جديد مع حسيب.")}</span>
                <span className="choice-tag">{t("A fresh start", "بداية جديدة")}<ArrowRight size={13} /></span>
              </button>
              <button className="choice unavailable" disabled aria-pressed="false"><span className="choice-icon"><CloudUpload size={28} strokeWidth={1.6} /></span><span className="choice-lock"><LockKeyhole size={13} /></span><strong>{t("Moving from another system", "الانتقال من نظام آخر")}</strong><span className="choice-description">{t("Bring your history with you.", "احتفظ بسجلك السابق.")}<br />{t("Import your existing accounting data.", "استورد بياناتك المحاسبية الحالية.")}</span><span className="choice-tag">{t("Pick up where you left off", "تابع من حيث توقفت")}<ArrowRight size={13} /></span></button>
            </div>
            <div className="info-note"><LockKeyhole size={15} /><p>{t("Your starting point is already set.", "تم تحديد نقطة بدايتك بالفعل.")} <span>{t("Accounting data has been added, so this choice can’t be changed.", "تمت إضافة بيانات محاسبية، لذا لا يمكن تغيير هذا الخيار.")}</span></p></div>
            <div className="continue-row"><span>{t("One small step. A clearer picture.", "خطوة صغيرة. صورة أوضح.")}</span><button className="continue-button" disabled={!ready} onClick={() => setDialog("continue")}>{t("Continue", "متابعة")}<ArrowRight size={17} /></button></div>
          </section>
          <div className="reassurance"><ShieldCheck size={16} /><span>{t("A clear start for your business.", "بداية واضحة لأعمالك.")}</span></div>
        </main>
        <footer className="setup-footer"><div className="language-switch"><Globe2 size={15} /><button aria-pressed={!arabic} onClick={() => setArabic(false)}>English</button><span>/</span><button aria-pressed={arabic} onClick={() => setArabic(true)}>العربية</button></div><span>{t("Made for your next chapter", "صُنع لفصلك القادم")}<span className="footer-dot">✦</span></span></footer>
      </div>
      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) setDialog(null); }}><DialogContent className="rounded-2xl" dir={arabic ? "rtl" : "ltr"}><div className="welcome-symbol"><Building2 size={25} /></div><DialogTitle>{dialog === "help" ? t("A simple start to your accounting", "بداية بسيطة لمحاسبتك") : t("Next up: company details", "التالي: تفاصيل الشركة")}</DialogTitle><DialogDescription>{dialog === "help" ? t("Your workspace is set to Brand new company. Because accounting data has already been added, switching to an import is unavailable. Continue to move on to company details.", "تم تعيين مساحة عملك كشركة جديدة. لا يمكنك التبديل للاستيراد بعد إضافة البيانات المحاسبية. تابع للانتقال إلى تفاصيل الشركة.") : t("This is a preview of your redesigned welcome page. The company details step needs to be connected to your existing Haseeb setup before you can continue onboarding.", "هذه معاينة لصفحة الترحيب الجديدة. يجب ربط خطوة تفاصيل الشركة بإعداد حسيب الحالي قبل متابعة الإعداد.")}</DialogDescription><button className="continue-button justify-center" onClick={() => setDialog(null)}>{t("Back to welcome", "العودة إلى الترحيب")}<ChevronRight size={16} /></button></DialogContent></Dialog>
    </div>
  );
}
