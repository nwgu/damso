import { useState } from 'react';
import Layout from '../components/Layout';

function Privacy() {
    // 처음 언어 — ?lang=ko|en 이 있으면 그것, 없으면 브라우저 말(한국어가 아니면 영어) · 게임 안 링크가 해외 기기에서 영어로 열리게 (2026-12-08)
    const [lang, setLang] = useState(() => {
        const q = new URLSearchParams(window.location.search).get('lang');
        if (q === 'ko' || q === 'en') return q;
        return (navigator.language || 'ko').toLowerCase().startsWith('ko') ? 'ko' : 'en';
    });

    return (
        <Layout>
            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                    <h1 className="text-2xl font-semibold text-zinc-900 break-keep">
                        {lang === 'ko' ? '개인정보처리방침' : 'Privacy Policy'}
                    </h1>
                    <div className="flex bg-zinc-100 rounded-lg p-1 text-sm">
                        <button
                            onClick={() => setLang('ko')}
                            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${lang === 'ko' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
                        >
                            한국어
                        </button>
                        <button
                            onClick={() => setLang('en')}
                            className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-colors ${lang === 'en' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
                        >
                            English
                        </button>
                    </div>
                </div>

                {lang === 'ko' ? <PrivacyKo /> : <PrivacyEn />}

                <div className="mt-8 text-sm text-zinc-400">
                    <p>{lang === 'ko' ? '시행일자: 2026년 12월 15일' : 'Effective Date: December 15, 2026'}</p>
                </div>
            </div>
        </Layout>
    );
}

function PrivacyKo() {
    return (
        <div className="space-y-8 text-zinc-600">
            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">1. 개인정보의 처리 목적</h2>
                <p>담소(이하 '회사')는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 개인정보 보호법에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>서비스 제공 및 운영</li>
                    <li>회원 관리 및 본인 확인</li>
                    <li>고객 문의 및 불만 처리</li>
                    <li>서비스 개선 및 신규 서비스 개발</li>
                </ul>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">2. 수집하는 개인정보 항목</h2>
                <p>회사는 서비스 제공을 위해 앱 별로 아래와 같은 개인정보를 수집합니다.</p>
                <h3 className="font-medium mt-4 mb-2 text-zinc-900">1) 공통 수집 항목 (모든 앱)</h3>
                <ul className="list-disc pl-6">
                    <li>-</li>
                </ul>
                <h3 className="font-medium mt-4 mb-2 text-zinc-900">2) 앱 별 수집 항목</h3>
                <ul className="list-disc pl-6">
                    <li>
                        <span className="font-medium text-zinc-900">Sync(싱크):</span>
                        소셜 로그인 시 이메일, 이름, 프로필 사진 수집. 커플 연결 정보, 일정 데이터, 푸시 알림 토큰 서버 저장.
                    </li>
                    <li><span className="font-medium text-zinc-900">끄적이(Memo App):</span> 별도 서버 수집 정보 없음 (모든 데이터는 사용자 기기에만 저장)</li>
                    <li><span className="font-medium text-zinc-900">찍먹(QuickPick):</span> 별도 서버 수집 정보 없음 (모든 데이터는 사용자 기기에만 저장)</li>
                    {/* [추가됨] Until 앱 내용 */}
                    <li><span className="font-medium text-zinc-900">Until(언틸):</span> 별도 서버 수집 정보 없음 (모든 데이터는 사용자 기기에만 저장)</li>
                    <li>
                        <span className="font-medium text-zinc-900">기사도(Gisado):</span>
                        로그인 없이도 이용할 수 있으며, 로그인 전 풀이 기록은 사용자 기기에만 저장되었다가 로그인 시 계정으로 옮겨집니다. 소셜 로그인(Google·Apple) 시 이메일, 이름 수집. 학습 기록(풀이 이력, 오답 등), 푸시 알림 토큰(FCM),
                        시험 목표일 서버 저장. ※ AI 맞춤형 분석(Gemini API)을 위해 학습 통계 데이터가 외부로 전송되나, 개인식별 정보는 제외되며 AI 모델 학습용으로 사용되지 않습니다. ※ 서비스 개선을 위해 Firebase Analytics 를 통해 익명 사용 통계(앱 사용 시간, 화면 이동 경로, 기기 정보)가 수집됩니다. ※ 계정 삭제: 앱 [마이 &gt; 회원 탈퇴]에서 계정과 서버에 저장된 정보를 즉시 삭제할 수 있습니다(<a href="/gisado/delete" className="underline hover:text-zinc-900">계정·데이터 삭제 안내</a>).
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">키네틱코어(KineticCore):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(최고 생존 시간, 처치 수, 레벨, 보유 재화, 강화 상태, 설정)은 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제되며 회사 서버로 전송되지 않습니다.
                        ※ 이 앱은 Google AdMob 을 통해 보상형 광고(사망 후 이어하기)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(AAID), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 기기의 [설정 &gt; 개인정보 보호 &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스를 통해 익명 이용 통계(플레이 시간, 판이 끝난 사유, 선택한 강화 항목, 도움말 열람 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 무작위 식별자로만 구분되며 광고 식별자나 개인을 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정 등 서비스 개선에 한정됩니다.
                        앱을 삭제하면 해당 식별자도 함께 삭제됩니다.
                        유럽경제지역(EEA)·영국·스위스 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며,
                        동의한 뒤에도 게임 내 [일시정지 &gt; 광고 개인정보 설정] 에서 언제든지 설정을 변경하거나 동의를 철회할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">건라인(Gunline):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(깬 미션과 별, 어려움 진행, 찾은 숨은 구역, 보유 골드·부품·부활권, 무기고와 무기 강화 상태, 출석·일일 보급 기록, 30일 보급 남은 기간, 저금통 잔액, 설정과 동의 기록)과 구매 기록은 암호화되어 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제되며 회사 서버에 저장되지 않습니다. 다만 상품을 구매할 때는 아래 「결제 확인」에 적은 구매 확인 정보가 회사의 확인 서버를 거칩니다.
                        ※ 이 앱은 Google AdMob 을 통해 이용자가 원할 때 보는 보상형 광고(쓰러진 뒤 다시 일어나기, 결과 골드 2배, 일일 보급 상자)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(Android 는 AAID, iPhone 은 이용자가 「추적 허용」에 동의한 경우에만 IDFA), IP 주소에 기반한 대략적인 위치, 광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 Android 기기의 [설정 &gt; Google &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있고, iPhone 은 처음 실행할 때 추적 허용 여부를 물으며 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다. 광고 제거 상품을 구매하면 보상형 광고의 보상을 광고 없이 바로 받습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스(Firebase)를 통해 이용 통계(앱 실행, 본 화면과 앱을 나간 시점, 시작·완료·실패한 미션과 진행 정도·결과, 달린 거리와 처치 수, 골드·부품의 획득과 사용, 알림 동의 여부와 게임 언어, 부활과 보상형 광고 시청, 무기 획득, 포로 구출, 상점 이용과 구매한 상품, 비정상 종료와 진단 정보, 기기 종류·국가 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 식별자로 구분되며 이름·이메일 등 개인을 직접 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정과 오류 수정 등 서비스 개선에 한정됩니다.
                        ※ 인앱 결제는 Android 는 Google Play 결제, iPhone 은 App Store 결제로 처리되며, 회사는 결제 수단 등 결제 정보를 받지 않습니다.
                        ※ 결제 확인: 상품을 구매하면 구매 토큰(Android) 또는 거래 번호와 구매를 기기에 묶기 위해 앱이 만든 무작위 값(iPhone)이 회사의 확인 서버(Vultr Holdings, Inc. · 대한민국 서울 리전)를 거쳐 Google 또는 Apple 에 전달되어 구매가 실제로 완료되었는지, 이후 환불 · 취소되었는지 확인하며, 환불 · 취소된 구매로 지급한 상품(골드 · 부품 · 부활권 · 광고 제거 · 꾸러미 · 성장 펀드 · 저금통 · 30일 보급의 남은 기간)은 회수합니다. 이 정보는 확인 서버에 저장되지 않으며, 서버는 IP 주소를 저장하지 않습니다(과도한 요청을 막기 위해 1분 동안만 메모리에 두고 지웁니다).
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 회사의 의견을 해당 플랫폼에 회신할 수 있습니다. 진행 기록과 사용량은 회신하지 않습니다.
                        ※ 업데이트 안내: 앱은 실행할 때 www.damso.app 에서 최신 버전 번호와 공지를 읽어 옵니다. 이때 개인정보는 보내지 않습니다.
                        ※ 광고성 알림: 처음 실행할 때 광고성 정보 수신(출석 보급·새 임무 안내 알림) 동의를 선택으로 묻고, 동의한 경우에만 기기 안에서 알림을 예약해 보냅니다(제목에 「(광고)」 표시 · 밤 9시부터 아침 8시까지는 보내지 않음). 알림을 위해 회사 서버나 외부로 보내는 정보는 없으며, 동의·거부 일자는 기기에만 저장되고 화면으로 알려 드립니다. 동의는 게임 내 [설정 &gt; 알림] 또는 기기의 알림 설정에서 언제든지 철회할 수 있습니다.
                        유럽경제지역(EEA)·영국·스위스 및 미국 일부 주 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며, 동의한 뒤에도 게임 내 [설정 &gt; 광고 개인정보] 에서 언제든지 설정을 변경하거나 동의를 철회할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">꼬마 원정대 키우기(HomeKeep):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(스테이지 진행, 보유 금화·보석·열쇠, 장비·동료·스킬·성장 상태, 출석·임무·우편 기록, 저금통 잔액, 성장 패스 수령 기록, 광고 버프 남은 시간, 설정)과 구매 기록은 암호화되어 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제되며 회사 서버로 전송되지 않습니다.
                        ※ 이 앱은 Google AdMob 을 통해 이용자가 원할 때 보는 보상형 광고(자리를 비운 동안 받은 보상 2배, 공격력·공격 속도·금화 버프, 던전 입장권, 상점 광고 선물)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(Android 는 AAID, iPhone 은 이용자가 「추적 허용」에 동의한 경우에만 IDFA), IP 주소에 기반한 대략적인 위치, 광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 Android 기기의 [설정 &gt; Google &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있고, iPhone 은 처음 실행할 때 추적 허용 여부를 물으며 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다. 광고 제거 상품을 구매하면 보상형 광고의 보상을 광고 없이 바로 받습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스(Firebase)를 통해 이용 통계(앱 실행, 스테이지 돌파, 동료 뽑기, 던전 도전, 보상형 광고 시청과 건너뜀, 상점 구매 누름과 구매 결과(완료·확인 실패·환불 회수), 비정상 종료와 진단 정보, 기기 종류·국가 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 식별자로 구분되며 이름·이메일 등 개인을 직접 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정과 오류 수정 등 서비스 개선에 한정됩니다.
                        ※ 인앱 결제(보석, 초보 모험가 꾸러미, 광고 제거, 성장 패스, 보석 저금통, 3배속)는 Android 는 Google Play 결제, iPhone 은 App Store 결제로 처리되며, 회사는 결제 수단 등 결제 정보를 받지 않습니다.
                        ※ 결제 확인: 상품을 구매하면 구매 토큰(Android) 또는 거래 번호와 구매를 기기에 묶기 위해 앱이 만든 무작위 값(iPhone)이 회사의 확인 서버(Vultr Holdings, Inc. · 대한민국 서울 리전)를 거쳐 Google 또는 Apple 에 전달되어 구매가 실제로 완료되었는지, 이후 환불 · 취소되었는지 확인하며, 환불 · 취소된 구매로 지급한 상품(보석 · 광고 제거 · 꾸러미 · 성장 패스 · 3배속)은 회수합니다. 이 정보는 확인 서버에 저장되지 않으며, 서버는 IP 주소를 저장하지 않습니다(과도한 요청을 막기 위해 1분 동안만 메모리에 두고 지웁니다).
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 회사의 의견을 해당 플랫폼에 회신할 수 있습니다. 진행 기록과 사용량은 회신하지 않습니다.
                        ※ 업데이트 안내: 앱은 실행할 때 www.damso.app 에서 최신 버전 번호와 공지를 읽어 옵니다. 이때 개인정보는 보내지 않습니다.
                        유럽경제지역(EEA)·영국·스위스 및 미국 일부 주 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며, 동의한 뒤에도 게임 내 [설정 &gt; 광고 개인정보 설정] 에서 언제든지 설정을 변경하거나 동의를 철회할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">신전으로(To the Sanctum):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(최고 도달 층, 클리어 횟수, 도감에서 만나고 잡은 몬스터, 보유 재화, 강화 상태, 승급 단계, 설정)은 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제되며 회사 서버로 전송되지 않습니다.
                        ※ 이 앱은 Google AdMob 을 통해 보상형 광고(전멸 후 이어하기, 판이 끝난 뒤 골드 2배)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(AAID), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 기기의 [설정 &gt; 개인정보 보호 &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스를 통해 익명 이용 통계(도달한 층, 판이 끝난 사유, 고른 길과 보상, 포획 성공 여부, 상점 구매 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 무작위 식별자로만 구분되며 광고 식별자나 개인을 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정 등 서비스 개선에 한정됩니다.
                        앱을 삭제하면 해당 식별자도 함께 삭제됩니다.
                        유럽경제지역(EEA)·영국·스위스 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며,
                        동의한 뒤에도 기기의 [설정 &gt; Google &gt; 광고] 에서 광고 식별자를 재설정하거나 맞춤 광고를 해제할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">트위스트 잼(Twist Jam):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(도달한 레벨, 보유 코인과 도구, 빵집 꾸미기 단계, 광고 제거 구매 여부, 설정)은 사용자 기기에 저장되며, iOS 에서 기기가 iCloud 에 로그인되어 있으면 사용자 본인의 iCloud 에도 백업되어 다른 기기에서 이어 할 수 있습니다. Android 에서는 기기의 Google 백업이 켜져 있으면 사용자 본인 Google 계정의 기기 백업에 포함될 수 있습니다. 이 기록은 회사 서버로 전송되지 않으며 회사는 사용자의 iCloud 나 Google 계정 백업에 접근할 수 없습니다.
                        ※ 이 앱은 Google AdMob 을 통해 보상형 광고(이어하기, 도구 받기, 코인 2배)와 레벨 사이 전면 광고를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(IDFA·AAID), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        iOS 에서는 앱 추적 투명성(ATT) 요청에 허용한 경우에만 광고 식별자가 사용되며, 허용하지 않아도 게임은 그대로 이용할 수 있고 기기의 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        ※ 인앱 결제는 Android 는 Google Play 결제, iPhone 은 App Store 결제로 처리되며, 회사는 결제 수단 등 결제 정보를 받지 않고 구매 내역을 회사 서버에 저장하지 않습니다.
                        유럽경제지역(EEA)·영국·스위스 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며,
                        동의한 뒤에도 게임 내 [설정 &gt; 개인정보 설정] 에서 언제든지 설정을 변경하거나 동의를 철회할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스를 통해 익명 이용 통계(앱 실행, 시작·성공·실패한 레벨과 실패 사유, 이어하기, 빵집 꾸미기 구매, 보상형 광고 시청, 상점 구매 상품)가 수집됩니다. 광고 식별자가 아닌 앱이 만든 무작위 식별자를 사용합니다.
                        ※ 결제 확인: iOS 에서 상품을 구매하면 거래 번호와, 구매를 기기에 묶기 위해 앱이 만든 무작위 값이 회사의 확인 서버를 거쳐 Apple 에 전달되어 구매가 실제로 완료되었는지, 이후 환불되었는지 확인하며, 환불된 구매로 지급한 상품은 회수합니다. 이 정보는 확인 서버에 저장되지 않습니다. 이용자가 Apple 에 환불을 요청하면 Apple 의 요청에 따라 해당 구매의 상품 지급 여부와 회사의 의견을 Apple 에 회신할 수 있습니다(진행 기록과 사용량은 회신하지 않습니다).
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">뽀꼬삐 원정대:</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(가진 동물과 레벨, 스테이지 별, 보유 열매, 출석·임무 진행, 오늘의 도전 기록, 설정)은 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제됩니다.
                        다만 「오늘의 도전」 순위를 위해, 앱이 처음 실행될 때 만든 무작위 식별값과 그날 가장 많이 버틴 라운드 수가 회사 서버로 전송됩니다. 이 식별값은 이름·계정·기기 정보와 연결되지 않으며, 순위표에 보이는 이름(예: 「용감한 여우 #1234」)도 이 값에서 자동으로 만들어집니다. 순위 기록은 8일 뒤 자동으로 삭제되며, 서버는 IP 주소를 저장하지 않습니다(과도한 요청을 막기 위해 1분 동안만 메모리에 두고 지웁니다).
                        ※ 이 앱은 Google AdMob 을 통해 광고를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(Android 는 AAID, iPhone 은 이용자가 「추적 허용」에 동의한 경우에만 IDFA), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 Android 기기의 [설정 &gt; Google &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있고, iPhone 은 처음 실행할 때 추적 허용 여부를 물으며 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스를 통해 이용 통계(앱 실행, 진행한 스테이지와 결과, 알 부화, 상점 이용, 비정상 종료와 진단 정보 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 식별자로 구분되며 이름·이메일 등 개인을 직접 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정과 오류 수정 등 서비스 개선에 한정됩니다.
                        ※ 인앱 결제는 Android 는 Google Play 결제, iPhone 은 App Store 결제로 처리되며, 회사는 결제 수단 등 결제 정보를 받지 않습니다.
                        ※ 결제 확인: 상품을 구매하면 구매 토큰(Android) 또는 거래 번호와 구매를 기기에 묶기 위해 앱이 만든 무작위 값(iPhone)이 회사의 확인 서버(Vultr Holdings, Inc. · 대한민국 서울 리전)를 거쳐 Google 또는 Apple 에 전달되어 구매가 실제로 완료되었는지, 이후 환불 · 취소되었는지 확인하며, 환불 · 취소된 구매로 지급한 상품은 회수합니다. 이 정보는 확인 서버에 저장되지 않습니다.
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 회사의 의견을 해당 플랫폼에 회신할 수 있습니다. 진행 기록과 사용량은 회신하지 않습니다.
                        유럽경제지역(EEA)·영국·스위스 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청합니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">하늘바다(Haneulbada):</span>
                        회원가입이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        이야기·전투·사냥은 기기에서 진행되고 진행 기록은 암호화되어 기기에 저장됩니다. 클라우드 저장·유료 상품·무기 강화·주간 순위를 위해 게임이 회사 서버에 연결되면 다음 정보가 처리됩니다.
                        ① 게임 계정: 서버가 발급한 무작위 계정 식별자(서버에는 해시로만 보관) ② 계정 연동(선택): 이용자가 연동을 선택한 경우 Android 는 Google Play 게임즈 플레이어 식별자, iPhone 은 Apple 이 이 앱에만 주는 사용자 식별자(이름·이메일은 받지 않습니다)
                        ③ 클라우드 저장: 계정 키로 암호화된 진행 기록과 저장 시각, 주인공별 진행한 장과 레벨(회사는 진행 기록의 내용을 열어 보지 않습니다) ④ 서버 장부: 구매한 상품의 보유 내역, 무기 강화 단계와 실패 누적
                        ⑤ 주간 순위: 주인공, 주간 보스 전투 기록(피해량)과 기록 시각 — 순위표에는 주인공 이름과 계정 식별자의 끝 4자리로만 표시됩니다 ⑥ 구매 기록: 상품, 구매 시각, Google Play 주문 번호 또는 App Store 거래 번호와 구매 확인 정보(iPhone 은 구매를 계정에 묶기 위해 앱이 만든 값을 포함합니다 · 결제 수단 정보는 받지 않습니다)
                        ⑦ 서비스 이용 기록: IP 주소, 접속 시각, 서버가 받은 요청의 기록(나라별 이벤트 보상과 알림을 고르기 위해 앱이 보내는 기기 지역 설정의 나라 코드 두 글자를 포함합니다) ⑧ 광고 성과(iPhone): 앱이 Apple 검색 광고를 통해 설치되었는지와 그 캠페인·광고 그룹·키워드 번호(Apple 이 AdServices 로 알려 주는 값이며 이름·기기 정보는 포함하지 않습니다).
                        ※ 보유 기간: ①~⑤는 계정 삭제 시까지(삭제하면 지체 없이 파기), ⑥은 「전자상거래 등에서의 소비자보호에 관한 법률」에 따라 5년, ⑦·⑧은 90일 뒤 자동 삭제됩니다. 기기의 진행 기록은 앱을 삭제하면 함께 삭제됩니다.
                        ※ 이용 목적: 계정 식별과 다른 기기에서 이어 하기, 구매 확인과 지급(환불·취소된 구매로 지급한 상품은 회수), 무기 강화 결과의 결정과 기록, 주간 순위 집계와 비정상 기록 거르기, 비인가 프로그램·요청 폭주 등 부정 이용 방지, 광고 성과 측정(⑧).
                        ※ 처리위탁: 게임 서버 운영과 데이터 보관은 Vultr Holdings, Inc.(대한민국 서울 리전 — 데이터는 국내에 보관), 인앱 결제 처리와 구매 확인 및 계정 연동 확인은 Android 는 Google LLC, iPhone 은 Apple Inc.(미국 등, 상품 구매·계정 연동 시)가 맡으며, ⑧의 확인은 Apple Inc. 가 맡습니다.
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 사용 비율(지급한 수량 중 사용한 비율)을 해당 플랫폼에 회신합니다. 진행 기록은 회신하지 않습니다.
                        ※ 이 앱은 Google AdMob 을 통해 보상형 광고(쓰러진 뒤 이어하기, 상자 한 번 더, 의뢰 보상 2배)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(IDFA·AAID), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        iOS 에서는 앱 추적 투명성(ATT) 요청에 허용한 경우에만 광고 식별자가 사용되며, 허용하지 않아도 게임은 그대로 이용할 수 있고 기기의 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다. 광고 제거 상품을 구매하면 광고 없이 같은 보상을 받습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스(Firebase)를 통해 이용 통계(앱 실행과 이용 시간, 고른 주인공, 마친 장, 무기 강화 결과, 광고 보상 시청, 구매한 상품, 주간 보스 기록, 기기 종류·국가 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 식별자로 구분되며 이름·이메일 등 개인을 직접 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정과 오류 수정 등 서비스 개선에 한정됩니다.
                        ※ 광고성 알림: 처음 실행할 때 이용약관 · 개인정보처리방침 동의(필수)와 함께 광고성 정보 수신(이야기 이어 가기 · 기간 한정 보상 안내 알림) 동의를 선택으로 묻고, 동의한 경우에만 기기 안에서 알림을 예약해 보냅니다(제목에 「(광고)」 표시 · 밤 9시부터 아침 8시까지는 보내지 않음). 알림을 보내기 위해 회사 서버나 외부로 보내는 정보는 없으며, 동의·거부 일자는 기기에만 저장되고 화면으로 알려 드립니다. 동의는 게임 내 [메뉴 &gt; 설정 &gt; 알림] 또는 기기의 알림 설정에서 언제든지 철회할 수 있습니다.
                        ※ 계정 삭제: 게임 안 [메뉴 &gt; 계정 &gt; 계정 삭제]에서 계정과 서버에 보관된 정보를 직접 삭제할 수 있습니다(<a href="/haneulbada/delete" className="underline hover:text-zinc-900">데이터 삭제 안내</a>). 이 앱은 만 14세 미만 아동을 대상으로 하지 않습니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">하늘바다 : 기사단 전쟁(Haneulbada: Knights War):</span>
                        회원가입이 없으며 이름, 전화번호, 생년월일, 주소를 수집하지 않습니다. 이메일은 이용자가 문의 메일을 보낼 때만 받습니다.
                        여러 이용자가 같은 서버에서 함께 하는 온라인 게임이라 게임을 하는 동안 회사 서버에서 다음 정보가 처리됩니다.
                        ① 게임 계정: 서버가 만든 무작위 회원번호와 접속 열쇠(서버에는 해시로만 보관) — 첫 화면에서 Google·Apple 로그인이나 「게스트로 시작」을 고르며, 게스트는 접속 열쇠가 그 기기에만 있어 앱을 지우거나 기기를 바꾸면 계정을 되찾을 수 없습니다(게임 안 설정에서 언제든 연동할 수 있습니다) ② 계정 연동(선택): Android 는 Google Play 게임즈 플레이어 식별자, iPhone 은 Apple 이 이 앱에만 주는 사용자 식별자(해시로만 보관 · 이름·이메일은 받지 않습니다)
                        ③ 게임 이용 정보: 캐릭터 이름, 레벨, 장비, 재화 보유량, 기사단, 순위, 필드 분쟁 기록(원수 · 현상금), 강화·뽑기·합성·제작 결과, 거래소 등록·거래 기록 ④ 재화 원장: 다이아·소금·은화의 모든 증감(양, 이유, 시각)
                        ⑤ 구매 기록: 상품, 구매 시각, Google Play 주문 번호 또는 App Store 거래 번호, 지급 내용, 환불·결제 취소 기록(결제 수단 정보는 받지 않습니다) ⑥ 채팅: 보낸 글(전체·채널·기사단·귓속말), 시각, 받는 사람(귓속말), 차단 목록, 신고 기록
                        ⑦ 기기 정보와 기기 확인: 운영체제와 판, 기기 모델, 언어, 앱 판 번호, 앱을 설치할 때 만든 무작위 번호(되돌릴 수 없게 바꾼 해시로 90일 보관 · 이용이 제한된 계정과 같은 기기인지 등 부정 이용 확인용), Google Play Integrity 또는 Apple App Attest 판정 ⑧ 접속 기록: IP 주소, 접속 시각, 서버가 받은 요청과 처리 결과, 요청 빈도 통계(매크로 탐지용).
                        ※ 다른 이용자에게 보이는 정보: 캐릭터 이름, 레벨, 기사단, 순위, 채팅 글, 필드에서의 위치와 분쟁 기록은 같은 서버의 다른 이용자에게 보입니다.
                        ※ 보유 기간: ①②③⑦(판정)은 계정 삭제 시까지(삭제하면 지체 없이 파기), ④⑤는 분쟁·환불 처리와 「전자상거래 등에서의 소비자보호에 관한 법률」에 따라 5년(계정을 삭제해도 남습니다), ⑥ 채팅 글은 90일·신고 기록은 1년, ⑦(기기 정보)·⑧은 90일 뒤 자동 삭제됩니다.
                        ※ 이용 목적: 계정 식별과 다른 기기에서 이어 하기, 게임 진행(사냥 정산·강화·거래·공성 등 결과의 결정과 기록), 구매 확인과 지급(환불·취소된 구매로 지급한 상품은 회수), 채팅 운영과 신고 처리, 비인가 프로그램·매크로·다계정·부정 거래 방지.
                        ※ 처리위탁: 게임 서버 운영과 데이터 보관은 Vultr Holdings, Inc.(대한민국 서울 리전 — 데이터는 국내에 보관), 인앱 결제 처리와 구매 확인, 계정 연동 확인, 기기 확인은 Android 는 Google LLC, iPhone 은 Apple Inc.(미국)가 맡습니다.
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 사용 비율을 해당 플랫폼에 회신할 수 있습니다.
                        ※ 이 앱은 Google AdMob 을 통해 보상형 광고(꺼 둔 보상 2배 등)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(IDFA·AAID), IP 주소에 기반한 대략적인 위치, 광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다.
                        광고 보상은 Google 이 회사 서버에 시청 완료를 알려 확인합니다. iOS 에서는 앱 추적 투명성(ATT) 요청에 허용한 경우에만 광고 식별자가 사용됩니다. 유럽경제지역(EEA)·영국·스위스 이용자에게는 Google 사용자 메시지 플랫폼(UMP)으로 광고 개인 맞춤 설정 동의를 요청합니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스(Firebase)로 이용 통계(앱 실행과 이용 시간, 레벨, 강화·뽑기 결과, 광고 시청, 구매한 상품, 기기 종류·국가 등)가 수집됩니다. 이름·이메일 등 개인을 직접 식별하는 정보는 포함하지 않습니다.
                        ※ 푸시 알림(선택): 이용자가 게임 알림을 켜고 기기의 알림 권한을 허용한 경우에만 알림을 받을 기기 식별값(푸시 토큰)과 앱 설치 구분값(해시), 운영체제 종류를 회사 서버에 보관하고, 캐릭터가 쓰러짐·기사단 지원 요청·필드 보스·공성 시작 등 게임 진행 소식을 보내는 데에만 씁니다. 알림 전송은 Google LLC(미국)의 Firebase Cloud Messaging 이 맡으며, 이때 푸시 토큰과 알림 내용이 암호화되어 전달됩니다.
                        게임 안 [설정]에서 알림을 끄거나 계정을 삭제하면 푸시 토큰을 바로 삭제하고, 270일 동안 접속하지 않아도 삭제합니다. 알림을 켜지 않아도 게임을 이용하는 데 제한이 없습니다.
                        ※ 계정 삭제: 게임 안 [설정 &gt; 계정 &gt; 계정 삭제]에서 계정과 서버에 보관된 정보를 직접 삭제할 수 있습니다(위 보유 기간에 따라 남는 기록 제외 · <a href="/haneulknights/delete" className="underline hover:text-zinc-900">계정·데이터 삭제 안내</a>). 이 앱은 만 14세 미만 아동을 대상으로 하지 않습니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">지붕 타는 개구리(Rooftop Frog):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(깬 단계와 별, 최고 점수, 설정)과 광고 제거 구매 기록은 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제되며 회사 서버로 전송되지 않습니다.
                        ※ 이 앱은 Google AdMob 을 통해 판과 판 사이의 전면 광고와 보상형 광고(이어하기, 단계 건너뛰기)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(Android 는 AAID, iPhone 은 이용자가 「추적 허용」에 동의한 경우에만 IDFA), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 Android 기기의 [설정 &gt; Google &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있고, iPhone 은 처음 실행할 때 추적 허용 여부를 물으며 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다.
                        광고 제거 상품을 구매하면 전면 광고가 나오지 않고, 이어하기·건너뛰기 보상을 광고 없이 바로 받습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스(Firebase)를 통해 이용 통계(앱 실행, 시작·성공·실패한 단계와 실패 사유, 이어하기와 건너뛰기, 조작 배우기 완료, 보상형 광고 시청, 광고 제거 구매, 기기 종류·국가 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 식별자로 구분되며 이름·이메일 등 개인을 직접 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정과 오류 수정 등 서비스 개선에 한정됩니다.
                        ※ 인앱 결제는 Android 는 Google Play 결제, iPhone 은 App Store 결제로 처리되며, 회사는 결제 수단 등 결제 정보를 받지 않습니다.
                        ※ 결제 확인: 상품을 구매하면 구매 토큰(Android) 또는 거래 번호와 구매를 기기에 묶기 위해 앱이 만든 무작위 값(iPhone)이 회사의 확인 서버(Vultr Holdings, Inc. · 대한민국 서울 리전)를 거쳐 Google 또는 Apple 에 전달되어 구매가 실제로 완료되었는지, 이후 환불 · 취소되었는지 확인하며, 환불 · 취소된 구매로 지급한 광고 제거는 회수합니다. 이 정보는 확인 서버에 저장되지 않으며, 서버는 IP 주소를 저장하지 않습니다(과도한 요청을 막기 위해 1분 동안만 메모리에 두고 지웁니다).
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 회사의 의견을 해당 플랫폼에 회신할 수 있습니다. 진행 기록과 사용량은 회신하지 않습니다.
                        유럽경제지역(EEA)·영국·스위스 및 미국 일부 주 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며,
                        동의한 뒤에도 게임 내 [설정 &gt; 광고 개인정보] 에서 언제든지 설정을 변경하거나 동의를 철회할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">펑! 철거왕(BOOM! Demolition):</span>
                        회원가입·로그인이 없으며 이름, 이메일, 전화번호 등 개인을 직접 식별하는 정보를 수집하지 않습니다.
                        게임 기록(진행한 판과 별, 코인·보석·충전권, 무기·개조·강화 상태, 도시, 발파 패스, 구매한 상품, 설정)은 암호화되어 사용자 기기 내부에만 저장되고 앱 삭제 시 함께 삭제되며 회사 서버로 전송되지 않습니다.
                        ※ 이 앱은 Google AdMob 을 통해 판과 판 사이의 전면 광고와 보상형 광고(결과 2배, 연료 추가, 무료 상자 등)를 제공하며, 이 과정에서 Google 및 광고 파트너가 광고 식별자(Android 는 AAID, iPhone 은 이용자가 「추적 허용」에 동의한 경우에만 IDFA), IP 주소에 기반한 대략적인 위치,
                        광고 노출·클릭 등 앱 상호작용 정보를 수집·이용할 수 있습니다. 이용 목적은 광고 게재, 광고 실적 측정, 부정 이용 방지이며 모든 전송은 암호화된 연결(HTTPS)로 이루어집니다.
                        자세한 내용은 <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 개인정보처리방침</a> 및{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google 파트너 사이트 정책</a>을 참고하시기 바랍니다.
                        이용자는 Android 기기의 [설정 &gt; Google &gt; 광고] 에서 광고 식별자를 재설정하거나 삭제할 수 있고, iPhone 은 처음 실행할 때 추적 허용 여부를 물으며 [설정 &gt; 개인정보 보호 및 보안 &gt; 추적] 에서 언제든 바꿀 수 있습니다. 광고 제거 상품을 구매하면 전면 광고가 나오지 않습니다.
                        ※ 서비스 개선을 위해 Google 애널리틱스(Firebase)를 통해 이용 통계(앱 실행, 시작하고 마친 판과 별 · 철거율, 쓴 무기, 필살기 사용, 보상형 광고 시청, 구매한 상품, 기기 종류·국가 등)가 수집됩니다.
                        이 통계는 앱 설치 시 생성되는 식별자로 구분되며 이름·이메일 등 개인을 직접 식별하는 정보를 포함하지 않고, 이용 목적은 게임 난이도 조정과 오류 수정 등 서비스 개선에 한정됩니다.
                        ※ 인앱 결제는 Android 는 Google Play 결제, iPhone 은 App Store 결제로 처리되며, 회사는 결제 수단 등 결제 정보를 받지 않습니다.
                        ※ 결제 확인: 상품을 구매하면 구매 토큰(Android) 또는 거래 번호와 구매를 기기에 묶기 위해 앱이 만든 무작위 값(iPhone)이 회사의 확인 서버(Vultr Holdings, Inc. · 대한민국 서울 리전)를 거쳐 Google 또는 Apple 에 전달되어 구매가 실제로 완료되었는지 확인합니다. 이 정보는 확인 서버에 저장되지 않으며, 서버는 IP 주소를 저장하지 않습니다(과도한 요청을 막기 위해 1분 동안만 메모리에 두고 지웁니다).
                        ※ 환불 요청 회신: 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소하면, 해당 플랫폼의 요청에 따라 그 구매의 상품 지급 여부와 회사의 의견을 해당 플랫폼에 회신할 수 있습니다. 진행 기록과 사용량은 회신하지 않습니다.
                        유럽경제지역(EEA)·영국·스위스 및 미국 일부 주 이용자에게는 Google 사용자 메시지 플랫폼(UMP)을 통해 광고 개인 맞춤 설정에 관한 동의를 요청하며,
                        동의한 뒤에도 게임 내 [설정 &gt; 광고 개인정보 설정] 에서 언제든지 설정을 변경하거나 동의를 철회할 수 있습니다.
                        이 앱은 만 13세 미만 아동을 대상으로 하지 않으며, 광고 수위는 청소년 등급 이하로 제한됩니다.
                    </li>
                </ul>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">3. 개인정보의 보유 및 이용기간</h2>
                <p>회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>회원 탈퇴 시까지 (단, 관계 법령 위반에 따른 수사·조사 등이 진행중인 경우에는 해당 수사·조사 종료 시까지)</li>
                    <li>관련 법령에 의한 정보보유 사유: 계약 또는 청약철회 등에 관한 기록 (5년), 소비자 불만 또는 분쟁처리에 관한 기록 (3년)</li>
                </ul>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">4. 개인정보의 제3자 제공</h2>
                <p>회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>이용자가 사전에 동의한 경우</li>
                    <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
                    <li>하늘바다(Haneulbada)와 하늘바다 : 기사단 전쟁(Haneulbada: Knights War)에서 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소한 경우, 해당 플랫폼(Apple Inc. · Google LLC)의 요청에 따라 그 구매의 상품 지급 여부와 사용 비율을 회신하기 위해 제공되는 경우</li>
                    <li>트위스트 잼(Twist Jam)·뽀꼬삐 원정대·지붕 타는 개구리(Rooftop Frog)·펑! 철거왕(BOOM! Demolition)·건라인(Gunline)·꼬마 원정대 키우기(HomeKeep)에서 이용자가 Apple 에 환불을 요청하거나 Google Play 결제를 카드사에서 취소한 경우, 해당 플랫폼(Apple Inc. · Google LLC)의 요청에 따라 그 구매의 상품 지급 여부와 회사의 의견을 회신하기 위해 제공되는 경우</li>
                    <li>키네틱코어(KineticCore)·건라인(Gunline)·꼬마 원정대 키우기(HomeKeep)·신전으로(To the Sanctum)·트위스트 잼(Twist Jam)·하늘바다(Haneulbada)·하늘바다 : 기사단 전쟁(Haneulbada: Knights War)·뽀꼬삐 원정대·지붕 타는 개구리(Rooftop Frog)·펑! 철거왕(BOOM! Demolition)의 광고 게재를 위해 Google AdMob 및 광고 파트너에게 광고 식별자, 대략적인 위치, 앱 상호작용 정보가 제공되는 경우</li>
                </ul>
                <p className="mt-3">
                    한편 키네틱코어(KineticCore)·건라인(Gunline)·꼬마 원정대 키우기(HomeKeep)·신전으로(To the Sanctum)·트위스트 잼(Twist Jam)·하늘바다(Haneulbada)·하늘바다 : 기사단 전쟁(Haneulbada: Knights War)·뽀꼬삐 원정대·지붕 타는 개구리(Rooftop Frog)·펑! 철거왕(BOOM! Demolition)의 이용 통계 분석은 Google 애널리틱스에 <span className="font-medium text-zinc-900">처리위탁</span>하고 있습니다.
                    이는 회사를 대신하여 통계를 처리하는 것으로 제3자 제공에 해당하지 않으며, 수탁자는 위탁 목적 외의 용도로 해당 정보를 이용할 수 없습니다.
                </p>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">5. 정보주체의 권리·의무 및 행사방법</h2>
                <p>이용자는 개인정보주체로서 다음과 같은 권리를 행사할 수 있습니다.</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>개인정보 열람 요구</li>
                    <li>오류 등이 있을 경우 정정 요구</li>
                    <li>삭제 요구</li>
                    <li>처리정지 요구</li>
                </ul>
                <p className="mt-2">권리 행사는 contact@damso.app 로 서면, 이메일 등을 통하여 하실 수 있으며 회사는 이에 대해 지체없이 조치하겠습니다.</p>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">6. 개인정보 보호책임자</h2>
                <p>회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.</p>
                <div className="mt-3 bg-zinc-50 p-4 rounded-lg text-sm">
                    <p>개인정보 보호책임자: 담소</p>
                    <p>이메일: contact@damso.app</p>
                </div>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">7. 개인정보처리방침 변경</h2>
                <p>이 개인정보처리방침은 2026년 12월 1일부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.</p>
            </section>
        </div>
    );
}

function PrivacyEn() {
    return (
        <div className="space-y-8 text-zinc-600">
            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">1. Purpose of Processing Personal Information</h2>
                <p>Damso (hereinafter "Company") processes personal information for the following purposes. Personal information being processed will not be used for purposes other than the following, and if the purpose of use changes, necessary measures such as obtaining separate consent will be implemented in accordance with the Personal Information Protection Act.</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Service provision and operation</li>
                    <li>Member management and identity verification</li>
                    <li>Customer inquiry and complaint handling</li>
                    <li>Service improvement and new service development</li>
                </ul>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">2. Personal Information Collected</h2>
                <p>The Company collects the following personal information for each app to provide services.</p>
                <h3 className="font-medium mt-4 mb-2 text-zinc-900">1) Common Items (All Apps)</h3>
                <ul className="list-disc pl-6">
                    <li>-</li>
                </ul>
                <h3 className="font-medium mt-4 mb-2 text-zinc-900">2) App-specific Items</h3>
                <ul className="list-disc pl-6">
                    <li>
                        <span className="font-medium text-zinc-900">Sync:</span>
                        Collects email, name, and profile photo during social login. Couple connection information, schedule data, and push notification tokens are stored on the server.
                    </li>
                    <li><span className="font-medium text-zinc-900">Scribbly (Memo App):</span> No server-side data collection (All data stored locally on device)</li>
                    <li><span className="font-medium text-zinc-900">QuickPick (Random Picker):</span> No server-side data collection (All data stored locally on device)</li>
                    {/* [Added] Until App */}
                    <li><span className="font-medium text-zinc-900">Until. (D-Day App):</span> No server-side data collection (All data stored locally on device)</li>
                    <li>
                        <span className="font-medium text-zinc-900">Gisado:</span>
                        Can be used without signing in; records made before signing in are stored only on the device and moved to the account upon sign-in. Collects email and name during social login (Google, Apple). Study logs (quiz results), push notification token (FCM) and target exam date are stored on the server.
                        * Study statistics are transmitted to an external AI service (Gemini API) for weakness analysis, but personally identifiable information is excluded and data is not used for AI training. * Anonymous usage statistics are collected via Firebase Analytics. * Account deletion: in the app under [My &gt; Delete account], the account and server data are deleted immediately (<a href="/gisado/delete" className="underline hover:text-zinc-900">deletion guide</a>).
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">KineticCore:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (best survival time, kill count, level, in-game currency, upgrade state, and settings) are stored only on the user's device, are deleted when the app is uninstalled, and are never transmitted to the Company's servers.
                        * This app serves rewarded ads (continue after death) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">How Google uses information from partner sites</a>.
                        Users may reset or delete the advertising identifier under [Settings &gt; Privacy &gt; Ads] on their device.
                        * For service improvement, anonymous usage statistics (play time, how a run ended, upgrades selected, help screen views, and similar) are collected through Google Analytics.
                        These statistics are distinguished only by a random identifier generated at app installation, contain no advertising identifier or directly identifying information, and are used solely to improve the service, such as tuning game difficulty.
                        The identifier is deleted when the app is uninstalled.
                        Users in the European Economic Area, the United Kingdom, and Switzerland are asked for consent to personalized advertising through
                        Google's User Messaging Platform (UMP), and may change those settings or withdraw consent at any time from
                        [Pause &gt; Ad Privacy Settings] inside the game.
                        This app is not directed to children under 13, and ad content is limited to a teen rating or below.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">Gunline:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (missions cleared and stars, Hard progress, hidden areas found, gold, parts and revive tickets, armory and weapon upgrades, check-in and daily supply records, remaining 30-Day Supply days, piggy bank balance, and settings and consent records) and purchase records are encrypted and stored only on the user's device, are deleted when the app is uninstalled, and are not stored on the Company's server. When a product is purchased, however, the purchase verification information described under "Purchase verification" below passes through the Company's verification server.
                        * This app serves rewarded ads that users choose to watch (getting back up after falling, double gold on the result screen, the daily supply crate) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID on Android; on iPhone, the IDFA only if the user allows tracking), approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        On Android, users can reset or delete the advertising identifier under [Settings &gt; Google &gt; Ads]; on iPhone, the app asks for tracking permission at first launch and users can change it at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking]. Buying the Remove Ads item grants rewarded-ad rewards immediately without ads.
                        * To improve the service, usage statistics (app launches, screens viewed and when the app was left, missions started, cleared and failed with progress and the result, distance and kills, gold and parts earned and spent, notification consent and game language, revives and rewarded ads watched, weapons picked up, prisoners rescued, shop use and items purchased, crashes and diagnostics, device type, country, and similar) are collected through Google Analytics (Firebase).
                        These statistics are identified by an identifier created when the app is installed, do not include information that directly identifies a person such as a name or email address, and are used only to improve the service, such as adjusting game difficulty and fixing errors.
                        * In-app purchases are processed by Google Play billing on Android and App Store billing on iPhone. The Company does not receive payment information such as payment methods.
                        * Purchase verification: when a product is purchased, the purchase token (Android) or the transaction ID and a random value created by the app to tie the purchase to the device (iPhone) pass through the Company's verification server (Vultr Holdings, Inc., Seoul, Republic of Korea region) to Google or Apple to confirm the purchase was completed and whether it was later refunded or cancelled; items granted for a refunded or cancelled purchase (gold, parts, revive tickets, Remove Ads, packs, the growth fund, the piggy bank, the remaining 30-Day Supply days) are taken back. This information is not stored on the verification server, and the server does not store IP addresses (they are kept in memory for one minute only to block excessive requests).
                        * Refund request replies: if a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, the Company may answer that platform's request with whether the item was delivered and the Company's opinion. Play records and usage are not sent.
                        * Update notice: at launch the app reads the latest version number and notices from www.damso.app. No personal information is sent.
                        * Promotional notifications: at first launch the app asks, as an optional choice, for consent to receive promotional notifications (check-in rewards and new mission reminders), and only with that consent schedules notifications on the device itself (in Korean the title is marked "(광고)", meaning advertising; none are sent between 9 p.m. and 8 a.m.). No information is sent to the Company's server or anywhere else for notifications; the dates of consent and refusal are stored only on the device and shown on screen. Consent can be withdrawn at any time in the game under [Settings &gt; Notifications] or in the device's notification settings.
                        Users in the European Economic Area (EEA), the United Kingdom, Switzerland, and certain U.S. states are asked for consent regarding ad personalization through Google's User Messaging Platform (UMP), and can change the setting or withdraw consent at any time in the game under [Settings &gt; Ad Privacy].
                        This app is not directed to children under 13, and ad content is limited to teen-rated or lower.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">HomeKeep (꼬마 원정대 키우기):</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (stage progress, gold, gems and keys held, equipment, companion, skill and growth state, check-in, quest and mailbox records, piggy bank balance, growth pass claim records, remaining ad buff time, and settings) and purchase records are encrypted and stored only on the user's device, are deleted when the app is uninstalled, and are not sent to the Company's server.
                        * This app serves rewarded ads that users choose to watch (double the rewards earned while away, attack, attack speed and gold buffs, dungeon tickets, and the shop ad gift) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID on Android; on iPhone, the IDFA only if the user allows tracking), approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        On Android, users can reset or delete the advertising identifier under [Settings &gt; Google &gt; Ads]; on iPhone, the app asks for tracking permission at first launch and users can change it at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking]. Buying the Remove Ads item grants rewarded-ad rewards immediately without ads.
                        * To improve the service, usage statistics (app launches, stages cleared, companion summons, dungeon attempts, rewarded ads watched and skipped, shop purchase taps and purchase results (completed, verification failed, taken back after refund), crashes and diagnostics, device type, country, and similar) are collected through Google Analytics (Firebase).
                        These statistics are identified by an identifier created when the app is installed, do not include information that directly identifies a person such as a name or email address, and are used only to improve the service, such as adjusting game difficulty and fixing errors.
                        * In-app purchases (gems, the starter adventurer pack, Remove Ads, the growth pass, the gem piggy bank, and 3x speed) are processed by Google Play billing on Android and App Store billing on iPhone. The Company does not receive payment information such as payment methods.
                        * Purchase verification: when a product is purchased, the purchase token (Android) or the transaction ID and a random value created by the app to tie the purchase to the device (iPhone) pass through the Company's verification server (Vultr Holdings, Inc., Seoul, Republic of Korea region) to Google or Apple to confirm the purchase was completed and whether it was later refunded or cancelled; items granted for a refunded or cancelled purchase (gems, Remove Ads, packs, the growth pass, 3x speed) are taken back. This information is not stored on the verification server, and the server does not store IP addresses (they are kept in memory for one minute only to block excessive requests).
                        * Refund request replies: if a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, the Company may answer that platform's request with whether the item was delivered and the Company's opinion. Play records and usage are not sent.
                        * Update notice: at launch the app reads the latest version number and notices from www.damso.app. No personal information is sent.
                        Users in the European Economic Area (EEA), the United Kingdom, Switzerland, and certain U.S. states are asked for consent regarding ad personalization through Google's User Messaging Platform (UMP), and can change the setting or withdraw consent at any time in the game under [Settings &gt; Ad Privacy Settings].
                        This app is not directed to children under 13, and ad content is limited to teen-rated or lower.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">To the Sanctum:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (deepest floor reached, clear count, monsters met and caught in the bestiary, in-game currency, upgrade state, rank, and settings) are stored only on the user's device, are deleted when the app is uninstalled, and are never transmitted to the Company's servers.
                        * This app serves rewarded ads (continue after a wipe, double gold after a run) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        Users can reset or delete the advertising identifier under [Settings &gt; Privacy &gt; Ads] on their device.
                        * To improve the service, anonymous usage statistics (floor reached, how a run ended, paths and rewards chosen, capture results, shop purchases, and similar) are collected through Google Analytics.
                        These statistics are distinguished only by a random identifier generated at install time, contain no advertising identifier or personally identifying information, and are used solely for service improvement such as difficulty tuning.
                        Uninstalling the app also deletes that identifier.
                        Users in the European Economic Area (EEA), the United Kingdom, and Switzerland are asked for consent regarding ad personalization through
                        Google's User Messaging Platform (UMP), and may reset the advertising identifier or turn off personalized ads at any time under [Settings &gt; Google &gt; Ads] on their device.
                        This app is not directed to children under 13, and ad content is limited to a teen rating or below.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">Twist Jam:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (level reached, coins and tools held, bakery decoration stages, whether ad removal was purchased, and settings) are stored on the user's device and, on iOS, also backed up to the user's own iCloud if the device is signed in, so play can continue on another device. On Android, they may be included in the device backup of the user's own Google account if Google backup is turned on. These records are never transmitted to the Company's servers, and the Company cannot access the user's iCloud or Google account backup.
                        * This app serves rewarded ads (continue, receive tools, double coins) and interstitial ads between levels through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (IDFA/AAID),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        On iOS, the advertising identifier is used only if the user allows the App Tracking Transparency (ATT) request; the game can be played without allowing it, and the choice can be changed at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking] on the device.
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        * In-app purchases are processed by Google Play billing on Android and App Store payments on iPhone. The Company does not receive payment information such as payment methods and does not store purchase history on its servers.
                        Users in the European Economic Area (EEA), the United Kingdom, and Switzerland are asked for consent regarding ad personalization through
                        Google's User Messaging Platform (UMP), and may change those settings or withdraw consent at any time from
                        [Settings &gt; Privacy Settings] inside the game.
                        This app is not directed to children under 13, and ad content is limited to a teen rating or below.
                        * To improve the service, anonymous usage statistics (app launches, levels started, cleared and failed with the reason, continues, bakery decoration purchases, rewarded ad views, and shop products purchased) are collected through Google Analytics, using a random identifier created by the app rather than the advertising identifier.
                        * Purchase verification: on iOS, when a product is purchased, the transaction ID and a random value created by the app to tie the purchase to the device pass through the Company's verification server to Apple to confirm the purchase was completed and whether it was later refunded; items granted for refunded purchases are taken back. This information is not stored on the verification server. If a user asks Apple for a refund, the Company may answer Apple's request with whether the item was delivered and the Company's opinion (play records and usage are not sent).
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">Pawpaw Expedition:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (animals owned and their levels, stage stars, fruit held, attendance and mission progress, daily challenge records, and settings) are stored only on the user's device and are deleted when the app is uninstalled.
                        For the Daily Challenge leaderboard only, a random identifier created when the app is first launched and the day's best number of rounds survived are sent to the Company's server. This identifier is not linked to any name, account, or device information, and the name shown on the leaderboard (e.g. "Brave Fox #1234") is generated automatically from it. Leaderboard records are deleted automatically after 8 days, and the server does not store IP addresses (they are kept in memory for one minute only to block excessive requests).
                        * This app serves ads through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID on Android; on iPhone, the IDFA only if the user allows tracking),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        On Android, users can reset or delete the advertising identifier under [Settings &gt; Google &gt; Ads]; on iPhone, the app asks for tracking permission at first launch and users can change it at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking].
                        * To improve the service, usage statistics (app launches, stages played and their results, egg hatching, shop use, crash and diagnostic information, and similar) are collected through Google Analytics.
                        These statistics are distinguished by an identifier generated at install time, contain no directly identifying information such as name or email address, and are used solely for service improvement such as difficulty tuning and bug fixing.
                        * In-app purchases are processed by Google Play billing on Android and App Store billing on iPhone. The Company does not receive payment information such as payment methods.
                        * Purchase verification: when a product is purchased, the purchase token (Android) or the transaction ID and a random value created by the app to tie the purchase to the device (iPhone) pass through the Company's verification server (Vultr Holdings, Inc., Seoul, Republic of Korea region) to Google or Apple to confirm the purchase was completed and whether it was later refunded or cancelled; items granted for refunded or cancelled purchases are taken back. This information is not stored on the verification server.
                        * Refund request replies: if a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, the Company may answer that platform's request with whether the item was delivered and the Company's opinion. Play records and usage are not sent.
                        Users in the European Economic Area (EEA), the United Kingdom, and Switzerland are asked for consent regarding ad personalization through Google's User Messaging Platform (UMP).
                        This app is not directed to children under 13, and ad content is limited to a teen rating or below.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">Haneulbada:</span>
                        No sign-up is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Story, combat, and hunting run on the device, and play records are stored on the device in encrypted form. When the game connects to the Company's server for cloud save, paid items, weapon enhancement, or the weekly ranking, the following is processed:
                        (1) Game account: a random account identifier issued by the server (stored on the server only as a hash) (2) Account link (optional): if the user chooses to link, the Google Play Games player ID on Android, or the user identifier Apple issues for this app only on iPhone (no name or email is received)
                        (3) Cloud save: play records encrypted with the account key, the save time, and the chapter and level reached per hero (the Company does not open the contents of play records) (4) Server ledger: paid items held, weapon enhancement level and accumulated failures
                        (5) Weekly ranking: hero, weekly boss battle record (damage) and its time — the ranking shows only the hero name and the last four characters of the account identifier (6) Purchase records: product, purchase time, Google Play order number or App Store transaction ID, and purchase verification data (on iPhone, including a value the app creates to tie the purchase to the account; no payment method information is received)
                        (7) Service logs: IP address, connection time, and a record of requests received by the server (including the two-letter country code of the device's region setting, which the app sends to select region-specific event rewards and notifications) (8) Ad performance (iPhone): whether the app was installed through Apple Search Ads, and the campaign, ad group, and keyword numbers (values Apple provides through AdServices; no name or device information is included).
                        * Retention: (1)–(5) until the account is deleted (destroyed without delay upon deletion); (6) five years under the Act on the Consumer Protection in Electronic Commerce; (7) and (8) automatically deleted after 90 days. Play records on the device are deleted with the app.
                        * Purposes: identifying the account and continuing on another device, verifying and delivering purchases (items granted for refunded or cancelled purchases are taken back), deciding and recording weapon enhancement results, compiling the weekly ranking and filtering abnormal records, preventing misuse such as unauthorized programs or request flooding, and measuring ad performance ((8)).
                        * Entrusted processing: game server operation and data storage by Vultr Holdings, Inc. (Seoul, Republic of Korea region — data is stored in Korea); in-app payment processing, purchase verification, and account link verification by Google LLC on Android and Apple Inc. on iPhone (United States and elsewhere, when purchasing or linking); the check in (8) is performed by Apple Inc.
                        * Refund request replies: if a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, the Company answers that platform's request with whether the item was delivered and the share used (the portion of the granted quantity that was used). Play records are not sent.
                        * This app serves rewarded ads (continue after falling, open one more chest, double quest rewards) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (IDFA/AAID),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        On iOS, the advertising identifier is used only if the user allows the App Tracking Transparency (ATT) request; the game can be played without allowing it, and the choice can be changed at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking] on the device. Buying the Remove Ads item grants the same rewards without ads.
                        * To improve the service, usage statistics (app launches and time played, the hero chosen, chapters completed, weapon enhancement results, rewarded ads watched, items purchased, weekly boss records, device type, country, and similar) are collected through Google Analytics (Firebase).
                        These statistics are identified by an identifier created when the app is installed, do not include information that directly identifies a person such as a name or email address, and are used only to improve the service, such as adjusting game difficulty and fixing errors.
                        * Promotional notifications: at first launch, together with consent to the Terms of Service and Privacy Policy (required), the app asks for optional consent to receive promotional notifications (story reminders and limited-time reward announcements), and only with that consent schedules notifications on the device itself (in Korean the title is marked "(광고)", meaning advertising; none are sent between 9 p.m. and 8 a.m.). No information is sent to the Company's server or anywhere else to send notifications; the dates of consent and refusal are stored only on the device and shown on screen. Consent can be withdrawn at any time in the game under [Menu &gt; Settings &gt; Notifications] or in the device's notification settings.
                        * Account deletion: the account and the information stored on the server can be deleted directly in the game under [Menu &gt; Account &gt; Delete account] (<a href="/haneulbada/delete" className="underline hover:text-zinc-900">data deletion guide</a>). This app is not directed to children under 14.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">Haneulbada: Knights War:</span>
                        No sign-up is required, and we do not collect name, phone number, date of birth, or address. An email address is received only when a user sends us an inquiry.
                        Because this is an online game played together with other users on the same server, the following information is processed on the company's servers while the game is played.
                        (1) Game account: a random member number created by the server and a login key (stored only as a hash). On the first screen the user chooses Google or Apple sign-in or "Play as Guest"; a guest's login key exists only on that device, so the account cannot be recovered after deleting the app or changing devices (it can be linked at any time in the game's Settings) (2) Account linking (optional): the Google Play Games player ID on Android or the user ID Apple gives only to this app on iPhone (stored only as a hash; no name or email)
                        (3) Game data: character name, level, gear, currency balances, knights order, rankings, field conflict records (enemies and bounties), enhancement, draw, fusion and crafting results, and market listings and trades (4) Currency ledger: every change of diamonds, salt and silver (amount, reason, time)
                        (5) Purchase records: product, purchase time, Google Play order number or App Store transaction ID, what was delivered, and refund or chargeback records (no payment method details) (6) Chat: messages sent (all, channel, knights order, whisper), time, recipient (whisper), block list, and reports
                        (7) Device information and device checks: OS and version, device model, language, app version, a random number created when the app is installed (kept for 90 days only as an irreversible hash, to detect abuse such as the same device being used by a restricted account), and the Google Play Integrity or Apple App Attest verdict (8) Access logs: IP address, access time, requests received and their results, and request frequency statistics (for macro detection).
                        * Information visible to other users: character name, level, knights order, rankings, chat messages, field position and conflict records are visible to other users on the same server.
                        * Retention: (1)(2)(3) and the verdicts in (7) until the account is deleted (destroyed without delay on deletion); (4)(5) for 5 years for disputes and refunds and under the Korean Act on Consumer Protection in Electronic Commerce (kept even after account deletion); chat messages in (6) for 90 days and reports for 1 year; device information in (7) and (8) are deleted automatically after 90 days.
                        * Purposes: identifying the account and continuing on another device, running the game (deciding and recording hunting, enhancement, trade and siege results), confirming and delivering purchases (items from refunded or cancelled purchases are recovered), chat moderation and handling reports, and preventing unauthorized programs, macros, multiple accounts and fraudulent trades.
                        * Processors: game server operation and data storage by Vultr Holdings, Inc. (Seoul, Republic of Korea region; data stored in Korea); in-app payment, purchase confirmation, account linking and device checks by Google LLC on Android and Apple Inc. on iPhone (United States).
                        * Refund request responses: when a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, whether the item was delivered and the share used may be provided to that platform at its request.
                        * This app offers rewarded ads (such as doubling offline rewards) through Google AdMob, during which Google and its advertising partners may collect and use the advertising identifier (IDFA/AAID), approximate location based on IP address, and app interaction data such as ad impressions and clicks.
                        Ad rewards are confirmed by Google notifying the company's server that the ad was watched. On iOS, the advertising identifier is used only if the user allows the App Tracking Transparency request. Users in the EEA, the UK and Switzerland are asked for consent to ad personalization through Google's User Messaging Platform (UMP).
                        * Usage statistics (app launches and play time, level, enhancement and draw results, ads watched, products purchased, device type, country, etc.) are collected through Google Analytics (Firebase) to improve the service. They contain no directly identifying information such as name or email.
                        * Push notifications (optional): only when the user turns on game notifications and allows them on the device, the company's server stores the identifier used to reach that device (push token), a hashed app installation identifier and the operating system, and uses them only to send news about the game in progress, such as the character being defeated, knights order calls for help, field bosses and the start of a siege. Delivery is handled by Google LLC (United States) through Firebase Cloud Messaging, which receives the push token and the notification content over an encrypted connection.
                        The push token is deleted immediately when the user turns notifications off in the game's [Settings] or deletes the account, and after 270 days without connecting. The game can be used without restriction with notifications off.
                        * Account deletion: the account and the information stored on the server can be deleted directly in the game under [Settings &gt; Account &gt; Delete account] (except records kept for the retention periods above; <a href="/haneulknights/delete" className="underline hover:text-zinc-900">account and data deletion</a>). This app is not directed to children under 14.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">Rooftop Frog:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (stages cleared and stars, best scores, and settings) and the Remove Ads purchase record are stored only on the user's device, are deleted when the app is uninstalled, and are not sent to the Company's server.
                        * This app serves interstitial ads between rounds and rewarded ads (continue, skip a stage) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID on Android; on iPhone, the IDFA only if the user allows tracking),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        On Android, users can reset or delete the advertising identifier under [Settings &gt; Google &gt; Ads]; on iPhone, the app asks for tracking permission at first launch and users can change it at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking].
                        Buying the Remove Ads item removes interstitial ads and grants the continue and skip rewards immediately without ads.
                        * To improve the service, usage statistics (app launches, stages started, cleared and failed with the reason, continues and skips, tutorial completion, rewarded ads watched, Remove Ads purchases, device type, country, and similar) are collected through Google Analytics (Firebase).
                        These statistics are identified by an identifier created when the app is installed, do not include information that directly identifies a person such as a name or email address, and are used only to improve the service, such as adjusting game difficulty and fixing errors.
                        * In-app purchases are processed by Google Play billing on Android and App Store billing on iPhone. The Company does not receive payment information such as payment methods.
                        * Purchase verification: when a product is purchased, the purchase token (Android) or the transaction ID and a random value created by the app to tie the purchase to the device (iPhone) pass through the Company's verification server (Vultr Holdings, Inc., Seoul, Republic of Korea region) to Google or Apple to confirm the purchase was completed and whether it was later refunded or cancelled; Remove Ads granted for a refunded or cancelled purchase is taken back. This information is not stored on the verification server, and the server does not store IP addresses (they are kept in memory for one minute only to block excessive requests).
                        * Refund request replies: if a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, the Company may answer that platform's request with whether the item was delivered and the Company's opinion. Play records and usage are not sent.
                        Users in the European Economic Area (EEA), the United Kingdom, Switzerland, and certain U.S. states are asked for consent regarding ad personalization through Google's User Messaging Platform (UMP),
                        and can change the setting or withdraw consent at any time in the game under [Settings &gt; Ad Privacy].
                        This app is not directed to children under 13, and ad content is limited to a teen rating or below.
                    </li>
                    <li>
                        <span className="font-medium text-zinc-900">BOOM! Demolition:</span>
                        No account or login is required, and no directly identifying information such as name, email address, or phone number is collected.
                        Game records (stages played and stars, coins, gems and charges, weapon, mod and upgrade state, city, Blast Pass, purchased items, and settings) are stored encrypted only on the user's device, are deleted when the app is uninstalled, and are not sent to the Company's server.
                        * This app serves interstitial ads between rounds and rewarded ads (double rewards, extra fuel, free chests, and similar) through Google AdMob. In this process, Google and its advertising partners may collect and use the advertising identifier (AAID on Android; on iPhone, the IDFA only if the user allows tracking),
                        approximate location derived from the IP address, and app interaction data such as ad impressions and clicks. The purposes are ad delivery, ad performance measurement, and fraud prevention, and all transmission uses an encrypted connection (HTTPS).
                        For details, see the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Privacy Policy</a> and{' '}
                        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Google Partner Sites Policy</a>.
                        On Android, users can reset or delete the advertising identifier under [Settings &gt; Google &gt; Ads]; on iPhone, the app asks for tracking permission at first launch and users can change it at any time under [Settings &gt; Privacy &amp; Security &gt; Tracking]. Buying the Remove Ads item removes interstitial ads.
                        * To improve the service, usage statistics (app launches, stages started and finished with stars and demolition rate, weapons used, special attacks used, rewarded ads watched, items purchased, device type, country, and similar) are collected through Google Analytics (Firebase).
                        These statistics are identified by an identifier created when the app is installed, do not include information that directly identifies a person such as a name or email address, and are used only to improve the service, such as adjusting game difficulty and fixing errors.
                        * In-app purchases are processed by Google Play billing on Android and App Store billing on iPhone. The Company does not receive payment information such as payment methods.
                        * Purchase verification: when a product is purchased, the purchase token (Android) or the transaction ID and a random value created by the app to tie the purchase to the device (iPhone) pass through the Company's verification server (Vultr Holdings, Inc., Seoul, Republic of Korea region) to Google or Apple to confirm the purchase was completed. This information is not stored on the verification server, and the server does not store IP addresses (they are kept in memory for one minute only to block excessive requests).
                        * Refund request replies: if a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, the Company may answer that platform's request with whether the item was delivered and the Company's opinion. Play records and usage are not sent.
                        Users in the European Economic Area (EEA), the United Kingdom, Switzerland, and certain U.S. states are asked for consent regarding ad personalization through Google's User Messaging Platform (UMP),
                        and can change the setting or withdraw consent at any time in the game under [Settings &gt; Ad privacy settings].
                        This app is not directed to children under 13, and ad content is limited to a teen rating or below.
                    </li>
                </ul>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">3. Retention and Use Period</h2>
                <p>The Company processes and retains personal information within the retention and use period prescribed by law or agreed upon when collecting personal information from the data subject.</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Until membership withdrawal (however, if investigation is in progress due to violation of related laws, until the end of such investigation)</li>
                    <li>Retention reasons under related laws: Records on contracts or withdrawal of subscription (5 years), Records on consumer complaints or dispute resolution (3 years)</li>
                </ul>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">4. Provision to Third Parties</h2>
                <p>The Company does not provide users' personal information to outside parties in principle. However, exceptions are made in the following cases:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>When the user has given prior consent</li>
                    <li>When required by law or when requested by investigative agencies following legal procedures</li>
                    <li>When, in Haneulbada or Haneulbada: Knights War, a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, and whether the item was delivered and the share used are provided to that platform (Apple Inc. or Google LLC) to answer its request</li>
                    <li>When, in Twist Jam, Pawpaw Expedition, Rooftop Frog, BOOM! Demolition, Gunline, or HomeKeep, a user asks Apple for a refund or has a Google Play payment reversed through their card issuer, and whether the item was delivered and the Company's opinion are provided to that platform (Apple Inc. or Google LLC) to answer its request</li>
                    <li>When the advertising identifier, approximate location, and app interaction data are provided to Google AdMob and its advertising partners in order to serve ads in KineticCore, Gunline, HomeKeep, To the Sanctum, Twist Jam, Haneulbada, Haneulbada: Knights War, Pawpaw Expedition, Rooftop Frog, and BOOM! Demolition</li>
                </ul>
                <p className="mt-3">
                    Separately, usage statistics analysis for KineticCore, Gunline, HomeKeep, To the Sanctum, Twist Jam, Haneulbada, Haneulbada: Knights War, Pawpaw Expedition, Rooftop Frog, and BOOM! Demolition is <span className="font-medium text-zinc-900">entrusted</span> to Google Analytics.
                    Google Analytics processes this data on the Company's behalf, which does not constitute provision to a third party, and the processor may not use the information for any purpose beyond the entrusted scope.
                </p>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">5. Rights of Data Subjects</h2>
                <p>Users may exercise the following rights as data subjects:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Request to access personal information</li>
                    <li>Request for correction if there are errors</li>
                    <li>Request for deletion</li>
                    <li>Request to suspend processing</li>
                </ul>
                <p className="mt-2">Rights can be exercised via written request or email to contact@damso.app, and the Company will take action without delay.</p>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">6. Privacy Officer</h2>
                <p>The Company has designated a Privacy Officer to handle complaints and remedies related to personal information processing.</p>
                <div className="mt-3 bg-zinc-50 p-4 rounded-lg text-sm">
                    <p>Privacy Officer: Damso</p>
                    <p>Email: contact@damso.app</p>
                </div>
            </section>

            <section>
                <h2 className="text-lg font-semibold text-zinc-900 mb-3">7. Changes to Privacy Policy</h2>
                <p>This Privacy Policy is effective from December 1, 2026. Any additions, deletions, or modifications will be announced through notices at least 7 days before implementation.</p>
            </section>
        </div>
    );
}

export default Privacy;