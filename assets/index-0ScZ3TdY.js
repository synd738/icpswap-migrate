import {j as e, i as s, B as x, ai as K} from "./ui-BnvPZnM4.js";
import {d8 as J, p as C, Y as I, bI as W, bJ as T, d9 as Q, da as Z, a7 as R, bK as f, a0 as O, M as N, ax as i, db as X, dc as U, am as b, b1 as ee, a$ as B, ay as D, dd as te, c7 as H, de as re, Z as se, df as v, dg as oe, aZ as E, cq as _, dh as ne} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import {B as g} from "./utils-CEzzEd5f.js";
import {r as a} from "./framework-C0iY2BGz.js";
import {a as ie} from "./charts-CRu8sP5a.js";
import {u as $} from "./web3-BQMQBCb0.js";
import {I as ae} from "./InfoWrapper-CkRdGe-v.js";
import {u as q} from "./useTokenAnalysis-C0AQukDd.js";
import {u as le} from "./useFarmGlobalData-BOzrRMjy.js";
import {u as ce} from "./useIntervalGlobalData-DgmvQ1CN.js";
import {u as de} from "./useSwapChartData-CbnfioHd.js";
import {u as pe} from "./token-Bbp8BYH9.js";
import {u as xe} from "./calls-BOemC2H_.js";
import "./i18nInstance-DGufFWHp.js";
import "./calls-C-gxlwAL.js";
var ue = function(r, o, t, n) {
    function d(c) {
        return c instanceof t ? c : new t(function(l) {
            l(c)
        }
        )
    }
    return new (t || (t = Promise))(function(c, l) {
        function m(u) {
            try {
                p(n.next(u))
            } catch (w) {
                l(w)
            }
        }
        function h(u) {
            try {
                p(n.throw(u))
            } catch (w) {
                l(w)
            }
        }
        function p(u) {
            u.done ? c(u.value) : d(u.value).then(m, h)
        }
        p((n = n.apply(r, o || [])).next())
    }
    )
};
function fe(r) {
    return $({
        queryKey: ["useTokenBurned", r],
        queryFn: () => ue(this, void 0, void 0, function*() {
            var o;
            if (r)
                return (o = yield J("/info/tokens/burned", {
                    ledgerId: r
                })) === null || o === void 0 ? void 0 : o.data
        }),
        enabled: !!r
    })
}
const me = "https://ic-api.internetcomputer.org/api/v3";
function he() {
    return $({
        queryKey: ["useIcpBlocks"],
        queryFn: async () => {
            const r = await fetch(`${me}/metrics/block-rate`).catch( () => {}
            );
            if (!r)
                return {
                    blocks: void 0,
                    secondBlocks: void 0
                };
            const o = await r.json();
            return {
                blocks: o.block_rate[0][0],
                secondBlocks: o.block_rate[0][1]
            }
        }
    })
}
function ge() {
    const {t: r} = C()
      , o = I()
      , t = W(T.address)
      , {data: n} = Q(T.address)
      , {data: d} = q(T.address)
      , c = Z()
      , {data: l} = he()
      , m = l?.blocks
      , h = l?.secondBlocks
      , p = a.useMemo( () => R(n) || R(t) ? null : f(O(n, T.decimals).multipliedBy(t.price).toString()), [n, t])
      , u = a.useMemo( () => R(d) || R(t) ? null : f(new g(d.marketAmount).multipliedBy(t.price).toString()), [d, t]);
    return e.jsxs(N, {
        level: 3,
        sx: {
            padding: "32px",
            "@media(max-width: 640px)": {
                padding: "16px"
            }
        },
        children: [e.jsxs(i, {
            gap: "0 8px",
            sx: {
                "@media(max-width: 640px)": {
                    flexDirection: "column",
                    gap: " 16px 0",
                    alignItems: "flex-start"
                }
            },
            children: [e.jsxs(i, {
                gap: "0 8px",
                children: [e.jsx(X, {
                    logo: T.logo,
                    size: "24px"
                }), e.jsxs(i, {
                    gap: "0 4px",
                    children: [e.jsx(s, {
                        color: "text.primary",
                        fontWeight: 500,
                        fontSize: "18px",
                        children: "ICP"
                    }), e.jsx(s, {
                        fontSize: "12px",
                        children: "(Internet Computer)"
                    })]
                })]
            }), e.jsx(x, {
                sx: {
                    padding: "4px 12px",
                    borderRadius: "30px",
                    background: o.palette.background.level4
                },
                children: e.jsxs(s, {
                    children: ["1 ICP = ", c || "--", " T Cycles"]
                })
            })]
        }), e.jsx(x, {
            sx: {
                margin: "30px 0 0 0"
            },
            children: e.jsxs(x, {
                sx: {
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    "@media(max-width: 640px)": {
                        gridTemplateColumns: "1fr",
                        gap: "24px 0"
                    }
                },
                children: [e.jsxs(x, {
                    children: [e.jsx(s, {
                        children: r("common.price")
                    }), e.jsxs(i, {
                        gap: "0 4px",
                        align: "flex-end",
                        children: [e.jsx(s, {
                            sx: {
                                margin: "14px 0 0 0",
                                fontSize: "20px",
                                fontWeight: 500,
                                color: "text.primary"
                            },
                            children: t ? f(t.price) : "--"
                        }), e.jsx(U, {
                            value: t?.priceChange24H,
                            fontSize: "16px"
                        })]
                    })]
                }), e.jsxs(x, {
                    children: [e.jsx(s, {
                        children: r("common.market.cap")
                    }), e.jsx(s, {
                        sx: {
                            margin: "14px 0 0 0",
                            fontSize: "20px",
                            fontWeight: 500,
                            color: "text.primary"
                        },
                        children: b(u) ? u : "--"
                    })]
                }), e.jsxs(x, {
                    children: [e.jsx(s, {
                        children: r("common.fully.diluted.cap")
                    }), e.jsx(s, {
                        sx: {
                            margin: "14px 0 0 0",
                            fontSize: "20px",
                            fontWeight: 500,
                            color: "text.primary"
                        },
                        children: b(p) ? p : "--"
                    })]
                }), e.jsxs(x, {
                    children: [e.jsx(s, {
                        children: r("common.blocks")
                    }), e.jsx(s, {
                        sx: {
                            margin: "14px 0 0 0",
                            fontSize: "20px",
                            fontWeight: 500,
                            color: "text.primary"
                        },
                        children: m ? new g(m).toFormat() : "--"
                    })]
                }), e.jsxs(x, {
                    children: [e.jsx(s, {
                        children: r("common.blocks.each.second")
                    }), e.jsx(s, {
                        sx: {
                            margin: "14px 0 0 0",
                            fontSize: "20px",
                            fontWeight: 500,
                            color: "text.primary"
                        },
                        children: h ? new g(h).toFixed(2) : "--"
                    })]
                })]
            })
        })]
    })
}
const L = a.createContext({});
function j({label: r, value: o, tooltip: t}) {
    return e.jsxs(x, {
        sx: {
            flex: 1
        },
        children: [e.jsxs(i, {
            gap: "0 5px",
            children: [e.jsx(s, {
                component: "div",
                children: r
            }), t ? e.jsx(ee, {
                tips: t
            }) : null]
        }), e.jsx(s, {
            color: "text.primary",
            sx: {
                fontSize: "20px",
                fontWeight: 500,
                margin: "12px 0 0 0"
            },
            children: o
        })]
    })
}
function M({title: r, children: o}) {
    const t = I();
    return e.jsxs(x, {
        sx: {
            width: "100%",
            borderRadius: "24px",
            border: `1px solid ${t.palette.border[2]}`,
            background: t.palette.background.level4,
            padding: "20px 32px",
            cursor: "pointer",
            [t.breakpoints.down("sm")]: {
                padding: "16px 15px"
            },
            "&.footer": {
                padding: "16px 24px",
                [t.breakpoints.down("sm")]: {
                    padding: "16px 24px"
                }
            },
            "& .arrow": {
                display: "none"
            },
            "&:hover": {
                "& .arrow": {
                    display: "block"
                }
            }
        },
        children: [e.jsxs(i, {
            justify: "space-between",
            children: [r, e.jsx(x, {
                className: "arrow",
                children: e.jsx(K, {
                    color: "#ffffff"
                })
            })]
        }), o]
    })
}
function je() {
    const {t: r} = C()
      , {setFarmTVL: o} = a.useContext(L)
      , t = le();
    return a.useEffect( () => {
        t && o(t.stakeTokenTVL)
    }
    , [o, t]),
    e.jsx(B, {
        to: "/info-farm",
        children: e.jsx(M, {
            title: e.jsxs(i, {
                gap: "0 12px",
                children: [e.jsx(D, {
                    src: "/images/info/overview-farm.svg",
                    sizes: "40px"
                }), e.jsx(s, {
                    color: "text.primary",
                    fontWeight: 500,
                    fontSize: "18px",
                    children: "Farm"
                })]
            }),
            children: e.jsxs(i, {
                vertical: !0,
                gap: "32px 0",
                align: "flex-start",
                sx: {
                    margin: "32px 0 0 0"
                },
                children: [e.jsx(j, {
                    label: r("common.tvl"),
                    value: t.stakeTokenTVL ? f(t.stakeTokenTVL) : "--",
                    tooltip: r`The cumulative value of positions staked across all live farming pools.`
                }), e.jsx(j, {
                    label: r("common.total.rewarding.value"),
                    value: t.rewardTokenTVL ? f(t?.rewardTokenTVL) : "--",
                    tooltip: r`The total value of rewards distributed by live farming pools.`
                }), e.jsx(j, {
                    label: r("common.total.rewarded.value"),
                    value: t.rewardedTokenTVL ? f(t.rewardedTokenTVL) : "--",
                    tooltip: r`The total value of rewards distributed by finished farming pools.`
                }), e.jsx(j, {
                    label: r("common.total.pools"),
                    value: t?.farmAmount?.toString() ?? "--",
                    tooltip: r`The total number of farming pools, including those that are unstart, live, and finished.`
                })]
            })
        })
    })
}
function ve() {
    const {t: r} = C()
      , o = te()
      , {setStakeTVL: t} = a.useContext(L)
      , {data: n} = ce()
      , {tvl: d, tvlValue: c, rewardedValue: l, rewardingValue: m, totalPools: h} = a.useMemo( () => {
        if (!n || !o)
            return {};
        const p = new g(n.valueOfStaking).times(o).toNumber()
          , u = f(p)
          , w = f(new g(n.valueOfRewarded).times(o).toNumber())
          , P = f(new g(n.valueOfRewardsInProgress).times(o).toNumber());
        return {
            tvl: u,
            rewardedValue: w,
            rewardingValue: P,
            totalPools: n.totalPools.toString(),
            totalStaker: n.totalStaker,
            tvlValue: p
        }
    }
    , [n, o]);
    return a.useEffect( () => {
        c && t(c)
    }
    , [c, t]),
    e.jsx(B, {
        to: "/info-stake",
        children: e.jsx(M, {
            title: e.jsxs(i, {
                gap: "0 12px",
                children: [e.jsx(D, {
                    src: "/images/info/overview-stake.svg",
                    sizes: "40px"
                }), e.jsx(s, {
                    color: "text.primary",
                    fontWeight: 500,
                    fontSize: "18px",
                    children: "Stake"
                })]
            }),
            children: e.jsxs(i, {
                vertical: !0,
                gap: "32px 0",
                align: "flex-start",
                sx: {
                    margin: "32px 0 0 0"
                },
                children: [e.jsx(j, {
                    label: r("common.tvl"),
                    value: d ?? "--",
                    tooltip: r("common.tvl.tips")
                }), e.jsx(j, {
                    label: r("common.total.rewarding.value"),
                    value: m ?? "--",
                    tooltip: r("stake.total.value.rewards.descriptions")
                }), e.jsx(j, {
                    label: r("common.total.rewarded.value"),
                    value: l ?? "--",
                    tooltip: r("stake.total.value.rewarded.descriptions")
                }), e.jsx(j, {
                    label: r("common.total.pools"),
                    value: h ?? "--",
                    tooltip: r("info.stake.total.pools.descriptions")
                })]
            })
        })
    })
}
function be() {
    const {t: r} = C()
      , {setSwapTVL: o} = a.useContext(L)
      , {data: t} = de();
    return a.useEffect( () => {
        t && o(t.tvlUSD)
    }
    , [o, t]),
    e.jsx(B, {
        to: "/info-swap",
        children: e.jsx(M, {
            title: e.jsxs(i, {
                gap: "0 12px",
                children: [e.jsx(D, {
                    src: "/images/info/overview-swap.svg",
                    sizes: "40px"
                }), e.jsx(s, {
                    color: "text.primary",
                    fontWeight: 500,
                    fontSize: "18px",
                    children: "Swap"
                })]
            }),
            children: e.jsxs(i, {
                vertical: !0,
                gap: "32px 0",
                align: "flex-start",
                sx: {
                    margin: "32px 0 0 0"
                },
                children: [e.jsx(j, {
                    label: r("common.tvl"),
                    value: t ? f(t.tvlUSD) : "--"
                }), e.jsx(j, {
                    label: r("common.total.volume"),
                    value: t ? f(t?.volumeUSD) : "--"
                }), e.jsx(j, {
                    label: r("swap.total.trading.pairs"),
                    value: t ? t.totalTradingPairs : "--"
                }), e.jsx(j, {
                    label: r("swap.total.users"),
                    value: t?.totalUsers === void 0 ? "--" : H(Number(t.totalUsers))
                })]
            })
        })
    })
}
function we() {
    const {t: r} = C()
      , o = I()
      , [t,n] = a.useState(null)
      , [d,c] = a.useState(null)
      , [l,m] = a.useState(null)
      , {data: h} = re()
      , p = a.useMemo( () => {
        if (b(t) && b(d) && b(l))
            return new g(t).plus(d).plus(l)
    }
    , [t, d, l]);
    return e.jsx(L.Provider, {
        value: {
            swapTVL: t,
            farmTVL: d,
            stakeTVL: l,
            setFarmTVL: c,
            setStakeTVL: m,
            setSwapTVL: n
        },
        children: e.jsx(x, {
            sx: {
                width: "100%"
            },
            children: e.jsxs(N, {
                level: 3,
                children: [e.jsx(s, {
                    fontSize: "18px",
                    color: "text.primary",
                    fontWeight: 500,
                    children: "ICPSwap"
                }), e.jsxs(x, {
                    sx: {
                        background: o.palette.background.level4,
                        borderRadius: "24px",
                        padding: "24px 0",
                        display: "flex",
                        margin: "32px 0 0 0",
                        border: "1px solid #38446C"
                    },
                    children: [e.jsxs(i, {
                        sx: {
                            flex: "50%"
                        },
                        vertical: !0,
                        gap: "16px 0",
                        align: "center",
                        children: [e.jsx(s, {
                            children: "TVL"
                        }), e.jsx(s, {
                            sx: {
                                fontSize: "24px",
                                fontWeight: 500,
                                color: "text.primary"
                            },
                            children: b(p) ? f(p.toString()) : "--"
                        })]
                    }), e.jsxs(i, {
                        sx: {
                            flex: "50%"
                        },
                        vertical: !0,
                        gap: "16px 0",
                        children: [e.jsx(s, {
                            children: r("common.token.list")
                        }), e.jsx(s, {
                            sx: {
                                fontSize: "24px",
                                fontWeight: 500,
                                color: "text.primary"
                            },
                            children: r("info.overview.tokens", {
                                amount: h ? h.length : "--"
                            })
                        })]
                    })]
                }), e.jsxs(x, {
                    sx: {
                        margin: "24px 0 0 0",
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                        "@media(max-width: 640px)": {
                            gridTemplateColumns: "1fr"
                        }
                    },
                    children: [e.jsx(be, {}), e.jsx(ve, {}), e.jsx(je, {})]
                })]
            })
        })
    })
}
const ke = 350
  , ye = 290
  , A = "#5669DC"
  , F = "#8492C4";
function Se() {
    const r = I()
      , o = se()
      , t = a.useRef(null)
      , n = a.useRef(null)
      , d = a.useRef("")
      , [c,l] = a.useState(!1)
      , {data: m, isPending: h} = pe({
        tokenId: v.address,
        level: "d1",
        page: 1,
        limit: 30
    })
      , p = a.useMemo( () => {
        if (m?.content)
            return [...m.content].reverse()
    }
    , [m])
      , u = a.useMemo( () => p?.length ? p.slice(p.length > 30 ? p.length - 30 : 0, p.length).map(S => [oe(S.beginTime) * 1e3, Number(S.close)]) : [], [p])
      , w = o ? ke : ye;
    a.useEffect( () => {
        const y = () => n.current?.resize();
        window.addEventListener("resize", y);
        const S = t.current
          , k = typeof ResizeObserver < "u" ? new ResizeObserver( () => {
            n.current?.resize()
        }
        ) : null;
        return S && k && k.observe(S),
        () => {
            window.removeEventListener("resize", y),
            k?.disconnect()
        }
    }
    , []),
    a.useEffect( () => {
        if (!u.length) {
            d.current = "",
            n.current?.dispose(),
            n.current = null,
            l(!1);
            return
        }
        const y = JSON.stringify(u);
        d.current !== y && (d.current = y,
        l(!1));
        let k = !1;
        return (async () => k || !t.current || (n.current || (n.current = ie(t.current, void 0, {
            renderer: "canvas"
        })),
        n.current.setOption({
            backgroundColor: "transparent",
            grid: {
                left: 4,
                right: 8,
                top: 12,
                bottom: 4,
                containLabel: !0
            },
            xAxis: {
                type: "time",
                axisLine: {
                    show: !1
                },
                axisTick: {
                    show: !1
                },
                axisLabel: {
                    color: F,
                    fontSize: 12,
                    fontFamily: "'Poppins','Roboto',sans-serif",
                    fontWeight: 400,
                    formatter: z => E(z).format("MM.DD h:mm A")
                },
                splitLine: {
                    show: !1
                }
            },
            yAxis: {
                type: "value",
                position: "right",
                scale: !0,
                axisLine: {
                    show: !1
                },
                axisTick: {
                    show: !1
                },
                axisLabel: {
                    color: F,
                    fontSize: 12,
                    fontFamily: "'Poppins','Roboto',sans-serif",
                    fontWeight: 400,
                    formatter: z => new g(z).toFormat(6)
                },
                splitLine: {
                    show: !1
                }
            },
            tooltip: {
                trigger: "axis",
                axisPointer: {
                    type: "line",
                    lineStyle: {
                        color: A,
                        opacity: .5
                    }
                },
                backgroundColor: r.palette.background.level1,
                borderWidth: 0,
                borderRadius: 12,
                padding: [8, 16],
                textStyle: {
                    color: "#fff",
                    fontSize: 12,
                    fontFamily: "'Poppins','Roboto',sans-serif"
                },
                formatter: z => {
                    const V = z[0];
                    if (!V?.value)
                        return "";
                    const G = E(V.value[0]).format("MM/DD/YYYY h:mm")
                      , Y = f(V.value[1]);
                    return `${G}<br/>${Y}`
                }
            },
            series: [{
                type: "line",
                smooth: !0,
                showSymbol: !1,
                symbolSize: 10,
                lineStyle: {
                    width: 3,
                    color: A
                },
                areaStyle: {
                    color: {
                        type: "linear",
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: "rgba(86, 105, 220, 0.5)"
                        }, {
                            offset: 1,
                            color: "rgba(17, 25, 54, 0)"
                        }]
                    }
                },
                data: u
            }]
        }, {
            notMerge: !0
        }),
        !k && (n.current?.resize(),
        l(!0))))(),
        () => {
            k = !0
        }
    }
    , [u, r.palette.background.level1]),
    a.useEffect( () => () => {
        n.current?.dispose(),
        n.current = null
    }
    , []);
    const P = h || u.length > 0 && !c;
    return e.jsxs(x, {
        sx: {
            position: "relative",
            width: "100%"
        },
        children: [e.jsx(x, {
            sx: {
                display: P ? "block" : "none",
                width: "100%",
                height: o ? "100%" : "290px",
                background: r.palette.background.level3,
                position: "absolute",
                top: 0,
                left: 0,
                zIndex: 1
            }
        }), e.jsx(x, {
            ref: t,
            sx: {
                width: "100%",
                height: w
            }
        })]
    })
}
function Te() {
    const {t: r} = C()
      , o = I()
      , t = W(v.address)
      , n = W(T.address)
      , {data: d} = xe(v.address)
      , {data: c} = q(v.address)
      , {data: l} = fe(v.address)
      , m = a.useMemo( () => {
        if (b(c) && b(t))
            return new g(c.marketAmount).multipliedBy(t.price).toString()
    }
    , [c, t])
      , h = a.useMemo( () => {
        if (b(d) && b(t))
            return O(d, v.decimals).multipliedBy(t.price).toString()
    }
    , [d, t]);
    return e.jsxs(x, {
        sx: {
            display: "grid",
            width: "100%",
            gridTemplateColumns: "1fr 320px",
            "@media(max-width: 640px)": {
                gridTemplateColumns: "1fr",
                gap: "20px"
            }
        },
        children: [e.jsxs(i, {
            sx: {
                background: o.palette.background.level3,
                padding: "32px",
                borderTopLeftRadius: "24px",
                borderBottomLeftRadius: "24px",
                "@media(max-width: 640px)": {
                    borderTopRightRadius: "24px",
                    borderBottomRightRadius: "24px",
                    padding: "16px"
                }
            },
            vertical: !0,
            align: "flex-start",
            children: [e.jsxs(i, {
                justify: "space-between",
                fullWidth: !0,
                sx: {
                    "@media(max-width: 640px)": {
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: "10px 0"
                    }
                },
                children: [e.jsxs(i, {
                    gap: "0 12px",
                    children: [e.jsx(_, {
                        size: "36px",
                        logo: v.logo,
                        tokenId: v.address
                    }), e.jsxs(i, {
                        align: "flex-end",
                        gap: "0 8px",
                        children: [e.jsx(s, {
                            sx: {
                                color: "text.primary",
                                fontWeight: 500,
                                fontSize: "24px"
                            },
                            children: "ICS"
                        }), e.jsx(s, {
                            sx: {
                                fontSize: "16px"
                            },
                            children: "ICPSwap Token"
                        })]
                    })]
                }), t && n ? e.jsxs(s, {
                    children: ["1 ICS = ", new g(t.price).dividedBy(n.price).toFormat(5), " ICP"]
                }) : null]
            }), e.jsx(i, {
                justify: "space-between",
                fullWidth: !0,
                sx: {
                    margin: "16px 0 0 0"
                },
                children: e.jsxs(i, {
                    gap: "0 8px",
                    align: "flex-end",
                    children: [e.jsx(s, {
                        sx: {
                            color: "text.primary",
                            fontWeight: 500,
                            fontSize: "32px"
                        },
                        children: t ? ne(t.price) : "--"
                    }), e.jsx(U, {
                        value: t?.priceChange24H
                    })]
                })
            }), e.jsx(x, {
                sx: {
                    margin: "32px 0 0 0",
                    width: "100%"
                },
                children: e.jsx(Se, {})
            })]
        }), e.jsxs(i, {
            vertical: !0,
            align: "stretch",
            sx: {
                height: "100%",
                background: o.palette.background.level4,
                borderTopRightRadius: "24px",
                borderBottomRightRadius: "24px",
                gap: "40px 0",
                padding: "32px",
                "@media(max-width: 640px)": {
                    borderTopLeftRadius: "24px",
                    borderBottomLeftRadius: "24px",
                    padding: "16px"
                }
            },
            children: [e.jsxs(i, {
                vertical: !0,
                gap: "16px 0",
                align: "flex-start",
                children: [e.jsx(s, {
                    fontSize: "16px",
                    children: r("common.market.cap")
                }), e.jsx(s, {
                    fontSize: "28px",
                    fontWeight: 500,
                    color: "text.primary",
                    children: m ? f(m) : "--"
                })]
            }), e.jsxs(i, {
                vertical: !0,
                gap: "16px 0",
                align: "flex-start",
                children: [e.jsx(s, {
                    fontSize: "16px",
                    children: r("common.fully.diluted.cap")
                }), e.jsx(s, {
                    fontSize: "28px",
                    fontWeight: 500,
                    color: "text.primary",
                    children: h ? f(h) : "--"
                })]
            }), e.jsxs(i, {
                vertical: !0,
                gap: "16px 0",
                align: "flex-start",
                children: [e.jsx(s, {
                    fontSize: "16px",
                    children: r("common.amount.burned")
                }), e.jsxs(i, {
                    vertical: !0,
                    gap: "8px",
                    align: "flex-start",
                    children: [e.jsxs(i, {
                        gap: "4px",
                        children: [e.jsx(s, {
                            fontSize: "28px",
                            fontWeight: 500,
                            color: "text.primary",
                            children: l ? new g(l).toFormat(2) : "--"
                        }), e.jsx(_, {
                            logo: v.logo,
                            tokenId: v.address,
                            size: "20px"
                        })]
                    }), e.jsxs(s, {
                        fontSize: "16px",
                        children: ["~", l && t ? f(new g(l).multipliedBy(t.price).toString()) : "--"]
                    })]
                })]
            }), e.jsxs(i, {
                vertical: !0,
                gap: "16px 0",
                align: "flex-start",
                children: [e.jsx(s, {
                    fontSize: "16px",
                    children: "Holders"
                }), e.jsx(s, {
                    fontSize: "28px",
                    fontWeight: 500,
                    color: "text.primary",
                    children: c ? H(c.holders) : "--"
                })]
            })]
        })]
    })
}
function Ue() {
    return e.jsx(ae, {
        children: e.jsxs(i, {
            fullWidth: !0,
            vertical: !0,
            align: "flex-start",
            gap: "20px 0",
            children: [e.jsx(Te, {}), e.jsx(ge, {}), e.jsx(we, {})]
        })
    })
}
export {Ue as default};
