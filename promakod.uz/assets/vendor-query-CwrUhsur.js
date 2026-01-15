var fe = e => {
    throw TypeError(e)
};
var Wt = (e, t, s) => t.has(e) || fe("Cannot " + s);
var i = (e, t, s) => (Wt(e, t, "read from private field"), s ? s.call(e) : t.get(e)),
    h = (e, t, s) => t.has(e) ? fe("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, s),
    o = (e, t, s, r) => (Wt(e, t, "write to private field"), r ? r.call(e, s) : t.set(e, s), s),
    d = (e, t, s) => (Wt(e, t, "access private method"), s);
var _t = (e, t, s, r) => ({
    set _(n) {
        o(e, t, n, s)
    },
    get _() {
        return i(e, t, r)
    }
});
import {
    r as S
} from "./vendor-react-0UbFf74s.js";
import {
    j as ze
} from "./vendor-radix-BMUjBydj.js";
var Tt = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(e) {
            return this.listeners.add(e), this.onSubscribe(), () => {
                this.listeners.delete(e), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    mt = typeof window > "u" || "Deno" in globalThis;

function E() {}

function We(e, t) {
    return typeof e == "function" ? e(t) : e
}

function $t(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function Te(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}

function at(e, t) {
    return typeof e == "function" ? e(t) : e
}

function q(e, t) {
    return typeof e == "function" ? e(t) : e
}

function de(e, t) {
    const {
        type: s = "all",
        exact: r,
        fetchStatus: n,
        predicate: a,
        queryKey: u,
        stale: c
    } = e;
    if (u) {
        if (r) {
            if (t.queryHash !== ue(u, t.options)) return !1
        } else if (!qt(t.queryKey, u)) return !1
    }
    if (s !== "all") {
        const f = t.isActive();
        if (s === "active" && !f || s === "inactive" && f) return !1
    }
    return !(typeof c == "boolean" && t.isStale() !== c || n && n !== t.state.fetchStatus || a && !a(t))
}

function pe(e, t) {
    const {
        exact: s,
        status: r,
        predicate: n,
        mutationKey: a
    } = e;
    if (a) {
        if (!t.options.mutationKey) return !1;
        if (s) {
            if (bt(t.options.mutationKey) !== bt(a)) return !1
        } else if (!qt(t.options.mutationKey, a)) return !1
    }
    return !(r && t.state.status !== r || n && !n(t))
}

function ue(e, t) {
    return (t ? .queryKeyHashFn || bt)(e)
}

function bt(e) {
    return JSON.stringify(e, (t, s) => Jt(s) ? Object.keys(s).sort().reduce((r, n) => (r[n] = s[n], r), {}) : s)
}

function qt(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(s => qt(e[s], t[s])) : !1
}

function Ae(e, t) {
    if (e === t) return e;
    const s = ye(e) && ye(t);
    if (s || Jt(e) && Jt(t)) {
        const r = s ? e : Object.keys(e),
            n = r.length,
            a = s ? t : Object.keys(t),
            u = a.length,
            c = s ? [] : {},
            f = new Set(r);
        let l = 0;
        for (let b = 0; b < u; b++) {
            const p = s ? b : a[b];
            (!s && f.has(p) || s) && e[p] === void 0 && t[p] === void 0 ? (c[p] = void 0, l++) : (c[p] = Ae(e[p], t[p]), c[p] === e[p] && e[p] !== void 0 && l++)
        }
        return n === u && l === n ? e : c
    }
    return t
}

function Nt(e, t) {
    if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
    for (const s in e)
        if (e[s] !== t[s]) return !1;
    return !0
}

function ye(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}

function Jt(e) {
    if (!ve(e)) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const s = t.prototype;
    return !(!ve(s) || !s.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function ve(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function Ve(e) {
    return new Promise(t => {
        setTimeout(t, e)
    })
}

function Xt(e, t, s) {
    return typeof s.structuralSharing == "function" ? s.structuralSharing(e, t) : s.structuralSharing !== !1 ? Ae(e, t) : t
}

function $e(e, t, s = 0) {
    const r = [...e, t];
    return s && r.length > s ? r.slice(1) : r
}

function Je(e, t, s = 0) {
    const r = [t, ...e];
    return s && r.length > s ? r.slice(0, -1) : r
}
var he = Symbol();

function Ie(e, t) {
    return !e.queryFn && t ? .initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === he ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}

function qe(e, t) {
    return typeof e == "function" ? e(...t) : !!e
}
var ut, J, Ot, Re, Xe = (Re = class extends Tt {
        constructor() {
            super();
            h(this, ut);
            h(this, J);
            h(this, Ot);
            o(this, Ot, t => {
                if (!mt && window.addEventListener) {
                    const s = () => t();
                    return window.addEventListener("visibilitychange", s, !1), () => {
                        window.removeEventListener("visibilitychange", s)
                    }
                }
            })
        }
        onSubscribe() {
            i(this, J) || this.setEventListener(i(this, Ot))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = i(this, J)) == null || t.call(this), o(this, J, void 0))
        }
        setEventListener(t) {
            var s;
            o(this, Ot, t), (s = i(this, J)) == null || s.call(this), o(this, J, t(r => {
                typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
            }))
        }
        setFocused(t) {
            i(this, ut) !== t && (o(this, ut, t), this.onFocus())
        }
        onFocus() {
            const t = this.isFocused();
            this.listeners.forEach(s => {
                s(t)
            })
        }
        isFocused() {
            return typeof i(this, ut) == "boolean" ? i(this, ut) : globalThis.document ? .visibilityState !== "hidden"
        }
    }, ut = new WeakMap, J = new WeakMap, Ot = new WeakMap, Re),
    ce = new Xe,
    Ct, X, Rt, we, Ye = (we = class extends Tt {
        constructor() {
            super();
            h(this, Ct, !0);
            h(this, X);
            h(this, Rt);
            o(this, Rt, t => {
                if (!mt && window.addEventListener) {
                    const s = () => t(!0),
                        r = () => t(!1);
                    return window.addEventListener("online", s, !1), window.addEventListener("offline", r, !1), () => {
                        window.removeEventListener("online", s), window.removeEventListener("offline", r)
                    }
                }
            })
        }
        onSubscribe() {
            i(this, X) || this.setEventListener(i(this, Rt))
        }
        onUnsubscribe() {
            var t;
            this.hasListeners() || ((t = i(this, X)) == null || t.call(this), o(this, X, void 0))
        }
        setEventListener(t) {
            var s;
            o(this, Rt, t), (s = i(this, X)) == null || s.call(this), o(this, X, t(this.setOnline.bind(this)))
        }
        setOnline(t) {
            i(this, Ct) !== t && (o(this, Ct, t), this.listeners.forEach(r => {
                r(t)
            }))
        }
        isOnline() {
            return i(this, Ct)
        }
    }, Ct = new WeakMap, X = new WeakMap, Rt = new WeakMap, we),
    zt = new Ye;

function Yt() {
    let e, t;
    const s = new Promise((n, a) => {
        e = n, t = a
    });
    s.status = "pending", s.catch(() => {});

    function r(n) {
        Object.assign(s, n), delete s.resolve, delete s.reject
    }
    return s.resolve = n => {
        r({
            status: "fulfilled",
            value: n
        }), e(n)
    }, s.reject = n => {
        r({
            status: "rejected",
            reason: n
        }), t(n)
    }, s
}

function Ze(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}

function Ue(e) {
    return (e ? ? "online") === "online" ? zt.isOnline() : !0
}
var je = class extends Error {
    constructor(e) {
        super("CancelledError"), this.revert = e ? .revert, this.silent = e ? .silent
    }
};

function Vt(e) {
    return e instanceof je
}

function ke(e) {
    let t = !1,
        s = 0,
        r = !1,
        n;
    const a = Yt(),
        u = m => {
            r || (x(new je(m)), e.abort ? .())
        },
        c = () => {
            t = !0
        },
        f = () => {
            t = !1
        },
        l = () => ce.isFocused() && (e.networkMode === "always" || zt.isOnline()) && e.canRun(),
        b = () => Ue(e.networkMode) && e.canRun(),
        p = m => {
            r || (r = !0, e.onSuccess ? .(m), n ? .(), a.resolve(m))
        },
        x = m => {
            r || (r = !0, e.onError ? .(m), n ? .(), a.reject(m))
        },
        O = () => new Promise(m => {
            n = w => {
                (r || l()) && m(w)
            }, e.onPause ? .()
        }).then(() => {
            n = void 0, r || e.onContinue ? .()
        }),
        R = () => {
            if (r) return;
            let m;
            const w = s === 0 ? e.initialPromise : void 0;
            try {
                m = w ? ? e.fn()
            } catch (T) {
                m = Promise.reject(T)
            }
            Promise.resolve(m).then(p).catch(T => {
                if (r) return;
                const U = e.retry ? ? (mt ? 0 : 3),
                    G = e.retryDelay ? ? Ze,
                    V = typeof G == "function" ? G(s, T) : G,
                    ot = U === !0 || typeof U == "number" && s < U || typeof U == "function" && U(s, T);
                if (t || !ot) {
                    x(T);
                    return
                }
                s++, e.onFail ? .(s, T), Ve(V).then(() => l() ? void 0 : O()).then(() => {
                    t ? x(T) : R()
                })
            })
        };
    return {
        promise: a,
        cancel: u,
        continue: () => (n ? .(), a),
        cancelRetry: c,
        continueRetry: f,
        canStart: b,
        start: () => (b() ? R() : O().then(R), a)
    }
}
var ts = e => setTimeout(e, 0);

function es() {
    let e = [],
        t = 0,
        s = c => {
            c()
        },
        r = c => {
            c()
        },
        n = ts;
    const a = c => {
            t ? e.push(c) : n(() => {
                s(c)
            })
        },
        u = () => {
            const c = e;
            e = [], c.length && n(() => {
                r(() => {
                    c.forEach(f => {
                        s(f)
                    })
                })
            })
        };
    return {
        batch: c => {
            let f;
            t++;
            try {
                f = c()
            } finally {
                t--, t || u()
            }
            return f
        },
        batchCalls: c => (...f) => {
            a(() => {
                c(...f)
            })
        },
        schedule: a,
        setNotifyFunction: c => {
            s = c
        },
        setBatchNotifyFunction: c => {
            r = c
        },
        setScheduler: c => {
            n = c
        }
    }
}
var C = es(),
    ht, Se, Le = (Se = class {
        constructor() {
            h(this, ht)
        }
        destroy() {
            this.clearGcTimeout()
        }
        scheduleGc() {
            this.clearGcTimeout(), $t(this.gcTime) && o(this, ht, setTimeout(() => {
                this.optionalRemove()
            }, this.gcTime))
        }
        updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ? ? (mt ? 1 / 0 : 5 * 60 * 1e3))
        }
        clearGcTimeout() {
            i(this, ht) && (clearTimeout(i(this, ht)), o(this, ht, void 0))
        }
    }, ht = new WeakMap, Se),
    wt, ct, I, lt, P, Ut, ft, j, B, Pe, ss = (Pe = class extends Le {
        constructor(t) {
            super();
            h(this, j);
            h(this, wt);
            h(this, ct);
            h(this, I);
            h(this, lt);
            h(this, P);
            h(this, Ut);
            h(this, ft);
            o(this, ft, !1), o(this, Ut, t.defaultOptions), this.setOptions(t.options), this.observers = [], o(this, lt, t.client), o(this, I, i(this, lt).getQueryCache()), this.queryKey = t.queryKey, this.queryHash = t.queryHash, o(this, wt, is(this.options)), this.state = t.state ? ? i(this, wt), this.scheduleGc()
        }
        get meta() {
            return this.options.meta
        }
        get promise() {
            return i(this, P) ? .promise
        }
        setOptions(t) {
            this.options = { ...i(this, Ut),
                ...t
            }, this.updateGcTime(this.options.gcTime)
        }
        optionalRemove() {
            !this.observers.length && this.state.fetchStatus === "idle" && i(this, I).remove(this)
        }
        setData(t, s) {
            const r = Xt(this.state.data, t, this.options);
            return d(this, j, B).call(this, {
                data: r,
                type: "success",
                dataUpdatedAt: s ? .updatedAt,
                manual: s ? .manual
            }), r
        }
        setState(t, s) {
            d(this, j, B).call(this, {
                type: "setState",
                state: t,
                setStateOptions: s
            })
        }
        cancel(t) {
            const s = i(this, P) ? .promise;
            return i(this, P) ? .cancel(t), s ? s.then(E).catch(E) : Promise.resolve()
        }
        destroy() {
            super.destroy(), this.cancel({
                silent: !0
            })
        }
        reset() {
            this.destroy(), this.setState(i(this, wt))
        }
        isActive() {
            return this.observers.some(t => q(t.options.enabled, this) !== !1)
        }
        isDisabled() {
            return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === he || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
        }
        isStatic() {
            return this.getObserversCount() > 0 ? this.observers.some(t => at(t.options.staleTime, this) === "static") : !1
        }
        isStale() {
            return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
        }
        isStaleByTime(t = 0) {
            return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Te(this.state.dataUpdatedAt, t)
        }
        onFocus() {
            this.observers.find(s => s.shouldFetchOnWindowFocus()) ? .refetch({
                cancelRefetch: !1
            }), i(this, P) ? .continue()
        }
        onOnline() {
            this.observers.find(s => s.shouldFetchOnReconnect()) ? .refetch({
                cancelRefetch: !1
            }), i(this, P) ? .continue()
        }
        addObserver(t) {
            this.observers.includes(t) || (this.observers.push(t), this.clearGcTimeout(), i(this, I).notify({
                type: "observerAdded",
                query: this,
                observer: t
            }))
        }
        removeObserver(t) {
            this.observers.includes(t) && (this.observers = this.observers.filter(s => s !== t), this.observers.length || (i(this, P) && (i(this, ft) ? i(this, P).cancel({
                revert: !0
            }) : i(this, P).cancelRetry()), this.scheduleGc()), i(this, I).notify({
                type: "observerRemoved",
                query: this,
                observer: t
            }))
        }
        getObserversCount() {
            return this.observers.length
        }
        invalidate() {
            this.state.isInvalidated || d(this, j, B).call(this, {
                type: "invalidate"
            })
        }
        fetch(t, s) {
            if (this.state.fetchStatus !== "idle") {
                if (this.state.data !== void 0 && s ? .cancelRefetch) this.cancel({
                    silent: !0
                });
                else if (i(this, P)) return i(this, P).continueRetry(), i(this, P).promise
            }
            if (t && this.setOptions(t), !this.options.queryFn) {
                const l = this.observers.find(b => b.options.queryFn);
                l && this.setOptions(l.options)
            }
            const r = new AbortController,
                n = l => {
                    Object.defineProperty(l, "signal", {
                        enumerable: !0,
                        get: () => (o(this, ft, !0), r.signal)
                    })
                },
                a = () => {
                    const l = Ie(this.options, s),
                        p = (() => {
                            const x = {
                                client: i(this, lt),
                                queryKey: this.queryKey,
                                meta: this.meta
                            };
                            return n(x), x
                        })();
                    return o(this, ft, !1), this.options.persister ? this.options.persister(l, p, this) : l(p)
                },
                c = (() => {
                    const l = {
                        fetchOptions: s,
                        options: this.options,
                        queryKey: this.queryKey,
                        client: i(this, lt),
                        state: this.state,
                        fetchFn: a
                    };
                    return n(l), l
                })();
            this.options.behavior ? .onFetch(c, this), o(this, ct, this.state), (this.state.fetchStatus === "idle" || this.state.fetchMeta !== c.fetchOptions ? .meta) && d(this, j, B).call(this, {
                type: "fetch",
                meta: c.fetchOptions ? .meta
            });
            const f = l => {
                Vt(l) && l.silent || d(this, j, B).call(this, {
                    type: "error",
                    error: l
                }), Vt(l) || (i(this, I).config.onError ? .(l, this), i(this, I).config.onSettled ? .(this.state.data, l, this)), this.scheduleGc()
            };
            return o(this, P, ke({
                initialPromise: s ? .initialPromise,
                fn: c.fetchFn,
                abort: r.abort.bind(r),
                onSuccess: l => {
                    if (l === void 0) {
                        f(new Error(`${this.queryHash} data is undefined`));
                        return
                    }
                    try {
                        this.setData(l)
                    } catch (b) {
                        f(b);
                        return
                    }
                    i(this, I).config.onSuccess ? .(l, this), i(this, I).config.onSettled ? .(l, this.state.error, this), this.scheduleGc()
                },
                onError: f,
                onFail: (l, b) => {
                    d(this, j, B).call(this, {
                        type: "failed",
                        failureCount: l,
                        error: b
                    })
                },
                onPause: () => {
                    d(this, j, B).call(this, {
                        type: "pause"
                    })
                },
                onContinue: () => {
                    d(this, j, B).call(this, {
                        type: "continue"
                    })
                },
                retry: c.options.retry,
                retryDelay: c.options.retryDelay,
                networkMode: c.options.networkMode,
                canRun: () => !0
            })), i(this, P).start()
        }
    }, wt = new WeakMap, ct = new WeakMap, I = new WeakMap, lt = new WeakMap, P = new WeakMap, Ut = new WeakMap, ft = new WeakMap, j = new WeakSet, B = function(t) {
        const s = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        fetchFailureCount: t.failureCount,
                        fetchFailureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return { ...r,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return { ...r,
                        ...Ke(r.data, this.options),
                        fetchMeta: t.meta ? ? null
                    };
                case "success":
                    return o(this, ct, void 0), { ...r,
                        data: t.data,
                        dataUpdateCount: r.dataUpdateCount + 1,
                        dataUpdatedAt: t.dataUpdatedAt ? ? Date.now(),
                        error: null,
                        isInvalidated: !1,
                        status: "success",
                        ...!t.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                case "error":
                    const n = t.error;
                    return Vt(n) && n.revert && i(this, ct) ? { ...i(this, ct),
                        fetchStatus: "idle"
                    } : { ...r,
                        error: n,
                        errorUpdateCount: r.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: r.fetchFailureCount + 1,
                        fetchFailureReason: n,
                        fetchStatus: "idle",
                        status: "error"
                    };
                case "invalidate":
                    return { ...r,
                        isInvalidated: !0
                    };
                case "setState":
                    return { ...r,
                        ...t.state
                    }
            }
        };
        this.state = s(this.state), C.batch(() => {
            this.observers.forEach(r => {
                r.onQueryUpdate()
            }), i(this, I).notify({
                query: this,
                type: "updated",
                action: t
            })
        })
    }, Pe);

function Ke(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Ue(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function is(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData,
        s = t !== void 0,
        r = s ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: s ? r ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: s ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var K, Fe, rs = (Fe = class extends Tt {
        constructor(t = {}) {
            super();
            h(this, K);
            this.config = t, o(this, K, new Map)
        }
        build(t, s, r) {
            const n = s.queryKey,
                a = s.queryHash ? ? ue(n, s);
            let u = this.get(a);
            return u || (u = new ss({
                client: t,
                queryKey: n,
                queryHash: a,
                options: t.defaultQueryOptions(s),
                state: r,
                defaultOptions: t.getQueryDefaults(n)
            }), this.add(u)), u
        }
        add(t) {
            i(this, K).has(t.queryHash) || (i(this, K).set(t.queryHash, t), this.notify({
                type: "added",
                query: t
            }))
        }
        remove(t) {
            const s = i(this, K).get(t.queryHash);
            s && (t.destroy(), s === t && i(this, K).delete(t.queryHash), this.notify({
                type: "removed",
                query: t
            }))
        }
        clear() {
            C.batch(() => {
                this.getAll().forEach(t => {
                    this.remove(t)
                })
            })
        }
        get(t) {
            return i(this, K).get(t)
        }
        getAll() {
            return [...i(this, K).values()]
        }
        find(t) {
            const s = {
                exact: !0,
                ...t
            };
            return this.getAll().find(r => de(s, r))
        }
        findAll(t = {}) {
            const s = this.getAll();
            return Object.keys(t).length > 0 ? s.filter(r => de(t, r)) : s
        }
        notify(t) {
            C.batch(() => {
                this.listeners.forEach(s => {
                    s(t)
                })
            })
        }
        onFocus() {
            C.batch(() => {
                this.getAll().forEach(t => {
                    t.onFocus()
                })
            })
        }
        onOnline() {
            C.batch(() => {
                this.getAll().forEach(t => {
                    t.onOnline()
                })
            })
        }
    }, K = new WeakMap, Fe),
    H, F, dt, _, $, Qe, ns = (Qe = class extends Le {
        constructor(t) {
            super();
            h(this, _);
            h(this, H);
            h(this, F);
            h(this, dt);
            this.mutationId = t.mutationId, o(this, F, t.mutationCache), o(this, H, []), this.state = t.state || He(), this.setOptions(t.options), this.scheduleGc()
        }
        setOptions(t) {
            this.options = t, this.updateGcTime(this.options.gcTime)
        }
        get meta() {
            return this.options.meta
        }
        addObserver(t) {
            i(this, H).includes(t) || (i(this, H).push(t), this.clearGcTimeout(), i(this, F).notify({
                type: "observerAdded",
                mutation: this,
                observer: t
            }))
        }
        removeObserver(t) {
            o(this, H, i(this, H).filter(s => s !== t)), this.scheduleGc(), i(this, F).notify({
                type: "observerRemoved",
                mutation: this,
                observer: t
            })
        }
        optionalRemove() {
            i(this, H).length || (this.state.status === "pending" ? this.scheduleGc() : i(this, F).remove(this))
        }
        continue () {
            return i(this, dt) ? .continue() ? ? this.execute(this.state.variables)
        }
        async execute(t) {
            const s = () => {
                d(this, _, $).call(this, {
                    type: "continue"
                })
            };
            o(this, dt, ke({
                fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
                onFail: (a, u) => {
                    d(this, _, $).call(this, {
                        type: "failed",
                        failureCount: a,
                        error: u
                    })
                },
                onPause: () => {
                    d(this, _, $).call(this, {
                        type: "pause"
                    })
                },
                onContinue: s,
                retry: this.options.retry ? ? 0,
                retryDelay: this.options.retryDelay,
                networkMode: this.options.networkMode,
                canRun: () => i(this, F).canRun(this)
            }));
            const r = this.state.status === "pending",
                n = !i(this, dt).canStart();
            try {
                if (r) s();
                else {
                    d(this, _, $).call(this, {
                        type: "pending",
                        variables: t,
                        isPaused: n
                    }), await i(this, F).config.onMutate ? .(t, this);
                    const u = await this.options.onMutate ? .(t);
                    u !== this.state.context && d(this, _, $).call(this, {
                        type: "pending",
                        context: u,
                        variables: t,
                        isPaused: n
                    })
                }
                const a = await i(this, dt).start();
                return await i(this, F).config.onSuccess ? .(a, t, this.state.context, this), await this.options.onSuccess ? .(a, t, this.state.context), await i(this, F).config.onSettled ? .(a, null, this.state.variables, this.state.context, this), await this.options.onSettled ? .(a, null, t, this.state.context), d(this, _, $).call(this, {
                    type: "success",
                    data: a
                }), a
            } catch (a) {
                try {
                    throw await i(this, F).config.onError ? .(a, t, this.state.context, this), await this.options.onError ? .(a, t, this.state.context), await i(this, F).config.onSettled ? .(void 0, a, this.state.variables, this.state.context, this), await this.options.onSettled ? .(void 0, a, t, this.state.context), a
                } finally {
                    d(this, _, $).call(this, {
                        type: "error",
                        error: a
                    })
                }
            } finally {
                i(this, F).runNext(this)
            }
        }
    }, H = new WeakMap, F = new WeakMap, dt = new WeakMap, _ = new WeakSet, $ = function(t) {
        const s = r => {
            switch (t.type) {
                case "failed":
                    return { ...r,
                        failureCount: t.failureCount,
                        failureReason: t.error
                    };
                case "pause":
                    return { ...r,
                        isPaused: !0
                    };
                case "continue":
                    return { ...r,
                        isPaused: !1
                    };
                case "pending":
                    return { ...r,
                        context: t.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: t.isPaused,
                        status: "pending",
                        variables: t.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...r,
                        data: t.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...r,
                        data: void 0,
                        error: t.error,
                        failureCount: r.failureCount + 1,
                        failureReason: t.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = s(this.state), C.batch(() => {
            i(this, H).forEach(r => {
                r.onMutationUpdate(t)
            }), i(this, F).notify({
                mutation: this,
                type: "updated",
                action: t
            })
        })
    }, Qe);

function He() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var N, k, jt, Ee, as = (Ee = class extends Tt {
    constructor(t = {}) {
        super();
        h(this, N);
        h(this, k);
        h(this, jt);
        this.config = t, o(this, N, new Set), o(this, k, new Map), o(this, jt, 0)
    }
    build(t, s, r) {
        const n = new ns({
            mutationCache: this,
            mutationId: ++_t(this, jt)._,
            options: t.defaultMutationOptions(s),
            state: r
        });
        return this.add(n), n
    }
    add(t) {
        i(this, N).add(t);
        const s = Gt(t);
        if (typeof s == "string") {
            const r = i(this, k).get(s);
            r ? r.push(t) : i(this, k).set(s, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (i(this, N).delete(t)) {
            const s = Gt(t);
            if (typeof s == "string") {
                const r = i(this, k).get(s);
                if (r)
                    if (r.length > 1) {
                        const n = r.indexOf(t);
                        n !== -1 && r.splice(n, 1)
                    } else r[0] === t && i(this, k).delete(s)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const s = Gt(t);
        if (typeof s == "string") {
            const n = i(this, k).get(s) ? .find(a => a.state.status === "pending");
            return !n || n === t
        } else return !0
    }
    runNext(t) {
        const s = Gt(t);
        return typeof s == "string" ? i(this, k).get(s) ? .find(n => n !== t && n.state.isPaused) ? .continue() ? ? Promise.resolve() : Promise.resolve()
    }
    clear() {
        C.batch(() => {
            i(this, N).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }), i(this, N).clear(), i(this, k).clear()
        })
    }
    getAll() {
        return Array.from(i(this, N))
    }
    find(t) {
        const s = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => pe(s, r))
    }
    findAll(t = {}) {
        return this.getAll().filter(s => pe(t, s))
    }
    notify(t) {
        C.batch(() => {
            this.listeners.forEach(s => {
                s(t)
            })
        })
    }
    resumePausedMutations() {
        const t = this.getAll().filter(s => s.state.isPaused);
        return C.batch(() => Promise.all(t.map(s => s.continue().catch(E))))
    }
}, N = new WeakMap, k = new WeakMap, jt = new WeakMap, Ee);

function Gt(e) {
    return e.options.scope ? .id
}

function me(e) {
    return {
        onFetch: (t, s) => {
            const r = t.options,
                n = t.fetchOptions ? .meta ? .fetchMore ? .direction,
                a = t.state.data ? .pages || [],
                u = t.state.data ? .pageParams || [];
            let c = {
                    pages: [],
                    pageParams: []
                },
                f = 0;
            const l = async () => {
                let b = !1;
                const p = R => {
                        Object.defineProperty(R, "signal", {
                            enumerable: !0,
                            get: () => (t.signal.aborted ? b = !0 : t.signal.addEventListener("abort", () => {
                                b = !0
                            }), t.signal)
                        })
                    },
                    x = Ie(t.options, t.fetchOptions),
                    O = async (R, m, w) => {
                        if (b) return Promise.reject();
                        if (m == null && R.pages.length) return Promise.resolve(R);
                        const U = (() => {
                                const At = {
                                    client: t.client,
                                    queryKey: t.queryKey,
                                    pageParam: m,
                                    direction: w ? "backward" : "forward",
                                    meta: t.options.meta
                                };
                                return p(At), At
                            })(),
                            G = await x(U),
                            {
                                maxPages: V
                            } = t.options,
                            ot = w ? Je : $e;
                        return {
                            pages: ot(R.pages, G, V),
                            pageParams: ot(R.pageParams, m, V)
                        }
                    };
                if (n && a.length) {
                    const R = n === "backward",
                        m = R ? os : be,
                        w = {
                            pages: a,
                            pageParams: u
                        },
                        T = m(r, w);
                    c = await O(w, T, R)
                } else {
                    const R = e ? ? a.length;
                    do {
                        const m = f === 0 ? u[0] ? ? r.initialPageParam : be(r, c);
                        if (f > 0 && m == null) break;
                        c = await O(c, m), f++
                    } while (f < R)
                }
                return c
            };
            t.options.persister ? t.fetchFn = () => t.options.persister ? .(l, {
                client: t.client,
                queryKey: t.queryKey,
                meta: t.options.meta,
                signal: t.signal
            }, s) : t.fetchFn = l
        }
    }
}

function be(e, {
    pages: t,
    pageParams: s
}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, s[r], s) : void 0
}

function os(e, {
    pages: t,
    pageParams: s
}) {
    return t.length > 0 ? e.getPreviousPageParam ? .(t[0], t, s[0], s) : void 0
}
var g, Y, Z, St, Pt, tt, Ft, Qt, Me, Qs = (Me = class {
        constructor(e = {}) {
            h(this, g);
            h(this, Y);
            h(this, Z);
            h(this, St);
            h(this, Pt);
            h(this, tt);
            h(this, Ft);
            h(this, Qt);
            o(this, g, e.queryCache || new rs), o(this, Y, e.mutationCache || new as), o(this, Z, e.defaultOptions || {}), o(this, St, new Map), o(this, Pt, new Map), o(this, tt, 0)
        }
        mount() {
            _t(this, tt)._++, i(this, tt) === 1 && (o(this, Ft, ce.subscribe(async e => {
                e && (await this.resumePausedMutations(), i(this, g).onFocus())
            })), o(this, Qt, zt.subscribe(async e => {
                e && (await this.resumePausedMutations(), i(this, g).onOnline())
            })))
        }
        unmount() {
            var e, t;
            _t(this, tt)._--, i(this, tt) === 0 && ((e = i(this, Ft)) == null || e.call(this), o(this, Ft, void 0), (t = i(this, Qt)) == null || t.call(this), o(this, Qt, void 0))
        }
        isFetching(e) {
            return i(this, g).findAll({ ...e,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(e) {
            return i(this, Y).findAll({ ...e,
                status: "pending"
            }).length
        }
        getQueryData(e) {
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return i(this, g).get(t.queryHash) ? .state.data
        }
        ensureQueryData(e) {
            const t = this.defaultQueryOptions(e),
                s = i(this, g).build(this, t),
                r = s.state.data;
            return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && s.isStaleByTime(at(t.staleTime, s)) && this.prefetchQuery(t), Promise.resolve(r))
        }
        getQueriesData(e) {
            return i(this, g).findAll(e).map(({
                queryKey: t,
                state: s
            }) => {
                const r = s.data;
                return [t, r]
            })
        }
        setQueryData(e, t, s) {
            const r = this.defaultQueryOptions({
                    queryKey: e
                }),
                a = i(this, g).get(r.queryHash) ? .state.data,
                u = We(t, a);
            if (u !== void 0) return i(this, g).build(this, r).setData(u, { ...s,
                manual: !0
            })
        }
        setQueriesData(e, t, s) {
            return C.batch(() => i(this, g).findAll(e).map(({
                queryKey: r
            }) => [r, this.setQueryData(r, t, s)]))
        }
        getQueryState(e) {
            const t = this.defaultQueryOptions({
                queryKey: e
            });
            return i(this, g).get(t.queryHash) ? .state
        }
        removeQueries(e) {
            const t = i(this, g);
            C.batch(() => {
                t.findAll(e).forEach(s => {
                    t.remove(s)
                })
            })
        }
        resetQueries(e, t) {
            const s = i(this, g);
            return C.batch(() => (s.findAll(e).forEach(r => {
                r.reset()
            }), this.refetchQueries({
                type: "active",
                ...e
            }, t)))
        }
        cancelQueries(e, t = {}) {
            const s = {
                    revert: !0,
                    ...t
                },
                r = C.batch(() => i(this, g).findAll(e).map(n => n.cancel(s)));
            return Promise.all(r).then(E).catch(E)
        }
        invalidateQueries(e, t = {}) {
            return C.batch(() => (i(this, g).findAll(e).forEach(s => {
                s.invalidate()
            }), e ? .refetchType === "none" ? Promise.resolve() : this.refetchQueries({ ...e,
                type: e ? .refetchType ? ? e ? .type ? ? "active"
            }, t)))
        }
        refetchQueries(e, t = {}) {
            const s = { ...t,
                    cancelRefetch: t.cancelRefetch ? ? !0
                },
                r = C.batch(() => i(this, g).findAll(e).filter(n => !n.isDisabled() && !n.isStatic()).map(n => {
                    let a = n.fetch(void 0, s);
                    return s.throwOnError || (a = a.catch(E)), n.state.fetchStatus === "paused" ? Promise.resolve() : a
                }));
            return Promise.all(r).then(E)
        }
        fetchQuery(e) {
            const t = this.defaultQueryOptions(e);
            t.retry === void 0 && (t.retry = !1);
            const s = i(this, g).build(this, t);
            return s.isStaleByTime(at(t.staleTime, s)) ? s.fetch(t) : Promise.resolve(s.state.data)
        }
        prefetchQuery(e) {
            return this.fetchQuery(e).then(E).catch(E)
        }
        fetchInfiniteQuery(e) {
            return e.behavior = me(e.pages), this.fetchQuery(e)
        }
        prefetchInfiniteQuery(e) {
            return this.fetchInfiniteQuery(e).then(E).catch(E)
        }
        ensureInfiniteQueryData(e) {
            return e.behavior = me(e.pages), this.ensureQueryData(e)
        }
        resumePausedMutations() {
            return zt.isOnline() ? i(this, Y).resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return i(this, g)
        }
        getMutationCache() {
            return i(this, Y)
        }
        getDefaultOptions() {
            return i(this, Z)
        }
        setDefaultOptions(e) {
            o(this, Z, e)
        }
        setQueryDefaults(e, t) {
            i(this, St).set(bt(e), {
                queryKey: e,
                defaultOptions: t
            })
        }
        getQueryDefaults(e) {
            const t = [...i(this, St).values()],
                s = {};
            return t.forEach(r => {
                qt(e, r.queryKey) && Object.assign(s, r.defaultOptions)
            }), s
        }
        setMutationDefaults(e, t) {
            i(this, Pt).set(bt(e), {
                mutationKey: e,
                defaultOptions: t
            })
        }
        getMutationDefaults(e) {
            const t = [...i(this, Pt).values()],
                s = {};
            return t.forEach(r => {
                qt(e, r.mutationKey) && Object.assign(s, r.defaultOptions)
            }), s
        }
        defaultQueryOptions(e) {
            if (e._defaulted) return e;
            const t = { ...i(this, Z).queries,
                ...this.getQueryDefaults(e.queryKey),
                ...e,
                _defaulted: !0
            };
            return t.queryHash || (t.queryHash = ue(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === he && (t.enabled = !1), t
        }
        defaultMutationOptions(e) {
            return e ? ._defaulted ? e : { ...i(this, Z).mutations,
                ...e ? .mutationKey && this.getMutationDefaults(e.mutationKey),
                ...e,
                _defaulted : !0
            }
        }
        clear() {
            i(this, g).clear(), i(this, Y).clear()
        }
    }, g = new WeakMap, Y = new WeakMap, Z = new WeakMap, St = new WeakMap, Pt = new WeakMap, tt = new WeakMap, Ft = new WeakMap, Qt = new WeakMap, Me),
    M, y, kt, Q, pt, Et, et, st, Lt, Mt, Dt, yt, vt, it, xt, v, It, Zt, te, ee, se, ie, re, ne, _e, De, us = (De = class extends Tt {
        constructor(t, s) {
            super();
            h(this, v);
            h(this, M);
            h(this, y);
            h(this, kt);
            h(this, Q);
            h(this, pt);
            h(this, Et);
            h(this, et);
            h(this, st);
            h(this, Lt);
            h(this, Mt);
            h(this, Dt);
            h(this, yt);
            h(this, vt);
            h(this, it);
            h(this, xt, new Set);
            this.options = s, o(this, M, t), o(this, st, null), o(this, et, Yt()), this.options.experimental_prefetchInRender || i(this, et).reject(new Error("experimental_prefetchInRender feature flag is not enabled")), this.bindMethods(), this.setOptions(s)
        }
        bindMethods() {
            this.refetch = this.refetch.bind(this)
        }
        onSubscribe() {
            this.listeners.size === 1 && (i(this, y).addObserver(this), ge(i(this, y), this.options) ? d(this, v, It).call(this) : this.updateResult(), d(this, v, se).call(this))
        }
        onUnsubscribe() {
            this.hasListeners() || this.destroy()
        }
        shouldFetchOnReconnect() {
            return ae(i(this, y), this.options, this.options.refetchOnReconnect)
        }
        shouldFetchOnWindowFocus() {
            return ae(i(this, y), this.options, this.options.refetchOnWindowFocus)
        }
        destroy() {
            this.listeners = new Set, d(this, v, ie).call(this), d(this, v, re).call(this), i(this, y).removeObserver(this)
        }
        setOptions(t) {
            const s = this.options,
                r = i(this, y);
            if (this.options = i(this, M).defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof q(this.options.enabled, i(this, y)) != "boolean") throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
            d(this, v, ne).call(this), i(this, y).setOptions(this.options), s._defaulted && !Nt(this.options, s) && i(this, M).getQueryCache().notify({
                type: "observerOptionsUpdated",
                query: i(this, y),
                observer: this
            });
            const n = this.hasListeners();
            n && Oe(i(this, y), r, this.options, s) && d(this, v, It).call(this), this.updateResult(), n && (i(this, y) !== r || q(this.options.enabled, i(this, y)) !== q(s.enabled, i(this, y)) || at(this.options.staleTime, i(this, y)) !== at(s.staleTime, i(this, y))) && d(this, v, Zt).call(this);
            const a = d(this, v, te).call(this);
            n && (i(this, y) !== r || q(this.options.enabled, i(this, y)) !== q(s.enabled, i(this, y)) || a !== i(this, it)) && d(this, v, ee).call(this, a)
        }
        getOptimisticResult(t) {
            const s = i(this, M).getQueryCache().build(i(this, M), t),
                r = this.createResult(s, t);
            return cs(this, r) && (o(this, Q, r), o(this, Et, this.options), o(this, pt, i(this, y).state)), r
        }
        getCurrentResult() {
            return i(this, Q)
        }
        trackResult(t, s) {
            return new Proxy(t, {
                get: (r, n) => (this.trackProp(n), s ? .(n), Reflect.get(r, n))
            })
        }
        trackProp(t) {
            i(this, xt).add(t)
        }
        getCurrentQuery() {
            return i(this, y)
        }
        refetch({ ...t
        } = {}) {
            return this.fetch({ ...t
            })
        }
        fetchOptimistic(t) {
            const s = i(this, M).defaultQueryOptions(t),
                r = i(this, M).getQueryCache().build(i(this, M), s);
            return r.fetch().then(() => this.createResult(r, s))
        }
        fetch(t) {
            return d(this, v, It).call(this, { ...t,
                cancelRefetch: t.cancelRefetch ? ? !0
            }).then(() => (this.updateResult(), i(this, Q)))
        }
        createResult(t, s) {
            const r = i(this, y),
                n = this.options,
                a = i(this, Q),
                u = i(this, pt),
                c = i(this, Et),
                l = t !== r ? t.state : i(this, kt),
                {
                    state: b
                } = t;
            let p = { ...b
                },
                x = !1,
                O;
            if (s._optimisticResults) {
                const A = this.hasListeners(),
                    Kt = !A && ge(t, s),
                    gt = A && Oe(t, r, s, n);
                (Kt || gt) && (p = { ...p,
                    ...Ke(b.data, t.options)
                }), s._optimisticResults === "isRestoring" && (p.fetchStatus = "idle")
            }
            let {
                error: R,
                errorUpdatedAt: m,
                status: w
            } = p;
            O = p.data;
            let T = !1;
            if (s.placeholderData !== void 0 && O === void 0 && w === "pending") {
                let A;
                a ? .isPlaceholderData && s.placeholderData === c ? .placeholderData ? (A = a.data, T = !0) : A = typeof s.placeholderData == "function" ? s.placeholderData(i(this, Dt) ? .state.data, i(this, Dt)) : s.placeholderData, A !== void 0 && (w = "success", O = Xt(a ? .data, A, s), x = !0)
            }
            if (s.select && O !== void 0 && !T)
                if (a && O === u ? .data && s.select === i(this, Lt)) O = i(this, Mt);
                else try {
                    o(this, Lt, s.select), O = s.select(O), O = Xt(a ? .data, O, s), o(this, Mt, O), o(this, st, null)
                } catch (A) {
                    o(this, st, A)
                }
            i(this, st) && (R = i(this, st), O = i(this, Mt), m = Date.now(), w = "error");
            const U = p.fetchStatus === "fetching",
                G = w === "pending",
                V = w === "error",
                ot = G && U,
                At = O !== void 0,
                L = {
                    status: w,
                    fetchStatus: p.fetchStatus,
                    isPending: G,
                    isSuccess: w === "success",
                    isError: V,
                    isInitialLoading: ot,
                    isLoading: ot,
                    data: O,
                    dataUpdatedAt: p.dataUpdatedAt,
                    error: R,
                    errorUpdatedAt: m,
                    failureCount: p.fetchFailureCount,
                    failureReason: p.fetchFailureReason,
                    errorUpdateCount: p.errorUpdateCount,
                    isFetched: p.dataUpdateCount > 0 || p.errorUpdateCount > 0,
                    isFetchedAfterMount: p.dataUpdateCount > l.dataUpdateCount || p.errorUpdateCount > l.errorUpdateCount,
                    isFetching: U,
                    isRefetching: U && !G,
                    isLoadingError: V && !At,
                    isPaused: p.fetchStatus === "paused",
                    isPlaceholderData: x,
                    isRefetchError: V && At,
                    isStale: le(t, s),
                    refetch: this.refetch,
                    promise: i(this, et),
                    isEnabled: q(s.enabled, t) !== !1
                };
            if (this.options.experimental_prefetchInRender) {
                const A = Ht => {
                        L.status === "error" ? Ht.reject(L.error) : L.data !== void 0 && Ht.resolve(L.data)
                    },
                    Kt = () => {
                        const Ht = o(this, et, L.promise = Yt());
                        A(Ht)
                    },
                    gt = i(this, et);
                switch (gt.status) {
                    case "pending":
                        t.queryHash === r.queryHash && A(gt);
                        break;
                    case "fulfilled":
                        (L.status === "error" || L.data !== gt.value) && Kt();
                        break;
                    case "rejected":
                        (L.status !== "error" || L.error !== gt.reason) && Kt();
                        break
                }
            }
            return L
        }
        updateResult() {
            const t = i(this, Q),
                s = this.createResult(i(this, y), this.options);
            if (o(this, pt, i(this, y).state), o(this, Et, this.options), i(this, pt).data !== void 0 && o(this, Dt, i(this, y)), Nt(s, t)) return;
            o(this, Q, s);
            const r = () => {
                if (!t) return !0;
                const {
                    notifyOnChangeProps: n
                } = this.options, a = typeof n == "function" ? n() : n;
                if (a === "all" || !a && !i(this, xt).size) return !0;
                const u = new Set(a ? ? i(this, xt));
                return this.options.throwOnError && u.add("error"), Object.keys(i(this, Q)).some(c => {
                    const f = c;
                    return i(this, Q)[f] !== t[f] && u.has(f)
                })
            };
            d(this, v, _e).call(this, {
                listeners: r()
            })
        }
        onQueryUpdate() {
            this.updateResult(), this.hasListeners() && d(this, v, se).call(this)
        }
    }, M = new WeakMap, y = new WeakMap, kt = new WeakMap, Q = new WeakMap, pt = new WeakMap, Et = new WeakMap, et = new WeakMap, st = new WeakMap, Lt = new WeakMap, Mt = new WeakMap, Dt = new WeakMap, yt = new WeakMap, vt = new WeakMap, it = new WeakMap, xt = new WeakMap, v = new WeakSet, It = function(t) {
        d(this, v, ne).call(this);
        let s = i(this, y).fetch(this.options, t);
        return t ? .throwOnError || (s = s.catch(E)), s
    }, Zt = function() {
        d(this, v, ie).call(this);
        const t = at(this.options.staleTime, i(this, y));
        if (mt || i(this, Q).isStale || !$t(t)) return;
        const r = Te(i(this, Q).dataUpdatedAt, t) + 1;
        o(this, yt, setTimeout(() => {
            i(this, Q).isStale || this.updateResult()
        }, r))
    }, te = function() {
        return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(i(this, y)) : this.options.refetchInterval) ? ? !1
    }, ee = function(t) {
        d(this, v, re).call(this), o(this, it, t), !(mt || q(this.options.enabled, i(this, y)) === !1 || !$t(i(this, it)) || i(this, it) === 0) && o(this, vt, setInterval(() => {
            (this.options.refetchIntervalInBackground || ce.isFocused()) && d(this, v, It).call(this)
        }, i(this, it)))
    }, se = function() {
        d(this, v, Zt).call(this), d(this, v, ee).call(this, d(this, v, te).call(this))
    }, ie = function() {
        i(this, yt) && (clearTimeout(i(this, yt)), o(this, yt, void 0))
    }, re = function() {
        i(this, vt) && (clearInterval(i(this, vt)), o(this, vt, void 0))
    }, ne = function() {
        const t = i(this, M).getQueryCache().build(i(this, M), this.options);
        if (t === i(this, y)) return;
        const s = i(this, y);
        o(this, y, t), o(this, kt, t.state), this.hasListeners() && (s ? .removeObserver(this), t.addObserver(this))
    }, _e = function(t) {
        C.batch(() => {
            t.listeners && this.listeners.forEach(s => {
                s(i(this, Q))
            }), i(this, M).getQueryCache().notify({
                query: i(this, y),
                type: "observerResultsUpdated"
            })
        })
    }, De);

function hs(e, t) {
    return q(t.enabled, e) !== !1 && e.state.data === void 0 && !(e.state.status === "error" && t.retryOnMount === !1)
}

function ge(e, t) {
    return hs(e, t) || e.state.data !== void 0 && ae(e, t, t.refetchOnMount)
}

function ae(e, t, s) {
    if (q(t.enabled, e) !== !1 && at(t.staleTime, e) !== "static") {
        const r = typeof s == "function" ? s(e) : s;
        return r === "always" || r !== !1 && le(e, t)
    }
    return !1
}

function Oe(e, t, s, r) {
    return (e !== t || q(r.enabled, e) === !1) && (!s.suspense || e.state.status !== "error") && le(e, s)
}

function le(e, t) {
    return q(t.enabled, e) !== !1 && e.isStaleByTime(at(t.staleTime, e))
}

function cs(e, t) {
    return !Nt(e.getCurrentResult(), t)
}
var rt, nt, D, z, W, Bt, oe, xe, ls = (xe = class extends Tt {
        constructor(t, s) {
            super();
            h(this, W);
            h(this, rt);
            h(this, nt);
            h(this, D);
            h(this, z);
            o(this, rt, t), this.setOptions(s), this.bindMethods(), d(this, W, Bt).call(this)
        }
        bindMethods() {
            this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this)
        }
        setOptions(t) {
            const s = this.options;
            this.options = i(this, rt).defaultMutationOptions(t), Nt(this.options, s) || i(this, rt).getMutationCache().notify({
                type: "observerOptionsUpdated",
                mutation: i(this, D),
                observer: this
            }), s ? .mutationKey && this.options.mutationKey && bt(s.mutationKey) !== bt(this.options.mutationKey) ? this.reset() : i(this, D) ? .state.status === "pending" && i(this, D).setOptions(this.options)
        }
        onUnsubscribe() {
            this.hasListeners() || i(this, D) ? .removeObserver(this)
        }
        onMutationUpdate(t) {
            d(this, W, Bt).call(this), d(this, W, oe).call(this, t)
        }
        getCurrentResult() {
            return i(this, nt)
        }
        reset() {
            i(this, D) ? .removeObserver(this), o(this, D, void 0), d(this, W, Bt).call(this), d(this, W, oe).call(this)
        }
        mutate(t, s) {
            return o(this, z, s), i(this, D) ? .removeObserver(this), o(this, D, i(this, rt).getMutationCache().build(i(this, rt), this.options)), i(this, D).addObserver(this), i(this, D).execute(t)
        }
    }, rt = new WeakMap, nt = new WeakMap, D = new WeakMap, z = new WeakMap, W = new WeakSet, Bt = function() {
        const t = i(this, D) ? .state ? ? He();
        o(this, nt, { ...t,
            isPending: t.status === "pending",
            isSuccess: t.status === "success",
            isError: t.status === "error",
            isIdle: t.status === "idle",
            mutate: this.mutate,
            reset: this.reset
        })
    }, oe = function(t) {
        C.batch(() => {
            if (i(this, z) && this.hasListeners()) {
                const s = i(this, nt).variables,
                    r = i(this, nt).context;
                t ? .type === "success" ? (i(this, z).onSuccess ? .(t.data, s, r), i(this, z).onSettled ? .(t.data, null, s, r)) : t ? .type === "error" && (i(this, z).onError ? .(t.error, s, r), i(this, z).onSettled ? .(void 0, t.error, s, r))
            }
            this.listeners.forEach(s => {
                s(i(this, nt))
            })
        })
    }, xe),
    Ge = S.createContext(void 0),
    Be = e => {
        const t = S.useContext(Ge);
        if (!t) throw new Error("No QueryClient set, use QueryClientProvider to set one");
        return t
    },
    Es = ({
        client: e,
        children: t
    }) => (S.useEffect(() => (e.mount(), () => {
        e.unmount()
    }), [e]), ze.jsx(Ge.Provider, {
        value: e,
        children: t
    })),
    Ne = S.createContext(!1),
    fs = () => S.useContext(Ne);
Ne.Provider;

function ds() {
    let e = !1;
    return {
        clearReset: () => {
            e = !1
        },
        reset: () => {
            e = !0
        },
        isReset: () => e
    }
}
var ps = S.createContext(ds()),
    ys = () => S.useContext(ps),
    vs = (e, t) => {
        (e.suspense || e.throwOnError || e.experimental_prefetchInRender) && (t.isReset() || (e.retryOnMount = !1))
    },
    ms = e => {
        S.useEffect(() => {
            e.clearReset()
        }, [e])
    },
    bs = ({
        result: e,
        errorResetBoundary: t,
        throwOnError: s,
        query: r,
        suspense: n
    }) => e.isError && !t.isReset() && !e.isFetching && r && (n && e.data === void 0 || qe(s, [e.error, r])),
    gs = e => {
        if (e.suspense) {
            const t = r => r === "static" ? r : Math.max(r ? ? 1e3, 1e3),
                s = e.staleTime;
            e.staleTime = typeof s == "function" ? (...r) => t(s(...r)) : t(s), typeof e.gcTime == "number" && (e.gcTime = Math.max(e.gcTime, 1e3))
        }
    },
    Os = (e, t) => e.isLoading && e.isFetching && !t,
    Cs = (e, t) => e ? .suspense && t.isPending,
    Ce = (e, t, s) => t.fetchOptimistic(e).catch(() => {
        s.clearReset()
    });

function Rs(e, t, s) {
    const r = fs(),
        n = ys(),
        a = Be(),
        u = a.defaultQueryOptions(e);
    a.getDefaultOptions().queries ? ._experimental_beforeQuery ? .(u), u._optimisticResults = r ? "isRestoring" : "optimistic", gs(u), vs(u, n), ms(n);
    const c = !a.getQueryCache().get(u.queryHash),
        [f] = S.useState(() => new t(a, u)),
        l = f.getOptimisticResult(u),
        b = !r && e.subscribed !== !1;
    if (S.useSyncExternalStore(S.useCallback(p => {
            const x = b ? f.subscribe(C.batchCalls(p)) : E;
            return f.updateResult(), x
        }, [f, b]), () => f.getCurrentResult(), () => f.getCurrentResult()), S.useEffect(() => {
            f.setOptions(u)
        }, [u, f]), Cs(u, l)) throw Ce(u, f, n);
    if (bs({
            result: l,
            errorResetBoundary: n,
            throwOnError: u.throwOnError,
            query: a.getQueryCache().get(u.queryHash),
            suspense: u.suspense
        })) throw l.error;
    return a.getDefaultOptions().queries ? ._experimental_afterQuery ? .(u, l), u.experimental_prefetchInRender && !mt && Os(l, r) && (c ? Ce(u, f, n) : a.getQueryCache().get(u.queryHash) ? .promise) ? .catch(E).finally(() => {
        f.updateResult()
    }), u.notifyOnChangeProps ? l : f.trackResult(l)
}

function Ms(e, t) {
    return Rs(e, us)
}

function Ds(e, t) {
    const s = Be(),
        [r] = S.useState(() => new ls(s, e));
    S.useEffect(() => {
        r.setOptions(e)
    }, [r, e]);
    const n = S.useSyncExternalStore(S.useCallback(u => r.subscribe(C.batchCalls(u)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult()),
        a = S.useCallback((u, c) => {
            r.mutate(u, c).catch(E)
        }, [r]);
    if (n.error && qe(r.options.throwOnError, [n.error])) throw n.error;
    return { ...n,
        mutate: a,
        mutateAsync: n.mutate
    }
}
export {
    Qs as Q, Es as a, Be as b, Ds as c, Ms as u
};