import {ds as y, a7 as c} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {u as _} from "./web3-BQMQBCb0.js";
var d = function(e, u, n, t) {
    function s(r) {
        return r instanceof n ? r : new n(function(o) {
            o(r)
        }
        )
    }
    return new (n || (n = Promise))(function(r, o) {
        function h(i) {
            try {
                f(t.next(i))
            } catch (a) {
                o(a)
            }
        }
        function p(i) {
            try {
                f(t.throw(i))
            } catch (a) {
                o(a)
            }
        }
        function f(i) {
            i.done ? r(i.value) : s(i.value).then(h, p)
        }
        f((t = t.apply(e, u || [])).next())
    }
    )
};
function m({tokenId: e, level: u, page: n, limit: t}) {
    return d(this, void 0, void 0, function*() {
        return (yield y(`/token/${e}/chart/${u}`, {
            page: n,
            limit: t
        })).data
    })
}
function C({tokenId: e, level: u, page: n, limit: t}) {
    return _({
        queryKey: ["useTokenCharts", e, u, n, t],
        queryFn: () => d(this, void 0, void 0, function*() {
            if (!c(e))
                return yield m({
                    tokenId: e,
                    level: u,
                    page: n,
                    limit: t
                })
        }),
        enabled: !c(e)
    })
}
export {m as g, C as u};
