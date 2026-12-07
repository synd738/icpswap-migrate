import {r} from "./framework-C0iY2BGz.js";
import {bg as p} from "./index-NygmfV9U.js";
import {g as b} from "./calls-C-gxlwAL.js";
var m = function(u, o, n, t) {
    function c(a) {
        return a instanceof n ? a : new n(function(i) {
            i(a)
        }
        )
    }
    return new (n || (n = Promise))(function(a, i) {
        function s(e) {
            try {
                l(t.next(e))
            } catch (f) {
                i(f)
            }
        }
        function d(e) {
            try {
                l(t.throw(e))
            } catch (f) {
                i(f)
            }
        }
        function l(e) {
            e.done ? a(e.value) : c(e.value).then(s, d)
        }
        l((t = t.apply(u, o || [])).next())
    }
    )
};
function w() {
    const [u,o] = r.useState(0)
      , n = r.useCallback( () => m(this, void 0, void 0, function*() {
        return yield b()
    }), [])
      , t = p({
        callback: n,
        interval: 5e3,
        force: u
    })
      , c = r.useCallback( () => {
        o(a => a + 1)
    }
    , [o]);
    return r.useMemo( () => ({
        data: t,
        updateCallback: c
    }), [t, c])
}
export {w as u};
