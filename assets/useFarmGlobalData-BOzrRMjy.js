import {di as Z, aB as et, aC as K, dj as ot, q as it, ar as J, dk as st, dl as at, dm as rt, dn as ut, c$ as W, dp as ct, dq as dt, am as $, a0 as L, cZ as lt, bg as ft, dr as v} from "./index-NygmfV9U.js";
import {F as mt} from "./dfinity_wallet-CEYUCaCY.js";
import {B as P} from "./utils-CEzzEd5f.js";
import {r as p} from "./framework-C0iY2BGz.js";
import {u as z} from "./web3-BQMQBCb0.js";
import "./charts-CRu8sP5a.js";
import "./ui-BnvPZnM4.js";
var X = function(n, e, i, a) {
    function f(s) {
        return s instanceof i ? s : new i(function(r) {
            r(s)
        }
        )
    }
    return new (i || (i = Promise))(function(s, r) {
        function l(t) {
            try {
                u(a.next(t))
            } catch (c) {
                r(c)
            }
        }
        function d(t) {
            try {
                u(a.throw(t))
            } catch (c) {
                r(c)
            }
        }
        function u(t) {
            t.done ? s(t.value) : f(t.value).then(l, d)
        }
        u((a = a.apply(n, e || [])).next())
    }
    )
};
function pt(n) {
    return X(this, void 0, void 0, function*() {
        const e = yield(yield Z()).getFarmRewardTokenInfos(et(n ? {
            [n]: null
        } : void 0));
        return K(e).data
    })
}
function Q(n, e) {
    return z({
        queryKey: ["useFarmRewardInfos", n, e],
        queryFn: () => X(this, void 0, void 0, function*() {
            return yield pt(n)
        })
    })
}
var Y = function(n, e, i, a) {
    function f(s) {
        return s instanceof i ? s : new i(function(r) {
            r(s)
        }
        )
    }
    return new (i || (i = Promise))(function(s, r) {
        function l(t) {
            try {
                u(a.next(t))
            } catch (c) {
                r(c)
            }
        }
        function d(t) {
            try {
                u(a.throw(t))
            } catch (c) {
                r(c)
            }
        }
        function u(t) {
            t.done ? s(t.value) : f(t.value).then(l, d)
        }
        u((a = a.apply(n, e || [])).next())
    }
    )
};
function kt(n) {
    return Y(this, void 0, void 0, function*() {
        const e = yield(yield Z()).getLiveFarmsByPools(n.map(i => mt.fromText(i)));
        return K(e).data
    })
}
function Tt(n, e) {
    return z({
        queryKey: ["useLiveFarmsByPoolIds", n, e],
        queryFn: () => Y(this, void 0, void 0, function*() {
            if (n)
                return yield kt(n)
        }),
        enabled: !!n
    })
}
var tt = function(n, e, i, a) {
    function f(s) {
        return s instanceof i ? s : new i(function(r) {
            r(s)
        }
        )
    }
    return new (i || (i = Promise))(function(s, r) {
        function l(t) {
            try {
                u(a.next(t))
            } catch (c) {
                r(c)
            }
        }
        function d(t) {
            try {
                u(a.throw(t))
            } catch (c) {
                r(c)
            }
        }
        function u(t) {
            t.done ? s(t.value) : f(t.value).then(l, d)
        }
        u((a = a.apply(n, e || [])).next())
    }
    )
};
function wt() {
    return tt(this, void 0, void 0, function*() {
        const n = yield(yield Z()).getTotalAmount();
        return K(n).data
    })
}
function yt(n) {
    return z({
        queryKey: ["useFarmTotalAmount", n],
        queryFn: () => tt(this, void 0, void 0, function*() {
            return yield wt()
        })
    })
}
var gt = function(n, e, i, a) {
    function f(s) {
        return s instanceof i ? s : new i(function(r) {
            r(s)
        }
        )
    }
    return new (i || (i = Promise))(function(s, r) {
        function l(t) {
            try {
                u(a.next(t))
            } catch (c) {
                r(c)
            }
        }
        function d(t) {
            try {
                u(a.throw(t))
            } catch (c) {
                r(c)
            }
        }
        function u(t) {
            t.done ? s(t.value) : f(t.value).then(l, d)
        }
        u((a = a.apply(n, e || [])).next())
    }
    )
};
function It(n) {
    return gt(this, void 0, void 0, function*() {
        const e = yield(yield ot(n)).metadata();
        return K(e).data
    })
}
function St() {
    const n = it()
      , e = J()
      , [i,a] = p.useState(null)
      , [f,s] = p.useState(null)
      , {data: r} = st(n)
      , {data: l} = Tt(r);
    p.useEffect( () => {
        async function t() {
            if (l && e) {
                const c = [...new Set(l.map(o => o[0].toString()))]
                  , F = [...new Set(l.map(o => o[1].toString()))]
                  , A = await Promise.all(F.map(async o => [await rt(o), o]))
                  , S = (await Promise.all(c.map(async o => {
                    const T = await It(o)
                      , y = await ut(o, e.toString());
                    return A.find( ([,m]) => l.find(w => w[1].toString() === m && w[0].toString() === o))?.[0].priceInsideLimit ? {
                        metadata: T,
                        positions: y.filter(m => m.liquidity !== BigInt(0) && m.tickLower < T.tick && m.tickUpper > T.tick)
                    } : {
                        metadata: T,
                        positions: y.filter(m => m.liquidity !== BigInt(0))
                    }
                }
                ))).flat()
                  , h = S.flat().reduce( (o, T) => o.plus(T.positions.length), new P(0));
                a(h.toNumber()),
                s(S.filter(o => o.positions.length > 0))
            }
        }
        t()
    }
    , [l, e]);
    const d = p.useMemo( () => f ? f.map(c => ({
        metadata: c.metadata,
        positionInfos: c.positions
    })) : [], [f])
      , u = at(d);
    return p.useMemo( () => ({
        positionsValue: d?.length === 0 ? "0" : u,
        positionAmount: i
    }), [u, i, d])
}
function Lt() {
    const n = J()
      , [e,i] = p.useState(null)
      , a = W()
      , {data: f} = ct(n?.toString());
    p.useEffect( () => {
        async function d() {
            if (f && n) {
                const u = (await Promise.all(f.map(async t => await lt(t.toString(), n.toString())))).flat();
                i(u)
            }
        }
        d()
    }
    , [f, n]);
    const s = p.useMemo( () => e ? [...new Set(e.flatMap(d => [d.poolToken0.address, d.poolToken1.address]))] : [], [e])
      , r = dt(s)
      , l = p.useMemo( () => {
        if (!e || !a)
            return;
        let d = new P(0);
        for (let u = 0; u < e.length; u++) {
            const t = e[u]
              , {poolToken0: {amount: c, address: F}, poolToken1: {amount: A, address: S}} = t
              , h = r.find(k => k[1]?.address === F)?.[1]
              , o = r.find(k => k[1]?.address === S)?.[1]
              , T = a.find(k => k.tokenLedgerId === F)?.price
              , y = a.find(k => k.tokenLedgerId === S)?.price;
            $(T) && $(y) && $(h) && $(o) && (d = d.plus(L(c, h.decimals).multipliedBy(T)).plus(L(A, o.decimals).multipliedBy(y)))
        }
        return d.toString()
    }
    , [e, a, r]);
    return p.useMemo( () => ({
        tvl: l,
        farms: f
    }), [l, f])
}
function Bt() {
    const [n,e] = p.useState(0)
      , [i,a] = p.useState("0")
      , [f,s] = p.useState("0")
      , {data: r} = yt()
      , {data: l} = Q("LIVE", n)
      , {data: d} = Q("FINISHED", n)
      , {data: u} = Q("CLOSED", n)
      , {positionAmount: t, positionsValue: c} = St()
      , {tvl: F, farms: A} = Lt()
      , [S,h] = p.useState({
        stakeTokenTVL: "0",
        rewardTokenTVL: "0"
    })
      , o = W();
    p.useMemo( () => {
        async function y() {
            if (l && o && o.length > 0) {
                let k = new P(0)
                  , m = new P(0);
                for (let w = 0; w < l.length; w++) {
                    const V = l[w]
                      , {poolToken0TVL: O, poolToken1TVL: j, totalReward: G} = V[1]
                      , {address: R, amount: q} = O
                      , {address: b, amount: D} = j
                      , {address: E, amount: C} = G
                      , N = o.find(g => g.tokenLedgerId === R.toString())?.price
                      , _ = o.find(g => g.tokenLedgerId === b.toString())?.price
                      , B = o.find(g => g.tokenLedgerId === E.toString())?.price
                      , x = await v(R.toString())
                      , U = await v(b.toString())
                      , M = await v(E.toString());
                    if (!N || !_ || !B || !x || !U || !M)
                        k = k.plus(0),
                        m = m.plus(0);
                    else {
                        const g = L(q, x.decimals).multipliedBy(N)
                          , I = L(D, U.decimals).multipliedBy(_)
                          , H = L(C, M.decimals).multipliedBy(B);
                        k = k.plus(g).plus(I),
                        m = m.plus(H)
                    }
                }
                h({
                    stakeTokenTVL: k.toFixed(4),
                    rewardTokenTVL: m.toFixed(4)
                })
            }
        }
        y()
    }
    , [o, l]),
    p.useMemo( () => {
        async function y() {
            if (u && d && o && o.length > 0) {
                const k = [...u, ...d];
                let m = new P(0)
                  , w = new P(0);
                for (let V = 0; V < k.length; V++) {
                    const O = k[V]
                      , {poolToken0TVL: j, poolToken1TVL: G, totalReward: R} = O[1]
                      , {address: q, amount: b} = j
                      , {address: D, amount: E} = G
                      , {address: C, amount: N} = R
                      , _ = o.find(I => I.tokenLedgerId === q.toString())?.price
                      , B = o.find(I => I.tokenLedgerId === D.toString())?.price
                      , x = o.find(I => I.tokenLedgerId === C.toString())?.price
                      , U = await v(q.toString())
                      , M = await v(D.toString())
                      , g = await v(C.toString());
                    if (!_ || !B || !x || !U || !M || !g)
                        m = m.plus(0),
                        w = w.plus(0);
                    else {
                        const I = L(b, U.decimals).multipliedBy(_)
                          , H = L(E, M.decimals).multipliedBy(B)
                          , nt = L(N, g.decimals).multipliedBy(x);
                        m = m.plus(I).plus(H),
                        w = w.plus(nt)
                    }
                }
                s(w.toFixed(4)),
                a(m.toFixed(4))
            }
        }
        y()
    }
    , [o, u, d]);
    const T = p.useCallback(async () => {
        e(y => y + 1)
    }
    , []);
    return ft({
        callback: T
    }),
    p.useMemo( () => ({
        ...S,
        rewardedTokenTVL: f,
        stakedTokenTVL: i,
        ...r,
        userPositionAmount: t,
        userPositionValue: c,
        userStakedTvl: F,
        userStakedFarms: A
    }), [S, f, i, r, t, c, A, F])
}
export {Bt as u};
