// 하늘바다 : 기사단 전쟁(com.damso.haneulknights) 계정·데이터 삭제 안내 (2026-12-15)
// Google Play 데이터 보안의 「계정 삭제 URL」 · App Store 심사(5.1.1(v))용.
// 근거(코드): ~/Desktop/Project/Personal_Projects/haneulclassic
//   앱 안 삭제 길: 위 줄 톱니 → 설정 「계정」 → 「계정 삭제」 → 칸에 「삭제」 입력 (scripts/ui/settings_page.gd · main_screen.gd set_delete)
//   서버 삭제: server/internal/store/accounts.go DeleteAccount — 계정에 묶인 표 60개가 ON DELETE CASCADE 로 함께 지워진다.
//   남는 것(개인정보처리방침과 같게): 구매 기록 · 재화 원장 5년, 채팅 글 90일 · 신고 1년, 접속 기록 90일.
import { useState } from 'react';
import Layout from '../components/Layout';
// 게임 저장소가 만든 문서 사본(legal/publish_odds.py) — 빈칸이 남은 문서는 복사되지 않아 없을 수 있다
const DOCS = import.meta.glob('../data/haneulknights/*.md', { query: '?raw', import: 'default', eager: true });
const doc = (name) => DOCS[`../data/haneulknights/${name}.md`];
import Markdown from '../components/Markdown';

const MAIL = 'contact@damso.app';
const DATE = { ko: '2026년 12월 15일', en: 'December 15, 2026' };
const H = ({ children }) => <h2 className="text-lg font-semibold text-zinc-900 mb-3">{children}</h2>;
const UL = ({ children }) => <ul className="list-disc pl-6 mt-2 space-y-1">{children}</ul>;

export function HaneulknightsDelete() {
    const [lang, setLang] = useState('ko');
    return (
        <Layout>
            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="flex items-center gap-3 mb-8">
                    <img src="/images/haneulknights.png" alt="" className="w-10 h-10 rounded-xl ring-1 ring-black/5" />
                    <span className="text-sm font-semibold text-zinc-500">{lang === 'ko' ? '하늘바다 : 기사단 전쟁' : 'Haneulbada: Knights War'}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                    <h1 className="text-2xl font-semibold text-zinc-900 break-keep">{lang === 'ko' ? '하늘바다 : 기사단 전쟁 계정·데이터 삭제 안내' : 'Haneulbada: Knights War Account & Data Deletion'}</h1>
                    <div className="flex bg-zinc-100 rounded-lg p-1 text-sm">
                        {['ko', 'en'].map((l) => (
                            <button key={l} onClick={() => setLang(l)}
                                className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${lang === l ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}>
                                {l === 'ko' ? '한국어' : 'English'}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="space-y-8 text-zinc-600">
                    {lang === 'ko' ? (
                        <>
                            <section><p>앱 이름: <b>하늘바다 : 기사단 전쟁</b> · 개발자: <b>담소</b></p>
                                <p className="mt-2">하늘바다 : 기사단 전쟁은 회원가입 없이 게스트로 시작하거나 Google · Apple 계정으로 로그인해 즐기는 온라인 게임입니다. 이름·이메일·전화번호는 받지 않으며, 계정은 서버가 만든 무작위 회원번호로 구분합니다. 언제든지 계정과 서버에 보관된 정보를 지울 수 있습니다.</p></section>
                            <section><H>게임 안에서 바로 지우기</H>
                                <ol className="list-decimal pl-6 space-y-1">
                                    <li>게임을 켜고 화면 위쪽의 <b>톱니</b>를 눌러 <b>설정</b>을 엽니다.</li>
                                    <li><b>계정</b> 탭을 누릅니다.</li>
                                    <li><b>계정 삭제</b>의 <b>삭제</b>를 누르고, 칸에 「삭제」라고 적은 뒤 <b>삭제</b>를 누르면 그 자리에서 영구 삭제됩니다.</li>
                                </ol>
                                <p className="mt-2 text-sm text-zinc-400">인터넷에 연결되어 있어야 합니다. 지운 계정은 되돌릴 수 없습니다.</p></section>
                            <section><H>게임을 열 수 없을 때</H>
                                <p>{MAIL} 로 「기사단 전쟁 계정 삭제」를 보내 주십시오. 본인 확인을 위해 게임 설정의 계정 번호나 캐릭터 이름을 요청드릴 수 있으며, 확인 후 7일 이내에 삭제하고 회신드립니다.</p></section>
                            <section><H>지워지는 것과 남는 것</H>
                                <UL>
                                    <li><b>바로 지워짐:</b> 계정과 접속 열쇠, Google · Apple 연동 정보, 캐릭터와 레벨, 장비와 아이템, 다이아·은화·소금, 변신, 기사단 가입 정보, 순위·칭호, 우편, 원수 장부, 거래소에 올린 물건, 알림 설정, 기기 확인 판정</li>
                                    <li><b>5년 보관:</b> 구매 기록과 재화 증감 기록 — 「전자상거래 등에서의 소비자보호에 관한 법률」에 따른 보존 의무와 환불·분쟁 처리용</li>
                                    <li><b>90일 뒤 자동 삭제:</b> 채팅 글, 접속 기록(IP 주소 포함) — 부정 이용 확인과 이의 제기 대응용</li>
                                    <li><b>1년 뒤 자동 삭제:</b> 채팅 신고 기록</li>
                                    <li>다른 이용자와 거래한 기록에는 상대 이용자 쪽 기록이 남지만, 지운 계정의 이름과는 더 이상 연결되지 않습니다.</li>
                                </UL></section>
                        </>
                    ) : (
                        <>
                            <section><p>App: <b>Haneulbada: Knights War</b> · Developer: <b>Damso</b></p>
                                <p className="mt-2">Haneulbada: Knights War is an online game you can start as a guest without signing up, or play by signing in with Google or Apple. No name, email, or phone number is collected, and accounts are identified by a random member number issued by the server. You can delete your account and the information stored on the server at any time.</p></section>
                            <section><H>Delete in the game</H>
                                <ol className="list-decimal pl-6 space-y-1">
                                    <li>Open the game and tap the <b>gear</b> at the top of the screen to open <b>Settings</b>.</li>
                                    <li>Tap the <b>Account</b> tab.</li>
                                    <li>Tap <b>Delete</b> next to <b>Delete account</b>, type the word shown in the box, and tap <b>Delete</b>. The account is permanently deleted right away.</li>
                                </ol>
                                <p className="mt-2 text-sm text-zinc-400">An internet connection is required. A deleted account cannot be restored.</p></section>
                            <section><H>If you cannot open the game</H>
                                <p>Send "Knights War account deletion" to {MAIL}. We may ask for the account number shown in Settings or your character name to confirm it is you. We will delete it and reply within 7 days.</p></section>
                            <section><H>What is deleted and what is kept</H>
                                <UL>
                                    <li><b>Deleted immediately:</b> account and sign-in key, Google or Apple link, character and level, gear and items, diamonds, silver and salt, transforms, knight order membership, rankings and titles, mail, enemy list, items listed on the exchange, notification settings, device check results</li>
                                    <li><b>Kept for 5 years:</b> purchase records and currency change records — required by the Act on the Consumer Protection in Electronic Commerce and used for refunds and disputes</li>
                                    <li><b>Deleted automatically after 90 days:</b> chat messages and service logs (including IP address) — kept to investigate misuse and handle appeals</li>
                                    <li><b>Deleted automatically after 1 year:</b> chat report records</li>
                                    <li>Records of trades with other players remain on the other player's side, but are no longer linked to the deleted account's name.</li>
                                </UL></section>
                        </>
                    )}
                </div>
                <div className="mt-8 text-sm text-zinc-400">
                    <p>{lang === 'ko' ? `시행일자: ${DATE.ko}` : `Effective Date: ${DATE.en}`}</p>
                </div>
            </div>
        </Layout>
    );
}

// 확률 정보 · 이용약관 · 약속 (2026-12-16) — 게임 안 링크가 여기로 온다.
// ⚠⚠⚠ src/data/haneulknights/*.md 는 게임 저장소(haneulclassic/legal/*.md)의 **사본**이다. 손으로 고치지 않는다.
//     게임 쪽 legal/publish_odds.py 가 복사하고, 게임의 출시 확인(tools/release_check.sh)이 두 벌이 같은지 본다.
function KnightsDoc({ name, titleKo, titleEn }) {
    const [lang, setLang] = useState('ko');
    const src = doc(`${name}_${lang}`);
    return (
        <Layout>
            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="flex items-center gap-3 mb-8">
                    <img src="/images/haneulknights.png" alt="" className="w-10 h-10 rounded-xl ring-1 ring-black/5" />
                    <span className="text-sm font-semibold text-zinc-500">{lang === 'ko' ? '하늘바다 : 기사단 전쟁' : 'Haneulbada: Knights War'}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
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
                {src ? <Markdown source={src} /> : <p className="text-zinc-500">{lang === 'ko' ? '준비 중입니다.' : 'Coming soon.'}</p>}
            </div>
        </Layout>
    );
}

export const HaneulknightsOdds = () => <KnightsDoc name="odds" titleKo="하늘바다 : 기사단 전쟁 확률 정보" titleEn="Haneulbada: Knights War Item Odds" />;
export const HaneulknightsTerms = () => <KnightsDoc name="terms" titleKo="하늘바다 : 기사단 전쟁 이용약관" titleEn="Haneulbada: Knights War Terms of Service" />;
export const HaneulknightsPromises = () => <KnightsDoc name="promises" titleKo="하늘바다 : 기사단 전쟁 팔지 않는 것" titleEn="Haneulbada: Knights War Our Promises" />;
