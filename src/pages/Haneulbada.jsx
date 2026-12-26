// 하늘바다(com.damso.haneulbada) 전용 페이지 셋 (2026-11-12) — 게임 약관 · 확률 정보 · 데이터 삭제.
// 공용 방침(Privacy.jsx)과 공용 약관(Terms.jsx)은 그대로 쓰고, 이 게임에만 있는 것(유료 상품 · 청약철회 · 강화 확률 · 계정 삭제)을 여기 둔다.
// 근거(코드): ~/Desktop/Project/Personal_Projects/blade
//   ⚠⚠⚠ 확률 페이지의 상수(RATE ~ CH_TIER)는 게임 코드의 **사본**이다. 두 벌이 갈리면 그게 곧 거짓 공시다.
//       blade/tests/odds_sync_smoke.gd 가 이 파일을 읽어 게임 값과 맞춰 본다 (blade ./check.sh · 출시판 뽑기 전에 돈다).
//       그래서 상수는 JSON 으로 읽히는 꼴(큰따옴표 · 한 줄 배열)로 둔다. 바꾸면 이 파일과 게임을 같이.
//       어디에 대응하나:
//         RATE · DROP_FROM · PITY_STEP · COST         ← blade/server/enhance_defs.gd (무기 강화 · 서버가 굴린다)
//         OPTS · OPT_COUNT · OPT_SCALE · REROLL_*      ← blade/scripts/data/item_defs.gd (옵션 다시 굴리기 · 게임 안 옵션 탭 「확률 보기」)
//         RARITY_WEIGHT · LEGEND_* · CH_SET_PICK · Q_* ← blade/scripts/data/item_defs.gd roll() · roll_item() (사냥 장비 · 참고 공개)
//         OWN_PICK(일반 · 정예 · 상자 · 우두머리) · OWN_HERO ← blade/scripts/data/item_defs.gd (사냥터 전용 장비 · Main.field_pick)
//         GEAR_MULT · CH_TIER                          ← blade/scripts/data/chapter_defs.gd (hp · tier)
//   상품 목록은 blade/server/billing_defs.gd (가격은 Google Play 가 정한다 — 여기에 적지 않는다).
//   계정 삭제 길은 blade/scripts/menu_window.gd (메뉴 → 계정 → 계정 삭제 · 두 번 누른다).
// ⚠ 보관 기간은 Privacy.jsx 하늘바다 항목과 같은 값이어야 한다 (이용 기록 90일 · 구매 기록 5년).
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Layout from '../components/Layout';

const MAIL = 'contact@damso.app';
const RATE = [10000, 10000, 10000, 10000, 10000, 9000, 8000, 7000, 6000, 5000, 4000, 3500, 3000, 2500, 2000];
const DROP_FROM = 10;
const PITY_STEP = 500;
const COST = [30, 45, 90, 165, 270, 600, 1000, 1600, 2400, 3500, 6000, 8000, 10000, 13000, 16000];
const OPTS = [["atk", 2, 6], ["hp", 8, 25], ["crit", 1, 3], ["leech", 1, 2], ["cdr", 2, 4], ["boss", 3, 8], ["move", 2, 4]];
const OPT_COUNT = [0, 1, 2, 3, 4];
const OPT_SCALE = [1.0, 1.0, 1.25, 1.6, 2.1];
const REROLL_SALT = [0, 60, 120, 240, 400];
const REROLL_CRYSTAL = 1;
const RARITY_WEIGHT = [0, 70, 25, 5];
const LEGEND_CHANCE = 0.12;
const LEGEND_CHANCE_LATE = 0.35;
const LEGEND_FROM = 5;
const CH_SET_PICK = 0.5;
const OWN_PICK = [0.1, 0.25, 0.25, 0.6];
const OWN_HERO = 0.15;
const Q_MIN = 0.85;
const Q_MAX = 1.15;
const Q_LEGEND = 0.15;
const GEAR_MULT = [1.0, 1.15, 1.35, 1.6, 1.9, 2.3, 2.7, 3.2];
const CH_TIER = [2, 2, 3, 3, 4, 4, 4, 4];
const pct = (r) => (r / 100).toFixed(r % 100 ? 2 : 0) + '%';
const pct2 = (x) => (x * 100).toFixed(2) + '%';
const RARITY = { ko: ['일반', '고급', '희귀', '영웅', '전설'], en: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'] };
const OPT_NAME = {
    ko: { atk: '공격력', hp: '최대 체력', crit: '치명타 확률', leech: '흡혈', cdr: '다시 쓰기 감소', boss: '강적 피해', move: '이동 속도' },
    en: { atk: 'Attack', hp: 'Max HP', crit: 'Crit rate', leech: 'Lifesteal', cdr: 'Cooldown reduction', boss: 'Boss damage', move: 'Move speed' },
};
// 옵션 값 범위 — 게임은 [낮은 값, 높은 값] × 등급 배율 사이의 실수를 고르게 뽑아 반올림한다(최소 1).
const optRange = (o, r) => {
    const unit = o[0] === 'hp' ? '' : '%';
    const lo = Math.max(1, Math.round(o[1] * OPT_SCALE[r]));
    const hi = Math.max(1, Math.round(o[2] * OPT_SCALE[r]));
    return `${lo}${unit} ~ ${hi}${unit}`;
};
// 나올 수 있는 등급 lo~hi 안에서 RARITY_WEIGHT 비율로 나눈 확률
const gradeOdds = (lo, hi) => {
    let total = 0;
    for (let i = lo; i <= hi; i++) total += RARITY_WEIGHT[i];
    return [1, 2, 3].map((i) => (i >= lo && i <= hi ? RARITY_WEIGHT[i] / total : null));
};

// 세 페이지를 서로 오갈 수 있게 위에 탭으로 단다. 공용 방침도 함께 (하늘바다 수집 항목은 거기 있다).
const TABS = [
    { to: '/haneulbada/terms', ko: '게임 이용약관', en: 'Game Terms' },
    { to: '/haneulbada/odds', ko: '확률 정보', en: 'Odds' },
    { to: '/haneulbada/delete', ko: '데이터 삭제', en: 'Data Deletion' },
    { to: '/privacy', ko: '개인정보처리방침', en: 'Privacy Policy' },
];

function Shell({ titleKo, titleEn, date, children }) {
    const [lang, setLang] = useState('ko');
    return (
        <Layout>
            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="flex items-center gap-3 mb-4">
                    <img src="/images/haneulbada.png" alt="" className="w-10 h-10 rounded-xl ring-1 ring-black/5" />
                    <span className="text-sm font-semibold text-zinc-500">{lang === 'ko' ? '하늘바다' : 'Haneulbada'}</span>
                </div>
                <nav className="flex flex-wrap gap-2 mb-8">
                    {TABS.map((t) => (
                        <NavLink key={t.to} to={t.to}
                            className={({ isActive }) => `px-3.5 h-8 inline-flex items-center rounded-full text-[13px] font-semibold transition-colors ${isActive ? 'bg-zinc-900 text-white' : 'bg-white ring-1 ring-zinc-200 text-zinc-600 hover:text-zinc-900'}`}>
                            {lang === 'ko' ? t.ko : t.en}
                        </NavLink>
                    ))}
                </nav>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                    <h1 className="text-2xl font-semibold text-zinc-900 break-keep">{lang === 'ko' ? titleKo : titleEn}</h1>
                    <div className="flex bg-zinc-100 rounded-lg p-1 text-sm">
                        {['ko', 'en'].map((l) => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${lang === l ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}>
                                {l === 'ko' ? '한국어' : 'English'}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="space-y-8 text-zinc-600">{children(lang)}</div>
                <div className="mt-8 text-sm text-zinc-400">
                    <p>{lang === 'ko' ? `시행일자: ${date.ko}` : `Effective Date: ${date.en}`}</p>
                </div>
            </div>
        </Layout>
    );
}

const H = ({ children }) => <h2 className="text-lg font-semibold text-zinc-900 mb-3">{children}</h2>;
const UL = ({ children }) => <ul className="list-disc pl-6 mt-2 space-y-1">{children}</ul>;
const DATE = { ko: '2026년 11월 12일', en: 'November 12, 2026' };
const ODDS_DATE = { ko: '2026년 12월 26일', en: 'December 26, 2026' };

export function HaneulbadaTerms() {
    return (
        <Shell titleKo="하늘바다 게임 이용약관" titleEn="Haneulbada Game Terms" date={DATE}>
            {(lang) => lang === 'ko' ? (
                <>
                    <section><H>제1조 (목적과 적용)</H>
                        <p>이 약관은 담소(이하 "회사")가 제공하는 게임 "하늘바다"(이하 "게임")의 이용에 관하여 <a href="/terms" className="underline hover:text-zinc-900">담소 이용약관</a>에 더하여 적용됩니다. 두 약관이 다르면 게임에 관하여는 이 약관이 우선합니다. 개인정보 처리는 <a href="/privacy" className="underline hover:text-zinc-900">개인정보처리방침</a>을 따릅니다.</p></section>
                    <section><H>제2조 (계정과 진행 기록)</H>
                        <UL>
                            <li>게임은 회원가입 없이 이용하며, 게임이 처음 서버에 연결될 때 회사가 무작위 계정을 발급합니다.</li>
                            <li>진행 기록은 이용자의 기기에 저장되고, 저장 지점마다 서버에 사본(클라우드 저장)이 보관됩니다. 다른 기기에서 이어 하려면 게임 안에서 계정 연동(Android 는 Google, iPhone 은 Apple)을 해야 합니다. 연동하지 않은 채 앱을 삭제하거나 기기를 바꾸면 기록과 구매한 상품을 되찾지 못할 수 있습니다.</li>
                            <li>구매한 상품, 무기 강화 단계, 주간 순위 기록은 서버에 보관되며, 서버의 기록을 기준으로 합니다.</li>
                        </UL></section>
                    <section><H>제3조 (이용자의 의무)</H>
                        <p>이용자는 다음 행위를 해서는 안 됩니다.</p>
                        <UL>
                            <li>비인가 프로그램(매크로, 메모리·기록 조작, 통신 변조 도구 등)을 사용하거나 배포하는 행위</li>
                            <li>게임 앱을 변조하거나, 서버를 공격·역설계하는 행위</li>
                            <li>버그를 악용하여 재화, 상품, 순위 기록을 얻는 행위</li>
                            <li>회사가 제공하지 않는 방법으로 계정이나 게임 재화를 매매·증여하는 행위</li>
                        </UL>
                        <p className="mt-2">위 행위가 서버 기록으로 확인되면 회사는 이용을 제한하고, 부정하게 얻은 재화·상품·순위 기록을 회수하거나 지울 수 있습니다. 이용자는 통지를 받은 날부터 15일 이내에 {MAIL} 로 이의를 신청할 수 있으며, 회사는 15일 이내에 답변합니다.</p></section>
                    <section><H>제4조 (유료 상품)</H>
                        <UL>
                            <li>회사는 게임 안에서 코스튬, 보호 주문서, 소금(게임 재화), 가방 확장, 스킬 초기화권, 광고 제거, 꾸러미, 모험 패스 등의 상품을 판매할 수 있습니다. 상품의 구성과 가격은 게임 안 구매 화면에 표시되며, 결제는 Google Play 또는 App Store 결제로 이루어집니다.</li>
                            <li>코스튬, 광고 제거, 모험 패스는 구매한 계정에 영구히 적용됩니다. 소금·보호 주문서·초기화권은 사용하면 소멸합니다. iPhone 에서는 게임 안 [메뉴 &gt; 계정 &gt; 구매 복원]으로 코스튬, 광고 제거, 모험 패스를 되찾을 수 있습니다.</li>
                            <li>판매하는 코스튬에는 보유하는 동안 해당 주인공에게 적용되는 능력치 효과(예: 공격력 +3%)가 있을 수 있으며, 그 내용은 구매 화면과 옷장에 표시됩니다. 이 효과는 주간 순위 기록에도 반영됩니다.</li>
                            <li>모험 패스는 구매한 계정이 이야기의 장을 마칠 때마다(구매 전에 마친 장 포함) 주인공별로 정해진 보상을 지급합니다. 패스 구매가 환불·취소되면 패스로 지급한 보상도 회수됩니다.</li>
                        </UL></section>
                    <section><H>제5조 (청약철회와 환불)</H>
                        <UL>
                            <li>이용자는 구매일 또는 상품을 이용할 수 있게 된 날 중 늦은 날부터 <b>7일 이내</b>에 청약을 철회할 수 있습니다.</li>
                            <li>다만 이미 사용한 소금·보호 주문서·초기화권, 그리고 구매 즉시 적용되어 이용이 시작된 코스튬·광고 제거·가방 확장은 「전자상거래 등에서의 소비자보호에 관한 법률」 제17조 제2항에 따라 청약철회가 제한될 수 있습니다. 회사는 구매 화면에 이를 미리 표시합니다.</li>
                            <li>환불은 결제가 이루어진 Google Play 또는 App Store 의 환불 절차로 처리됩니다. 회사로 문의하신 경우에도 환불은 그 플랫폼을 통해 처리됩니다.</li>
                            <li>미성년자가 법정대리인의 동의 없이 결제한 경우 미성년자 또는 법정대리인은 그 결제를 취소할 수 있습니다.</li>
                            <li>결제가 환불되거나 취소되면 회사는 그 결제로 지급한 상품을 회수합니다. 이미 사용한 재화는 보유량에서 차감되며, 보유량이 모자라면 0보다 적게 표시될 수 있습니다.</li>
                        </UL></section>
                    <section><H>제6조 (무기 강화와 확률 정보)</H>
                        <p>무기 강화는 확률에 따라 성공하며, 결과는 회사 서버가 정합니다. 장비 옵션 다시 굴리기도 확률에 따라 옵션이 정해집니다. 이 확률과 규칙은 「게임산업진흥에 관한 법률」 제33조에 따라 게임 안 「확률 보기」와 <a href="/haneulbada/odds" className="underline hover:text-zinc-900">확률 정보</a> 페이지에 게시합니다.</p></section>
                    <section><H>제7조 (주간 순위)</H>
                        <p>주간 보스 순위는 매주 월요일 0시(한국 시간)에 새로 시작합니다. 회사는 낼 수 없는 기록이나 부정한 방법으로 얻은 기록을 순위에서 지울 수 있습니다.</p></section>
                    <section><H>제8조 (계정 삭제)</H>
                        <p>이용자는 게임 안 [메뉴 &gt; 계정 &gt; 계정 삭제]에서 언제든지 계정을 삭제할 수 있습니다. 삭제하면 계정, 클라우드 저장, 구매한 상품, 강화 단계, 순위 기록이 지워지며 복구할 수 없습니다. 자세한 내용은 <a href="/haneulbada/delete" className="underline hover:text-zinc-900">데이터 삭제 안내</a>를 참고해 주십시오.</p></section>
                    <section><H>제9조 (서비스의 변경과 종료)</H>
                        <UL>
                            <li>회사는 점검·장애 대응을 위해 서버를 일시 중단할 수 있으며, 서버가 중단되어도 이야기·전투·사냥은 기기에서 계속 이용할 수 있습니다.</li>
                            <li>회사가 게임 서비스를 종료하는 경우 종료일 <b>30일 전</b>까지 게임 안과 홈페이지에 공지합니다.</li>
                        </UL></section>
                    <section><H>제10조 (분쟁 해결)</H>
                        <p>분쟁이 생기면 먼저 {MAIL} 로 협의하며, 협의가 되지 않으면 이용자는 한국소비자원(1372) 또는 콘텐츠분쟁조정위원회(1588-2594)에 조정을 신청할 수 있습니다. 이 약관은 대한민국 법률에 따릅니다.</p></section>
                </>
            ) : (
                <>
                    <section><H>Article 1 (Purpose and Scope)</H>
                        <p>These terms apply to the game "Haneulbada" (the "Game") provided by Damso (the "Company"), in addition to the <a href="/terms" className="underline hover:text-zinc-900">Damso Terms of Service</a>. Where the two differ, these terms prevail for the Game. Personal data is handled under the <a href="/privacy" className="underline hover:text-zinc-900">Privacy Policy</a>.</p></section>
                    <section><H>Article 2 (Account and Play Records)</H>
                        <UL>
                            <li>No sign-up is required; the Company issues a random account when the Game first connects to the server.</li>
                            <li>Play records are stored on the user's device, and a copy (cloud save) is kept on the server at each save point. To continue on another device, the user must link an account in the Game (Google on Android, Apple on iPhone). If the app is deleted or the device is changed without linking, records and purchased items may not be recoverable.</li>
                            <li>Purchased items, weapon enhancement levels, and weekly ranking records are kept on the server, and the server's records prevail.</li>
                        </UL></section>
                    <section><H>Article 3 (User Obligations)</H>
                        <p>Users must not:</p>
                        <UL>
                            <li>use or distribute unauthorized programs (macros, memory or record editing, traffic tampering tools, etc.)</li>
                            <li>modify the game app, or attack or reverse-engineer the server</li>
                            <li>exploit bugs to obtain currency, items, or ranking records</li>
                            <li>buy, sell, or gift accounts or game currency by means not provided by the Company</li>
                        </UL>
                        <p className="mt-2">If such conduct is confirmed by server records, the Company may restrict use and take back or delete improperly obtained currency, items, or ranking records. Users may appeal to {MAIL} within 15 days of notice, and the Company will respond within 15 days.</p></section>
                    <section><H>Article 4 (Paid Items)</H>
                        <UL>
                            <li>The Company may sell items in the Game such as costumes, protection scrolls, salt (game currency), bag expansions, skill reset tickets, ad removal, bundles, and the Adventure Pass. Contents and prices are shown on the in-game purchase screen, and payment is made through Google Play or the App Store.</li>
                            <li>Costumes, ad removal, and the Adventure Pass apply permanently to the purchasing account. Salt, protection scrolls, and reset tickets are consumed when used. On iPhone, costumes, ad removal, and the Adventure Pass can be recovered with [Menu &gt; Account &gt; Restore purchases].</li>
                            <li>Costumes sold may carry a stat effect for their hero while owned (for example, attack +3%), shown on the purchase screen and in the wardrobe. This effect also counts toward the weekly ranking.</li>
                            <li>The Adventure Pass grants a set reward per hero each time the purchasing account completes a story chapter (including chapters completed before purchase). If the pass purchase is refunded or cancelled, rewards granted by the pass are taken back.</li>
                        </UL></section>
                    <section><H>Article 5 (Withdrawal and Refunds)</H>
                        <UL>
                            <li>Users may withdraw a purchase within <b>7 days</b> of the purchase date or the date the item became available, whichever is later.</li>
                            <li>However, withdrawal may be limited under Article 17(2) of the Act on the Consumer Protection in Electronic Commerce for salt, protection scrolls, or reset tickets already used, and for costumes, ad removal, and bag expansions that take effect immediately upon purchase. The Company indicates this on the purchase screen in advance.</li>
                            <li>Refunds are handled through the refund process of Google Play or the App Store, wherever the payment was made, including when the user contacts the Company.</li>
                            <li>If a minor pays without the consent of a legal guardian, the minor or the guardian may cancel the payment.</li>
                            <li>If a payment is refunded or cancelled, the Company takes back the items granted for it. Currency already used is deducted from the balance, which may then show below zero.</li>
                        </UL></section>
                    <section><H>Article 6 (Weapon Enhancement and Odds)</H>
                        <p>Weapon enhancement succeeds by chance, and the result is decided by the Company's server. Equipment option rerolls also decide options by chance. The odds and rules are published in the in-game "View odds" screen and on the <a href="/haneulbada/odds" className="underline hover:text-zinc-900">odds page</a>, in accordance with Article 33 of the Game Industry Promotion Act.</p></section>
                    <section><H>Article 7 (Weekly Ranking)</H>
                        <p>The weekly boss ranking restarts every Monday at 00:00 Korea Standard Time. The Company may remove impossible or improperly obtained records from the ranking.</p></section>
                    <section><H>Article 8 (Account Deletion)</H>
                        <p>Users may delete their account at any time in the Game under [Menu &gt; Account &gt; Delete account]. Deletion erases the account, cloud save, purchased items, enhancement levels, and ranking records, and cannot be undone. See the <a href="/haneulbada/delete" className="underline hover:text-zinc-900">data deletion guide</a> for details.</p></section>
                    <section><H>Article 9 (Changes and Termination)</H>
                        <UL>
                            <li>The Company may suspend the server temporarily for maintenance or outages; story, combat, and hunting remain playable on the device during that time.</li>
                            <li>If the Company ends the Game's service, it will announce this in the Game and on its website at least <b>30 days</b> in advance.</li>
                        </UL></section>
                    <section><H>Article 10 (Disputes)</H>
                        <p>Disputes are first discussed through {MAIL}. If no agreement is reached, users may apply for mediation to the Korea Consumer Agency (1372) or the Content Dispute Resolution Committee (1588-2594). These terms are governed by the laws of the Republic of Korea.</p></section>
                </>
            )}
        </Shell>
    );
}

export function HaneulbadaOdds() {
    const rows = RATE.map((r, n) => ({ n, r, drop: n >= DROP_FROM }));
    const th = 'text-left py-2 pr-4';
    const td = 'py-1.5 pr-4';
    return (
        <Shell titleKo="하늘바다 확률 정보" titleEn="Haneulbada Odds" date={ODDS_DATE}>
            {(lang) => {
                const ko = lang === 'ko';
                const R = RARITY[lang];
                return (
                <>
                    <section>
                        <p>{ko
                            ? '「게임산업진흥에 관한 법률」 제33조와 Google Play · App Store 정책에 따라 게임 "하늘바다"에서 결과가 확률로 정해지는 기능을 공개합니다. 유료 상품(소금 · 보호 주문서)을 쓸 수 있는 기능은 무기 강화와 옵션 다시 굴리기 두 가지이며, 게임 안 대장장이의 「강화」 · 「옵션」 탭에 있는 「확률 보기」에서도 같은 정보를 확인하실 수 있습니다. 하늘바다는 확률로 내용물이 정해지는 유료 상품(뽑기 · 상자)을 팔지 않습니다.'
                            : 'In accordance with Article 33 of the Game Industry Promotion Act and Google Play and App Store policies, the features of "Haneulbada" whose results are decided by chance are published here. Paid items (salt and protection scrolls) can be used in two of them, weapon enhancement and option reroll, and the same information is shown in the Game at the blacksmith under "View odds" in the "Enhance" and "Options" tabs. Haneulbada does not sell paid items with random contents (gacha or boxes).'}</p>
                    </section>

                    <section><H>{ko ? '1. 무기 강화 (최대 +15)' : '1. Weapon enhancement (up to +15)'}</H>
                        <p className="mb-3">{ko ? '대장장이 「강화」 탭에서 무기 칸을 강화합니다. 결과는 회사 서버가 정합니다.' : 'Upgrade the weapon slot in the blacksmith\'s "Enhance" tab. Results are decided by the Company\'s server.'}</p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse">
                                <thead><tr className="border-b border-zinc-200 text-zinc-900">
                                    <th className={th}>{ko ? '단계' : 'Step'}</th>
                                    <th className={th}>{ko ? '성공 확률' : 'Success'}</th>
                                    <th className={th}>{ko ? '실패하면' : 'On failure'}</th>
                                    <th className="text-left py-2">{ko ? '소금 (한 번)' : 'Salt (per try)'}</th>
                                </tr></thead>
                                <tbody>{rows.map(({ n, r, drop }) => (
                                    <tr key={n} className="border-b border-zinc-100">
                                        <td className={td}>+{n} → +{n + 1}</td>
                                        <td className={td}>{pct(r)}</td>
                                        <td className={td}>{r >= 10000 ? '—' : drop
                                            ? (ko ? `+${n - 1} 로 내려감 (보호 주문서를 쓰면 그대로)` : `drops to +${n - 1} (stays with a protection scroll)`)
                                            : (ko ? '그대로' : 'stays')}</td>
                                        <td className="py-1.5">{COST[n].toLocaleString()}</td>
                                    </tr>
                                ))}</tbody>
                            </table>
                        </div>
                        <UL>
                            {ko ? (<>
                                <li>실패할 때마다 다음 시도의 성공 확률이 <b>{PITY_STEP / 100}%p</b> 오르며(최대 100%), 성공하면 처음 확률로 돌아갑니다. 게임 안 화면에 지금 더해진 확률이 표시됩니다.</li>
                                <li>무기는 강화에 실패해도 사라지지 않습니다.</li>
                                <li>보호 주문서(유료 상품)는 +{DROP_FROM} 이상에서 실패했을 때 단계가 내려가지 않게 할 뿐, 성공 확률을 바꾸지 않습니다.</li>
                                <li>옷 · 장신구 칸 강화(최대 +10)는 확률 없이 항상 성공합니다.</li>
                                <li>소금은 게임에서 얻는 재화이며 상점에서도 판매합니다.</li>
                            </>) : (<>
                                <li>Each failure raises the success chance of the next attempt by <b>{PITY_STEP / 100} percentage points</b> (up to 100%), and a success resets it. The current bonus is shown in the Game.</li>
                                <li>Weapons are never destroyed by a failed enhancement.</li>
                                <li>A protection scroll (paid item) only prevents the step from dropping on failure at +{DROP_FROM} and above; it does not change the success chance.</li>
                                <li>Enhancing the armor and charm slots (up to +10) always succeeds, with no chance involved.</li>
                                <li>Salt is a currency earned in the Game and is also sold in the shop.</li>
                            </>)}
                        </UL>
                    </section>

                    <section><H>{ko ? '2. 옵션 다시 굴리기' : '2. Option reroll'}</H>
                        <p className="mb-3">{ko
                            ? `대장장이 「옵션」 탭에서 사냥으로 얻은 장비의 옵션을 새로 정합니다. 한 번에 소금(등급별 기본 값 × 장비 레벨 배율)과 바다 결정 ${REROLL_CRYSTAL}개가 듭니다. 등급 · 품질 · 장비 레벨은 바뀌지 않고, 붙어 있던 옵션만 모두 새로 정해집니다.`
                            : `In the blacksmith's "Options" tab, the options of equipment obtained from hunting are decided again. Each reroll costs salt (base cost by grade × equipment level multiplier) and ${REROLL_CRYSTAL} sea crystal. Grade, quality, and equipment level do not change; only the options are all decided again.`}</p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse">
                                <thead><tr className="border-b border-zinc-200 text-zinc-900">
                                    <th className={th}>{ko ? '등급' : 'Grade'}</th>
                                    <th className={th}>{ko ? '옵션 줄 수' : 'Options'}</th>
                                    <th className={th}>{ko ? '옵션 하나가 붙을 확률' : 'Chance for each option'}</th>
                                    <th className="text-left py-2">{ko ? '소금 기본 값' : 'Base salt cost'}</th>
                                </tr></thead>
                                <tbody>{[1, 2, 3, 4].map((r) => (
                                    <tr key={r} className="border-b border-zinc-100">
                                        <td className={td}>{R[r]}</td>
                                        <td className={td}>{OPT_COUNT[r]}</td>
                                        <td className={td}>{pct2(OPT_COUNT[r] / OPTS.length)}</td>
                                        <td className="py-1.5">{REROLL_SALT[r].toLocaleString()}</td>
                                    </tr>
                                ))}</tbody>
                            </table>
                        </div>
                        <p className="mt-6 mb-3 text-zinc-900 font-semibold">{ko ? '옵션별 값 범위' : 'Value range by option'}</p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse">
                                <thead><tr className="border-b border-zinc-200 text-zinc-900">
                                    <th className={th}>{ko ? '옵션' : 'Option'}</th>
                                    {[1, 2, 3, 4].map((r) => <th key={r} className={th}>{R[r]}</th>)}
                                </tr></thead>
                                <tbody>{OPTS.map((o) => (
                                    <tr key={o[0]} className="border-b border-zinc-100">
                                        <td className={td}>{OPT_NAME[lang][o[0]]}</td>
                                        {[1, 2, 3, 4].map((r) => <td key={r} className={td}>{optRange(o, r)}</td>)}
                                    </tr>
                                ))}</tbody>
                            </table>
                        </div>
                        <UL>
                            {ko ? (<>
                                <li>옵션은 위 {OPTS.length}가지 중에서 등급의 줄 수만큼 고르며, 각 옵션이 뽑힐 확률은 같고 같은 옵션은 두 번 붙지 않습니다.</li>
                                <li>값은 범위의 양 끝 사이에서 고르게 뽑은 수를 반올림해 정합니다. 그래서 가장 낮은 값과 가장 높은 값은 그 사이 값의 절반 정도 확률로 나옵니다.</li>
                                <li>장비 레벨 배율은 장비를 얻은 장에 따라 1장부터 8장까지 {GEAR_MULT.map((m) => `×${m}`).join(' · ')} 입니다.</li>
                                <li>바다 결정은 던전과 습격의 상자에서 얻으며 판매하지 않습니다. 일반 등급 장비와 상점에서 산 장비에는 옵션이 없습니다.</li>
                            </>) : (<>
                                <li>Options are chosen from the {OPTS.length} above, as many as the grade allows. Each option is equally likely, and the same option never appears twice.</li>
                                <li>Values are a number drawn evenly between the two ends of the range, then rounded. The lowest and highest values therefore come up about half as often as the values in between.</li>
                                <li>The equipment level multiplier depends on the chapter where the equipment was obtained, from chapter 1 to 8: {GEAR_MULT.map((m) => `×${m}`).join(' · ')}.</li>
                                <li>Sea crystals come from dungeon and raid chests and are not sold. Common equipment and equipment bought in the shop have no options.</li>
                            </>)}
                        </UL>
                    </section>

                    <section><H>{ko ? '3. 사냥으로 얻는 장비 (참고)' : '3. Equipment from hunting (for reference)'}</H>
                        <p className="mb-3">{ko
                            ? '적을 쓰러뜨리거나 상자를 열어 얻는 장비입니다. 유료 상품으로 얻거나 확률을 바꿀 수 없으며, 참고로 공개합니다. 장비가 나오면 먼저 등급을 정하고, 그 등급의 장비 하나를 고릅니다.'
                            : 'Equipment obtained by defeating enemies or opening chests. It cannot be obtained with paid items and its odds cannot be changed; this is published for reference. When equipment drops, its grade is decided first, then one item of that grade is chosen.'}</p>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm border-collapse">
                                <thead><tr className="border-b border-zinc-200 text-zinc-900">
                                    <th className={th}>{ko ? '나올 수 있는 등급' : 'Possible grades'}</th>
                                    {[1, 2, 3].map((i) => <th key={i} className={th}>{R[i]}</th>)}
                                </tr></thead>
                                <tbody>{[[1, 1], [1, 2], [1, 3], [2, 3], [3, 3]].map(([lo, hi]) => (
                                    <tr key={`${lo}${hi}`} className="border-b border-zinc-100">
                                        <td className={td}>{lo === hi ? R[lo] : `${R[lo]} ~ ${R[hi]}`}</td>
                                        {gradeOdds(lo, hi).map((p, i) => <td key={i} className={td}>{p === null ? '—' : pct2(p)}</td>)}
                                    </tr>
                                ))}</tbody>
                            </table>
                        </div>
                        <UL>
                            {ko ? (<>
                                <li>나올 수 있는 가장 높은 등급은 적마다 다르고, 이야기와 사냥터에서는 장마다 상한이 있습니다(1~2장 {R[Math.min(3, CH_TIER[0])]}, 3장부터 {R[Math.min(3, CH_TIER[2])]}). 정예 적은 {R[2]}부터 나오고, 보물 적은 장 상한을 따르지 않습니다.</li>
                                <li>{R[3]} 장비가 나오면 그중 {LEGEND_CHANCE * 100}%는 {R[4]}이 됩니다. {LEGEND_FROM}장 이상에서 얻은 장비는 {LEGEND_CHANCE_LATE * 100}%입니다.</li>
                                <li>등급이 정해지면 그 등급에서 지금까지 열린 장비 중 하나를 같은 확률로 고릅니다. 지금 장에서 새로 나오는 장비가 있으면 {CH_SET_PICK * 100}% 확률로 그중에서 고릅니다. 다른 주인공의 무기는 나오지 않습니다.</li>
                                <li>품질(주 능력치 배율)은 {Q_MIN * 100}% ~ {Q_MAX * 100}% 사이에서 정해지며, {R[4]}은 {(Q_MIN + Q_LEGEND) * 100}% ~ {(Q_MAX + Q_LEGEND) * 100}% 입니다. 옵션은 2번 표와 같은 규칙으로 붙습니다.</li>
                                <li>Android 1.0.21, iOS 1.0.17 버전부터 뼈 고개, 난파선 숲 안쪽, 소금 평원에서 그곳에서만 나오는 전용 장비를 얻을 수 있습니다. 이 사냥터에서 장비가 나올 때 일반 적은 {OWN_PICK[0] * 100}%, 정예 적은 {OWN_PICK[1] * 100}%, 상자는 {OWN_PICK[2] * 100}% 확률로 전용 장비가 대신 나옵니다. 우두머리는 일반 장비와 별도로 {OWN_PICK[3] * 100}% 확률로 전용 장비를 하나 더 줍니다.</li>
                                <li>전용 장비는 지금 주인공이 쓸 수 있는 것 중에서 같은 확률로 고르며, {OWN_HERO * 100}%는 {R[3]}, 나머지는 {R[2]} 등급입니다. 전용 장비는 {R[4]} 등급으로 나오지 않습니다.</li>
                            </>) : (<>
                                <li>The highest possible grade depends on the enemy, and story and hunting maps have a cap per chapter ({R[Math.min(3, CH_TIER[0])]} in chapters 1–2, {R[Math.min(3, CH_TIER[2])]} from chapter 3). Elite enemies drop {R[2]} or better, and treasure enemies ignore the chapter cap.</li>
                                <li>When {R[3]} equipment drops, {LEGEND_CHANCE * 100}% of it becomes {R[4]}. For equipment obtained in chapter {LEGEND_FROM} or later, it is {LEGEND_CHANCE_LATE * 100}%.</li>
                                <li>Once the grade is set, one item is chosen with equal chance from the equipment of that grade unlocked so far. If the current chapter has new equipment, it is chosen from those with {CH_SET_PICK * 100}% chance. Weapons of the other hero do not drop.</li>
                                <li>Quality (main stat multiplier) is set between {Q_MIN * 100}% and {Q_MAX * 100}%, and {(Q_MIN + Q_LEGEND) * 100}% to {(Q_MAX + Q_LEGEND) * 100}% for {R[4]}. Options follow the same rules as table 2.</li>
                                <li>From version 1.0.21 on Android and 1.0.17 on iOS, Bone Pass, Shipwreck Forest Depths and Salt Flats each have exclusive equipment found only there. When equipment drops on these maps, it is replaced by exclusive equipment with a {OWN_PICK[0] * 100}% chance from normal enemies, {OWN_PICK[1] * 100}% from elite enemies and {OWN_PICK[2] * 100}% from chests. Field bosses have a {OWN_PICK[3] * 100}% chance to drop one exclusive item in addition to regular equipment.</li>
                                <li>Exclusive equipment is chosen with equal chance from the items the current hero can use. {OWN_HERO * 100}% of it is {R[3]} and the rest is {R[2]}. It never drops as {R[4]}.</li>
                            </>)}
                        </UL>
                    </section>
                </>
                );
            }}
        </Shell>
    );
}

export function HaneulbadaDelete() {
    return (
        <Shell titleKo="하늘바다 데이터 삭제 안내" titleEn="Haneulbada Data Deletion" date={DATE}>
            {(lang) => lang === 'ko' ? (
                <>
                    <section><p>앱 이름: <b>하늘바다</b> · 개발자: <b>담소</b></p>
                        <p className="mt-2">하늘바다는 회원가입 없이 즐기는 게임입니다. 이름·이메일·전화번호 같은 정보는 받지 않으며, 계정은 서버가 만든 무작위 식별자로만 구분합니다. 언제든지 계정과 서버에 보관된 정보를 지울 수 있습니다.</p></section>
                    <section><H>게임 안에서 바로 지우기</H>
                        <ol className="list-decimal pl-6 space-y-1">
                            <li>게임을 켜고 오른쪽 위 버튼으로 <b>메뉴</b>를 엽니다.</li>
                            <li><b>계정</b>을 누릅니다.</li>
                            <li><b>계정 삭제</b>를 누르고, 한 번 더 누르면 그 자리에서 영구 삭제됩니다.</li>
                        </ol>
                        <p className="mt-2 text-sm text-zinc-400">인터넷에 연결되어 있어야 합니다.</p></section>
                    <section><H>게임을 열 수 없을 때</H>
                        <p>{MAIL} 로 「하늘바다 계정 삭제」를 보내 주십시오. 본인 확인을 위해 게임 안 계정 화면의 정보를 요청드릴 수 있습니다.</p></section>
                    <section><H>지워지는 것과 남는 것</H>
                        <UL>
                            <li><b>바로 지워짐:</b> 계정, Google · Apple 연동 정보, 클라우드 저장, 구매한 상품과 재화, 무기 강화 단계, 주간 순위 기록</li>
                            <li><b>90일 뒤 자동 삭제:</b> 서비스 이용 기록(IP 주소 포함) — 부정 이용 확인과 이의 제기 대응용</li>
                            <li><b>5년 보관:</b> 구매 기록 — 「전자상거래 등에서의 소비자보호에 관한 법률」에 따른 보존 의무</li>
                            <li>기기에 남은 진행 기록은 앱을 삭제하면 함께 지워집니다.</li>
                        </UL></section>
                </>
            ) : (
                <>
                    <section><p>App: <b>Haneulbada</b> · Developer: <b>Damso</b></p>
                        <p className="mt-2">Haneulbada requires no sign-up. No name, email, or phone number is collected, and accounts are identified only by a random identifier issued by the server. You can delete your account and the information stored on the server at any time.</p></section>
                    <section><H>Delete in the game</H>
                        <ol className="list-decimal pl-6 space-y-1">
                            <li>Open the game and open the <b>Menu</b> with the button at the top right.</li>
                            <li>Tap <b>Account</b>.</li>
                            <li>Tap <b>Delete account</b>, then tap it once more to delete permanently.</li>
                        </ol>
                        <p className="mt-2 text-sm text-zinc-400">An internet connection is required.</p></section>
                    <section><H>If you cannot open the game</H>
                        <p>Send "Haneulbada account deletion" to {MAIL}. We may ask for information from the in-game account screen to confirm it is you.</p></section>
                    <section><H>What is deleted and what is kept</H>
                        <UL>
                            <li><b>Deleted immediately:</b> account, Google or Apple link, cloud save, purchased items and currency, weapon enhancement levels, weekly ranking records</li>
                            <li><b>Deleted automatically after 90 days:</b> service logs (including IP address) — kept to investigate misuse and handle appeals</li>
                            <li><b>Kept for 5 years:</b> purchase records — required by the Act on the Consumer Protection in Electronic Commerce</li>
                            <li>Play records on the device are deleted when the app is deleted.</li>
                        </UL></section>
                </>
            )}
        </Shell>
    );
}
