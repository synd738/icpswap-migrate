import {j as t, aB as X, p as Q, E as Z, T as J, aC as K, i as I, B as z, V as ee, F as te, be as ne} from "./ui-BnvPZnM4.js";
import {dj as se, aC as ae, ar as Y, gT as re, gU as oe, gV as ie, aF as le, gG as ce, p as U, r as ue, as as de, a0 as F, aO as R, aH as G, am as D, a7 as v, ca as pe, b_ as me, ax as k, b$ as fe, T as H, ao as xe, eB as he, fo as ge, fp as be, eC as we, fh as je, Y as Se, w as Te, gW as ke, gX as ye, M as E, gY as ve, gZ as O, c6 as Ce, a$ as _e} from "./index-NygmfV9U.js";
import {F as P} from "./dfinity_wallet-CEYUCaCY.js";
import {B as _} from "./utils-CEzzEd5f.js";
import {r as i} from "./framework-C0iY2BGz.js";
import "./charts-CRu8sP5a.js";
import "./web3-BQMQBCb0.js";
import {u as Be} from "./useReclaim-AenN-eWC.js";
var Ae = function(e, r, n, o) {
    function f(s) {
        return s instanceof n ? s : new n(function(m) {
            m(s)
        }
        )
    }
    return new (n || (n = Promise))(function(s, m) {
        function c(d) {
            try {
                u(o.next(d))
            } catch (y) {
                m(y)
            }
        }
        function w(d) {
            try {
                u(o.throw(d))
            } catch (y) {
                m(y)
            }
        }
        function u(d) {
            d.done ? s(d.value) : f(d.value).then(c, w)
        }
        u((o = o.apply(e, r || [])).next())
    }
    )
};
function Me(e) {
    return Ae(this, void 0, void 0, function*() {
        const r = yield(yield se(e, !0)).getUserWithdrawQueue();
        return ae(r).data
    })
}
const Fe = [{
    value: 0
}, {
    value: 25
}, {
    value: 50
}, {
    value: 75
}, {
    value: 100
}]
  , q = Q(e => ({
    root: {
        color: "#54C081",
        padding: "8px 0",
        "& .MuiSlider-rail": {
            height: "4px",
            backgroundColor: "#4F5A84"
        },
        "& .MuiSlider-thumb": {
            width: "16px",
            height: "16px",
            border: "2px solid #8492C4",
            marginLeft: "5px",
            color: "#111936",
            "&:hover": {
                boxShadow: "none"
            },
            "&.Mui-focusVisible": {
                boxShadow: "none"
            }
        },
        "& .MuiSlider-mark": {
            width: "2px",
            height: "8px",
            backgroundColor: e.palette.background.level4,
            top: "50%",
            transform: "translate(0, -50%)",
            opacity: 1,
            "&.MuiSlider-markActive": {
                backgroundColor: e.palette.background.level4
            }
        },
        "& .MuiSlider-mark[data-index='0']": {
            display: "none"
        }
    },
    tooltip: {}
}))
  , Ie = Z( ({className: e, ...r}) => t.jsx(J, {
    ...r,
    classes: {
        popper: e
    }
}))( () => ({
    [`& .${K.tooltip}`]: {
        backgroundColor: "#ffffff",
        color: "#000",
        fontWeight: 500,
        fontSize: "12px"
    },
    "& .MuiTooltip-arrow": {
        color: "#ffffff"
    }
}))
  , Re = e => {
    const {children: r, value: n} = e
      , o = q();
    return t.jsx(Ie, {
        placement: "top",
        arrow: !0,
        title: `${n}%`,
        className: o.tooltip,
        children: r
    })
}
;
function Le(e) {
    const r = q();
    return t.jsx(X, {
        ...e,
        className: r.root,
        marks: Fe,
        valueLabelDisplay: "auto",
        components: {
            ValueLabel: Re
        }
    })
}
function We() {
    const e = Y()
      , r = re()
      , n = oe()
      , o = ie();
    return i.useCallback(async ({amount: f, token: s, pool: m}) => {
        if (!e)
            return;
        const c = le(f, s.decimals).toFixed(0)
          , w = m.id
          , u = async () => ce(s) ? await o(s, c, w) : await r({
            token: s,
            amount: c,
            poolId: w,
            standard: s.standard
        })
          , d = async () => await n({
            token: s,
            amount: c,
            poolId: w,
            standard: s.standard
        });
        return await u() ? await d() : !1
    }
    , [e, n, o, r])
}
function ze({open: e, onClose: r, token: n, pool: o, onDepositSuccess: f}) {
    const {t: s} = U()
      , m = Y()
      , [c,w] = ue()
      , [u,d] = i.useState(!1)
      , [y,C] = i.useState(0)
      , [l,h] = i.useState("")
      , {result: a} = de({
        tokenId: n.address,
        account: m
    })
      , x = i.useMemo( () => {
        if (!(!a || !n) && !new _(a).isEqualTo(0))
            return F(new _(a).minus(n.transFee), n.decimals).toString()
    }
    , [a, n])
      , g = i.useCallback( () => {
        x && (h(x),
        C(100))
    }
    , [x])
      , b = i.useCallback( (M, p) => {
        if (C(p),
        a && n) {
            if (new _(a).isLessThan(n.transFee))
                return;
            const B = F(new _(a).minus(n.transFee), n.decimals).multipliedBy(p).dividedBy(100);
            h(B.toString())
        }
    }
    , [a, n])
      , S = i.useCallback(M => {
        const p = M.target.value;
        if (h(p),
        p === "") {
            C(0);
            return
        }
        x && (new _(p).isGreaterThan(x) ? C(100) : C(Number(new _(p).dividedBy(x).multipliedBy(100).toFixed(1))))
    }
    , [x])
      , j = We()
      , A = i.useCallback(async () => {
        if (!l || !n || !o || u)
            return;
        r(),
        d(!0);
        const M = c(s("common.deposit.amount", {
            amount: `${R(l)} ${n.symbol}`
        }), G.loading)
          , p = await j({
            amount: l,
            token: n,
            pool: o
        });
        w(M),
        p && (c("Deposit successfully", G.success),
        f()),
        d(!1)
    }
    , [c, w, j, l, r, n, o, u, f, s])
      , T = i.useMemo( () => {
        if (l === "")
            return s("common.enter.input.amount");
        if (D(a) && new _(a).isLessThan(l))
            return s("common.error.insufficient.balance");
        if (v(a) || !n || v(x))
            return s`Confirm`;
        if (new _(x).isLessThan(l))
            return s("common.error.insufficient.balance")
    }
    , [l, a, n, x, s]);
    return t.jsxs(pe, {
        open: e,
        title: s`Deposit`,
        onClose: r,
        background: "level1",
        children: [t.jsx(me, {
            fullWidth: !0,
            placeholder: s("common.enter.input.amount"),
            numericProps: {
                decimalScale: Number(n.decimals),
                allowNegative: !1,
                maxLength: 15
            },
            value: l,
            onChange: S
        }), t.jsxs(k, {
            sx: {
                margin: "12px 0 0 0"
            },
            gap: "0 4px",
            children: [t.jsxs(I, {
                children: ["Balance: ", a && n ? F(a, n.decimals).toFormat() : "--"]
            }), t.jsx(fe, {
                onClick: g
            })]
        }), t.jsx(z, {
            mt: "20px",
            sx: {
                padding: "0 10px 0 0"
            },
            children: t.jsx(Le, {
                value: y,
                onChange: b
            })
        }), t.jsx(ee, {
            size: "large",
            variant: "contained",
            fullWidth: !0,
            sx: {
                margin: "20px 0 0 0 "
            },
            onClick: A,
            disabled: T !== void 0,
            children: T ?? s`Confirm`
        })]
    })
}
function V({token: e, pool: r, fontSize: n, onDepositSuccess: o}) {
    const {t: f} = U()
      , [s,m] = i.useState(!1);
    return t.jsxs(t.Fragment, {
        children: [t.jsx(H, {
            onClick: () => m(!0),
            sx: {
                fontSize: n
            },
            children: f("common.deposit")
        }), s && r && e ? t.jsx(ze, {
            open: s,
            onClose: () => m(!1),
            pool: r,
            token: e,
            onDepositSuccess: o
        }) : null]
    })
}
function W({token: e, pool: r, balances: n, onReclaimSuccess: o, fontSize: f, userWithdrawQueue: s}) {
    const {t: m} = U()
      , [c,w] = i.useState(!1)
      , u = i.useMemo( () => !e || n.length === 0 ? [] : n.reduce( (l, h) => l.concat([h.token0.address === e.address ? [h.balance0, h.type] : [h.balance1, h.type]]), []).filter( ([l]) => l > e.transFee), [e, n])
      , d = Be()
      , y = i.useCallback(async () => {
        !e || c || !r || u.length === 0 || (w(!0),
        await Promise.all(u.map(async ([l,h]) => await d({
            token: e,
            poolId: r.id,
            type: h,
            balance: l,
            refresh: () => o()
        }))),
        w(!1))
    }
    , [u, c, e, r, o, d])
      , C = i.useMemo( () => {
        if (v(e) || v(s))
            return !0;
        const l = s.items.find(h => h.token.address === e.address);
        return !!(D(l) || !u || u.length === 0 || !e)
    }
    , [u, e, s]);
    return t.jsxs(k, {
        gap: "0 8px",
        children: [t.jsx(H, {
            onClick: y,
            sx: {
                fontSize: f
            },
            disabled: C,
            children: m("common.withdraw")
        }), c ? t.jsx(te, {
            size: f === "14px" ? 14 : 12,
            sx: {
                color: "#ffffff"
            }
        }) : null]
    })
}
const De = {
    token0TotalAmount: BigInt(0),
    items: [],
    token1TotalAmount: BigInt(0)
};
function Ue(e, r) {
    const n = xe()
      , [o,f] = i.useState(!1)
      , [s,m] = i.useState(void 0)
      , c = he();
    return i.useEffect( () => {
        async function w() {
            if (v(n) || v(e))
                return;
            const u = {
                fee: BigInt(e.fee),
                key: "",
                tickSpacing: BigInt(e.tickSpacing),
                token0: {
                    address: e.token0.address,
                    standard: e.token0.standard
                },
                token1: {
                    address: e.token1.address,
                    standard: e.token1.standard
                },
                canisterId: P.fromText(e.id)
            }
              , d = async () => !c || c === we.Oisy ? De : await Me(e.id)
              , y = async () => {
                const a = ge.fromPrincipal(P.fromText(n)).toUint8Array()
                  , x = async b => {
                    let S;
                    try {
                        S = b.standard.includes("DIP20") ? BigInt(0) : await je({
                            canisterId: b.address,
                            address: e.id,
                            sub: a
                        })
                    } catch (j) {
                        console.error(j)
                    }
                    return S ?? BigInt(0)
                }
                  , g = await Promise.all([x(e.token0), x(e.token1)]);
                return {
                    ...u,
                    type: "unDeposit",
                    balance0: g[0],
                    balance1: g[1]
                }
            }
              , C = async () => {
                const a = await be(e.id, P.fromText(n));
                return {
                    ...u,
                    type: "unUsed",
                    balance0: a?.balance0 ?? BigInt(0),
                    balance1: a?.balance1 ?? BigInt(0)
                }
            }
              , l = async () => {
                const a = await Promise.all([y(), C(), d()]);
                return [(a[0] ? [a[0]] : []).concat(a[1] ?? []), a[2]]
            }
            ;
            f(!0);
            const h = await l();
            m(h),
            f(!1)
        }
        w()
    }
    , [n, e, r, c]),
    i.useMemo( () => ({
        loading: o,
        result: s
    }), [o, s])
}
const Pe = Q(e => ({
    wrapper: {
        padding: "12px 10px",
        "&.border": {
            borderBottom: `1px solid ${e.palette.background.level3}`
        }
    }
}));
function He({pool: e, fontSize: r="14px", ui: n, refreshKey: o, bg1: f, onInputTokenClick: s, inputToken: m, background: c="level1", borderRadius: w="16px"}) {
    const u = Se()
      , d = Pe()
      , {reclaim: y} = Te()
      , {refreshTriggers: C, setRefreshTriggers: l} = ke()
      , {result: h} = Ue(e, o ? C[o] : void 0)
      , [a,x] = h ?? [[], void 0]
      , {token0: g, token1: b} = i.useMemo( () => e ? {
        token0: e.token0,
        token1: e.token1
    } : {}, [e])
      , {token0TotalAmount: S, token1TotalAmount: j} = i.useMemo( () => {
        if (!g || !b || !a || a.length === 0)
            return {};
        const {token0TotalAmount: B, token1TotalAmount: L} = a.reduce( ($, N) => ({
            token0TotalAmount: $.token0TotalAmount + N.balance0,
            token1TotalAmount: $.token1TotalAmount + N.balance1
        }), {
            token0TotalAmount: BigInt(0),
            token1TotalAmount: BigInt(0)
        });
        return {
            token0TotalAmount: B.toString(),
            token1TotalAmount: L.toString()
        }
    }
    , [g, b, a])
      , A = i.useCallback( () => {
        l && D(o) && l(o),
        l(ye)
    }
    , [l, o])
      , T = i.useMemo( () => n === "pro" ? "12px" : r, [r, n])
      , M = i.useCallback( (B, L) => {
        v(m) || v(L) || m.address === B.address && s && s(L)
    }
    , [m, s])
      , p = i.useMemo( () => {
        if (v(g) || v(b) || v(S) || v(j))
            return [];
        const B = [];
        return S && new _(S).isGreaterThan(g.transFee) && B.push({
            token: g,
            amount: S
        }),
        j && new _(j).isGreaterThan(b.transFee) && B.push({
            token: b,
            amount: j
        }),
        B
    }
    , [g, b, S, j]);
    return D(e) ? t.jsxs(t.Fragment, {
        children: [p.length > 0 ? t.jsx(E, {
            padding: n === "pro" ? "10px" : "16px 24px",
            borderRadius: n === "pro" ? "12px" : w,
            level: c === "level1" ? 1 : c === "level2" ? 2 : 3,
            children: t.jsxs(k, {
                fullWidth: !0,
                gap: "0 8px",
                children: [t.jsx(k, {
                    children: t.jsx(ne, {
                        size: 14,
                        color: ve.danger
                    })
                }), t.jsxs(k, {
                    wrap: "wrap",
                    children: [t.jsxs(I, {
                        fontSize: T,
                        children: ["You have", " ", R(F(p[0].amount, p[0].token.decimals).toString()), " ", p[0].token.symbol, " to"]
                    }), " ", t.jsx(W, {
                        pool: e,
                        token: p[0].token,
                        balances: a,
                        onReclaimSuccess: A,
                        fontSize: T,
                        userWithdrawQueue: x
                    }), p.length > 1 ? t.jsxs(t.Fragment, {
                        children: [t.jsxs(I, {
                            fontSize: T,
                            children: [", and", " ", R(F(p[1].amount, p[1].token.decimals).toString()), " ", p[1].token.symbol, " to"]
                        }), " ", t.jsx(W, {
                            pool: e,
                            token: p[1].token,
                            balances: a,
                            onReclaimSuccess: A,
                            fontSize: T,
                            userWithdrawQueue: x
                        })]
                    }) : null]
                })]
            })
        }) : null, y === "true" ? t.jsx(E, {
            padding: "16px 24px",
            level: 1,
            children: t.jsxs(z, {
                sx: {
                    background: f ?? u.palette.background.level2,
                    borderRadius: "12px",
                    margin: "14px 0 0 0"
                },
                children: [t.jsx(z, {
                    className: `${d.wrapper} ${n} border`,
                    children: t.jsxs(k, {
                        justify: "space-between",
                        children: [t.jsxs(k, {
                            gap: "0 4px",
                            children: [t.jsx(O, {}), t.jsxs(I, {
                                sx: {
                                    fontSize: T,
                                    cursor: "pointer"
                                },
                                onClick: () => M(e.token0, S),
                                children: [g?.symbol ?? "--", ":", " ", S && g ? R(F(S, g.decimals).toString()) : "--"]
                            })]
                        }), t.jsxs(k, {
                            gap: n === "pro" ? "0 10px" : "0 16px",
                            children: [t.jsx(V, {
                                pool: e,
                                token: g,
                                onDepositSuccess: A,
                                fontSize: T
                            }), t.jsx(W, {
                                pool: e,
                                token: g,
                                balances: a,
                                onReclaimSuccess: A,
                                fontSize: T,
                                userWithdrawQueue: x
                            })]
                        })]
                    })
                }), t.jsx(z, {
                    className: `${d.wrapper} ${n}`,
                    children: t.jsxs(k, {
                        justify: "space-between",
                        children: [e ? t.jsxs(k, {
                            gap: "0 4px",
                            children: [t.jsx(O, {}), t.jsxs(I, {
                                sx: {
                                    fontSize: T,
                                    cursor: "pointer"
                                },
                                onClick: () => M(e.token1, j),
                                children: [b?.symbol ?? "--", ":", " ", j && b ? R(F(j, b.decimals).toString()) : "--"]
                            })]
                        }) : t.jsx(Ce, {
                            loading: !0,
                            size: "3px",
                            color: "#ffffff"
                        }), t.jsxs(k, {
                            gap: n === "pro" ? "0 10px" : "0 16px",
                            children: [t.jsx(V, {
                                pool: e,
                                token: b,
                                onDepositSuccess: A,
                                fontSize: T
                            }), t.jsx(W, {
                                pool: e,
                                token: b,
                                balances: a,
                                onReclaimSuccess: A,
                                fontSize: T,
                                userWithdrawQueue: x
                            })]
                        })]
                    })
                })]
            })
        }) : null]
    }) : null
}
function qe({poolId: e, fontSize: r="14px", ui: n, borderRadius: o="16px", background: f=1}) {
    const {t: s} = U();
    return t.jsx(E, {
        padding: n === "pro" ? "10px" : "16px 24px",
        borderRadius: n === "pro" ? "12px" : o,
        level: f,
        children: t.jsx(k, {
            fullWidth: !0,
            children: t.jsxs(k, {
                sx: {
                    fontSize: r ?? "14px"
                },
                children: [t.jsxs(I, {
                    sx: {
                        fontSize: r ?? "14px"
                    },
                    children: [s("swap.missing.tokens"), " "]
                }), t.jsx(_e, {
                    to: `/swap/withdraw?type=pair&poolId=${e}`,
                    color: "secondary",
                    children: s("common.check.here")
                })]
            })
        })
    })
}
export {He as R, qe as T};
