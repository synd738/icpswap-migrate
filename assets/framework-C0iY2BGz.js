function Ue(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const a in r)
                if (a !== "default" && !(a in e)) {
                    const l = Object.getOwnPropertyDescriptor(r, a);
                    l && Object.defineProperty(e, a, l.get ? l : {
                        enumerable: !0,
                        get: () => r[a]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
var jt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Be(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
function $t(e) {
    if (Object.prototype.hasOwnProperty.call(e, "__esModule"))
        return e;
    var t = e.default;
    if (typeof t == "function") {
        var n = function r() {
            var a = !1;
            try {
                a = this instanceof r
            } catch {}
            return a ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
        };
        n.prototype = t.prototype
    } else
        n = {};
    return Object.defineProperty(n, "__esModule", {
        value: !0
    }),
    Object.keys(e).forEach(function(r) {
        var a = Object.getOwnPropertyDescriptor(e, r);
        Object.defineProperty(n, r, a.get ? a : {
            enumerable: !0,
            get: function() {
                return e[r]
            }
        })
    }),
    n
}
var Z = {
    exports: {}
}
  , d = {};
var ce;
function Ie() {
    if (ce)
        return d;
    ce = 1;
    var e = Symbol.for("react.element")
      , t = Symbol.for("react.portal")
      , n = Symbol.for("react.fragment")
      , r = Symbol.for("react.strict_mode")
      , a = Symbol.for("react.profiler")
      , l = Symbol.for("react.provider")
      , i = Symbol.for("react.context")
      , s = Symbol.for("react.forward_ref")
      , c = Symbol.for("react.suspense")
      , p = Symbol.for("react.memo")
      , h = Symbol.for("react.lazy")
      , v = Symbol.iterator;
    function C(o) {
        return o === null || typeof o != "object" ? null : (o = v && o[v] || o["@@iterator"],
        typeof o == "function" ? o : null)
    }
    var k = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , j = Object.assign
      , g = {};
    function y(o, u, m) {
        this.props = o,
        this.context = u,
        this.refs = g,
        this.updater = m || k
    }
    y.prototype.isReactComponent = {},
    y.prototype.setState = function(o, u) {
        if (typeof o != "object" && typeof o != "function" && o != null)
            throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, o, u, "setState")
    }
    ,
    y.prototype.forceUpdate = function(o) {
        this.updater.enqueueForceUpdate(this, o, "forceUpdate")
    }
    ;
    function O() {}
    O.prototype = y.prototype;
    function P(o, u, m) {
        this.props = o,
        this.context = u,
        this.refs = g,
        this.updater = m || k
    }
    var L = P.prototype = new O;
    L.constructor = P,
    j(L, y.prototype),
    L.isPureReactComponent = !0;
    var B = Array.isArray
      , G = Object.prototype.hasOwnProperty
      , Q = {
        current: null
    }
      , ie = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };
    function ue(o, u, m) {
        var x, E = {}, w = null, S = null;
        if (u != null)
            for (x in u.ref !== void 0 && (S = u.ref),
            u.key !== void 0 && (w = "" + u.key),
            u)
                G.call(u, x) && !ie.hasOwnProperty(x) && (E[x] = u[x]);
        var b = arguments.length - 2;
        if (b === 1)
            E.children = m;
        else if (1 < b) {
            for (var R = Array(b), U = 0; U < b; U++)
                R[U] = arguments[U + 2];
            E.children = R
        }
        if (o && o.defaultProps)
            for (x in b = o.defaultProps,
            b)
                E[x] === void 0 && (E[x] = b[x]);
        return {
            $$typeof: e,
            type: o,
            key: w,
            ref: S,
            props: E,
            _owner: Q.current
        }
    }
    function je(o, u) {
        return {
            $$typeof: e,
            type: o.type,
            key: u,
            ref: o.ref,
            props: o.props,
            _owner: o._owner
        }
    }
    function X(o) {
        return typeof o == "object" && o !== null && o.$$typeof === e
    }
    function $e(o) {
        var u = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + o.replace(/[=:]/g, function(m) {
            return u[m]
        })
    }
    var se = /\/+/g;
    function Y(o, u) {
        return typeof o == "object" && o !== null && o.key != null ? $e("" + o.key) : u.toString(36)
    }
    function V(o, u, m, x, E) {
        var w = typeof o;
        (w === "undefined" || w === "boolean") && (o = null);
        var S = !1;
        if (o === null)
            S = !0;
        else
            switch (w) {
            case "string":
            case "number":
                S = !0;
                break;
            case "object":
                switch (o.$$typeof) {
                case e:
                case t:
                    S = !0
                }
            }
        if (S)
            return S = o,
            E = E(S),
            o = x === "" ? "." + Y(S, 0) : x,
            B(E) ? (m = "",
            o != null && (m = o.replace(se, "$&/") + "/"),
            V(E, u, m, "", function(U) {
                return U
            })) : E != null && (X(E) && (E = je(E, m + (!E.key || S && S.key === E.key ? "" : ("" + E.key).replace(se, "$&/") + "/") + o)),
            u.push(E)),
            1;
        if (S = 0,
        x = x === "" ? "." : x + ":",
        B(o))
            for (var b = 0; b < o.length; b++) {
                w = o[b];
                var R = x + Y(w, b);
                S += V(w, u, m, R, E)
            }
        else if (R = C(o),
        typeof R == "function")
            for (o = R.call(o),
            b = 0; !(w = o.next()).done; )
                w = w.value,
                R = x + Y(w, b++),
                S += V(w, u, m, R, E);
        else if (w === "object")
            throw u = String(o),
            Error("Objects are not valid as a React child (found: " + (u === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : u) + "). If you meant to render a collection of children, use an array instead.");
        return S
    }
    function q(o, u, m) {
        if (o == null)
            return o;
        var x = []
          , E = 0;
        return V(o, x, "", "", function(w) {
            return u.call(m, w, E++)
        }),
        x
    }
    function ke(o) {
        if (o._status === -1) {
            var u = o._result;
            u = u(),
            u.then(function(m) {
                (o._status === 0 || o._status === -1) && (o._status = 1,
                o._result = m)
            }, function(m) {
                (o._status === 0 || o._status === -1) && (o._status = 2,
                o._result = m)
            }),
            o._status === -1 && (o._status = 0,
            o._result = u)
        }
        if (o._status === 1)
            return o._result.default;
        throw o._result
    }
    var $ = {
        current: null
    }
      , z = {
        transition: null
    }
      , Le = {
        ReactCurrentDispatcher: $,
        ReactCurrentBatchConfig: z,
        ReactCurrentOwner: Q
    };
    return d.Children = {
        map: q,
        forEach: function(o, u, m) {
            q(o, function() {
                u.apply(this, arguments)
            }, m)
        },
        count: function(o) {
            var u = 0;
            return q(o, function() {
                u++
            }),
            u
        },
        toArray: function(o) {
            return q(o, function(u) {
                return u
            }) || []
        },
        only: function(o) {
            if (!X(o))
                throw Error("React.Children.only expected to receive a single React element child.");
            return o
        }
    },
    d.Component = y,
    d.Fragment = n,
    d.Profiler = a,
    d.PureComponent = P,
    d.StrictMode = r,
    d.Suspense = c,
    d.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Le,
    d.cloneElement = function(o, u, m) {
        if (o == null)
            throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + o + ".");
        var x = j({}, o.props)
          , E = o.key
          , w = o.ref
          , S = o._owner;
        if (u != null) {
            if (u.ref !== void 0 && (w = u.ref,
            S = Q.current),
            u.key !== void 0 && (E = "" + u.key),
            o.type && o.type.defaultProps)
                var b = o.type.defaultProps;
            for (R in u)
                G.call(u, R) && !ie.hasOwnProperty(R) && (x[R] = u[R] === void 0 && b !== void 0 ? b[R] : u[R])
        }
        var R = arguments.length - 2;
        if (R === 1)
            x.children = m;
        else if (1 < R) {
            b = Array(R);
            for (var U = 0; U < R; U++)
                b[U] = arguments[U + 2];
            x.children = b
        }
        return {
            $$typeof: e,
            type: o.type,
            key: E,
            ref: w,
            props: x,
            _owner: S
        }
    }
    ,
    d.createContext = function(o) {
        return o = {
            $$typeof: i,
            _currentValue: o,
            _currentValue2: o,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null
        },
        o.Provider = {
            $$typeof: l,
            _context: o
        },
        o.Consumer = o
    }
    ,
    d.createElement = ue,
    d.createFactory = function(o) {
        var u = ue.bind(null, o);
        return u.type = o,
        u
    }
    ,
    d.createRef = function() {
        return {
            current: null
        }
    }
    ,
    d.forwardRef = function(o) {
        return {
            $$typeof: s,
            render: o
        }
    }
    ,
    d.isValidElement = X,
    d.lazy = function(o) {
        return {
            $$typeof: h,
            _payload: {
                _status: -1,
                _result: o
            },
            _init: ke
        }
    }
    ,
    d.memo = function(o, u) {
        return {
            $$typeof: p,
            type: o,
            compare: u === void 0 ? null : u
        }
    }
    ,
    d.startTransition = function(o) {
        var u = z.transition;
        z.transition = {};
        try {
            o()
        } finally {
            z.transition = u
        }
    }
    ,
    d.unstable_act = function() {
        throw Error("act(...) is not supported in production builds of React.")
    }
    ,
    d.useCallback = function(o, u) {
        return $.current.useCallback(o, u)
    }
    ,
    d.useContext = function(o) {
        return $.current.useContext(o)
    }
    ,
    d.useDebugValue = function() {}
    ,
    d.useDeferredValue = function(o) {
        return $.current.useDeferredValue(o)
    }
    ,
    d.useEffect = function(o, u) {
        return $.current.useEffect(o, u)
    }
    ,
    d.useId = function() {
        return $.current.useId()
    }
    ,
    d.useImperativeHandle = function(o, u, m) {
        return $.current.useImperativeHandle(o, u, m)
    }
    ,
    d.useInsertionEffect = function(o, u) {
        return $.current.useInsertionEffect(o, u)
    }
    ,
    d.useLayoutEffect = function(o, u) {
        return $.current.useLayoutEffect(o, u)
    }
    ,
    d.useMemo = function(o, u) {
        return $.current.useMemo(o, u)
    }
    ,
    d.useReducer = function(o, u, m) {
        return $.current.useReducer(o, u, m)
    }
    ,
    d.useRef = function(o) {
        return $.current.useRef(o)
    }
    ,
    d.useState = function(o) {
        return $.current.useState(o)
    }
    ,
    d.useSyncExternalStore = function(o, u, m) {
        return $.current.useSyncExternalStore(o, u, m)
    }
    ,
    d.useTransition = function() {
        return $.current.useTransition()
    }
    ,
    d.version = "18.2.0",
    d
}
var fe;
function Me() {
    return fe || (fe = 1,
    Z.exports = Ie()),
    Z.exports
}
var f = Me();
const Te = Be(f)
  , kt = Ue({
    __proto__: null,
    default: Te
}, [f]);
function D() {
    return D = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    D.apply(this, arguments)
}
var I;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(I || (I = {}));
const pe = "popstate";
function We(e) {
    e === void 0 && (e = {});
    function t(r, a) {
        let {pathname: l, search: i, hash: s} = r.location;
        return te("", {
            pathname: l,
            search: i,
            hash: s
        }, a.state && a.state.usr || null, a.state && a.state.key || "default")
    }
    function n(r, a) {
        return typeof a == "string" ? a : A(a)
    }
    return Ne(t, n, null, e)
}
function _(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function ae(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function De() {
    return Math.random().toString(36).substr(2, 8)
}
function de(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function te(e, t, n, r) {
    return n === void 0 && (n = null),
    D({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? W(t) : t, {
        state: n,
        key: t && t.key || r || De()
    })
}
function A(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function W(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Ne(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: a=document.defaultView, v5Compat: l=!1} = r
      , i = a.history
      , s = I.Pop
      , c = null
      , p = h();
    p == null && (p = 0,
    i.replaceState(D({}, i.state, {
        idx: p
    }), ""));
    function h() {
        return (i.state || {
            idx: null
        }).idx
    }
    function v() {
        s = I.Pop;
        let y = h()
          , O = y == null ? null : y - p;
        p = y,
        c && c({
            action: s,
            location: g.location,
            delta: O
        })
    }
    function C(y, O) {
        s = I.Push;
        let P = te(g.location, y, O);
        p = h() + 1;
        let L = de(P, p)
          , B = g.createHref(P);
        try {
            i.pushState(L, "", B)
        } catch {
            a.location.assign(B)
        }
        l && c && c({
            action: s,
            location: g.location,
            delta: 1
        })
    }
    function k(y, O) {
        s = I.Replace;
        let P = te(g.location, y, O);
        p = h();
        let L = de(P, p)
          , B = g.createHref(P);
        i.replaceState(L, "", B),
        l && c && c({
            action: s,
            location: g.location,
            delta: 0
        })
    }
    function j(y) {
        let O = a.location.origin !== "null" ? a.location.origin : a.location.href
          , P = typeof y == "string" ? y : A(y);
        return _(O, "No window.location.(origin|href) available to create URL for href: " + P),
        new URL(P,O)
    }
    let g = {
        get action() {
            return s
        },
        get location() {
            return e(a, i)
        },
        listen(y) {
            if (c)
                throw new Error("A history only accepts one active listener");
            return a.addEventListener(pe, v),
            c = y,
            () => {
                a.removeEventListener(pe, v),
                c = null
            }
        },
        createHref(y) {
            return t(a, y)
        },
        createURL: j,
        encodeLocation(y) {
            let O = j(y);
            return {
                pathname: O.pathname,
                search: O.search,
                hash: O.hash
            }
        },
        push: C,
        replace: k,
        go(y) {
            return i.go(y)
        }
    };
    return g
}
var he;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(he || (he = {}));
function Fe(e, t, n) {
    n === void 0 && (n = "/");
    let r = typeof t == "string" ? W(t) : t
      , a = le(r.pathname || "/", n);
    if (a == null)
        return null;
    let l = xe(e);
    Ve(l);
    let i = null;
    for (let s = 0; i == null && s < l.length; ++s)
        i = Xe(l[s], et(a));
    return i
}
function xe(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let a = (l, i, s) => {
        let c = {
            relativePath: s === void 0 ? l.path || "" : s,
            caseSensitive: l.caseSensitive === !0,
            childrenIndex: i,
            route: l
        };
        c.relativePath.startsWith("/") && (_(c.relativePath.startsWith(r), 'Absolute route path "' + c.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        c.relativePath = c.relativePath.slice(r.length));
        let p = M([r, c.relativePath])
          , h = n.concat(c);
        l.children && l.children.length > 0 && (_(l.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + p + '".')),
        xe(l.children, t, h, p)),
        !(l.path == null && !l.index) && t.push({
            path: p,
            score: Ge(p, l.index),
            routesMeta: h
        })
    }
    ;
    return e.forEach( (l, i) => {
        var s;
        if (l.path === "" || !((s = l.path) != null && s.includes("?")))
            a(l, i);
        else
            for (let c of Ce(l.path))
                a(l, i, c)
    }
    ),
    t
}
function Ce(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , a = n.endsWith("?")
      , l = n.replace(/\?$/, "");
    if (r.length === 0)
        return a ? [l, ""] : [l];
    let i = Ce(r.join("/"))
      , s = [];
    return s.push(...i.map(c => c === "" ? l : [l, c].join("/"))),
    a && s.push(...i),
    s.map(c => e.startsWith("/") && c === "" ? "/" : c)
}
function Ve(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : Qe(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const qe = /^:\w+$/
  , ze = 3
  , Ae = 2
  , Je = 1
  , He = 10
  , Ke = -2
  , me = e => e === "*";
function Ge(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(me) && (r += Ke),
    t && (r += Ae),
    n.filter(a => !me(a)).reduce( (a, l) => a + (qe.test(l) ? ze : l === "" ? Je : He), r)
}
function Qe(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, a) => r === t[a]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function Xe(e, t) {
    let {routesMeta: n} = e
      , r = {}
      , a = "/"
      , l = [];
    for (let i = 0; i < n.length; ++i) {
        let s = n[i]
          , c = i === n.length - 1
          , p = a === "/" ? t : t.slice(a.length) || "/"
          , h = Ye({
            path: s.relativePath,
            caseSensitive: s.caseSensitive,
            end: c
        }, p);
        if (!h)
            return null;
        Object.assign(r, h.params);
        let v = s.route;
        l.push({
            params: r,
            pathname: M([a, h.pathname]),
            pathnameBase: ot(M([a, h.pathnameBase])),
            route: v
        }),
        h.pathnameBase !== "/" && (a = M([a, h.pathnameBase]))
    }
    return l
}
function Ye(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = Ze(e.path, e.caseSensitive, e.end)
      , a = t.match(n);
    if (!a)
        return null;
    let l = a[0]
      , i = l.replace(/(.)\/+$/, "$1")
      , s = a.slice(1);
    return {
        params: r.reduce( (p, h, v) => {
            if (h === "*") {
                let C = s[v] || "";
                i = l.slice(0, l.length - C.length).replace(/(.)\/+$/, "$1")
            }
            return p[h] = tt(s[v] || "", h),
            p
        }
        , {}),
        pathname: l,
        pathnameBase: i,
        pattern: e
    }
}
function Ze(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    ae(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , a = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^$?{}|()[\]]/g, "\\$&").replace(/\/:(\w+)/g, (i, s) => (r.push(s),
    "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push("*"),
    a += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? a += "\\/*$" : e !== "" && e !== "/" && (a += "(?:(?=\\/|$))"),
    [new RegExp(a,t ? void 0 : "i"), r]
}
function et(e) {
    try {
        return decodeURI(e)
    } catch (t) {
        return ae(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function tt(e, t) {
    try {
        return decodeURIComponent(e)
    } catch (n) {
        return ae(!1, 'The value for the URL param "' + t + '" will not be decoded because' + (' the string "' + e + '" is a malformed URL segment. This is probably') + (" due to a bad percent encoding (" + n + ").")),
        e
    }
}
function le(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
function rt(e, t) {
    t === void 0 && (t = "/");
    let {pathname: n, search: r="", hash: a=""} = typeof e == "string" ? W(e) : e;
    return {
        pathname: n ? n.startsWith("/") ? n : nt(n, t) : t,
        search: at(r),
        hash: lt(a)
    }
}
function nt(e, t) {
    let n = t.replace(/\/+$/, "").split("/");
    return e.split("/").forEach(a => {
        a === ".." ? n.length > 1 && n.pop() : a !== "." && n.push(a)
    }
    ),
    n.length > 1 ? n.join("/") : "/"
}
function ee(e, t, n, r) {
    return "Cannot include a '" + e + "' character in a manually specified " + ("`to." + t + "` field [" + JSON.stringify(r) + "].  Please separate it out to the ") + ("`to." + n + "` field. Alternatively you may provide the full path as ") + 'a string in <Link to="..."> and the router will parse it for you.'
}
function Re(e) {
    return e.filter( (t, n) => n === 0 || t.route.path && t.route.path.length > 0)
}
function we(e, t, n, r) {
    r === void 0 && (r = !1);
    let a;
    typeof e == "string" ? a = W(e) : (a = D({}, e),
    _(!a.pathname || !a.pathname.includes("?"), ee("?", "pathname", "search", a)),
    _(!a.pathname || !a.pathname.includes("#"), ee("#", "pathname", "hash", a)),
    _(!a.search || !a.search.includes("#"), ee("#", "search", "hash", a)));
    let l = e === "" || a.pathname === "", i = l ? "/" : a.pathname, s;
    if (r || i == null)
        s = n;
    else {
        let v = t.length - 1;
        if (i.startsWith("..")) {
            let C = i.split("/");
            for (; C[0] === ".."; )
                C.shift(),
                v -= 1;
            a.pathname = C.join("/")
        }
        s = v >= 0 ? t[v] : "/"
    }
    let c = rt(a, s)
      , p = i && i !== "/" && i.endsWith("/")
      , h = (l || i === ".") && n.endsWith("/");
    return !c.pathname.endsWith("/") && (p || h) && (c.pathname += "/"),
    c
}
const M = e => e.join("/").replace(/\/\/+/g, "/")
  , ot = e => e.replace(/\/+$/, "").replace(/^\/*/, "/")
  , at = e => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e
  , lt = e => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function it(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e
}
const be = ["post", "put", "patch", "delete"];
new Set(be);
const ut = ["get", ...be];
new Set(ut);
const Pe = f.createContext(null)
  , Se = f.createContext(null)
  , N = f.createContext(null)
  , H = f.createContext(null)
  , T = f.createContext({
    outlet: null,
    matches: []
})
  , _e = f.createContext(null);
function re() {
    return re = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    re.apply(this, arguments)
}
function st(e, t) {
    let {relative: n} = t === void 0 ? {} : t;
    F() || _(!1);
    let {basename: r, navigator: a} = f.useContext(N)
      , {hash: l, pathname: i, search: s} = Oe(e, {
        relative: n
    })
      , c = i;
    return r !== "/" && (c = i === "/" ? r : M([r, i])),
    a.createHref({
        pathname: c,
        search: s,
        hash: l
    })
}
function F() {
    return f.useContext(H) != null
}
function K() {
    return F() || _(!1),
    f.useContext(H).location
}
function ct() {
    F() || _(!1);
    let {basename: e, navigator: t} = f.useContext(N)
      , {matches: n} = f.useContext(T)
      , {pathname: r} = K()
      , a = JSON.stringify(Re(n).map(s => s.pathnameBase))
      , l = f.useRef(!1);
    return f.useEffect( () => {
        l.current = !0
    }
    ),
    f.useCallback(function(s, c) {
        if (c === void 0 && (c = {}),
        !l.current)
            return;
        if (typeof s == "number") {
            t.go(s);
            return
        }
        let p = we(s, JSON.parse(a), r, c.relative === "path");
        e !== "/" && (p.pathname = p.pathname === "/" ? e : M([e, p.pathname])),
        (c.replace ? t.replace : t.push)(p, c.state, c)
    }, [e, t, a, r])
}
function Lt() {
    let {matches: e} = f.useContext(T)
      , t = e[e.length - 1];
    return t ? t.params : {}
}
function Oe(e, t) {
    let {relative: n} = t === void 0 ? {} : t
      , {matches: r} = f.useContext(T)
      , {pathname: a} = K()
      , l = JSON.stringify(Re(r).map(i => i.pathnameBase));
    return f.useMemo( () => we(e, JSON.parse(l), a, n === "path"), [e, l, a, n])
}
function ft(e, t) {
    F() || _(!1);
    let {navigator: n} = f.useContext(N)
      , r = f.useContext(Se)
      , {matches: a} = f.useContext(T)
      , l = a[a.length - 1]
      , i = l ? l.params : {};
    l && l.pathname;
    let s = l ? l.pathnameBase : "/";
    l && l.route;
    let c = K(), p;
    if (t) {
        var h;
        let g = typeof t == "string" ? W(t) : t;
        s === "/" || (h = g.pathname) != null && h.startsWith(s) || _(!1),
        p = g
    } else
        p = c;
    let v = p.pathname || "/"
      , C = s === "/" ? v : v.slice(s.length) || "/"
      , k = Fe(e, {
        pathname: C
    })
      , j = mt(k && k.map(g => Object.assign({}, g, {
        params: Object.assign({}, i, g.params),
        pathname: M([s, n.encodeLocation ? n.encodeLocation(g.pathname).pathname : g.pathname]),
        pathnameBase: g.pathnameBase === "/" ? s : M([s, n.encodeLocation ? n.encodeLocation(g.pathnameBase).pathname : g.pathnameBase])
    })), a, r || void 0);
    return t && j ? f.createElement(H.Provider, {
        value: {
            location: re({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, p),
            navigationType: I.Pop
        }
    }, j) : j
}
function pt() {
    let e = Et()
      , t = it(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , a = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return f.createElement(f.Fragment, null, f.createElement("h2", null, "Unexpected Application Error!"), f.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? f.createElement("pre", {
        style: a
    }, n) : null, null)
}
class dt extends f.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location ? {
            error: t.error,
            location: t.location
        } : {
            error: t.error || n.error,
            location: n.location
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error ? f.createElement(T.Provider, {
            value: this.props.routeContext
        }, f.createElement(_e.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function ht(e) {
    let {routeContext: t, match: n, children: r} = e
      , a = f.useContext(Pe);
    return a && a.static && a.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (a.staticContext._deepestRenderedBoundaryId = n.route.id),
    f.createElement(T.Provider, {
        value: t
    }, r)
}
function mt(e, t, n) {
    if (t === void 0 && (t = []),
    e == null)
        if (n != null && n.errors)
            e = n.matches;
        else
            return null;
    let r = e
      , a = n?.errors;
    if (a != null) {
        let l = r.findIndex(i => i.route.id && a?.[i.route.id]);
        l >= 0 || _(!1),
        r = r.slice(0, Math.min(r.length, l + 1))
    }
    return r.reduceRight( (l, i, s) => {
        let c = i.route.id ? a?.[i.route.id] : null
          , p = null;
        n && (i.route.ErrorBoundary ? p = f.createElement(i.route.ErrorBoundary, null) : i.route.errorElement ? p = i.route.errorElement : p = f.createElement(pt, null));
        let h = t.concat(r.slice(0, s + 1))
          , v = () => {
            let C = l;
            return c ? C = p : i.route.Component ? C = f.createElement(i.route.Component, null) : i.route.element && (C = i.route.element),
            f.createElement(ht, {
                match: i,
                routeContext: {
                    outlet: l,
                    matches: h
                },
                children: C
            })
        }
        ;
        return n && (i.route.ErrorBoundary || i.route.errorElement || s === 0) ? f.createElement(dt, {
            location: n.location,
            component: p,
            error: c,
            children: v(),
            routeContext: {
                outlet: null,
                matches: h
            }
        }) : v()
    }
    , null)
}
var ye;
(function(e) {
    e.UseBlocker = "useBlocker",
    e.UseRevalidator = "useRevalidator"
}
)(ye || (ye = {}));
var J;
(function(e) {
    e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator"
}
)(J || (J = {}));
function yt(e) {
    let t = f.useContext(Se);
    return t || _(!1),
    t
}
function vt(e) {
    let t = f.useContext(T);
    return t || _(!1),
    t
}
function gt(e) {
    let t = vt()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || _(!1),
    n.route.id
}
function Et() {
    var e;
    let t = f.useContext(_e)
      , n = yt(J.UseRouteError)
      , r = gt(J.UseRouteError);
    return t || ((e = n.errors) == null ? void 0 : e[r])
}
function xt(e) {
    _(!1)
}
function Ct(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: a=I.Pop, navigator: l, static: i=!1} = e;
    F() && _(!1);
    let s = t.replace(/^\/*/, "/")
      , c = f.useMemo( () => ({
        basename: s,
        navigator: l,
        static: i
    }), [s, l, i]);
    typeof r == "string" && (r = W(r));
    let {pathname: p="/", search: h="", hash: v="", state: C=null, key: k="default"} = r
      , j = f.useMemo( () => {
        let g = le(p, s);
        return g == null ? null : {
            location: {
                pathname: g,
                search: h,
                hash: v,
                state: C,
                key: k
            },
            navigationType: a
        }
    }
    , [s, p, h, v, C, k, a]);
    return j == null ? null : f.createElement(N.Provider, {
        value: c
    }, f.createElement(H.Provider, {
        children: n,
        value: j
    }))
}
function Ut(e) {
    let {children: t, location: n} = e
      , r = f.useContext(Pe)
      , a = r && !t ? r.router.routes : ne(t);
    return ft(a, n)
}
var ve;
(function(e) {
    e[e.pending = 0] = "pending",
    e[e.success = 1] = "success",
    e[e.error = 2] = "error"
}
)(ve || (ve = {}));
new Promise( () => {}
);
function ne(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return f.Children.forEach(e, (r, a) => {
        if (!f.isValidElement(r))
            return;
        let l = [...t, a];
        if (r.type === f.Fragment) {
            n.push.apply(n, ne(r.props.children, l));
            return
        }
        r.type !== xt && _(!1),
        !r.props.index || !r.props.children || _(!1);
        let i = {
            id: r.props.id || l.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (i.children = ne(r.props.children, l)),
        n.push(i)
    }
    ),
    n
}
function oe() {
    return oe = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    oe.apply(this, arguments)
}
function Rt(e, t) {
    if (e == null)
        return {};
    var n = {}, r = Object.keys(e), a, l;
    for (l = 0; l < r.length; l++)
        a = r[l],
        !(t.indexOf(a) >= 0) && (n[a] = e[a]);
    return n
}
function wt(e) {
    return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey)
}
function bt(e, t) {
    return e.button === 0 && (!t || t === "_self") && !wt(e)
}
const Pt = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset"];
function Bt(e) {
    let {basename: t, children: n, window: r} = e
      , a = f.useRef();
    a.current == null && (a.current = We({
        window: r,
        v5Compat: !0
    }));
    let l = a.current
      , [i,s] = f.useState({
        action: l.action,
        location: l.location
    });
    return f.useLayoutEffect( () => l.listen(s), [l]),
    f.createElement(Ct, {
        basename: t,
        children: n,
        location: i.location,
        navigationType: i.action,
        navigator: l
    })
}
const St = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u"
  , _t = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i
  , It = f.forwardRef(function(t, n) {
    let {onClick: r, relative: a, reloadDocument: l, replace: i, state: s, target: c, to: p, preventScrollReset: h} = t, v = Rt(t, Pt), {basename: C} = f.useContext(N), k, j = !1;
    if (typeof p == "string" && _t.test(p) && (k = p,
    St)) {
        let P = new URL(window.location.href)
          , L = p.startsWith("//") ? new URL(P.protocol + p) : new URL(p)
          , B = le(L.pathname, C);
        L.origin === P.origin && B != null ? p = B + L.search + L.hash : j = !0
    }
    let g = st(p, {
        relative: a
    })
      , y = Ot(p, {
        replace: i,
        state: s,
        target: c,
        preventScrollReset: h,
        relative: a
    });
    function O(P) {
        r && r(P),
        P.defaultPrevented || y(P)
    }
    return f.createElement("a", oe({}, v, {
        href: k || g,
        onClick: j || l ? r : O,
        ref: n,
        target: c
    }))
});
var ge;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmitImpl = "useSubmitImpl",
    e.UseFetcher = "useFetcher"
}
)(ge || (ge = {}));
var Ee;
(function(e) {
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(Ee || (Ee = {}));
function Ot(e, t) {
    let {target: n, replace: r, state: a, preventScrollReset: l, relative: i} = t === void 0 ? {} : t
      , s = ct()
      , c = K()
      , p = Oe(e, {
        relative: i
    });
    return f.useCallback(h => {
        if (bt(h, n)) {
            h.preventDefault();
            let v = r !== void 0 ? r : A(c) === A(p);
            s(e, {
                replace: v,
                state: a,
                preventScrollReset: l,
                relative: i
            })
        }
    }
    , [c, s, p, r, a, n, e, l, i])
}
export {Bt as B, It as L, kt as R, $t as a, Me as b, jt as c, Te as d, ct as e, Ut as f, Be as g, xt as h, Lt as i, Ye as m, f as r, K as u};
