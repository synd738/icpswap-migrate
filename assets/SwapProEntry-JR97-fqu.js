import {j as t} from "./ui-BnvPZnM4.js";
import {Y as n, am as o, gS as p, ax as x} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {e as m, r as c} from "./framework-C0iY2BGz.js";
function f({inputToken: a, outputToken: r, limit: s}) {
    const i = n()
      , e = m()
      , d = c.useCallback( () => {
        o(a) && o(r) ? e(`/swap/pro?input=${a.address}&output=${r.address}${s ? `&tab=${p.Limit}` : ""}`) : e(`/swap/pro${s ? `tab=${p.Limit}` : ""}`)
    }
    , [e, a, r, s]);
    return t.jsx(x, {
        onClick: d,
        sx: {
            width: "32px",
            height: "32px",
            cursor: "pointer",
            padding: "4px 8px",
            borderRadius: "40px",
            background: i.palette.background.level2
        },
        children: t.jsx("img", {
            width: "16px",
            height: "16px",
            src: "/images/pro-entry.svg",
            alt: ""
        })
    })
}
export {f as S};
