import {j as e, B as o, i as l, as as y} from "./ui-BnvPZnM4.js";
import {cX as b, Y as f, ax as j, p as v, ao as I, ca as A, aX as C, a$ as P, c7 as w, bE as k, cq as S, gK as R, aZ as W, fx as M, em as E, gL as L, ce as z, a0 as B, M as F, gM as O, gN as U, gO as q, gP as N} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import {B as h} from "./utils-CEzzEd5f.js";
import {r as x} from "./framework-C0iY2BGz.js";
import "./web3-BQMQBCb0.js";
import "./charts-CRu8sP5a.js";
import {U as $, S as _, C as D} from "./UserTransactionsEmpty-DFmu3ZYb.js";
import {S as K} from "./SwapProEntry-JR97-fqu.js";
import {W as X} from "./Wrapper-CQ_a5rEr.js";
import {b as Y} from "./base-IRaxCa9g.js";
import {S as u} from "./SwapTransactionPriceTip-nDpXcbgw.js";
import {R as H, T as J} from "./ToReclaim-BV996s4l.js";
import "./i18nInstance-DGufFWHp.js";
import "./useReclaim-AenN-eWC.js";
function Z({children: s, buttons: n}) {
    return e.jsxs(X, {
        children: [n ? e.jsx(o, {
            sx: {
                margin: "0 0 16px 0"
            },
            children: e.jsx(b, {
                tabs: n
            })
        }) : null, e.jsx(o, {
            children: s
        })]
    })
}
function G({children: s}) {
    return e.jsx(Z, {
        children: s
    })
}
function Q({onClick: s}) {
    const n = f();
    return e.jsx(j, {
        onClick: s,
        sx: {
            width: "32px",
            height: "32px",
            cursor: "pointer",
            borderRadius: "40px",
            background: n.palette.background.level2
        },
        justify: "center",
        children: e.jsx("img", {
            width: "16px",
            height: "16px",
            src: "/images/swap/transactions.svg",
            alt: ""
        })
    })
}
function V({transaction: s}) {
    const n = f()
      , i = x.useMemo( () => w(new h(s.token0AmountIn).isEqualTo(0) ? s.token0AmountOut : s.token0AmountIn), [s])
      , t = x.useMemo( () => w(new h(s.token1AmountIn).isEqualTo(0) ? s.token1AmountOut : s.token1AmountIn), [s])
      , r = s.token0Symbol
      , a = s.token1Symbol
      , [,p] = k(s.token0LedgerId)
      , [,c] = k(s.token1LedgerId);
    return e.jsxs(o, {
        sx: {
            padding: "12px 0",
            display: "flex",
            gap: "0 12px",
            alignItems: "center",
            cursor: "pointer",
            "&:hover": {
                background: n.palette.background.level2
            },
            "@media(max-width: 640px)": {
                padding: "10px 12px"
            }
        },
        children: [e.jsxs(o, {
            sx: {
                display: "flex"
            },
            children: [e.jsx(S, {
                logo: p?.logo,
                size: "24px",
                tokenId: p?.address
            }), e.jsx(S, {
                logo: c?.logo,
                size: "24px",
                sx: {
                    margin: "0 0 0 -6px"
                }
            })]
        }), e.jsxs(o, {
            sx: {
                flex: 1
            },
            children: [e.jsxs(o, {
                sx: {
                    display: "flex",
                    justifyContent: "space-between"
                },
                children: [e.jsx(l, {
                    children: e.jsx(R, {
                        transaction: s
                    })
                }), e.jsx(l, {
                    sx: {
                        fontSize: "12px"
                    },
                    children: W(Number(s.txTime)).format(M)
                })]
            }), e.jsx(l, {
                color: "text.primary",
                sx: {
                    fontSize: "16px",
                    fontWeight: 500,
                    margin: "8px 0 0 0",
                    display: "flex",
                    alignItems: "center"
                },
                component: "div",
                children: E(s.actionType) === "Swap" ? e.jsxs(e.Fragment, {
                    children: [i, " ", e.jsx(u, {
                        symbol: r,
                        price: s.token0Price
                    }), " ", e.jsx(l, {
                        sx: {
                            fontSize: "16px",
                            fontWeight: 500,
                            position: "relative",
                            top: "-1px",
                            color: "text.primary"
                        },
                        children: "→"
                    }), " ", t, " ", e.jsx(u, {
                        symbol: a,
                        price: s.token1Price
                    })]
                }) : e.jsxs(e.Fragment, {
                    children: [i, " ", e.jsx(u, {
                        symbol: r,
                        price: s.token0Price
                    }), " + ", t, " ", e.jsx(u, {
                        symbol: a,
                        price: s.token1Price
                    })]
                })
            })]
        })]
    })
}
function ee({open: s, onClose: n}) {
    const {t: i} = v()
      , t = I()
      , r = f()
      , {startTime: a, endTime: p} = x.useMemo( () => {
        const m = Date.now();
        return {
            startTime: new h(m).minus(4320 * 3600 * 1e3).toNumber(),
            endTime: m
        }
    }
    , [])
      , {data: c, isLoading: g} = Y({
        principal: t,
        poolId: void 0,
        page: 1,
        limit: 100,
        startTime: a,
        endTime: p
    })
      , d = c?.content;
    return e.jsxs(A, {
        open: s,
        onClose: n,
        title: i("swap.history"),
        children: [e.jsxs(o, {
            sx: {
                overflow: "hidden auto",
                height: "340px"
            },
            children: [d?.map( (m, T) => e.jsx(V, {
                transaction: m
            }, T)), (d?.length === 0 || !d) && !g ? e.jsx($, {
                onClick: n
            }) : null, g ? e.jsxs(C, {
                children: [e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {}), e.jsx("div", {})]
            }) : null]
        }), !g && d ? e.jsx(P, {
            to: `/info-tools/swap-transactions?principal=${t}`,
            children: e.jsxs(l, {
                sx: {
                    display: "flex",
                    gap: "0 3px",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "32px",
                    cursor: "pointer",
                    borderTop: `1px solid ${r.palette.background.level2}`
                },
                children: [e.jsx(l, {
                    sx: {
                        fontSize: "12px"
                    },
                    component: "span",
                    color: "secondary",
                    children: i("common.view.more")
                }), e.jsx(y, {
                    color: r.colors.secondaryMain,
                    size: "16px"
                })]
            })
        }) : null]
    })
}
function se() {
    const [s,n] = x.useState(!1);
    return e.jsxs(e.Fragment, {
        children: [e.jsx(Q, {
            onClick: () => n(!0)
        }), s ? e.jsx(ee, {
            open: s,
            onClose: () => n(!1)
        }) : null]
    })
}
function ne() {
    const {inputToken: s, outputToken: n, noLiquidity: i, selectedPool: t} = L()
      , r = z()
      , a = x.useRef(null)
      , p = x.useCallback(c => {
        s && a.current?.setInputAmount(B(c, s.decimals).toString())
    }
    , [s]);
    return e.jsx(G, {
        children: e.jsx(j, {
            fullWidth: !0,
            justify: "center",
            align: "flex-start",
            children: e.jsxs(o, {
                sx: {
                    width: "570px"
                },
                children: [e.jsxs(F, {
                    level: 1,
                    sx: {
                        padding: "16px",
                        paddingBottom: "16px",
                        overflow: "visible",
                        "@media(max-width: 640px)": {
                            padding: "16px",
                            paddingBottom: "16px"
                        }
                    },
                    children: [e.jsxs(o, {
                        sx: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            position: "relative",
                            padding: "0",
                            height: "32px",
                            "@media(max-width: 640px)": {
                                padding: "0"
                            }
                        },
                        children: [e.jsx(O, {
                            currentTab: U.SWAP
                        }), e.jsxs(j, {
                            gap: "0 4px",
                            children: [e.jsx(se, {}), e.jsx(K, {
                                inputToken: s,
                                outputToken: n
                            }), e.jsx(_, {
                                type: "swap"
                            })]
                        })]
                    }), e.jsx(o, {
                        sx: {
                            margin: "16px 0 0 0"
                        },
                        children: e.jsx(q, {
                            ref: a
                        })
                    })]
                }), r && i === !1 ? e.jsxs(j, {
                    vertical: !0,
                    gap: "8px 0",
                    sx: {
                        margin: "8px 0 0 0"
                    },
                    children: [e.jsx(H, {
                        pool: t,
                        refreshKey: N,
                        onInputTokenClick: p,
                        inputToken: s
                    }), t ? e.jsx(J, {
                        poolId: t.id
                    }) : null]
                }) : null, r && i === !0 ? e.jsx(D, {
                    inputToken: s,
                    outputToken: n
                }) : null]
            })
        })
    })
}
function Te() {
    return e.jsx(ne, {})
}
export {Te as default};
