import {p as b, r as F, g_ as h, aG as l, aH as a, gC as m, g$ as w} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {r as y} from "./framework-C0iY2BGz.js";
import "./charts-CRu8sP5a.js";
import "./ui-BnvPZnM4.js";
import "./web3-BQMQBCb0.js";
function R() {
    const {t: n} = b()
      , [s] = F();
    return y.useCallback(async ({token: t, balance: f, poolId: p, name: d, type: g, refresh: e}) => {
        const i = f
          , c = "canisterId" in t ? t.canisterId : t.address
          , r = BigInt(t.transFee);
        if (i !== BigInt(0))
            if (g === "unDeposit") {
                const o = await h(p, c, i, r);
                o.status === l.OK ? (s(n("swap.withdrawal.submitted"), a.success),
                await m(2e3),
                w(p, c, r, i - r).then( ({status: u, message: $}) => {
                    u === l.OK ? e && e() : s($ ?? `Failed to Withdraw ${d ?? ""} ${t.symbol}`, a.error)
                }
                )) : s(`Failed to deposit: ${o.message ?? ""}`, a.error)
            } else
                await m(2e3),
                s(n("swap.withdrawal.submitted"), a.success),
                w(p, c, r, i).then( ({status: o, message: u}) => {
                    o === l.OK ? e && e() : s(u ?? `Failed to Withdraw ${d ?? ""} ${t.symbol}`, a.error)
                }
                )
    }
    , [s, n])
}
export {R as u};
