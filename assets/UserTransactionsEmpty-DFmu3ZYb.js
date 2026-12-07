import {j as s, B as l, i as d, V as u, q as m} from "./ui-BnvPZnM4.js";
import {e as j, r as x} from "./framework-C0iY2BGz.js";
import {p as f, ax as c, Y as w, gQ as S, gR as y, N as b, e3 as g, T as v} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import {B as C} from "./utils-CEzzEd5f.js";
function R({inputToken: e, outputToken: t, fontSize: n="14px", ui: i}) {
    const {t: a} = f()
      , r = j()
      , o = x.useMemo( () => i === "pro" ? "12px" : n, [n, i])
      , p = x.useCallback( () => {
        !e || !t || r(`/liquidity/add/${e.address}/${t.address}?path=${window.btoa(`/swap?input=${e.address}&output=${t.address}`)}`)
    }
    , [e, t, r]);
    return s.jsx(l, {
        mt: "8px",
        sx: {
            width: "100%",
            background: "#111936",
            padding: i === "pro" ? "12px" : "16px",
            borderRadius: "16px"
        },
        children: s.jsxs(c, {
            fullWidth: !0,
            align: "center",
            justify: "space-between",
            gap: "0 10px",
            children: [s.jsxs(c, {
                vertical: !0,
                gap: "4px 0",
                align: "flex-start",
                children: [s.jsx(d, {
                    sx: {
                        fontSize: o,
                        lineHeight: "16px"
                    },
                    children: a("liquidity.no.liquidity.available")
                }), s.jsx(d, {
                    sx: {
                        fontSize: o,
                        lineHeight: "16px"
                    },
                    children: a("liquidity.no.liquidity.add")
                })]
            }), s.jsx(l, {
                sx: {
                    minWidth: "103px"
                },
                children: s.jsx(u, {
                    variant: "contained",
                    size: "small",
                    onClick: p,
                    children: a("swap.add.liquidity")
                })
            })]
        })
    })
}
function k({type: e, ui: t, position: n="right"}) {
    const i = w()
      , [a,r] = x.useState(!1)
      , [o] = S(e)
      , p = () => {
        r(!1)
    }
      , h = () => {
        r(!a)
    }
    ;
    return s.jsx(m, {
        onClickAway: p,
        children: s.jsxs(l, {
            sx: {
                position: "relative",
                "& img": {
                    cursor: "pointer"
                }
            },
            children: [s.jsxs(c, {
                gap: "0 4px",
                onClick: h,
                sx: {
                    cursor: "pointer",
                    padding: "4px 8px",
                    borderRadius: "40px",
                    height: t === "pro" ? "auto" : "32px",
                    background: t === "pro" ? i.palette.background.level1 : i.palette.background.level2
                },
                children: [s.jsxs(d, {
                    sx: {
                        fontSize: "12px",
                        color: "text.primary"
                    },
                    children: [new C(o).div(1e3).toString(), "%"]
                }), s.jsx("img", {
                    src: "/images/setting.svg",
                    alt: ""
                })]
            }), a && s.jsx(l, {
                sx: {
                    position: "absolute",
                    top: "30px",
                    zIndex: 10,
                    ...n === "right" ? {
                        right: 0
                    } : {
                        left: 0
                    }
                },
                children: s.jsx(y, {
                    type: e,
                    onClose: () => r(!1)
                })
            })]
        })
    })
}
function E({onClick: e}) {
    return s.jsx(b, {
        tip: s.jsx(g, {
            components: {
                highlight: s.jsx(v, {
                    to: "/swap",
                    onClick: e,
                    children: s.jsx(g, {
                        children: "begin swap"
                    })
                })
            },
            i18nKey: "swap.transactions.empty"
        })
    })
}
export {R as C, k as S, E as U};
