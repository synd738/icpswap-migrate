import {i as Ge, l as c, u as v, g as D, a as k, t as C, d as H, b as J, c as Ye, e as Ue, G as ke, f as Ce, h as y, j as q, k as ae, S as we, s as Ae, m as He, n as re, o as Oe, v as Pe} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import "./framework-C0iY2BGz.js";
import "./ui-BnvPZnM4.js";
import "./charts-CRu8sP5a.js";
import "./web3-BQMQBCb0.js";
import "./i18nInstance-DGufFWHp.js";
const j = "baggage"
  , me = "sentry-"
  , $e = /^sentry-/
  , Le = 8192;
function xe(t) {
    if (!Ge(t) && !Array.isArray(t))
        return;
    let e = {};
    if (Array.isArray(t))
        e = t.reduce( (i, s) => {
            const r = oe(s);
            return {
                ...i,
                ...r
            }
        }
        , {});
    else {
        if (!t)
            return;
        e = oe(t)
    }
    const n = Object.entries(e).reduce( (i, [s,r]) => {
        if (s.match($e)) {
            const a = s.slice(me.length);
            i[a] = r
        }
        return i
    }
    , {});
    if (Object.keys(n).length > 0)
        return n
}
function W(t) {
    if (!t)
        return;
    const e = Object.entries(t).reduce( (n, [i,s]) => (s && (n[`${me}${i}`] = s),
    n), {});
    return Me(e)
}
function oe(t) {
    return t.split(",").map(e => e.split("=").map(n => decodeURIComponent(n.trim()))).reduce( (e, [n,i]) => (e[n] = i,
    e), {})
}
function Me(t) {
    if (Object.keys(t).length !== 0)
        return Object.entries(t).reduce( (e, [n,i], s) => {
            const r = `${encodeURIComponent(n)}=${encodeURIComponent(i)}`
              , a = s === 0 ? r : `${e},${r}`;
            return a.length > Le ? ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`Not adding key: ${n} with val: ${i} to baggage header due to exceeding baggage size limits.`),
            e) : a
        }
        , "")
}
const Fe = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
function qe(t) {
    if (!t)
        return;
    const e = t.match(Fe);
    if (!e)
        return;
    let n;
    return e[3] === "1" ? n = !0 : e[3] === "0" && (n = !1),
    {
        traceId: e[1],
        parentSampled: n,
        parentSpanId: e[2]
    }
}
function je(t, e) {
    const n = qe(t)
      , i = xe(e)
      , {traceId: s, parentSpanId: r, parentSampled: a} = n || {}
      , o = {
        traceId: s || v(),
        spanId: v().substring(16),
        sampled: a
    };
    return r && (o.parentSpanId = r),
    i && (o.dsc = i),
    {
        traceparentData: n,
        dynamicSamplingContext: i,
        propagationContext: o
    }
}
function K(t=v(), e=v().substring(16), n) {
    let i = "";
    return n !== void 0 && (i = n ? "-1" : "-0"),
    `${t}-${e}${i}`
}
function w(t) {
    return D().getScope().getTransaction()
}
let ce = !1;
function We() {
    ce || (ce = !0,
    k("error", z),
    k("unhandledrejection", z))
}
function z() {
    const t = w();
    if (t) {
        const e = "internal_error";
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Transaction: ${e} -> Global error occured`),
        t.setStatus(e)
    }
}
z.tag = "sentry_tracingErrorCallback";
class he {
    constructor(e=1e3) {
        this._maxlen = e,
        this.spans = []
    }
    add(e) {
        this.spans.length > this._maxlen ? e.spanRecorder = void 0 : this.spans.push(e)
    }
}
class Q {
    constructor(e={}) {
        this.traceId = e.traceId || v(),
        this.spanId = e.spanId || v().substring(16),
        this.startTimestamp = e.startTimestamp || C(),
        this.tags = e.tags || {},
        this.data = e.data || {},
        this.instrumenter = e.instrumenter || "sentry",
        this.origin = e.origin || "manual",
        e.parentSpanId && (this.parentSpanId = e.parentSpanId),
        "sampled" in e && (this.sampled = e.sampled),
        e.op && (this.op = e.op),
        e.description && (this.description = e.description),
        e.name && (this.description = e.name),
        e.status && (this.status = e.status),
        e.endTimestamp && (this.endTimestamp = e.endTimestamp)
    }
    get name() {
        return this.description || ""
    }
    set name(e) {
        this.setName(e)
    }
    startChild(e) {
        const n = new Q({
            ...e,
            parentSpanId: this.spanId,
            sampled: this.sampled,
            traceId: this.traceId
        });
        if (n.spanRecorder = this.spanRecorder,
        n.spanRecorder && n.spanRecorder.add(n),
        n.transaction = this.transaction,
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && n.transaction) {
            const i = e && e.op || "< unknown op >"
              , s = n.transaction.name || "< unknown name >"
              , r = n.transaction.spanId
              , a = `[Tracing] Starting '${i}' span on transaction '${s}' (${r}).`;
            n.transaction.metadata.spanMetadata[n.spanId] = {
                logMessage: a
            },
            c.log(a)
        }
        return n
    }
    setTag(e, n) {
        return this.tags = {
            ...this.tags,
            [e]: n
        },
        this
    }
    setData(e, n) {
        return this.data = {
            ...this.data,
            [e]: n
        },
        this
    }
    setStatus(e) {
        return this.status = e,
        this
    }
    setHttpStatus(e) {
        this.setTag("http.status_code", String(e)),
        this.setData("http.response.status_code", e);
        const n = ze(e);
        return n !== "unknown_error" && this.setStatus(n),
        this
    }
    setName(e) {
        this.description = e
    }
    isSuccess() {
        return this.status === "ok"
    }
    finish(e) {
        if ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && this.transaction && this.transaction.spanId !== this.spanId) {
            const {logMessage: n} = this.transaction.metadata.spanMetadata[this.spanId];
            n && c.log(n.replace("Starting", "Finishing"))
        }
        this.endTimestamp = typeof e == "number" ? e : C()
    }
    toTraceparent() {
        return K(this.traceId, this.spanId, this.sampled)
    }
    toContext() {
        return H({
            data: this.data,
            description: this.description,
            endTimestamp: this.endTimestamp,
            op: this.op,
            parentSpanId: this.parentSpanId,
            sampled: this.sampled,
            spanId: this.spanId,
            startTimestamp: this.startTimestamp,
            status: this.status,
            tags: this.tags,
            traceId: this.traceId
        })
    }
    updateWithContext(e) {
        return this.data = e.data || {},
        this.description = e.description,
        this.endTimestamp = e.endTimestamp,
        this.op = e.op,
        this.parentSpanId = e.parentSpanId,
        this.sampled = e.sampled,
        this.spanId = e.spanId || this.spanId,
        this.startTimestamp = e.startTimestamp || this.startTimestamp,
        this.status = e.status,
        this.tags = e.tags || {},
        this.traceId = e.traceId || this.traceId,
        this
    }
    getTraceContext() {
        return H({
            data: Object.keys(this.data).length > 0 ? this.data : void 0,
            description: this.description,
            op: this.op,
            parent_span_id: this.parentSpanId,
            span_id: this.spanId,
            status: this.status,
            tags: Object.keys(this.tags).length > 0 ? this.tags : void 0,
            trace_id: this.traceId,
            origin: this.origin
        })
    }
    toJSON() {
        return H({
            data: Object.keys(this.data).length > 0 ? this.data : void 0,
            description: this.description,
            op: this.op,
            parent_span_id: this.parentSpanId,
            span_id: this.spanId,
            start_timestamp: this.startTimestamp,
            status: this.status,
            tags: Object.keys(this.tags).length > 0 ? this.tags : void 0,
            timestamp: this.endTimestamp,
            trace_id: this.traceId,
            origin: this.origin
        })
    }
}
function ze(t) {
    if (t < 400 && t >= 100)
        return "ok";
    if (t >= 400 && t < 500)
        switch (t) {
        case 401:
            return "unauthenticated";
        case 403:
            return "permission_denied";
        case 404:
            return "not_found";
        case 409:
            return "already_exists";
        case 413:
            return "failed_precondition";
        case 429:
            return "resource_exhausted";
        default:
            return "invalid_argument"
        }
    if (t >= 500 && t < 600)
        switch (t) {
        case 501:
            return "unimplemented";
        case 503:
            return "unavailable";
        case 504:
            return "deadline_exceeded";
        default:
            return "internal_error"
        }
    return "unknown_error"
}
class ge extends Q {
    constructor(e, n) {
        super(e),
        delete this.description,
        this._measurements = {},
        this._contexts = {},
        this._hub = n || D(),
        this._name = e.name || "",
        this.metadata = {
            source: "custom",
            ...e.metadata,
            spanMetadata: {}
        },
        this._trimEnd = e.trimEnd,
        this.transaction = this;
        const i = this.metadata.dynamicSamplingContext;
        i && (this._frozenDynamicSamplingContext = {
            ...i
        })
    }
    get name() {
        return this._name
    }
    set name(e) {
        this.setName(e)
    }
    setName(e, n="custom") {
        this._name = e,
        this.metadata.source = n
    }
    initSpanRecorder(e=1e3) {
        this.spanRecorder || (this.spanRecorder = new he(e)),
        this.spanRecorder.add(this)
    }
    setContext(e, n) {
        n === null ? delete this._contexts[e] : this._contexts[e] = n
    }
    setMeasurement(e, n, i="") {
        this._measurements[e] = {
            value: n,
            unit: i
        }
    }
    setMetadata(e) {
        this.metadata = {
            ...this.metadata,
            ...e
        }
    }
    finish(e) {
        const n = this._finishTransaction(e);
        if (n)
            return this._hub.captureEvent(n)
    }
    toContext() {
        const e = super.toContext();
        return H({
            ...e,
            name: this.name,
            trimEnd: this._trimEnd
        })
    }
    updateWithContext(e) {
        return super.updateWithContext(e),
        this.name = e.name || "",
        this._trimEnd = e.trimEnd,
        this
    }
    getDynamicSamplingContext() {
        if (this._frozenDynamicSamplingContext)
            return this._frozenDynamicSamplingContext;
        const e = this._hub || D()
          , n = e.getClient();
        if (!n)
            return {};
        const i = e.getScope()
          , s = J(this.traceId, n, i)
          , r = this.metadata.sampleRate;
        r !== void 0 && (s.sample_rate = `${r}`);
        const a = this.metadata.source;
        return a && a !== "url" && (s.transaction = this.name),
        this.sampled !== void 0 && (s.sampled = String(this.sampled)),
        s
    }
    setHub(e) {
        this._hub = e
    }
    _finishTransaction(e) {
        if (this.endTimestamp !== void 0)
            return;
        this.name || ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn("Transaction has no name, falling back to `<unlabeled transaction>`."),
        this.name = "<unlabeled transaction>"),
        super.finish(e);
        const n = this._hub.getClient();
        if (n && n.emit && n.emit("finishTransaction", this),
        this.sampled !== !0) {
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled."),
            n && n.recordDroppedEvent("sample_rate", "transaction");
            return
        }
        const i = this.spanRecorder ? this.spanRecorder.spans.filter(o => o !== this && o.endTimestamp) : [];
        this._trimEnd && i.length > 0 && (this.endTimestamp = i.reduce( (o, d) => o.endTimestamp && d.endTimestamp ? o.endTimestamp > d.endTimestamp ? o : d : o).endTimestamp);
        const s = this.metadata
          , r = {
            contexts: {
                ...this._contexts,
                trace: this.getTraceContext()
            },
            spans: i,
            start_timestamp: this.startTimestamp,
            tags: this.tags,
            timestamp: this.endTimestamp,
            transaction: this.name,
            type: "transaction",
            sdkProcessingMetadata: {
                ...s,
                dynamicSamplingContext: this.getDynamicSamplingContext()
            },
            ...s.source && {
                transaction_info: {
                    source: s.source
                }
            }
        };
        return Object.keys(this._measurements).length > 0 && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding measurements to transaction", JSON.stringify(this._measurements, void 0, 2)),
        r.measurements = this._measurements),
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Finishing ${this.op} transaction: ${this.name}.`),
        r
    }
}
const O = {
    idleTimeout: 1e3,
    finalTimeout: 3e4,
    heartbeatInterval: 5e3
}
  , Xe = "finishReason"
  , N = ["heartbeatFailed", "idleTimeout", "documentHidden", "finalTimeout", "externalFinish", "cancelled"];
class Ve extends he {
    constructor(e, n, i, s) {
        super(s),
        this._pushActivity = e,
        this._popActivity = n,
        this.transactionSpanId = i
    }
    add(e) {
        e.spanId !== this.transactionSpanId && (e.finish = n => {
            e.endTimestamp = typeof n == "number" ? n : C(),
            this._popActivity(e.spanId)
        }
        ,
        e.endTimestamp === void 0 && this._pushActivity(e.spanId)),
        super.add(e)
    }
}
class Je extends ge {
    constructor(e, n, i=O.idleTimeout, s=O.finalTimeout, r=O.heartbeatInterval, a=!1) {
        super(e, n),
        this._idleHub = n,
        this._idleTimeout = i,
        this._finalTimeout = s,
        this._heartbeatInterval = r,
        this._onScope = a,
        this.activities = {},
        this._heartbeatCounter = 0,
        this._finished = !1,
        this._idleTimeoutCanceledPermanently = !1,
        this._beforeFinishCallbacks = [],
        this._finishReason = N[4],
        a && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`Setting idle transaction on scope. Span ID: ${this.spanId}`),
        n.configureScope(o => o.setSpan(this))),
        this._restartIdleTimeout(),
        setTimeout( () => {
            this._finished || (this.setStatus("deadline_exceeded"),
            this._finishReason = N[3],
            this.finish())
        }
        , this._finalTimeout)
    }
    finish(e=C()) {
        if (this._finished = !0,
        this.activities = {},
        this.op === "ui.action.click" && this.setTag(Xe, this._finishReason),
        this.spanRecorder) {
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] finishing IdleTransaction", new Date(e * 1e3).toISOString(), this.op);
            for (const n of this._beforeFinishCallbacks)
                n(this, e);
            this.spanRecorder.spans = this.spanRecorder.spans.filter(n => {
                if (n.spanId === this.spanId)
                    return !0;
                n.endTimestamp || (n.endTimestamp = e,
                n.setStatus("cancelled"),
                (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(n, void 0, 2)));
                const i = n.startTimestamp < e
                  , s = (this._finalTimeout + this._idleTimeout) / 1e3
                  , r = n.endTimestamp - this.startTimestamp < s;
                if (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) {
                    const a = JSON.stringify(n, void 0, 2);
                    i ? r || c.log("[Tracing] discarding Span since it finished after Transaction final timeout", a) : c.log("[Tracing] discarding Span since it happened after Transaction was finished", a)
                }
                return i && r
            }
            ),
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] flushing IdleTransaction")
        } else
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] No active IdleTransaction");
        if (this._onScope) {
            const n = this._idleHub.getScope();
            n.getTransaction() === this && n.setSpan(void 0)
        }
        return super.finish(e)
    }
    registerBeforeFinishCallback(e) {
        this._beforeFinishCallbacks.push(e)
    }
    initSpanRecorder(e) {
        if (!this.spanRecorder) {
            const n = s => {
                this._finished || this._pushActivity(s)
            }
              , i = s => {
                this._finished || this._popActivity(s)
            }
            ;
            this.spanRecorder = new Ve(n,i,this.spanId,e),
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("Starting heartbeat"),
            this._pingHeartbeat()
        }
        this.spanRecorder.add(this)
    }
    cancelIdleTimeout(e, {restartOnChildSpanChange: n}={
        restartOnChildSpanChange: !0
    }) {
        this._idleTimeoutCanceledPermanently = n === !1,
        this._idleTimeoutID && (clearTimeout(this._idleTimeoutID),
        this._idleTimeoutID = void 0,
        Object.keys(this.activities).length === 0 && this._idleTimeoutCanceledPermanently && (this._finishReason = N[5],
        this.finish(e)))
    }
    setFinishReason(e) {
        this._finishReason = e
    }
    _restartIdleTimeout(e) {
        this.cancelIdleTimeout(),
        this._idleTimeoutID = setTimeout( () => {
            !this._finished && Object.keys(this.activities).length === 0 && (this._finishReason = N[1],
            this.finish(e))
        }
        , this._idleTimeout)
    }
    _pushActivity(e) {
        this.cancelIdleTimeout(void 0, {
            restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently
        }),
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] pushActivity: ${e}`),
        this.activities[e] = !0,
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] new activities count", Object.keys(this.activities).length)
    }
    _popActivity(e) {
        if (this.activities[e] && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] popActivity ${e}`),
        delete this.activities[e],
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] new activities count", Object.keys(this.activities).length)),
        Object.keys(this.activities).length === 0) {
            const n = C();
            this._idleTimeoutCanceledPermanently ? (this._finishReason = N[5],
            this.finish(n)) : this._restartIdleTimeout(n + this._idleTimeout / 1e3)
        }
    }
    _beat() {
        if (this._finished)
            return;
        const e = Object.keys(this.activities).join("");
        e === this._prevHeartbeatString ? this._heartbeatCounter++ : this._heartbeatCounter = 1,
        this._prevHeartbeatString = e,
        this._heartbeatCounter >= 3 ? ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] Transaction finished because of no change for 3 heart beats"),
        this.setStatus("deadline_exceeded"),
        this._finishReason = N[0],
        this.finish()) : this._pingHeartbeat()
    }
    _pingHeartbeat() {
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`),
        setTimeout( () => {
            this._beat()
        }
        , this._heartbeatInterval)
    }
}
function Z(t) {
    if (typeof __SENTRY_TRACING__ == "boolean" && !__SENTRY_TRACING__)
        return !1;
    const e = D().getClient()
      , n = t || e && e.getOptions();
    return !!n && (n.enableTracing || "tracesSampleRate" in n || "tracesSampler" in n)
}
function Te(t, e, n) {
    if (!Z(e))
        return t.sampled = !1,
        t;
    if (t.sampled !== void 0)
        return t.setMetadata({
            sampleRate: Number(t.sampled)
        }),
        t;
    let i;
    return typeof e.tracesSampler == "function" ? (i = e.tracesSampler(n),
    t.setMetadata({
        sampleRate: Number(i)
    })) : n.parentSampled !== void 0 ? i = n.parentSampled : typeof e.tracesSampleRate < "u" ? (i = e.tracesSampleRate,
    t.setMetadata({
        sampleRate: Number(i)
    })) : (i = 1,
    t.setMetadata({
        sampleRate: i
    })),
    Ke(i) ? i ? (t.sampled = Math.random() < i,
    t.sampled ? ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] starting ${t.op} transaction - ${t.name}`),
    t) : ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(i)})`),
    t)) : ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Discarding transaction because ${typeof e.tracesSampler == "function" ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`),
    t.sampled = !1,
    t) : ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn("[Tracing] Discarding transaction because of invalid sample rate."),
    t.sampled = !1,
    t)
}
function Ke(t) {
    return Ye(t) || !(typeof t == "number" || typeof t == "boolean") ? ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(t)} of type ${JSON.stringify(typeof t)}.`),
    !1) : t < 0 || t > 1 ? ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${t}.`),
    !1) : !0
}
function Qe() {
    const e = this.getScope().getSpan();
    return e ? {
        "sentry-trace": e.toTraceparent()
    } : {}
}
function Ze(t, e) {
    const n = this.getClient()
      , i = n && n.getOptions() || {}
      , s = i.instrumenter || "sentry"
      , r = t.instrumenter || "sentry";
    s !== r && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.error(`A transaction was started with instrumenter=\`${r}\`, but the SDK is configured with the \`${s}\` instrumenter.
The transaction will not be sampled. Please use the ${s} instrumentation to start transactions.`),
    t.sampled = !1);
    let a = new ge(t,this);
    return a = Te(a, i, {
        parentSampled: t.parentSampled,
        transactionContext: t,
        ...e
    }),
    a.sampled && a.initSpanRecorder(i._experiments && i._experiments.maxSpans),
    n && n.emit && n.emit("startTransaction", a),
    a
}
function de(t, e, n, i, s, r, a) {
    const o = t.getClient()
      , d = o && o.getOptions() || {};
    let _ = new Je(e,t,n,i,a,s);
    return _ = Te(_, d, {
        parentSampled: e.parentSampled,
        transactionContext: e,
        ...r
    }),
    _.sampled && _.initSpanRecorder(d._experiments && d._experiments.maxSpans),
    o && o.emit && o.emit("startTransaction", _),
    _
}
function et() {
    const t = Ue();
    t.__SENTRY__ && (t.__SENTRY__.extensions = t.__SENTRY__.extensions || {},
    t.__SENTRY__.extensions.startTransaction || (t.__SENTRY__.extensions.startTransaction = Ze),
    t.__SENTRY__.extensions.traceHeaders || (t.__SENTRY__.extensions.traceHeaders = Qe),
    We())
}
const l = ke;
function tt() {
    l && l.document ? l.document.addEventListener("visibilitychange", () => {
        const t = w();
        if (l.document.hidden && t) {
            const e = "cancelled";
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Transaction: ${e} -> since tab moved to the background, op: ${t.op}`),
            t.status || t.setStatus(e),
            t.setTag("visibilitychange", "document.hidden"),
            t.finish()
        }
    }
    ) : (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn("[Tracing] Could not set up background tab detection due to lack of global document")
}
const ee = (t, e, n) => {
    let i, s;
    return r => {
        e.value >= 0 && (r || n) && (s = e.value - (i || 0),
        (s || i === void 0) && (i = e.value,
        e.delta = s,
        t(e)))
    }
}
  , nt = () => `v3-${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`
  , it = () => {
    const t = l.performance.timing
      , e = l.performance.navigation.type
      , n = {
        entryType: "navigation",
        startTime: 0,
        type: e == 2 ? "back_forward" : e === 1 ? "reload" : "navigate"
    };
    for (const i in t)
        i !== "navigationStart" && i !== "toJSON" && (n[i] = Math.max(t[i] - t.navigationStart, 0));
    return n
}
  , Ee = () => l.__WEB_VITALS_POLYFILL__ ? l.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || it()) : l.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0]
  , Se = () => {
    const t = Ee();
    return t && t.activationStart || 0
}
  , te = (t, e) => {
    const n = Ee();
    let i = "navigate";
    return n && (l.document.prerendering || Se() > 0 ? i = "prerender" : i = n.type.replace(/_/g, "-")),
    {
        name: t,
        value: typeof e > "u" ? -1 : e,
        rating: "good",
        delta: 0,
        entries: [],
        id: nt(),
        navigationType: i
    }
}
  , L = (t, e, n) => {
    try {
        if (PerformanceObserver.supportedEntryTypes.includes(t)) {
            const i = new PerformanceObserver(s => {
                e(s.getEntries())
            }
            );
            return i.observe(Object.assign({
                type: t,
                buffered: !0
            }, n || {})),
            i
        }
    } catch {}
}
  , x = (t, e) => {
    const n = i => {
        (i.type === "pagehide" || l.document.visibilityState === "hidden") && (t(i),
        e && (removeEventListener("visibilitychange", n, !0),
        removeEventListener("pagehide", n, !0)))
    }
    ;
    addEventListener("visibilitychange", n, !0),
    addEventListener("pagehide", n, !0)
}
  , st = t => {
    const e = te("CLS", 0);
    let n, i = 0, s = [];
    const r = o => {
        o.forEach(d => {
            if (!d.hadRecentInput) {
                const _ = s[0]
                  , u = s[s.length - 1];
                i && s.length !== 0 && d.startTime - u.startTime < 1e3 && d.startTime - _.startTime < 5e3 ? (i += d.value,
                s.push(d)) : (i = d.value,
                s = [d]),
                i > e.value && (e.value = i,
                e.entries = s,
                n && n())
            }
        }
        )
    }
      , a = L("layout-shift", r);
    if (a) {
        n = ee(t, e);
        const o = () => {
            r(a.takeRecords()),
            n(!0)
        }
        ;
        return x(o),
        o
    }
}
;
let P = -1;
const at = () => l.document.visibilityState === "hidden" && !l.document.prerendering ? 0 : 1 / 0
  , rt = () => {
    x( ({timeStamp: t}) => {
        P = t
    }
    , !0)
}
  , ne = () => (P < 0 && (P = at(),
rt()),
{
    get firstHiddenTime() {
        return P
    }
})
  , ot = t => {
    const e = ne()
      , n = te("FID");
    let i;
    const s = o => {
        o.startTime < e.firstHiddenTime && (n.value = o.processingStart - o.startTime,
        n.entries.push(o),
        i(!0))
    }
      , r = o => {
        o.forEach(s)
    }
      , a = L("first-input", r);
    i = ee(t, n),
    a && x( () => {
        r(a.takeRecords()),
        a.disconnect()
    }
    , !0)
}
  , ue = {}
  , ct = t => {
    const e = ne()
      , n = te("LCP");
    let i;
    const s = a => {
        const o = a[a.length - 1];
        if (o) {
            const d = Math.max(o.startTime - Se(), 0);
            d < e.firstHiddenTime && (n.value = d,
            n.entries = [o],
            i())
        }
    }
      , r = L("largest-contentful-paint", s);
    if (r) {
        i = ee(t, n);
        const a = () => {
            ue[n.id] || (s(r.takeRecords()),
            r.disconnect(),
            ue[n.id] = !0,
            i(!0))
        }
        ;
        return ["keydown", "click"].forEach(o => {
            addEventListener(o, a, {
                once: !0,
                capture: !0
            })
        }
        ),
        x(a, !0),
        a
    }
}
  , Y = {}
  , $ = {};
let Re, be, ye;
function dt(t) {
    return se("cls", t, ft, Re)
}
function ut(t) {
    return se("lcp", t, lt, ye)
}
function _t(t) {
    return se("fid", t, pt, be)
}
function ie(t, e) {
    return Ne(t, e),
    $[t] || (mt(t),
    $[t] = !0),
    ve(t, e)
}
function M(t, e) {
    const n = Y[t];
    if (!(!n || !n.length))
        for (const i of n)
            try {
                i(e)
            } catch (s) {
                (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.error(`Error while triggering instrumentation handler.
Type: ${t}
Name: ${Ce(i)}
Error:`, s)
            }
}
function ft() {
    st(t => {
        M("cls", {
            metric: t
        }),
        Re = t
    }
    )
}
function pt() {
    ot(t => {
        M("fid", {
            metric: t
        }),
        be = t
    }
    )
}
function lt() {
    ct(t => {
        M("lcp", {
            metric: t
        }),
        ye = t
    }
    )
}
function se(t, e, n, i) {
    return Ne(t, e),
    $[t] || (n(),
    $[t] = !0),
    i && e({
        metric: i
    }),
    ve(t, e)
}
function mt(t) {
    const e = {};
    t === "event" && (e.durationThreshold = 0),
    L(t, n => {
        M(t, {
            entries: n
        })
    }
    , e)
}
function Ne(t, e) {
    Y[t] = Y[t] || [],
    Y[t].push(e)
}
function ve(t, e) {
    return () => {
        const n = Y[t];
        if (!n)
            return;
        const i = n.indexOf(e);
        i !== -1 && n.splice(i, 1)
    }
}
function F(t) {
    return typeof t == "number" && isFinite(t)
}
function I(t, {startTimestamp: e, ...n}) {
    return e && t.startTimestamp > e && (t.startTimestamp = e),
    t.startChild({
        startTimestamp: e,
        ...n
    })
}
function E(t) {
    return t / 1e3
}
function De() {
    return l && l.addEventListener && l.performance
}
let _e = 0, g = {}, b, U;
function ht() {
    const t = De();
    if (t && y) {
        t.mark && l.performance.mark("sentry-tracing-init");
        const e = Rt()
          , n = Et()
          , i = St();
        return () => {
            e(),
            n(),
            i()
        }
    }
    return () => {}
}
function gt() {
    ie("longtask", ({entries: t}) => {
        for (const e of t) {
            const n = w();
            if (!n)
                return;
            const i = E(y + e.startTime)
              , s = E(e.duration);
            n.startChild({
                description: "Main UI thread blocked",
                op: "ui.long-task",
                origin: "auto.ui.browser.metrics",
                startTimestamp: i,
                endTimestamp: i + s
            })
        }
    }
    )
}
function Tt() {
    ie("event", ({entries: t}) => {
        for (const e of t) {
            const n = w();
            if (!n)
                return;
            if (e.name === "click") {
                const i = E(y + e.startTime)
                  , s = E(e.duration);
                n.startChild({
                    description: q(e.target),
                    op: `ui.interaction.${e.name}`,
                    origin: "auto.ui.browser.metrics",
                    startTimestamp: i,
                    endTimestamp: i + s
                })
            }
        }
    }
    )
}
function Et() {
    return dt( ({metric: t}) => {
        const e = t.entries.pop();
        e && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding CLS"),
        g.cls = {
            value: t.value,
            unit: ""
        },
        U = e)
    }
    )
}
function St() {
    return ut( ({metric: t}) => {
        const e = t.entries.pop();
        e && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding LCP"),
        g.lcp = {
            value: t.value,
            unit: "millisecond"
        },
        b = e)
    }
    )
}
function Rt() {
    return _t( ({metric: t}) => {
        const e = t.entries.pop();
        if (!e)
            return;
        const n = E(y)
          , i = E(e.startTime);
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding FID"),
        g.fid = {
            value: t.value,
            unit: "millisecond"
        },
        g["mark.fid"] = {
            value: n + i,
            unit: "second"
        }
    }
    )
}
function bt(t) {
    const e = De();
    if (!e || !l.performance.getEntries || !y)
        return;
    (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Tracing] Adding & adjusting spans using Performance API");
    const n = E(y)
      , i = e.getEntries();
    let s, r;
    if (i.slice(_e).forEach(a => {
        const o = E(a.startTime)
          , d = E(a.duration);
        if (!(t.op === "navigation" && n + o < t.startTimestamp))
            switch (a.entryType) {
            case "navigation":
                {
                    Nt(t, a, n),
                    s = n + E(a.responseStart),
                    r = n + E(a.requestStart);
                    break
                }
            case "mark":
            case "paint":
            case "measure":
                {
                    yt(t, a, o, d, n);
                    const _ = ne()
                      , u = a.startTime < _.firstHiddenTime;
                    a.name === "first-paint" && u && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding FP"),
                    g.fp = {
                        value: a.startTime,
                        unit: "millisecond"
                    }),
                    a.name === "first-contentful-paint" && u && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding FCP"),
                    g.fcp = {
                        value: a.startTime,
                        unit: "millisecond"
                    });
                    break
                }
            case "resource":
                {
                    const _ = a.name.replace(l.location.origin, "");
                    Dt(t, a, _, o, d, n);
                    break
                }
            }
    }
    ),
    _e = Math.max(i.length - 1, 0),
    It(t),
    t.op === "pageload") {
        typeof s == "number" && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding TTFB"),
        g.ttfb = {
            value: (s - t.startTimestamp) * 1e3,
            unit: "millisecond"
        },
        typeof r == "number" && r <= s && (g["ttfb.requestTime"] = {
            value: (s - r) * 1e3,
            unit: "millisecond"
        })),
        ["fcp", "fp", "lcp"].forEach(o => {
            if (!g[o] || n >= t.startTimestamp)
                return;
            const d = g[o].value
              , _ = n + E(d)
              , u = Math.abs((_ - t.startTimestamp) * 1e3)
              , f = u - d;
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Measurements] Normalized ${o} from ${d} to ${u} (${f})`),
            g[o].value = u
        }
        );
        const a = g["mark.fid"];
        a && g.fid && (I(t, {
            description: "first input delay",
            endTimestamp: a.value + E(g.fid.value),
            op: "ui.action",
            origin: "auto.ui.browser.metrics",
            startTimestamp: a.value
        }),
        delete g["mark.fid"]),
        "fcp" in g || delete g.cls,
        Object.keys(g).forEach(o => {
            t.setMeasurement(o, g[o].value, g[o].unit)
        }
        ),
        Bt(t)
    }
    b = void 0,
    U = void 0,
    g = {}
}
function yt(t, e, n, i, s) {
    const r = s + n
      , a = r + i;
    return I(t, {
        description: e.name,
        endTimestamp: a,
        op: e.entryType,
        origin: "auto.resource.browser.metrics",
        startTimestamp: r
    }),
    r
}
function Nt(t, e, n) {
    ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach(i => {
        A(t, e, i, n)
    }
    ),
    A(t, e, "secureConnection", n, "TLS/SSL", "connectEnd"),
    A(t, e, "fetch", n, "cache", "domainLookupStart"),
    A(t, e, "domainLookup", n, "DNS"),
    vt(t, e, n)
}
function A(t, e, n, i, s, r) {
    const a = r ? e[r] : e[`${n}End`]
      , o = e[`${n}Start`];
    !o || !a || I(t, {
        op: "browser",
        origin: "auto.browser.browser.metrics",
        description: s || n,
        startTimestamp: i + E(o),
        endTimestamp: i + E(a)
    })
}
function vt(t, e, n) {
    I(t, {
        op: "browser",
        origin: "auto.browser.browser.metrics",
        description: "request",
        startTimestamp: n + E(e.requestStart),
        endTimestamp: n + E(e.responseEnd)
    }),
    I(t, {
        op: "browser",
        origin: "auto.browser.browser.metrics",
        description: "response",
        startTimestamp: n + E(e.responseStart),
        endTimestamp: n + E(e.responseEnd)
    })
}
function Dt(t, e, n, i, s, r) {
    if (e.initiatorType === "xmlhttprequest" || e.initiatorType === "fetch")
        return;
    const a = {};
    "transferSize" in e && (a["http.response_transfer_size"] = e.transferSize),
    "encodedBodySize" in e && (a["http.response_content_length"] = e.encodedBodySize),
    "decodedBodySize" in e && (a["http.decoded_response_content_length"] = e.decodedBodySize),
    "renderBlockingStatus" in e && (a["resource.render_blocking_status"] = e.renderBlockingStatus);
    const o = r + i
      , d = o + s;
    I(t, {
        description: n,
        endTimestamp: d,
        op: e.initiatorType ? `resource.${e.initiatorType}` : "resource.other",
        origin: "auto.resource.browser.metrics",
        startTimestamp: o,
        data: a
    })
}
function It(t) {
    const e = l.navigator;
    if (!e)
        return;
    const n = e.connection;
    n && (n.effectiveType && t.setTag("effectiveConnectionType", n.effectiveType),
    n.type && t.setTag("connectionType", n.type),
    F(n.rtt) && (g["connection.rtt"] = {
        value: n.rtt,
        unit: "millisecond"
    })),
    F(e.deviceMemory) && t.setTag("deviceMemory", `${e.deviceMemory} GB`),
    F(e.hardwareConcurrency) && t.setTag("hardwareConcurrency", String(e.hardwareConcurrency))
}
function Bt(t) {
    b && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding LCP Data"),
    b.element && t.setTag("lcp.element", q(b.element)),
    b.id && t.setTag("lcp.id", b.id),
    b.url && t.setTag("lcp.url", b.url.trim().slice(0, 200)),
    t.setTag("lcp.size", b.size)),
    U && U.sources && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log("[Measurements] Adding CLS Data"),
    U.sources.forEach( (e, n) => t.setTag(`cls.source.${n + 1}`, q(e.node))))
}
const X = ["localhost", /^\/(?!\/)/]
  , V = {
    traceFetch: !0,
    traceXHR: !0,
    enableHTTPTimings: !0,
    tracingOrigins: X,
    tracePropagationTargets: X
};
function Gt(t) {
    const {traceFetch: e, traceXHR: n, tracePropagationTargets: i, tracingOrigins: s, shouldCreateSpanForRequest: r, enableHTTPTimings: a} = {
        traceFetch: V.traceFetch,
        traceXHR: V.traceXHR,
        ...t
    }
      , o = typeof r == "function" ? r : u => !0
      , d = u => Ct(u, i || s)
      , _ = {};
    e && k("fetch", u => {
        const f = wt(u, o, d, _);
        a && f && fe(f)
    }
    ),
    n && k("xhr", u => {
        const f = Ht(u, o, d, _);
        a && f && fe(f)
    }
    )
}
function Yt(t) {
    return t.entryType === "resource" && "initiatorType" in t && typeof t.nextHopProtocol == "string" && (t.initiatorType === "fetch" || t.initiatorType === "xmlhttprequest")
}
function fe(t) {
    const e = t.data.url;
    if (!e)
        return;
    const n = ie("resource", ({entries: i}) => {
        i.forEach(s => {
            Yt(s) && s.name.endsWith(e) && (kt(s).forEach(a => t.setData(...a)),
            setTimeout(n))
        }
        )
    }
    )
}
function Ut(t) {
    let e = "unknown"
      , n = "unknown"
      , i = "";
    for (const s of t) {
        if (s === "/") {
            [e,n] = t.split("/");
            break
        }
        if (!isNaN(Number(s))) {
            e = i === "h" ? "http" : i,
            n = t.split(i)[1];
            break
        }
        i += s
    }
    return i === t && (e = i),
    {
        name: e,
        version: n
    }
}
function R(t=0) {
    return ((y || performance.timeOrigin) + t) / 1e3
}
function kt(t) {
    const {name: e, version: n} = Ut(t.nextHopProtocol)
      , i = [];
    return i.push(["network.protocol.version", n], ["network.protocol.name", e]),
    y ? [...i, ["http.request.redirect_start", R(t.redirectStart)], ["http.request.fetch_start", R(t.fetchStart)], ["http.request.domain_lookup_start", R(t.domainLookupStart)], ["http.request.domain_lookup_end", R(t.domainLookupEnd)], ["http.request.connect_start", R(t.connectStart)], ["http.request.secure_connection_start", R(t.secureConnectionStart)], ["http.request.connection_end", R(t.connectEnd)], ["http.request.request_start", R(t.requestStart)], ["http.request.response_start", R(t.responseStart)], ["http.request.response_end", R(t.responseEnd)]] : i
}
function Ct(t, e) {
    return Ae(t, e || X)
}
function wt(t, e, n, i) {
    if (!Z() || !t.fetchData)
        return;
    const s = e(t.fetchData.url);
    if (t.endTimestamp && s) {
        const m = t.fetchData.__span;
        if (!m)
            return;
        const p = i[m];
        if (p) {
            if (t.response) {
                p.setHttpStatus(t.response.status);
                const T = t.response && t.response.headers && t.response.headers.get("content-length")
                  , h = parseInt(T);
                h > 0 && p.setData("http.response_content_length", h)
            } else
                t.error && p.setStatus("internal_error");
            p.finish(),
            delete i[m]
        }
        return
    }
    const r = D()
      , a = r.getScope()
      , o = r.getClient()
      , d = a.getSpan()
      , {method: _, url: u} = t.fetchData
      , f = s && d ? d.startChild({
        data: {
            url: u,
            type: "fetch",
            "http.method": _
        },
        description: `${_} ${u}`,
        op: "http.client",
        origin: "auto.http.browser"
    }) : void 0;
    if (f && (t.fetchData.__span = f.spanId,
    i[f.spanId] = f),
    n(t.fetchData.url) && o) {
        const m = t.args[0];
        t.args[1] = t.args[1] || {};
        const p = t.args[1];
        p.headers = At(m, o, a, p, f)
    }
    return f
}
function At(t, e, n, i, s) {
    const r = s || n.getSpan()
      , a = r && r.transaction
      , {traceId: o, sampled: d, dsc: _} = n.getPropagationContext()
      , u = r ? r.toTraceparent() : K(o, void 0, d)
      , f = a ? a.getDynamicSamplingContext() : _ || J(o, e, n)
      , m = W(f)
      , p = typeof Request < "u" && ae(t, Request) ? t.headers : i.headers;
    if (p)
        if (typeof Headers < "u" && ae(p, Headers)) {
            const T = new Headers(p);
            return T.append("sentry-trace", u),
            m && T.append(j, m),
            T
        } else if (Array.isArray(p)) {
            const T = [...p, ["sentry-trace", u]];
            return m && T.push([j, m]),
            T
        } else {
            const T = "baggage" in p ? p.baggage : void 0
              , h = [];
            return Array.isArray(T) ? h.push(...T) : T && h.push(T),
            m && h.push(m),
            {
                ...p,
                "sentry-trace": u,
                baggage: h.length > 0 ? h.join(",") : void 0
            }
        }
    else
        return {
            "sentry-trace": u,
            baggage: m
        }
}
function Ht(t, e, n, i) {
    const s = t.xhr
      , r = s && s[we];
    if (!Z() || s && s.__sentry_own_request__ || !s || !r)
        return;
    const a = e(r.url);
    if (t.endTimestamp && a) {
        const f = s.__sentry_xhr_span_id__;
        if (!f)
            return;
        const m = i[f];
        m && (m.setHttpStatus(r.status_code),
        m.finish(),
        delete i[f]);
        return
    }
    const o = D()
      , d = o.getScope()
      , _ = d.getSpan()
      , u = a && _ ? _.startChild({
        data: {
            ...r.data,
            type: "xhr",
            "http.method": r.method,
            url: r.url
        },
        description: `${r.method} ${r.url}`,
        op: "http.client",
        origin: "auto.http.browser"
    }) : void 0;
    if (u && (s.__sentry_xhr_span_id__ = u.spanId,
    i[s.__sentry_xhr_span_id__] = u),
    s.setRequestHeader && n(r.url))
        if (u) {
            const f = u && u.transaction
              , m = f && f.getDynamicSamplingContext()
              , p = W(m);
            pe(s, u.toTraceparent(), p)
        } else {
            const f = o.getClient()
              , {traceId: m, sampled: p, dsc: T} = d.getPropagationContext()
              , h = K(m, void 0, p)
              , B = T || (f ? J(m, f, d) : void 0)
              , S = W(B);
            pe(s, h, S)
        }
    return u
}
function pe(t, e, n) {
    try {
        t.setRequestHeader("sentry-trace", e),
        n && t.setRequestHeader(j, n)
    } catch {}
}
function Ot(t, e=!0, n=!0) {
    if (!l || !l.location) {
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn("Could not initialize routing instrumentation due to invalid location");
        return
    }
    let i = l.location.href, s;
    e && (s = t({
        name: l.location.pathname,
        startTimestamp: y ? y / 1e3 : void 0,
        op: "pageload",
        origin: "auto.pageload.browser",
        metadata: {
            source: "url"
        }
    })),
    n && k("history", ({to: r, from: a}) => {
        if (a === void 0 && i && i.indexOf(r) !== -1) {
            i = void 0;
            return
        }
        a !== r && (i = void 0,
        s && ((typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Finishing current transaction with op: ${s.op}`),
        s.finish()),
        s = t({
            name: l.location.pathname,
            op: "navigation",
            origin: "auto.navigation.browser",
            metadata: {
                source: "url"
            }
        }))
    }
    )
}
const Pt = "BrowserTracing"
  , $t = {
    ...O,
    markBackgroundTransactions: !0,
    routingInstrumentation: Ot,
    startTransactionOnLocationChange: !0,
    startTransactionOnPageLoad: !0,
    enableLongTask: !0,
    _experiments: {},
    ...V
};
class Lt {
    constructor(e) {
        this.name = Pt,
        this._hasSetTracePropagationTargets = !1,
        et(),
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && (this._hasSetTracePropagationTargets = !!(e && (e.tracePropagationTargets || e.tracingOrigins))),
        this.options = {
            ...$t,
            ...e
        },
        this.options._experiments.enableLongTask !== void 0 && (this.options.enableLongTask = this.options._experiments.enableLongTask),
        e && !e.tracePropagationTargets && e.tracingOrigins && (this.options.tracePropagationTargets = e.tracingOrigins),
        this._collectWebVitals = ht(),
        this.options.enableLongTask && gt(),
        this.options._experiments.enableInteractions && Tt()
    }
    setupOnce(e, n) {
        this._getCurrentHub = n;
        const s = n().getClient()
          , r = s && s.getOptions()
          , {routingInstrumentation: a, startTransactionOnLocationChange: o, startTransactionOnPageLoad: d, markBackgroundTransactions: _, traceFetch: u, traceXHR: f, shouldCreateSpanForRequest: m, enableHTTPTimings: p, _experiments: T} = this.options
          , h = r && r.tracePropagationTargets
          , B = h || this.options.tracePropagationTargets;
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && this._hasSetTracePropagationTargets && h && c.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used."),
        a(S => {
            const G = this._createRouteTransaction(S);
            return this.options._experiments.onStartRouteTransaction && this.options._experiments.onStartRouteTransaction(G, S, n),
            G
        }
        , d, o),
        _ && tt(),
        T.enableInteractions && this._registerInteractionListener(),
        Gt({
            traceFetch: u,
            traceXHR: f,
            tracePropagationTargets: B,
            shouldCreateSpanForRequest: m,
            enableHTTPTimings: p
        })
    }
    _createRouteTransaction(e) {
        if (!this._getCurrentHub) {
            (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`[Tracing] Did not create ${e.op} transaction because _getCurrentHub is invalid.`);
            return
        }
        const n = this._getCurrentHub()
          , {beforeNavigate: i, idleTimeout: s, finalTimeout: r, heartbeatInterval: a} = this.options
          , o = e.op === "pageload"
          , d = o ? le("sentry-trace") : ""
          , _ = o ? le("baggage") : ""
          , {traceparentData: u, dynamicSamplingContext: f, propagationContext: m} = je(d, _)
          , p = {
            ...e,
            ...u,
            metadata: {
                ...e.metadata,
                dynamicSamplingContext: u && !f ? {} : f
            },
            trimEnd: !0
        }
          , T = typeof i == "function" ? i(p) : p
          , h = T === void 0 ? {
            ...p,
            sampled: !1
        } : T;
        h.metadata = h.name !== p.name ? {
            ...h.metadata,
            source: "custom"
        } : h.metadata,
        this._latestRouteName = h.name,
        this._latestRouteSource = h.metadata && h.metadata.source,
        h.sampled === !1 && (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Will not send ${h.op} transaction because of beforeNavigate.`),
        (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.log(`[Tracing] Starting ${h.op} transaction on scope`);
        const {location: B} = l
          , S = de(n, h, s, r, !0, {
            location: B
        }, a)
          , G = n.getScope();
        return o && u ? G.setPropagationContext(m) : G.setPropagationContext({
            traceId: S.traceId,
            spanId: S.spanId,
            parentSpanId: S.parentSpanId,
            sampled: S.sampled
        }),
        S.registerBeforeFinishCallback(Be => {
            this._collectWebVitals(),
            bt(Be)
        }
        ),
        S
    }
    _registerInteractionListener() {
        let e;
        const n = () => {
            const {idleTimeout: i, finalTimeout: s, heartbeatInterval: r} = this.options
              , a = "ui.action.click"
              , o = w();
            if (o && o.op && ["navigation", "pageload"].includes(o.op)) {
                (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`[Tracing] Did not create ${a} transaction because a pageload or navigation transaction is in progress.`);
                return
            }
            if (e && (e.setFinishReason("interactionInterrupted"),
            e.finish(),
            e = void 0),
            !this._getCurrentHub) {
                (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`[Tracing] Did not create ${a} transaction because _getCurrentHub is invalid.`);
                return
            }
            if (!this._latestRouteName) {
                (typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__) && c.warn(`[Tracing] Did not create ${a} transaction because _latestRouteName is missing.`);
                return
            }
            const d = this._getCurrentHub()
              , {location: _} = l
              , u = {
                name: this._latestRouteName,
                op: a,
                trimEnd: !0,
                metadata: {
                    source: this._latestRouteSource || "url"
                }
            };
            e = de(d, u, i, s, !0, {
                location: _
            }, r)
        }
        ;
        ["click"].forEach(i => {
            addEventListener(i, n, {
                once: !1,
                capture: !0
            })
        }
        )
    }
}
function le(t) {
    const e = He(`meta[name=${t}]`);
    return e ? e.getAttribute("content") : void 0
}
function xt(t) {
    const e = {
        _metadata: {},
        ...t
    };
    e._metadata.sdk = e._metadata.sdk || {
        name: "sentry.javascript.react",
        packages: [{
            name: "npm:@sentry/react",
            version: re
        }],
        version: re
    },
    Oe(e)
}
function Ie() {
    return !1
}
function Mt() {
    return !Ie()
}
function Ft() {
    return !0
}
function qt() {
    return Ie() ? "staging" : Mt() ? "production" : "development"
}
function jt(t) {
    return !!(t.message?.includes("The agent creation was rejected") || t.message?.includes("Attempting to use a disconnected port object") || "stack" in t && typeof t.stack == "string" && t.stack.match(/-extension:\/\//i) || t.message?.match(/Failed to fetch/) || t.message?.match(/Load failed/) || t instanceof DOMException && t?.name === "AbortError")
}
const Wt = t => jt(t) ? null : {
    ...t,
    extra: {
        version: Pe
    }
};
xt({
    dsn: "https://dd2a03d2eadf66a1172ec824d3385e9c@o4505703382515712.ingest.sentry.io/4505703420854272",
    environment: qt(),
    enabled: Ft(),
    tracesSampleRate: 0,
    beforeSend: Wt,
    integrations: [new Lt({
        startTransactionOnLocationChange: !1,
        startTransactionOnPageLoad: !0
    })]
});
export {Wt as beforeSend, jt as shouldRejectError};
