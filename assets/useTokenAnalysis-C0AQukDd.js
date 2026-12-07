import {a7 as a, d8 as y} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {u as h} from "./web3-BQMQBCb0.js";
var s = function(n, i, o, u) {
    function c(t) {
        return t instanceof o ? t : new o(function(d) {
            d(t)
        }
        )
    }
    return new (o || (o = Promise))(function(t, d) {
        function l(e) {
            try {
                f(u.next(e))
            } catch (r) {
                d(r)
            }
        }
        function p(e) {
            try {
                f(u.throw(e))
            } catch (r) {
                d(r)
            }
        }
        function f(e) {
            e.done ? t(e.value) : c(e.value).then(l, p)
        }
        f((u = u.apply(n, i || [])).next())
    }
    )
};
function m(n) {
    return s(this, void 0, void 0, function*() {
        const i = yield y("/token/data", {
            pid: n
        });
        return i?.data
    })
}
function x(n) {
    return h({
        queryKey: ["useTokenAnalysis", n],
        queryFn: () => s(this, void 0, void 0, function*() {
            if (!a(n))
                return yield m(n)
        }),
        enabled: !a(n)
    })
}
export {x as u};
