var Dt = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i
  , ht = Math.ceil
  , J = Math.floor
  , S = "[BigNumber Error] "
  , mt = S + "Number primitive has more than 15 significant digits: "
  , it = 1e14
  , R = 14
  , _t = 9007199254740991
  , dt = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9, 1e10, 1e11, 1e12, 1e13]
  , ut = 1e7
  , Q = 1e9;
function wt(x) {
    var t, e, o, n = O.prototype = {
        constructor: O,
        toString: null,
        valueOf: null
    }, s = new O(1), f = 20, _ = 4, w = -7, y = 21, A = -1e7, v = 1e7, E = !1, T = 1, $ = 0, C = {
        prefix: "",
        groupSize: 3,
        secondaryGroupSize: 0,
        groupSeparator: ",",
        decimalSeparator: ".",
        fractionGroupSize: 0,
        fractionGroupSeparator: " ",
        suffix: ""
    }, P = "0123456789abcdefghijklmnopqrstuvwxyz", U = !0;
    function O(r, l) {
        var c, p, m, D, d, u, a, h, g = this;
        if (!(g instanceof O))
            return new O(r,l);
        if (l == null) {
            if (r && r._isBigNumber === !0) {
                g.s = r.s,
                !r.c || r.e > v ? g.c = g.e = null : r.e < A ? g.c = [g.e = 0] : (g.e = r.e,
                g.c = r.c.slice());
                return
            }
            if ((u = typeof r == "number") && r * 0 == 0) {
                if (g.s = 1 / r < 0 ? (r = -r,
                -1) : 1,
                r === ~~r) {
                    for (D = 0,
                    d = r; d >= 10; d /= 10,
                    D++)
                        ;
                    D > v ? g.c = g.e = null : (g.e = D,
                    g.c = [r]);
                    return
                }
                h = String(r)
            } else {
                if (!Dt.test(h = String(r)))
                    return o(g, h, u);
                g.s = h.charCodeAt(0) == 45 ? (h = h.slice(1),
                -1) : 1
            }
            (D = h.indexOf(".")) > -1 && (h = h.replace(".", "")),
            (d = h.search(/e/i)) > 0 ? (D < 0 && (D = d),
            D += +h.slice(d + 1),
            h = h.substring(0, d)) : D < 0 && (D = h.length)
        } else {
            if (H(l, 2, P.length, "Base"),
            l == 10 && U)
                return g = new O(r),
                W(g, f + g.e + 1, _);
            if (h = String(r),
            u = typeof r == "number") {
                if (r * 0 != 0)
                    return o(g, h, u, l);
                if (g.s = 1 / r < 0 ? (h = h.slice(1),
                -1) : 1,
                O.DEBUG && h.replace(/^0\.0*|\./, "").length > 15)
                    throw Error(mt + r)
            } else
                g.s = h.charCodeAt(0) === 45 ? (h = h.slice(1),
                -1) : 1;
            for (c = P.slice(0, l),
            D = d = 0,
            a = h.length; d < a; d++)
                if (c.indexOf(p = h.charAt(d)) < 0) {
                    if (p == ".") {
                        if (d > D) {
                            D = a;
                            continue
                        }
                    } else if (!m && (h == h.toUpperCase() && (h = h.toLowerCase()) || h == h.toLowerCase() && (h = h.toUpperCase()))) {
                        m = !0,
                        d = -1,
                        D = 0;
                        continue
                    }
                    return o(g, String(r), u, l)
                }
            u = !1,
            h = e(h, l, 10, g.s),
            (D = h.indexOf(".")) > -1 ? h = h.replace(".", "") : D = h.length
        }
        for (d = 0; h.charCodeAt(d) === 48; d++)
            ;
        for (a = h.length; h.charCodeAt(--a) === 48; )
            ;
        if (h = h.slice(d, ++a)) {
            if (a -= d,
            u && O.DEBUG && a > 15 && (r > _t || r !== J(r)))
                throw Error(mt + g.s * r);
            if ((D = D - d - 1) > v)
                g.c = g.e = null;
            else if (D < A)
                g.c = [g.e = 0];
            else {
                if (g.e = D,
                g.c = [],
                d = (D + 1) % R,
                D < 0 && (d += R),
                d < a) {
                    for (d && g.c.push(+h.slice(0, d)),
                    a -= R; d < a; )
                        g.c.push(+h.slice(d, d += R));
                    d = R - (h = h.slice(d)).length
                } else
                    d -= a;
                for (; d--; h += "0")
                    ;
                g.c.push(+h)
            }
        } else
            g.c = [g.e = 0]
    }
    O.clone = wt,
    O.ROUND_UP = 0,
    O.ROUND_DOWN = 1,
    O.ROUND_CEIL = 2,
    O.ROUND_FLOOR = 3,
    O.ROUND_HALF_UP = 4,
    O.ROUND_HALF_DOWN = 5,
    O.ROUND_HALF_EVEN = 6,
    O.ROUND_HALF_CEIL = 7,
    O.ROUND_HALF_FLOOR = 8,
    O.EUCLID = 9,
    O.config = O.set = function(r) {
        var l, c;
        if (r != null)
            if (typeof r == "object") {
                if (r.hasOwnProperty(l = "DECIMAL_PLACES") && (c = r[l],
                H(c, 0, Q, l),
                f = c),
                r.hasOwnProperty(l = "ROUNDING_MODE") && (c = r[l],
                H(c, 0, 8, l),
                _ = c),
                r.hasOwnProperty(l = "EXPONENTIAL_AT") && (c = r[l],
                c && c.pop ? (H(c[0], -Q, 0, l),
                H(c[1], 0, Q, l),
                w = c[0],
                y = c[1]) : (H(c, -Q, Q, l),
                w = -(y = c < 0 ? -c : c))),
                r.hasOwnProperty(l = "RANGE"))
                    if (c = r[l],
                    c && c.pop)
                        H(c[0], -Q, -1, l),
                        H(c[1], 1, Q, l),
                        A = c[0],
                        v = c[1];
                    else if (H(c, -Q, Q, l),
                    c)
                        A = -(v = c < 0 ? -c : c);
                    else
                        throw Error(S + l + " cannot be zero: " + c);
                if (r.hasOwnProperty(l = "CRYPTO"))
                    if (c = r[l],
                    c === !!c)
                        if (c)
                            if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
                                E = c;
                            else
                                throw E = !c,
                                Error(S + "crypto unavailable");
                        else
                            E = c;
                    else
                        throw Error(S + l + " not true or false: " + c);
                if (r.hasOwnProperty(l = "MODULO_MODE") && (c = r[l],
                H(c, 0, 9, l),
                T = c),
                r.hasOwnProperty(l = "POW_PRECISION") && (c = r[l],
                H(c, 0, Q, l),
                $ = c),
                r.hasOwnProperty(l = "FORMAT"))
                    if (c = r[l],
                    typeof c == "object")
                        C = c;
                    else
                        throw Error(S + l + " not an object: " + c);
                if (r.hasOwnProperty(l = "ALPHABET"))
                    if (c = r[l],
                    typeof c == "string" && !/^.?$|[+\-.\s]|(.).*\1/.test(c))
                        U = c.slice(0, 10) == "0123456789",
                        P = c;
                    else
                        throw Error(S + l + " invalid: " + c)
            } else
                throw Error(S + "Object expected: " + r);
        return {
            DECIMAL_PLACES: f,
            ROUNDING_MODE: _,
            EXPONENTIAL_AT: [w, y],
            RANGE: [A, v],
            CRYPTO: E,
            MODULO_MODE: T,
            POW_PRECISION: $,
            FORMAT: C,
            ALPHABET: P
        }
    }
    ,
    O.isBigNumber = function(r) {
        if (!r || r._isBigNumber !== !0)
            return !1;
        if (!O.DEBUG)
            return !0;
        var l, c, p = r.c, m = r.e, D = r.s;
        t: if ({}.toString.call(p) == "[object Array]") {
            if ((D === 1 || D === -1) && m >= -Q && m <= Q && m === J(m)) {
                if (p[0] === 0) {
                    if (m === 0 && p.length === 1)
                        return !0;
                    break t
                }
                if (l = (m + 1) % R,
                l < 1 && (l += R),
                String(p[0]).length == l) {
                    for (l = 0; l < p.length; l++)
                        if (c = p[l],
                        c < 0 || c >= it || c !== J(c))
                            break t;
                    if (c !== 0)
                        return !0
                }
            }
        } else if (p === null && m === null && (D === null || D === 1 || D === -1))
            return !0;
        throw Error(S + "Invalid BigNumber: " + r)
    }
    ,
    O.maximum = O.max = function() {
        return ot(arguments, -1)
    }
    ,
    O.minimum = O.min = function() {
        return ot(arguments, 1)
    }
    ,
    O.random = (function() {
        var r = 9007199254740992
          , l = Math.random() * r & 2097151 ? function() {
            return J(Math.random() * r)
        }
        : function() {
            return (Math.random() * 1073741824 | 0) * 8388608 + (Math.random() * 8388608 | 0)
        }
        ;
        return function(c) {
            var p, m, D, d, u, a = 0, h = [], g = new O(s);
            if (c == null ? c = f : H(c, 0, Q),
            d = ht(c / R),
            E)
                if (crypto.getRandomValues) {
                    for (p = crypto.getRandomValues(new Uint32Array(d *= 2)); a < d; )
                        u = p[a] * 131072 + (p[a + 1] >>> 11),
                        u >= 9e15 ? (m = crypto.getRandomValues(new Uint32Array(2)),
                        p[a] = m[0],
                        p[a + 1] = m[1]) : (h.push(u % 1e14),
                        a += 2);
                    a = d / 2
                } else if (crypto.randomBytes) {
                    for (p = crypto.randomBytes(d *= 7); a < d; )
                        u = (p[a] & 31) * 281474976710656 + p[a + 1] * 1099511627776 + p[a + 2] * 4294967296 + p[a + 3] * 16777216 + (p[a + 4] << 16) + (p[a + 5] << 8) + p[a + 6],
                        u >= 9e15 ? crypto.randomBytes(7).copy(p, a) : (h.push(u % 1e14),
                        a += 7);
                    a = d / 7
                } else
                    throw E = !1,
                    Error(S + "crypto unavailable");
            if (!E)
                for (; a < d; )
                    u = l(),
                    u < 9e15 && (h[a++] = u % 1e14);
            for (d = h[--a],
            c %= R,
            d && c && (u = dt[R - c],
            h[a] = J(d / u) * u); h[a] === 0; h.pop(),
            a--)
                ;
            if (a < 0)
                h = [D = 0];
            else {
                for (D = -1; h[0] === 0; h.splice(0, 1),
                D -= R)
                    ;
                for (a = 1,
                u = h[0]; u >= 10; u /= 10,
                a++)
                    ;
                a < R && (D -= R - a)
            }
            return g.e = D,
            g.c = h,
            g
        }
    }
    )(),
    O.sum = function() {
        for (var r = 1, l = arguments, c = new O(l[0]); r < l.length; )
            c = c.plus(l[r++]);
        return c
    }
    ,
    e = (function() {
        var r = "0123456789";
        function l(c, p, m, D) {
            for (var d, u = [0], a, h = 0, g = c.length; h < g; ) {
                for (a = u.length; a--; u[a] *= p)
                    ;
                for (u[0] += D.indexOf(c.charAt(h++)),
                d = 0; d < u.length; d++)
                    u[d] > m - 1 && (u[d + 1] == null && (u[d + 1] = 0),
                    u[d + 1] += u[d] / m | 0,
                    u[d] %= m)
            }
            return u.reverse()
        }
        return function(c, p, m, D, d) {
            var u, a, h, g, b, M, N, k, z = c.indexOf("."), G = f, L = _;
            for (z >= 0 && (g = $,
            $ = 0,
            c = c.replace(".", ""),
            k = new O(p),
            M = k.pow(c.length - z),
            $ = g,
            k.c = l(lt(I(M.c), M.e, "0"), 10, m, r),
            k.e = k.c.length),
            N = l(c, p, m, d ? (u = P,
            r) : (u = r,
            P)),
            h = g = N.length; N[--g] == 0; N.pop())
                ;
            if (!N[0])
                return u.charAt(0);
            if (z < 0 ? --h : (M.c = N,
            M.e = h,
            M.s = D,
            M = t(M, k, G, L, m),
            N = M.c,
            b = M.r,
            h = M.e),
            a = h + G + 1,
            z = N[a],
            g = m / 2,
            b = b || a < 0 || N[a + 1] != null,
            b = L < 4 ? (z != null || b) && (L == 0 || L == (M.s < 0 ? 3 : 2)) : z > g || z == g && (L == 4 || b || L == 6 && N[a - 1] & 1 || L == (M.s < 0 ? 8 : 7)),
            a < 1 || !N[0])
                c = b ? lt(u.charAt(1), -G, u.charAt(0)) : u.charAt(0);
            else {
                if (N.length = a,
                b)
                    for (--m; ++N[--a] > m; )
                        N[a] = 0,
                        a || (++h,
                        N = [1].concat(N));
                for (g = N.length; !N[--g]; )
                    ;
                for (z = 0,
                c = ""; z <= g; c += u.charAt(N[z++]))
                    ;
                c = lt(c, h, u.charAt(0))
            }
            return c
        }
    }
    )(),
    t = (function() {
        function r(p, m, D) {
            var d, u, a, h, g = 0, b = p.length, M = m % ut, N = m / ut | 0;
            for (p = p.slice(); b--; )
                a = p[b] % ut,
                h = p[b] / ut | 0,
                d = N * a + h * M,
                u = M * a + d % ut * ut + g,
                g = (u / D | 0) + (d / ut | 0) + N * h,
                p[b] = u % D;
            return g && (p = [g].concat(p)),
            p
        }
        function l(p, m, D, d) {
            var u, a;
            if (D != d)
                a = D > d ? 1 : -1;
            else
                for (u = a = 0; u < D; u++)
                    if (p[u] != m[u]) {
                        a = p[u] > m[u] ? 1 : -1;
                        break
                    }
            return a
        }
        function c(p, m, D, d) {
            for (var u = 0; D--; )
                p[D] -= u,
                u = p[D] < m[D] ? 1 : 0,
                p[D] = u * d + p[D] - m[D];
            for (; !p[0] && p.length > 1; p.splice(0, 1))
                ;
        }
        return function(p, m, D, d, u) {
            var a, h, g, b, M, N, k, z, G, L, q, F, st, nt, X, Y, rt, Z = p.s == m.s ? 1 : -1, K = p.c, j = m.c;
            if (!K || !K[0] || !j || !j[0])
                return new O(!p.s || !m.s || (K ? j && K[0] == j[0] : !j) ? NaN : K && K[0] == 0 || !j ? Z * 0 : Z / 0);
            for (z = new O(Z),
            G = z.c = [],
            h = p.e - m.e,
            Z = D + h + 1,
            u || (u = it,
            h = tt(p.e / R) - tt(m.e / R),
            Z = Z / R | 0),
            g = 0; j[g] == (K[g] || 0); g++)
                ;
            if (j[g] > (K[g] || 0) && h--,
            Z < 0)
                G.push(1),
                b = !0;
            else {
                for (nt = K.length,
                Y = j.length,
                g = 0,
                Z += 2,
                M = J(u / (j[0] + 1)),
                M > 1 && (j = r(j, M, u),
                K = r(K, M, u),
                Y = j.length,
                nt = K.length),
                st = Y,
                L = K.slice(0, Y),
                q = L.length; q < Y; L[q++] = 0)
                    ;
                rt = j.slice(),
                rt = [0].concat(rt),
                X = j[0],
                j[1] >= u / 2 && X++;
                do {
                    if (M = 0,
                    a = l(j, L, Y, q),
                    a < 0) {
                        if (F = L[0],
                        Y != q && (F = F * u + (L[1] || 0)),
                        M = J(F / X),
                        M > 1)
                            for (M >= u && (M = u - 1),
                            N = r(j, M, u),
                            k = N.length,
                            q = L.length; l(N, L, k, q) == 1; )
                                M--,
                                c(N, Y < k ? rt : j, k, u),
                                k = N.length,
                                a = 1;
                        else
                            M == 0 && (a = M = 1),
                            N = j.slice(),
                            k = N.length;
                        if (k < q && (N = [0].concat(N)),
                        c(L, N, q, u),
                        q = L.length,
                        a == -1)
                            for (; l(j, L, Y, q) < 1; )
                                M++,
                                c(L, Y < q ? rt : j, q, u),
                                q = L.length
                    } else
                        a === 0 && (M++,
                        L = [0]);
                    G[g++] = M,
                    L[0] ? L[q++] = K[st] || 0 : (L = [K[st]],
                    q = 1)
                } while ((st++ < nt || L[0] != null) && Z--);
                b = L[0] != null,
                G[0] || G.splice(0, 1)
            }
            if (u == it) {
                for (g = 1,
                Z = G[0]; Z >= 10; Z /= 10,
                g++)
                    ;
                W(z, D + (z.e = g + h * R - 1) + 1, d, b)
            } else
                z.e = h,
                z.r = +b;
            return z
        }
    }
    )();
    function V(r, l, c, p) {
        var m, D, d, u, a;
        if (c == null ? c = _ : H(c, 0, 8),
        !r.c)
            return r.toString();
        if (m = r.c[0],
        d = r.e,
        l == null)
            a = I(r.c),
            a = p == 1 || p == 2 && (d <= w || d >= y) ? ct(a, d) : lt(a, d, "0");
        else if (r = W(new O(r), l, c),
        D = r.e,
        a = I(r.c),
        u = a.length,
        p == 1 || p == 2 && (l <= D || D <= w)) {
            for (; u < l; a += "0",
            u++)
                ;
            a = ct(a, D)
        } else if (l -= d,
        a = lt(a, D, "0"),
        D + 1 > u) {
            if (--l > 0)
                for (a += "."; l--; a += "0")
                    ;
        } else if (l += D - u,
        l > 0)
            for (D + 1 == u && (a += "."); l--; a += "0")
                ;
        return r.s < 0 && m ? "-" + a : a
    }
    function ot(r, l) {
        for (var c, p, m = 1, D = new O(r[0]); m < r.length; m++)
            p = new O(r[m]),
            (!p.s || (c = ft(D, p)) === l || c === 0 && D.s === l) && (D = p);
        return D
    }
    function et(r, l, c) {
        for (var p = 1, m = l.length; !l[--m]; l.pop())
            ;
        for (m = l[0]; m >= 10; m /= 10,
        p++)
            ;
        return (c = p + c * R - 1) > v ? r.c = r.e = null : c < A ? r.c = [r.e = 0] : (r.e = c,
        r.c = l),
        r
    }
    o = (function() {
        var r = /^(-?)0([xbo])(?=\w[\w.]*$)/i
          , l = /^([^.]+)\.$/
          , c = /^\.([^.]+)$/
          , p = /^-?(Infinity|NaN)$/
          , m = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
        return function(D, d, u, a) {
            var h, g = u ? d : d.replace(m, "");
            if (p.test(g))
                D.s = isNaN(g) ? null : g < 0 ? -1 : 1;
            else {
                if (!u && (g = g.replace(r, function(b, M, N) {
                    return h = (N = N.toLowerCase()) == "x" ? 16 : N == "b" ? 2 : 8,
                    !a || a == h ? M : b
                }),
                a && (h = a,
                g = g.replace(l, "$1").replace(c, "0.$1")),
                d != g))
                    return new O(g,h);
                if (O.DEBUG)
                    throw Error(S + "Not a" + (a ? " base " + a : "") + " number: " + d);
                D.s = null
            }
            D.c = D.e = null
        }
    }
    )();
    function W(r, l, c, p) {
        var m, D, d, u, a, h, g, b = r.c, M = dt;
        if (b) {
            t: {
                for (m = 1,
                u = b[0]; u >= 10; u /= 10,
                m++)
                    ;
                if (D = l - m,
                D < 0)
                    D += R,
                    d = l,
                    a = b[h = 0],
                    g = J(a / M[m - d - 1] % 10);
                else if (h = ht((D + 1) / R),
                h >= b.length)
                    if (p) {
                        for (; b.length <= h; b.push(0))
                            ;
                        a = g = 0,
                        m = 1,
                        D %= R,
                        d = D - R + 1
                    } else
                        break t;
                else {
                    for (a = u = b[h],
                    m = 1; u >= 10; u /= 10,
                    m++)
                        ;
                    D %= R,
                    d = D - R + m,
                    g = d < 0 ? 0 : J(a / M[m - d - 1] % 10)
                }
                if (p = p || l < 0 || b[h + 1] != null || (d < 0 ? a : a % M[m - d - 1]),
                p = c < 4 ? (g || p) && (c == 0 || c == (r.s < 0 ? 3 : 2)) : g > 5 || g == 5 && (c == 4 || p || c == 6 && (D > 0 ? d > 0 ? a / M[m - d] : 0 : b[h - 1]) % 10 & 1 || c == (r.s < 0 ? 8 : 7)),
                l < 1 || !b[0])
                    return b.length = 0,
                    p ? (l -= r.e + 1,
                    b[0] = M[(R - l % R) % R],
                    r.e = -l || 0) : b[0] = r.e = 0,
                    r;
                if (D == 0 ? (b.length = h,
                u = 1,
                h--) : (b.length = h + 1,
                u = M[R - D],
                b[h] = d > 0 ? J(a / M[m - d] % M[d]) * u : 0),
                p)
                    for (; ; )
                        if (h == 0) {
                            for (D = 1,
                            d = b[0]; d >= 10; d /= 10,
                            D++)
                                ;
                            for (d = b[0] += u,
                            u = 1; d >= 10; d /= 10,
                            u++)
                                ;
                            D != u && (r.e++,
                            b[0] == it && (b[0] = 1));
                            break
                        } else {
                            if (b[h] += u,
                            b[h] != it)
                                break;
                            b[h--] = 0,
                            u = 1
                        }
                for (D = b.length; b[--D] === 0; b.pop())
                    ;
            }
            r.e > v ? r.c = r.e = null : r.e < A && (r.c = [r.e = 0])
        }
        return r
    }
    function B(r) {
        var l, c = r.e;
        return c === null ? r.toString() : (l = I(r.c),
        l = c <= w || c >= y ? ct(l, c) : lt(l, c, "0"),
        r.s < 0 ? "-" + l : l)
    }
    return n.absoluteValue = n.abs = function() {
        var r = new O(this);
        return r.s < 0 && (r.s = 1),
        r
    }
    ,
    n.comparedTo = function(r, l) {
        return ft(this, new O(r,l))
    }
    ,
    n.decimalPlaces = n.dp = function(r, l) {
        var c, p, m, D = this;
        if (r != null)
            return H(r, 0, Q),
            l == null ? l = _ : H(l, 0, 8),
            W(new O(D), r + D.e + 1, l);
        if (!(c = D.c))
            return null;
        if (p = ((m = c.length - 1) - tt(this.e / R)) * R,
        m = c[m])
            for (; m % 10 == 0; m /= 10,
            p--)
                ;
        return p < 0 && (p = 0),
        p
    }
    ,
    n.dividedBy = n.div = function(r, l) {
        return t(this, new O(r,l), f, _)
    }
    ,
    n.dividedToIntegerBy = n.idiv = function(r, l) {
        return t(this, new O(r,l), 0, 1)
    }
    ,
    n.exponentiatedBy = n.pow = function(r, l) {
        var c, p, m, D, d, u, a, h, g, b = this;
        if (r = new O(r),
        r.c && !r.isInteger())
            throw Error(S + "Exponent not an integer: " + B(r));
        if (l != null && (l = new O(l)),
        u = r.e > 14,
        !b.c || !b.c[0] || b.c[0] == 1 && !b.e && b.c.length == 1 || !r.c || !r.c[0])
            return g = new O(Math.pow(+B(b), u ? r.s * (2 - at(r)) : +B(r))),
            l ? g.mod(l) : g;
        if (a = r.s < 0,
        l) {
            if (l.c ? !l.c[0] : !l.s)
                return new O(NaN);
            p = !a && b.isInteger() && l.isInteger(),
            p && (b = b.mod(l))
        } else {
            if (r.e > 9 && (b.e > 0 || b.e < -1 || (b.e == 0 ? b.c[0] > 1 || u && b.c[1] >= 24e7 : b.c[0] < 8e13 || u && b.c[0] <= 9999975e7)))
                return D = b.s < 0 && at(r) ? -0 : 0,
                b.e > -1 && (D = 1 / D),
                new O(a ? 1 / D : D);
            $ && (D = ht($ / R + 2))
        }
        for (u ? (c = new O(.5),
        a && (r.s = 1),
        h = at(r)) : (m = Math.abs(+B(r)),
        h = m % 2),
        g = new O(s); ; ) {
            if (h) {
                if (g = g.times(b),
                !g.c)
                    break;
                D ? g.c.length > D && (g.c.length = D) : p && (g = g.mod(l))
            }
            if (m) {
                if (m = J(m / 2),
                m === 0)
                    break;
                h = m % 2
            } else if (r = r.times(c),
            W(r, r.e + 1, 1),
            r.e > 14)
                h = at(r);
            else {
                if (m = +B(r),
                m === 0)
                    break;
                h = m % 2
            }
            b = b.times(b),
            D ? b.c && b.c.length > D && (b.c.length = D) : p && (b = b.mod(l))
        }
        return p ? g : (a && (g = s.div(g)),
        l ? g.mod(l) : D ? W(g, $, _, d) : g)
    }
    ,
    n.integerValue = function(r) {
        var l = new O(this);
        return r == null ? r = _ : H(r, 0, 8),
        W(l, l.e + 1, r)
    }
    ,
    n.isEqualTo = n.eq = function(r, l) {
        return ft(this, new O(r,l)) === 0
    }
    ,
    n.isFinite = function() {
        return !!this.c
    }
    ,
    n.isGreaterThan = n.gt = function(r, l) {
        return ft(this, new O(r,l)) > 0
    }
    ,
    n.isGreaterThanOrEqualTo = n.gte = function(r, l) {
        return (l = ft(this, new O(r,l))) === 1 || l === 0
    }
    ,
    n.isInteger = function() {
        return !!this.c && tt(this.e / R) > this.c.length - 2
    }
    ,
    n.isLessThan = n.lt = function(r, l) {
        return ft(this, new O(r,l)) < 0
    }
    ,
    n.isLessThanOrEqualTo = n.lte = function(r, l) {
        return (l = ft(this, new O(r,l))) === -1 || l === 0
    }
    ,
    n.isNaN = function() {
        return !this.s
    }
    ,
    n.isNegative = function() {
        return this.s < 0
    }
    ,
    n.isPositive = function() {
        return this.s > 0
    }
    ,
    n.isZero = function() {
        return !!this.c && this.c[0] == 0
    }
    ,
    n.minus = function(r, l) {
        var c, p, m, D, d = this, u = d.s;
        if (r = new O(r,l),
        l = r.s,
        !u || !l)
            return new O(NaN);
        if (u != l)
            return r.s = -l,
            d.plus(r);
        var a = d.e / R
          , h = r.e / R
          , g = d.c
          , b = r.c;
        if (!a || !h) {
            if (!g || !b)
                return g ? (r.s = -l,
                r) : new O(b ? d : NaN);
            if (!g[0] || !b[0])
                return b[0] ? (r.s = -l,
                r) : new O(g[0] ? d : _ == 3 ? -0 : 0)
        }
        if (a = tt(a),
        h = tt(h),
        g = g.slice(),
        u = a - h) {
            for ((D = u < 0) ? (u = -u,
            m = g) : (h = a,
            m = b),
            m.reverse(),
            l = u; l--; m.push(0))
                ;
            m.reverse()
        } else
            for (p = (D = (u = g.length) < (l = b.length)) ? u : l,
            u = l = 0; l < p; l++)
                if (g[l] != b[l]) {
                    D = g[l] < b[l];
                    break
                }
        if (D && (m = g,
        g = b,
        b = m,
        r.s = -r.s),
        l = (p = b.length) - (c = g.length),
        l > 0)
            for (; l--; g[c++] = 0)
                ;
        for (l = it - 1; p > u; ) {
            if (g[--p] < b[p]) {
                for (c = p; c && !g[--c]; g[c] = l)
                    ;
                --g[c],
                g[p] += it
            }
            g[p] -= b[p]
        }
        for (; g[0] == 0; g.splice(0, 1),
        --h)
            ;
        return g[0] ? et(r, g, h) : (r.s = _ == 3 ? -1 : 1,
        r.c = [r.e = 0],
        r)
    }
    ,
    n.modulo = n.mod = function(r, l) {
        var c, p, m = this;
        return r = new O(r,l),
        !m.c || !r.s || r.c && !r.c[0] ? new O(NaN) : !r.c || m.c && !m.c[0] ? new O(m) : (T == 9 ? (p = r.s,
        r.s = 1,
        c = t(m, r, 0, 3),
        r.s = p,
        c.s *= p) : c = t(m, r, 0, T),
        r = m.minus(c.times(r)),
        !r.c[0] && T == 1 && (r.s = m.s),
        r)
    }
    ,
    n.multipliedBy = n.times = function(r, l) {
        var c, p, m, D, d, u, a, h, g, b, M, N, k, z, G, L = this, q = L.c, F = (r = new O(r,l)).c;
        if (!q || !F || !q[0] || !F[0])
            return !L.s || !r.s || q && !q[0] && !F || F && !F[0] && !q ? r.c = r.e = r.s = null : (r.s *= L.s,
            !q || !F ? r.c = r.e = null : (r.c = [0],
            r.e = 0)),
            r;
        for (p = tt(L.e / R) + tt(r.e / R),
        r.s *= L.s,
        a = q.length,
        b = F.length,
        a < b && (k = q,
        q = F,
        F = k,
        m = a,
        a = b,
        b = m),
        m = a + b,
        k = []; m--; k.push(0))
            ;
        for (z = it,
        G = ut,
        m = b; --m >= 0; ) {
            for (c = 0,
            M = F[m] % G,
            N = F[m] / G | 0,
            d = a,
            D = m + d; D > m; )
                h = q[--d] % G,
                g = q[d] / G | 0,
                u = N * h + g * M,
                h = M * h + u % G * G + k[D] + c,
                c = (h / z | 0) + (u / G | 0) + N * g,
                k[D--] = h % z;
            k[D] = c
        }
        return c ? ++p : k.splice(0, 1),
        et(r, k, p)
    }
    ,
    n.negated = function() {
        var r = new O(this);
        return r.s = -r.s || null,
        r
    }
    ,
    n.plus = function(r, l) {
        var c, p = this, m = p.s;
        if (r = new O(r,l),
        l = r.s,
        !m || !l)
            return new O(NaN);
        if (m != l)
            return r.s = -l,
            p.minus(r);
        var D = p.e / R
          , d = r.e / R
          , u = p.c
          , a = r.c;
        if (!D || !d) {
            if (!u || !a)
                return new O(m / 0);
            if (!u[0] || !a[0])
                return a[0] ? r : new O(u[0] ? p : m * 0)
        }
        if (D = tt(D),
        d = tt(d),
        u = u.slice(),
        m = D - d) {
            for (m > 0 ? (d = D,
            c = a) : (m = -m,
            c = u),
            c.reverse(); m--; c.push(0))
                ;
            c.reverse()
        }
        for (m = u.length,
        l = a.length,
        m - l < 0 && (c = a,
        a = u,
        u = c,
        l = m),
        m = 0; l; )
            m = (u[--l] = u[l] + a[l] + m) / it | 0,
            u[l] = it === u[l] ? 0 : u[l] % it;
        return m && (u = [m].concat(u),
        ++d),
        et(r, u, d)
    }
    ,
    n.precision = n.sd = function(r, l) {
        var c, p, m, D = this;
        if (r != null && r !== !!r)
            return H(r, 1, Q),
            l == null ? l = _ : H(l, 0, 8),
            W(new O(D), r, l);
        if (!(c = D.c))
            return null;
        if (m = c.length - 1,
        p = m * R + 1,
        m = c[m]) {
            for (; m % 10 == 0; m /= 10,
            p--)
                ;
            for (m = c[0]; m >= 10; m /= 10,
            p++)
                ;
        }
        return r && D.e + 1 > p && (p = D.e + 1),
        p
    }
    ,
    n.shiftedBy = function(r) {
        return H(r, -_t, _t),
        this.times("1e" + r)
    }
    ,
    n.squareRoot = n.sqrt = function() {
        var r, l, c, p, m, D = this, d = D.c, u = D.s, a = D.e, h = f + 4, g = new O("0.5");
        if (u !== 1 || !d || !d[0])
            return new O(!u || u < 0 && (!d || d[0]) ? NaN : d ? D : 1 / 0);
        if (u = Math.sqrt(+B(D)),
        u == 0 || u == 1 / 0 ? (l = I(d),
        (l.length + a) % 2 == 0 && (l += "0"),
        u = Math.sqrt(+l),
        a = tt((a + 1) / 2) - (a < 0 || a % 2),
        u == 1 / 0 ? l = "5e" + a : (l = u.toExponential(),
        l = l.slice(0, l.indexOf("e") + 1) + a),
        c = new O(l)) : c = new O(u + ""),
        c.c[0]) {
            for (a = c.e,
            u = a + h,
            u < 3 && (u = 0); ; )
                if (m = c,
                c = g.times(m.plus(t(D, m, h, 1))),
                I(m.c).slice(0, u) === (l = I(c.c)).slice(0, u))
                    if (c.e < a && --u,
                    l = l.slice(u - 3, u + 1),
                    l == "9999" || !p && l == "4999") {
                        if (!p && (W(m, m.e + f + 2, 0),
                        m.times(m).eq(D))) {
                            c = m;
                            break
                        }
                        h += 4,
                        u += 4,
                        p = 1
                    } else {
                        (!+l || !+l.slice(1) && l.charAt(0) == "5") && (W(c, c.e + f + 2, 1),
                        r = !c.times(c).eq(D));
                        break
                    }
        }
        return W(c, c.e + f + 1, _, r)
    }
    ,
    n.toExponential = function(r, l) {
        return r != null && (H(r, 0, Q),
        r++),
        V(this, r, l, 1)
    }
    ,
    n.toFixed = function(r, l) {
        return r != null && (H(r, 0, Q),
        r = r + this.e + 1),
        V(this, r, l)
    }
    ,
    n.toFormat = function(r, l, c) {
        var p, m = this;
        if (c == null)
            r != null && l && typeof l == "object" ? (c = l,
            l = null) : r && typeof r == "object" ? (c = r,
            r = l = null) : c = C;
        else if (typeof c != "object")
            throw Error(S + "Argument not an object: " + c);
        if (p = m.toFixed(r, l),
        m.c) {
            var D, d = p.split("."), u = +c.groupSize, a = +c.secondaryGroupSize, h = c.groupSeparator || "", g = d[0], b = d[1], M = m.s < 0, N = M ? g.slice(1) : g, k = N.length;
            if (a && (D = u,
            u = a,
            a = D,
            k -= D),
            u > 0 && k > 0) {
                for (D = k % u || u,
                g = N.substr(0, D); D < k; D += u)
                    g += h + N.substr(D, u);
                a > 0 && (g += h + N.slice(D)),
                M && (g = "-" + g)
            }
            p = b ? g + (c.decimalSeparator || "") + ((a = +c.fractionGroupSize) ? b.replace(new RegExp("\\d{" + a + "}\\B","g"), "$&" + (c.fractionGroupSeparator || "")) : b) : g
        }
        return (c.prefix || "") + p + (c.suffix || "")
    }
    ,
    n.toFraction = function(r) {
        var l, c, p, m, D, d, u, a, h, g, b, M, N = this, k = N.c;
        if (r != null && (u = new O(r),
        !u.isInteger() && (u.c || u.s !== 1) || u.lt(s)))
            throw Error(S + "Argument " + (u.isInteger() ? "out of range: " : "not an integer: ") + B(u));
        if (!k)
            return new O(N);
        for (l = new O(s),
        h = c = new O(s),
        p = a = new O(s),
        M = I(k),
        D = l.e = M.length - N.e - 1,
        l.c[0] = dt[(d = D % R) < 0 ? R + d : d],
        r = !r || u.comparedTo(l) > 0 ? D > 0 ? l : h : u,
        d = v,
        v = 1 / 0,
        u = new O(M),
        a.c[0] = 0; g = t(u, l, 0, 1),
        m = c.plus(g.times(p)),
        m.comparedTo(r) != 1; )
            c = p,
            p = m,
            h = a.plus(g.times(m = h)),
            a = m,
            l = u.minus(g.times(m = l)),
            u = m;
        return m = t(r.minus(c), p, 0, 1),
        a = a.plus(m.times(h)),
        c = c.plus(m.times(p)),
        a.s = h.s = N.s,
        D = D * 2,
        b = t(h, p, D, _).minus(N).abs().comparedTo(t(a, c, D, _).minus(N).abs()) < 1 ? [h, p] : [a, c],
        v = d,
        b
    }
    ,
    n.toNumber = function() {
        return +B(this)
    }
    ,
    n.toPrecision = function(r, l) {
        return r != null && H(r, 1, Q),
        V(this, r, l, 2)
    }
    ,
    n.toString = function(r) {
        var l, c = this, p = c.s, m = c.e;
        return m === null ? p ? (l = "Infinity",
        p < 0 && (l = "-" + l)) : l = "NaN" : (r == null ? l = m <= w || m >= y ? ct(I(c.c), m) : lt(I(c.c), m, "0") : r === 10 && U ? (c = W(new O(c), f + m + 1, _),
        l = lt(I(c.c), c.e, "0")) : (H(r, 2, P.length, "Base"),
        l = e(lt(I(c.c), m, "0"), 10, r, p, !0)),
        p < 0 && c.c[0] && (l = "-" + l)),
        l
    }
    ,
    n.valueOf = n.toJSON = function() {
        return B(this)
    }
    ,
    n._isBigNumber = !0,
    n[Symbol.toStringTag] = "BigNumber",
    n[Symbol.for("nodejs.util.inspect.custom")] = n.valueOf,
    x != null && O.set(x),
    O
}
function tt(x) {
    var t = x | 0;
    return x > 0 || x === t ? t : t - 1
}
function I(x) {
    for (var t, e, o = 1, n = x.length, s = x[0] + ""; o < n; ) {
        for (t = x[o++] + "",
        e = R - t.length; e--; t = "0" + t)
            ;
        s += t
    }
    for (n = s.length; s.charCodeAt(--n) === 48; )
        ;
    return s.slice(0, n + 1 || 1)
}
function ft(x, t) {
    var e, o, n = x.c, s = t.c, f = x.s, _ = t.s, w = x.e, y = t.e;
    if (!f || !_)
        return null;
    if (e = n && !n[0],
    o = s && !s[0],
    e || o)
        return e ? o ? 0 : -_ : f;
    if (f != _)
        return f;
    if (e = f < 0,
    o = w == y,
    !n || !s)
        return o ? 0 : !n ^ e ? 1 : -1;
    if (!o)
        return w > y ^ e ? 1 : -1;
    for (_ = (w = n.length) < (y = s.length) ? w : y,
    f = 0; f < _; f++)
        if (n[f] != s[f])
            return n[f] > s[f] ^ e ? 1 : -1;
    return w == y ? 0 : w > y ^ e ? 1 : -1
}
function H(x, t, e, o) {
    if (x < t || x > e || x !== J(x))
        throw Error(S + (o || "Argument") + (typeof x == "number" ? x < t || x > e ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(x))
}
function at(x) {
    var t = x.c.length - 1;
    return tt(x.e / R) == t && x.c[t] % 2 != 0
}
function ct(x, t) {
    return (x.length > 1 ? x.charAt(0) + "." + x.slice(1) : x) + (t < 0 ? "e" : "e+") + t
}
function lt(x, t, e) {
    var o, n;
    if (t < 0) {
        for (n = e + "."; ++t; n += e)
            ;
        x = n + x
    } else if (o = x.length,
    ++t > o) {
        for (n = e,
        t -= o; --t; n += e)
            ;
        x += n
    } else
        t < o && (x = x.slice(0, t) + "." + x.slice(t));
    return x
}
var vt = wt(), gt = {
    exports: {}
}, bt = gt.exports, pt;
function yt() {
    return pt || (pt = 1,
    (function(x, t) {
        (function(e, o) {
            x.exports = o()
        }
        )(bt, (function() {
            var e = 1e3
              , o = 6e4
              , n = 36e5
              , s = "millisecond"
              , f = "second"
              , _ = "minute"
              , w = "hour"
              , y = "day"
              , A = "week"
              , v = "month"
              , E = "quarter"
              , T = "year"
              , $ = "date"
              , C = "Invalid Date"
              , P = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/
              , U = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g
              , O = {
                name: "en",
                weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
                months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
                ordinal: function(d) {
                    var u = ["th", "st", "nd", "rd"]
                      , a = d % 100;
                    return "[" + d + (u[(a - 20) % 10] || u[a] || u[0]) + "]"
                }
            }
              , V = function(d, u, a) {
                var h = String(d);
                return !h || h.length >= u ? d : "" + Array(u + 1 - h.length).join(a) + d
            }
              , ot = {
                s: V,
                z: function(d) {
                    var u = -d.utcOffset()
                      , a = Math.abs(u)
                      , h = Math.floor(a / 60)
                      , g = a % 60;
                    return (u <= 0 ? "+" : "-") + V(h, 2, "0") + ":" + V(g, 2, "0")
                },
                m: function d(u, a) {
                    if (u.date() < a.date())
                        return -d(a, u);
                    var h = 12 * (a.year() - u.year()) + (a.month() - u.month())
                      , g = u.clone().add(h, v)
                      , b = a - g < 0
                      , M = u.clone().add(h + (b ? -1 : 1), v);
                    return +(-(h + (a - g) / (b ? g - M : M - g)) || 0)
                },
                a: function(d) {
                    return d < 0 ? Math.ceil(d) || 0 : Math.floor(d)
                },
                p: function(d) {
                    return {
                        M: v,
                        y: T,
                        w: A,
                        d: y,
                        D: $,
                        h: w,
                        m: _,
                        s: f,
                        ms: s,
                        Q: E
                    }[d] || String(d || "").toLowerCase().replace(/s$/, "")
                },
                u: function(d) {
                    return d === void 0
                }
            }
              , et = "en"
              , W = {};
            W[et] = O;
            var B = "$isDayjsObject"
              , r = function(d) {
                return d instanceof m || !(!d || !d[B])
            }
              , l = function d(u, a, h) {
                var g;
                if (!u)
                    return et;
                if (typeof u == "string") {
                    var b = u.toLowerCase();
                    W[b] && (g = b),
                    a && (W[b] = a,
                    g = b);
                    var M = u.split("-");
                    if (!g && M.length > 1)
                        return d(M[0])
                } else {
                    var N = u.name;
                    W[N] = u,
                    g = N
                }
                return !h && g && (et = g),
                g || !h && et
            }
              , c = function(d, u) {
                if (r(d))
                    return d.clone();
                var a = typeof u == "object" ? u : {};
                return a.date = d,
                a.args = arguments,
                new m(a)
            }
              , p = ot;
            p.l = l,
            p.i = r,
            p.w = function(d, u) {
                return c(d, {
                    locale: u.$L,
                    utc: u.$u,
                    x: u.$x,
                    $offset: u.$offset
                })
            }
            ;
            var m = (function() {
                function d(a) {
                    this.$L = l(a.locale, null, !0),
                    this.parse(a),
                    this.$x = this.$x || a.x || {},
                    this[B] = !0
                }
                var u = d.prototype;
                return u.parse = function(a) {
                    this.$d = (function(h) {
                        var g = h.date
                          , b = h.utc;
                        if (g === null)
                            return new Date(NaN);
                        if (p.u(g))
                            return new Date;
                        if (g instanceof Date)
                            return new Date(g);
                        if (typeof g == "string" && !/Z$/i.test(g)) {
                            var M = g.match(P);
                            if (M) {
                                var N = M[2] - 1 || 0
                                  , k = (M[7] || "0").substring(0, 3);
                                return b ? new Date(Date.UTC(M[1], N, M[3] || 1, M[4] || 0, M[5] || 0, M[6] || 0, k)) : new Date(M[1],N,M[3] || 1,M[4] || 0,M[5] || 0,M[6] || 0,k)
                            }
                        }
                        return new Date(g)
                    }
                    )(a),
                    this.init()
                }
                ,
                u.init = function() {
                    var a = this.$d;
                    this.$y = a.getFullYear(),
                    this.$M = a.getMonth(),
                    this.$D = a.getDate(),
                    this.$W = a.getDay(),
                    this.$H = a.getHours(),
                    this.$m = a.getMinutes(),
                    this.$s = a.getSeconds(),
                    this.$ms = a.getMilliseconds()
                }
                ,
                u.$utils = function() {
                    return p
                }
                ,
                u.isValid = function() {
                    return this.$d.toString() !== C
                }
                ,
                u.isSame = function(a, h) {
                    var g = c(a);
                    return this.startOf(h) <= g && g <= this.endOf(h)
                }
                ,
                u.isAfter = function(a, h) {
                    return c(a) < this.startOf(h)
                }
                ,
                u.isBefore = function(a, h) {
                    return this.endOf(h) < c(a)
                }
                ,
                u.$g = function(a, h, g) {
                    return p.u(a) ? this[h] : this.set(g, a)
                }
                ,
                u.unix = function() {
                    return Math.floor(this.valueOf() / 1e3)
                }
                ,
                u.valueOf = function() {
                    return this.$d.getTime()
                }
                ,
                u.startOf = function(a, h) {
                    var g = this
                      , b = !!p.u(h) || h
                      , M = p.p(a)
                      , N = function(nt, X) {
                        var Y = p.w(g.$u ? Date.UTC(g.$y, X, nt) : new Date(g.$y,X,nt), g);
                        return b ? Y : Y.endOf(y)
                    }
                      , k = function(nt, X) {
                        return p.w(g.toDate()[nt].apply(g.toDate("s"), (b ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(X)), g)
                    }
                      , z = this.$W
                      , G = this.$M
                      , L = this.$D
                      , q = "set" + (this.$u ? "UTC" : "");
                    switch (M) {
                    case T:
                        return b ? N(1, 0) : N(31, 11);
                    case v:
                        return b ? N(1, G) : N(0, G + 1);
                    case A:
                        var F = this.$locale().weekStart || 0
                          , st = (z < F ? z + 7 : z) - F;
                        return N(b ? L - st : L + (6 - st), G);
                    case y:
                    case $:
                        return k(q + "Hours", 0);
                    case w:
                        return k(q + "Minutes", 1);
                    case _:
                        return k(q + "Seconds", 2);
                    case f:
                        return k(q + "Milliseconds", 3);
                    default:
                        return this.clone()
                    }
                }
                ,
                u.endOf = function(a) {
                    return this.startOf(a, !1)
                }
                ,
                u.$set = function(a, h) {
                    var g, b = p.p(a), M = "set" + (this.$u ? "UTC" : ""), N = (g = {},
                    g[y] = M + "Date",
                    g[$] = M + "Date",
                    g[v] = M + "Month",
                    g[T] = M + "FullYear",
                    g[w] = M + "Hours",
                    g[_] = M + "Minutes",
                    g[f] = M + "Seconds",
                    g[s] = M + "Milliseconds",
                    g)[b], k = b === y ? this.$D + (h - this.$W) : h;
                    if (b === v || b === T) {
                        var z = this.clone().set($, 1);
                        z.$d[N](k),
                        z.init(),
                        this.$d = z.set($, Math.min(this.$D, z.daysInMonth())).$d
                    } else
                        N && this.$d[N](k);
                    return this.init(),
                    this
                }
                ,
                u.set = function(a, h) {
                    return this.clone().$set(a, h)
                }
                ,
                u.get = function(a) {
                    return this[p.p(a)]()
                }
                ,
                u.add = function(a, h) {
                    var g, b = this;
                    a = Number(a);
                    var M = p.p(h)
                      , N = function(G) {
                        var L = c(b);
                        return p.w(L.date(L.date() + Math.round(G * a)), b)
                    };
                    if (M === v)
                        return this.set(v, this.$M + a);
                    if (M === T)
                        return this.set(T, this.$y + a);
                    if (M === y)
                        return N(1);
                    if (M === A)
                        return N(7);
                    var k = (g = {},
                    g[_] = o,
                    g[w] = n,
                    g[f] = e,
                    g)[M] || 1
                      , z = this.$d.getTime() + a * k;
                    return p.w(z, this)
                }
                ,
                u.subtract = function(a, h) {
                    return this.add(-1 * a, h)
                }
                ,
                u.format = function(a) {
                    var h = this
                      , g = this.$locale();
                    if (!this.isValid())
                        return g.invalidDate || C;
                    var b = a || "YYYY-MM-DDTHH:mm:ssZ"
                      , M = p.z(this)
                      , N = this.$H
                      , k = this.$m
                      , z = this.$M
                      , G = g.weekdays
                      , L = g.months
                      , q = g.meridiem
                      , F = function(X, Y, rt, Z) {
                        return X && (X[Y] || X(h, b)) || rt[Y].slice(0, Z)
                    }
                      , st = function(X) {
                        return p.s(N % 12 || 12, X, "0")
                    }
                      , nt = q || function(X, Y, rt) {
                        var Z = X < 12 ? "AM" : "PM";
                        return rt ? Z.toLowerCase() : Z
                    }
                    ;
                    return b.replace(U, (function(X, Y) {
                        return Y || (function(rt) {
                            switch (rt) {
                            case "YY":
                                return String(h.$y).slice(-2);
                            case "YYYY":
                                return p.s(h.$y, 4, "0");
                            case "M":
                                return z + 1;
                            case "MM":
                                return p.s(z + 1, 2, "0");
                            case "MMM":
                                return F(g.monthsShort, z, L, 3);
                            case "MMMM":
                                return F(L, z);
                            case "D":
                                return h.$D;
                            case "DD":
                                return p.s(h.$D, 2, "0");
                            case "d":
                                return String(h.$W);
                            case "dd":
                                return F(g.weekdaysMin, h.$W, G, 2);
                            case "ddd":
                                return F(g.weekdaysShort, h.$W, G, 3);
                            case "dddd":
                                return G[h.$W];
                            case "H":
                                return String(N);
                            case "HH":
                                return p.s(N, 2, "0");
                            case "h":
                                return st(1);
                            case "hh":
                                return st(2);
                            case "a":
                                return nt(N, k, !0);
                            case "A":
                                return nt(N, k, !1);
                            case "m":
                                return String(k);
                            case "mm":
                                return p.s(k, 2, "0");
                            case "s":
                                return String(h.$s);
                            case "ss":
                                return p.s(h.$s, 2, "0");
                            case "SSS":
                                return p.s(h.$ms, 3, "0");
                            case "Z":
                                return M
                            }
                            return null
                        }
                        )(X) || M.replace(":", "")
                    }
                    ))
                }
                ,
                u.utcOffset = function() {
                    return 15 * -Math.round(this.$d.getTimezoneOffset() / 15)
                }
                ,
                u.diff = function(a, h, g) {
                    var b, M = this, N = p.p(h), k = c(a), z = (k.utcOffset() - this.utcOffset()) * o, G = this - k, L = function() {
                        return p.m(M, k)
                    };
                    switch (N) {
                    case T:
                        b = L() / 12;
                        break;
                    case v:
                        b = L();
                        break;
                    case E:
                        b = L() / 3;
                        break;
                    case A:
                        b = (G - z) / 6048e5;
                        break;
                    case y:
                        b = (G - z) / 864e5;
                        break;
                    case w:
                        b = G / n;
                        break;
                    case _:
                        b = G / o;
                        break;
                    case f:
                        b = G / e;
                        break;
                    default:
                        b = G
                    }
                    return g ? b : p.a(b)
                }
                ,
                u.daysInMonth = function() {
                    return this.endOf(v).$D
                }
                ,
                u.$locale = function() {
                    return W[this.$L]
                }
                ,
                u.locale = function(a, h) {
                    if (!a)
                        return this.$L;
                    var g = this.clone()
                      , b = l(a, h, !0);
                    return b && (g.$L = b),
                    g
                }
                ,
                u.clone = function() {
                    return p.w(this.$d, this)
                }
                ,
                u.toDate = function() {
                    return new Date(this.valueOf())
                }
                ,
                u.toJSON = function() {
                    return this.isValid() ? this.toISOString() : null
                }
                ,
                u.toISOString = function() {
                    return this.$d.toISOString()
                }
                ,
                u.toString = function() {
                    return this.$d.toUTCString()
                }
                ,
                d
            }
            )()
              , D = m.prototype;
            return c.prototype = D,
            [["$ms", s], ["$s", f], ["$m", _], ["$H", w], ["$W", y], ["$M", v], ["$y", T], ["$D", $]].forEach((function(d) {
                D[d[1]] = function(u) {
                    return this.$g(u, d[0], d[1])
                }
            }
            )),
            c.extend = function(d, u) {
                return d.$i || (d(u, m, c),
                d.$i = !0),
                c
            }
            ,
            c.locale = l,
            c.isDayjs = r,
            c.unix = function(d) {
                return c(1e3 * d)
            }
            ,
            c.en = W[et],
            c.Ls = W,
            c.p = {},
            c
        }
        ))
    }
    )(gt)),
    gt.exports
}
class i extends Array {
    constructor(t, e) {
        if (super(t),
        this.sign = e,
        Object.setPrototypeOf(this, i.prototype),
        t > i.__kMaxLength)
            throw new RangeError("Maximum BigInt size exceeded")
    }
    static BigInt(t) {
        var e = Math.floor
          , o = Number.isFinite;
        if (typeof t == "number") {
            if (t === 0)
                return i.__zero();
            if (i.__isOneDigitInt(t))
                return 0 > t ? i.__oneDigit(-t, !0) : i.__oneDigit(t, !1);
            if (!o(t) || e(t) !== t)
                throw new RangeError("The number " + t + " cannot be converted to BigInt because it is not an integer");
            return i.__fromDouble(t)
        }
        if (typeof t == "string") {
            const n = i.__fromString(t);
            if (n === null)
                throw new SyntaxError("Cannot convert " + t + " to a BigInt");
            return n
        }
        if (typeof t == "boolean")
            return t === !0 ? i.__oneDigit(1, !1) : i.__zero();
        if (typeof t == "object") {
            if (t.constructor === i)
                return t;
            const n = i.__toPrimitive(t);
            return i.BigInt(n)
        }
        throw new TypeError("Cannot convert " + t + " to a BigInt")
    }
    toDebugString() {
        const t = ["BigInt["];
        for (const e of this)
            t.push((e && (e >>> 0).toString(16)) + ", ");
        return t.push("]"),
        t.join("")
    }
    toString(t=10) {
        if (2 > t || 36 < t)
            throw new RangeError("toString() radix argument must be between 2 and 36");
        return this.length === 0 ? "0" : (t & t - 1) == 0 ? i.__toStringBasePowerOfTwo(this, t) : i.__toStringGeneric(this, t, !1)
    }
    valueOf() {
        throw new Error("Convert JSBI instances to native numbers using `toNumber`.")
    }
    static toNumber(t) {
        const e = t.length;
        if (e === 0)
            return 0;
        if (e === 1) {
            const P = t.__unsignedDigit(0);
            return t.sign ? -P : P
        }
        const o = t.__digit(e - 1)
          , n = i.__clz30(o)
          , s = 30 * e - n;
        if (1024 < s)
            return t.sign ? -1 / 0 : 1 / 0;
        let f = s - 1
          , _ = o
          , w = e - 1;
        const y = n + 3;
        let A = y === 32 ? 0 : _ << y;
        A >>>= 12;
        const v = y - 12;
        let E = 12 <= y ? 0 : _ << 20 + y
          , T = 20 + y;
        for (0 < v && 0 < w && (w--,
        _ = t.__digit(w),
        A |= _ >>> 30 - v,
        E = _ << v + 2,
        T = v + 2); 0 < T && 0 < w; )
            w--,
            _ = t.__digit(w),
            E |= 30 <= T ? _ << T - 30 : _ >>> 30 - T,
            T -= 30;
        const $ = i.__decideRounding(t, T, w, _);
        if (($ === 1 || $ === 0 && (1 & E) == 1) && (E = E + 1 >>> 0,
        E === 0 && (A++,
        A >>> 20 != 0 && (A = 0,
        f++,
        1023 < f))))
            return t.sign ? -1 / 0 : 1 / 0;
        const C = t.sign ? -2147483648 : 0;
        return f = f + 1023 << 20,
        i.__kBitConversionInts[1] = C | f | A,
        i.__kBitConversionInts[0] = E,
        i.__kBitConversionDouble[0]
    }
    static unaryMinus(t) {
        if (t.length === 0)
            return t;
        const e = t.__copy();
        return e.sign = !t.sign,
        e
    }
    static bitwiseNot(t) {
        return t.sign ? i.__absoluteSubOne(t).__trim() : i.__absoluteAddOne(t, !0)
    }
    static exponentiate(t, e) {
        if (e.sign)
            throw new RangeError("Exponent must be positive");
        if (e.length === 0)
            return i.__oneDigit(1, !1);
        if (t.length === 0)
            return t;
        if (t.length === 1 && t.__digit(0) === 1)
            return t.sign && (1 & e.__digit(0)) == 0 ? i.unaryMinus(t) : t;
        if (1 < e.length)
            throw new RangeError("BigInt too big");
        let o = e.__unsignedDigit(0);
        if (o === 1)
            return t;
        if (o >= i.__kMaxLengthBits)
            throw new RangeError("BigInt too big");
        if (t.length === 1 && t.__digit(0) === 2) {
            const f = 1 + (0 | o / 30)
              , _ = t.sign && (1 & o) != 0
              , w = new i(f,_);
            w.__initializeDigits();
            const y = 1 << o % 30;
            return w.__setDigit(f - 1, y),
            w
        }
        let n = null
          , s = t;
        for ((1 & o) != 0 && (n = t),
        o >>= 1; o !== 0; o >>= 1)
            s = i.multiply(s, s),
            (1 & o) != 0 && (n === null ? n = s : n = i.multiply(n, s));
        return n
    }
    static multiply(t, e) {
        if (t.length === 0)
            return t;
        if (e.length === 0)
            return e;
        let o = t.length + e.length;
        30 <= t.__clzmsd() + e.__clzmsd() && o--;
        const n = new i(o,t.sign !== e.sign);
        n.__initializeDigits();
        for (let s = 0; s < t.length; s++)
            i.__multiplyAccumulate(e, t.__digit(s), n, s);
        return n.__trim()
    }
    static divide(t, e) {
        if (e.length === 0)
            throw new RangeError("Division by zero");
        if (0 > i.__absoluteCompare(t, e))
            return i.__zero();
        const o = t.sign !== e.sign
          , n = e.__unsignedDigit(0);
        let s;
        if (e.length === 1 && 32767 >= n) {
            if (n === 1)
                return o === t.sign ? t : i.unaryMinus(t);
            s = i.__absoluteDivSmall(t, n, null)
        } else
            s = i.__absoluteDivLarge(t, e, !0, !1);
        return s.sign = o,
        s.__trim()
    }
    static remainder(t, e) {
        if (e.length === 0)
            throw new RangeError("Division by zero");
        if (0 > i.__absoluteCompare(t, e))
            return t;
        const o = e.__unsignedDigit(0);
        if (e.length === 1 && 32767 >= o) {
            if (o === 1)
                return i.__zero();
            const s = i.__absoluteModSmall(t, o);
            return s === 0 ? i.__zero() : i.__oneDigit(s, t.sign)
        }
        const n = i.__absoluteDivLarge(t, e, !1, !0);
        return n.sign = t.sign,
        n.__trim()
    }
    static add(t, e) {
        const o = t.sign;
        return o === e.sign ? i.__absoluteAdd(t, e, o) : 0 <= i.__absoluteCompare(t, e) ? i.__absoluteSub(t, e, o) : i.__absoluteSub(e, t, !o)
    }
    static subtract(t, e) {
        const o = t.sign;
        return o === e.sign ? 0 <= i.__absoluteCompare(t, e) ? i.__absoluteSub(t, e, o) : i.__absoluteSub(e, t, !o) : i.__absoluteAdd(t, e, o)
    }
    static leftShift(t, e) {
        return e.length === 0 || t.length === 0 ? t : e.sign ? i.__rightShiftByAbsolute(t, e) : i.__leftShiftByAbsolute(t, e)
    }
    static signedRightShift(t, e) {
        return e.length === 0 || t.length === 0 ? t : e.sign ? i.__leftShiftByAbsolute(t, e) : i.__rightShiftByAbsolute(t, e)
    }
    static unsignedRightShift() {
        throw new TypeError("BigInts have no unsigned right shift; use >> instead")
    }
    static lessThan(t, e) {
        return 0 > i.__compareToBigInt(t, e)
    }
    static lessThanOrEqual(t, e) {
        return 0 >= i.__compareToBigInt(t, e)
    }
    static greaterThan(t, e) {
        return 0 < i.__compareToBigInt(t, e)
    }
    static greaterThanOrEqual(t, e) {
        return 0 <= i.__compareToBigInt(t, e)
    }
    static equal(t, e) {
        if (t.sign !== e.sign || t.length !== e.length)
            return !1;
        for (let o = 0; o < t.length; o++)
            if (t.__digit(o) !== e.__digit(o))
                return !1;
        return !0
    }
    static notEqual(t, e) {
        return !i.equal(t, e)
    }
    static bitwiseAnd(t, e) {
        var o = Math.max;
        if (!t.sign && !e.sign)
            return i.__absoluteAnd(t, e).__trim();
        if (t.sign && e.sign) {
            const n = o(t.length, e.length) + 1;
            let s = i.__absoluteSubOne(t, n);
            const f = i.__absoluteSubOne(e);
            return s = i.__absoluteOr(s, f, s),
            i.__absoluteAddOne(s, !0, s).__trim()
        }
        return t.sign && ([t,e] = [e, t]),
        i.__absoluteAndNot(t, i.__absoluteSubOne(e)).__trim()
    }
    static bitwiseXor(t, e) {
        var o = Math.max;
        if (!t.sign && !e.sign)
            return i.__absoluteXor(t, e).__trim();
        if (t.sign && e.sign) {
            const f = o(t.length, e.length)
              , _ = i.__absoluteSubOne(t, f)
              , w = i.__absoluteSubOne(e);
            return i.__absoluteXor(_, w, _).__trim()
        }
        const n = o(t.length, e.length) + 1;
        t.sign && ([t,e] = [e, t]);
        let s = i.__absoluteSubOne(e, n);
        return s = i.__absoluteXor(s, t, s),
        i.__absoluteAddOne(s, !0, s).__trim()
    }
    static bitwiseOr(t, e) {
        var o = Math.max;
        const n = o(t.length, e.length);
        if (!t.sign && !e.sign)
            return i.__absoluteOr(t, e).__trim();
        if (t.sign && e.sign) {
            let f = i.__absoluteSubOne(t, n);
            const _ = i.__absoluteSubOne(e);
            return f = i.__absoluteAnd(f, _, f),
            i.__absoluteAddOne(f, !0, f).__trim()
        }
        t.sign && ([t,e] = [e, t]);
        let s = i.__absoluteSubOne(e, n);
        return s = i.__absoluteAndNot(s, t, s),
        i.__absoluteAddOne(s, !0, s).__trim()
    }
    static asIntN(t, e) {
        var o = Math.floor;
        if (e.length === 0)
            return e;
        if (t = o(t),
        0 > t)
            throw new RangeError("Invalid value: not (convertible to) a safe integer");
        if (t === 0)
            return i.__zero();
        if (t >= i.__kMaxLengthBits)
            return e;
        const n = 0 | (t + 29) / 30;
        if (e.length < n)
            return e;
        const s = e.__unsignedDigit(n - 1)
          , f = 1 << (t - 1) % 30;
        if (e.length === n && s < f)
            return e;
        if ((s & f) !== f)
            return i.__truncateToNBits(t, e);
        if (!e.sign)
            return i.__truncateAndSubFromPowerOfTwo(t, e, !0);
        if ((s & f - 1) == 0) {
            for (let _ = n - 2; 0 <= _; _--)
                if (e.__digit(_) !== 0)
                    return i.__truncateAndSubFromPowerOfTwo(t, e, !1);
            return e.length === n && s === f ? e : i.__truncateToNBits(t, e)
        }
        return i.__truncateAndSubFromPowerOfTwo(t, e, !1)
    }
    static asUintN(t, e) {
        var o = Math.floor;
        if (e.length === 0)
            return e;
        if (t = o(t),
        0 > t)
            throw new RangeError("Invalid value: not (convertible to) a safe integer");
        if (t === 0)
            return i.__zero();
        if (e.sign) {
            if (t > i.__kMaxLengthBits)
                throw new RangeError("BigInt too big");
            return i.__truncateAndSubFromPowerOfTwo(t, e, !1)
        }
        if (t >= i.__kMaxLengthBits)
            return e;
        const n = 0 | (t + 29) / 30;
        if (e.length < n)
            return e;
        const s = t % 30;
        return e.length == n && (s === 0 || !(e.__digit(n - 1) >>> s)) ? e : i.__truncateToNBits(t, e)
    }
    static ADD(t, e) {
        if (t = i.__toPrimitive(t),
        e = i.__toPrimitive(e),
        typeof t == "string")
            return typeof e != "string" && (e = e.toString()),
            t + e;
        if (typeof e == "string")
            return t.toString() + e;
        if (t = i.__toNumeric(t),
        e = i.__toNumeric(e),
        i.__isBigInt(t) && i.__isBigInt(e))
            return i.add(t, e);
        if (typeof t == "number" && typeof e == "number")
            return t + e;
        throw new TypeError("Cannot mix BigInt and other types, use explicit conversions")
    }
    static LT(t, e) {
        return i.__compare(t, e, 0)
    }
    static LE(t, e) {
        return i.__compare(t, e, 1)
    }
    static GT(t, e) {
        return i.__compare(t, e, 2)
    }
    static GE(t, e) {
        return i.__compare(t, e, 3)
    }
    static EQ(t, e) {
        for (; ; ) {
            if (i.__isBigInt(t))
                return i.__isBigInt(e) ? i.equal(t, e) : i.EQ(e, t);
            if (typeof t == "number") {
                if (i.__isBigInt(e))
                    return i.__equalToNumber(e, t);
                if (typeof e != "object")
                    return t == e;
                e = i.__toPrimitive(e)
            } else if (typeof t == "string") {
                if (i.__isBigInt(e))
                    return t = i.__fromString(t),
                    t !== null && i.equal(t, e);
                if (typeof e != "object")
                    return t == e;
                e = i.__toPrimitive(e)
            } else if (typeof t == "boolean") {
                if (i.__isBigInt(e))
                    return i.__equalToNumber(e, +t);
                if (typeof e != "object")
                    return t == e;
                e = i.__toPrimitive(e)
            } else if (typeof t == "symbol") {
                if (i.__isBigInt(e))
                    return !1;
                if (typeof e != "object")
                    return t == e;
                e = i.__toPrimitive(e)
            } else if (typeof t == "object") {
                if (typeof e == "object" && e.constructor !== i)
                    return t == e;
                t = i.__toPrimitive(t)
            } else
                return t == e
        }
    }
    static NE(t, e) {
        return !i.EQ(t, e)
    }
    static DataViewGetBigInt64(t, e, o=!1) {
        return i.asIntN(64, i.DataViewGetBigUint64(t, e, o))
    }
    static DataViewGetBigUint64(t, e, o=!1) {
        const [n,s] = o ? [4, 0] : [0, 4]
          , f = t.getUint32(e + n, o)
          , _ = t.getUint32(e + s, o)
          , w = new i(3,!1);
        return w.__setDigit(0, 1073741823 & _),
        w.__setDigit(1, (268435455 & f) << 2 | _ >>> 30),
        w.__setDigit(2, f >>> 28),
        w.__trim()
    }
    static DataViewSetBigInt64(t, e, o, n=!1) {
        i.DataViewSetBigUint64(t, e, o, n)
    }
    static DataViewSetBigUint64(t, e, o, n=!1) {
        o = i.asUintN(64, o);
        let s = 0
          , f = 0;
        if (0 < o.length && (f = o.__digit(0),
        1 < o.length)) {
            const y = o.__digit(1);
            f |= y << 30,
            s = y >>> 2,
            2 < o.length && (s |= o.__digit(2) << 28)
        }
        const [_,w] = n ? [4, 0] : [0, 4];
        t.setUint32(e + _, s, n),
        t.setUint32(e + w, f, n)
    }
    static __zero() {
        return new i(0,!1)
    }
    static __oneDigit(t, e) {
        const o = new i(1,e);
        return o.__setDigit(0, t),
        o
    }
    __copy() {
        const t = new i(this.length,this.sign);
        for (let e = 0; e < this.length; e++)
            t[e] = this[e];
        return t
    }
    __trim() {
        let t = this.length
          , e = this[t - 1];
        for (; e === 0; )
            t--,
            e = this[t - 1],
            this.pop();
        return t === 0 && (this.sign = !1),
        this
    }
    __initializeDigits() {
        for (let t = 0; t < this.length; t++)
            this[t] = 0
    }
    static __decideRounding(t, e, o, n) {
        if (0 < e)
            return -1;
        let s;
        if (0 > e)
            s = -e - 1;
        else {
            if (o === 0)
                return -1;
            o--,
            n = t.__digit(o),
            s = 29
        }
        let f = 1 << s;
        if ((n & f) == 0)
            return -1;
        if (f -= 1,
        (n & f) != 0)
            return 1;
        for (; 0 < o; )
            if (o--,
            t.__digit(o) !== 0)
                return 1;
        return 0
    }
    static __fromDouble(t) {
        i.__kBitConversionDouble[0] = t;
        const e = 2047 & i.__kBitConversionInts[1] >>> 20
          , o = e - 1023
          , n = (0 | o / 30) + 1
          , s = new i(n,0 > t);
        let f = 1048575 & i.__kBitConversionInts[1] | 1048576
          , _ = i.__kBitConversionInts[0];
        const w = 20
          , y = o % 30;
        let A, v = 0;
        if (y < 20) {
            const E = w - y;
            v = E + 32,
            A = f >>> E,
            f = f << 32 - E | _ >>> E,
            _ <<= 32 - E
        } else if (y === 20)
            v = 32,
            A = f,
            f = _,
            _ = 0;
        else {
            const E = y - w;
            v = 32 - E,
            A = f << E | _ >>> 32 - E,
            f = _ << E,
            _ = 0
        }
        s.__setDigit(n - 1, A);
        for (let E = n - 2; 0 <= E; E--)
            0 < v ? (v -= 30,
            A = f >>> 2,
            f = f << 30 | _ >>> 2,
            _ <<= 30) : A = 0,
            s.__setDigit(E, A);
        return s.__trim()
    }
    static __isWhitespace(t) {
        return 13 >= t && 9 <= t || (159 >= t ? t == 32 : 131071 >= t ? t == 160 || t == 5760 : 196607 >= t ? (t &= 131071,
        10 >= t || t == 40 || t == 41 || t == 47 || t == 95 || t == 4096) : t == 65279)
    }
    static __fromString(t, e=0) {
        let o = 0;
        const n = t.length;
        let s = 0;
        if (s === n)
            return i.__zero();
        let f = t.charCodeAt(s);
        for (; i.__isWhitespace(f); ) {
            if (++s === n)
                return i.__zero();
            f = t.charCodeAt(s)
        }
        if (f === 43) {
            if (++s === n)
                return null;
            f = t.charCodeAt(s),
            o = 1
        } else if (f === 45) {
            if (++s === n)
                return null;
            f = t.charCodeAt(s),
            o = -1
        }
        if (e === 0) {
            if (e = 10,
            f === 48) {
                if (++s === n)
                    return i.__zero();
                if (f = t.charCodeAt(s),
                f === 88 || f === 120) {
                    if (e = 16,
                    ++s === n)
                        return null;
                    f = t.charCodeAt(s)
                } else if (f === 79 || f === 111) {
                    if (e = 8,
                    ++s === n)
                        return null;
                    f = t.charCodeAt(s)
                } else if (f === 66 || f === 98) {
                    if (e = 2,
                    ++s === n)
                        return null;
                    f = t.charCodeAt(s)
                }
            }
        } else if (e === 16 && f === 48) {
            if (++s === n)
                return i.__zero();
            if (f = t.charCodeAt(s),
            f === 88 || f === 120) {
                if (++s === n)
                    return null;
                f = t.charCodeAt(s)
            }
        }
        if (o != 0 && e !== 10)
            return null;
        for (; f === 48; ) {
            if (++s === n)
                return i.__zero();
            f = t.charCodeAt(s)
        }
        const _ = n - s;
        let w = i.__kMaxBitsPerChar[e]
          , y = i.__kBitsPerCharTableMultiplier - 1;
        if (_ > 1073741824 / w)
            return null;
        const A = w * _ + y >>> i.__kBitsPerCharTableShift
          , v = new i(0 | (A + 29) / 30,!1)
          , E = 10 > e ? e : 10
          , T = 10 < e ? e - 10 : 0;
        if ((e & e - 1) == 0) {
            w >>= i.__kBitsPerCharTableShift;
            const $ = []
              , C = [];
            let P = !1;
            do {
                let U = 0
                  , O = 0;
                for (; ; ) {
                    let V;
                    if (f - 48 >>> 0 < E)
                        V = f - 48;
                    else if ((32 | f) - 97 >>> 0 < T)
                        V = (32 | f) - 87;
                    else {
                        P = !0;
                        break
                    }
                    if (O += w,
                    U = U << w | V,
                    ++s === n) {
                        P = !0;
                        break
                    }
                    if (f = t.charCodeAt(s),
                    30 < O + w)
                        break
                }
                $.push(U),
                C.push(O)
            } while (!P);
            i.__fillFromParts(v, $, C)
        } else {
            v.__initializeDigits();
            let $ = !1
              , C = 0;
            do {
                let P = 0
                  , U = 1;
                for (; ; ) {
                    let V;
                    if (f - 48 >>> 0 < E)
                        V = f - 48;
                    else if ((32 | f) - 97 >>> 0 < T)
                        V = (32 | f) - 87;
                    else {
                        $ = !0;
                        break
                    }
                    const ot = U * e;
                    if (1073741823 < ot)
                        break;
                    if (U = ot,
                    P = P * e + V,
                    C++,
                    ++s === n) {
                        $ = !0;
                        break
                    }
                    f = t.charCodeAt(s)
                }
                y = 30 * i.__kBitsPerCharTableMultiplier - 1;
                const O = 0 | (w * C + y >>> i.__kBitsPerCharTableShift) / 30;
                v.__inplaceMultiplyAdd(U, P, O)
            } while (!$)
        }
        if (s !== n) {
            if (!i.__isWhitespace(f))
                return null;
            for (s++; s < n; s++)
                if (f = t.charCodeAt(s),
                !i.__isWhitespace(f))
                    return null
        }
        return v.sign = o == -1,
        v.__trim()
    }
    static __fillFromParts(t, e, o) {
        let n = 0
          , s = 0
          , f = 0;
        for (let _ = e.length - 1; 0 <= _; _--) {
            const w = e[_]
              , y = o[_];
            s |= w << f,
            f += y,
            f === 30 ? (t.__setDigit(n++, s),
            f = 0,
            s = 0) : 30 < f && (t.__setDigit(n++, 1073741823 & s),
            f -= 30,
            s = w >>> y - f)
        }
        if (s !== 0) {
            if (n >= t.length)
                throw new Error("implementation bug");
            t.__setDigit(n++, s)
        }
        for (; n < t.length; n++)
            t.__setDigit(n, 0)
    }
    static __toStringBasePowerOfTwo(t, e) {
        const o = t.length;
        let n = e - 1;
        n = (85 & n >>> 1) + (85 & n),
        n = (51 & n >>> 2) + (51 & n),
        n = (15 & n >>> 4) + (15 & n);
        const s = n
          , f = e - 1
          , _ = t.__digit(o - 1)
          , w = i.__clz30(_);
        let y = 0 | (30 * o - w + s - 1) / s;
        if (t.sign && y++,
        268435456 < y)
            throw new Error("string too long");
        const A = Array(y);
        let v = y - 1
          , E = 0
          , T = 0;
        for (let C = 0; C < o - 1; C++) {
            const P = t.__digit(C)
              , U = (E | P << T) & f;
            A[v--] = i.__kConversionChars[U];
            const O = s - T;
            for (E = P >>> O,
            T = 30 - O; T >= s; )
                A[v--] = i.__kConversionChars[E & f],
                E >>>= s,
                T -= s
        }
        const $ = (E | _ << T) & f;
        for (A[v--] = i.__kConversionChars[$],
        E = _ >>> s - T; E !== 0; )
            A[v--] = i.__kConversionChars[E & f],
            E >>>= s;
        if (t.sign && (A[v--] = "-"),
        v != -1)
            throw new Error("implementation bug");
        return A.join("")
    }
    static __toStringGeneric(t, e, o) {
        const n = t.length;
        if (n === 0)
            return "";
        if (n === 1) {
            let C = t.__unsignedDigit(0).toString(e);
            return o === !1 && t.sign && (C = "-" + C),
            C
        }
        const s = 30 * n - i.__clz30(t.__digit(n - 1))
          , f = i.__kMaxBitsPerChar[e]
          , _ = f - 1;
        let w = s * i.__kBitsPerCharTableMultiplier;
        w += _ - 1,
        w = 0 | w / _;
        const y = w + 1 >> 1
          , A = i.exponentiate(i.__oneDigit(e, !1), i.__oneDigit(y, !1));
        let v, E;
        const T = A.__unsignedDigit(0);
        if (A.length === 1 && 32767 >= T) {
            v = new i(t.length,!1),
            v.__initializeDigits();
            let C = 0;
            for (let P = 2 * t.length - 1; 0 <= P; P--) {
                const U = C << 15 | t.__halfDigit(P);
                v.__setHalfDigit(P, 0 | U / T),
                C = 0 | U % T
            }
            E = C.toString(e)
        } else {
            const C = i.__absoluteDivLarge(t, A, !0, !0);
            v = C.quotient;
            const P = C.remainder.__trim();
            E = i.__toStringGeneric(P, e, !0)
        }
        v.__trim();
        let $ = i.__toStringGeneric(v, e, !0);
        for (; E.length < y; )
            E = "0" + E;
        return o === !1 && t.sign && ($ = "-" + $),
        $ + E
    }
    static __unequalSign(t) {
        return t ? -1 : 1
    }
    static __absoluteGreater(t) {
        return t ? -1 : 1
    }
    static __absoluteLess(t) {
        return t ? 1 : -1
    }
    static __compareToBigInt(t, e) {
        const o = t.sign;
        if (o !== e.sign)
            return i.__unequalSign(o);
        const n = i.__absoluteCompare(t, e);
        return 0 < n ? i.__absoluteGreater(o) : 0 > n ? i.__absoluteLess(o) : 0
    }
    static __compareToNumber(t, e) {
        if (i.__isOneDigitInt(e)) {
            const o = t.sign
              , n = 0 > e;
            if (o !== n)
                return i.__unequalSign(o);
            if (t.length === 0) {
                if (n)
                    throw new Error("implementation bug");
                return e === 0 ? 0 : -1
            }
            if (1 < t.length)
                return i.__absoluteGreater(o);
            const s = Math.abs(e)
              , f = t.__unsignedDigit(0);
            return f > s ? i.__absoluteGreater(o) : f < s ? i.__absoluteLess(o) : 0
        }
        return i.__compareToDouble(t, e)
    }
    static __compareToDouble(t, e) {
        if (e !== e)
            return e;
        if (e === 1 / 0)
            return -1;
        if (e === -1 / 0)
            return 1;
        const o = t.sign;
        if (o !== 0 > e)
            return i.__unequalSign(o);
        if (e === 0)
            throw new Error("implementation bug: should be handled elsewhere");
        if (t.length === 0)
            return -1;
        i.__kBitConversionDouble[0] = e;
        const n = 2047 & i.__kBitConversionInts[1] >>> 20;
        if (n == 2047)
            throw new Error("implementation bug: handled elsewhere");
        const s = n - 1023;
        if (0 > s)
            return i.__absoluteGreater(o);
        const f = t.length;
        let _ = t.__digit(f - 1);
        const w = i.__clz30(_)
          , y = 30 * f - w
          , A = s + 1;
        if (y < A)
            return i.__absoluteLess(o);
        if (y > A)
            return i.__absoluteGreater(o);
        let v = 1048576 | 1048575 & i.__kBitConversionInts[1]
          , E = i.__kBitConversionInts[0];
        const T = 20
          , $ = 29 - w;
        if ($ !== (0 | (y - 1) % 30))
            throw new Error("implementation bug");
        let C, P = 0;
        if (20 > $) {
            const U = T - $;
            P = U + 32,
            C = v >>> U,
            v = v << 32 - U | E >>> U,
            E <<= 32 - U
        } else if ($ === 20)
            P = 32,
            C = v,
            v = E,
            E = 0;
        else {
            const U = $ - T;
            P = 32 - U,
            C = v << U | E >>> 32 - U,
            v = E << U,
            E = 0
        }
        if (_ >>>= 0,
        C >>>= 0,
        _ > C)
            return i.__absoluteGreater(o);
        if (_ < C)
            return i.__absoluteLess(o);
        for (let U = f - 2; 0 <= U; U--) {
            0 < P ? (P -= 30,
            C = v >>> 2,
            v = v << 30 | E >>> 2,
            E <<= 30) : C = 0;
            const O = t.__unsignedDigit(U);
            if (O > C)
                return i.__absoluteGreater(o);
            if (O < C)
                return i.__absoluteLess(o)
        }
        if (v !== 0 || E !== 0) {
            if (P === 0)
                throw new Error("implementation bug");
            return i.__absoluteLess(o)
        }
        return 0
    }
    static __equalToNumber(t, e) {
        var o = Math.abs;
        return i.__isOneDigitInt(e) ? e === 0 ? t.length === 0 : t.length === 1 && t.sign === 0 > e && t.__unsignedDigit(0) === o(e) : i.__compareToDouble(t, e) === 0
    }
    static __comparisonResultToBool(t, e) {
        return e === 0 ? 0 > t : e === 1 ? 0 >= t : e === 2 ? 0 < t : e === 3 ? 0 <= t : void 0
    }
    static __compare(t, e, o) {
        if (t = i.__toPrimitive(t),
        e = i.__toPrimitive(e),
        typeof t == "string" && typeof e == "string")
            switch (o) {
            case 0:
                return t < e;
            case 1:
                return t <= e;
            case 2:
                return t > e;
            case 3:
                return t >= e
            }
        if (i.__isBigInt(t) && typeof e == "string")
            return e = i.__fromString(e),
            e !== null && i.__comparisonResultToBool(i.__compareToBigInt(t, e), o);
        if (typeof t == "string" && i.__isBigInt(e))
            return t = i.__fromString(t),
            t !== null && i.__comparisonResultToBool(i.__compareToBigInt(t, e), o);
        if (t = i.__toNumeric(t),
        e = i.__toNumeric(e),
        i.__isBigInt(t)) {
            if (i.__isBigInt(e))
                return i.__comparisonResultToBool(i.__compareToBigInt(t, e), o);
            if (typeof e != "number")
                throw new Error("implementation bug");
            return i.__comparisonResultToBool(i.__compareToNumber(t, e), o)
        }
        if (typeof t != "number")
            throw new Error("implementation bug");
        if (i.__isBigInt(e))
            return i.__comparisonResultToBool(i.__compareToNumber(e, t), 2 ^ o);
        if (typeof e != "number")
            throw new Error("implementation bug");
        return o === 0 ? t < e : o === 1 ? t <= e : o === 2 ? t > e : o === 3 ? t >= e : void 0
    }
    __clzmsd() {
        return i.__clz30(this.__digit(this.length - 1))
    }
    static __absoluteAdd(t, e, o) {
        if (t.length < e.length)
            return i.__absoluteAdd(e, t, o);
        if (t.length === 0)
            return t;
        if (e.length === 0)
            return t.sign === o ? t : i.unaryMinus(t);
        let n = t.length;
        (t.__clzmsd() === 0 || e.length === t.length && e.__clzmsd() === 0) && n++;
        const s = new i(n,o);
        let f = 0
          , _ = 0;
        for (; _ < e.length; _++) {
            const w = t.__digit(_) + e.__digit(_) + f;
            f = w >>> 30,
            s.__setDigit(_, 1073741823 & w)
        }
        for (; _ < t.length; _++) {
            const w = t.__digit(_) + f;
            f = w >>> 30,
            s.__setDigit(_, 1073741823 & w)
        }
        return _ < s.length && s.__setDigit(_, f),
        s.__trim()
    }
    static __absoluteSub(t, e, o) {
        if (t.length === 0)
            return t;
        if (e.length === 0)
            return t.sign === o ? t : i.unaryMinus(t);
        const n = new i(t.length,o);
        let s = 0
          , f = 0;
        for (; f < e.length; f++) {
            const _ = t.__digit(f) - e.__digit(f) - s;
            s = 1 & _ >>> 30,
            n.__setDigit(f, 1073741823 & _)
        }
        for (; f < t.length; f++) {
            const _ = t.__digit(f) - s;
            s = 1 & _ >>> 30,
            n.__setDigit(f, 1073741823 & _)
        }
        return n.__trim()
    }
    static __absoluteAddOne(t, e, o=null) {
        const n = t.length;
        o === null ? o = new i(n,e) : o.sign = e;
        let s = 1;
        for (let f = 0; f < n; f++) {
            const _ = t.__digit(f) + s;
            s = _ >>> 30,
            o.__setDigit(f, 1073741823 & _)
        }
        return s != 0 && o.__setDigitGrow(n, 1),
        o
    }
    static __absoluteSubOne(t, e) {
        const o = t.length;
        e = e || o;
        const n = new i(e,!1);
        let s = 1;
        for (let f = 0; f < o; f++) {
            const _ = t.__digit(f) - s;
            s = 1 & _ >>> 30,
            n.__setDigit(f, 1073741823 & _)
        }
        if (s != 0)
            throw new Error("implementation bug");
        for (let f = o; f < e; f++)
            n.__setDigit(f, 0);
        return n
    }
    static __absoluteAnd(t, e, o=null) {
        let n = t.length
          , s = e.length
          , f = s;
        if (n < s) {
            f = n;
            const y = t
              , A = n;
            t = e,
            n = s,
            e = y,
            s = A
        }
        let _ = f;
        o === null ? o = new i(_,!1) : _ = o.length;
        let w = 0;
        for (; w < f; w++)
            o.__setDigit(w, t.__digit(w) & e.__digit(w));
        for (; w < _; w++)
            o.__setDigit(w, 0);
        return o
    }
    static __absoluteAndNot(t, e, o=null) {
        const n = t.length
          , s = e.length;
        let f = s;
        n < s && (f = n);
        let _ = n;
        o === null ? o = new i(_,!1) : _ = o.length;
        let w = 0;
        for (; w < f; w++)
            o.__setDigit(w, t.__digit(w) & ~e.__digit(w));
        for (; w < n; w++)
            o.__setDigit(w, t.__digit(w));
        for (; w < _; w++)
            o.__setDigit(w, 0);
        return o
    }
    static __absoluteOr(t, e, o=null) {
        let n = t.length
          , s = e.length
          , f = s;
        if (n < s) {
            f = n;
            const y = t
              , A = n;
            t = e,
            n = s,
            e = y,
            s = A
        }
        let _ = n;
        o === null ? o = new i(_,!1) : _ = o.length;
        let w = 0;
        for (; w < f; w++)
            o.__setDigit(w, t.__digit(w) | e.__digit(w));
        for (; w < n; w++)
            o.__setDigit(w, t.__digit(w));
        for (; w < _; w++)
            o.__setDigit(w, 0);
        return o
    }
    static __absoluteXor(t, e, o=null) {
        let n = t.length
          , s = e.length
          , f = s;
        if (n < s) {
            f = n;
            const y = t
              , A = n;
            t = e,
            n = s,
            e = y,
            s = A
        }
        let _ = n;
        o === null ? o = new i(_,!1) : _ = o.length;
        let w = 0;
        for (; w < f; w++)
            o.__setDigit(w, t.__digit(w) ^ e.__digit(w));
        for (; w < n; w++)
            o.__setDigit(w, t.__digit(w));
        for (; w < _; w++)
            o.__setDigit(w, 0);
        return o
    }
    static __absoluteCompare(t, e) {
        const o = t.length - e.length;
        if (o != 0)
            return o;
        let n = t.length - 1;
        for (; 0 <= n && t.__digit(n) === e.__digit(n); )
            n--;
        return 0 > n ? 0 : t.__unsignedDigit(n) > e.__unsignedDigit(n) ? 1 : -1
    }
    static __multiplyAccumulate(t, e, o, n) {
        if (e === 0)
            return;
        const s = 32767 & e
          , f = e >>> 15;
        let _ = 0
          , w = 0;
        for (let y, A = 0; A < t.length; A++,
        n++) {
            y = o.__digit(n);
            const v = t.__digit(A)
              , E = 32767 & v
              , T = v >>> 15
              , $ = i.__imul(E, s)
              , C = i.__imul(E, f)
              , P = i.__imul(T, s)
              , U = i.__imul(T, f);
            y += w + $ + _,
            _ = y >>> 30,
            y &= 1073741823,
            y += ((32767 & C) << 15) + ((32767 & P) << 15),
            _ += y >>> 30,
            w = U + (C >>> 15) + (P >>> 15),
            o.__setDigit(n, 1073741823 & y)
        }
        for (; _ != 0 || w !== 0; n++) {
            let y = o.__digit(n);
            y += _ + w,
            w = 0,
            _ = y >>> 30,
            o.__setDigit(n, 1073741823 & y)
        }
    }
    static __internalMultiplyAdd(t, e, o, n, s) {
        let f = o
          , _ = 0;
        for (let w = 0; w < n; w++) {
            const y = t.__digit(w)
              , A = i.__imul(32767 & y, e)
              , v = i.__imul(y >>> 15, e)
              , E = A + ((32767 & v) << 15) + _ + f;
            f = E >>> 30,
            _ = v >>> 15,
            s.__setDigit(w, 1073741823 & E)
        }
        if (s.length > n)
            for (s.__setDigit(n++, f + _); n < s.length; )
                s.__setDigit(n++, 0);
        else if (f + _ !== 0)
            throw new Error("implementation bug")
    }
    __inplaceMultiplyAdd(t, e, o) {
        o > this.length && (o = this.length);
        const n = 32767 & t
          , s = t >>> 15;
        let f = 0
          , _ = e;
        for (let w = 0; w < o; w++) {
            const y = this.__digit(w)
              , A = 32767 & y
              , v = y >>> 15
              , E = i.__imul(A, n)
              , T = i.__imul(A, s)
              , $ = i.__imul(v, n)
              , C = i.__imul(v, s);
            let P = _ + E + f;
            f = P >>> 30,
            P &= 1073741823,
            P += ((32767 & T) << 15) + ((32767 & $) << 15),
            f += P >>> 30,
            _ = C + (T >>> 15) + ($ >>> 15),
            this.__setDigit(w, 1073741823 & P)
        }
        if (f != 0 || _ !== 0)
            throw new Error("implementation bug")
    }
    static __absoluteDivSmall(t, e, o=null) {
        o === null && (o = new i(t.length,!1));
        let n = 0;
        for (let s, f = 2 * t.length - 1; 0 <= f; f -= 2) {
            s = (n << 15 | t.__halfDigit(f)) >>> 0;
            const _ = 0 | s / e;
            n = 0 | s % e,
            s = (n << 15 | t.__halfDigit(f - 1)) >>> 0;
            const w = 0 | s / e;
            n = 0 | s % e,
            o.__setDigit(f >>> 1, _ << 15 | w)
        }
        return o
    }
    static __absoluteModSmall(t, e) {
        let o = 0;
        for (let n = 2 * t.length - 1; 0 <= n; n--)
            o = 0 | ((o << 15 | t.__halfDigit(n)) >>> 0) % e;
        return o
    }
    static __absoluteDivLarge(t, e, o, n) {
        const s = e.__halfDigitLength()
          , f = e.length
          , _ = t.__halfDigitLength() - s;
        let w = null;
        o && (w = new i(_ + 2 >>> 1,!1),
        w.__initializeDigits());
        const y = new i(s + 2 >>> 1,!1);
        y.__initializeDigits();
        const A = i.__clz15(e.__halfDigit(s - 1));
        0 < A && (e = i.__specialLeftShift(e, A, 0));
        const v = i.__specialLeftShift(t, A, 1)
          , E = e.__halfDigit(s - 1);
        let T = 0;
        for (let $, C = _; 0 <= C; C--) {
            $ = 32767;
            const P = v.__halfDigit(C + s);
            if (P !== E) {
                const O = (P << 15 | v.__halfDigit(C + s - 1)) >>> 0;
                $ = 0 | O / E;
                let V = 0 | O % E;
                const ot = e.__halfDigit(s - 2)
                  , et = v.__halfDigit(C + s - 2);
                for (; i.__imul($, ot) >>> 0 > (V << 16 | et) >>> 0 && ($--,
                V += E,
                !(32767 < V)); )
                    ;
            }
            i.__internalMultiplyAdd(e, $, 0, f, y);
            let U = v.__inplaceSub(y, C, s + 1);
            U !== 0 && (U = v.__inplaceAdd(e, C, s),
            v.__setHalfDigit(C + s, 32767 & v.__halfDigit(C + s) + U),
            $--),
            o && (1 & C ? T = $ << 15 : w.__setDigit(C >>> 1, T | $))
        }
        if (n)
            return v.__inplaceRightShift(A),
            o ? {
                quotient: w,
                remainder: v
            } : v;
        if (o)
            return w;
        throw new Error("unreachable")
    }
    static __clz15(t) {
        return i.__clz30(t) - 15
    }
    __inplaceAdd(t, e, o) {
        let n = 0;
        for (let s = 0; s < o; s++) {
            const f = this.__halfDigit(e + s) + t.__halfDigit(s) + n;
            n = f >>> 15,
            this.__setHalfDigit(e + s, 32767 & f)
        }
        return n
    }
    __inplaceSub(t, e, o) {
        let n = 0;
        if (1 & e) {
            e >>= 1;
            let s = this.__digit(e)
              , f = 32767 & s
              , _ = 0;
            for (; _ < o - 1 >>> 1; _++) {
                const A = t.__digit(_)
                  , v = (s >>> 15) - (32767 & A) - n;
                n = 1 & v >>> 15,
                this.__setDigit(e + _, (32767 & v) << 15 | 32767 & f),
                s = this.__digit(e + _ + 1),
                f = (32767 & s) - (A >>> 15) - n,
                n = 1 & f >>> 15
            }
            const w = t.__digit(_)
              , y = (s >>> 15) - (32767 & w) - n;
            if (n = 1 & y >>> 15,
            this.__setDigit(e + _, (32767 & y) << 15 | 32767 & f),
            e + _ + 1 >= this.length)
                throw new RangeError("out of bounds");
            (1 & o) == 0 && (s = this.__digit(e + _ + 1),
            f = (32767 & s) - (w >>> 15) - n,
            n = 1 & f >>> 15,
            this.__setDigit(e + t.length, 1073709056 & s | 32767 & f))
        } else {
            e >>= 1;
            let s = 0;
            for (; s < t.length - 1; s++) {
                const A = this.__digit(e + s)
                  , v = t.__digit(s)
                  , E = (32767 & A) - (32767 & v) - n;
                n = 1 & E >>> 15;
                const T = (A >>> 15) - (v >>> 15) - n;
                n = 1 & T >>> 15,
                this.__setDigit(e + s, (32767 & T) << 15 | 32767 & E)
            }
            const f = this.__digit(e + s)
              , _ = t.__digit(s)
              , w = (32767 & f) - (32767 & _) - n;
            n = 1 & w >>> 15;
            let y = 0;
            (1 & o) == 0 && (y = (f >>> 15) - (_ >>> 15) - n,
            n = 1 & y >>> 15),
            this.__setDigit(e + s, (32767 & y) << 15 | 32767 & w)
        }
        return n
    }
    __inplaceRightShift(t) {
        if (t === 0)
            return;
        let e = this.__digit(0) >>> t;
        const o = this.length - 1;
        for (let n = 0; n < o; n++) {
            const s = this.__digit(n + 1);
            this.__setDigit(n, 1073741823 & s << 30 - t | e),
            e = s >>> t
        }
        this.__setDigit(o, e)
    }
    static __specialLeftShift(t, e, o) {
        const n = t.length
          , s = new i(n + o,!1);
        if (e === 0) {
            for (let _ = 0; _ < n; _++)
                s.__setDigit(_, t.__digit(_));
            return 0 < o && s.__setDigit(n, 0),
            s
        }
        let f = 0;
        for (let _ = 0; _ < n; _++) {
            const w = t.__digit(_);
            s.__setDigit(_, 1073741823 & w << e | f),
            f = w >>> 30 - e
        }
        return 0 < o && s.__setDigit(n, f),
        s
    }
    static __leftShiftByAbsolute(t, e) {
        const o = i.__toShiftAmount(e);
        if (0 > o)
            throw new RangeError("BigInt too big");
        const n = 0 | o / 30
          , s = o % 30
          , f = t.length
          , _ = s !== 0 && t.__digit(f - 1) >>> 30 - s != 0
          , w = f + n + (_ ? 1 : 0)
          , y = new i(w,t.sign);
        if (s === 0) {
            let A = 0;
            for (; A < n; A++)
                y.__setDigit(A, 0);
            for (; A < w; A++)
                y.__setDigit(A, t.__digit(A - n))
        } else {
            let A = 0;
            for (let v = 0; v < n; v++)
                y.__setDigit(v, 0);
            for (let v = 0; v < f; v++) {
                const E = t.__digit(v);
                y.__setDigit(v + n, 1073741823 & E << s | A),
                A = E >>> 30 - s
            }
            if (_)
                y.__setDigit(f + n, A);
            else if (A !== 0)
                throw new Error("implementation bug")
        }
        return y.__trim()
    }
    static __rightShiftByAbsolute(t, e) {
        const o = t.length
          , n = t.sign
          , s = i.__toShiftAmount(e);
        if (0 > s)
            return i.__rightShiftByMaximum(n);
        const f = 0 | s / 30
          , _ = s % 30;
        let w = o - f;
        if (0 >= w)
            return i.__rightShiftByMaximum(n);
        let y = !1;
        if (n) {
            if ((t.__digit(f) & (1 << _) - 1) != 0)
                y = !0;
            else
                for (let v = 0; v < f; v++)
                    if (t.__digit(v) !== 0) {
                        y = !0;
                        break
                    }
        }
        y && _ === 0 && ~t.__digit(o - 1) == 0 && w++;
        let A = new i(w,n);
        if (_ === 0) {
            A.__setDigit(w - 1, 0);
            for (let v = f; v < o; v++)
                A.__setDigit(v - f, t.__digit(v))
        } else {
            let v = t.__digit(f) >>> _;
            const E = o - f - 1;
            for (let T = 0; T < E; T++) {
                const $ = t.__digit(T + f + 1);
                A.__setDigit(T, 1073741823 & $ << 30 - _ | v),
                v = $ >>> _
            }
            A.__setDigit(E, v)
        }
        return y && (A = i.__absoluteAddOne(A, !0, A)),
        A.__trim()
    }
    static __rightShiftByMaximum(t) {
        return t ? i.__oneDigit(1, !0) : i.__zero()
    }
    static __toShiftAmount(t) {
        if (1 < t.length)
            return -1;
        const e = t.__unsignedDigit(0);
        return e > i.__kMaxLengthBits ? -1 : e
    }
    static __toPrimitive(t, e="default") {
        if (typeof t != "object" || t.constructor === i)
            return t;
        if (typeof Symbol < "u" && typeof Symbol.toPrimitive == "symbol") {
            const s = t[Symbol.toPrimitive];
            if (s) {
                const f = s(e);
                if (typeof f != "object")
                    return f;
                throw new TypeError("Cannot convert object to primitive value")
            }
        }
        const o = t.valueOf;
        if (o) {
            const s = o.call(t);
            if (typeof s != "object")
                return s
        }
        const n = t.toString;
        if (n) {
            const s = n.call(t);
            if (typeof s != "object")
                return s
        }
        throw new TypeError("Cannot convert object to primitive value")
    }
    static __toNumeric(t) {
        return i.__isBigInt(t) ? t : +t
    }
    static __isBigInt(t) {
        return typeof t == "object" && t !== null && t.constructor === i
    }
    static __truncateToNBits(t, e) {
        const o = 0 | (t + 29) / 30
          , n = new i(o,e.sign)
          , s = o - 1;
        for (let _ = 0; _ < s; _++)
            n.__setDigit(_, e.__digit(_));
        let f = e.__digit(s);
        if (t % 30 != 0) {
            const _ = 32 - t % 30;
            f = f << _ >>> _
        }
        return n.__setDigit(s, f),
        n.__trim()
    }
    static __truncateAndSubFromPowerOfTwo(t, e, o) {
        var n = Math.min;
        const s = 0 | (t + 29) / 30
          , f = new i(s,o);
        let _ = 0;
        const w = s - 1;
        let y = 0;
        for (const T = n(w, e.length); _ < T; _++) {
            const $ = 0 - e.__digit(_) - y;
            y = 1 & $ >>> 30,
            f.__setDigit(_, 1073741823 & $)
        }
        for (; _ < w; _++)
            f.__setDigit(_, 0 | 1073741823 & -y);
        let A = w < e.length ? e.__digit(w) : 0;
        const v = t % 30;
        let E;
        if (v == 0)
            E = 0 - A - y,
            E &= 1073741823;
        else {
            const T = 32 - v;
            A = A << T >>> T;
            const $ = 1 << 32 - T;
            E = $ - A - y,
            E &= $ - 1
        }
        return f.__setDigit(w, E),
        f.__trim()
    }
    __digit(t) {
        return this[t]
    }
    __unsignedDigit(t) {
        return this[t] >>> 0
    }
    __setDigit(t, e) {
        this[t] = 0 | e
    }
    __setDigitGrow(t, e) {
        this[t] = 0 | e
    }
    __halfDigitLength() {
        const t = this.length;
        return 32767 >= this.__unsignedDigit(t - 1) ? 2 * t - 1 : 2 * t
    }
    __halfDigit(t) {
        return 32767 & this[t >>> 1] >>> 15 * (1 & t)
    }
    __setHalfDigit(t, e) {
        const o = t >>> 1
          , n = this.__digit(o)
          , s = 1 & t ? 32767 & n | e << 15 : 1073709056 & n | 32767 & e;
        this.__setDigit(o, s)
    }
    static __digitPow(t, e) {
        let o = 1;
        for (; 0 < e; )
            1 & e && (o *= t),
            e >>>= 1,
            t *= t;
        return o
    }
    static __isOneDigitInt(t) {
        return (1073741823 & t) === t
    }
}
i.__kMaxLength = 33554432,
i.__kMaxLengthBits = i.__kMaxLength << 5,
i.__kMaxBitsPerChar = [0, 0, 32, 51, 64, 75, 83, 90, 96, 102, 107, 111, 115, 119, 122, 126, 128, 131, 134, 136, 139, 141, 143, 145, 147, 149, 151, 153, 154, 156, 158, 159, 160, 162, 163, 165, 166],
i.__kBitsPerCharTableShift = 5,
i.__kBitsPerCharTableMultiplier = 1 << i.__kBitsPerCharTableShift,
i.__kConversionChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"],
i.__kBitConversionBuffer = new ArrayBuffer(8),
i.__kBitConversionDouble = new Float64Array(i.__kBitConversionBuffer),
i.__kBitConversionInts = new Int32Array(i.__kBitConversionBuffer),
i.__clz30 = Math.clz32 ? function(x) {
    return Math.clz32(x) - 2
}
: function(x) {
    return x === 0 ? 30 : 0 | 29 - (0 | Math.log(x >>> 0) / Math.LN2)
}
,
i.__imul = Math.imul || function(x, t) {
    return 0 | x * t
}
;
export {vt as B, i as J, yt as r};
