// 게임 저장소가 만든 마크다운 문서를 그대로 그린다 (2026-12-16 · 기사단 전쟁 확률 정보).
// 확률 숫자를 이 사이트에 손으로 옮겨 적지 않으려는 것 — 문서는 게임의 표에서 만들어진 사본을 그대로 읽는다.
// 쓰는 꼴만: 머리(## ###) · 문단 · 목록(- · 한 단계 들여쓴 「  - 」) · 표(|) · 인용(>) · 가로줄(---) · **굵게** · `코드` · [글](주소).
// HTML 은 그리지 않는다(<!-- --> 주석은 건너뜀) — 글은 모두 React 글자로 들어가 스크립트가 끼어들 수 없다.

const inline = (text, key = 0) => {
    const out = [];
    const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;
    let last = 0;
    let m;
    let i = 0;
    while ((m = re.exec(text)) !== null) {
        if (m.index > last) out.push(text.slice(last, m.index));
        const t = m[0];
        const k = `${key}-${i++}`;
        if (t.startsWith('**')) out.push(<b key={k} className="font-semibold text-zinc-900">{t.slice(2, -2)}</b>);
        else if (t.startsWith('`')) out.push(<code key={k} className="text-[0.9em] bg-zinc-100 rounded px-1">{t.slice(1, -1)}</code>);
        else {
            const mm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(t);
            const href = mm[2];
            const safe = /^(https?:|mailto:|\/)/.test(href) ? href : '#';
            out.push(<a key={k} href={safe} className="underline hover:text-zinc-900">{mm[1]}</a>);
        }
        last = m.index + t.length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
};

const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());

export default function Markdown({ source, skipTitle = true }) {
    const lines = source.replace(/<!--[\s\S]*?-->/g, '').split('\n');
    const blocks = [];
    let i = 0;
    let n = 0;
    while (i < lines.length) {
        const line = lines[i];
        const k = n++;
        if (line.trim() === '') { i++; continue; }
        if (line.startsWith('# ')) { if (!skipTitle) blocks.push(<h1 key={k} className="text-2xl font-semibold text-zinc-900">{inline(line.slice(2), k)}</h1>); i++; continue; }
        if (line.startsWith('## ')) { blocks.push(<h2 key={k} className="text-lg font-semibold text-zinc-900 mt-10 mb-3">{inline(line.slice(3), k)}</h2>); i++; continue; }
        if (line.startsWith('### ')) { blocks.push(<h3 key={k} className="font-semibold text-zinc-900 mt-6 mb-2">{inline(line.slice(4), k)}</h3>); i++; continue; }
        if (/^-{3,}\s*$/.test(line)) { blocks.push(<hr key={k} className="my-8 border-zinc-200" />); i++; continue; }
        if (line.startsWith('|')) {
            const rows = [];
            while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i++; }
            const head = cells(rows[0]);
            const body = rows.slice(rows.length > 1 && /^\|[\s:|-]+\|?\s*$/.test(rows[1]) ? 2 : 1).map(cells);
            blocks.push(
                <div key={k} className="overflow-x-auto my-3">
                    <table className="w-full text-sm border-collapse">
                        <thead><tr className="border-b border-zinc-200 text-zinc-900">
                            {head.map((h, j) => <th key={j} className="text-left py-2 pr-4 whitespace-nowrap">{inline(h, `${k}h${j}`)}</th>)}
                        </tr></thead>
                        <tbody>{body.map((r, ri) => (
                            <tr key={ri} className="border-b border-zinc-100">
                                {r.map((c, j) => <td key={j} className="py-1.5 pr-4">{inline(c, `${k}r${ri}c${j}`)}</td>)}
                            </tr>
                        ))}</tbody>
                    </table>
                </div>);
            continue;
        }
        if (line.startsWith('- ')) {
            // 한 단계 들여쓴 목록(「  - 」)은 바로 위 항목 밑에 붙인다
            const items = [];
            while (i < lines.length && /^( {2,4})?- /.test(lines[i])) {
                if (lines[i].startsWith('- ')) items.push({ t: lines[i].slice(2), sub: [] });
                else if (items.length) items[items.length - 1].sub.push(lines[i].replace(/^ +- /, ''));
                i++;
            }
            blocks.push(<ul key={k} className="list-disc pl-6 my-2 space-y-1">{items.map((it, j) => (
                <li key={j}>{inline(it.t, `${k}-${j}`)}
                    {it.sub.length > 0 && <ul className="list-[circle] pl-6 mt-1 space-y-1">{it.sub.map((t, q) => <li key={q}>{inline(t, `${k}-${j}-${q}`)}</li>)}</ul>}
                </li>))}</ul>);
            continue;
        }
        if (/^\d+\. /.test(line)) {
            // 번호 목록(약관의 호) — 적힌 번호를 그대로 보인다
            const items = [];
            while (i < lines.length && /^\d+\. /.test(lines[i])) { items.push(lines[i]); i++; }
            blocks.push(<ol key={k} className="pl-4 my-2 space-y-1">{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ol>);
            continue;
        }
        if (line.startsWith('>')) {
            const q = [];
            while (i < lines.length && lines[i].startsWith('>')) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
            blocks.push(<blockquote key={k} className="border-l-4 border-zinc-200 pl-4 my-3 text-zinc-500">{inline(q.join(' '), k)}</blockquote>);
            continue;
        }
        const p = [];
        while (i < lines.length && lines[i].trim() !== '' && !/^(#|\||( {2,4})?- |\d+\. |>|-{3,}\s*$)/.test(lines[i])) { p.push(lines[i]); i++; }
        blocks.push(<p key={k} className="my-3">{inline(p.join(' '), k)}</p>);
    }
    return <div className="text-zinc-600 leading-relaxed break-keep">{blocks}</div>;
}
