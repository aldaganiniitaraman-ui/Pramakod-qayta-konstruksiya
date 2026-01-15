import {
    r as a,
    R as Te,
    a as bt,
    b as Zs,
    c as ho
} from "./vendor-react-0UbFf74s.js";
var go = {
        exports: {}
    },
    St = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qs = a,
    Js = Symbol.for("react.element"),
    ei = Symbol.for("react.fragment"),
    ti = Object.prototype.hasOwnProperty,
    ni = Qs.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    oi = {
        key: !0,
        ref: !0,
        __self: !0,
        __source: !0
    };

function wo(e, t, n) {
    var o, r = {},
        s = null,
        i = null;
    n !== void 0 && (s = "" + n), t.key !== void 0 && (s = "" + t.key), t.ref !== void 0 && (i = t.ref);
    for (o in t) ti.call(t, o) && !oi.hasOwnProperty(o) && (r[o] = t[o]);
    if (e && e.defaultProps)
        for (o in t = e.defaultProps, t) r[o] === void 0 && (r[o] = t[o]);
    return {
        $$typeof: Js,
        type: e,
        key: s,
        ref: i,
        props: r,
        _owner: ni.current
    }
}
St.Fragment = ei;
St.jsx = wo;
St.jsxs = wo;
go.exports = St;
var m = go.exports;

function P(e, t, {
    checkForDefaultPrevented: n = !0
} = {}) {
    return function(r) {
        if (e ? .(r), n === !1 || !r.defaultPrevented) return t ? .(r)
    }
}

function Kn(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t)
}

function Et(...e) {
    return t => {
        let n = !1;
        const o = e.map(r => {
            const s = Kn(r, t);
            return !n && typeof s == "function" && (n = !0), s
        });
        if (n) return () => {
            for (let r = 0; r < o.length; r++) {
                const s = o[r];
                typeof s == "function" ? s() : Kn(e[r], null)
            }
        }
    }
}

function B(...e) {
    return a.useCallback(Et(...e), e)
}

function ri(e, t) {
    const n = a.createContext(t),
        o = s => {
            const {
                children: i,
                ...c
            } = s, l = a.useMemo(() => c, Object.values(c));
            return m.jsx(n.Provider, {
                value: l,
                children: i
            })
        };
    o.displayName = e + "Provider";

    function r(s) {
        const i = a.useContext(n);
        if (i) return i;
        if (t !== void 0) return t;
        throw new Error(`\`${s}\` must be used within \`${e}\``)
    }
    return [o, r]
}

function ge(e, t = []) {
    let n = [];

    function o(s, i) {
        const c = a.createContext(i),
            l = n.length;
        n = [...n, i];
        const u = f => {
            const {
                scope: v,
                children: g,
                ...w
            } = f, p = v ? .[e] ? .[l] || c, h = a.useMemo(() => w, Object.values(w));
            return m.jsx(p.Provider, {
                value: h,
                children: g
            })
        };
        u.displayName = s + "Provider";

        function d(f, v) {
            const g = v ? .[e] ? .[l] || c,
                w = a.useContext(g);
            if (w) return w;
            if (i !== void 0) return i;
            throw new Error(`\`${f}\` must be used within \`${s}\``)
        }
        return [u, d]
    }
    const r = () => {
        const s = n.map(i => a.createContext(i));
        return function(c) {
            const l = c ? .[e] || s;
            return a.useMemo(() => ({
                [`__scope${e}`]: { ...c,
                    [e]: l
                }
            }), [c, l])
        }
    };
    return r.scopeName = e, [o, si(r, ...t)]
}

function si(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
        const o = e.map(r => ({
            useScope: r(),
            scopeName: r.scopeName
        }));
        return function(s) {
            const i = o.reduce((c, {
                useScope: l,
                scopeName: u
            }) => {
                const f = l(s)[`__scope${u}`];
                return { ...c,
                    ...f
                }
            }, {});
            return a.useMemo(() => ({
                [`__scope${t.scopeName}`]: i
            }), [i])
        }
    };
    return n.scopeName = t.scopeName, n
}

function Me(e) {
    const t = ii(e),
        n = a.forwardRef((o, r) => {
            const {
                children: s,
                ...i
            } = o, c = a.Children.toArray(s), l = c.find(ci);
            if (l) {
                const u = l.props.children,
                    d = c.map(f => f === l ? a.Children.count(u) > 1 ? a.Children.only(null) : a.isValidElement(u) ? u.props.children : null : f);
                return m.jsx(t, { ...i,
                    ref: r,
                    children: a.isValidElement(u) ? a.cloneElement(u, void 0, d) : null
                })
            }
            return m.jsx(t, { ...i,
                ref: r,
                children: s
            })
        });
    return n.displayName = `${e}.Slot`, n
}
var Vu = Me("Slot");

function ii(e) {
    const t = a.forwardRef((n, o) => {
        const {
            children: r,
            ...s
        } = n;
        if (a.isValidElement(r)) {
            const i = ui(r),
                c = li(s, r.props);
            return r.type !== a.Fragment && (c.ref = o ? Et(o, i) : i), a.cloneElement(r, c)
        }
        return a.Children.count(r) > 1 ? a.Children.only(null) : null
    });
    return t.displayName = `${e}.SlotClone`, t
}
var xo = Symbol("radix.slottable");

function ai(e) {
    const t = ({
        children: n
    }) => m.jsx(m.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`, t.__radixId = xo, t
}

function ci(e) {
    return a.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === xo
}

function li(e, t) {
    const n = { ...t
    };
    for (const o in t) {
        const r = e[o],
            s = t[o];
        /^on[A-Z]/.test(o) ? r && s ? n[o] = (...c) => {
            const l = s(...c);
            return r(...c), l
        } : r && (n[o] = r) : o === "style" ? n[o] = { ...r,
            ...s
        } : o === "className" && (n[o] = [r, s].filter(Boolean).join(" "))
    }
    return { ...e,
        ...n
    }
}

function ui(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, "ref") ? .get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref") ? .get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}

function wn(e) {
    const t = e + "CollectionProvider",
        [n, o] = ge(t),
        [r, s] = n(t, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        i = p => {
            const {
                scope: h,
                children: x
            } = p, y = Te.useRef(null), C = Te.useRef(new Map).current;
            return m.jsx(r, {
                scope: h,
                itemMap: C,
                collectionRef: y,
                children: x
            })
        };
    i.displayName = t;
    const c = e + "CollectionSlot",
        l = Me(c),
        u = Te.forwardRef((p, h) => {
            const {
                scope: x,
                children: y
            } = p, C = s(c, x), b = B(h, C.collectionRef);
            return m.jsx(l, {
                ref: b,
                children: y
            })
        });
    u.displayName = c;
    const d = e + "CollectionItemSlot",
        f = "data-radix-collection-item",
        v = Me(d),
        g = Te.forwardRef((p, h) => {
            const {
                scope: x,
                children: y,
                ...C
            } = p, b = Te.useRef(null), S = B(h, b), _ = s(d, x);
            return Te.useEffect(() => (_.itemMap.set(b, {
                ref: b,
                ...C
            }), () => void _.itemMap.delete(b))), m.jsx(v, {
                [f]: "",
                ref: S,
                children: y
            })
        });
    g.displayName = d;

    function w(p) {
        const h = s(e + "CollectionConsumer", p);
        return Te.useCallback(() => {
            const y = h.collectionRef.current;
            if (!y) return [];
            const C = Array.from(y.querySelectorAll(`[${f}]`));
            return Array.from(h.itemMap.values()).sort((_, E) => C.indexOf(_.ref.current) - C.indexOf(E.ref.current))
        }, [h.collectionRef, h.itemMap])
    }
    return [{
        Provider: i,
        Slot: u,
        ItemSlot: g
    }, w, o]
}
var di = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    O = di.reduce((e, t) => {
        const n = Me(`Primitive.${t}`),
            o = a.forwardRef((r, s) => {
                const {
                    asChild: i,
                    ...c
                } = r, l = i ? n : t;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), m.jsx(l, { ...c,
                    ref: s
                })
            });
        return o.displayName = `Primitive.${t}`, { ...e,
            [t]: o
        }
    }, {});

function yo(e, t) {
    e && bt.flushSync(() => e.dispatchEvent(t))
}

function le(e) {
    const t = a.useRef(e);
    return a.useEffect(() => {
        t.current = e
    }), a.useMemo(() => (...n) => t.current ? .(...n), [])
}

function fi(e, t = globalThis ? .document) {
    const n = le(e);
    a.useEffect(() => {
        const o = r => {
            r.key === "Escape" && n(r)
        };
        return t.addEventListener("keydown", o, {
            capture: !0
        }), () => t.removeEventListener("keydown", o, {
            capture: !0
        })
    }, [n, t])
}
var pi = "DismissableLayer",
    on = "dismissableLayer.update",
    mi = "dismissableLayer.pointerDownOutside",
    vi = "dismissableLayer.focusOutside",
    Gn, Co = a.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set
    }),
    Ve = a.forwardRef((e, t) => {
        const {
            disableOutsidePointerEvents: n = !1,
            onEscapeKeyDown: o,
            onPointerDownOutside: r,
            onFocusOutside: s,
            onInteractOutside: i,
            onDismiss: c,
            ...l
        } = e, u = a.useContext(Co), [d, f] = a.useState(null), v = d ? .ownerDocument ? ? globalThis ? .document, [, g] = a.useState({}), w = B(t, E => f(E)), p = Array.from(u.layers), [h] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1), x = p.indexOf(h), y = d ? p.indexOf(d) : -1, C = u.layersWithOutsidePointerEventsDisabled.size > 0, b = y >= x, S = gi(E => {
            const M = E.target,
                N = [...u.branches].some(D => D.contains(M));
            !b || N || (r ? .(E), i ? .(E), E.defaultPrevented || c ? .())
        }, v), _ = wi(E => {
            const M = E.target;
            [...u.branches].some(D => D.contains(M)) || (s ? .(E), i ? .(E), E.defaultPrevented || c ? .())
        }, v);
        return fi(E => {
            y === u.layers.size - 1 && (o ? .(E), !E.defaultPrevented && c && (E.preventDefault(), c()))
        }, v), a.useEffect(() => {
            if (d) return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Gn = v.body.style.pointerEvents, v.body.style.pointerEvents = "none"), u.layersWithOutsidePointerEventsDisabled.add(d)), u.layers.add(d), zn(), () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (v.body.style.pointerEvents = Gn)
            }
        }, [d, v, n, u]), a.useEffect(() => () => {
            d && (u.layers.delete(d), u.layersWithOutsidePointerEventsDisabled.delete(d), zn())
        }, [d, u]), a.useEffect(() => {
            const E = () => g({});
            return document.addEventListener(on, E), () => document.removeEventListener(on, E)
        }, []), m.jsx(O.div, { ...l,
            ref: w,
            style: {
                pointerEvents: C ? b ? "auto" : "none" : void 0,
                ...e.style
            },
            onFocusCapture: P(e.onFocusCapture, _.onFocusCapture),
            onBlurCapture: P(e.onBlurCapture, _.onBlurCapture),
            onPointerDownCapture: P(e.onPointerDownCapture, S.onPointerDownCapture)
        })
    });
Ve.displayName = pi;
var hi = "DismissableLayerBranch",
    bo = a.forwardRef((e, t) => {
        const n = a.useContext(Co),
            o = a.useRef(null),
            r = B(t, o);
        return a.useEffect(() => {
            const s = o.current;
            if (s) return n.branches.add(s), () => {
                n.branches.delete(s)
            }
        }, [n.branches]), m.jsx(O.div, { ...e,
            ref: r
        })
    });
bo.displayName = hi;

function gi(e, t = globalThis ? .document) {
    const n = le(e),
        o = a.useRef(!1),
        r = a.useRef(() => {});
    return a.useEffect(() => {
        const s = c => {
                if (c.target && !o.current) {
                    let l = function() {
                        So(mi, n, u, {
                            discrete: !0
                        })
                    };
                    const u = {
                        originalEvent: c
                    };
                    c.pointerType === "touch" ? (t.removeEventListener("click", r.current), r.current = l, t.addEventListener("click", r.current, {
                        once: !0
                    })) : l()
                } else t.removeEventListener("click", r.current);
                o.current = !1
            },
            i = window.setTimeout(() => {
                t.addEventListener("pointerdown", s)
            }, 0);
        return () => {
            window.clearTimeout(i), t.removeEventListener("pointerdown", s), t.removeEventListener("click", r.current)
        }
    }, [t, n]), {
        onPointerDownCapture: () => o.current = !0
    }
}

function wi(e, t = globalThis ? .document) {
    const n = le(e),
        o = a.useRef(!1);
    return a.useEffect(() => {
        const r = s => {
            s.target && !o.current && So(vi, n, {
                originalEvent: s
            }, {
                discrete: !1
            })
        };
        return t.addEventListener("focusin", r), () => t.removeEventListener("focusin", r)
    }, [t, n]), {
        onFocusCapture: () => o.current = !0,
        onBlurCapture: () => o.current = !1
    }
}

function zn() {
    const e = new CustomEvent(on);
    document.dispatchEvent(e)
}

function So(e, t, n, {
    discrete: o
}) {
    const r = n.originalEvent.target,
        s = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: n
        });
    t && r.addEventListener(e, t, {
        once: !0
    }), o ? yo(r, s) : r.dispatchEvent(s)
}
var Uu = Ve,
    Ku = bo,
    z = globalThis ? .document ? a.useLayoutEffect : () => {},
    xi = "Portal",
    Rt = a.forwardRef((e, t) => {
        const {
            container: n,
            ...o
        } = e, [r, s] = a.useState(!1);
        z(() => s(!0), []);
        const i = n || r && globalThis ? .document ? .body;
        return i ? Zs.createPortal(m.jsx(O.div, { ...o,
            ref: t
        }), i) : null
    });
Rt.displayName = xi;

function yi(e, t) {
    return a.useReducer((n, o) => t[n][o] ? ? n, e)
}
var de = e => {
    const {
        present: t,
        children: n
    } = e, o = Ci(t), r = typeof n == "function" ? n({
        present: o.isPresent
    }) : a.Children.only(n), s = B(o.ref, bi(r));
    return typeof n == "function" || o.isPresent ? a.cloneElement(r, {
        ref: s
    }) : null
};
de.displayName = "Presence";

function Ci(e) {
    const [t, n] = a.useState(), o = a.useRef(null), r = a.useRef(e), s = a.useRef("none"), i = e ? "mounted" : "unmounted", [c, l] = yi(i, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return a.useEffect(() => {
        const u = rt(o.current);
        s.current = c === "mounted" ? u : "none"
    }, [c]), z(() => {
        const u = o.current,
            d = r.current;
        if (d !== e) {
            const v = s.current,
                g = rt(u);
            e ? l("MOUNT") : g === "none" || u ? .display === "none" ? l("UNMOUNT") : l(d && v !== g ? "ANIMATION_OUT" : "UNMOUNT"), r.current = e
        }
    }, [e, l]), z(() => {
        if (t) {
            let u;
            const d = t.ownerDocument.defaultView ? ? window,
                f = g => {
                    const p = rt(o.current).includes(g.animationName);
                    if (g.target === t && p && (l("ANIMATION_END"), !r.current)) {
                        const h = t.style.animationFillMode;
                        t.style.animationFillMode = "forwards", u = d.setTimeout(() => {
                            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = h)
                        })
                    }
                },
                v = g => {
                    g.target === t && (s.current = rt(o.current))
                };
            return t.addEventListener("animationstart", v), t.addEventListener("animationcancel", f), t.addEventListener("animationend", f), () => {
                d.clearTimeout(u), t.removeEventListener("animationstart", v), t.removeEventListener("animationcancel", f), t.removeEventListener("animationend", f)
            }
        } else l("ANIMATION_END")
    }, [t, l]), {
        isPresent: ["mounted", "unmountSuspended"].includes(c),
        ref: a.useCallback(u => {
            o.current = u ? getComputedStyle(u) : null, n(u)
        }, [])
    }
}

function rt(e) {
    return e ? .animationName || "none"
}

function bi(e) {
    let t = Object.getOwnPropertyDescriptor(e.props, "ref") ? .get,
        n = t && "isReactWarning" in t && t.isReactWarning;
    return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref") ? .get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref)
}
var Si = ho[" useInsertionEffect ".trim().toString()] || z;

function Be({
    prop: e,
    defaultProp: t,
    onChange: n = () => {},
    caller: o
}) {
    const [r, s, i] = Ei({
        defaultProp: t,
        onChange: n
    }), c = e !== void 0, l = c ? e : r; {
        const d = a.useRef(e !== void 0);
        a.useEffect(() => {
            const f = d.current;
            f !== c && console.warn(`${o} is changing from ${f?"controlled":"uncontrolled"} to ${c?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), d.current = c
        }, [c, o])
    }
    const u = a.useCallback(d => {
        if (c) {
            const f = Ri(d) ? d(e) : d;
            f !== e && i.current ? .(f)
        } else s(d)
    }, [c, e, s, i]);
    return [l, u]
}

function Ei({
    defaultProp: e,
    onChange: t
}) {
    const [n, o] = a.useState(e), r = a.useRef(n), s = a.useRef(t);
    return Si(() => {
        s.current = t
    }, [t]), a.useEffect(() => {
        r.current !== n && (s.current ? .(n), r.current = n)
    }, [n, r]), [n, o, s]
}

function Ri(e) {
    return typeof e == "function"
}
var Eo = Object.freeze({
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal"
    }),
    Pi = "VisuallyHidden",
    Ro = a.forwardRef((e, t) => m.jsx(O.span, { ...e,
        ref: t,
        style: { ...Eo,
            ...e.style
        }
    }));
Ro.displayName = Pi;
var Ti = Ro,
    Mi = ho[" useId ".trim().toString()] || (() => {}),
    _i = 0;

function ce(e) {
    const [t, n] = a.useState(Mi());
    return z(() => {
        n(o => o ? ? String(_i++))
    }, [e]), t ? `radix-${t}` : ""
}
const Ai = ["top", "right", "bottom", "left"],
    ye = Math.min,
    Q = Math.max,
    pt = Math.round,
    st = Math.floor,
    Ce = e => ({
        x: e,
        y: e
    }),
    Ii = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
    },
    Oi = {
        start: "end",
        end: "start"
    };

function rn(e, t, n) {
    return Q(e, ye(t, n))
}

function ve(e, t) {
    return typeof e == "function" ? e(t) : e
}

function he(e) {
    return e.split("-")[0]
}

function Ue(e) {
    return e.split("-")[1]
}

function xn(e) {
    return e === "x" ? "y" : "x"
}

function yn(e) {
    return e === "y" ? "height" : "width"
}

function be(e) {
    return ["top", "bottom"].includes(he(e)) ? "y" : "x"
}

function Cn(e) {
    return xn(be(e))
}

function Di(e, t, n) {
    n === void 0 && (n = !1);
    const o = Ue(e),
        r = Cn(e),
        s = yn(r);
    let i = r === "x" ? o === (n ? "end" : "start") ? "right" : "left" : o === "start" ? "bottom" : "top";
    return t.reference[s] > t.floating[s] && (i = mt(i)), [i, mt(i)]
}

function Ni(e) {
    const t = mt(e);
    return [sn(e), t, sn(t)]
}

function sn(e) {
    return e.replace(/start|end/g, t => Oi[t])
}

function Li(e, t, n) {
    const o = ["left", "right"],
        r = ["right", "left"],
        s = ["top", "bottom"],
        i = ["bottom", "top"];
    switch (e) {
        case "top":
        case "bottom":
            return n ? t ? r : o : t ? o : r;
        case "left":
        case "right":
            return t ? s : i;
        default:
            return []
    }
}

function ki(e, t, n, o) {
    const r = Ue(e);
    let s = Li(he(e), n === "start", o);
    return r && (s = s.map(i => i + "-" + r), t && (s = s.concat(s.map(sn)))), s
}

function mt(e) {
    return e.replace(/left|right|bottom|top/g, t => Ii[t])
}

function ji(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function Po(e) {
    return typeof e != "number" ? ji(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}

function vt(e) {
    const {
        x: t,
        y: n,
        width: o,
        height: r
    } = e;
    return {
        width: o,
        height: r,
        top: n,
        left: t,
        right: t + o,
        bottom: n + r,
        x: t,
        y: n
    }
}

function Yn(e, t, n) {
    let {
        reference: o,
        floating: r
    } = e;
    const s = be(t),
        i = Cn(t),
        c = yn(i),
        l = he(t),
        u = s === "y",
        d = o.x + o.width / 2 - r.width / 2,
        f = o.y + o.height / 2 - r.height / 2,
        v = o[c] / 2 - r[c] / 2;
    let g;
    switch (l) {
        case "top":
            g = {
                x: d,
                y: o.y - r.height
            };
            break;
        case "bottom":
            g = {
                x: d,
                y: o.y + o.height
            };
            break;
        case "right":
            g = {
                x: o.x + o.width,
                y: f
            };
            break;
        case "left":
            g = {
                x: o.x - r.width,
                y: f
            };
            break;
        default:
            g = {
                x: o.x,
                y: o.y
            }
    }
    switch (Ue(t)) {
        case "start":
            g[i] -= v * (n && u ? -1 : 1);
            break;
        case "end":
            g[i] += v * (n && u ? -1 : 1);
            break
    }
    return g
}
const Fi = async (e, t, n) => {
    const {
        placement: o = "bottom",
        strategy: r = "absolute",
        middleware: s = [],
        platform: i
    } = n, c = s.filter(Boolean), l = await (i.isRTL == null ? void 0 : i.isRTL(t));
    let u = await i.getElementRects({
            reference: e,
            floating: t,
            strategy: r
        }),
        {
            x: d,
            y: f
        } = Yn(u, o, l),
        v = o,
        g = {},
        w = 0;
    for (let p = 0; p < c.length; p++) {
        const {
            name: h,
            fn: x
        } = c[p], {
            x: y,
            y: C,
            data: b,
            reset: S
        } = await x({
            x: d,
            y: f,
            initialPlacement: o,
            placement: v,
            strategy: r,
            middlewareData: g,
            rects: u,
            platform: i,
            elements: {
                reference: e,
                floating: t
            }
        });
        d = y ? ? d, f = C ? ? f, g = { ...g,
            [h]: { ...g[h],
                ...b
            }
        }, S && w <= 50 && (w++, typeof S == "object" && (S.placement && (v = S.placement), S.rects && (u = S.rects === !0 ? await i.getElementRects({
            reference: e,
            floating: t,
            strategy: r
        }) : S.rects), {
            x: d,
            y: f
        } = Yn(u, v, l)), p = -1)
    }
    return {
        x: d,
        y: f,
        placement: v,
        strategy: r,
        middlewareData: g
    }
};
async function qe(e, t) {
    var n;
    t === void 0 && (t = {});
    const {
        x: o,
        y: r,
        platform: s,
        rects: i,
        elements: c,
        strategy: l
    } = e, {
        boundary: u = "clippingAncestors",
        rootBoundary: d = "viewport",
        elementContext: f = "floating",
        altBoundary: v = !1,
        padding: g = 0
    } = ve(t, e), w = Po(g), h = c[v ? f === "floating" ? "reference" : "floating" : f], x = vt(await s.getClippingRect({
        element: (n = await (s.isElement == null ? void 0 : s.isElement(h))) == null || n ? h : h.contextElement || await (s.getDocumentElement == null ? void 0 : s.getDocumentElement(c.floating)),
        boundary: u,
        rootBoundary: d,
        strategy: l
    })), y = f === "floating" ? {
        x: o,
        y: r,
        width: i.floating.width,
        height: i.floating.height
    } : i.reference, C = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(c.floating)), b = await (s.isElement == null ? void 0 : s.isElement(C)) ? await (s.getScale == null ? void 0 : s.getScale(C)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }, S = vt(s.convertOffsetParentRelativeRectToViewportRelativeRect ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: c,
        rect: y,
        offsetParent: C,
        strategy: l
    }) : y);
    return {
        top: (x.top - S.top + w.top) / b.y,
        bottom: (S.bottom - x.bottom + w.bottom) / b.y,
        left: (x.left - S.left + w.left) / b.x,
        right: (S.right - x.right + w.right) / b.x
    }
}
const $i = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
            const {
                x: n,
                y: o,
                placement: r,
                rects: s,
                platform: i,
                elements: c,
                middlewareData: l
            } = t, {
                element: u,
                padding: d = 0
            } = ve(e, t) || {};
            if (u == null) return {};
            const f = Po(d),
                v = {
                    x: n,
                    y: o
                },
                g = Cn(r),
                w = yn(g),
                p = await i.getDimensions(u),
                h = g === "y",
                x = h ? "top" : "left",
                y = h ? "bottom" : "right",
                C = h ? "clientHeight" : "clientWidth",
                b = s.reference[w] + s.reference[g] - v[g] - s.floating[w],
                S = v[g] - s.reference[g],
                _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
            let E = _ ? _[C] : 0;
            (!E || !await (i.isElement == null ? void 0 : i.isElement(_))) && (E = c.floating[C] || s.floating[w]);
            const M = b / 2 - S / 2,
                N = E / 2 - p[w] / 2 - 1,
                D = ye(f[x], N),
                j = ye(f[y], N),
                F = D,
                k = E - p[w] - j,
                L = E / 2 - p[w] / 2 + M,
                W = rn(F, L, k),
                I = !l.arrow && Ue(r) != null && L !== W && s.reference[w] / 2 - (L < F ? D : j) - p[w] / 2 < 0,
                $ = I ? L < F ? L - F : L - k : 0;
            return {
                [g]: v[g] + $,
                data: {
                    [g]: W,
                    centerOffset: L - W - $,
                    ...I && {
                        alignmentOffset: $
                    }
                },
                reset: I
            }
        }
    }),
    Bi = function(e) {
        return e === void 0 && (e = {}), {
            name: "flip",
            options: e,
            async fn(t) {
                var n, o;
                const {
                    placement: r,
                    middlewareData: s,
                    rects: i,
                    initialPlacement: c,
                    platform: l,
                    elements: u
                } = t, {
                    mainAxis: d = !0,
                    crossAxis: f = !0,
                    fallbackPlacements: v,
                    fallbackStrategy: g = "bestFit",
                    fallbackAxisSideDirection: w = "none",
                    flipAlignment: p = !0,
                    ...h
                } = ve(e, t);
                if ((n = s.arrow) != null && n.alignmentOffset) return {};
                const x = he(r),
                    y = be(c),
                    C = he(c) === c,
                    b = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)),
                    S = v || (C || !p ? [mt(c)] : Ni(c)),
                    _ = w !== "none";
                !v && _ && S.push(...ki(c, p, w, b));
                const E = [c, ...S],
                    M = await qe(t, h),
                    N = [];
                let D = ((o = s.flip) == null ? void 0 : o.overflows) || [];
                if (d && N.push(M[x]), f) {
                    const L = Di(r, i, b);
                    N.push(M[L[0]], M[L[1]])
                }
                if (D = [...D, {
                        placement: r,
                        overflows: N
                    }], !N.every(L => L <= 0)) {
                    var j, F;
                    const L = (((j = s.flip) == null ? void 0 : j.index) || 0) + 1,
                        W = E[L];
                    if (W) return {
                        data: {
                            index: L,
                            overflows: D
                        },
                        reset: {
                            placement: W
                        }
                    };
                    let I = (F = D.filter($ => $.overflows[0] <= 0).sort(($, A) => $.overflows[1] - A.overflows[1])[0]) == null ? void 0 : F.placement;
                    if (!I) switch (g) {
                        case "bestFit":
                            {
                                var k;
                                const $ = (k = D.filter(A => {
                                    if (_) {
                                        const R = be(A.placement);
                                        return R === y || R === "y"
                                    }
                                    return !0
                                }).map(A => [A.placement, A.overflows.filter(R => R > 0).reduce((R, K) => R + K, 0)]).sort((A, R) => A[1] - R[1])[0]) == null ? void 0 : k[0];$ && (I = $);
                                break
                            }
                        case "initialPlacement":
                            I = c;
                            break
                    }
                    if (r !== I) return {
                        reset: {
                            placement: I
                        }
                    }
                }
                return {}
            }
        }
    };

function Xn(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}

function qn(e) {
    return Ai.some(t => e[t] >= 0)
}
const Wi = function(e) {
    return e === void 0 && (e = {}), {
        name: "hide",
        options: e,
        async fn(t) {
            const {
                rects: n
            } = t, {
                strategy: o = "referenceHidden",
                ...r
            } = ve(e, t);
            switch (o) {
                case "referenceHidden":
                    {
                        const s = await qe(t, { ...r,
                                elementContext: "reference"
                            }),
                            i = Xn(s, n.reference);
                        return {
                            data: {
                                referenceHiddenOffsets: i,
                                referenceHidden: qn(i)
                            }
                        }
                    }
                case "escaped":
                    {
                        const s = await qe(t, { ...r,
                                altBoundary: !0
                            }),
                            i = Xn(s, n.floating);
                        return {
                            data: {
                                escapedOffsets: i,
                                escaped: qn(i)
                            }
                        }
                    }
                default:
                    return {}
            }
        }
    }
};
async function Hi(e, t) {
    const {
        placement: n,
        platform: o,
        elements: r
    } = e, s = await (o.isRTL == null ? void 0 : o.isRTL(r.floating)), i = he(n), c = Ue(n), l = be(n) === "y", u = ["left", "top"].includes(i) ? -1 : 1, d = s && l ? -1 : 1, f = ve(t, e);
    let {
        mainAxis: v,
        crossAxis: g,
        alignmentAxis: w
    } = typeof f == "number" ? {
        mainAxis: f,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis
    };
    return c && typeof w == "number" && (g = c === "end" ? w * -1 : w), l ? {
        x: g * d,
        y: v * u
    } : {
        x: v * u,
        y: g * d
    }
}
const Vi = function(e) {
        return e === void 0 && (e = 0), {
            name: "offset",
            options: e,
            async fn(t) {
                var n, o;
                const {
                    x: r,
                    y: s,
                    placement: i,
                    middlewareData: c
                } = t, l = await Hi(t, e);
                return i === ((n = c.offset) == null ? void 0 : n.placement) && (o = c.arrow) != null && o.alignmentOffset ? {} : {
                    x: r + l.x,
                    y: s + l.y,
                    data: { ...l,
                        placement: i
                    }
                }
            }
        }
    },
    Ui = function(e) {
        return e === void 0 && (e = {}), {
            name: "shift",
            options: e,
            async fn(t) {
                const {
                    x: n,
                    y: o,
                    placement: r
                } = t, {
                    mainAxis: s = !0,
                    crossAxis: i = !1,
                    limiter: c = {
                        fn: h => {
                            let {
                                x,
                                y
                            } = h;
                            return {
                                x,
                                y
                            }
                        }
                    },
                    ...l
                } = ve(e, t), u = {
                    x: n,
                    y: o
                }, d = await qe(t, l), f = be(he(r)), v = xn(f);
                let g = u[v],
                    w = u[f];
                if (s) {
                    const h = v === "y" ? "top" : "left",
                        x = v === "y" ? "bottom" : "right",
                        y = g + d[h],
                        C = g - d[x];
                    g = rn(y, g, C)
                }
                if (i) {
                    const h = f === "y" ? "top" : "left",
                        x = f === "y" ? "bottom" : "right",
                        y = w + d[h],
                        C = w - d[x];
                    w = rn(y, w, C)
                }
                const p = c.fn({ ...t,
                    [v]: g,
                    [f]: w
                });
                return { ...p,
                    data: {
                        x: p.x - n,
                        y: p.y - o,
                        enabled: {
                            [v]: s,
                            [f]: i
                        }
                    }
                }
            }
        }
    },
    Ki = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(t) {
                const {
                    x: n,
                    y: o,
                    placement: r,
                    rects: s,
                    middlewareData: i
                } = t, {
                    offset: c = 0,
                    mainAxis: l = !0,
                    crossAxis: u = !0
                } = ve(e, t), d = {
                    x: n,
                    y: o
                }, f = be(r), v = xn(f);
                let g = d[v],
                    w = d[f];
                const p = ve(c, t),
                    h = typeof p == "number" ? {
                        mainAxis: p,
                        crossAxis: 0
                    } : {
                        mainAxis: 0,
                        crossAxis: 0,
                        ...p
                    };
                if (l) {
                    const C = v === "y" ? "height" : "width",
                        b = s.reference[v] - s.floating[C] + h.mainAxis,
                        S = s.reference[v] + s.reference[C] - h.mainAxis;
                    g < b ? g = b : g > S && (g = S)
                }
                if (u) {
                    var x, y;
                    const C = v === "y" ? "width" : "height",
                        b = ["top", "left"].includes(he(r)),
                        S = s.reference[f] - s.floating[C] + (b && ((x = i.offset) == null ? void 0 : x[f]) || 0) + (b ? 0 : h.crossAxis),
                        _ = s.reference[f] + s.reference[C] + (b ? 0 : ((y = i.offset) == null ? void 0 : y[f]) || 0) - (b ? h.crossAxis : 0);
                    w < S ? w = S : w > _ && (w = _)
                }
                return {
                    [v]: g,
                    [f]: w
                }
            }
        }
    },
    Gi = function(e) {
        return e === void 0 && (e = {}), {
            name: "size",
            options: e,
            async fn(t) {
                var n, o;
                const {
                    placement: r,
                    rects: s,
                    platform: i,
                    elements: c
                } = t, {
                    apply: l = () => {},
                    ...u
                } = ve(e, t), d = await qe(t, u), f = he(r), v = Ue(r), g = be(r) === "y", {
                    width: w,
                    height: p
                } = s.floating;
                let h, x;
                f === "top" || f === "bottom" ? (h = f, x = v === (await (i.isRTL == null ? void 0 : i.isRTL(c.floating)) ? "start" : "end") ? "left" : "right") : (x = f, h = v === "end" ? "top" : "bottom");
                const y = p - d.top - d.bottom,
                    C = w - d.left - d.right,
                    b = ye(p - d[h], y),
                    S = ye(w - d[x], C),
                    _ = !t.middlewareData.shift;
                let E = b,
                    M = S;
                if ((n = t.middlewareData.shift) != null && n.enabled.x && (M = C), (o = t.middlewareData.shift) != null && o.enabled.y && (E = y), _ && !v) {
                    const D = Q(d.left, 0),
                        j = Q(d.right, 0),
                        F = Q(d.top, 0),
                        k = Q(d.bottom, 0);
                    g ? M = w - 2 * (D !== 0 || j !== 0 ? D + j : Q(d.left, d.right)) : E = p - 2 * (F !== 0 || k !== 0 ? F + k : Q(d.top, d.bottom))
                }
                await l({ ...t,
                    availableWidth: M,
                    availableHeight: E
                });
                const N = await i.getDimensions(c.floating);
                return w !== N.width || p !== N.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function Pt() {
    return typeof window < "u"
}

function Ke(e) {
    return To(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function J(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}

function fe(e) {
    var t;
    return (t = (To(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}

function To(e) {
    return Pt() ? e instanceof Node || e instanceof J(e).Node : !1
}

function se(e) {
    return Pt() ? e instanceof Element || e instanceof J(e).Element : !1
}

function ue(e) {
    return Pt() ? e instanceof HTMLElement || e instanceof J(e).HTMLElement : !1
}

function Zn(e) {
    return !Pt() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof J(e).ShadowRoot
}

function et(e) {
    const {
        overflow: t,
        overflowX: n,
        overflowY: o,
        display: r
    } = ie(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + o + n) && !["inline", "contents"].includes(r)
}

function zi(e) {
    return ["table", "td", "th"].includes(Ke(e))
}

function Tt(e) {
    return [":popover-open", ":modal"].some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    })
}

function bn(e) {
    const t = Sn(),
        n = se(e) ? ie(e) : e;
    return n.transform !== "none" || n.perspective !== "none" || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || ["transform", "perspective", "filter"].some(o => (n.willChange || "").includes(o)) || ["paint", "layout", "strict", "content"].some(o => (n.contain || "").includes(o))
}

function Yi(e) {
    let t = Se(e);
    for (; ue(t) && !We(t);) {
        if (bn(t)) return t;
        if (Tt(t)) return null;
        t = Se(t)
    }
    return null
}

function Sn() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}

function We(e) {
    return ["html", "body", "#document"].includes(Ke(e))
}

function ie(e) {
    return J(e).getComputedStyle(e)
}

function Mt(e) {
    return se(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function Se(e) {
    if (Ke(e) === "html") return e;
    const t = e.assignedSlot || e.parentNode || Zn(e) && e.host || fe(e);
    return Zn(t) ? t.host : t
}

function Mo(e) {
    const t = Se(e);
    return We(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : ue(t) && et(t) ? t : Mo(t)
}

function Ze(e, t, n) {
    var o;
    t === void 0 && (t = []), n === void 0 && (n = !0);
    const r = Mo(e),
        s = r === ((o = e.ownerDocument) == null ? void 0 : o.body),
        i = J(r);
    if (s) {
        const c = an(i);
        return t.concat(i, i.visualViewport || [], et(r) ? r : [], c && n ? Ze(c) : [])
    }
    return t.concat(r, Ze(r, [], n))
}

function an(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function _o(e) {
    const t = ie(e);
    let n = parseFloat(t.width) || 0,
        o = parseFloat(t.height) || 0;
    const r = ue(e),
        s = r ? e.offsetWidth : n,
        i = r ? e.offsetHeight : o,
        c = pt(n) !== s || pt(o) !== i;
    return c && (n = s, o = i), {
        width: n,
        height: o,
        $: c
    }
}

function En(e) {
    return se(e) ? e : e.contextElement
}

function Fe(e) {
    const t = En(e);
    if (!ue(t)) return Ce(1);
    const n = t.getBoundingClientRect(),
        {
            width: o,
            height: r,
            $: s
        } = _o(t);
    let i = (s ? pt(n.width) : n.width) / o,
        c = (s ? pt(n.height) : n.height) / r;
    return (!i || !Number.isFinite(i)) && (i = 1), (!c || !Number.isFinite(c)) && (c = 1), {
        x: i,
        y: c
    }
}
const Xi = Ce(0);

function Ao(e) {
    const t = J(e);
    return !Sn() || !t.visualViewport ? Xi : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}

function qi(e, t, n) {
    return t === void 0 && (t = !1), !n || t && n !== J(e) ? !1 : t
}

function _e(e, t, n, o) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    const r = e.getBoundingClientRect(),
        s = En(e);
    let i = Ce(1);
    t && (o ? se(o) && (i = Fe(o)) : i = Fe(e));
    const c = qi(s, n, o) ? Ao(s) : Ce(0);
    let l = (r.left + c.x) / i.x,
        u = (r.top + c.y) / i.y,
        d = r.width / i.x,
        f = r.height / i.y;
    if (s) {
        const v = J(s),
            g = o && se(o) ? J(o) : o;
        let w = v,
            p = an(w);
        for (; p && o && g !== w;) {
            const h = Fe(p),
                x = p.getBoundingClientRect(),
                y = ie(p),
                C = x.left + (p.clientLeft + parseFloat(y.paddingLeft)) * h.x,
                b = x.top + (p.clientTop + parseFloat(y.paddingTop)) * h.y;
            l *= h.x, u *= h.y, d *= h.x, f *= h.y, l += C, u += b, w = J(p), p = an(w)
        }
    }
    return vt({
        width: d,
        height: f,
        x: l,
        y: u
    })
}

function Zi(e) {
    let {
        elements: t,
        rect: n,
        offsetParent: o,
        strategy: r
    } = e;
    const s = r === "fixed",
        i = fe(o),
        c = t ? Tt(t.floating) : !1;
    if (o === i || c && s) return n;
    let l = {
            scrollLeft: 0,
            scrollTop: 0
        },
        u = Ce(1);
    const d = Ce(0),
        f = ue(o);
    if ((f || !f && !s) && ((Ke(o) !== "body" || et(i)) && (l = Mt(o)), ue(o))) {
        const v = _e(o);
        u = Fe(o), d.x = v.x + o.clientLeft, d.y = v.y + o.clientTop
    }
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + d.x,
        y: n.y * u.y - l.scrollTop * u.y + d.y
    }
}

function Qi(e) {
    return Array.from(e.getClientRects())
}

function cn(e, t) {
    const n = Mt(e).scrollLeft;
    return t ? t.left + n : _e(fe(e)).left + n
}

function Ji(e) {
    const t = fe(e),
        n = Mt(e),
        o = e.ownerDocument.body,
        r = Q(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth),
        s = Q(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight);
    let i = -n.scrollLeft + cn(e);
    const c = -n.scrollTop;
    return ie(o).direction === "rtl" && (i += Q(t.clientWidth, o.clientWidth) - r), {
        width: r,
        height: s,
        x: i,
        y: c
    }
}

function ea(e, t) {
    const n = J(e),
        o = fe(e),
        r = n.visualViewport;
    let s = o.clientWidth,
        i = o.clientHeight,
        c = 0,
        l = 0;
    if (r) {
        s = r.width, i = r.height;
        const u = Sn();
        (!u || u && t === "fixed") && (c = r.offsetLeft, l = r.offsetTop)
    }
    return {
        width: s,
        height: i,
        x: c,
        y: l
    }
}

function ta(e, t) {
    const n = _e(e, !0, t === "fixed"),
        o = n.top + e.clientTop,
        r = n.left + e.clientLeft,
        s = ue(e) ? Fe(e) : Ce(1),
        i = e.clientWidth * s.x,
        c = e.clientHeight * s.y,
        l = r * s.x,
        u = o * s.y;
    return {
        width: i,
        height: c,
        x: l,
        y: u
    }
}

function Qn(e, t, n) {
    let o;
    if (t === "viewport") o = ea(e, n);
    else if (t === "document") o = Ji(fe(e));
    else if (se(t)) o = ta(t, n);
    else {
        const r = Ao(e);
        o = { ...t,
            x: t.x - r.x,
            y: t.y - r.y
        }
    }
    return vt(o)
}

function Io(e, t) {
    const n = Se(e);
    return n === t || !se(n) || We(n) ? !1 : ie(n).position === "fixed" || Io(n, t)
}

function na(e, t) {
    const n = t.get(e);
    if (n) return n;
    let o = Ze(e, [], !1).filter(c => se(c) && Ke(c) !== "body"),
        r = null;
    const s = ie(e).position === "fixed";
    let i = s ? Se(e) : e;
    for (; se(i) && !We(i);) {
        const c = ie(i),
            l = bn(i);
        !l && c.position === "fixed" && (r = null), (s ? !l && !r : !l && c.position === "static" && !!r && ["absolute", "fixed"].includes(r.position) || et(i) && !l && Io(e, i)) ? o = o.filter(d => d !== i) : r = c, i = Se(i)
    }
    return t.set(e, o), o
}

function oa(e) {
    let {
        element: t,
        boundary: n,
        rootBoundary: o,
        strategy: r
    } = e;
    const i = [...n === "clippingAncestors" ? Tt(t) ? [] : na(t, this._c) : [].concat(n), o],
        c = i[0],
        l = i.reduce((u, d) => {
            const f = Qn(t, d, r);
            return u.top = Q(f.top, u.top), u.right = ye(f.right, u.right), u.bottom = ye(f.bottom, u.bottom), u.left = Q(f.left, u.left), u
        }, Qn(t, c, r));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}

function ra(e) {
    const {
        width: t,
        height: n
    } = _o(e);
    return {
        width: t,
        height: n
    }
}

function sa(e, t, n) {
    const o = ue(t),
        r = fe(t),
        s = n === "fixed",
        i = _e(e, !0, s, t);
    let c = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = Ce(0);
    if (o || !o && !s)
        if ((Ke(t) !== "body" || et(r)) && (c = Mt(t)), o) {
            const g = _e(t, !0, s, t);
            l.x = g.x + t.clientLeft, l.y = g.y + t.clientTop
        } else r && (l.x = cn(r));
    let u = 0,
        d = 0;
    if (r && !o && !s) {
        const g = r.getBoundingClientRect();
        d = g.top + c.scrollTop, u = g.left + c.scrollLeft - cn(r, g)
    }
    const f = i.left + c.scrollLeft - l.x - u,
        v = i.top + c.scrollTop - l.y - d;
    return {
        x: f,
        y: v,
        width: i.width,
        height: i.height
    }
}

function zt(e) {
    return ie(e).position === "static"
}

function Jn(e, t) {
    if (!ue(e) || ie(e).position === "fixed") return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return fe(e) === n && (n = n.ownerDocument.body), n
}

function Oo(e, t) {
    const n = J(e);
    if (Tt(e)) return n;
    if (!ue(e)) {
        let r = Se(e);
        for (; r && !We(r);) {
            if (se(r) && !zt(r)) return r;
            r = Se(r)
        }
        return n
    }
    let o = Jn(e, t);
    for (; o && zi(o) && zt(o);) o = Jn(o, t);
    return o && We(o) && zt(o) && !bn(o) ? n : o || Yi(e) || n
}
const ia = async function(e) {
    const t = this.getOffsetParent || Oo,
        n = this.getDimensions,
        o = await n(e.floating);
    return {
        reference: sa(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: o.width,
            height: o.height
        }
    }
};

function aa(e) {
    return ie(e).direction === "rtl"
}
const ca = {
    convertOffsetParentRelativeRectToViewportRelativeRect: Zi,
    getDocumentElement: fe,
    getClippingRect: oa,
    getOffsetParent: Oo,
    getElementRects: ia,
    getClientRects: Qi,
    getDimensions: ra,
    getScale: Fe,
    isElement: se,
    isRTL: aa
};

function la(e, t) {
    let n = null,
        o;
    const r = fe(e);

    function s() {
        var c;
        clearTimeout(o), (c = n) == null || c.disconnect(), n = null
    }

    function i(c, l) {
        c === void 0 && (c = !1), l === void 0 && (l = 1), s();
        const {
            left: u,
            top: d,
            width: f,
            height: v
        } = e.getBoundingClientRect();
        if (c || t(), !f || !v) return;
        const g = st(d),
            w = st(r.clientWidth - (u + f)),
            p = st(r.clientHeight - (d + v)),
            h = st(u),
            y = {
                rootMargin: -g + "px " + -w + "px " + -p + "px " + -h + "px",
                threshold: Q(0, ye(1, l)) || 1
            };
        let C = !0;

        function b(S) {
            const _ = S[0].intersectionRatio;
            if (_ !== l) {
                if (!C) return i();
                _ ? i(!1, _) : o = setTimeout(() => {
                    i(!1, 1e-7)
                }, 1e3)
            }
            C = !1
        }
        try {
            n = new IntersectionObserver(b, { ...y,
                root: r.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(b, y)
        }
        n.observe(e)
    }
    return i(!0), s
}

function ua(e, t, n, o) {
    o === void 0 && (o = {});
    const {
        ancestorScroll: r = !0,
        ancestorResize: s = !0,
        elementResize: i = typeof ResizeObserver == "function",
        layoutShift: c = typeof IntersectionObserver == "function",
        animationFrame: l = !1
    } = o, u = En(e), d = r || s ? [...u ? Ze(u) : [], ...Ze(t)] : [];
    d.forEach(x => {
        r && x.addEventListener("scroll", n, {
            passive: !0
        }), s && x.addEventListener("resize", n)
    });
    const f = u && c ? la(u, n) : null;
    let v = -1,
        g = null;
    i && (g = new ResizeObserver(x => {
        let [y] = x;
        y && y.target === u && g && (g.unobserve(t), cancelAnimationFrame(v), v = requestAnimationFrame(() => {
            var C;
            (C = g) == null || C.observe(t)
        })), n()
    }), u && !l && g.observe(u), g.observe(t));
    let w, p = l ? _e(e) : null;
    l && h();

    function h() {
        const x = _e(e);
        p && (x.x !== p.x || x.y !== p.y || x.width !== p.width || x.height !== p.height) && n(), p = x, w = requestAnimationFrame(h)
    }
    return n(), () => {
        var x;
        d.forEach(y => {
            r && y.removeEventListener("scroll", n), s && y.removeEventListener("resize", n)
        }), f ? .(), (x = g) == null || x.disconnect(), g = null, l && cancelAnimationFrame(w)
    }
}
const da = Vi,
    fa = Ui,
    pa = Bi,
    ma = Gi,
    va = Wi,
    eo = $i,
    ha = Ki,
    ga = (e, t, n) => {
        const o = new Map,
            r = {
                platform: ca,
                ...n
            },
            s = { ...r.platform,
                _c: o
            };
        return Fi(e, t, { ...r,
            platform: s
        })
    };
var ut = typeof document < "u" ? a.useLayoutEffect : a.useEffect;

function ht(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == "function" && e.toString() === t.toString()) return !0;
    let n, o, r;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length, n !== t.length) return !1;
            for (o = n; o-- !== 0;)
                if (!ht(e[o], t[o])) return !1;
            return !0
        }
        if (r = Object.keys(e), n = r.length, n !== Object.keys(t).length) return !1;
        for (o = n; o-- !== 0;)
            if (!{}.hasOwnProperty.call(t, r[o])) return !1;
        for (o = n; o-- !== 0;) {
            const s = r[o];
            if (!(s === "_owner" && e.$$typeof) && !ht(e[s], t[s])) return !1
        }
        return !0
    }
    return e !== e && t !== t
}

function Do(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function to(e, t) {
    const n = Do(e);
    return Math.round(t * n) / n
}

function Yt(e) {
    const t = a.useRef(e);
    return ut(() => {
        t.current = e
    }), t
}

function wa(e) {
    e === void 0 && (e = {});
    const {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: o = [],
        platform: r,
        elements: {
            reference: s,
            floating: i
        } = {},
        transform: c = !0,
        whileElementsMounted: l,
        open: u
    } = e, [d, f] = a.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    }), [v, g] = a.useState(o);
    ht(v, o) || g(o);
    const [w, p] = a.useState(null), [h, x] = a.useState(null), y = a.useCallback(A => {
        A !== _.current && (_.current = A, p(A))
    }, []), C = a.useCallback(A => {
        A !== E.current && (E.current = A, x(A))
    }, []), b = s || w, S = i || h, _ = a.useRef(null), E = a.useRef(null), M = a.useRef(d), N = l != null, D = Yt(l), j = Yt(r), F = Yt(u), k = a.useCallback(() => {
        if (!_.current || !E.current) return;
        const A = {
            placement: t,
            strategy: n,
            middleware: v
        };
        j.current && (A.platform = j.current), ga(_.current, E.current, A).then(R => {
            const K = { ...R,
                isPositioned: F.current !== !1
            };
            L.current && !ht(M.current, K) && (M.current = K, bt.flushSync(() => {
                f(K)
            }))
        })
    }, [v, t, n, j, F]);
    ut(() => {
        u === !1 && M.current.isPositioned && (M.current.isPositioned = !1, f(A => ({ ...A,
            isPositioned: !1
        })))
    }, [u]);
    const L = a.useRef(!1);
    ut(() => (L.current = !0, () => {
        L.current = !1
    }), []), ut(() => {
        if (b && (_.current = b), S && (E.current = S), b && S) {
            if (D.current) return D.current(b, S, k);
            k()
        }
    }, [b, S, k, D, N]);
    const W = a.useMemo(() => ({
            reference: _,
            floating: E,
            setReference: y,
            setFloating: C
        }), [y, C]),
        I = a.useMemo(() => ({
            reference: b,
            floating: S
        }), [b, S]),
        $ = a.useMemo(() => {
            const A = {
                position: n,
                left: 0,
                top: 0
            };
            if (!I.floating) return A;
            const R = to(I.floating, d.x),
                K = to(I.floating, d.y);
            return c ? { ...A,
                transform: "translate(" + R + "px, " + K + "px)",
                ...Do(I.floating) >= 1.5 && {
                    willChange: "transform"
                }
            } : {
                position: n,
                left: R,
                top: K
            }
        }, [n, c, I.floating, d.x, d.y]);
    return a.useMemo(() => ({ ...d,
        update: k,
        refs: W,
        elements: I,
        floatingStyles: $
    }), [d, k, W, I, $])
}
const xa = e => {
        function t(n) {
            return {}.hasOwnProperty.call(n, "current")
        }
        return {
            name: "arrow",
            options: e,
            fn(n) {
                const {
                    element: o,
                    padding: r
                } = typeof e == "function" ? e(n) : e;
                return o && t(o) ? o.current != null ? eo({
                    element: o.current,
                    padding: r
                }).fn(n) : {} : o ? eo({
                    element: o,
                    padding: r
                }).fn(n) : {}
            }
        }
    },
    ya = (e, t) => ({ ...da(e),
        options: [e, t]
    }),
    Ca = (e, t) => ({ ...fa(e),
        options: [e, t]
    }),
    ba = (e, t) => ({ ...ha(e),
        options: [e, t]
    }),
    Sa = (e, t) => ({ ...pa(e),
        options: [e, t]
    }),
    Ea = (e, t) => ({ ...ma(e),
        options: [e, t]
    }),
    Ra = (e, t) => ({ ...va(e),
        options: [e, t]
    }),
    Pa = (e, t) => ({ ...xa(e),
        options: [e, t]
    });
var Ta = "Arrow",
    No = a.forwardRef((e, t) => {
        const {
            children: n,
            width: o = 10,
            height: r = 5,
            ...s
        } = e;
        return m.jsx(O.svg, { ...s,
            ref: t,
            width: o,
            height: r,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? n : m.jsx("polygon", {
                points: "0,0 30,0 15,10"
            })
        })
    });
No.displayName = Ta;
var Ma = No;

function _a(e) {
    const [t, n] = a.useState(void 0);
    return z(() => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const o = new ResizeObserver(r => {
                if (!Array.isArray(r) || !r.length) return;
                const s = r[0];
                let i, c;
                if ("borderBoxSize" in s) {
                    const l = s.borderBoxSize,
                        u = Array.isArray(l) ? l[0] : l;
                    i = u.inlineSize, c = u.blockSize
                } else i = e.offsetWidth, c = e.offsetHeight;
                n({
                    width: i,
                    height: c
                })
            });
            return o.observe(e, {
                box: "border-box"
            }), () => o.unobserve(e)
        } else n(void 0)
    }, [e]), t
}
var Rn = "Popper",
    [Lo, Ge] = ge(Rn),
    [Aa, ko] = Lo(Rn),
    jo = e => {
        const {
            __scopePopper: t,
            children: n
        } = e, [o, r] = a.useState(null);
        return m.jsx(Aa, {
            scope: t,
            anchor: o,
            onAnchorChange: r,
            children: n
        })
    };
jo.displayName = Rn;
var Fo = "PopperAnchor",
    $o = a.forwardRef((e, t) => {
        const {
            __scopePopper: n,
            virtualRef: o,
            ...r
        } = e, s = ko(Fo, n), i = a.useRef(null), c = B(t, i);
        return a.useEffect(() => {
            s.onAnchorChange(o ? .current || i.current)
        }), o ? null : m.jsx(O.div, { ...r,
            ref: c
        })
    });
$o.displayName = Fo;
var Pn = "PopperContent",
    [Ia, Oa] = Lo(Pn),
    Bo = a.forwardRef((e, t) => {
        const {
            __scopePopper: n,
            side: o = "bottom",
            sideOffset: r = 0,
            align: s = "center",
            alignOffset: i = 0,
            arrowPadding: c = 0,
            avoidCollisions: l = !0,
            collisionBoundary: u = [],
            collisionPadding: d = 0,
            sticky: f = "partial",
            hideWhenDetached: v = !1,
            updatePositionStrategy: g = "optimized",
            onPlaced: w,
            ...p
        } = e, h = ko(Pn, n), [x, y] = a.useState(null), C = B(t, T => y(T)), [b, S] = a.useState(null), _ = _a(b), E = _ ? .width ? ? 0, M = _ ? .height ? ? 0, N = o + (s !== "center" ? "-" + s : ""), D = typeof d == "number" ? d : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...d
        }, j = Array.isArray(u) ? u : [u], F = j.length > 0, k = {
            padding: D,
            boundary: j.filter(Na),
            altBoundary: F
        }, {
            refs: L,
            floatingStyles: W,
            placement: I,
            isPositioned: $,
            middlewareData: A
        } = wa({
            strategy: "fixed",
            placement: N,
            whileElementsMounted: (...T) => ua(...T, {
                animationFrame: g === "always"
            }),
            elements: {
                reference: h.anchor
            },
            middleware: [ya({
                mainAxis: r + M,
                alignmentAxis: i
            }), l && Ca({
                mainAxis: !0,
                crossAxis: !1,
                limiter: f === "partial" ? ba() : void 0,
                ...k
            }), l && Sa({ ...k
            }), Ea({ ...k,
                apply: ({
                    elements: T,
                    rects: H,
                    availableWidth: X,
                    availableHeight: V
                }) => {
                    const {
                        width: U,
                        height: G
                    } = H.reference, te = T.floating.style;
                    te.setProperty("--radix-popper-available-width", `${X}px`), te.setProperty("--radix-popper-available-height", `${V}px`), te.setProperty("--radix-popper-anchor-width", `${U}px`), te.setProperty("--radix-popper-anchor-height", `${G}px`)
                }
            }), b && Pa({
                element: b,
                padding: c
            }), La({
                arrowWidth: E,
                arrowHeight: M
            }), v && Ra({
                strategy: "referenceHidden",
                ...k
            })]
        }), [R, K] = Vo(I), Y = le(w);
        z(() => {
            $ && Y ? .()
        }, [$, Y]);
        const oe = A.arrow ? .x,
            pe = A.arrow ? .y,
            ee = A.arrow ? .centerOffset !== 0,
            [me, Z] = a.useState();
        return z(() => {
            x && Z(window.getComputedStyle(x).zIndex)
        }, [x]), m.jsx("div", {
            ref: L.setFloating,
            "data-radix-popper-content-wrapper": "",
            style: { ...W,
                transform: $ ? W.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: me,
                "--radix-popper-transform-origin": [A.transformOrigin ? .x, A.transformOrigin ? .y].join(" "),
                ...A.hide ? .referenceHidden && {
                    visibility: "hidden",
                    pointerEvents: "none"
                }
            },
            dir: e.dir,
            children: m.jsx(Ia, {
                scope: n,
                placedSide: R,
                onArrowChange: S,
                arrowX: oe,
                arrowY: pe,
                shouldHideArrow: ee,
                children: m.jsx(O.div, {
                    "data-side": R,
                    "data-align": K,
                    ...p,
                    ref: C,
                    style: { ...p.style,
                        animation: $ ? void 0 : "none"
                    }
                })
            })
        })
    });
Bo.displayName = Pn;
var Wo = "PopperArrow",
    Da = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right"
    },
    Ho = a.forwardRef(function(t, n) {
        const {
            __scopePopper: o,
            ...r
        } = t, s = Oa(Wo, o), i = Da[s.placedSide];
        return m.jsx("span", {
            ref: s.onArrowChange,
            style: {
                position: "absolute",
                left: s.arrowX,
                top: s.arrowY,
                [i]: 0,
                transformOrigin: {
                    top: "",
                    right: "0 0",
                    bottom: "center 0",
                    left: "100% 0"
                }[s.placedSide],
                transform: {
                    top: "translateY(100%)",
                    right: "translateY(50%) rotate(90deg) translateX(-50%)",
                    bottom: "rotate(180deg)",
                    left: "translateY(50%) rotate(-90deg) translateX(50%)"
                }[s.placedSide],
                visibility: s.shouldHideArrow ? "hidden" : void 0
            },
            children: m.jsx(Ma, { ...r,
                ref: n,
                style: { ...r.style,
                    display: "block"
                }
            })
        })
    });
Ho.displayName = Wo;

function Na(e) {
    return e !== null
}
var La = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        const {
            placement: n,
            rects: o,
            middlewareData: r
        } = t, i = r.arrow ? .centerOffset !== 0, c = i ? 0 : e.arrowWidth, l = i ? 0 : e.arrowHeight, [u, d] = Vo(n), f = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[d], v = (r.arrow ? .x ? ? 0) + c / 2, g = (r.arrow ? .y ? ? 0) + l / 2;
        let w = "",
            p = "";
        return u === "bottom" ? (w = i ? f : `${v}px`, p = `${-l}px`) : u === "top" ? (w = i ? f : `${v}px`, p = `${o.floating.height+l}px`) : u === "right" ? (w = `${-l}px`, p = i ? f : `${g}px`) : u === "left" && (w = `${o.floating.width+l}px`, p = i ? f : `${g}px`), {
            data: {
                x: w,
                y: p
            }
        }
    }
});

function Vo(e) {
    const [t, n = "center"] = e.split("-");
    return [t, n]
}
var Uo = jo,
    Tn = $o,
    Mn = Bo,
    _n = Ho,
    [_t, Gu] = ge("Tooltip", [Ge]),
    An = Ge(),
    Ko = "TooltipProvider",
    ka = 700,
    no = "tooltip.open",
    [ja, Go] = _t(Ko),
    zo = e => {
        const {
            __scopeTooltip: t,
            delayDuration: n = ka,
            skipDelayDuration: o = 300,
            disableHoverableContent: r = !1,
            children: s
        } = e, i = a.useRef(!0), c = a.useRef(!1), l = a.useRef(0);
        return a.useEffect(() => {
            const u = l.current;
            return () => window.clearTimeout(u)
        }, []), m.jsx(ja, {
            scope: t,
            isOpenDelayedRef: i,
            delayDuration: n,
            onOpen: a.useCallback(() => {
                window.clearTimeout(l.current), i.current = !1
            }, []),
            onClose: a.useCallback(() => {
                window.clearTimeout(l.current), l.current = window.setTimeout(() => i.current = !0, o)
            }, [o]),
            isPointerInTransitRef: c,
            onPointerInTransitChange: a.useCallback(u => {
                c.current = u
            }, []),
            disableHoverableContent: r,
            children: s
        })
    };
zo.displayName = Ko;
var Yo = "Tooltip",
    [zu, At] = _t(Yo),
    ln = "TooltipTrigger",
    Fa = a.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...o
        } = e, r = At(ln, n), s = Go(ln, n), i = An(n), c = a.useRef(null), l = B(t, c, r.onTriggerChange), u = a.useRef(!1), d = a.useRef(!1), f = a.useCallback(() => u.current = !1, []);
        return a.useEffect(() => () => document.removeEventListener("pointerup", f), [f]), m.jsx(Tn, {
            asChild: !0,
            ...i,
            children: m.jsx(O.button, {
                "aria-describedby": r.open ? r.contentId : void 0,
                "data-state": r.stateAttribute,
                ...o,
                ref: l,
                onPointerMove: P(e.onPointerMove, v => {
                    v.pointerType !== "touch" && !d.current && !s.isPointerInTransitRef.current && (r.onTriggerEnter(), d.current = !0)
                }),
                onPointerLeave: P(e.onPointerLeave, () => {
                    r.onTriggerLeave(), d.current = !1
                }),
                onPointerDown: P(e.onPointerDown, () => {
                    r.open && r.onClose(), u.current = !0, document.addEventListener("pointerup", f, {
                        once: !0
                    })
                }),
                onFocus: P(e.onFocus, () => {
                    u.current || r.onOpen()
                }),
                onBlur: P(e.onBlur, r.onClose),
                onClick: P(e.onClick, r.onClose)
            })
        })
    });
Fa.displayName = ln;
var $a = "TooltipPortal",
    [Yu, Ba] = _t($a, {
        forceMount: void 0
    }),
    He = "TooltipContent",
    Xo = a.forwardRef((e, t) => {
        const n = Ba(He, e.__scopeTooltip),
            {
                forceMount: o = n.forceMount,
                side: r = "top",
                ...s
            } = e,
            i = At(He, e.__scopeTooltip);
        return m.jsx(de, {
            present: o || i.open,
            children: i.disableHoverableContent ? m.jsx(qo, {
                side: r,
                ...s,
                ref: t
            }) : m.jsx(Wa, {
                side: r,
                ...s,
                ref: t
            })
        })
    }),
    Wa = a.forwardRef((e, t) => {
        const n = At(He, e.__scopeTooltip),
            o = Go(He, e.__scopeTooltip),
            r = a.useRef(null),
            s = B(t, r),
            [i, c] = a.useState(null),
            {
                trigger: l,
                onClose: u
            } = n,
            d = r.current,
            {
                onPointerInTransitChange: f
            } = o,
            v = a.useCallback(() => {
                c(null), f(!1)
            }, [f]),
            g = a.useCallback((w, p) => {
                const h = w.currentTarget,
                    x = {
                        x: w.clientX,
                        y: w.clientY
                    },
                    y = Ga(x, h.getBoundingClientRect()),
                    C = za(x, y),
                    b = Ya(p.getBoundingClientRect()),
                    S = qa([...C, ...b]);
                c(S), f(!0)
            }, [f]);
        return a.useEffect(() => () => v(), [v]), a.useEffect(() => {
            if (l && d) {
                const w = h => g(h, d),
                    p = h => g(h, l);
                return l.addEventListener("pointerleave", w), d.addEventListener("pointerleave", p), () => {
                    l.removeEventListener("pointerleave", w), d.removeEventListener("pointerleave", p)
                }
            }
        }, [l, d, g, v]), a.useEffect(() => {
            if (i) {
                const w = p => {
                    const h = p.target,
                        x = {
                            x: p.clientX,
                            y: p.clientY
                        },
                        y = l ? .contains(h) || d ? .contains(h),
                        C = !Xa(x, i);
                    y ? v() : C && (v(), u())
                };
                return document.addEventListener("pointermove", w), () => document.removeEventListener("pointermove", w)
            }
        }, [l, d, i, u, v]), m.jsx(qo, { ...e,
            ref: s
        })
    }),
    [Ha, Va] = _t(Yo, {
        isInside: !1
    }),
    Ua = ai("TooltipContent"),
    qo = a.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            children: o,
            "aria-label": r,
            onEscapeKeyDown: s,
            onPointerDownOutside: i,
            ...c
        } = e, l = At(He, n), u = An(n), {
            onClose: d
        } = l;
        return a.useEffect(() => (document.addEventListener(no, d), () => document.removeEventListener(no, d)), [d]), a.useEffect(() => {
            if (l.trigger) {
                const f = v => {
                    v.target ? .contains(l.trigger) && d()
                };
                return window.addEventListener("scroll", f, {
                    capture: !0
                }), () => window.removeEventListener("scroll", f, {
                    capture: !0
                })
            }
        }, [l.trigger, d]), m.jsx(Ve, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: s,
            onPointerDownOutside: i,
            onFocusOutside: f => f.preventDefault(),
            onDismiss: d,
            children: m.jsxs(Mn, {
                "data-state": l.stateAttribute,
                ...u,
                ...c,
                ref: t,
                style: { ...c.style,
                    "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                },
                children: [m.jsx(Ua, {
                    children: o
                }), m.jsx(Ha, {
                    scope: n,
                    isInside: !0,
                    children: m.jsx(Ti, {
                        id: l.contentId,
                        role: "tooltip",
                        children: r || o
                    })
                })]
            })
        })
    });
Xo.displayName = He;
var Zo = "TooltipArrow",
    Ka = a.forwardRef((e, t) => {
        const {
            __scopeTooltip: n,
            ...o
        } = e, r = An(n);
        return Va(Zo, n).isInside ? null : m.jsx(_n, { ...r,
            ...o,
            ref: t
        })
    });
Ka.displayName = Zo;

function Ga(e, t) {
    const n = Math.abs(t.top - e.y),
        o = Math.abs(t.bottom - e.y),
        r = Math.abs(t.right - e.x),
        s = Math.abs(t.left - e.x);
    switch (Math.min(n, o, r, s)) {
        case s:
            return "left";
        case r:
            return "right";
        case n:
            return "top";
        case o:
            return "bottom";
        default:
            throw new Error("unreachable")
    }
}

function za(e, t, n = 5) {
    const o = [];
    switch (t) {
        case "top":
            o.push({
                x: e.x - n,
                y: e.y + n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "bottom":
            o.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y - n
            });
            break;
        case "left":
            o.push({
                x: e.x + n,
                y: e.y - n
            }, {
                x: e.x + n,
                y: e.y + n
            });
            break;
        case "right":
            o.push({
                x: e.x - n,
                y: e.y - n
            }, {
                x: e.x - n,
                y: e.y + n
            });
            break
    }
    return o
}

function Ya(e) {
    const {
        top: t,
        right: n,
        bottom: o,
        left: r
    } = e;
    return [{
        x: r,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: o
    }, {
        x: r,
        y: o
    }]
}

function Xa(e, t) {
    const {
        x: n,
        y: o
    } = e;
    let r = !1;
    for (let s = 0, i = t.length - 1; s < t.length; i = s++) {
        const c = t[s],
            l = t[i],
            u = c.x,
            d = c.y,
            f = l.x,
            v = l.y;
        d > o != v > o && n < (f - u) * (o - d) / (v - d) + u && (r = !r)
    }
    return r
}

function qa(e) {
    const t = e.slice();
    return t.sort((n, o) => n.x < o.x ? -1 : n.x > o.x ? 1 : n.y < o.y ? -1 : n.y > o.y ? 1 : 0), Za(t)
}

function Za(e) {
    if (e.length <= 1) return e.slice();
    const t = [];
    for (let o = 0; o < e.length; o++) {
        const r = e[o];
        for (; t.length >= 2;) {
            const s = t[t.length - 1],
                i = t[t.length - 2];
            if ((s.x - i.x) * (r.y - i.y) >= (s.y - i.y) * (r.x - i.x)) t.pop();
            else break
        }
        t.push(r)
    }
    t.pop();
    const n = [];
    for (let o = e.length - 1; o >= 0; o--) {
        const r = e[o];
        for (; n.length >= 2;) {
            const s = n[n.length - 1],
                i = n[n.length - 2];
            if ((s.x - i.x) * (r.y - i.y) >= (s.y - i.y) * (r.x - i.x)) n.pop();
            else break
        }
        n.push(r)
    }
    return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var Xu = zo,
    qu = Xo,
    Xt = "focusScope.autoFocusOnMount",
    qt = "focusScope.autoFocusOnUnmount",
    oo = {
        bubbles: !1,
        cancelable: !0
    },
    Qa = "FocusScope",
    It = a.forwardRef((e, t) => {
        const {
            loop: n = !1,
            trapped: o = !1,
            onMountAutoFocus: r,
            onUnmountAutoFocus: s,
            ...i
        } = e, [c, l] = a.useState(null), u = le(r), d = le(s), f = a.useRef(null), v = B(t, p => l(p)), g = a.useRef({
            paused: !1,
            pause() {
                this.paused = !0
            },
            resume() {
                this.paused = !1
            }
        }).current;
        a.useEffect(() => {
            if (o) {
                let p = function(C) {
                        if (g.paused || !c) return;
                        const b = C.target;
                        c.contains(b) ? f.current = b : we(f.current, {
                            select: !0
                        })
                    },
                    h = function(C) {
                        if (g.paused || !c) return;
                        const b = C.relatedTarget;
                        b !== null && (c.contains(b) || we(f.current, {
                            select: !0
                        }))
                    },
                    x = function(C) {
                        if (document.activeElement === document.body)
                            for (const S of C) S.removedNodes.length > 0 && we(c)
                    };
                document.addEventListener("focusin", p), document.addEventListener("focusout", h);
                const y = new MutationObserver(x);
                return c && y.observe(c, {
                    childList: !0,
                    subtree: !0
                }), () => {
                    document.removeEventListener("focusin", p), document.removeEventListener("focusout", h), y.disconnect()
                }
            }
        }, [o, c, g.paused]), a.useEffect(() => {
            if (c) {
                so.add(g);
                const p = document.activeElement;
                if (!c.contains(p)) {
                    const x = new CustomEvent(Xt, oo);
                    c.addEventListener(Xt, u), c.dispatchEvent(x), x.defaultPrevented || (Ja(rc(Qo(c)), {
                        select: !0
                    }), document.activeElement === p && we(c))
                }
                return () => {
                    c.removeEventListener(Xt, u), setTimeout(() => {
                        const x = new CustomEvent(qt, oo);
                        c.addEventListener(qt, d), c.dispatchEvent(x), x.defaultPrevented || we(p ? ? document.body, {
                            select: !0
                        }), c.removeEventListener(qt, d), so.remove(g)
                    }, 0)
                }
            }
        }, [c, u, d, g]);
        const w = a.useCallback(p => {
            if (!n && !o || g.paused) return;
            const h = p.key === "Tab" && !p.altKey && !p.ctrlKey && !p.metaKey,
                x = document.activeElement;
            if (h && x) {
                const y = p.currentTarget,
                    [C, b] = ec(y);
                C && b ? !p.shiftKey && x === b ? (p.preventDefault(), n && we(C, {
                    select: !0
                })) : p.shiftKey && x === C && (p.preventDefault(), n && we(b, {
                    select: !0
                })) : x === y && p.preventDefault()
            }
        }, [n, o, g.paused]);
        return m.jsx(O.div, {
            tabIndex: -1,
            ...i,
            ref: v,
            onKeyDown: w
        })
    });
It.displayName = Qa;

function Ja(e, {
    select: t = !1
} = {}) {
    const n = document.activeElement;
    for (const o of e)
        if (we(o, {
                select: t
            }), document.activeElement !== n) return
}

function ec(e) {
    const t = Qo(e),
        n = ro(t, e),
        o = ro(t.reverse(), e);
    return [n, o]
}

function Qo(e) {
    const t = [],
        n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: o => {
                const r = o.tagName === "INPUT" && o.type === "hidden";
                return o.disabled || o.hidden || r ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; n.nextNode();) t.push(n.currentNode);
    return t
}

function ro(e, t) {
    for (const n of e)
        if (!tc(n, {
                upTo: t
            })) return n
}

function tc(e, {
    upTo: t
}) {
    if (getComputedStyle(e).visibility === "hidden") return !0;
    for (; e;) {
        if (t !== void 0 && e === t) return !1;
        if (getComputedStyle(e).display === "none") return !0;
        e = e.parentElement
    }
    return !1
}

function nc(e) {
    return e instanceof HTMLInputElement && "select" in e
}

function we(e, {
    select: t = !1
} = {}) {
    if (e && e.focus) {
        const n = document.activeElement;
        e.focus({
            preventScroll: !0
        }), e !== n && nc(e) && t && e.select()
    }
}
var so = oc();

function oc() {
    let e = [];
    return {
        add(t) {
            const n = e[0];
            t !== n && n ? .pause(), e = io(e, t), e.unshift(t)
        },
        remove(t) {
            e = io(e, t), e[0] ? .resume()
        }
    }
}

function io(e, t) {
    const n = [...e],
        o = n.indexOf(t);
    return o !== -1 && n.splice(o, 1), n
}

function rc(e) {
    return e.filter(t => t.tagName !== "A")
}
var Zt = 0;

function In() {
    a.useEffect(() => {
        const e = document.querySelectorAll("[data-radix-focus-guard]");
        return document.body.insertAdjacentElement("afterbegin", e[0] ? ? ao()), document.body.insertAdjacentElement("beforeend", e[1] ? ? ao()), Zt++, () => {
            Zt === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach(t => t.remove()), Zt--
        }
    }, [])
}

function ao() {
    const e = document.createElement("span");
    return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e
}
var xe = function() {
    return xe = Object.assign || function(t) {
        for (var n, o = 1, r = arguments.length; o < r; o++) {
            n = arguments[o];
            for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s])
        }
        return t
    }, xe.apply(this, arguments)
};

function sc(e, t) {
    var n = {};
    for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
    if (e != null && typeof Object.getOwnPropertySymbols == "function")
        for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++) t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
    return n
}

function ic(e, t, n) {
    if (n || arguments.length === 2)
        for (var o = 0, r = t.length, s; o < r; o++)(s || !(o in t)) && (s || (s = Array.prototype.slice.call(t, 0, o)), s[o] = t[o]);
    return e.concat(s || Array.prototype.slice.call(t))
}
var dt = "right-scroll-bar-position",
    ft = "width-before-scroll-bar",
    ac = "with-scroll-bars-hidden",
    cc = "--removed-body-scroll-bar-size";

function Qt(e, t) {
    return typeof e == "function" ? e(t) : e && (e.current = t), e
}

function lc(e, t) {
    var n = a.useState(function() {
        return {
            value: e,
            callback: t,
            facade: {
                get current() {
                    return n.value
                },
                set current(o) {
                    var r = n.value;
                    r !== o && (n.value = o, n.callback(o, r))
                }
            }
        }
    })[0];
    return n.callback = t, n.facade
}
var uc = typeof window < "u" ? a.useLayoutEffect : a.useEffect,
    co = new WeakMap;

function dc(e, t) {
    var n = lc(null, function(o) {
        return e.forEach(function(r) {
            return Qt(r, o)
        })
    });
    return uc(function() {
        var o = co.get(n);
        if (o) {
            var r = new Set(o),
                s = new Set(e),
                i = n.current;
            r.forEach(function(c) {
                s.has(c) || Qt(c, null)
            }), s.forEach(function(c) {
                r.has(c) || Qt(c, i)
            })
        }
        co.set(n, e)
    }, [e]), n
}
var gt = function() {
    return gt = Object.assign || function(t) {
        for (var n, o = 1, r = arguments.length; o < r; o++) {
            n = arguments[o];
            for (var s in n) Object.prototype.hasOwnProperty.call(n, s) && (t[s] = n[s])
        }
        return t
    }, gt.apply(this, arguments)
};

function fc(e, t) {
    var n = {};
    for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
    if (e != null && typeof Object.getOwnPropertySymbols == "function")
        for (var r = 0, o = Object.getOwnPropertySymbols(e); r < o.length; r++) t.indexOf(o[r]) < 0 && Object.prototype.propertyIsEnumerable.call(e, o[r]) && (n[o[r]] = e[o[r]]);
    return n
}

function pc(e) {
    return e
}

function mc(e, t) {
    t === void 0 && (t = pc);
    var n = [],
        o = !1,
        r = {
            read: function() {
                if (o) throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
                return n.length ? n[n.length - 1] : e
            },
            useMedium: function(s) {
                var i = t(s, o);
                return n.push(i),
                    function() {
                        n = n.filter(function(c) {
                            return c !== i
                        })
                    }
            },
            assignSyncMedium: function(s) {
                for (o = !0; n.length;) {
                    var i = n;
                    n = [], i.forEach(s)
                }
                n = {
                    push: function(c) {
                        return s(c)
                    },
                    filter: function() {
                        return n
                    }
                }
            },
            assignMedium: function(s) {
                o = !0;
                var i = [];
                if (n.length) {
                    var c = n;
                    n = [], c.forEach(s), i = n
                }
                var l = function() {
                        var d = i;
                        i = [], d.forEach(s)
                    },
                    u = function() {
                        return Promise.resolve().then(l)
                    };
                u(), n = {
                    push: function(d) {
                        i.push(d), u()
                    },
                    filter: function(d) {
                        return i = i.filter(d), n
                    }
                }
            }
        };
    return r
}

function vc(e) {
    e === void 0 && (e = {});
    var t = mc(null);
    return t.options = gt({
        async: !0,
        ssr: !1
    }, e), t
}
var Jo = function(e) {
    var t = e.sideCar,
        n = fc(e, ["sideCar"]);
    if (!t) throw new Error("Sidecar: please provide `sideCar` property to import the right car");
    var o = t.read();
    if (!o) throw new Error("Sidecar medium not found");
    return a.createElement(o, gt({}, n))
};
Jo.isSideCarExport = !0;

function hc(e, t) {
    return e.useMedium(t), Jo
}
var er = vc(),
    Jt = function() {},
    Ot = a.forwardRef(function(e, t) {
        var n = a.useRef(null),
            o = a.useState({
                onScrollCapture: Jt,
                onWheelCapture: Jt,
                onTouchMoveCapture: Jt
            }),
            r = o[0],
            s = o[1],
            i = e.forwardProps,
            c = e.children,
            l = e.className,
            u = e.removeScrollBar,
            d = e.enabled,
            f = e.shards,
            v = e.sideCar,
            g = e.noRelative,
            w = e.noIsolation,
            p = e.inert,
            h = e.allowPinchZoom,
            x = e.as,
            y = x === void 0 ? "div" : x,
            C = e.gapMode,
            b = sc(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]),
            S = v,
            _ = dc([n, t]),
            E = xe(xe({}, b), r);
        return a.createElement(a.Fragment, null, d && a.createElement(S, {
            sideCar: er,
            removeScrollBar: u,
            shards: f,
            noRelative: g,
            noIsolation: w,
            inert: p,
            setCallbacks: s,
            allowPinchZoom: !!h,
            lockRef: n,
            gapMode: C
        }), i ? a.cloneElement(a.Children.only(c), xe(xe({}, E), {
            ref: _
        })) : a.createElement(y, xe({}, E, {
            className: l,
            ref: _
        }), c))
    });
Ot.defaultProps = {
    enabled: !0,
    removeScrollBar: !0,
    inert: !1
};
Ot.classNames = {
    fullWidth: ft,
    zeroRight: dt
};
var gc = function() {
    if (typeof __webpack_nonce__ < "u") return __webpack_nonce__
};

function wc() {
    if (!document) return null;
    var e = document.createElement("style");
    e.type = "text/css";
    var t = gc();
    return t && e.setAttribute("nonce", t), e
}

function xc(e, t) {
    e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t))
}

function yc(e) {
    var t = document.head || document.getElementsByTagName("head")[0];
    t.appendChild(e)
}
var Cc = function() {
        var e = 0,
            t = null;
        return {
            add: function(n) {
                e == 0 && (t = wc()) && (xc(t, n), yc(t)), e++
            },
            remove: function() {
                e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null)
            }
        }
    },
    bc = function() {
        var e = Cc();
        return function(t, n) {
            a.useEffect(function() {
                return e.add(t),
                    function() {
                        e.remove()
                    }
            }, [t && n])
        }
    },
    tr = function() {
        var e = bc(),
            t = function(n) {
                var o = n.styles,
                    r = n.dynamic;
                return e(o, r), null
            };
        return t
    },
    Sc = {
        left: 0,
        top: 0,
        right: 0,
        gap: 0
    },
    en = function(e) {
        return parseInt(e || "", 10) || 0
    },
    Ec = function(e) {
        var t = window.getComputedStyle(document.body),
            n = t[e === "padding" ? "paddingLeft" : "marginLeft"],
            o = t[e === "padding" ? "paddingTop" : "marginTop"],
            r = t[e === "padding" ? "paddingRight" : "marginRight"];
        return [en(n), en(o), en(r)]
    },
    Rc = function(e) {
        if (e === void 0 && (e = "margin"), typeof window > "u") return Sc;
        var t = Ec(e),
            n = document.documentElement.clientWidth,
            o = window.innerWidth;
        return {
            left: t[0],
            top: t[1],
            right: t[2],
            gap: Math.max(0, o - n + t[2] - t[0])
        }
    },
    Pc = tr(),
    $e = "data-scroll-locked",
    Tc = function(e, t, n, o) {
        var r = e.left,
            s = e.top,
            i = e.right,
            c = e.gap;
        return n === void 0 && (n = "margin"), `
  .`.concat(ac, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(c, "px ").concat(o, `;
  }
  body[`).concat($e, `] {
    overflow: hidden `).concat(o, `;
    overscroll-behavior: contain;
    `).concat([t && "position: relative ".concat(o, ";"), n === "margin" && `
    padding-left: `.concat(r, `px;
    padding-top: `).concat(s, `px;
    padding-right: `).concat(i, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(c, "px ").concat(o, `;
    `), n === "padding" && "padding-right: ".concat(c, "px ").concat(o, ";")].filter(Boolean).join(""), `
  }
  
  .`).concat(dt, ` {
    right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(ft, ` {
    margin-right: `).concat(c, "px ").concat(o, `;
  }
  
  .`).concat(dt, " .").concat(dt, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(ft, " .").concat(ft, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat($e, `] {
    `).concat(cc, ": ").concat(c, `px;
  }
`)
    },
    lo = function() {
        var e = parseInt(document.body.getAttribute($e) || "0", 10);
        return isFinite(e) ? e : 0
    },
    Mc = function() {
        a.useEffect(function() {
            return document.body.setAttribute($e, (lo() + 1).toString()),
                function() {
                    var e = lo() - 1;
                    e <= 0 ? document.body.removeAttribute($e) : document.body.setAttribute($e, e.toString())
                }
        }, [])
    },
    _c = function(e) {
        var t = e.noRelative,
            n = e.noImportant,
            o = e.gapMode,
            r = o === void 0 ? "margin" : o;
        Mc();
        var s = a.useMemo(function() {
            return Rc(r)
        }, [r]);
        return a.createElement(Pc, {
            styles: Tc(s, !t, r, n ? "" : "!important")
        })
    },
    un = !1;
if (typeof window < "u") try {
    var it = Object.defineProperty({}, "passive", {
        get: function() {
            return un = !0, !0
        }
    });
    window.addEventListener("test", it, it), window.removeEventListener("test", it, it)
} catch {
    un = !1
}
var Le = un ? {
        passive: !1
    } : !1,
    Ac = function(e) {
        return e.tagName === "TEXTAREA"
    },
    nr = function(e, t) {
        if (!(e instanceof Element)) return !1;
        var n = window.getComputedStyle(e);
        return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Ac(e) && n[t] === "visible")
    },
    Ic = function(e) {
        return nr(e, "overflowY")
    },
    Oc = function(e) {
        return nr(e, "overflowX")
    },
    uo = function(e, t) {
        var n = t.ownerDocument,
            o = t;
        do {
            typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
            var r = or(e, o);
            if (r) {
                var s = rr(e, o),
                    i = s[1],
                    c = s[2];
                if (i > c) return !0
            }
            o = o.parentNode
        } while (o && o !== n.body);
        return !1
    },
    Dc = function(e) {
        var t = e.scrollTop,
            n = e.scrollHeight,
            o = e.clientHeight;
        return [t, n, o]
    },
    Nc = function(e) {
        var t = e.scrollLeft,
            n = e.scrollWidth,
            o = e.clientWidth;
        return [t, n, o]
    },
    or = function(e, t) {
        return e === "v" ? Ic(t) : Oc(t)
    },
    rr = function(e, t) {
        return e === "v" ? Dc(t) : Nc(t)
    },
    Lc = function(e, t) {
        return e === "h" && t === "rtl" ? -1 : 1
    },
    kc = function(e, t, n, o, r) {
        var s = Lc(e, window.getComputedStyle(t).direction),
            i = s * o,
            c = n.target,
            l = t.contains(c),
            u = !1,
            d = i > 0,
            f = 0,
            v = 0;
        do {
            if (!c) break;
            var g = rr(e, c),
                w = g[0],
                p = g[1],
                h = g[2],
                x = p - h - s * w;
            (w || x) && or(e, c) && (f += x, v += w);
            var y = c.parentNode;
            c = y && y.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? y.host : y
        } while (!l && c !== document.body || l && (t.contains(c) || t === c));
        return (d && (Math.abs(f) < 1 || !r) || !d && (Math.abs(v) < 1 || !r)) && (u = !0), u
    },
    at = function(e) {
        return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
    },
    fo = function(e) {
        return [e.deltaX, e.deltaY]
    },
    po = function(e) {
        return e && "current" in e ? e.current : e
    },
    jc = function(e, t) {
        return e[0] === t[0] && e[1] === t[1]
    },
    Fc = function(e) {
        return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`)
    },
    $c = 0,
    ke = [];

function Bc(e) {
    var t = a.useRef([]),
        n = a.useRef([0, 0]),
        o = a.useRef(),
        r = a.useState($c++)[0],
        s = a.useState(tr)[0],
        i = a.useRef(e);
    a.useEffect(function() {
        i.current = e
    }, [e]), a.useEffect(function() {
        if (e.inert) {
            document.body.classList.add("block-interactivity-".concat(r));
            var p = ic([e.lockRef.current], (e.shards || []).map(po), !0).filter(Boolean);
            return p.forEach(function(h) {
                    return h.classList.add("allow-interactivity-".concat(r))
                }),
                function() {
                    document.body.classList.remove("block-interactivity-".concat(r)), p.forEach(function(h) {
                        return h.classList.remove("allow-interactivity-".concat(r))
                    })
                }
        }
    }, [e.inert, e.lockRef.current, e.shards]);
    var c = a.useCallback(function(p, h) {
            if ("touches" in p && p.touches.length === 2 || p.type === "wheel" && p.ctrlKey) return !i.current.allowPinchZoom;
            var x = at(p),
                y = n.current,
                C = "deltaX" in p ? p.deltaX : y[0] - x[0],
                b = "deltaY" in p ? p.deltaY : y[1] - x[1],
                S, _ = p.target,
                E = Math.abs(C) > Math.abs(b) ? "h" : "v";
            if ("touches" in p && E === "h" && _.type === "range") return !1;
            var M = uo(E, _);
            if (!M) return !0;
            if (M ? S = E : (S = E === "v" ? "h" : "v", M = uo(E, _)), !M) return !1;
            if (!o.current && "changedTouches" in p && (C || b) && (o.current = S), !S) return !0;
            var N = o.current || S;
            return kc(N, h, p, N === "h" ? C : b, !0)
        }, []),
        l = a.useCallback(function(p) {
            var h = p;
            if (!(!ke.length || ke[ke.length - 1] !== s)) {
                var x = "deltaY" in h ? fo(h) : at(h),
                    y = t.current.filter(function(S) {
                        return S.name === h.type && (S.target === h.target || h.target === S.shadowParent) && jc(S.delta, x)
                    })[0];
                if (y && y.should) {
                    h.cancelable && h.preventDefault();
                    return
                }
                if (!y) {
                    var C = (i.current.shards || []).map(po).filter(Boolean).filter(function(S) {
                            return S.contains(h.target)
                        }),
                        b = C.length > 0 ? c(h, C[0]) : !i.current.noIsolation;
                    b && h.cancelable && h.preventDefault()
                }
            }
        }, []),
        u = a.useCallback(function(p, h, x, y) {
            var C = {
                name: p,
                delta: h,
                target: x,
                should: y,
                shadowParent: Wc(x)
            };
            t.current.push(C), setTimeout(function() {
                t.current = t.current.filter(function(b) {
                    return b !== C
                })
            }, 1)
        }, []),
        d = a.useCallback(function(p) {
            n.current = at(p), o.current = void 0
        }, []),
        f = a.useCallback(function(p) {
            u(p.type, fo(p), p.target, c(p, e.lockRef.current))
        }, []),
        v = a.useCallback(function(p) {
            u(p.type, at(p), p.target, c(p, e.lockRef.current))
        }, []);
    a.useEffect(function() {
        return ke.push(s), e.setCallbacks({
                onScrollCapture: f,
                onWheelCapture: f,
                onTouchMoveCapture: v
            }), document.addEventListener("wheel", l, Le), document.addEventListener("touchmove", l, Le), document.addEventListener("touchstart", d, Le),
            function() {
                ke = ke.filter(function(p) {
                    return p !== s
                }), document.removeEventListener("wheel", l, Le), document.removeEventListener("touchmove", l, Le), document.removeEventListener("touchstart", d, Le)
            }
    }, []);
    var g = e.removeScrollBar,
        w = e.inert;
    return a.createElement(a.Fragment, null, w ? a.createElement(s, {
        styles: Fc(r)
    }) : null, g ? a.createElement(_c, {
        noRelative: e.noRelative,
        gapMode: e.gapMode
    }) : null)
}

function Wc(e) {
    for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
    return t
}
const Hc = hc(er, Bc);
var Dt = a.forwardRef(function(e, t) {
    return a.createElement(Ot, xe({}, e, {
        ref: t,
        sideCar: Hc
    }))
});
Dt.classNames = Ot.classNames;
var Vc = function(e) {
        if (typeof document > "u") return null;
        var t = Array.isArray(e) ? e[0] : e;
        return t.ownerDocument.body
    },
    je = new WeakMap,
    ct = new WeakMap,
    lt = {},
    tn = 0,
    sr = function(e) {
        return e && (e.host || sr(e.parentNode))
    },
    Uc = function(e, t) {
        return t.map(function(n) {
            if (e.contains(n)) return n;
            var o = sr(n);
            return o && e.contains(o) ? o : (console.error("aria-hidden", n, "in not contained inside", e, ". Doing nothing"), null)
        }).filter(function(n) {
            return !!n
        })
    },
    Kc = function(e, t, n, o) {
        var r = Uc(t, Array.isArray(e) ? e : [e]);
        lt[n] || (lt[n] = new WeakMap);
        var s = lt[n],
            i = [],
            c = new Set,
            l = new Set(r),
            u = function(f) {
                !f || c.has(f) || (c.add(f), u(f.parentNode))
            };
        r.forEach(u);
        var d = function(f) {
            !f || l.has(f) || Array.prototype.forEach.call(f.children, function(v) {
                if (c.has(v)) d(v);
                else try {
                    var g = v.getAttribute(o),
                        w = g !== null && g !== "false",
                        p = (je.get(v) || 0) + 1,
                        h = (s.get(v) || 0) + 1;
                    je.set(v, p), s.set(v, h), i.push(v), p === 1 && w && ct.set(v, !0), h === 1 && v.setAttribute(n, "true"), w || v.setAttribute(o, "true")
                } catch (x) {
                    console.error("aria-hidden: cannot operate on ", v, x)
                }
            })
        };
        return d(t), c.clear(), tn++,
            function() {
                i.forEach(function(f) {
                    var v = je.get(f) - 1,
                        g = s.get(f) - 1;
                    je.set(f, v), s.set(f, g), v || (ct.has(f) || f.removeAttribute(o), ct.delete(f)), g || f.removeAttribute(n)
                }), tn--, tn || (je = new WeakMap, je = new WeakMap, ct = new WeakMap, lt = {})
            }
    },
    On = function(e, t, n) {
        n === void 0 && (n = "data-aria-hidden");
        var o = Array.from(Array.isArray(e) ? e : [e]),
            r = Vc(e);
        return r ? (o.push.apply(o, Array.from(r.querySelectorAll("[aria-live]"))), Kc(o, r, n, "aria-hidden")) : function() {
            return null
        }
    },
    Nt = "Dialog",
    [ir, Zu] = ge(Nt),
    [Gc, ae] = ir(Nt),
    ar = e => {
        const {
            __scopeDialog: t,
            children: n,
            open: o,
            defaultOpen: r,
            onOpenChange: s,
            modal: i = !0
        } = e, c = a.useRef(null), l = a.useRef(null), [u, d] = Be({
            prop: o,
            defaultProp: r ? ? !1,
            onChange: s,
            caller: Nt
        });
        return m.jsx(Gc, {
            scope: t,
            triggerRef: c,
            contentRef: l,
            contentId: ce(),
            titleId: ce(),
            descriptionId: ce(),
            open: u,
            onOpenChange: d,
            onOpenToggle: a.useCallback(() => d(f => !f), [d]),
            modal: i,
            children: n
        })
    };
ar.displayName = Nt;
var cr = "DialogTrigger",
    lr = a.forwardRef((e, t) => {
        const {
            __scopeDialog: n,
            ...o
        } = e, r = ae(cr, n), s = B(t, r.triggerRef);
        return m.jsx(O.button, {
            type: "button",
            "aria-haspopup": "dialog",
            "aria-expanded": r.open,
            "aria-controls": r.contentId,
            "data-state": Ln(r.open),
            ...o,
            ref: s,
            onClick: P(e.onClick, r.onOpenToggle)
        })
    });
lr.displayName = cr;
var Dn = "DialogPortal",
    [zc, ur] = ir(Dn, {
        forceMount: void 0
    }),
    dr = e => {
        const {
            __scopeDialog: t,
            forceMount: n,
            children: o,
            container: r
        } = e, s = ae(Dn, t);
        return m.jsx(zc, {
            scope: t,
            forceMount: n,
            children: a.Children.map(o, i => m.jsx(de, {
                present: n || s.open,
                children: m.jsx(Rt, {
                    asChild: !0,
                    container: r,
                    children: i
                })
            }))
        })
    };
dr.displayName = Dn;
var wt = "DialogOverlay",
    fr = a.forwardRef((e, t) => {
        const n = ur(wt, e.__scopeDialog),
            {
                forceMount: o = n.forceMount,
                ...r
            } = e,
            s = ae(wt, e.__scopeDialog);
        return s.modal ? m.jsx(de, {
            present: o || s.open,
            children: m.jsx(Xc, { ...r,
                ref: t
            })
        }) : null
    });
fr.displayName = wt;
var Yc = Me("DialogOverlay.RemoveScroll"),
    Xc = a.forwardRef((e, t) => {
        const {
            __scopeDialog: n,
            ...o
        } = e, r = ae(wt, n);
        return m.jsx(Dt, {
            as: Yc,
            allowPinchZoom: !0,
            shards: [r.contentRef],
            children: m.jsx(O.div, {
                "data-state": Ln(r.open),
                ...o,
                ref: t,
                style: {
                    pointerEvents: "auto",
                    ...o.style
                }
            })
        })
    }),
    Ae = "DialogContent",
    pr = a.forwardRef((e, t) => {
        const n = ur(Ae, e.__scopeDialog),
            {
                forceMount: o = n.forceMount,
                ...r
            } = e,
            s = ae(Ae, e.__scopeDialog);
        return m.jsx(de, {
            present: o || s.open,
            children: s.modal ? m.jsx(qc, { ...r,
                ref: t
            }) : m.jsx(Zc, { ...r,
                ref: t
            })
        })
    });
pr.displayName = Ae;
var qc = a.forwardRef((e, t) => {
        const n = ae(Ae, e.__scopeDialog),
            o = a.useRef(null),
            r = B(t, n.contentRef, o);
        return a.useEffect(() => {
            const s = o.current;
            if (s) return On(s)
        }, []), m.jsx(mr, { ...e,
            ref: r,
            trapFocus: n.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: P(e.onCloseAutoFocus, s => {
                s.preventDefault(), n.triggerRef.current ? .focus()
            }),
            onPointerDownOutside: P(e.onPointerDownOutside, s => {
                const i = s.detail.originalEvent,
                    c = i.button === 0 && i.ctrlKey === !0;
                (i.button === 2 || c) && s.preventDefault()
            }),
            onFocusOutside: P(e.onFocusOutside, s => s.preventDefault())
        })
    }),
    Zc = a.forwardRef((e, t) => {
        const n = ae(Ae, e.__scopeDialog),
            o = a.useRef(!1),
            r = a.useRef(!1);
        return m.jsx(mr, { ...e,
            ref: t,
            trapFocus: !1,
            disableOutsidePointerEvents: !1,
            onCloseAutoFocus: s => {
                e.onCloseAutoFocus ? .(s), s.defaultPrevented || (o.current || n.triggerRef.current ? .focus(), s.preventDefault()), o.current = !1, r.current = !1
            },
            onInteractOutside: s => {
                e.onInteractOutside ? .(s), s.defaultPrevented || (o.current = !0, s.detail.originalEvent.type === "pointerdown" && (r.current = !0));
                const i = s.target;
                n.triggerRef.current ? .contains(i) && s.preventDefault(), s.detail.originalEvent.type === "focusin" && r.current && s.preventDefault()
            }
        })
    }),
    mr = a.forwardRef((e, t) => {
        const {
            __scopeDialog: n,
            trapFocus: o,
            onOpenAutoFocus: r,
            onCloseAutoFocus: s,
            ...i
        } = e, c = ae(Ae, n), l = a.useRef(null), u = B(t, l);
        return In(), m.jsxs(m.Fragment, {
            children: [m.jsx(It, {
                asChild: !0,
                loop: !0,
                trapped: o,
                onMountAutoFocus: r,
                onUnmountAutoFocus: s,
                children: m.jsx(Ve, {
                    role: "dialog",
                    id: c.contentId,
                    "aria-describedby": c.descriptionId,
                    "aria-labelledby": c.titleId,
                    "data-state": Ln(c.open),
                    ...i,
                    ref: u,
                    onDismiss: () => c.onOpenChange(!1)
                })
            }), m.jsxs(m.Fragment, {
                children: [m.jsx(Qc, {
                    titleId: c.titleId
                }), m.jsx(el, {
                    contentRef: l,
                    descriptionId: c.descriptionId
                })]
            })]
        })
    }),
    Nn = "DialogTitle",
    vr = a.forwardRef((e, t) => {
        const {
            __scopeDialog: n,
            ...o
        } = e, r = ae(Nn, n);
        return m.jsx(O.h2, {
            id: r.titleId,
            ...o,
            ref: t
        })
    });
vr.displayName = Nn;
var hr = "DialogDescription",
    gr = a.forwardRef((e, t) => {
        const {
            __scopeDialog: n,
            ...o
        } = e, r = ae(hr, n);
        return m.jsx(O.p, {
            id: r.descriptionId,
            ...o,
            ref: t
        })
    });
gr.displayName = hr;
var wr = "DialogClose",
    xr = a.forwardRef((e, t) => {
        const {
            __scopeDialog: n,
            ...o
        } = e, r = ae(wr, n);
        return m.jsx(O.button, {
            type: "button",
            ...o,
            ref: t,
            onClick: P(e.onClick, () => r.onOpenChange(!1))
        })
    });
xr.displayName = wr;

function Ln(e) {
    return e ? "open" : "closed"
}
var yr = "DialogTitleWarning",
    [Qu, Cr] = ri(yr, {
        contentName: Ae,
        titleName: Nn,
        docsSlug: "dialog"
    }),
    Qc = ({
        titleId: e
    }) => {
        const t = Cr(yr),
            n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
        return a.useEffect(() => {
            e && (document.getElementById(e) || console.error(n))
        }, [n, e]), null
    },
    Jc = "DialogDescriptionWarning",
    el = ({
        contentRef: e,
        descriptionId: t
    }) => {
        const o = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${Cr(Jc).contentName}}.`;
        return a.useEffect(() => {
            const r = e.current ? .getAttribute("aria-describedby");
            t && r && (document.getElementById(t) || console.warn(o))
        }, [o, e, t]), null
    },
    Ju = ar,
    ed = lr,
    td = dr,
    nd = fr,
    od = pr,
    rd = vr,
    sd = gr,
    id = xr,
    tl = a.createContext(void 0);

function Lt(e) {
    const t = a.useContext(tl);
    return e || t || "ltr"
}
var nn = "rovingFocusGroup.onEntryFocus",
    nl = {
        bubbles: !1,
        cancelable: !0
    },
    tt = "RovingFocusGroup",
    [dn, br, ol] = wn(tt),
    [rl, kt] = ge(tt, [ol]),
    [sl, il] = rl(tt),
    Sr = a.forwardRef((e, t) => m.jsx(dn.Provider, {
        scope: e.__scopeRovingFocusGroup,
        children: m.jsx(dn.Slot, {
            scope: e.__scopeRovingFocusGroup,
            children: m.jsx(al, { ...e,
                ref: t
            })
        })
    }));
Sr.displayName = tt;
var al = a.forwardRef((e, t) => {
        const {
            __scopeRovingFocusGroup: n,
            orientation: o,
            loop: r = !1,
            dir: s,
            currentTabStopId: i,
            defaultCurrentTabStopId: c,
            onCurrentTabStopIdChange: l,
            onEntryFocus: u,
            preventScrollOnEntryFocus: d = !1,
            ...f
        } = e, v = a.useRef(null), g = B(t, v), w = Lt(s), [p, h] = Be({
            prop: i,
            defaultProp: c ? ? null,
            onChange: l,
            caller: tt
        }), [x, y] = a.useState(!1), C = le(u), b = br(n), S = a.useRef(!1), [_, E] = a.useState(0);
        return a.useEffect(() => {
            const M = v.current;
            if (M) return M.addEventListener(nn, C), () => M.removeEventListener(nn, C)
        }, [C]), m.jsx(sl, {
            scope: n,
            orientation: o,
            dir: w,
            loop: r,
            currentTabStopId: p,
            onItemFocus: a.useCallback(M => h(M), [h]),
            onItemShiftTab: a.useCallback(() => y(!0), []),
            onFocusableItemAdd: a.useCallback(() => E(M => M + 1), []),
            onFocusableItemRemove: a.useCallback(() => E(M => M - 1), []),
            children: m.jsx(O.div, {
                tabIndex: x || _ === 0 ? -1 : 0,
                "data-orientation": o,
                ...f,
                ref: g,
                style: {
                    outline: "none",
                    ...e.style
                },
                onMouseDown: P(e.onMouseDown, () => {
                    S.current = !0
                }),
                onFocus: P(e.onFocus, M => {
                    const N = !S.current;
                    if (M.target === M.currentTarget && N && !x) {
                        const D = new CustomEvent(nn, nl);
                        if (M.currentTarget.dispatchEvent(D), !D.defaultPrevented) {
                            const j = b().filter(I => I.focusable),
                                F = j.find(I => I.active),
                                k = j.find(I => I.id === p),
                                W = [F, k, ...j].filter(Boolean).map(I => I.ref.current);
                            Pr(W, d)
                        }
                    }
                    S.current = !1
                }),
                onBlur: P(e.onBlur, () => y(!1))
            })
        })
    }),
    Er = "RovingFocusGroupItem",
    Rr = a.forwardRef((e, t) => {
        const {
            __scopeRovingFocusGroup: n,
            focusable: o = !0,
            active: r = !1,
            tabStopId: s,
            children: i,
            ...c
        } = e, l = ce(), u = s || l, d = il(Er, n), f = d.currentTabStopId === u, v = br(n), {
            onFocusableItemAdd: g,
            onFocusableItemRemove: w,
            currentTabStopId: p
        } = d;
        return a.useEffect(() => {
            if (o) return g(), () => w()
        }, [o, g, w]), m.jsx(dn.ItemSlot, {
            scope: n,
            id: u,
            focusable: o,
            active: r,
            children: m.jsx(O.span, {
                tabIndex: f ? 0 : -1,
                "data-orientation": d.orientation,
                ...c,
                ref: t,
                onMouseDown: P(e.onMouseDown, h => {
                    o ? d.onItemFocus(u) : h.preventDefault()
                }),
                onFocus: P(e.onFocus, () => d.onItemFocus(u)),
                onKeyDown: P(e.onKeyDown, h => {
                    if (h.key === "Tab" && h.shiftKey) {
                        d.onItemShiftTab();
                        return
                    }
                    if (h.target !== h.currentTarget) return;
                    const x = ul(h, d.orientation, d.dir);
                    if (x !== void 0) {
                        if (h.metaKey || h.ctrlKey || h.altKey || h.shiftKey) return;
                        h.preventDefault();
                        let C = v().filter(b => b.focusable).map(b => b.ref.current);
                        if (x === "last") C.reverse();
                        else if (x === "prev" || x === "next") {
                            x === "prev" && C.reverse();
                            const b = C.indexOf(h.currentTarget);
                            C = d.loop ? dl(C, b + 1) : C.slice(b + 1)
                        }
                        setTimeout(() => Pr(C))
                    }
                }),
                children: typeof i == "function" ? i({
                    isCurrentTabStop: f,
                    hasTabStop: p != null
                }) : i
            })
        })
    });
Rr.displayName = Er;
var cl = {
    ArrowLeft: "prev",
    ArrowUp: "prev",
    ArrowRight: "next",
    ArrowDown: "next",
    PageUp: "first",
    Home: "first",
    PageDown: "last",
    End: "last"
};

function ll(e, t) {
    return t !== "rtl" ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e
}

function ul(e, t, n) {
    const o = ll(e.key, n);
    if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(o)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(o))) return cl[o]
}

function Pr(e, t = !1) {
    const n = document.activeElement;
    for (const o of e)
        if (o === n || (o.focus({
                preventScroll: t
            }), document.activeElement !== n)) return
}

function dl(e, t) {
    return e.map((n, o) => e[(t + o) % e.length])
}
var Tr = Sr,
    Mr = Rr,
    fn = ["Enter", " "],
    fl = ["ArrowDown", "PageUp", "Home"],
    _r = ["ArrowUp", "PageDown", "End"],
    pl = [...fl, ..._r],
    ml = {
        ltr: [...fn, "ArrowRight"],
        rtl: [...fn, "ArrowLeft"]
    },
    vl = {
        ltr: ["ArrowLeft"],
        rtl: ["ArrowRight"]
    },
    nt = "Menu",
    [Qe, hl, gl] = wn(nt),
    [De, Ar] = ge(nt, [gl, Ge, kt]),
    jt = Ge(),
    Ir = kt(),
    [wl, Ne] = De(nt),
    [xl, ot] = De(nt),
    Or = e => {
        const {
            __scopeMenu: t,
            open: n = !1,
            children: o,
            dir: r,
            onOpenChange: s,
            modal: i = !0
        } = e, c = jt(t), [l, u] = a.useState(null), d = a.useRef(!1), f = le(s), v = Lt(r);
        return a.useEffect(() => {
            const g = () => {
                    d.current = !0, document.addEventListener("pointerdown", w, {
                        capture: !0,
                        once: !0
                    }), document.addEventListener("pointermove", w, {
                        capture: !0,
                        once: !0
                    })
                },
                w = () => d.current = !1;
            return document.addEventListener("keydown", g, {
                capture: !0
            }), () => {
                document.removeEventListener("keydown", g, {
                    capture: !0
                }), document.removeEventListener("pointerdown", w, {
                    capture: !0
                }), document.removeEventListener("pointermove", w, {
                    capture: !0
                })
            }
        }, []), m.jsx(Uo, { ...c,
            children: m.jsx(wl, {
                scope: t,
                open: n,
                onOpenChange: f,
                content: l,
                onContentChange: u,
                children: m.jsx(xl, {
                    scope: t,
                    onClose: a.useCallback(() => f(!1), [f]),
                    isUsingKeyboardRef: d,
                    dir: v,
                    modal: i,
                    children: o
                })
            })
        })
    };
Or.displayName = nt;
var yl = "MenuAnchor",
    kn = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            ...o
        } = e, r = jt(n);
        return m.jsx(Tn, { ...r,
            ...o,
            ref: t
        })
    });
kn.displayName = yl;
var jn = "MenuPortal",
    [Cl, Dr] = De(jn, {
        forceMount: void 0
    }),
    Nr = e => {
        const {
            __scopeMenu: t,
            forceMount: n,
            children: o,
            container: r
        } = e, s = Ne(jn, t);
        return m.jsx(Cl, {
            scope: t,
            forceMount: n,
            children: m.jsx(de, {
                present: n || s.open,
                children: m.jsx(Rt, {
                    asChild: !0,
                    container: r,
                    children: o
                })
            })
        })
    };
Nr.displayName = jn;
var ne = "MenuContent",
    [bl, Fn] = De(ne),
    Lr = a.forwardRef((e, t) => {
        const n = Dr(ne, e.__scopeMenu),
            {
                forceMount: o = n.forceMount,
                ...r
            } = e,
            s = Ne(ne, e.__scopeMenu),
            i = ot(ne, e.__scopeMenu);
        return m.jsx(Qe.Provider, {
            scope: e.__scopeMenu,
            children: m.jsx(de, {
                present: o || s.open,
                children: m.jsx(Qe.Slot, {
                    scope: e.__scopeMenu,
                    children: i.modal ? m.jsx(Sl, { ...r,
                        ref: t
                    }) : m.jsx(El, { ...r,
                        ref: t
                    })
                })
            })
        })
    }),
    Sl = a.forwardRef((e, t) => {
        const n = Ne(ne, e.__scopeMenu),
            o = a.useRef(null),
            r = B(t, o);
        return a.useEffect(() => {
            const s = o.current;
            if (s) return On(s)
        }, []), m.jsx($n, { ...e,
            ref: r,
            trapFocus: n.open,
            disableOutsidePointerEvents: n.open,
            disableOutsideScroll: !0,
            onFocusOutside: P(e.onFocusOutside, s => s.preventDefault(), {
                checkForDefaultPrevented: !1
            }),
            onDismiss: () => n.onOpenChange(!1)
        })
    }),
    El = a.forwardRef((e, t) => {
        const n = Ne(ne, e.__scopeMenu);
        return m.jsx($n, { ...e,
            ref: t,
            trapFocus: !1,
            disableOutsidePointerEvents: !1,
            disableOutsideScroll: !1,
            onDismiss: () => n.onOpenChange(!1)
        })
    }),
    Rl = Me("MenuContent.ScrollLock"),
    $n = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            loop: o = !1,
            trapFocus: r,
            onOpenAutoFocus: s,
            onCloseAutoFocus: i,
            disableOutsidePointerEvents: c,
            onEntryFocus: l,
            onEscapeKeyDown: u,
            onPointerDownOutside: d,
            onFocusOutside: f,
            onInteractOutside: v,
            onDismiss: g,
            disableOutsideScroll: w,
            ...p
        } = e, h = Ne(ne, n), x = ot(ne, n), y = jt(n), C = Ir(n), b = hl(n), [S, _] = a.useState(null), E = a.useRef(null), M = B(t, E, h.onContentChange), N = a.useRef(0), D = a.useRef(""), j = a.useRef(0), F = a.useRef(null), k = a.useRef("right"), L = a.useRef(0), W = w ? Dt : a.Fragment, I = w ? {
            as: Rl,
            allowPinchZoom: !0
        } : void 0, $ = R => {
            const K = D.current + R,
                Y = b().filter(T => !T.disabled),
                oe = document.activeElement,
                pe = Y.find(T => T.ref.current === oe) ? .textValue,
                ee = Y.map(T => T.textValue),
                me = jl(ee, K, pe),
                Z = Y.find(T => T.textValue === me) ? .ref.current;
            (function T(H) {
                D.current = H, window.clearTimeout(N.current), H !== "" && (N.current = window.setTimeout(() => T(""), 1e3))
            })(K), Z && setTimeout(() => Z.focus())
        };
        a.useEffect(() => () => window.clearTimeout(N.current), []), In();
        const A = a.useCallback(R => k.current === F.current ? .side && $l(R, F.current ? .area), []);
        return m.jsx(bl, {
            scope: n,
            searchRef: D,
            onItemEnter: a.useCallback(R => {
                A(R) && R.preventDefault()
            }, [A]),
            onItemLeave: a.useCallback(R => {
                A(R) || (E.current ? .focus(), _(null))
            }, [A]),
            onTriggerLeave: a.useCallback(R => {
                A(R) && R.preventDefault()
            }, [A]),
            pointerGraceTimerRef: j,
            onPointerGraceIntentChange: a.useCallback(R => {
                F.current = R
            }, []),
            children: m.jsx(W, { ...I,
                children: m.jsx(It, {
                    asChild: !0,
                    trapped: r,
                    onMountAutoFocus: P(s, R => {
                        R.preventDefault(), E.current ? .focus({
                            preventScroll: !0
                        })
                    }),
                    onUnmountAutoFocus: i,
                    children: m.jsx(Ve, {
                        asChild: !0,
                        disableOutsidePointerEvents: c,
                        onEscapeKeyDown: u,
                        onPointerDownOutside: d,
                        onFocusOutside: f,
                        onInteractOutside: v,
                        onDismiss: g,
                        children: m.jsx(Tr, {
                            asChild: !0,
                            ...C,
                            dir: x.dir,
                            orientation: "vertical",
                            loop: o,
                            currentTabStopId: S,
                            onCurrentTabStopIdChange: _,
                            onEntryFocus: P(l, R => {
                                x.isUsingKeyboardRef.current || R.preventDefault()
                            }),
                            preventScrollOnEntryFocus: !0,
                            children: m.jsx(Mn, {
                                role: "menu",
                                "aria-orientation": "vertical",
                                "data-state": Zr(h.open),
                                "data-radix-menu-content": "",
                                dir: x.dir,
                                ...y,
                                ...p,
                                ref: M,
                                style: {
                                    outline: "none",
                                    ...p.style
                                },
                                onKeyDown: P(p.onKeyDown, R => {
                                    const Y = R.target.closest("[data-radix-menu-content]") === R.currentTarget,
                                        oe = R.ctrlKey || R.altKey || R.metaKey,
                                        pe = R.key.length === 1;
                                    Y && (R.key === "Tab" && R.preventDefault(), !oe && pe && $(R.key));
                                    const ee = E.current;
                                    if (R.target !== ee || !pl.includes(R.key)) return;
                                    R.preventDefault();
                                    const Z = b().filter(T => !T.disabled).map(T => T.ref.current);
                                    _r.includes(R.key) && Z.reverse(), Ll(Z)
                                }),
                                onBlur: P(e.onBlur, R => {
                                    R.currentTarget.contains(R.target) || (window.clearTimeout(N.current), D.current = "")
                                }),
                                onPointerMove: P(e.onPointerMove, Je(R => {
                                    const K = R.target,
                                        Y = L.current !== R.clientX;
                                    if (R.currentTarget.contains(K) && Y) {
                                        const oe = R.clientX > L.current ? "right" : "left";
                                        k.current = oe, L.current = R.clientX
                                    }
                                }))
                            })
                        })
                    })
                })
            })
        })
    });
Lr.displayName = ne;
var Pl = "MenuGroup",
    Bn = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            ...o
        } = e;
        return m.jsx(O.div, {
            role: "group",
            ...o,
            ref: t
        })
    });
Bn.displayName = Pl;
var Tl = "MenuLabel",
    kr = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            ...o
        } = e;
        return m.jsx(O.div, { ...o,
            ref: t
        })
    });
kr.displayName = Tl;
var xt = "MenuItem",
    mo = "menu.itemSelect",
    Ft = a.forwardRef((e, t) => {
        const {
            disabled: n = !1,
            onSelect: o,
            ...r
        } = e, s = a.useRef(null), i = ot(xt, e.__scopeMenu), c = Fn(xt, e.__scopeMenu), l = B(t, s), u = a.useRef(!1), d = () => {
            const f = s.current;
            if (!n && f) {
                const v = new CustomEvent(mo, {
                    bubbles: !0,
                    cancelable: !0
                });
                f.addEventListener(mo, g => o ? .(g), {
                    once: !0
                }), yo(f, v), v.defaultPrevented ? u.current = !1 : i.onClose()
            }
        };
        return m.jsx(jr, { ...r,
            ref: l,
            disabled: n,
            onClick: P(e.onClick, d),
            onPointerDown: f => {
                e.onPointerDown ? .(f), u.current = !0
            },
            onPointerUp: P(e.onPointerUp, f => {
                u.current || f.currentTarget ? .click()
            }),
            onKeyDown: P(e.onKeyDown, f => {
                const v = c.searchRef.current !== "";
                n || v && f.key === " " || fn.includes(f.key) && (f.currentTarget.click(), f.preventDefault())
            })
        })
    });
Ft.displayName = xt;
var jr = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            disabled: o = !1,
            textValue: r,
            ...s
        } = e, i = Fn(xt, n), c = Ir(n), l = a.useRef(null), u = B(t, l), [d, f] = a.useState(!1), [v, g] = a.useState("");
        return a.useEffect(() => {
            const w = l.current;
            w && g((w.textContent ? ? "").trim())
        }, [s.children]), m.jsx(Qe.ItemSlot, {
            scope: n,
            disabled: o,
            textValue: r ? ? v,
            children: m.jsx(Mr, {
                asChild: !0,
                ...c,
                focusable: !o,
                children: m.jsx(O.div, {
                    role: "menuitem",
                    "data-highlighted": d ? "" : void 0,
                    "aria-disabled": o || void 0,
                    "data-disabled": o ? "" : void 0,
                    ...s,
                    ref: u,
                    onPointerMove: P(e.onPointerMove, Je(w => {
                        o ? i.onItemLeave(w) : (i.onItemEnter(w), w.defaultPrevented || w.currentTarget.focus({
                            preventScroll: !0
                        }))
                    })),
                    onPointerLeave: P(e.onPointerLeave, Je(w => i.onItemLeave(w))),
                    onFocus: P(e.onFocus, () => f(!0)),
                    onBlur: P(e.onBlur, () => f(!1))
                })
            })
        })
    }),
    Ml = "MenuCheckboxItem",
    Fr = a.forwardRef((e, t) => {
        const {
            checked: n = !1,
            onCheckedChange: o,
            ...r
        } = e;
        return m.jsx(Vr, {
            scope: e.__scopeMenu,
            checked: n,
            children: m.jsx(Ft, {
                role: "menuitemcheckbox",
                "aria-checked": yt(n) ? "mixed" : n,
                ...r,
                ref: t,
                "data-state": Hn(n),
                onSelect: P(r.onSelect, () => o ? .(yt(n) ? !0 : !n), {
                    checkForDefaultPrevented: !1
                })
            })
        })
    });
Fr.displayName = Ml;
var $r = "MenuRadioGroup",
    [_l, Al] = De($r, {
        value: void 0,
        onValueChange: () => {}
    }),
    Br = a.forwardRef((e, t) => {
        const {
            value: n,
            onValueChange: o,
            ...r
        } = e, s = le(o);
        return m.jsx(_l, {
            scope: e.__scopeMenu,
            value: n,
            onValueChange: s,
            children: m.jsx(Bn, { ...r,
                ref: t
            })
        })
    });
Br.displayName = $r;
var Wr = "MenuRadioItem",
    Hr = a.forwardRef((e, t) => {
        const {
            value: n,
            ...o
        } = e, r = Al(Wr, e.__scopeMenu), s = n === r.value;
        return m.jsx(Vr, {
            scope: e.__scopeMenu,
            checked: s,
            children: m.jsx(Ft, {
                role: "menuitemradio",
                "aria-checked": s,
                ...o,
                ref: t,
                "data-state": Hn(s),
                onSelect: P(o.onSelect, () => r.onValueChange ? .(n), {
                    checkForDefaultPrevented: !1
                })
            })
        })
    });
Hr.displayName = Wr;
var Wn = "MenuItemIndicator",
    [Vr, Il] = De(Wn, {
        checked: !1
    }),
    Ur = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            forceMount: o,
            ...r
        } = e, s = Il(Wn, n);
        return m.jsx(de, {
            present: o || yt(s.checked) || s.checked === !0,
            children: m.jsx(O.span, { ...r,
                ref: t,
                "data-state": Hn(s.checked)
            })
        })
    });
Ur.displayName = Wn;
var Ol = "MenuSeparator",
    Kr = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            ...o
        } = e;
        return m.jsx(O.div, {
            role: "separator",
            "aria-orientation": "horizontal",
            ...o,
            ref: t
        })
    });
Kr.displayName = Ol;
var Dl = "MenuArrow",
    Gr = a.forwardRef((e, t) => {
        const {
            __scopeMenu: n,
            ...o
        } = e, r = jt(n);
        return m.jsx(_n, { ...r,
            ...o,
            ref: t
        })
    });
Gr.displayName = Dl;
var Nl = "MenuSub",
    [ad, zr] = De(Nl),
    Ye = "MenuSubTrigger",
    Yr = a.forwardRef((e, t) => {
        const n = Ne(Ye, e.__scopeMenu),
            o = ot(Ye, e.__scopeMenu),
            r = zr(Ye, e.__scopeMenu),
            s = Fn(Ye, e.__scopeMenu),
            i = a.useRef(null),
            {
                pointerGraceTimerRef: c,
                onPointerGraceIntentChange: l
            } = s,
            u = {
                __scopeMenu: e.__scopeMenu
            },
            d = a.useCallback(() => {
                i.current && window.clearTimeout(i.current), i.current = null
            }, []);
        return a.useEffect(() => d, [d]), a.useEffect(() => {
            const f = c.current;
            return () => {
                window.clearTimeout(f), l(null)
            }
        }, [c, l]), m.jsx(kn, {
            asChild: !0,
            ...u,
            children: m.jsx(jr, {
                id: r.triggerId,
                "aria-haspopup": "menu",
                "aria-expanded": n.open,
                "aria-controls": r.contentId,
                "data-state": Zr(n.open),
                ...e,
                ref: Et(t, r.onTriggerChange),
                onClick: f => {
                    e.onClick ? .(f), !(e.disabled || f.defaultPrevented) && (f.currentTarget.focus(), n.open || n.onOpenChange(!0))
                },
                onPointerMove: P(e.onPointerMove, Je(f => {
                    s.onItemEnter(f), !f.defaultPrevented && !e.disabled && !n.open && !i.current && (s.onPointerGraceIntentChange(null), i.current = window.setTimeout(() => {
                        n.onOpenChange(!0), d()
                    }, 100))
                })),
                onPointerLeave: P(e.onPointerLeave, Je(f => {
                    d();
                    const v = n.content ? .getBoundingClientRect();
                    if (v) {
                        const g = n.content ? .dataset.side,
                            w = g === "right",
                            p = w ? -5 : 5,
                            h = v[w ? "left" : "right"],
                            x = v[w ? "right" : "left"];
                        s.onPointerGraceIntentChange({
                            area: [{
                                x: f.clientX + p,
                                y: f.clientY
                            }, {
                                x: h,
                                y: v.top
                            }, {
                                x,
                                y: v.top
                            }, {
                                x,
                                y: v.bottom
                            }, {
                                x: h,
                                y: v.bottom
                            }],
                            side: g
                        }), window.clearTimeout(c.current), c.current = window.setTimeout(() => s.onPointerGraceIntentChange(null), 300)
                    } else {
                        if (s.onTriggerLeave(f), f.defaultPrevented) return;
                        s.onPointerGraceIntentChange(null)
                    }
                })),
                onKeyDown: P(e.onKeyDown, f => {
                    const v = s.searchRef.current !== "";
                    e.disabled || v && f.key === " " || ml[o.dir].includes(f.key) && (n.onOpenChange(!0), n.content ? .focus(), f.preventDefault())
                })
            })
        })
    });
Yr.displayName = Ye;
var Xr = "MenuSubContent",
    qr = a.forwardRef((e, t) => {
        const n = Dr(ne, e.__scopeMenu),
            {
                forceMount: o = n.forceMount,
                ...r
            } = e,
            s = Ne(ne, e.__scopeMenu),
            i = ot(ne, e.__scopeMenu),
            c = zr(Xr, e.__scopeMenu),
            l = a.useRef(null),
            u = B(t, l);
        return m.jsx(Qe.Provider, {
            scope: e.__scopeMenu,
            children: m.jsx(de, {
                present: o || s.open,
                children: m.jsx(Qe.Slot, {
                    scope: e.__scopeMenu,
                    children: m.jsx($n, {
                        id: c.contentId,
                        "aria-labelledby": c.triggerId,
                        ...r,
                        ref: u,
                        align: "start",
                        side: i.dir === "rtl" ? "left" : "right",
                        disableOutsidePointerEvents: !1,
                        disableOutsideScroll: !1,
                        trapFocus: !1,
                        onOpenAutoFocus: d => {
                            i.isUsingKeyboardRef.current && l.current ? .focus(), d.preventDefault()
                        },
                        onCloseAutoFocus: d => d.preventDefault(),
                        onFocusOutside: P(e.onFocusOutside, d => {
                            d.target !== c.trigger && s.onOpenChange(!1)
                        }),
                        onEscapeKeyDown: P(e.onEscapeKeyDown, d => {
                            i.onClose(), d.preventDefault()
                        }),
                        onKeyDown: P(e.onKeyDown, d => {
                            const f = d.currentTarget.contains(d.target),
                                v = vl[i.dir].includes(d.key);
                            f && v && (s.onOpenChange(!1), c.trigger ? .focus(), d.preventDefault())
                        })
                    })
                })
            })
        })
    });
qr.displayName = Xr;

function Zr(e) {
    return e ? "open" : "closed"
}

function yt(e) {
    return e === "indeterminate"
}

function Hn(e) {
    return yt(e) ? "indeterminate" : e ? "checked" : "unchecked"
}

function Ll(e) {
    const t = document.activeElement;
    for (const n of e)
        if (n === t || (n.focus(), document.activeElement !== t)) return
}

function kl(e, t) {
    return e.map((n, o) => e[(t + o) % e.length])
}

function jl(e, t, n) {
    const r = t.length > 1 && Array.from(t).every(u => u === t[0]) ? t[0] : t,
        s = n ? e.indexOf(n) : -1;
    let i = kl(e, Math.max(s, 0));
    r.length === 1 && (i = i.filter(u => u !== n));
    const l = i.find(u => u.toLowerCase().startsWith(r.toLowerCase()));
    return l !== n ? l : void 0
}

function Fl(e, t) {
    const {
        x: n,
        y: o
    } = e;
    let r = !1;
    for (let s = 0, i = t.length - 1; s < t.length; i = s++) {
        const c = t[s],
            l = t[i],
            u = c.x,
            d = c.y,
            f = l.x,
            v = l.y;
        d > o != v > o && n < (f - u) * (o - d) / (v - d) + u && (r = !r)
    }
    return r
}

function $l(e, t) {
    if (!t) return !1;
    const n = {
        x: e.clientX,
        y: e.clientY
    };
    return Fl(n, t)
}

function Je(e) {
    return t => t.pointerType === "mouse" ? e(t) : void 0
}
var Bl = Or,
    Wl = kn,
    Hl = Nr,
    Vl = Lr,
    Ul = Bn,
    Kl = kr,
    Gl = Ft,
    zl = Fr,
    Yl = Br,
    Xl = Hr,
    ql = Ur,
    Zl = Kr,
    Ql = Gr,
    Jl = Yr,
    eu = qr,
    $t = "DropdownMenu",
    [tu, cd] = ge($t, [Ar]),
    q = Ar(),
    [nu, Qr] = tu($t),
    Jr = e => {
        const {
            __scopeDropdownMenu: t,
            children: n,
            dir: o,
            open: r,
            defaultOpen: s,
            onOpenChange: i,
            modal: c = !0
        } = e, l = q(t), u = a.useRef(null), [d, f] = Be({
            prop: r,
            defaultProp: s ? ? !1,
            onChange: i,
            caller: $t
        });
        return m.jsx(nu, {
            scope: t,
            triggerId: ce(),
            triggerRef: u,
            contentId: ce(),
            open: d,
            onOpenChange: f,
            onOpenToggle: a.useCallback(() => f(v => !v), [f]),
            modal: c,
            children: m.jsx(Bl, { ...l,
                open: d,
                onOpenChange: f,
                dir: o,
                modal: c,
                children: n
            })
        })
    };
Jr.displayName = $t;
var es = "DropdownMenuTrigger",
    ts = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            disabled: o = !1,
            ...r
        } = e, s = Qr(es, n), i = q(n);
        return m.jsx(Wl, {
            asChild: !0,
            ...i,
            children: m.jsx(O.button, {
                type: "button",
                id: s.triggerId,
                "aria-haspopup": "menu",
                "aria-expanded": s.open,
                "aria-controls": s.open ? s.contentId : void 0,
                "data-state": s.open ? "open" : "closed",
                "data-disabled": o ? "" : void 0,
                disabled: o,
                ...r,
                ref: Et(t, s.triggerRef),
                onPointerDown: P(e.onPointerDown, c => {
                    !o && c.button === 0 && c.ctrlKey === !1 && (s.onOpenToggle(), s.open || c.preventDefault())
                }),
                onKeyDown: P(e.onKeyDown, c => {
                    o || (["Enter", " "].includes(c.key) && s.onOpenToggle(), c.key === "ArrowDown" && s.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(c.key) && c.preventDefault())
                })
            })
        })
    });
ts.displayName = es;
var ou = "DropdownMenuPortal",
    ns = e => {
        const {
            __scopeDropdownMenu: t,
            ...n
        } = e, o = q(t);
        return m.jsx(Hl, { ...o,
            ...n
        })
    };
ns.displayName = ou;
var os = "DropdownMenuContent",
    rs = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = Qr(os, n), s = q(n), i = a.useRef(!1);
        return m.jsx(Vl, {
            id: r.contentId,
            "aria-labelledby": r.triggerId,
            ...s,
            ...o,
            ref: t,
            onCloseAutoFocus: P(e.onCloseAutoFocus, c => {
                i.current || r.triggerRef.current ? .focus(), i.current = !1, c.preventDefault()
            }),
            onInteractOutside: P(e.onInteractOutside, c => {
                const l = c.detail.originalEvent,
                    u = l.button === 0 && l.ctrlKey === !0,
                    d = l.button === 2 || u;
                (!r.modal || d) && (i.current = !0)
            }),
            style: { ...e.style,
                "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
                "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
                "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
            }
        })
    });
rs.displayName = os;
var ru = "DropdownMenuGroup",
    su = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Ul, { ...r,
            ...o,
            ref: t
        })
    });
su.displayName = ru;
var iu = "DropdownMenuLabel",
    ss = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Kl, { ...r,
            ...o,
            ref: t
        })
    });
ss.displayName = iu;
var au = "DropdownMenuItem",
    is = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Gl, { ...r,
            ...o,
            ref: t
        })
    });
is.displayName = au;
var cu = "DropdownMenuCheckboxItem",
    as = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(zl, { ...r,
            ...o,
            ref: t
        })
    });
as.displayName = cu;
var lu = "DropdownMenuRadioGroup",
    uu = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Yl, { ...r,
            ...o,
            ref: t
        })
    });
uu.displayName = lu;
var du = "DropdownMenuRadioItem",
    cs = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Xl, { ...r,
            ...o,
            ref: t
        })
    });
cs.displayName = du;
var fu = "DropdownMenuItemIndicator",
    ls = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(ql, { ...r,
            ...o,
            ref: t
        })
    });
ls.displayName = fu;
var pu = "DropdownMenuSeparator",
    us = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Zl, { ...r,
            ...o,
            ref: t
        })
    });
us.displayName = pu;
var mu = "DropdownMenuArrow",
    vu = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Ql, { ...r,
            ...o,
            ref: t
        })
    });
vu.displayName = mu;
var hu = "DropdownMenuSubTrigger",
    ds = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(Jl, { ...r,
            ...o,
            ref: t
        })
    });
ds.displayName = hu;
var gu = "DropdownMenuSubContent",
    fs = a.forwardRef((e, t) => {
        const {
            __scopeDropdownMenu: n,
            ...o
        } = e, r = q(n);
        return m.jsx(eu, { ...r,
            ...o,
            ref: t,
            style: { ...e.style,
                "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
                "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
                "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
            }
        })
    });
fs.displayName = gu;
var ld = Jr,
    ud = ts,
    dd = ns,
    fd = rs,
    pd = ss,
    md = is,
    vd = as,
    hd = cs,
    gd = ls,
    wd = us,
    xd = ds,
    yd = fs;

function vo(e, [t, n]) {
    return Math.min(n, Math.max(t, e))
}

function wu(e) {
    const t = a.useRef({
        value: e,
        previous: e
    });
    return a.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e])
}
var xu = [" ", "Enter", "ArrowUp", "ArrowDown"],
    yu = [" ", "Enter"],
    Ie = "Select",
    [Bt, Wt, Cu] = wn(Ie),
    [ze, Cd] = ge(Ie, [Cu, Ge]),
    Ht = Ge(),
    [bu, Ee] = ze(Ie),
    [Su, Eu] = ze(Ie),
    ps = e => {
        const {
            __scopeSelect: t,
            children: n,
            open: o,
            defaultOpen: r,
            onOpenChange: s,
            value: i,
            defaultValue: c,
            onValueChange: l,
            dir: u,
            name: d,
            autoComplete: f,
            disabled: v,
            required: g,
            form: w
        } = e, p = Ht(t), [h, x] = a.useState(null), [y, C] = a.useState(null), [b, S] = a.useState(!1), _ = Lt(u), [E, M] = Be({
            prop: o,
            defaultProp: r ? ? !1,
            onChange: s,
            caller: Ie
        }), [N, D] = Be({
            prop: i,
            defaultProp: c,
            onChange: l,
            caller: Ie
        }), j = a.useRef(null), F = h ? w || !!h.closest("form") : !0, [k, L] = a.useState(new Set), W = Array.from(k).map(I => I.props.value).join(";");
        return m.jsx(Uo, { ...p,
            children: m.jsxs(bu, {
                required: g,
                scope: t,
                trigger: h,
                onTriggerChange: x,
                valueNode: y,
                onValueNodeChange: C,
                valueNodeHasChildren: b,
                onValueNodeHasChildrenChange: S,
                contentId: ce(),
                value: N,
                onValueChange: D,
                open: E,
                onOpenChange: M,
                dir: _,
                triggerPointerDownPosRef: j,
                disabled: v,
                children: [m.jsx(Bt.Provider, {
                    scope: t,
                    children: m.jsx(Su, {
                        scope: e.__scopeSelect,
                        onNativeOptionAdd: a.useCallback(I => {
                            L($ => new Set($).add(I))
                        }, []),
                        onNativeOptionRemove: a.useCallback(I => {
                            L($ => {
                                const A = new Set($);
                                return A.delete(I), A
                            })
                        }, []),
                        children: n
                    })
                }), F ? m.jsxs(js, {
                    "aria-hidden": !0,
                    required: g,
                    tabIndex: -1,
                    name: d,
                    autoComplete: f,
                    value: N,
                    onChange: I => D(I.target.value),
                    disabled: v,
                    form: w,
                    children: [N === void 0 ? m.jsx("option", {
                        value: ""
                    }) : null, Array.from(k)]
                }, W) : null]
            })
        })
    };
ps.displayName = Ie;
var ms = "SelectTrigger",
    vs = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            disabled: o = !1,
            ...r
        } = e, s = Ht(n), i = Ee(ms, n), c = i.disabled || o, l = B(t, i.onTriggerChange), u = Wt(n), d = a.useRef("touch"), [f, v, g] = $s(p => {
            const h = u().filter(C => !C.disabled),
                x = h.find(C => C.value === i.value),
                y = Bs(h, p, x);
            y !== void 0 && i.onValueChange(y.value)
        }), w = p => {
            c || (i.onOpenChange(!0), g()), p && (i.triggerPointerDownPosRef.current = {
                x: Math.round(p.pageX),
                y: Math.round(p.pageY)
            })
        };
        return m.jsx(Tn, {
            asChild: !0,
            ...s,
            children: m.jsx(O.button, {
                type: "button",
                role: "combobox",
                "aria-controls": i.contentId,
                "aria-expanded": i.open,
                "aria-required": i.required,
                "aria-autocomplete": "none",
                dir: i.dir,
                "data-state": i.open ? "open" : "closed",
                disabled: c,
                "data-disabled": c ? "" : void 0,
                "data-placeholder": Fs(i.value) ? "" : void 0,
                ...r,
                ref: l,
                onClick: P(r.onClick, p => {
                    p.currentTarget.focus(), d.current !== "mouse" && w(p)
                }),
                onPointerDown: P(r.onPointerDown, p => {
                    d.current = p.pointerType;
                    const h = p.target;
                    h.hasPointerCapture(p.pointerId) && h.releasePointerCapture(p.pointerId), p.button === 0 && p.ctrlKey === !1 && p.pointerType === "mouse" && (w(p), p.preventDefault())
                }),
                onKeyDown: P(r.onKeyDown, p => {
                    const h = f.current !== "";
                    !(p.ctrlKey || p.altKey || p.metaKey) && p.key.length === 1 && v(p.key), !(h && p.key === " ") && xu.includes(p.key) && (w(), p.preventDefault())
                })
            })
        })
    });
vs.displayName = ms;
var hs = "SelectValue",
    gs = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            className: o,
            style: r,
            children: s,
            placeholder: i = "",
            ...c
        } = e, l = Ee(hs, n), {
            onValueNodeHasChildrenChange: u
        } = l, d = s !== void 0, f = B(t, l.onValueNodeChange);
        return z(() => {
            u(d)
        }, [u, d]), m.jsx(O.span, { ...c,
            ref: f,
            style: {
                pointerEvents: "none"
            },
            children: Fs(l.value) ? m.jsx(m.Fragment, {
                children: i
            }) : s
        })
    });
gs.displayName = hs;
var Ru = "SelectIcon",
    ws = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            children: o,
            ...r
        } = e;
        return m.jsx(O.span, {
            "aria-hidden": !0,
            ...r,
            ref: t,
            children: o || "▼"
        })
    });
ws.displayName = Ru;
var Pu = "SelectPortal",
    xs = e => m.jsx(Rt, {
        asChild: !0,
        ...e
    });
xs.displayName = Pu;
var Oe = "SelectContent",
    ys = a.forwardRef((e, t) => {
        const n = Ee(Oe, e.__scopeSelect),
            [o, r] = a.useState();
        if (z(() => {
                r(new DocumentFragment)
            }, []), !n.open) {
            const s = o;
            return s ? bt.createPortal(m.jsx(Cs, {
                scope: e.__scopeSelect,
                children: m.jsx(Bt.Slot, {
                    scope: e.__scopeSelect,
                    children: m.jsx("div", {
                        children: e.children
                    })
                })
            }), s) : null
        }
        return m.jsx(bs, { ...e,
            ref: t
        })
    });
ys.displayName = Oe;
var re = 10,
    [Cs, Re] = ze(Oe),
    Tu = "SelectContentImpl",
    Mu = Me("SelectContent.RemoveScroll"),
    bs = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            position: o = "item-aligned",
            onCloseAutoFocus: r,
            onEscapeKeyDown: s,
            onPointerDownOutside: i,
            side: c,
            sideOffset: l,
            align: u,
            alignOffset: d,
            arrowPadding: f,
            collisionBoundary: v,
            collisionPadding: g,
            sticky: w,
            hideWhenDetached: p,
            avoidCollisions: h,
            ...x
        } = e, y = Ee(Oe, n), [C, b] = a.useState(null), [S, _] = a.useState(null), E = B(t, T => b(T)), [M, N] = a.useState(null), [D, j] = a.useState(null), F = Wt(n), [k, L] = a.useState(!1), W = a.useRef(!1);
        a.useEffect(() => {
            if (C) return On(C)
        }, [C]), In();
        const I = a.useCallback(T => {
                const [H, ...X] = F().map(G => G.ref.current), [V] = X.slice(-1), U = document.activeElement;
                for (const G of T)
                    if (G === U || (G ? .scrollIntoView({
                            block: "nearest"
                        }), G === H && S && (S.scrollTop = 0), G === V && S && (S.scrollTop = S.scrollHeight), G ? .focus(), document.activeElement !== U)) return
            }, [F, S]),
            $ = a.useCallback(() => I([M, C]), [I, M, C]);
        a.useEffect(() => {
            k && $()
        }, [k, $]);
        const {
            onOpenChange: A,
            triggerPointerDownPosRef: R
        } = y;
        a.useEffect(() => {
            if (C) {
                let T = {
                    x: 0,
                    y: 0
                };
                const H = V => {
                        T = {
                            x: Math.abs(Math.round(V.pageX) - (R.current ? .x ? ? 0)),
                            y: Math.abs(Math.round(V.pageY) - (R.current ? .y ? ? 0))
                        }
                    },
                    X = V => {
                        T.x <= 10 && T.y <= 10 ? V.preventDefault() : C.contains(V.target) || A(!1), document.removeEventListener("pointermove", H), R.current = null
                    };
                return R.current !== null && (document.addEventListener("pointermove", H), document.addEventListener("pointerup", X, {
                    capture: !0,
                    once: !0
                })), () => {
                    document.removeEventListener("pointermove", H), document.removeEventListener("pointerup", X, {
                        capture: !0
                    })
                }
            }
        }, [C, A, R]), a.useEffect(() => {
            const T = () => A(!1);
            return window.addEventListener("blur", T), window.addEventListener("resize", T), () => {
                window.removeEventListener("blur", T), window.removeEventListener("resize", T)
            }
        }, [A]);
        const [K, Y] = $s(T => {
            const H = F().filter(U => !U.disabled),
                X = H.find(U => U.ref.current === document.activeElement),
                V = Bs(H, T, X);
            V && setTimeout(() => V.ref.current.focus())
        }), oe = a.useCallback((T, H, X) => {
            const V = !W.current && !X;
            (y.value !== void 0 && y.value === H || V) && (N(T), V && (W.current = !0))
        }, [y.value]), pe = a.useCallback(() => C ? .focus(), [C]), ee = a.useCallback((T, H, X) => {
            const V = !W.current && !X;
            (y.value !== void 0 && y.value === H || V) && j(T)
        }, [y.value]), me = o === "popper" ? pn : Ss, Z = me === pn ? {
            side: c,
            sideOffset: l,
            align: u,
            alignOffset: d,
            arrowPadding: f,
            collisionBoundary: v,
            collisionPadding: g,
            sticky: w,
            hideWhenDetached: p,
            avoidCollisions: h
        } : {};
        return m.jsx(Cs, {
            scope: n,
            content: C,
            viewport: S,
            onViewportChange: _,
            itemRefCallback: oe,
            selectedItem: M,
            onItemLeave: pe,
            itemTextRefCallback: ee,
            focusSelectedItem: $,
            selectedItemText: D,
            position: o,
            isPositioned: k,
            searchRef: K,
            children: m.jsx(Dt, {
                as: Mu,
                allowPinchZoom: !0,
                children: m.jsx(It, {
                    asChild: !0,
                    trapped: y.open,
                    onMountAutoFocus: T => {
                        T.preventDefault()
                    },
                    onUnmountAutoFocus: P(r, T => {
                        y.trigger ? .focus({
                            preventScroll: !0
                        }), T.preventDefault()
                    }),
                    children: m.jsx(Ve, {
                        asChild: !0,
                        disableOutsidePointerEvents: !0,
                        onEscapeKeyDown: s,
                        onPointerDownOutside: i,
                        onFocusOutside: T => T.preventDefault(),
                        onDismiss: () => y.onOpenChange(!1),
                        children: m.jsx(me, {
                            role: "listbox",
                            id: y.contentId,
                            "data-state": y.open ? "open" : "closed",
                            dir: y.dir,
                            onContextMenu: T => T.preventDefault(),
                            ...x,
                            ...Z,
                            onPlaced: () => L(!0),
                            ref: E,
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                outline: "none",
                                ...x.style
                            },
                            onKeyDown: P(x.onKeyDown, T => {
                                const H = T.ctrlKey || T.altKey || T.metaKey;
                                if (T.key === "Tab" && T.preventDefault(), !H && T.key.length === 1 && Y(T.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(T.key)) {
                                    let V = F().filter(U => !U.disabled).map(U => U.ref.current);
                                    if (["ArrowUp", "End"].includes(T.key) && (V = V.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(T.key)) {
                                        const U = T.target,
                                            G = V.indexOf(U);
                                        V = V.slice(G + 1)
                                    }
                                    setTimeout(() => I(V)), T.preventDefault()
                                }
                            })
                        })
                    })
                })
            })
        })
    });
bs.displayName = Tu;
var _u = "SelectItemAlignedPosition",
    Ss = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            onPlaced: o,
            ...r
        } = e, s = Ee(Oe, n), i = Re(Oe, n), [c, l] = a.useState(null), [u, d] = a.useState(null), f = B(t, E => d(E)), v = Wt(n), g = a.useRef(!1), w = a.useRef(!0), {
            viewport: p,
            selectedItem: h,
            selectedItemText: x,
            focusSelectedItem: y
        } = i, C = a.useCallback(() => {
            if (s.trigger && s.valueNode && c && u && p && h && x) {
                const E = s.trigger.getBoundingClientRect(),
                    M = u.getBoundingClientRect(),
                    N = s.valueNode.getBoundingClientRect(),
                    D = x.getBoundingClientRect();
                if (s.dir !== "rtl") {
                    const U = D.left - M.left,
                        G = N.left - U,
                        te = E.left - G,
                        Pe = E.width + te,
                        Ut = Math.max(Pe, M.width),
                        Kt = window.innerWidth - re,
                        Gt = vo(G, [re, Math.max(re, Kt - Ut)]);
                    c.style.minWidth = Pe + "px", c.style.left = Gt + "px"
                } else {
                    const U = M.right - D.right,
                        G = window.innerWidth - N.right - U,
                        te = window.innerWidth - E.right - G,
                        Pe = E.width + te,
                        Ut = Math.max(Pe, M.width),
                        Kt = window.innerWidth - re,
                        Gt = vo(G, [re, Math.max(re, Kt - Ut)]);
                    c.style.minWidth = Pe + "px", c.style.right = Gt + "px"
                }
                const j = v(),
                    F = window.innerHeight - re * 2,
                    k = p.scrollHeight,
                    L = window.getComputedStyle(u),
                    W = parseInt(L.borderTopWidth, 10),
                    I = parseInt(L.paddingTop, 10),
                    $ = parseInt(L.borderBottomWidth, 10),
                    A = parseInt(L.paddingBottom, 10),
                    R = W + I + k + A + $,
                    K = Math.min(h.offsetHeight * 5, R),
                    Y = window.getComputedStyle(p),
                    oe = parseInt(Y.paddingTop, 10),
                    pe = parseInt(Y.paddingBottom, 10),
                    ee = E.top + E.height / 2 - re,
                    me = F - ee,
                    Z = h.offsetHeight / 2,
                    T = h.offsetTop + Z,
                    H = W + I + T,
                    X = R - H;
                if (H <= ee) {
                    const U = j.length > 0 && h === j[j.length - 1].ref.current;
                    c.style.bottom = "0px";
                    const G = u.clientHeight - p.offsetTop - p.offsetHeight,
                        te = Math.max(me, Z + (U ? pe : 0) + G + $),
                        Pe = H + te;
                    c.style.height = Pe + "px"
                } else {
                    const U = j.length > 0 && h === j[0].ref.current;
                    c.style.top = "0px";
                    const te = Math.max(ee, W + p.offsetTop + (U ? oe : 0) + Z) + X;
                    c.style.height = te + "px", p.scrollTop = H - ee + p.offsetTop
                }
                c.style.margin = `${re}px 0`, c.style.minHeight = K + "px", c.style.maxHeight = F + "px", o ? .(), requestAnimationFrame(() => g.current = !0)
            }
        }, [v, s.trigger, s.valueNode, c, u, p, h, x, s.dir, o]);
        z(() => C(), [C]);
        const [b, S] = a.useState();
        z(() => {
            u && S(window.getComputedStyle(u).zIndex)
        }, [u]);
        const _ = a.useCallback(E => {
            E && w.current === !0 && (C(), y ? .(), w.current = !1)
        }, [C, y]);
        return m.jsx(Iu, {
            scope: n,
            contentWrapper: c,
            shouldExpandOnScrollRef: g,
            onScrollButtonChange: _,
            children: m.jsx("div", {
                ref: l,
                style: {
                    display: "flex",
                    flexDirection: "column",
                    position: "fixed",
                    zIndex: b
                },
                children: m.jsx(O.div, { ...r,
                    ref: f,
                    style: {
                        boxSizing: "border-box",
                        maxHeight: "100%",
                        ...r.style
                    }
                })
            })
        })
    });
Ss.displayName = _u;
var Au = "SelectPopperPosition",
    pn = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            align: o = "start",
            collisionPadding: r = re,
            ...s
        } = e, i = Ht(n);
        return m.jsx(Mn, { ...i,
            ...s,
            ref: t,
            align: o,
            collisionPadding: r,
            style: {
                boxSizing: "border-box",
                ...s.style,
                "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-select-content-available-width": "var(--radix-popper-available-width)",
                "--radix-select-content-available-height": "var(--radix-popper-available-height)",
                "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
            }
        })
    });
pn.displayName = Au;
var [Iu, Vn] = ze(Oe, {}), mn = "SelectViewport", Es = a.forwardRef((e, t) => {
    const {
        __scopeSelect: n,
        nonce: o,
        ...r
    } = e, s = Re(mn, n), i = Vn(mn, n), c = B(t, s.onViewportChange), l = a.useRef(0);
    return m.jsxs(m.Fragment, {
        children: [m.jsx("style", {
            dangerouslySetInnerHTML: {
                __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
            },
            nonce: o
        }), m.jsx(Bt.Slot, {
            scope: n,
            children: m.jsx(O.div, {
                "data-radix-select-viewport": "",
                role: "presentation",
                ...r,
                ref: c,
                style: {
                    position: "relative",
                    flex: 1,
                    overflow: "hidden auto",
                    ...r.style
                },
                onScroll: P(r.onScroll, u => {
                    const d = u.currentTarget,
                        {
                            contentWrapper: f,
                            shouldExpandOnScrollRef: v
                        } = i;
                    if (v ? .current && f) {
                        const g = Math.abs(l.current - d.scrollTop);
                        if (g > 0) {
                            const w = window.innerHeight - re * 2,
                                p = parseFloat(f.style.minHeight),
                                h = parseFloat(f.style.height),
                                x = Math.max(p, h);
                            if (x < w) {
                                const y = x + g,
                                    C = Math.min(w, y),
                                    b = y - C;
                                f.style.height = C + "px", f.style.bottom === "0px" && (d.scrollTop = b > 0 ? b : 0, f.style.justifyContent = "flex-end")
                            }
                        }
                    }
                    l.current = d.scrollTop
                })
            })
        })]
    })
});
Es.displayName = mn;
var Rs = "SelectGroup",
    [Ou, Du] = ze(Rs),
    Nu = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            ...o
        } = e, r = ce();
        return m.jsx(Ou, {
            scope: n,
            id: r,
            children: m.jsx(O.div, {
                role: "group",
                "aria-labelledby": r,
                ...o,
                ref: t
            })
        })
    });
Nu.displayName = Rs;
var Ps = "SelectLabel",
    Ts = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            ...o
        } = e, r = Du(Ps, n);
        return m.jsx(O.div, {
            id: r.id,
            ...o,
            ref: t
        })
    });
Ts.displayName = Ps;
var Ct = "SelectItem",
    [Lu, Ms] = ze(Ct),
    _s = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            value: o,
            disabled: r = !1,
            textValue: s,
            ...i
        } = e, c = Ee(Ct, n), l = Re(Ct, n), u = c.value === o, [d, f] = a.useState(s ? ? ""), [v, g] = a.useState(!1), w = B(t, y => l.itemRefCallback ? .(y, o, r)), p = ce(), h = a.useRef("touch"), x = () => {
            r || (c.onValueChange(o), c.onOpenChange(!1))
        };
        if (o === "") throw new Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
        return m.jsx(Lu, {
            scope: n,
            value: o,
            disabled: r,
            textId: p,
            isSelected: u,
            onItemTextChange: a.useCallback(y => {
                f(C => C || (y ? .textContent ? ? "").trim())
            }, []),
            children: m.jsx(Bt.ItemSlot, {
                scope: n,
                value: o,
                disabled: r,
                textValue: d,
                children: m.jsx(O.div, {
                    role: "option",
                    "aria-labelledby": p,
                    "data-highlighted": v ? "" : void 0,
                    "aria-selected": u && v,
                    "data-state": u ? "checked" : "unchecked",
                    "aria-disabled": r || void 0,
                    "data-disabled": r ? "" : void 0,
                    tabIndex: r ? void 0 : -1,
                    ...i,
                    ref: w,
                    onFocus: P(i.onFocus, () => g(!0)),
                    onBlur: P(i.onBlur, () => g(!1)),
                    onClick: P(i.onClick, () => {
                        h.current !== "mouse" && x()
                    }),
                    onPointerUp: P(i.onPointerUp, () => {
                        h.current === "mouse" && x()
                    }),
                    onPointerDown: P(i.onPointerDown, y => {
                        h.current = y.pointerType
                    }),
                    onPointerMove: P(i.onPointerMove, y => {
                        h.current = y.pointerType, r ? l.onItemLeave ? .() : h.current === "mouse" && y.currentTarget.focus({
                            preventScroll: !0
                        })
                    }),
                    onPointerLeave: P(i.onPointerLeave, y => {
                        y.currentTarget === document.activeElement && l.onItemLeave ? .()
                    }),
                    onKeyDown: P(i.onKeyDown, y => {
                        l.searchRef ? .current !== "" && y.key === " " || (yu.includes(y.key) && x(), y.key === " " && y.preventDefault())
                    })
                })
            })
        })
    });
_s.displayName = Ct;
var Xe = "SelectItemText",
    As = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            className: o,
            style: r,
            ...s
        } = e, i = Ee(Xe, n), c = Re(Xe, n), l = Ms(Xe, n), u = Eu(Xe, n), [d, f] = a.useState(null), v = B(t, x => f(x), l.onItemTextChange, x => c.itemTextRefCallback ? .(x, l.value, l.disabled)), g = d ? .textContent, w = a.useMemo(() => m.jsx("option", {
            value: l.value,
            disabled: l.disabled,
            children: g
        }, l.value), [l.disabled, l.value, g]), {
            onNativeOptionAdd: p,
            onNativeOptionRemove: h
        } = u;
        return z(() => (p(w), () => h(w)), [p, h, w]), m.jsxs(m.Fragment, {
            children: [m.jsx(O.span, {
                id: l.textId,
                ...s,
                ref: v
            }), l.isSelected && i.valueNode && !i.valueNodeHasChildren ? bt.createPortal(s.children, i.valueNode) : null]
        })
    });
As.displayName = Xe;
var Is = "SelectItemIndicator",
    Os = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            ...o
        } = e;
        return Ms(Is, n).isSelected ? m.jsx(O.span, {
            "aria-hidden": !0,
            ...o,
            ref: t
        }) : null
    });
Os.displayName = Is;
var vn = "SelectScrollUpButton",
    Ds = a.forwardRef((e, t) => {
        const n = Re(vn, e.__scopeSelect),
            o = Vn(vn, e.__scopeSelect),
            [r, s] = a.useState(!1),
            i = B(t, o.onScrollButtonChange);
        return z(() => {
            if (n.viewport && n.isPositioned) {
                let c = function() {
                    const u = l.scrollTop > 0;
                    s(u)
                };
                const l = n.viewport;
                return c(), l.addEventListener("scroll", c), () => l.removeEventListener("scroll", c)
            }
        }, [n.viewport, n.isPositioned]), r ? m.jsx(Ls, { ...e,
            ref: i,
            onAutoScroll: () => {
                const {
                    viewport: c,
                    selectedItem: l
                } = n;
                c && l && (c.scrollTop = c.scrollTop - l.offsetHeight)
            }
        }) : null
    });
Ds.displayName = vn;
var hn = "SelectScrollDownButton",
    Ns = a.forwardRef((e, t) => {
        const n = Re(hn, e.__scopeSelect),
            o = Vn(hn, e.__scopeSelect),
            [r, s] = a.useState(!1),
            i = B(t, o.onScrollButtonChange);
        return z(() => {
            if (n.viewport && n.isPositioned) {
                let c = function() {
                    const u = l.scrollHeight - l.clientHeight,
                        d = Math.ceil(l.scrollTop) < u;
                    s(d)
                };
                const l = n.viewport;
                return c(), l.addEventListener("scroll", c), () => l.removeEventListener("scroll", c)
            }
        }, [n.viewport, n.isPositioned]), r ? m.jsx(Ls, { ...e,
            ref: i,
            onAutoScroll: () => {
                const {
                    viewport: c,
                    selectedItem: l
                } = n;
                c && l && (c.scrollTop = c.scrollTop + l.offsetHeight)
            }
        }) : null
    });
Ns.displayName = hn;
var Ls = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            onAutoScroll: o,
            ...r
        } = e, s = Re("SelectScrollButton", n), i = a.useRef(null), c = Wt(n), l = a.useCallback(() => {
            i.current !== null && (window.clearInterval(i.current), i.current = null)
        }, []);
        return a.useEffect(() => () => l(), [l]), z(() => {
            c().find(d => d.ref.current === document.activeElement) ? .ref.current ? .scrollIntoView({
                block: "nearest"
            })
        }, [c]), m.jsx(O.div, {
            "aria-hidden": !0,
            ...r,
            ref: t,
            style: {
                flexShrink: 0,
                ...r.style
            },
            onPointerDown: P(r.onPointerDown, () => {
                i.current === null && (i.current = window.setInterval(o, 50))
            }),
            onPointerMove: P(r.onPointerMove, () => {
                s.onItemLeave ? .(), i.current === null && (i.current = window.setInterval(o, 50))
            }),
            onPointerLeave: P(r.onPointerLeave, () => {
                l()
            })
        })
    }),
    ku = "SelectSeparator",
    ks = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            ...o
        } = e;
        return m.jsx(O.div, {
            "aria-hidden": !0,
            ...o,
            ref: t
        })
    });
ks.displayName = ku;
var gn = "SelectArrow",
    ju = a.forwardRef((e, t) => {
        const {
            __scopeSelect: n,
            ...o
        } = e, r = Ht(n), s = Ee(gn, n), i = Re(gn, n);
        return s.open && i.position === "popper" ? m.jsx(_n, { ...r,
            ...o,
            ref: t
        }) : null
    });
ju.displayName = gn;
var Fu = "SelectBubbleInput",
    js = a.forwardRef(({
        __scopeSelect: e,
        value: t,
        ...n
    }, o) => {
        const r = a.useRef(null),
            s = B(o, r),
            i = wu(t);
        return a.useEffect(() => {
            const c = r.current;
            if (!c) return;
            const l = window.HTMLSelectElement.prototype,
                d = Object.getOwnPropertyDescriptor(l, "value").set;
            if (i !== t && d) {
                const f = new Event("change", {
                    bubbles: !0
                });
                d.call(c, t), c.dispatchEvent(f)
            }
        }, [i, t]), m.jsx(O.select, { ...n,
            style: { ...Eo,
                ...n.style
            },
            ref: s,
            defaultValue: t
        })
    });
js.displayName = Fu;

function Fs(e) {
    return e === "" || e === void 0
}

function $s(e) {
    const t = le(e),
        n = a.useRef(""),
        o = a.useRef(0),
        r = a.useCallback(i => {
            const c = n.current + i;
            t(c),
                function l(u) {
                    n.current = u, window.clearTimeout(o.current), u !== "" && (o.current = window.setTimeout(() => l(""), 1e3))
                }(c)
        }, [t]),
        s = a.useCallback(() => {
            n.current = "", window.clearTimeout(o.current)
        }, []);
    return a.useEffect(() => () => window.clearTimeout(o.current), []), [n, r, s]
}

function Bs(e, t, n) {
    const r = t.length > 1 && Array.from(t).every(u => u === t[0]) ? t[0] : t,
        s = n ? e.indexOf(n) : -1;
    let i = $u(e, Math.max(s, 0));
    r.length === 1 && (i = i.filter(u => u !== n));
    const l = i.find(u => u.textValue.toLowerCase().startsWith(r.toLowerCase()));
    return l !== n ? l : void 0
}

function $u(e, t) {
    return e.map((n, o) => e[(t + o) % e.length])
}
var bd = ps,
    Sd = vs,
    Ed = gs,
    Rd = ws,
    Pd = xs,
    Td = ys,
    Md = Es,
    _d = Ts,
    Ad = _s,
    Id = As,
    Od = Os,
    Dd = Ds,
    Nd = Ns,
    Ld = ks,
    Vt = "Tabs",
    [Bu, kd] = ge(Vt, [kt]),
    Ws = kt(),
    [Wu, Un] = Bu(Vt),
    Hs = a.forwardRef((e, t) => {
        const {
            __scopeTabs: n,
            value: o,
            onValueChange: r,
            defaultValue: s,
            orientation: i = "horizontal",
            dir: c,
            activationMode: l = "automatic",
            ...u
        } = e, d = Lt(c), [f, v] = Be({
            prop: o,
            onChange: r,
            defaultProp: s ? ? "",
            caller: Vt
        });
        return m.jsx(Wu, {
            scope: n,
            baseId: ce(),
            value: f,
            onValueChange: v,
            orientation: i,
            dir: d,
            activationMode: l,
            children: m.jsx(O.div, {
                dir: d,
                "data-orientation": i,
                ...u,
                ref: t
            })
        })
    });
Hs.displayName = Vt;
var Vs = "TabsList",
    Us = a.forwardRef((e, t) => {
        const {
            __scopeTabs: n,
            loop: o = !0,
            ...r
        } = e, s = Un(Vs, n), i = Ws(n);
        return m.jsx(Tr, {
            asChild: !0,
            ...i,
            orientation: s.orientation,
            dir: s.dir,
            loop: o,
            children: m.jsx(O.div, {
                role: "tablist",
                "aria-orientation": s.orientation,
                ...r,
                ref: t
            })
        })
    });
Us.displayName = Vs;
var Ks = "TabsTrigger",
    Gs = a.forwardRef((e, t) => {
        const {
            __scopeTabs: n,
            value: o,
            disabled: r = !1,
            ...s
        } = e, i = Un(Ks, n), c = Ws(n), l = Xs(i.baseId, o), u = qs(i.baseId, o), d = o === i.value;
        return m.jsx(Mr, {
            asChild: !0,
            ...c,
            focusable: !r,
            active: d,
            children: m.jsx(O.button, {
                type: "button",
                role: "tab",
                "aria-selected": d,
                "aria-controls": u,
                "data-state": d ? "active" : "inactive",
                "data-disabled": r ? "" : void 0,
                disabled: r,
                id: l,
                ...s,
                ref: t,
                onMouseDown: P(e.onMouseDown, f => {
                    !r && f.button === 0 && f.ctrlKey === !1 ? i.onValueChange(o) : f.preventDefault()
                }),
                onKeyDown: P(e.onKeyDown, f => {
                    [" ", "Enter"].includes(f.key) && i.onValueChange(o)
                }),
                onFocus: P(e.onFocus, () => {
                    const f = i.activationMode !== "manual";
                    !d && !r && f && i.onValueChange(o)
                })
            })
        })
    });
Gs.displayName = Ks;
var zs = "TabsContent",
    Ys = a.forwardRef((e, t) => {
        const {
            __scopeTabs: n,
            value: o,
            forceMount: r,
            children: s,
            ...i
        } = e, c = Un(zs, n), l = Xs(c.baseId, o), u = qs(c.baseId, o), d = o === c.value, f = a.useRef(d);
        return a.useEffect(() => {
            const v = requestAnimationFrame(() => f.current = !1);
            return () => cancelAnimationFrame(v)
        }, []), m.jsx(de, {
            present: r || d,
            children: ({
                present: v
            }) => m.jsx(O.div, {
                "data-state": d ? "active" : "inactive",
                "data-orientation": c.orientation,
                role: "tabpanel",
                "aria-labelledby": l,
                hidden: !v,
                id: u,
                tabIndex: 0,
                ...i,
                ref: t,
                style: { ...e.style,
                    animationDuration: f.current ? "0s" : void 0
                },
                children: v && s
            })
        })
    });
Ys.displayName = zs;

function Xs(e, t) {
    return `${e}-trigger-${t}`
}

function qs(e, t) {
    return `${e}-content-${t}`
}
var jd = Hs,
    Fd = Us,
    $d = Gs,
    Bd = Ys;
export {
    Ed as $, ud as A, Ku as B, qu as C, sd as D, ce as E, Lt as F, Sd as G, Rd as H, md as I, Dd as J, Nd as K, pd as L, Pd as M, Td as N, nd as O, O as P, Md as Q, Uu as R, Vu as S, rd as T, _d as U, Ro as V, Ad as W, Od as X, Id as Y, Ld as Z, bd as _, ge as a, wu as a0, _a as a1, Zu as a2, Qu as a3, ai as a4, Fd as a5, $d as a6, Bd as a7, jd as a8, Be as b, wn as c, de as d, le as e, P as f, Rt as g, z as h, yo as i, m as j, Xu as k, od as l, id as m, Ju as n, ed as o, td as p, xd as q, yd as r, dd as s, fd as t, B as u, vd as v, gd as w, hd as x, wd as y, ld as z
};