import {eN as a, am as p} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {u as l} from "./web3-BQMQBCb0.js";
import {r as v} from "./framework-C0iY2BGz.js";
var r = function(n, f, i, u) {
    function y(e) {
        return e instanceof i ? e : new i(function(o) {
            o(e)
        }
        )
    }
    return new (i || (i = Promise))(function(e, o) {
        function s(t) {
            try {
                d(u.next(t))
            } catch (c) {
                o(c)
            }
        }
        function m(t) {
            try {
                d(u.throw(t))
            } catch (c) {
                o(c)
            }
        }
        function d(t) {
            t.done ? e(t.value) : y(t.value).then(s, m)
        }
        d((u = u.apply(n, f || [])).next())
    }
    )
};
function h(n) {
    return r(this, void 0, void 0, function*() {
        return (yield a.supply({
            canisterId: n
        })).data
    })
}
function T(n) {
    return l({
        queryKey: ["tokenSupply", n],
        queryFn: () => r(this, void 0, void 0, function*() {
            if (n)
                return yield h(n)
        }),
        enabled: p(n)
    })
}
function k(n) {
    return r(this, void 0, void 0, function*() {
        return (yield a.getMintingAccount({
            canisterId: n
        })).data
    })
}
function _(n) {
    const f = v.useCallback( () => r(this, void 0, void 0, function*() {
        if (n)
            return yield k(n)
    }), [n]);
    return l({
        queryKey: ["tokenMinter", n],
        queryFn: f,
        enabled: p(n)
    })
}
export {_ as a, T as u};
