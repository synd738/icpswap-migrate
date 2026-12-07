import {ds as o} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import {u as r} from "./web3-BQMQBCb0.js";
function l() {
    return r({
        queryKey: ["useGlobalProtocol"],
        queryFn: async () => (await o("/global/protocol"))?.data
    })
}
export {l as u};
