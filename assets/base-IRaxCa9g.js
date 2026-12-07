import {a7 as w, am as _, eV as p, ds as S} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {u as d} from "./web3-BQMQBCb0.js";
var s = function(t, e, n, a) {
    function r(i) {
        return i instanceof n ? i : new n(function(o) {
            o(i)
        }
        )
    }
    return new (n || (n = Promise))(function(i, o) {
        function h(u) {
            try {
                c(a.next(u))
            } catch (f) {
                o(f)
            }
        }
        function v(u) {
            try {
                c(a.throw(u))
            } catch (f) {
                o(f)
            }
        }
        function c(u) {
            u.done ? i(u.value) : r(u.value).then(h, v)
        }
        c((a = a.apply(t, e || [])).next())
    }
    )
};
function y({principal: t, poolId: e, tokenId: n, page: a, limit: r, startTime: i, endTime: o}) {
    return s(this, void 0, void 0, function*() {
        return (yield p("/info/transaction/find", {
            poolId: e,
            principal: t,
            tokenId: n,
            page: a,
            limit: r,
            begin: i,
            end: o
        })).data
    })
}
function m({page: t, poolId: e, principal: n, limit: a, tokenId: r, startTime: i, endTime: o}) {
    return d({
        queryKey: ["useSwapTransactions", t, e, n, a, r, i, o],
        queryFn: () => s(this, void 0, void 0, function*() {
            return yield y({
                principal: n,
                poolId: e,
                page: t,
                limit: a,
                tokenId: r,
                startTime: i,
                endTime: o
            })
        })
    })
}
function x({page: t, poolId: e, principal: n, limit: a, tokenId: r, startTime: i, endTime: o}) {
    return d({
        queryKey: ["useUserSwapTransactions", t, e, n, a, r, i, o],
        queryFn: () => s(this, void 0, void 0, function*() {
            if (!w(n))
                return yield y({
                    principal: n,
                    poolId: e,
                    page: t,
                    limit: a,
                    tokenId: r,
                    startTime: i,
                    endTime: o
                })
        }),
        enabled: !w(n)
    })
}
function T(t, e, n) {
    return s(this, void 0, void 0, function*() {
        return (yield S(`/token/${t}/transaction`, {
            page: e,
            limit: n
        })).data
    })
}
function F(t, e, n) {
    return d({
        queryKey: ["useTokenTransactions", t, e, n],
        queryFn: () => s(this, void 0, void 0, function*() {
            return yield T(t, e, n)
        }),
        enabled: !!t
    })
}
function K(t) {
    const e = {};
    return Object.keys(t).forEach(n => {
        _(t[n]) && (e[n] = t[n])
    }
    ),
    `https://api.icpswap.com/transaction/download/csv?${new URLSearchParams(e).toString()}`
}
export {F as a, x as b, K as g, m as u};
