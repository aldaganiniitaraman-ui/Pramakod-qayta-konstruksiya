import {
    d as Ai,
    g as oe,
    r as L,
    R as S
} from "./vendor-react-0UbFf74s.js";

function Gh(e) {
    var t, r, n = "";
    if (typeof e == "string" || typeof e == "number") n += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++) e[t] && (r = Gh(e[t])) && (n && (n += " "), n += r)
        } else
            for (r in e) e[r] && (n && (n += " "), n += r);
    return n
}

function J() {
    for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++)(e = arguments[r]) && (t = Gh(e)) && (n && (n += " "), n += t);
    return n
}
var Rm = Array.isArray,
    Fe = Rm,
    Lm = typeof Ai == "object" && Ai && Ai.Object === Object && Ai,
    Vh = Lm,
    Bm = Vh,
    Fm = typeof self == "object" && self && self.Object === Object && self,
    Wm = Bm || Fm || Function("return this")(),
    ht = Wm,
    zm = ht,
    Um = zm.Symbol,
    yi = Um,
    Ks = yi,
    Xh = Object.prototype,
    Hm = Xh.hasOwnProperty,
    qm = Xh.toString,
    gn = Ks ? Ks.toStringTag : void 0;

function Km(e) {
    var t = Hm.call(e, gn),
        r = e[gn];
    try {
        e[gn] = void 0;
        var n = !0
    } catch {}
    var i = qm.call(e);
    return n && (t ? e[gn] = r : delete e[gn]), i
}
var Gm = Km,
    Vm = Object.prototype,
    Xm = Vm.toString;

function Ym(e) {
    return Xm.call(e)
}
var Zm = Ym,
    Gs = yi,
    Jm = Gm,
    Qm = Zm,
    eg = "[object Null]",
    tg = "[object Undefined]",
    Vs = Gs ? Gs.toStringTag : void 0;

function rg(e) {
    return e == null ? e === void 0 ? tg : eg : Vs && Vs in Object(e) ? Jm(e) : Qm(e)
}
var $t = rg;

function ng(e) {
    return e != null && typeof e == "object"
}
var Tt = ng,
    ig = $t,
    ag = Tt,
    og = "[object Symbol]";

function ug(e) {
    return typeof e == "symbol" || ag(e) && ig(e) == og
}
var tn = ug,
    cg = Fe,
    sg = tn,
    lg = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    fg = /^\w*$/;

function pg(e, t) {
    if (cg(e)) return !1;
    var r = typeof e;
    return r == "number" || r == "symbol" || r == "boolean" || e == null || sg(e) ? !0 : fg.test(e) || !lg.test(e) || t != null && e in Object(t)
}
var Dc = pg;

function hg(e) {
    var t = typeof e;
    return e != null && (t == "object" || t == "function")
}
var Rt = hg;
const rn = oe(Rt);
var dg = $t,
    vg = Rt,
    yg = "[object AsyncFunction]",
    mg = "[object Function]",
    gg = "[object GeneratorFunction]",
    bg = "[object Proxy]";

function xg(e) {
    if (!vg(e)) return !1;
    var t = dg(e);
    return t == mg || t == gg || t == yg || t == bg
}
var Rc = xg;
const V = oe(Rc);
var wg = ht,
    Og = wg["__core-js_shared__"],
    Ag = Og,
    No = Ag,
    Xs = function() {
        var e = /[^.]+$/.exec(No && No.keys && No.keys.IE_PROTO || "");
        return e ? "Symbol(src)_1." + e : ""
    }();

function Sg(e) {
    return !!Xs && Xs in e
}
var Pg = Sg,
    _g = Function.prototype,
    $g = _g.toString;

function Tg(e) {
    if (e != null) {
        try {
            return $g.call(e)
        } catch {}
        try {
            return e + ""
        } catch {}
    }
    return ""
}
var Yh = Tg,
    Eg = Rc,
    jg = Pg,
    Mg = Rt,
    Cg = Yh,
    Ig = /[\\^$.*+?()[\]{}|]/g,
    kg = /^\[object .+?Constructor\]$/,
    Ng = Function.prototype,
    Dg = Object.prototype,
    Rg = Ng.toString,
    Lg = Dg.hasOwnProperty,
    Bg = RegExp("^" + Rg.call(Lg).replace(Ig, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");

function Fg(e) {
    if (!Mg(e) || jg(e)) return !1;
    var t = Eg(e) ? Bg : kg;
    return t.test(Cg(e))
}
var Wg = Fg;

function zg(e, t) {
    return e ? .[t]
}
var Ug = zg,
    Hg = Wg,
    qg = Ug;

function Kg(e, t) {
    var r = qg(e, t);
    return Hg(r) ? r : void 0
}
var fr = Kg,
    Gg = fr,
    Vg = Gg(Object, "create"),
    Ba = Vg,
    Ys = Ba;

function Xg() {
    this.__data__ = Ys ? Ys(null) : {}, this.size = 0
}
var Yg = Xg;

function Zg(e) {
    var t = this.has(e) && delete this.__data__[e];
    return this.size -= t ? 1 : 0, t
}
var Jg = Zg,
    Qg = Ba,
    eb = "__lodash_hash_undefined__",
    tb = Object.prototype,
    rb = tb.hasOwnProperty;

function nb(e) {
    var t = this.__data__;
    if (Qg) {
        var r = t[e];
        return r === eb ? void 0 : r
    }
    return rb.call(t, e) ? t[e] : void 0
}
var ib = nb,
    ab = Ba,
    ob = Object.prototype,
    ub = ob.hasOwnProperty;

function cb(e) {
    var t = this.__data__;
    return ab ? t[e] !== void 0 : ub.call(t, e)
}
var sb = cb,
    lb = Ba,
    fb = "__lodash_hash_undefined__";

function pb(e, t) {
    var r = this.__data__;
    return this.size += this.has(e) ? 0 : 1, r[e] = lb && t === void 0 ? fb : t, this
}
var hb = pb,
    db = Yg,
    vb = Jg,
    yb = ib,
    mb = sb,
    gb = hb;

function nn(e) {
    var t = -1,
        r = e == null ? 0 : e.length;
    for (this.clear(); ++t < r;) {
        var n = e[t];
        this.set(n[0], n[1])
    }
}
nn.prototype.clear = db;
nn.prototype.delete = vb;
nn.prototype.get = yb;
nn.prototype.has = mb;
nn.prototype.set = gb;
var bb = nn;

function xb() {
    this.__data__ = [], this.size = 0
}
var wb = xb;

function Ob(e, t) {
    return e === t || e !== e && t !== t
}
var Lc = Ob,
    Ab = Lc;

function Sb(e, t) {
    for (var r = e.length; r--;)
        if (Ab(e[r][0], t)) return r;
    return -1
}
var Fa = Sb,
    Pb = Fa,
    _b = Array.prototype,
    $b = _b.splice;

function Tb(e) {
    var t = this.__data__,
        r = Pb(t, e);
    if (r < 0) return !1;
    var n = t.length - 1;
    return r == n ? t.pop() : $b.call(t, r, 1), --this.size, !0
}
var Eb = Tb,
    jb = Fa;

function Mb(e) {
    var t = this.__data__,
        r = jb(t, e);
    return r < 0 ? void 0 : t[r][1]
}
var Cb = Mb,
    Ib = Fa;

function kb(e) {
    return Ib(this.__data__, e) > -1
}
var Nb = kb,
    Db = Fa;

function Rb(e, t) {
    var r = this.__data__,
        n = Db(r, e);
    return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this
}
var Lb = Rb,
    Bb = wb,
    Fb = Eb,
    Wb = Cb,
    zb = Nb,
    Ub = Lb;

function an(e) {
    var t = -1,
        r = e == null ? 0 : e.length;
    for (this.clear(); ++t < r;) {
        var n = e[t];
        this.set(n[0], n[1])
    }
}
an.prototype.clear = Bb;
an.prototype.delete = Fb;
an.prototype.get = Wb;
an.prototype.has = zb;
an.prototype.set = Ub;
var Wa = an,
    Hb = fr,
    qb = ht,
    Kb = Hb(qb, "Map"),
    Bc = Kb,
    Zs = bb,
    Gb = Wa,
    Vb = Bc;

function Xb() {
    this.size = 0, this.__data__ = {
        hash: new Zs,
        map: new(Vb || Gb),
        string: new Zs
    }
}
var Yb = Xb;

function Zb(e) {
    var t = typeof e;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null
}
var Jb = Zb,
    Qb = Jb;

function e0(e, t) {
    var r = e.__data__;
    return Qb(t) ? r[typeof t == "string" ? "string" : "hash"] : r.map
}
var za = e0,
    t0 = za;

function r0(e) {
    var t = t0(this, e).delete(e);
    return this.size -= t ? 1 : 0, t
}
var n0 = r0,
    i0 = za;

function a0(e) {
    return i0(this, e).get(e)
}
var o0 = a0,
    u0 = za;

function c0(e) {
    return u0(this, e).has(e)
}
var s0 = c0,
    l0 = za;

function f0(e, t) {
    var r = l0(this, e),
        n = r.size;
    return r.set(e, t), this.size += r.size == n ? 0 : 1, this
}
var p0 = f0,
    h0 = Yb,
    d0 = n0,
    v0 = o0,
    y0 = s0,
    m0 = p0;

function on(e) {
    var t = -1,
        r = e == null ? 0 : e.length;
    for (this.clear(); ++t < r;) {
        var n = e[t];
        this.set(n[0], n[1])
    }
}
on.prototype.clear = h0;
on.prototype.delete = d0;
on.prototype.get = v0;
on.prototype.has = y0;
on.prototype.set = m0;
var Fc = on,
    Zh = Fc,
    g0 = "Expected a function";

function Wc(e, t) {
    if (typeof e != "function" || t != null && typeof t != "function") throw new TypeError(g0);
    var r = function() {
        var n = arguments,
            i = t ? t.apply(this, n) : n[0],
            a = r.cache;
        if (a.has(i)) return a.get(i);
        var o = e.apply(this, n);
        return r.cache = a.set(i, o) || a, o
    };
    return r.cache = new(Wc.Cache || Zh), r
}
Wc.Cache = Zh;
var Jh = Wc;
const b0 = oe(Jh);
var x0 = Jh,
    w0 = 500;

function O0(e) {
    var t = x0(e, function(n) {
            return r.size === w0 && r.clear(), n
        }),
        r = t.cache;
    return t
}
var A0 = O0,
    S0 = A0,
    P0 = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    _0 = /\\(\\)?/g,
    $0 = S0(function(e) {
        var t = [];
        return e.charCodeAt(0) === 46 && t.push(""), e.replace(P0, function(r, n, i, a) {
            t.push(i ? a.replace(_0, "$1") : n || r)
        }), t
    }),
    T0 = $0;

function E0(e, t) {
    for (var r = -1, n = e == null ? 0 : e.length, i = Array(n); ++r < n;) i[r] = t(e[r], r, e);
    return i
}
var zc = E0,
    Js = yi,
    j0 = zc,
    M0 = Fe,
    C0 = tn,
    I0 = 1 / 0,
    Qs = Js ? Js.prototype : void 0,
    el = Qs ? Qs.toString : void 0;

function Qh(e) {
    if (typeof e == "string") return e;
    if (M0(e)) return j0(e, Qh) + "";
    if (C0(e)) return el ? el.call(e) : "";
    var t = e + "";
    return t == "0" && 1 / e == -I0 ? "-0" : t
}
var k0 = Qh,
    N0 = k0;

function D0(e) {
    return e == null ? "" : N0(e)
}
var ed = D0,
    R0 = Fe,
    L0 = Dc,
    B0 = T0,
    F0 = ed;

function W0(e, t) {
    return R0(e) ? e : L0(e, t) ? [e] : B0(F0(e))
}
var td = W0,
    z0 = tn,
    U0 = 1 / 0;

function H0(e) {
    if (typeof e == "string" || z0(e)) return e;
    var t = e + "";
    return t == "0" && 1 / e == -U0 ? "-0" : t
}
var Ua = H0,
    q0 = td,
    K0 = Ua;

function G0(e, t) {
    t = q0(t, e);
    for (var r = 0, n = t.length; e != null && r < n;) e = e[K0(t[r++])];
    return r && r == n ? e : void 0
}
var Uc = G0,
    V0 = Uc;

function X0(e, t, r) {
    var n = e == null ? void 0 : V0(e, t);
    return n === void 0 ? r : n
}
var rd = X0;
const qe = oe(rd);

function Y0(e) {
    return e == null
}
var Z0 = Y0;
const Y = oe(Z0);
var J0 = $t,
    Q0 = Fe,
    ex = Tt,
    tx = "[object String]";

function rx(e) {
    return typeof e == "string" || !Q0(e) && ex(e) && J0(e) == tx
}
var nx = rx;
const ar = oe(nx);
var nd = {
        exports: {}
    },
    ie = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hc = Symbol.for("react.element"),
    qc = Symbol.for("react.portal"),
    Ha = Symbol.for("react.fragment"),
    qa = Symbol.for("react.strict_mode"),
    Ka = Symbol.for("react.profiler"),
    Ga = Symbol.for("react.provider"),
    Va = Symbol.for("react.context"),
    ix = Symbol.for("react.server_context"),
    Xa = Symbol.for("react.forward_ref"),
    Ya = Symbol.for("react.suspense"),
    Za = Symbol.for("react.suspense_list"),
    Ja = Symbol.for("react.memo"),
    Qa = Symbol.for("react.lazy"),
    ax = Symbol.for("react.offscreen"),
    id;
id = Symbol.for("react.module.reference");

function Qe(e) {
    if (typeof e == "object" && e !== null) {
        var t = e.$$typeof;
        switch (t) {
            case Hc:
                switch (e = e.type, e) {
                    case Ha:
                    case Ka:
                    case qa:
                    case Ya:
                    case Za:
                        return e;
                    default:
                        switch (e = e && e.$$typeof, e) {
                            case ix:
                            case Va:
                            case Xa:
                            case Qa:
                            case Ja:
                            case Ga:
                                return e;
                            default:
                                return t
                        }
                }
            case qc:
                return t
        }
    }
}
ie.ContextConsumer = Va;
ie.ContextProvider = Ga;
ie.Element = Hc;
ie.ForwardRef = Xa;
ie.Fragment = Ha;
ie.Lazy = Qa;
ie.Memo = Ja;
ie.Portal = qc;
ie.Profiler = Ka;
ie.StrictMode = qa;
ie.Suspense = Ya;
ie.SuspenseList = Za;
ie.isAsyncMode = function() {
    return !1
};
ie.isConcurrentMode = function() {
    return !1
};
ie.isContextConsumer = function(e) {
    return Qe(e) === Va
};
ie.isContextProvider = function(e) {
    return Qe(e) === Ga
};
ie.isElement = function(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Hc
};
ie.isForwardRef = function(e) {
    return Qe(e) === Xa
};
ie.isFragment = function(e) {
    return Qe(e) === Ha
};
ie.isLazy = function(e) {
    return Qe(e) === Qa
};
ie.isMemo = function(e) {
    return Qe(e) === Ja
};
ie.isPortal = function(e) {
    return Qe(e) === qc
};
ie.isProfiler = function(e) {
    return Qe(e) === Ka
};
ie.isStrictMode = function(e) {
    return Qe(e) === qa
};
ie.isSuspense = function(e) {
    return Qe(e) === Ya
};
ie.isSuspenseList = function(e) {
    return Qe(e) === Za
};
ie.isValidElementType = function(e) {
    return typeof e == "string" || typeof e == "function" || e === Ha || e === Ka || e === qa || e === Ya || e === Za || e === ax || typeof e == "object" && e !== null && (e.$$typeof === Qa || e.$$typeof === Ja || e.$$typeof === Ga || e.$$typeof === Va || e.$$typeof === Xa || e.$$typeof === id || e.getModuleId !== void 0)
};
ie.typeOf = Qe;
nd.exports = ie;
var ox = nd.exports,
    ux = $t,
    cx = Tt,
    sx = "[object Number]";

function lx(e) {
    return typeof e == "number" || cx(e) && ux(e) == sx
}
var ad = lx;
const fx = oe(ad);
var px = ad;

function hx(e) {
    return px(e) && e != +e
}
var dx = hx;
const un = oe(dx);
var Ie = function(t) {
        return t === 0 ? 0 : t > 0 ? 1 : -1
    },
    Jt = function(t) {
        return ar(t) && t.indexOf("%") === t.length - 1
    },
    R = function(t) {
        return fx(t) && !un(t)
    },
    vx = function(t) {
        return Y(t)
    },
    Pe = function(t) {
        return R(t) || ar(t)
    },
    yx = 0,
    cn = function(t) {
        var r = ++yx;
        return "".concat(t || "").concat(r)
    },
    ke = function(t, r) {
        var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
            i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        if (!R(t) && !ar(t)) return n;
        var a;
        if (Jt(t)) {
            var o = t.indexOf("%");
            a = r * parseFloat(t.slice(0, o)) / 100
        } else a = +t;
        return un(a) && (a = n), i && a > r && (a = r), a
    },
    It = function(t) {
        if (!t) return null;
        var r = Object.keys(t);
        return r && r.length ? t[r[0]] : null
    },
    mx = function(t) {
        if (!Array.isArray(t)) return !1;
        for (var r = t.length, n = {}, i = 0; i < r; i++)
            if (!n[t[i]]) n[t[i]] = !0;
            else return !0;
        return !1
    },
    Le = function(t, r) {
        return R(t) && R(r) ? function(n) {
            return t + n * (r - t)
        } : function() {
            return r
        }
    };

function Bi(e, t, r) {
    return !e || !e.length ? null : e.find(function(n) {
        return n && (typeof t == "function" ? t(n) : qe(n, t)) === r
    })
}
var gx = function(t, r) {
    return R(t) && R(r) ? t - r : ar(t) && ar(r) ? t.localeCompare(r) : t instanceof Date && r instanceof Date ? t.getTime() - r.getTime() : String(t).localeCompare(String(r))
};

function Sr(e, t) {
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r) && (!{}.hasOwnProperty.call(t, r) || e[r] !== t[r])) return !1;
    for (var n in t)
        if ({}.hasOwnProperty.call(t, n) && !{}.hasOwnProperty.call(e, n)) return !1;
    return !0
}

function su(e) {
    "@babel/helpers - typeof";
    return su = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, su(e)
}
var bx = ["viewBox", "children"],
    xx = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "begin", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
    tl = ["points", "pathLength"],
    Do = {
        svg: bx,
        polygon: tl,
        polyline: tl
    },
    Kc = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
    Fi = function(t, r) {
        if (!t || typeof t == "function" || typeof t == "boolean") return null;
        var n = t;
        if (L.isValidElement(t) && (n = t.props), !rn(n)) return null;
        var i = {};
        return Object.keys(n).forEach(function(a) {
            Kc.includes(a) && (i[a] = r || function(o) {
                return n[a](n, o)
            })
        }), i
    },
    wx = function(t, r, n) {
        return function(i) {
            return t(r, n, i), null
        }
    },
    or = function(t, r, n) {
        if (!rn(t) || su(t) !== "object") return null;
        var i = null;
        return Object.keys(t).forEach(function(a) {
            var o = t[a];
            Kc.includes(a) && typeof o == "function" && (i || (i = {}), i[a] = wx(o, r, n))
        }), i
    },
    Ox = ["children"],
    Ax = ["children"];

function rl(e, t) {
    if (e == null) return {};
    var r = Sx(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function Sx(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function lu(e) {
    "@babel/helpers - typeof";
    return lu = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, lu(e)
}
var nl = {
        click: "onClick",
        mousedown: "onMouseDown",
        mouseup: "onMouseUp",
        mouseover: "onMouseOver",
        mousemove: "onMouseMove",
        mouseout: "onMouseOut",
        mouseenter: "onMouseEnter",
        mouseleave: "onMouseLeave",
        touchcancel: "onTouchCancel",
        touchend: "onTouchEnd",
        touchmove: "onTouchMove",
        touchstart: "onTouchStart",
        contextmenu: "onContextMenu",
        dblclick: "onDoubleClick"
    },
    wt = function(t) {
        return typeof t == "string" ? t : t ? t.displayName || t.name || "Component" : ""
    },
    il = null,
    Ro = null,
    Gc = function e(t) {
        if (t === il && Array.isArray(Ro)) return Ro;
        var r = [];
        return L.Children.forEach(t, function(n) {
            Y(n) || (ox.isFragment(n) ? r = r.concat(e(n.props.children)) : r.push(n))
        }), Ro = r, il = t, r
    };

function Ze(e, t) {
    var r = [],
        n = [];
    return Array.isArray(t) ? n = t.map(function(i) {
        return wt(i)
    }) : n = [wt(t)], Gc(e).forEach(function(i) {
        var a = qe(i, "type.displayName") || qe(i, "type.name");
        n.indexOf(a) !== -1 && r.push(i)
    }), r
}

function Ue(e, t) {
    var r = Ze(e, t);
    return r && r[0]
}
var al = function(t) {
        if (!t || !t.props) return !1;
        var r = t.props,
            n = r.width,
            i = r.height;
        return !(!R(n) || n <= 0 || !R(i) || i <= 0)
    },
    Px = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
    _x = function(t) {
        return t && t.type && ar(t.type) && Px.indexOf(t.type) >= 0
    },
    $x = function(t) {
        return t && lu(t) === "object" && "clipDot" in t
    },
    Tx = function(t, r, n, i) {
        var a, o = (a = Do ? .[i]) !== null && a !== void 0 ? a : [];
        return r.startsWith("data-") || !V(t) && (i && o.includes(r) || xx.includes(r)) || n && Kc.includes(r)
    },
    q = function(t, r, n) {
        if (!t || typeof t == "function" || typeof t == "boolean") return null;
        var i = t;
        if (L.isValidElement(t) && (i = t.props), !rn(i)) return null;
        var a = {};
        return Object.keys(i).forEach(function(o) {
            var u;
            Tx((u = i) === null || u === void 0 ? void 0 : u[o], o, r, n) && (a[o] = i[o])
        }), a
    },
    fu = function e(t, r) {
        if (t === r) return !0;
        var n = L.Children.count(t);
        if (n !== L.Children.count(r)) return !1;
        if (n === 0) return !0;
        if (n === 1) return ol(Array.isArray(t) ? t[0] : t, Array.isArray(r) ? r[0] : r);
        for (var i = 0; i < n; i++) {
            var a = t[i],
                o = r[i];
            if (Array.isArray(a) || Array.isArray(o)) {
                if (!e(a, o)) return !1
            } else if (!ol(a, o)) return !1
        }
        return !0
    },
    ol = function(t, r) {
        if (Y(t) && Y(r)) return !0;
        if (!Y(t) && !Y(r)) {
            var n = t.props || {},
                i = n.children,
                a = rl(n, Ox),
                o = r.props || {},
                u = o.children,
                c = rl(o, Ax);
            return i && u ? Sr(a, c) && fu(i, u) : !i && !u ? Sr(a, c) : !1
        }
        return !1
    },
    ul = function(t, r) {
        var n = [],
            i = {};
        return Gc(t).forEach(function(a, o) {
            if (_x(a)) n.push(a);
            else if (a) {
                var u = wt(a.type),
                    c = r[u] || {},
                    s = c.handler,
                    f = c.once;
                if (s && (!f || !i[u])) {
                    var l = s(a, u, o);
                    n.push(l), i[u] = !0
                }
            }
        }), n
    },
    Ex = function(t) {
        var r = t && t.type;
        return r && nl[r] ? nl[r] : null
    },
    jx = function(t, r) {
        return Gc(r).indexOf(t)
    },
    Mx = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

function pu() {
    return pu = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, pu.apply(this, arguments)
}

function Cx(e, t) {
    if (e == null) return {};
    var r = Ix(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function Ix(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function hu(e) {
    var t = e.children,
        r = e.width,
        n = e.height,
        i = e.viewBox,
        a = e.className,
        o = e.style,
        u = e.title,
        c = e.desc,
        s = Cx(e, Mx),
        f = i || {
            width: r,
            height: n,
            x: 0,
            y: 0
        },
        l = J("recharts-surface", a);
    return S.createElement("svg", pu({}, q(s, !0, "svg"), {
        className: l,
        width: r,
        height: n,
        style: o,
        viewBox: "".concat(f.x, " ").concat(f.y, " ").concat(f.width, " ").concat(f.height)
    }), S.createElement("title", null, u), S.createElement("desc", null, c), t)
}
var kx = ["children", "className"];

function du() {
    return du = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, du.apply(this, arguments)
}

function Nx(e, t) {
    if (e == null) return {};
    var r = Dx(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function Dx(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}
var ee = S.forwardRef(function(e, t) {
        var r = e.children,
            n = e.className,
            i = Nx(e, kx),
            a = J("recharts-layer", n);
        return S.createElement("g", du({
            className: a
        }, q(i, !0), {
            ref: t
        }), r)
    }),
    it = function(t, r) {
        for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), a = 2; a < n; a++) i[a - 2] = arguments[a]
    };

function Rx(e, t, r) {
    var n = -1,
        i = e.length;
    t < 0 && (t = -t > i ? 0 : i + t), r = r > i ? i : r, r < 0 && (r += i), i = t > r ? 0 : r - t >>> 0, t >>>= 0;
    for (var a = Array(i); ++n < i;) a[n] = e[n + t];
    return a
}
var Lx = Rx,
    Bx = Lx;

function Fx(e, t, r) {
    var n = e.length;
    return r = r === void 0 ? n : r, !t && r >= n ? e : Bx(e, t, r)
}
var Wx = Fx,
    zx = "\\ud800-\\udfff",
    Ux = "\\u0300-\\u036f",
    Hx = "\\ufe20-\\ufe2f",
    qx = "\\u20d0-\\u20ff",
    Kx = Ux + Hx + qx,
    Gx = "\\ufe0e\\ufe0f",
    Vx = "\\u200d",
    Xx = RegExp("[" + Vx + zx + Kx + Gx + "]");

function Yx(e) {
    return Xx.test(e)
}
var od = Yx;

function Zx(e) {
    return e.split("")
}
var Jx = Zx,
    ud = "\\ud800-\\udfff",
    Qx = "\\u0300-\\u036f",
    ew = "\\ufe20-\\ufe2f",
    tw = "\\u20d0-\\u20ff",
    rw = Qx + ew + tw,
    nw = "\\ufe0e\\ufe0f",
    iw = "[" + ud + "]",
    vu = "[" + rw + "]",
    yu = "\\ud83c[\\udffb-\\udfff]",
    aw = "(?:" + vu + "|" + yu + ")",
    cd = "[^" + ud + "]",
    sd = "(?:\\ud83c[\\udde6-\\uddff]){2}",
    ld = "[\\ud800-\\udbff][\\udc00-\\udfff]",
    ow = "\\u200d",
    fd = aw + "?",
    pd = "[" + nw + "]?",
    uw = "(?:" + ow + "(?:" + [cd, sd, ld].join("|") + ")" + pd + fd + ")*",
    cw = pd + fd + uw,
    sw = "(?:" + [cd + vu + "?", vu, sd, ld, iw].join("|") + ")",
    lw = RegExp(yu + "(?=" + yu + ")|" + sw + cw, "g");

function fw(e) {
    return e.match(lw) || []
}
var pw = fw,
    hw = Jx,
    dw = od,
    vw = pw;

function yw(e) {
    return dw(e) ? vw(e) : hw(e)
}
var mw = yw,
    gw = Wx,
    bw = od,
    xw = mw,
    ww = ed;

function Ow(e) {
    return function(t) {
        t = ww(t);
        var r = bw(t) ? xw(t) : void 0,
            n = r ? r[0] : t.charAt(0),
            i = r ? gw(r, 1).join("") : t.slice(1);
        return n[e]() + i
    }
}
var Aw = Ow,
    Sw = Aw,
    Pw = Sw("toUpperCase"),
    _w = Pw;
const eo = oe(_w);

function se(e) {
    return function() {
        return e
    }
}
const hd = Math.cos,
    Wi = Math.sin,
    at = Math.sqrt,
    zi = Math.PI,
    to = 2 * zi,
    mu = Math.PI,
    gu = 2 * mu,
    Vt = 1e-6,
    $w = gu - Vt;

function dd(e) {
    this._ += e[0];
    for (let t = 1, r = e.length; t < r; ++t) this._ += arguments[t] + e[t]
}

function Tw(e) {
    let t = Math.floor(e);
    if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
    if (t > 15) return dd;
    const r = 10 ** t;
    return function(n) {
        this._ += n[0];
        for (let i = 1, a = n.length; i < a; ++i) this._ += Math.round(arguments[i] * r) / r + n[i]
    }
}
class Ew {
    constructor(t) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = t == null ? dd : Tw(t)
    }
    moveTo(t, r) {
        this._append `M${this._x0=this._x1=+t},${this._y0=this._y1=+r}`
    }
    closePath() {
        this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append `Z`)
    }
    lineTo(t, r) {
        this._append `L${this._x1=+t},${this._y1=+r}`
    }
    quadraticCurveTo(t, r, n, i) {
        this._append `Q${+t},${+r},${this._x1=+n},${this._y1=+i}`
    }
    bezierCurveTo(t, r, n, i, a, o) {
        this._append `C${+t},${+r},${+n},${+i},${this._x1=+a},${this._y1=+o}`
    }
    arcTo(t, r, n, i, a) {
        if (t = +t, r = +r, n = +n, i = +i, a = +a, a < 0) throw new Error(`negative radius: ${a}`);
        let o = this._x1,
            u = this._y1,
            c = n - t,
            s = i - r,
            f = o - t,
            l = u - r,
            p = f * f + l * l;
        if (this._x1 === null) this._append `M${this._x1=t},${this._y1=r}`;
        else if (p > Vt)
            if (!(Math.abs(l * c - s * f) > Vt) || !a) this._append `L${this._x1=t},${this._y1=r}`;
            else {
                let h = n - o,
                    v = i - u,
                    d = c * c + s * s,
                    y = h * h + v * v,
                    b = Math.sqrt(d),
                    x = Math.sqrt(p),
                    w = a * Math.tan((mu - Math.acos((d + p - y) / (2 * b * x))) / 2),
                    O = w / x,
                    m = w / b;
                Math.abs(O - 1) > Vt && this._append `L${t+O*f},${r+O*l}`, this._append `A${a},${a},0,0,${+(l*h>f*v)},${this._x1=t+m*c},${this._y1=r+m*s}`
            }
    }
    arc(t, r, n, i, a, o) {
        if (t = +t, r = +r, n = +n, o = !!o, n < 0) throw new Error(`negative radius: ${n}`);
        let u = n * Math.cos(i),
            c = n * Math.sin(i),
            s = t + u,
            f = r + c,
            l = 1 ^ o,
            p = o ? i - a : a - i;
        this._x1 === null ? this._append `M${s},${f}` : (Math.abs(this._x1 - s) > Vt || Math.abs(this._y1 - f) > Vt) && this._append `L${s},${f}`, n && (p < 0 && (p = p % gu + gu), p > $w ? this._append `A${n},${n},0,1,${l},${t-u},${r-c}A${n},${n},0,1,${l},${this._x1=s},${this._y1=f}` : p > Vt && this._append `A${n},${n},0,${+(p>=mu)},${l},${this._x1=t+n*Math.cos(a)},${this._y1=r+n*Math.sin(a)}`)
    }
    rect(t, r, n, i) {
        this._append `M${this._x0=this._x1=+t},${this._y0=this._y1=+r}h${n=+n}v${+i}h${-n}Z`
    }
    toString() {
        return this._
    }
}

function Vc(e) {
    let t = 3;
    return e.digits = function(r) {
        if (!arguments.length) return t;
        if (r == null) t = null;
        else {
            const n = Math.floor(r);
            if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
            t = n
        }
        return e
    }, () => new Ew(t)
}

function Xc(e) {
    return typeof e == "object" && "length" in e ? e : Array.from(e)
}

function vd(e) {
    this._context = e
}
vd.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._point = 0
    },
    lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(e, t) {
        switch (e = +e, t = +t, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
                break;
            case 1:
                this._point = 2;
            default:
                this._context.lineTo(e, t);
                break
        }
    }
};

function ro(e) {
    return new vd(e)
}

function yd(e) {
    return e[0]
}

function md(e) {
    return e[1]
}

function gd(e, t) {
    var r = se(!0),
        n = null,
        i = ro,
        a = null,
        o = Vc(u);
    e = typeof e == "function" ? e : e === void 0 ? yd : se(e), t = typeof t == "function" ? t : t === void 0 ? md : se(t);

    function u(c) {
        var s, f = (c = Xc(c)).length,
            l, p = !1,
            h;
        for (n == null && (a = i(h = o())), s = 0; s <= f; ++s) !(s < f && r(l = c[s], s, c)) === p && ((p = !p) ? a.lineStart() : a.lineEnd()), p && a.point(+e(l, s, c), +t(l, s, c));
        if (h) return a = null, h + "" || null
    }
    return u.x = function(c) {
        return arguments.length ? (e = typeof c == "function" ? c : se(+c), u) : e
    }, u.y = function(c) {
        return arguments.length ? (t = typeof c == "function" ? c : se(+c), u) : t
    }, u.defined = function(c) {
        return arguments.length ? (r = typeof c == "function" ? c : se(!!c), u) : r
    }, u.curve = function(c) {
        return arguments.length ? (i = c, n != null && (a = i(n)), u) : i
    }, u.context = function(c) {
        return arguments.length ? (c == null ? n = a = null : a = i(n = c), u) : n
    }, u
}

function Si(e, t, r) {
    var n = null,
        i = se(!0),
        a = null,
        o = ro,
        u = null,
        c = Vc(s);
    e = typeof e == "function" ? e : e === void 0 ? yd : se(+e), t = typeof t == "function" ? t : se(t === void 0 ? 0 : +t), r = typeof r == "function" ? r : r === void 0 ? md : se(+r);

    function s(l) {
        var p, h, v, d = (l = Xc(l)).length,
            y, b = !1,
            x, w = new Array(d),
            O = new Array(d);
        for (a == null && (u = o(x = c())), p = 0; p <= d; ++p) {
            if (!(p < d && i(y = l[p], p, l)) === b)
                if (b = !b) h = p, u.areaStart(), u.lineStart();
                else {
                    for (u.lineEnd(), u.lineStart(), v = p - 1; v >= h; --v) u.point(w[v], O[v]);
                    u.lineEnd(), u.areaEnd()
                }
            b && (w[p] = +e(y, p, l), O[p] = +t(y, p, l), u.point(n ? +n(y, p, l) : w[p], r ? +r(y, p, l) : O[p]))
        }
        if (x) return u = null, x + "" || null
    }

    function f() {
        return gd().defined(i).curve(o).context(a)
    }
    return s.x = function(l) {
        return arguments.length ? (e = typeof l == "function" ? l : se(+l), n = null, s) : e
    }, s.x0 = function(l) {
        return arguments.length ? (e = typeof l == "function" ? l : se(+l), s) : e
    }, s.x1 = function(l) {
        return arguments.length ? (n = l == null ? null : typeof l == "function" ? l : se(+l), s) : n
    }, s.y = function(l) {
        return arguments.length ? (t = typeof l == "function" ? l : se(+l), r = null, s) : t
    }, s.y0 = function(l) {
        return arguments.length ? (t = typeof l == "function" ? l : se(+l), s) : t
    }, s.y1 = function(l) {
        return arguments.length ? (r = l == null ? null : typeof l == "function" ? l : se(+l), s) : r
    }, s.lineX0 = s.lineY0 = function() {
        return f().x(e).y(t)
    }, s.lineY1 = function() {
        return f().x(e).y(r)
    }, s.lineX1 = function() {
        return f().x(n).y(t)
    }, s.defined = function(l) {
        return arguments.length ? (i = typeof l == "function" ? l : se(!!l), s) : i
    }, s.curve = function(l) {
        return arguments.length ? (o = l, a != null && (u = o(a)), s) : o
    }, s.context = function(l) {
        return arguments.length ? (l == null ? a = u = null : u = o(a = l), s) : a
    }, s
}
class bd {
    constructor(t, r) {
        this._context = t, this._x = r
    }
    areaStart() {
        this._line = 0
    }
    areaEnd() {
        this._line = NaN
    }
    lineStart() {
        this._point = 0
    }
    lineEnd() {
        (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    }
    point(t, r) {
        switch (t = +t, r = +r, this._point) {
            case 0:
                {
                    this._point = 1,
                    this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
                    break
                }
            case 1:
                this._point = 2;
            default:
                {
                    this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
                    break
                }
        }
        this._x0 = t, this._y0 = r
    }
}

function jw(e) {
    return new bd(e, !0)
}

function Mw(e) {
    return new bd(e, !1)
}
const Yc = {
        draw(e, t) {
            const r = at(t / zi);
            e.moveTo(r, 0), e.arc(0, 0, r, 0, to)
        }
    },
    Cw = {
        draw(e, t) {
            const r = at(t / 5) / 2;
            e.moveTo(-3 * r, -r), e.lineTo(-r, -r), e.lineTo(-r, -3 * r), e.lineTo(r, -3 * r), e.lineTo(r, -r), e.lineTo(3 * r, -r), e.lineTo(3 * r, r), e.lineTo(r, r), e.lineTo(r, 3 * r), e.lineTo(-r, 3 * r), e.lineTo(-r, r), e.lineTo(-3 * r, r), e.closePath()
        }
    },
    xd = at(1 / 3),
    Iw = xd * 2,
    kw = {
        draw(e, t) {
            const r = at(t / Iw),
                n = r * xd;
            e.moveTo(0, -r), e.lineTo(n, 0), e.lineTo(0, r), e.lineTo(-n, 0), e.closePath()
        }
    },
    Nw = {
        draw(e, t) {
            const r = at(t),
                n = -r / 2;
            e.rect(n, n, r, r)
        }
    },
    Dw = .8908130915292852,
    wd = Wi(zi / 10) / Wi(7 * zi / 10),
    Rw = Wi(to / 10) * wd,
    Lw = -hd(to / 10) * wd,
    Bw = {
        draw(e, t) {
            const r = at(t * Dw),
                n = Rw * r,
                i = Lw * r;
            e.moveTo(0, -r), e.lineTo(n, i);
            for (let a = 1; a < 5; ++a) {
                const o = to * a / 5,
                    u = hd(o),
                    c = Wi(o);
                e.lineTo(c * r, -u * r), e.lineTo(u * n - c * i, c * n + u * i)
            }
            e.closePath()
        }
    },
    Lo = at(3),
    Fw = {
        draw(e, t) {
            const r = -at(t / (Lo * 3));
            e.moveTo(0, r * 2), e.lineTo(-Lo * r, -r), e.lineTo(Lo * r, -r), e.closePath()
        }
    },
    Ke = -.5,
    Ge = at(3) / 2,
    bu = 1 / at(12),
    Ww = (bu / 2 + 1) * 3,
    zw = {
        draw(e, t) {
            const r = at(t / Ww),
                n = r / 2,
                i = r * bu,
                a = n,
                o = r * bu + r,
                u = -a,
                c = o;
            e.moveTo(n, i), e.lineTo(a, o), e.lineTo(u, c), e.lineTo(Ke * n - Ge * i, Ge * n + Ke * i), e.lineTo(Ke * a - Ge * o, Ge * a + Ke * o), e.lineTo(Ke * u - Ge * c, Ge * u + Ke * c), e.lineTo(Ke * n + Ge * i, Ke * i - Ge * n), e.lineTo(Ke * a + Ge * o, Ke * o - Ge * a), e.lineTo(Ke * u + Ge * c, Ke * c - Ge * u), e.closePath()
        }
    };

function Uw(e, t) {
    let r = null,
        n = Vc(i);
    e = typeof e == "function" ? e : se(e || Yc), t = typeof t == "function" ? t : se(t === void 0 ? 64 : +t);

    function i() {
        let a;
        if (r || (r = a = n()), e.apply(this, arguments).draw(r, +t.apply(this, arguments)), a) return r = null, a + "" || null
    }
    return i.type = function(a) {
        return arguments.length ? (e = typeof a == "function" ? a : se(a), i) : e
    }, i.size = function(a) {
        return arguments.length ? (t = typeof a == "function" ? a : se(+a), i) : t
    }, i.context = function(a) {
        return arguments.length ? (r = a ? ? null, i) : r
    }, i
}

function Ui() {}

function Hi(e, t, r) {
    e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + r) / 6)
}

function Od(e) {
    this._context = e
}
Od.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 3:
                Hi(this, this._x1, this._y1);
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break
        }(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(e, t) {
        switch (e = +e, t = +t, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
            default:
                Hi(this, e, t);
                break
        }
        this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t
    }
};

function Hw(e) {
    return new Od(e)
}

function Ad(e) {
    this._context = e
}
Ad.prototype = {
    areaStart: Ui,
    areaEnd: Ui,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 1:
                {
                    this._context.moveTo(this._x2, this._y2),
                    this._context.closePath();
                    break
                }
            case 2:
                {
                    this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3),
                    this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3),
                    this._context.closePath();
                    break
                }
            case 3:
                {
                    this.point(this._x2, this._y2),
                    this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4);
                    break
                }
        }
    },
    point: function(e, t) {
        switch (e = +e, t = +t, this._point) {
            case 0:
                this._point = 1, this._x2 = e, this._y2 = t;
                break;
            case 1:
                this._point = 2, this._x3 = e, this._y3 = t;
                break;
            case 2:
                this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
                break;
            default:
                Hi(this, e, t);
                break
        }
        this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t
    }
};

function qw(e) {
    return new Ad(e)
}

function Sd(e) {
    this._context = e
}
Sd.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
    },
    lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(e, t) {
        switch (e = +e, t = +t, this._point) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                var r = (this._x0 + 4 * this._x1 + e) / 6,
                    n = (this._y0 + 4 * this._y1 + t) / 6;
                this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
                break;
            case 3:
                this._point = 4;
            default:
                Hi(this, e, t);
                break
        }
        this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t
    }
};

function Kw(e) {
    return new Sd(e)
}

function Pd(e) {
    this._context = e
}
Pd.prototype = {
    areaStart: Ui,
    areaEnd: Ui,
    lineStart: function() {
        this._point = 0
    },
    lineEnd: function() {
        this._point && this._context.closePath()
    },
    point: function(e, t) {
        e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t))
    }
};

function Gw(e) {
    return new Pd(e)
}

function cl(e) {
    return e < 0 ? -1 : 1
}

function sl(e, t, r) {
    var n = e._x1 - e._x0,
        i = t - e._x1,
        a = (e._y1 - e._y0) / (n || i < 0 && -0),
        o = (r - e._y1) / (i || n < 0 && -0),
        u = (a * i + o * n) / (n + i);
    return (cl(a) + cl(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(u)) || 0
}

function ll(e, t) {
    var r = e._x1 - e._x0;
    return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t
}

function Bo(e, t, r) {
    var n = e._x0,
        i = e._y0,
        a = e._x1,
        o = e._y1,
        u = (a - n) / 3;
    e._context.bezierCurveTo(n + u, i + u * t, a - u, o - u * r, a, o)
}

function qi(e) {
    this._context = e
}
qi.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break;
            case 3:
                Bo(this, this._t0, ll(this, this._t0));
                break
        }(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(e, t) {
        var r = NaN;
        if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
            switch (this._point) {
                case 0:
                    this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
                    break;
                case 1:
                    this._point = 2;
                    break;
                case 2:
                    this._point = 3, Bo(this, ll(this, r = sl(this, e, t)), r);
                    break;
                default:
                    Bo(this, this._t0, r = sl(this, e, t));
                    break
            }
            this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r
        }
    }
};

function _d(e) {
    this._context = new $d(e)
}(_d.prototype = Object.create(qi.prototype)).point = function(e, t) {
    qi.prototype.point.call(this, t, e)
};

function $d(e) {
    this._context = e
}
$d.prototype = {
    moveTo: function(e, t) {
        this._context.moveTo(t, e)
    },
    closePath: function() {
        this._context.closePath()
    },
    lineTo: function(e, t) {
        this._context.lineTo(t, e)
    },
    bezierCurveTo: function(e, t, r, n, i, a) {
        this._context.bezierCurveTo(t, e, n, r, a, i)
    }
};

function Vw(e) {
    return new qi(e)
}

function Xw(e) {
    return new _d(e)
}

function Td(e) {
    this._context = e
}
Td.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x = [], this._y = []
    },
    lineEnd: function() {
        var e = this._x,
            t = this._y,
            r = e.length;
        if (r)
            if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2) this._context.lineTo(e[1], t[1]);
            else
                for (var n = fl(e), i = fl(t), a = 0, o = 1; o < r; ++a, ++o) this._context.bezierCurveTo(n[0][a], i[0][a], n[1][a], i[1][a], e[o], t[o]);
        (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
    },
    point: function(e, t) {
        this._x.push(+e), this._y.push(+t)
    }
};

function fl(e) {
    var t, r = e.length - 1,
        n, i = new Array(r),
        a = new Array(r),
        o = new Array(r);
    for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
    for (i[r - 1] = 2, a[r - 1] = 7, o[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) n = i[t] / a[t - 1], a[t] -= n, o[t] -= n * o[t - 1];
    for (i[r - 1] = o[r - 1] / a[r - 1], t = r - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
    for (a[r - 1] = (e[r] + i[r - 1]) / 2, t = 0; t < r - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
    return [i, a]
}

function Yw(e) {
    return new Td(e)
}

function no(e, t) {
    this._context = e, this._t = t
}
no.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x = this._y = NaN, this._point = 0
    },
    lineEnd: function() {
        0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
    },
    point: function(e, t) {
        switch (e = +e, t = +t, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
                break;
            case 1:
                this._point = 2;
            default:
                {
                    if (this._t <= 0) this._context.lineTo(this._x, t),
                    this._context.lineTo(e, t);
                    else {
                        var r = this._x * (1 - this._t) + e * this._t;
                        this._context.lineTo(r, this._y), this._context.lineTo(r, t)
                    }
                    break
                }
        }
        this._x = e, this._y = t
    }
};

function Zw(e) {
    return new no(e, .5)
}

function Jw(e) {
    return new no(e, 0)
}

function Qw(e) {
    return new no(e, 1)
}

function Er(e, t) {
    if ((o = e.length) > 1)
        for (var r = 1, n, i, a = e[t[0]], o, u = a.length; r < o; ++r)
            for (i = a, a = e[t[r]], n = 0; n < u; ++n) a[n][1] += a[n][0] = isNaN(i[n][1]) ? i[n][0] : i[n][1]
}

function xu(e) {
    for (var t = e.length, r = new Array(t); --t >= 0;) r[t] = t;
    return r
}

function eO(e, t) {
    return e[t]
}

function tO(e) {
    const t = [];
    return t.key = e, t
}

function rO() {
    var e = se([]),
        t = xu,
        r = Er,
        n = eO;

    function i(a) {
        var o = Array.from(e.apply(this, arguments), tO),
            u, c = o.length,
            s = -1,
            f;
        for (const l of a)
            for (u = 0, ++s; u < c; ++u)(o[u][s] = [0, +n(l, o[u].key, s, a)]).data = l;
        for (u = 0, f = Xc(t(o)); u < c; ++u) o[f[u]].index = u;
        return r(o, f), o
    }
    return i.keys = function(a) {
        return arguments.length ? (e = typeof a == "function" ? a : se(Array.from(a)), i) : e
    }, i.value = function(a) {
        return arguments.length ? (n = typeof a == "function" ? a : se(+a), i) : n
    }, i.order = function(a) {
        return arguments.length ? (t = a == null ? xu : typeof a == "function" ? a : se(Array.from(a)), i) : t
    }, i.offset = function(a) {
        return arguments.length ? (r = a ? ? Er, i) : r
    }, i
}

function nO(e, t) {
    if ((n = e.length) > 0) {
        for (var r, n, i = 0, a = e[0].length, o; i < a; ++i) {
            for (o = r = 0; r < n; ++r) o += e[r][i][1] || 0;
            if (o)
                for (r = 0; r < n; ++r) e[r][i][1] /= o
        }
        Er(e, t)
    }
}

function iO(e, t) {
    if ((i = e.length) > 0) {
        for (var r = 0, n = e[t[0]], i, a = n.length; r < a; ++r) {
            for (var o = 0, u = 0; o < i; ++o) u += e[o][r][1] || 0;
            n[r][1] += n[r][0] = -u / 2
        }
        Er(e, t)
    }
}

function aO(e, t) {
    if (!(!((o = e.length) > 0) || !((a = (i = e[t[0]]).length) > 0))) {
        for (var r = 0, n = 1, i, a, o; n < a; ++n) {
            for (var u = 0, c = 0, s = 0; u < o; ++u) {
                for (var f = e[t[u]], l = f[n][1] || 0, p = f[n - 1][1] || 0, h = (l - p) / 2, v = 0; v < u; ++v) {
                    var d = e[t[v]],
                        y = d[n][1] || 0,
                        b = d[n - 1][1] || 0;
                    h += y - b
                }
                c += l, s += h * l
            }
            i[n - 1][1] += i[n - 1][0] = r, c && (r -= s / c)
        }
        i[n - 1][1] += i[n - 1][0] = r, Er(e, t)
    }
}

function Nn(e) {
    "@babel/helpers - typeof";
    return Nn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Nn(e)
}
var oO = ["type", "size", "sizeType"];

function wu() {
    return wu = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, wu.apply(this, arguments)
}

function pl(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function hl(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? pl(Object(r), !0).forEach(function(n) {
            uO(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : pl(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function uO(e, t, r) {
    return t = cO(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function cO(e) {
    var t = sO(e, "string");
    return Nn(t) == "symbol" ? t : t + ""
}

function sO(e, t) {
    if (Nn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Nn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function lO(e, t) {
    if (e == null) return {};
    var r = fO(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function fO(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}
var Ed = {
        symbolCircle: Yc,
        symbolCross: Cw,
        symbolDiamond: kw,
        symbolSquare: Nw,
        symbolStar: Bw,
        symbolTriangle: Fw,
        symbolWye: zw
    },
    pO = Math.PI / 180,
    hO = function(t) {
        var r = "symbol".concat(eo(t));
        return Ed[r] || Yc
    },
    dO = function(t, r, n) {
        if (r === "area") return t;
        switch (n) {
            case "cross":
                return 5 * t * t / 9;
            case "diamond":
                return .5 * t * t / Math.sqrt(3);
            case "square":
                return t * t;
            case "star":
                {
                    var i = 18 * pO;
                    return 1.25 * t * t * (Math.tan(i) - Math.tan(i * 2) * Math.pow(Math.tan(i), 2))
                }
            case "triangle":
                return Math.sqrt(3) * t * t / 4;
            case "wye":
                return (21 - 10 * Math.sqrt(3)) * t * t / 8;
            default:
                return Math.PI * t * t / 4
        }
    },
    vO = function(t, r) {
        Ed["symbol".concat(eo(t))] = r
    },
    Zc = function(t) {
        var r = t.type,
            n = r === void 0 ? "circle" : r,
            i = t.size,
            a = i === void 0 ? 64 : i,
            o = t.sizeType,
            u = o === void 0 ? "area" : o,
            c = lO(t, oO),
            s = hl(hl({}, c), {}, {
                type: n,
                size: a,
                sizeType: u
            }),
            f = function() {
                var y = hO(n),
                    b = Uw().type(y).size(dO(a, u, n));
                return b()
            },
            l = s.className,
            p = s.cx,
            h = s.cy,
            v = q(s, !0);
        return p === +p && h === +h && a === +a ? S.createElement("path", wu({}, v, {
            className: J("recharts-symbols", l),
            transform: "translate(".concat(p, ", ").concat(h, ")"),
            d: f()
        })) : null
    };
Zc.registerSymbol = vO;

function jr(e) {
    "@babel/helpers - typeof";
    return jr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, jr(e)
}

function Ou() {
    return Ou = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Ou.apply(this, arguments)
}

function dl(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function yO(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? dl(Object(r), !0).forEach(function(n) {
            Dn(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : dl(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function mO(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function gO(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Md(n.key), n)
    }
}

function bO(e, t, r) {
    return t && gO(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function xO(e, t, r) {
    return t = Ki(t), wO(e, jd() ? Reflect.construct(t, r || [], Ki(e).constructor) : t.apply(e, r))
}

function wO(e, t) {
    if (t && (jr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return OO(e)
}

function OO(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function jd() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (jd = function() {
        return !!e
    })()
}

function Ki(e) {
    return Ki = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Ki(e)
}

function AO(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Au(e, t)
}

function Au(e, t) {
    return Au = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Au(e, t)
}

function Dn(e, t, r) {
    return t = Md(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Md(e) {
    var t = SO(e, "string");
    return jr(t) == "symbol" ? t : t + ""
}

function SO(e, t) {
    if (jr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (jr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var Ve = 32,
    Jc = function(e) {
        function t() {
            return mO(this, t), xO(this, t, arguments)
        }
        return AO(t, e), bO(t, [{
            key: "renderIcon",
            value: function(n) {
                var i = this.props.inactiveColor,
                    a = Ve / 2,
                    o = Ve / 6,
                    u = Ve / 3,
                    c = n.inactive ? i : n.color;
                if (n.type === "plainline") return S.createElement("line", {
                    strokeWidth: 4,
                    fill: "none",
                    stroke: c,
                    strokeDasharray: n.payload.strokeDasharray,
                    x1: 0,
                    y1: a,
                    x2: Ve,
                    y2: a,
                    className: "recharts-legend-icon"
                });
                if (n.type === "line") return S.createElement("path", {
                    strokeWidth: 4,
                    fill: "none",
                    stroke: c,
                    d: "M0,".concat(a, "h").concat(u, `
            A`).concat(o, ",").concat(o, ",0,1,1,").concat(2 * u, ",").concat(a, `
            H`).concat(Ve, "M").concat(2 * u, ",").concat(a, `
            A`).concat(o, ",").concat(o, ",0,1,1,").concat(u, ",").concat(a),
                    className: "recharts-legend-icon"
                });
                if (n.type === "rect") return S.createElement("path", {
                    stroke: "none",
                    fill: c,
                    d: "M0,".concat(Ve / 8, "h").concat(Ve, "v").concat(Ve * 3 / 4, "h").concat(-Ve, "z"),
                    className: "recharts-legend-icon"
                });
                if (S.isValidElement(n.legendIcon)) {
                    var s = yO({}, n);
                    return delete s.legendIcon, S.cloneElement(n.legendIcon, s)
                }
                return S.createElement(Zc, {
                    fill: c,
                    cx: a,
                    cy: a,
                    size: Ve,
                    sizeType: "diameter",
                    type: n.type
                })
            }
        }, {
            key: "renderItems",
            value: function() {
                var n = this,
                    i = this.props,
                    a = i.payload,
                    o = i.iconSize,
                    u = i.layout,
                    c = i.formatter,
                    s = i.inactiveColor,
                    f = {
                        x: 0,
                        y: 0,
                        width: Ve,
                        height: Ve
                    },
                    l = {
                        display: u === "horizontal" ? "inline-block" : "block",
                        marginRight: 10
                    },
                    p = {
                        display: "inline-block",
                        verticalAlign: "middle",
                        marginRight: 4
                    };
                return a.map(function(h, v) {
                    var d = h.formatter || c,
                        y = J(Dn(Dn({
                            "recharts-legend-item": !0
                        }, "legend-item-".concat(v), !0), "inactive", h.inactive));
                    if (h.type === "none") return null;
                    var b = V(h.value) ? null : h.value;
                    it(!V(h.value), `The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`);
                    var x = h.inactive ? s : h.color;
                    return S.createElement("li", Ou({
                        className: y,
                        style: l,
                        key: "legend-item-".concat(v)
                    }, or(n.props, h, v)), S.createElement(hu, {
                        width: o,
                        height: o,
                        viewBox: f,
                        style: p
                    }, n.renderIcon(h)), S.createElement("span", {
                        className: "recharts-legend-item-text",
                        style: {
                            color: x
                        }
                    }, d ? d(b, h, v) : b))
                })
            }
        }, {
            key: "render",
            value: function() {
                var n = this.props,
                    i = n.payload,
                    a = n.layout,
                    o = n.align;
                if (!i || !i.length) return null;
                var u = {
                    padding: 0,
                    margin: 0,
                    textAlign: a === "horizontal" ? o : "left"
                };
                return S.createElement("ul", {
                    className: "recharts-default-legend",
                    style: u
                }, this.renderItems())
            }
        }])
    }(L.PureComponent);
Dn(Jc, "displayName", "Legend");
Dn(Jc, "defaultProps", {
    iconSize: 14,
    layout: "horizontal",
    align: "center",
    verticalAlign: "middle",
    inactiveColor: "#ccc"
});
var PO = Wa;

function _O() {
    this.__data__ = new PO, this.size = 0
}
var $O = _O;

function TO(e) {
    var t = this.__data__,
        r = t.delete(e);
    return this.size = t.size, r
}
var EO = TO;

function jO(e) {
    return this.__data__.get(e)
}
var MO = jO;

function CO(e) {
    return this.__data__.has(e)
}
var IO = CO,
    kO = Wa,
    NO = Bc,
    DO = Fc,
    RO = 200;

function LO(e, t) {
    var r = this.__data__;
    if (r instanceof kO) {
        var n = r.__data__;
        if (!NO || n.length < RO - 1) return n.push([e, t]), this.size = ++r.size, this;
        r = this.__data__ = new DO(n)
    }
    return r.set(e, t), this.size = r.size, this
}
var BO = LO,
    FO = Wa,
    WO = $O,
    zO = EO,
    UO = MO,
    HO = IO,
    qO = BO;

function sn(e) {
    var t = this.__data__ = new FO(e);
    this.size = t.size
}
sn.prototype.clear = WO;
sn.prototype.delete = zO;
sn.prototype.get = UO;
sn.prototype.has = HO;
sn.prototype.set = qO;
var Cd = sn,
    KO = "__lodash_hash_undefined__";

function GO(e) {
    return this.__data__.set(e, KO), this
}
var VO = GO;

function XO(e) {
    return this.__data__.has(e)
}
var YO = XO,
    ZO = Fc,
    JO = VO,
    QO = YO;

function Gi(e) {
    var t = -1,
        r = e == null ? 0 : e.length;
    for (this.__data__ = new ZO; ++t < r;) this.add(e[t])
}
Gi.prototype.add = Gi.prototype.push = JO;
Gi.prototype.has = QO;
var Id = Gi;

function e1(e, t) {
    for (var r = -1, n = e == null ? 0 : e.length; ++r < n;)
        if (t(e[r], r, e)) return !0;
    return !1
}
var kd = e1;

function t1(e, t) {
    return e.has(t)
}
var Nd = t1,
    r1 = Id,
    n1 = kd,
    i1 = Nd,
    a1 = 1,
    o1 = 2;

function u1(e, t, r, n, i, a) {
    var o = r & a1,
        u = e.length,
        c = t.length;
    if (u != c && !(o && c > u)) return !1;
    var s = a.get(e),
        f = a.get(t);
    if (s && f) return s == t && f == e;
    var l = -1,
        p = !0,
        h = r & o1 ? new r1 : void 0;
    for (a.set(e, t), a.set(t, e); ++l < u;) {
        var v = e[l],
            d = t[l];
        if (n) var y = o ? n(d, v, l, t, e, a) : n(v, d, l, e, t, a);
        if (y !== void 0) {
            if (y) continue;
            p = !1;
            break
        }
        if (h) {
            if (!n1(t, function(b, x) {
                    if (!i1(h, x) && (v === b || i(v, b, r, n, a))) return h.push(x)
                })) {
                p = !1;
                break
            }
        } else if (!(v === d || i(v, d, r, n, a))) {
            p = !1;
            break
        }
    }
    return a.delete(e), a.delete(t), p
}
var Dd = u1,
    c1 = ht,
    s1 = c1.Uint8Array,
    l1 = s1;

function f1(e) {
    var t = -1,
        r = Array(e.size);
    return e.forEach(function(n, i) {
        r[++t] = [i, n]
    }), r
}
var p1 = f1;

function h1(e) {
    var t = -1,
        r = Array(e.size);
    return e.forEach(function(n) {
        r[++t] = n
    }), r
}
var Qc = h1,
    vl = yi,
    yl = l1,
    d1 = Lc,
    v1 = Dd,
    y1 = p1,
    m1 = Qc,
    g1 = 1,
    b1 = 2,
    x1 = "[object Boolean]",
    w1 = "[object Date]",
    O1 = "[object Error]",
    A1 = "[object Map]",
    S1 = "[object Number]",
    P1 = "[object RegExp]",
    _1 = "[object Set]",
    $1 = "[object String]",
    T1 = "[object Symbol]",
    E1 = "[object ArrayBuffer]",
    j1 = "[object DataView]",
    ml = vl ? vl.prototype : void 0,
    Fo = ml ? ml.valueOf : void 0;

function M1(e, t, r, n, i, a, o) {
    switch (r) {
        case j1:
            if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
            e = e.buffer, t = t.buffer;
        case E1:
            return !(e.byteLength != t.byteLength || !a(new yl(e), new yl(t)));
        case x1:
        case w1:
        case S1:
            return d1(+e, +t);
        case O1:
            return e.name == t.name && e.message == t.message;
        case P1:
        case $1:
            return e == t + "";
        case A1:
            var u = y1;
        case _1:
            var c = n & g1;
            if (u || (u = m1), e.size != t.size && !c) return !1;
            var s = o.get(e);
            if (s) return s == t;
            n |= b1, o.set(e, t);
            var f = v1(u(e), u(t), n, i, a, o);
            return o.delete(e), f;
        case T1:
            if (Fo) return Fo.call(e) == Fo.call(t)
    }
    return !1
}
var C1 = M1;

function I1(e, t) {
    for (var r = -1, n = t.length, i = e.length; ++r < n;) e[i + r] = t[r];
    return e
}
var Rd = I1,
    k1 = Rd,
    N1 = Fe;

function D1(e, t, r) {
    var n = t(e);
    return N1(e) ? n : k1(n, r(e))
}
var R1 = D1;

function L1(e, t) {
    for (var r = -1, n = e == null ? 0 : e.length, i = 0, a = []; ++r < n;) {
        var o = e[r];
        t(o, r, e) && (a[i++] = o)
    }
    return a
}
var B1 = L1;

function F1() {
    return []
}
var W1 = F1,
    z1 = B1,
    U1 = W1,
    H1 = Object.prototype,
    q1 = H1.propertyIsEnumerable,
    gl = Object.getOwnPropertySymbols,
    K1 = gl ? function(e) {
        return e == null ? [] : (e = Object(e), z1(gl(e), function(t) {
            return q1.call(e, t)
        }))
    } : U1,
    G1 = K1;

function V1(e, t) {
    for (var r = -1, n = Array(e); ++r < e;) n[r] = t(r);
    return n
}
var X1 = V1,
    Y1 = $t,
    Z1 = Tt,
    J1 = "[object Arguments]";

function Q1(e) {
    return Z1(e) && Y1(e) == J1
}
var eA = Q1,
    bl = eA,
    tA = Tt,
    Ld = Object.prototype,
    rA = Ld.hasOwnProperty,
    nA = Ld.propertyIsEnumerable,
    iA = bl(function() {
        return arguments
    }()) ? bl : function(e) {
        return tA(e) && rA.call(e, "callee") && !nA.call(e, "callee")
    },
    es = iA,
    Vi = {
        exports: {}
    };

function aA() {
    return !1
}
var oA = aA;
Vi.exports;
(function(e, t) {
    var r = ht,
        n = oA,
        i = t && !t.nodeType && t,
        a = i && !0 && e && !e.nodeType && e,
        o = a && a.exports === i,
        u = o ? r.Buffer : void 0,
        c = u ? u.isBuffer : void 0,
        s = c || n;
    e.exports = s
})(Vi, Vi.exports);
var Bd = Vi.exports,
    uA = 9007199254740991,
    cA = /^(?:0|[1-9]\d*)$/;

function sA(e, t) {
    var r = typeof e;
    return t = t ? ? uA, !!t && (r == "number" || r != "symbol" && cA.test(e)) && e > -1 && e % 1 == 0 && e < t
}
var ts = sA,
    lA = 9007199254740991;

function fA(e) {
    return typeof e == "number" && e > -1 && e % 1 == 0 && e <= lA
}
var rs = fA,
    pA = $t,
    hA = rs,
    dA = Tt,
    vA = "[object Arguments]",
    yA = "[object Array]",
    mA = "[object Boolean]",
    gA = "[object Date]",
    bA = "[object Error]",
    xA = "[object Function]",
    wA = "[object Map]",
    OA = "[object Number]",
    AA = "[object Object]",
    SA = "[object RegExp]",
    PA = "[object Set]",
    _A = "[object String]",
    $A = "[object WeakMap]",
    TA = "[object ArrayBuffer]",
    EA = "[object DataView]",
    jA = "[object Float32Array]",
    MA = "[object Float64Array]",
    CA = "[object Int8Array]",
    IA = "[object Int16Array]",
    kA = "[object Int32Array]",
    NA = "[object Uint8Array]",
    DA = "[object Uint8ClampedArray]",
    RA = "[object Uint16Array]",
    LA = "[object Uint32Array]",
    pe = {};
pe[jA] = pe[MA] = pe[CA] = pe[IA] = pe[kA] = pe[NA] = pe[DA] = pe[RA] = pe[LA] = !0;
pe[vA] = pe[yA] = pe[TA] = pe[mA] = pe[EA] = pe[gA] = pe[bA] = pe[xA] = pe[wA] = pe[OA] = pe[AA] = pe[SA] = pe[PA] = pe[_A] = pe[$A] = !1;

function BA(e) {
    return dA(e) && hA(e.length) && !!pe[pA(e)]
}
var FA = BA;

function WA(e) {
    return function(t) {
        return e(t)
    }
}
var Fd = WA,
    Xi = {
        exports: {}
    };
Xi.exports;
(function(e, t) {
    var r = Vh,
        n = t && !t.nodeType && t,
        i = n && !0 && e && !e.nodeType && e,
        a = i && i.exports === n,
        o = a && r.process,
        u = function() {
            try {
                var c = i && i.require && i.require("util").types;
                return c || o && o.binding && o.binding("util")
            } catch {}
        }();
    e.exports = u
})(Xi, Xi.exports);
var zA = Xi.exports,
    UA = FA,
    HA = Fd,
    xl = zA,
    wl = xl && xl.isTypedArray,
    qA = wl ? HA(wl) : UA,
    Wd = qA,
    KA = X1,
    GA = es,
    VA = Fe,
    XA = Bd,
    YA = ts,
    ZA = Wd,
    JA = Object.prototype,
    QA = JA.hasOwnProperty;

function eS(e, t) {
    var r = VA(e),
        n = !r && GA(e),
        i = !r && !n && XA(e),
        a = !r && !n && !i && ZA(e),
        o = r || n || i || a,
        u = o ? KA(e.length, String) : [],
        c = u.length;
    for (var s in e)(t || QA.call(e, s)) && !(o && (s == "length" || i && (s == "offset" || s == "parent") || a && (s == "buffer" || s == "byteLength" || s == "byteOffset") || YA(s, c))) && u.push(s);
    return u
}
var tS = eS,
    rS = Object.prototype;

function nS(e) {
    var t = e && e.constructor,
        r = typeof t == "function" && t.prototype || rS;
    return e === r
}
var iS = nS;

function aS(e, t) {
    return function(r) {
        return e(t(r))
    }
}
var zd = aS,
    oS = zd,
    uS = oS(Object.keys, Object),
    cS = uS,
    sS = iS,
    lS = cS,
    fS = Object.prototype,
    pS = fS.hasOwnProperty;

function hS(e) {
    if (!sS(e)) return lS(e);
    var t = [];
    for (var r in Object(e)) pS.call(e, r) && r != "constructor" && t.push(r);
    return t
}
var dS = hS,
    vS = Rc,
    yS = rs;

function mS(e) {
    return e != null && yS(e.length) && !vS(e)
}
var mi = mS,
    gS = tS,
    bS = dS,
    xS = mi;

function wS(e) {
    return xS(e) ? gS(e) : bS(e)
}
var io = wS,
    OS = R1,
    AS = G1,
    SS = io;

function PS(e) {
    return OS(e, SS, AS)
}
var _S = PS,
    Ol = _S,
    $S = 1,
    TS = Object.prototype,
    ES = TS.hasOwnProperty;

function jS(e, t, r, n, i, a) {
    var o = r & $S,
        u = Ol(e),
        c = u.length,
        s = Ol(t),
        f = s.length;
    if (c != f && !o) return !1;
    for (var l = c; l--;) {
        var p = u[l];
        if (!(o ? p in t : ES.call(t, p))) return !1
    }
    var h = a.get(e),
        v = a.get(t);
    if (h && v) return h == t && v == e;
    var d = !0;
    a.set(e, t), a.set(t, e);
    for (var y = o; ++l < c;) {
        p = u[l];
        var b = e[p],
            x = t[p];
        if (n) var w = o ? n(x, b, p, t, e, a) : n(b, x, p, e, t, a);
        if (!(w === void 0 ? b === x || i(b, x, r, n, a) : w)) {
            d = !1;
            break
        }
        y || (y = p == "constructor")
    }
    if (d && !y) {
        var O = e.constructor,
            m = t.constructor;
        O != m && "constructor" in e && "constructor" in t && !(typeof O == "function" && O instanceof O && typeof m == "function" && m instanceof m) && (d = !1)
    }
    return a.delete(e), a.delete(t), d
}
var MS = jS,
    CS = fr,
    IS = ht,
    kS = CS(IS, "DataView"),
    NS = kS,
    DS = fr,
    RS = ht,
    LS = DS(RS, "Promise"),
    BS = LS,
    FS = fr,
    WS = ht,
    zS = FS(WS, "Set"),
    Ud = zS,
    US = fr,
    HS = ht,
    qS = US(HS, "WeakMap"),
    KS = qS,
    Su = NS,
    Pu = Bc,
    _u = BS,
    $u = Ud,
    Tu = KS,
    Hd = $t,
    ln = Yh,
    Al = "[object Map]",
    GS = "[object Object]",
    Sl = "[object Promise]",
    Pl = "[object Set]",
    _l = "[object WeakMap]",
    $l = "[object DataView]",
    VS = ln(Su),
    XS = ln(Pu),
    YS = ln(_u),
    ZS = ln($u),
    JS = ln(Tu),
    Xt = Hd;
(Su && Xt(new Su(new ArrayBuffer(1))) != $l || Pu && Xt(new Pu) != Al || _u && Xt(_u.resolve()) != Sl || $u && Xt(new $u) != Pl || Tu && Xt(new Tu) != _l) && (Xt = function(e) {
    var t = Hd(e),
        r = t == GS ? e.constructor : void 0,
        n = r ? ln(r) : "";
    if (n) switch (n) {
        case VS:
            return $l;
        case XS:
            return Al;
        case YS:
            return Sl;
        case ZS:
            return Pl;
        case JS:
            return _l
    }
    return t
});
var QS = Xt,
    Wo = Cd,
    eP = Dd,
    tP = C1,
    rP = MS,
    Tl = QS,
    El = Fe,
    jl = Bd,
    nP = Wd,
    iP = 1,
    Ml = "[object Arguments]",
    Cl = "[object Array]",
    Pi = "[object Object]",
    aP = Object.prototype,
    Il = aP.hasOwnProperty;

function oP(e, t, r, n, i, a) {
    var o = El(e),
        u = El(t),
        c = o ? Cl : Tl(e),
        s = u ? Cl : Tl(t);
    c = c == Ml ? Pi : c, s = s == Ml ? Pi : s;
    var f = c == Pi,
        l = s == Pi,
        p = c == s;
    if (p && jl(e)) {
        if (!jl(t)) return !1;
        o = !0, f = !1
    }
    if (p && !f) return a || (a = new Wo), o || nP(e) ? eP(e, t, r, n, i, a) : tP(e, t, c, r, n, i, a);
    if (!(r & iP)) {
        var h = f && Il.call(e, "__wrapped__"),
            v = l && Il.call(t, "__wrapped__");
        if (h || v) {
            var d = h ? e.value() : e,
                y = v ? t.value() : t;
            return a || (a = new Wo), i(d, y, r, n, a)
        }
    }
    return p ? (a || (a = new Wo), rP(e, t, r, n, i, a)) : !1
}
var uP = oP,
    cP = uP,
    kl = Tt;

function qd(e, t, r, n, i) {
    return e === t ? !0 : e == null || t == null || !kl(e) && !kl(t) ? e !== e && t !== t : cP(e, t, r, n, qd, i)
}
var ns = qd,
    sP = Cd,
    lP = ns,
    fP = 1,
    pP = 2;

function hP(e, t, r, n) {
    var i = r.length,
        a = i,
        o = !n;
    if (e == null) return !a;
    for (e = Object(e); i--;) {
        var u = r[i];
        if (o && u[2] ? u[1] !== e[u[0]] : !(u[0] in e)) return !1
    }
    for (; ++i < a;) {
        u = r[i];
        var c = u[0],
            s = e[c],
            f = u[1];
        if (o && u[2]) {
            if (s === void 0 && !(c in e)) return !1
        } else {
            var l = new sP;
            if (n) var p = n(s, f, c, e, t, l);
            if (!(p === void 0 ? lP(f, s, fP | pP, n, l) : p)) return !1
        }
    }
    return !0
}
var dP = hP,
    vP = Rt;

function yP(e) {
    return e === e && !vP(e)
}
var Kd = yP,
    mP = Kd,
    gP = io;

function bP(e) {
    for (var t = gP(e), r = t.length; r--;) {
        var n = t[r],
            i = e[n];
        t[r] = [n, i, mP(i)]
    }
    return t
}
var xP = bP;

function wP(e, t) {
    return function(r) {
        return r == null ? !1 : r[e] === t && (t !== void 0 || e in Object(r))
    }
}
var Gd = wP,
    OP = dP,
    AP = xP,
    SP = Gd;

function PP(e) {
    var t = AP(e);
    return t.length == 1 && t[0][2] ? SP(t[0][0], t[0][1]) : function(r) {
        return r === e || OP(r, e, t)
    }
}
var _P = PP;

function $P(e, t) {
    return e != null && t in Object(e)
}
var TP = $P,
    EP = td,
    jP = es,
    MP = Fe,
    CP = ts,
    IP = rs,
    kP = Ua;

function NP(e, t, r) {
    t = EP(t, e);
    for (var n = -1, i = t.length, a = !1; ++n < i;) {
        var o = kP(t[n]);
        if (!(a = e != null && r(e, o))) break;
        e = e[o]
    }
    return a || ++n != i ? a : (i = e == null ? 0 : e.length, !!i && IP(i) && CP(o, i) && (MP(e) || jP(e)))
}
var DP = NP,
    RP = TP,
    LP = DP;

function BP(e, t) {
    return e != null && LP(e, t, RP)
}
var FP = BP,
    WP = ns,
    zP = rd,
    UP = FP,
    HP = Dc,
    qP = Kd,
    KP = Gd,
    GP = Ua,
    VP = 1,
    XP = 2;

function YP(e, t) {
    return HP(e) && qP(t) ? KP(GP(e), t) : function(r) {
        var n = zP(r, e);
        return n === void 0 && n === t ? UP(r, e) : WP(t, n, VP | XP)
    }
}
var ZP = YP;

function JP(e) {
    return e
}
var fn = JP;

function QP(e) {
    return function(t) {
        return t ? .[e]
    }
}
var e_ = QP,
    t_ = Uc;

function r_(e) {
    return function(t) {
        return t_(t, e)
    }
}
var n_ = r_,
    i_ = e_,
    a_ = n_,
    o_ = Dc,
    u_ = Ua;

function c_(e) {
    return o_(e) ? i_(u_(e)) : a_(e)
}
var s_ = c_,
    l_ = _P,
    f_ = ZP,
    p_ = fn,
    h_ = Fe,
    d_ = s_;

function v_(e) {
    return typeof e == "function" ? e : e == null ? p_ : typeof e == "object" ? h_(e) ? f_(e[0], e[1]) : l_(e) : d_(e)
}
var dt = v_;

function y_(e, t, r, n) {
    for (var i = e.length, a = r + (n ? 1 : -1); n ? a-- : ++a < i;)
        if (t(e[a], a, e)) return a;
    return -1
}
var Vd = y_;

function m_(e) {
    return e !== e
}
var g_ = m_;

function b_(e, t, r) {
    for (var n = r - 1, i = e.length; ++n < i;)
        if (e[n] === t) return n;
    return -1
}
var x_ = b_,
    w_ = Vd,
    O_ = g_,
    A_ = x_;

function S_(e, t, r) {
    return t === t ? A_(e, t, r) : w_(e, O_, r)
}
var P_ = S_,
    __ = P_;

function $_(e, t) {
    var r = e == null ? 0 : e.length;
    return !!r && __(e, t, 0) > -1
}
var T_ = $_;

function E_(e, t, r) {
    for (var n = -1, i = e == null ? 0 : e.length; ++n < i;)
        if (r(t, e[n])) return !0;
    return !1
}
var j_ = E_;

function M_() {}
var C_ = M_,
    zo = Ud,
    I_ = C_,
    k_ = Qc,
    N_ = 1 / 0,
    D_ = zo && 1 / k_(new zo([, -0]))[1] == N_ ? function(e) {
        return new zo(e)
    } : I_,
    R_ = D_,
    L_ = Id,
    B_ = T_,
    F_ = j_,
    W_ = Nd,
    z_ = R_,
    U_ = Qc,
    H_ = 200;

function q_(e, t, r) {
    var n = -1,
        i = B_,
        a = e.length,
        o = !0,
        u = [],
        c = u;
    if (r) o = !1, i = F_;
    else if (a >= H_) {
        var s = t ? null : z_(e);
        if (s) return U_(s);
        o = !1, i = W_, c = new L_
    } else c = t ? [] : u;
    e: for (; ++n < a;) {
        var f = e[n],
            l = t ? t(f) : f;
        if (f = r || f !== 0 ? f : 0, o && l === l) {
            for (var p = c.length; p--;)
                if (c[p] === l) continue e;
            t && c.push(l), u.push(f)
        } else i(c, l, r) || (c !== u && c.push(l), u.push(f))
    }
    return u
}
var K_ = q_,
    G_ = dt,
    V_ = K_;

function X_(e, t) {
    return e && e.length ? V_(e, G_(t)) : []
}
var Y_ = X_;
const Nl = oe(Y_);

function Xd(e, t, r) {
    return t === !0 ? Nl(e, r) : V(t) ? Nl(e, t) : e
}

function Mr(e) {
    "@babel/helpers - typeof";
    return Mr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Mr(e)
}
var Z_ = ["ref"];

function Dl(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function vt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Dl(Object(r), !0).forEach(function(n) {
            ao(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Dl(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function J_(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function Rl(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Zd(n.key), n)
    }
}

function Q_(e, t, r) {
    return t && Rl(e.prototype, t), r && Rl(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function e$(e, t, r) {
    return t = Yi(t), t$(e, Yd() ? Reflect.construct(t, r || [], Yi(e).constructor) : t.apply(e, r))
}

function t$(e, t) {
    if (t && (Mr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return r$(e)
}

function r$(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Yd() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Yd = function() {
        return !!e
    })()
}

function Yi(e) {
    return Yi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Yi(e)
}

function n$(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Eu(e, t)
}

function Eu(e, t) {
    return Eu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Eu(e, t)
}

function ao(e, t, r) {
    return t = Zd(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Zd(e) {
    var t = i$(e, "string");
    return Mr(t) == "symbol" ? t : t + ""
}

function i$(e, t) {
    if (Mr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Mr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function a$(e, t) {
    if (e == null) return {};
    var r = o$(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function o$(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function u$(e) {
    return e.value
}

function c$(e, t) {
    if (S.isValidElement(e)) return S.cloneElement(e, t);
    if (typeof e == "function") return S.createElement(e, t);
    t.ref;
    var r = a$(t, Z_);
    return S.createElement(Jc, r)
}
var Ll = 1,
    Pr = function(e) {
        function t() {
            var r;
            J_(this, t);
            for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
            return r = e$(this, t, [].concat(i)), ao(r, "lastBoundingBox", {
                width: -1,
                height: -1
            }), r
        }
        return n$(t, e), Q_(t, [{
            key: "componentDidMount",
            value: function() {
                this.updateBBox()
            }
        }, {
            key: "componentDidUpdate",
            value: function() {
                this.updateBBox()
            }
        }, {
            key: "getBBox",
            value: function() {
                if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
                    var n = this.wrapperNode.getBoundingClientRect();
                    return n.height = this.wrapperNode.offsetHeight, n.width = this.wrapperNode.offsetWidth, n
                }
                return null
            }
        }, {
            key: "updateBBox",
            value: function() {
                var n = this.props.onBBoxUpdate,
                    i = this.getBBox();
                i ? (Math.abs(i.width - this.lastBoundingBox.width) > Ll || Math.abs(i.height - this.lastBoundingBox.height) > Ll) && (this.lastBoundingBox.width = i.width, this.lastBoundingBox.height = i.height, n && n(i)) : (this.lastBoundingBox.width !== -1 || this.lastBoundingBox.height !== -1) && (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, n && n(null))
            }
        }, {
            key: "getBBoxSnapshot",
            value: function() {
                return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? vt({}, this.lastBoundingBox) : {
                    width: 0,
                    height: 0
                }
            }
        }, {
            key: "getDefaultPosition",
            value: function(n) {
                var i = this.props,
                    a = i.layout,
                    o = i.align,
                    u = i.verticalAlign,
                    c = i.margin,
                    s = i.chartWidth,
                    f = i.chartHeight,
                    l, p;
                if (!n || (n.left === void 0 || n.left === null) && (n.right === void 0 || n.right === null))
                    if (o === "center" && a === "vertical") {
                        var h = this.getBBoxSnapshot();
                        l = {
                            left: ((s || 0) - h.width) / 2
                        }
                    } else l = o === "right" ? {
                        right: c && c.right || 0
                    } : {
                        left: c && c.left || 0
                    };
                if (!n || (n.top === void 0 || n.top === null) && (n.bottom === void 0 || n.bottom === null))
                    if (u === "middle") {
                        var v = this.getBBoxSnapshot();
                        p = {
                            top: ((f || 0) - v.height) / 2
                        }
                    } else p = u === "bottom" ? {
                        bottom: c && c.bottom || 0
                    } : {
                        top: c && c.top || 0
                    };
                return vt(vt({}, l), p)
            }
        }, {
            key: "render",
            value: function() {
                var n = this,
                    i = this.props,
                    a = i.content,
                    o = i.width,
                    u = i.height,
                    c = i.wrapperStyle,
                    s = i.payloadUniqBy,
                    f = i.payload,
                    l = vt(vt({
                        position: "absolute",
                        width: o || "auto",
                        height: u || "auto"
                    }, this.getDefaultPosition(c)), c);
                return S.createElement("div", {
                    className: "recharts-legend-wrapper",
                    style: l,
                    ref: function(h) {
                        n.wrapperNode = h
                    }
                }, c$(a, vt(vt({}, this.props), {}, {
                    payload: Xd(f, s, u$)
                })))
            }
        }], [{
            key: "getWithHeight",
            value: function(n, i) {
                var a = vt(vt({}, this.defaultProps), n.props),
                    o = a.layout;
                return o === "vertical" && R(n.props.height) ? {
                    height: n.props.height
                } : o === "horizontal" ? {
                    width: n.props.width || i
                } : null
            }
        }])
    }(L.PureComponent);
ao(Pr, "displayName", "Legend");
ao(Pr, "defaultProps", {
    iconSize: 14,
    layout: "horizontal",
    align: "center",
    verticalAlign: "bottom"
});
var Bl = yi,
    s$ = es,
    l$ = Fe,
    Fl = Bl ? Bl.isConcatSpreadable : void 0;

function f$(e) {
    return l$(e) || s$(e) || !!(Fl && e && e[Fl])
}
var p$ = f$,
    h$ = Rd,
    d$ = p$;

function Jd(e, t, r, n, i) {
    var a = -1,
        o = e.length;
    for (r || (r = d$), i || (i = []); ++a < o;) {
        var u = e[a];
        t > 0 && r(u) ? t > 1 ? Jd(u, t - 1, r, n, i) : h$(i, u) : n || (i[i.length] = u)
    }
    return i
}
var Qd = Jd;

function v$(e) {
    return function(t, r, n) {
        for (var i = -1, a = Object(t), o = n(t), u = o.length; u--;) {
            var c = o[e ? u : ++i];
            if (r(a[c], c, a) === !1) break
        }
        return t
    }
}
var y$ = v$,
    m$ = y$,
    g$ = m$(),
    b$ = g$,
    x$ = b$,
    w$ = io;

function O$(e, t) {
    return e && x$(e, t, w$)
}
var ev = O$,
    A$ = mi;

function S$(e, t) {
    return function(r, n) {
        if (r == null) return r;
        if (!A$(r)) return e(r, n);
        for (var i = r.length, a = t ? i : -1, o = Object(r);
            (t ? a-- : ++a < i) && n(o[a], a, o) !== !1;);
        return r
    }
}
var P$ = S$,
    _$ = ev,
    $$ = P$,
    T$ = $$(_$),
    is = T$,
    E$ = is,
    j$ = mi;

function M$(e, t) {
    var r = -1,
        n = j$(e) ? Array(e.length) : [];
    return E$(e, function(i, a, o) {
        n[++r] = t(i, a, o)
    }), n
}
var tv = M$;

function C$(e, t) {
    var r = e.length;
    for (e.sort(t); r--;) e[r] = e[r].value;
    return e
}
var I$ = C$,
    Wl = tn;

function k$(e, t) {
    if (e !== t) {
        var r = e !== void 0,
            n = e === null,
            i = e === e,
            a = Wl(e),
            o = t !== void 0,
            u = t === null,
            c = t === t,
            s = Wl(t);
        if (!u && !s && !a && e > t || a && o && c && !u && !s || n && o && c || !r && c || !i) return 1;
        if (!n && !a && !s && e < t || s && r && i && !n && !a || u && r && i || !o && i || !c) return -1
    }
    return 0
}
var N$ = k$,
    D$ = N$;

function R$(e, t, r) {
    for (var n = -1, i = e.criteria, a = t.criteria, o = i.length, u = r.length; ++n < o;) {
        var c = D$(i[n], a[n]);
        if (c) {
            if (n >= u) return c;
            var s = r[n];
            return c * (s == "desc" ? -1 : 1)
        }
    }
    return e.index - t.index
}
var L$ = R$,
    Uo = zc,
    B$ = Uc,
    F$ = dt,
    W$ = tv,
    z$ = I$,
    U$ = Fd,
    H$ = L$,
    q$ = fn,
    K$ = Fe;

function G$(e, t, r) {
    t.length ? t = Uo(t, function(a) {
        return K$(a) ? function(o) {
            return B$(o, a.length === 1 ? a[0] : a)
        } : a
    }) : t = [q$];
    var n = -1;
    t = Uo(t, U$(F$));
    var i = W$(e, function(a, o, u) {
        var c = Uo(t, function(s) {
            return s(a)
        });
        return {
            criteria: c,
            index: ++n,
            value: a
        }
    });
    return z$(i, function(a, o) {
        return H$(a, o, r)
    })
}
var V$ = G$;

function X$(e, t, r) {
    switch (r.length) {
        case 0:
            return e.call(t);
        case 1:
            return e.call(t, r[0]);
        case 2:
            return e.call(t, r[0], r[1]);
        case 3:
            return e.call(t, r[0], r[1], r[2])
    }
    return e.apply(t, r)
}
var Y$ = X$,
    Z$ = Y$,
    zl = Math.max;

function J$(e, t, r) {
    return t = zl(t === void 0 ? e.length - 1 : t, 0),
        function() {
            for (var n = arguments, i = -1, a = zl(n.length - t, 0), o = Array(a); ++i < a;) o[i] = n[t + i];
            i = -1;
            for (var u = Array(t + 1); ++i < t;) u[i] = n[i];
            return u[t] = r(o), Z$(e, this, u)
        }
}
var Q$ = J$;

function eT(e) {
    return function() {
        return e
    }
}
var tT = eT,
    rT = fr,
    nT = function() {
        try {
            var e = rT(Object, "defineProperty");
            return e({}, "", {}), e
        } catch {}
    }(),
    rv = nT,
    iT = tT,
    Ul = rv,
    aT = fn,
    oT = Ul ? function(e, t) {
        return Ul(e, "toString", {
            configurable: !0,
            enumerable: !1,
            value: iT(t),
            writable: !0
        })
    } : aT,
    uT = oT,
    cT = 800,
    sT = 16,
    lT = Date.now;

function fT(e) {
    var t = 0,
        r = 0;
    return function() {
        var n = lT(),
            i = sT - (n - r);
        if (r = n, i > 0) {
            if (++t >= cT) return arguments[0]
        } else t = 0;
        return e.apply(void 0, arguments)
    }
}
var pT = fT,
    hT = uT,
    dT = pT,
    vT = dT(hT),
    yT = vT,
    mT = fn,
    gT = Q$,
    bT = yT;

function xT(e, t) {
    return bT(gT(e, t, mT), e + "")
}
var wT = xT,
    OT = Lc,
    AT = mi,
    ST = ts,
    PT = Rt;

function _T(e, t, r) {
    if (!PT(r)) return !1;
    var n = typeof t;
    return (n == "number" ? AT(r) && ST(t, r.length) : n == "string" && t in r) ? OT(r[t], e) : !1
}
var oo = _T,
    $T = Qd,
    TT = V$,
    ET = wT,
    Hl = oo,
    jT = ET(function(e, t) {
        if (e == null) return [];
        var r = t.length;
        return r > 1 && Hl(e, t[0], t[1]) ? t = [] : r > 2 && Hl(t[0], t[1], t[2]) && (t = [t[0]]), TT(e, $T(t, 1), [])
    }),
    MT = jT;
const as = oe(MT);

function Rn(e) {
    "@babel/helpers - typeof";
    return Rn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Rn(e)
}

function ju() {
    return ju = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, ju.apply(this, arguments)
}

function CT(e, t) {
    return DT(e) || NT(e, t) || kT(e, t) || IT()
}

function IT() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function kT(e, t) {
    if (e) {
        if (typeof e == "string") return ql(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ql(e, t)
    }
}

function ql(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function NT(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function DT(e) {
    if (Array.isArray(e)) return e
}

function Kl(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Ho(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Kl(Object(r), !0).forEach(function(n) {
            RT(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Kl(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function RT(e, t, r) {
    return t = LT(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function LT(e) {
    var t = BT(e, "string");
    return Rn(t) == "symbol" ? t : t + ""
}

function BT(e, t) {
    if (Rn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Rn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function FT(e) {
    return Array.isArray(e) && Pe(e[0]) && Pe(e[1]) ? e.join(" ~ ") : e
}
var WT = function(t) {
    var r = t.separator,
        n = r === void 0 ? " : " : r,
        i = t.contentStyle,
        a = i === void 0 ? {} : i,
        o = t.itemStyle,
        u = o === void 0 ? {} : o,
        c = t.labelStyle,
        s = c === void 0 ? {} : c,
        f = t.payload,
        l = t.formatter,
        p = t.itemSorter,
        h = t.wrapperClassName,
        v = t.labelClassName,
        d = t.label,
        y = t.labelFormatter,
        b = t.accessibilityLayer,
        x = b === void 0 ? !1 : b,
        w = function() {
            if (f && f.length) {
                var T = {
                        padding: 0,
                        margin: 0
                    },
                    M = (p ? as(f, p) : f).map(function(I, C) {
                        if (I.type === "none") return null;
                        var k = Ho({
                                display: "block",
                                paddingTop: 4,
                                paddingBottom: 4,
                                color: I.color || "#000"
                            }, u),
                            N = I.formatter || l || FT,
                            B = I.value,
                            F = I.name,
                            H = B,
                            G = F;
                        if (N && H != null && G != null) {
                            var z = N(B, F, I, C, f);
                            if (Array.isArray(z)) {
                                var X = CT(z, 2);
                                H = X[0], G = X[1]
                            } else H = z
                        }
                        return S.createElement("li", {
                            className: "recharts-tooltip-item",
                            key: "tooltip-item-".concat(C),
                            style: k
                        }, Pe(G) ? S.createElement("span", {
                            className: "recharts-tooltip-item-name"
                        }, G) : null, Pe(G) ? S.createElement("span", {
                            className: "recharts-tooltip-item-separator"
                        }, n) : null, S.createElement("span", {
                            className: "recharts-tooltip-item-value"
                        }, H), S.createElement("span", {
                            className: "recharts-tooltip-item-unit"
                        }, I.unit || ""))
                    });
                return S.createElement("ul", {
                    className: "recharts-tooltip-item-list",
                    style: T
                }, M)
            }
            return null
        },
        O = Ho({
            margin: 0,
            padding: 10,
            backgroundColor: "#fff",
            border: "1px solid #ccc",
            whiteSpace: "nowrap"
        }, a),
        m = Ho({
            margin: 0
        }, s),
        g = !Y(d),
        A = g ? d : "",
        P = J("recharts-default-tooltip", h),
        _ = J("recharts-tooltip-label", v);
    g && y && f !== void 0 && f !== null && (A = y(d, f));
    var E = x ? {
        role: "status",
        "aria-live": "assertive"
    } : {};
    return S.createElement("div", ju({
        className: P,
        style: O
    }, E), S.createElement("p", {
        className: _,
        style: m
    }, S.isValidElement(A) ? A : "".concat(A)), w())
};

function Ln(e) {
    "@babel/helpers - typeof";
    return Ln = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Ln(e)
}

function _i(e, t, r) {
    return t = zT(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function zT(e) {
    var t = UT(e, "string");
    return Ln(t) == "symbol" ? t : t + ""
}

function UT(e, t) {
    if (Ln(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Ln(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var bn = "recharts-tooltip-wrapper",
    HT = {
        visibility: "hidden"
    };

function qT(e) {
    var t = e.coordinate,
        r = e.translateX,
        n = e.translateY;
    return J(bn, _i(_i(_i(_i({}, "".concat(bn, "-right"), R(r) && t && R(t.x) && r >= t.x), "".concat(bn, "-left"), R(r) && t && R(t.x) && r < t.x), "".concat(bn, "-bottom"), R(n) && t && R(t.y) && n >= t.y), "".concat(bn, "-top"), R(n) && t && R(t.y) && n < t.y))
}

function Gl(e) {
    var t = e.allowEscapeViewBox,
        r = e.coordinate,
        n = e.key,
        i = e.offsetTopLeft,
        a = e.position,
        o = e.reverseDirection,
        u = e.tooltipDimension,
        c = e.viewBox,
        s = e.viewBoxDimension;
    if (a && R(a[n])) return a[n];
    var f = r[n] - u - i,
        l = r[n] + i;
    if (t[n]) return o[n] ? f : l;
    if (o[n]) {
        var p = f,
            h = c[n];
        return p < h ? Math.max(l, c[n]) : Math.max(f, c[n])
    }
    var v = l + u,
        d = c[n] + s;
    return v > d ? Math.max(f, c[n]) : Math.max(l, c[n])
}

function KT(e) {
    var t = e.translateX,
        r = e.translateY,
        n = e.useTranslate3d;
    return {
        transform: n ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)") : "translate(".concat(t, "px, ").concat(r, "px)")
    }
}

function GT(e) {
    var t = e.allowEscapeViewBox,
        r = e.coordinate,
        n = e.offsetTopLeft,
        i = e.position,
        a = e.reverseDirection,
        o = e.tooltipBox,
        u = e.useTranslate3d,
        c = e.viewBox,
        s, f, l;
    return o.height > 0 && o.width > 0 && r ? (f = Gl({
        allowEscapeViewBox: t,
        coordinate: r,
        key: "x",
        offsetTopLeft: n,
        position: i,
        reverseDirection: a,
        tooltipDimension: o.width,
        viewBox: c,
        viewBoxDimension: c.width
    }), l = Gl({
        allowEscapeViewBox: t,
        coordinate: r,
        key: "y",
        offsetTopLeft: n,
        position: i,
        reverseDirection: a,
        tooltipDimension: o.height,
        viewBox: c,
        viewBoxDimension: c.height
    }), s = KT({
        translateX: f,
        translateY: l,
        useTranslate3d: u
    })) : s = HT, {
        cssProperties: s,
        cssClasses: qT({
            translateX: f,
            translateY: l,
            coordinate: r
        })
    }
}

function Cr(e) {
    "@babel/helpers - typeof";
    return Cr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Cr(e)
}

function Vl(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Xl(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Vl(Object(r), !0).forEach(function(n) {
            Cu(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Vl(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function VT(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function XT(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, iv(n.key), n)
    }
}

function YT(e, t, r) {
    return t && XT(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function ZT(e, t, r) {
    return t = Zi(t), JT(e, nv() ? Reflect.construct(t, r || [], Zi(e).constructor) : t.apply(e, r))
}

function JT(e, t) {
    if (t && (Cr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return QT(e)
}

function QT(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function nv() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (nv = function() {
        return !!e
    })()
}

function Zi(e) {
    return Zi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Zi(e)
}

function eE(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Mu(e, t)
}

function Mu(e, t) {
    return Mu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Mu(e, t)
}

function Cu(e, t, r) {
    return t = iv(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function iv(e) {
    var t = tE(e, "string");
    return Cr(t) == "symbol" ? t : t + ""
}

function tE(e, t) {
    if (Cr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Cr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var Yl = 1,
    rE = function(e) {
        function t() {
            var r;
            VT(this, t);
            for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
            return r = ZT(this, t, [].concat(i)), Cu(r, "state", {
                dismissed: !1,
                dismissedAtCoordinate: {
                    x: 0,
                    y: 0
                },
                lastBoundingBox: {
                    width: -1,
                    height: -1
                }
            }), Cu(r, "handleKeyDown", function(o) {
                if (o.key === "Escape") {
                    var u, c, s, f;
                    r.setState({
                        dismissed: !0,
                        dismissedAtCoordinate: {
                            x: (u = (c = r.props.coordinate) === null || c === void 0 ? void 0 : c.x) !== null && u !== void 0 ? u : 0,
                            y: (s = (f = r.props.coordinate) === null || f === void 0 ? void 0 : f.y) !== null && s !== void 0 ? s : 0
                        }
                    })
                }
            }), r
        }
        return eE(t, e), YT(t, [{
            key: "updateBBox",
            value: function() {
                if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
                    var n = this.wrapperNode.getBoundingClientRect();
                    (Math.abs(n.width - this.state.lastBoundingBox.width) > Yl || Math.abs(n.height - this.state.lastBoundingBox.height) > Yl) && this.setState({
                        lastBoundingBox: {
                            width: n.width,
                            height: n.height
                        }
                    })
                } else(this.state.lastBoundingBox.width !== -1 || this.state.lastBoundingBox.height !== -1) && this.setState({
                    lastBoundingBox: {
                        width: -1,
                        height: -1
                    }
                })
            }
        }, {
            key: "componentDidMount",
            value: function() {
                document.addEventListener("keydown", this.handleKeyDown), this.updateBBox()
            }
        }, {
            key: "componentWillUnmount",
            value: function() {
                document.removeEventListener("keydown", this.handleKeyDown)
            }
        }, {
            key: "componentDidUpdate",
            value: function() {
                var n, i;
                this.props.active && this.updateBBox(), this.state.dismissed && (((n = this.props.coordinate) === null || n === void 0 ? void 0 : n.x) !== this.state.dismissedAtCoordinate.x || ((i = this.props.coordinate) === null || i === void 0 ? void 0 : i.y) !== this.state.dismissedAtCoordinate.y) && (this.state.dismissed = !1)
            }
        }, {
            key: "render",
            value: function() {
                var n = this,
                    i = this.props,
                    a = i.active,
                    o = i.allowEscapeViewBox,
                    u = i.animationDuration,
                    c = i.animationEasing,
                    s = i.children,
                    f = i.coordinate,
                    l = i.hasPayload,
                    p = i.isAnimationActive,
                    h = i.offset,
                    v = i.position,
                    d = i.reverseDirection,
                    y = i.useTranslate3d,
                    b = i.viewBox,
                    x = i.wrapperStyle,
                    w = GT({
                        allowEscapeViewBox: o,
                        coordinate: f,
                        offsetTopLeft: h,
                        position: v,
                        reverseDirection: d,
                        tooltipBox: this.state.lastBoundingBox,
                        useTranslate3d: y,
                        viewBox: b
                    }),
                    O = w.cssClasses,
                    m = w.cssProperties,
                    g = Xl(Xl({
                        transition: p && a ? "transform ".concat(u, "ms ").concat(c) : void 0
                    }, m), {}, {
                        pointerEvents: "none",
                        visibility: !this.state.dismissed && a && l ? "visible" : "hidden",
                        position: "absolute",
                        top: 0,
                        left: 0
                    }, x);
                return S.createElement("div", {
                    tabIndex: -1,
                    className: O,
                    style: g,
                    ref: function(P) {
                        n.wrapperNode = P
                    }
                }, s)
            }
        }])
    }(L.PureComponent),
    nE = function() {
        return !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout)
    },
    ct = {
        isSsr: nE(),
        get: function(t) {
            return ct[t]
        },
        set: function(t, r) {
            if (typeof t == "string") ct[t] = r;
            else {
                var n = Object.keys(t);
                n && n.length && n.forEach(function(i) {
                    ct[i] = t[i]
                })
            }
        }
    };

function Ir(e) {
    "@babel/helpers - typeof";
    return Ir = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Ir(e)
}

function Zl(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Jl(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Zl(Object(r), !0).forEach(function(n) {
            os(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Zl(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function iE(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function aE(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, ov(n.key), n)
    }
}

function oE(e, t, r) {
    return t && aE(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function uE(e, t, r) {
    return t = Ji(t), cE(e, av() ? Reflect.construct(t, r || [], Ji(e).constructor) : t.apply(e, r))
}

function cE(e, t) {
    if (t && (Ir(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return sE(e)
}

function sE(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function av() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (av = function() {
        return !!e
    })()
}

function Ji(e) {
    return Ji = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Ji(e)
}

function lE(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Iu(e, t)
}

function Iu(e, t) {
    return Iu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Iu(e, t)
}

function os(e, t, r) {
    return t = ov(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function ov(e) {
    var t = fE(e, "string");
    return Ir(t) == "symbol" ? t : t + ""
}

function fE(e, t) {
    if (Ir(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Ir(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function pE(e) {
    return e.dataKey
}

function hE(e, t) {
    return S.isValidElement(e) ? S.cloneElement(e, t) : typeof e == "function" ? S.createElement(e, t) : S.createElement(WT, t)
}
var yt = function(e) {
    function t() {
        return iE(this, t), uE(this, t, arguments)
    }
    return lE(t, e), oE(t, [{
        key: "render",
        value: function() {
            var n = this,
                i = this.props,
                a = i.active,
                o = i.allowEscapeViewBox,
                u = i.animationDuration,
                c = i.animationEasing,
                s = i.content,
                f = i.coordinate,
                l = i.filterNull,
                p = i.isAnimationActive,
                h = i.offset,
                v = i.payload,
                d = i.payloadUniqBy,
                y = i.position,
                b = i.reverseDirection,
                x = i.useTranslate3d,
                w = i.viewBox,
                O = i.wrapperStyle,
                m = v ? ? [];
            l && m.length && (m = Xd(v.filter(function(A) {
                return A.value != null && (A.hide !== !0 || n.props.includeHidden)
            }), d, pE));
            var g = m.length > 0;
            return S.createElement(rE, {
                allowEscapeViewBox: o,
                animationDuration: u,
                animationEasing: c,
                isAnimationActive: p,
                active: a,
                coordinate: f,
                hasPayload: g,
                offset: h,
                position: y,
                reverseDirection: b,
                useTranslate3d: x,
                viewBox: w,
                wrapperStyle: O
            }, hE(s, Jl(Jl({}, this.props), {}, {
                payload: m
            })))
        }
    }])
}(L.PureComponent);
os(yt, "displayName", "Tooltip");
os(yt, "defaultProps", {
    accessibilityLayer: !1,
    allowEscapeViewBox: {
        x: !1,
        y: !1
    },
    animationDuration: 400,
    animationEasing: "ease",
    contentStyle: {},
    coordinate: {
        x: 0,
        y: 0
    },
    cursor: !0,
    cursorStyle: {},
    filterNull: !0,
    isAnimationActive: !ct.isSsr,
    itemStyle: {},
    labelStyle: {},
    offset: 10,
    reverseDirection: {
        x: !1,
        y: !1
    },
    separator: " : ",
    trigger: "hover",
    useTranslate3d: !1,
    viewBox: {
        x: 0,
        y: 0,
        height: 0,
        width: 0
    },
    wrapperStyle: {}
});
var dE = ht,
    vE = function() {
        return dE.Date.now()
    },
    yE = vE,
    mE = /\s/;

function gE(e) {
    for (var t = e.length; t-- && mE.test(e.charAt(t)););
    return t
}
var bE = gE,
    xE = bE,
    wE = /^\s+/;

function OE(e) {
    return e && e.slice(0, xE(e) + 1).replace(wE, "")
}
var AE = OE,
    SE = AE,
    Ql = Rt,
    PE = tn,
    ef = NaN,
    _E = /^[-+]0x[0-9a-f]+$/i,
    $E = /^0b[01]+$/i,
    TE = /^0o[0-7]+$/i,
    EE = parseInt;

function jE(e) {
    if (typeof e == "number") return e;
    if (PE(e)) return ef;
    if (Ql(e)) {
        var t = typeof e.valueOf == "function" ? e.valueOf() : e;
        e = Ql(t) ? t + "" : t
    }
    if (typeof e != "string") return e === 0 ? e : +e;
    e = SE(e);
    var r = $E.test(e);
    return r || TE.test(e) ? EE(e.slice(2), r ? 2 : 8) : _E.test(e) ? ef : +e
}
var uv = jE,
    ME = Rt,
    qo = yE,
    tf = uv,
    CE = "Expected a function",
    IE = Math.max,
    kE = Math.min;

function NE(e, t, r) {
    var n, i, a, o, u, c, s = 0,
        f = !1,
        l = !1,
        p = !0;
    if (typeof e != "function") throw new TypeError(CE);
    t = tf(t) || 0, ME(r) && (f = !!r.leading, l = "maxWait" in r, a = l ? IE(tf(r.maxWait) || 0, t) : a, p = "trailing" in r ? !!r.trailing : p);

    function h(g) {
        var A = n,
            P = i;
        return n = i = void 0, s = g, o = e.apply(P, A), o
    }

    function v(g) {
        return s = g, u = setTimeout(b, t), f ? h(g) : o
    }

    function d(g) {
        var A = g - c,
            P = g - s,
            _ = t - A;
        return l ? kE(_, a - P) : _
    }

    function y(g) {
        var A = g - c,
            P = g - s;
        return c === void 0 || A >= t || A < 0 || l && P >= a
    }

    function b() {
        var g = qo();
        if (y(g)) return x(g);
        u = setTimeout(b, d(g))
    }

    function x(g) {
        return u = void 0, p && n ? h(g) : (n = i = void 0, o)
    }

    function w() {
        u !== void 0 && clearTimeout(u), s = 0, n = c = i = u = void 0
    }

    function O() {
        return u === void 0 ? o : x(qo())
    }

    function m() {
        var g = qo(),
            A = y(g);
        if (n = arguments, i = this, c = g, A) {
            if (u === void 0) return v(c);
            if (l) return clearTimeout(u), u = setTimeout(b, t), h(c)
        }
        return u === void 0 && (u = setTimeout(b, t)), o
    }
    return m.cancel = w, m.flush = O, m
}
var DE = NE,
    RE = DE,
    LE = Rt,
    BE = "Expected a function";

function FE(e, t, r) {
    var n = !0,
        i = !0;
    if (typeof e != "function") throw new TypeError(BE);
    return LE(r) && (n = "leading" in r ? !!r.leading : n, i = "trailing" in r ? !!r.trailing : i), RE(e, t, {
        leading: n,
        maxWait: t,
        trailing: i
    })
}
var WE = FE;
const cv = oe(WE);

function Bn(e) {
    "@babel/helpers - typeof";
    return Bn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Bn(e)
}

function rf(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function $i(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? rf(Object(r), !0).forEach(function(n) {
            zE(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : rf(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function zE(e, t, r) {
    return t = UE(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function UE(e) {
    var t = HE(e, "string");
    return Bn(t) == "symbol" ? t : t + ""
}

function HE(e, t) {
    if (Bn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Bn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function qE(e, t) {
    return XE(e) || VE(e, t) || GE(e, t) || KE()
}

function KE() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function GE(e, t) {
    if (e) {
        if (typeof e == "string") return nf(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return nf(e, t)
    }
}

function nf(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function VE(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function XE(e) {
    if (Array.isArray(e)) return e
}
var nz = L.forwardRef(function(e, t) {
        var r = e.aspect,
            n = e.initialDimension,
            i = n === void 0 ? {
                width: -1,
                height: -1
            } : n,
            a = e.width,
            o = a === void 0 ? "100%" : a,
            u = e.height,
            c = u === void 0 ? "100%" : u,
            s = e.minWidth,
            f = s === void 0 ? 0 : s,
            l = e.minHeight,
            p = e.maxHeight,
            h = e.children,
            v = e.debounce,
            d = v === void 0 ? 0 : v,
            y = e.id,
            b = e.className,
            x = e.onResize,
            w = e.style,
            O = w === void 0 ? {} : w,
            m = L.useRef(null),
            g = L.useRef();
        g.current = x, L.useImperativeHandle(t, function() {
            return Object.defineProperty(m.current, "current", {
                get: function() {
                    return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), m.current
                },
                configurable: !0
            })
        });
        var A = L.useState({
                containerWidth: i.width,
                containerHeight: i.height
            }),
            P = qE(A, 2),
            _ = P[0],
            E = P[1],
            $ = L.useCallback(function(M, I) {
                E(function(C) {
                    var k = Math.round(M),
                        N = Math.round(I);
                    return C.containerWidth === k && C.containerHeight === N ? C : {
                        containerWidth: k,
                        containerHeight: N
                    }
                })
            }, []);
        L.useEffect(function() {
            var M = function(F) {
                var H, G = F[0].contentRect,
                    z = G.width,
                    X = G.height;
                $(z, X), (H = g.current) === null || H === void 0 || H.call(g, z, X)
            };
            d > 0 && (M = cv(M, d, {
                trailing: !0,
                leading: !1
            }));
            var I = new ResizeObserver(M),
                C = m.current.getBoundingClientRect(),
                k = C.width,
                N = C.height;
            return $(k, N), I.observe(m.current),
                function() {
                    I.disconnect()
                }
        }, [$, d]);
        var T = L.useMemo(function() {
            var M = _.containerWidth,
                I = _.containerHeight;
            if (M < 0 || I < 0) return null;
            it(Jt(o) || Jt(c), `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`, o, c), it(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
            var C = Jt(o) ? M : o,
                k = Jt(c) ? I : c;
            r && r > 0 && (C ? k = C / r : k && (C = k * r), p && k > p && (k = p)), it(C > 0 || k > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, C, k, o, c, f, l, r);
            var N = !Array.isArray(h) && wt(h.type).endsWith("Chart");
            return S.Children.map(h, function(B) {
                return S.isValidElement(B) ? L.cloneElement(B, $i({
                    width: C,
                    height: k
                }, N ? {
                    style: $i({
                        height: "100%",
                        width: "100%",
                        maxHeight: k,
                        maxWidth: C
                    }, B.props.style)
                } : {})) : B
            })
        }, [r, h, c, p, l, f, _, o]);
        return S.createElement("div", {
            id: y ? "".concat(y) : void 0,
            className: J("recharts-responsive-container", b),
            style: $i($i({}, O), {}, {
                width: o,
                height: c,
                minWidth: f,
                minHeight: l,
                maxHeight: p
            }),
            ref: m
        }, T)
    }),
    us = function(t) {
        return null
    };
us.displayName = "Cell";

function Fn(e) {
    "@babel/helpers - typeof";
    return Fn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Fn(e)
}

function af(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function ku(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? af(Object(r), !0).forEach(function(n) {
            YE(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : af(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function YE(e, t, r) {
    return t = ZE(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function ZE(e) {
    var t = JE(e, "string");
    return Fn(t) == "symbol" ? t : t + ""
}

function JE(e, t) {
    if (Fn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Fn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var yr = {
        widthCache: {},
        cacheCount: 0
    },
    QE = 2e3,
    ej = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
    },
    of = "recharts_measurement_span";

function tj(e) {
    var t = ku({}, e);
    return Object.keys(t).forEach(function(r) {
        t[r] || delete t[r]
    }), t
}
var En = function(t) {
        var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        if (t == null || ct.isSsr) return {
            width: 0,
            height: 0
        };
        var n = tj(r),
            i = JSON.stringify({
                text: t,
                copyStyle: n
            });
        if (yr.widthCache[i]) return yr.widthCache[i];
        try {
            var a = document.getElementById( of );
            a || (a = document.createElement("span"), a.setAttribute("id", of ), a.setAttribute("aria-hidden", "true"), document.body.appendChild(a));
            var o = ku(ku({}, ej), n);
            Object.assign(a.style, o), a.textContent = "".concat(t);
            var u = a.getBoundingClientRect(),
                c = {
                    width: u.width,
                    height: u.height
                };
            return yr.widthCache[i] = c, ++yr.cacheCount > QE && (yr.cacheCount = 0, yr.widthCache = {}), c
        } catch {
            return {
                width: 0,
                height: 0
            }
        }
    },
    rj = function(t) {
        return {
            top: t.top + window.scrollY - document.documentElement.clientTop,
            left: t.left + window.scrollX - document.documentElement.clientLeft
        }
    };

function Wn(e) {
    "@babel/helpers - typeof";
    return Wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Wn(e)
}

function Qi(e, t) {
    return oj(e) || aj(e, t) || ij(e, t) || nj()
}

function nj() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function ij(e, t) {
    if (e) {
        if (typeof e == "string") return uf(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return uf(e, t)
    }
}

function uf(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function aj(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t === 0) {
                if (Object(r) !== r) return;
                c = !1
            } else
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function oj(e) {
    if (Array.isArray(e)) return e
}

function uj(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function cf(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, sj(n.key), n)
    }
}

function cj(e, t, r) {
    return t && cf(e.prototype, t), r && cf(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function sj(e) {
    var t = lj(e, "string");
    return Wn(t) == "symbol" ? t : t + ""
}

function lj(e, t) {
    if (Wn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t);
        if (Wn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return String(e)
}
var sf = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
    lf = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
    fj = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
    pj = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
    sv = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 96 / 6,
        in: 96,
        Q: 96 / (2.54 * 40),
        px: 1
    },
    hj = Object.keys(sv),
    br = "NaN";

function dj(e, t) {
    return e * sv[t]
}
var Ti = function() {
    function e(t, r) {
        uj(this, e), this.num = t, this.unit = r, this.num = t, this.unit = r, Number.isNaN(t) && (this.unit = ""), r !== "" && !fj.test(r) && (this.num = NaN, this.unit = ""), hj.includes(r) && (this.num = dj(t, r), this.unit = "px")
    }
    return cj(e, [{
        key: "add",
        value: function(r) {
            return this.unit !== r.unit ? new e(NaN, "") : new e(this.num + r.num, this.unit)
        }
    }, {
        key: "subtract",
        value: function(r) {
            return this.unit !== r.unit ? new e(NaN, "") : new e(this.num - r.num, this.unit)
        }
    }, {
        key: "multiply",
        value: function(r) {
            return this.unit !== "" && r.unit !== "" && this.unit !== r.unit ? new e(NaN, "") : new e(this.num * r.num, this.unit || r.unit)
        }
    }, {
        key: "divide",
        value: function(r) {
            return this.unit !== "" && r.unit !== "" && this.unit !== r.unit ? new e(NaN, "") : new e(this.num / r.num, this.unit || r.unit)
        }
    }, {
        key: "toString",
        value: function() {
            return "".concat(this.num).concat(this.unit)
        }
    }, {
        key: "isNaN",
        value: function() {
            return Number.isNaN(this.num)
        }
    }], [{
        key: "parse",
        value: function(r) {
            var n, i = (n = pj.exec(r)) !== null && n !== void 0 ? n : [],
                a = Qi(i, 3),
                o = a[1],
                u = a[2];
            return new e(parseFloat(o), u ? ? "")
        }
    }])
}();

function lv(e) {
    if (e.includes(br)) return br;
    for (var t = e; t.includes("*") || t.includes("/");) {
        var r, n = (r = sf.exec(t)) !== null && r !== void 0 ? r : [],
            i = Qi(n, 4),
            a = i[1],
            o = i[2],
            u = i[3],
            c = Ti.parse(a ? ? ""),
            s = Ti.parse(u ? ? ""),
            f = o === "*" ? c.multiply(s) : c.divide(s);
        if (f.isNaN()) return br;
        t = t.replace(sf, f.toString())
    }
    for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t);) {
        var l, p = (l = lf.exec(t)) !== null && l !== void 0 ? l : [],
            h = Qi(p, 4),
            v = h[1],
            d = h[2],
            y = h[3],
            b = Ti.parse(v ? ? ""),
            x = Ti.parse(y ? ? ""),
            w = d === "+" ? b.add(x) : b.subtract(x);
        if (w.isNaN()) return br;
        t = t.replace(lf, w.toString())
    }
    return t
}
var ff = /\(([^()]*)\)/;

function vj(e) {
    for (var t = e; t.includes("(");) {
        var r = ff.exec(t),
            n = Qi(r, 2),
            i = n[1];
        t = t.replace(ff, lv(i))
    }
    return t
}

function yj(e) {
    var t = e.replace(/\s+/g, "");
    return t = vj(t), t = lv(t), t
}

function mj(e) {
    try {
        return yj(e)
    } catch {
        return br
    }
}

function Ko(e) {
    var t = mj(e.slice(5, -1));
    return t === br ? "" : t
}
var gj = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
    bj = ["dx", "dy", "angle", "className", "breakAll"];

function Nu() {
    return Nu = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Nu.apply(this, arguments)
}

function pf(e, t) {
    if (e == null) return {};
    var r = xj(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function xj(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function hf(e, t) {
    return Sj(e) || Aj(e, t) || Oj(e, t) || wj()
}

function wj() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function Oj(e, t) {
    if (e) {
        if (typeof e == "string") return df(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return df(e, t)
    }
}

function df(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function Aj(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t === 0) {
                if (Object(r) !== r) return;
                c = !1
            } else
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function Sj(e) {
    if (Array.isArray(e)) return e
}
var fv = /[ \f\n\r\t\v\u2028\u2029]+/,
    pv = function(t) {
        var r = t.children,
            n = t.breakAll,
            i = t.style;
        try {
            var a = [];
            Y(r) || (n ? a = r.toString().split("") : a = r.toString().split(fv));
            var o = a.map(function(c) {
                    return {
                        word: c,
                        width: En(c, i).width
                    }
                }),
                u = n ? 0 : En(" ", i).width;
            return {
                wordsWithComputedWidth: o,
                spaceWidth: u
            }
        } catch {
            return null
        }
    },
    Pj = function(t, r, n, i, a) {
        var o = t.maxLines,
            u = t.children,
            c = t.style,
            s = t.breakAll,
            f = R(o),
            l = u,
            p = function() {
                var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
                return C.reduce(function(k, N) {
                    var B = N.word,
                        F = N.width,
                        H = k[k.length - 1];
                    if (H && (i == null || a || H.width + F + n < Number(i))) H.words.push(B), H.width += F + n;
                    else {
                        var G = {
                            words: [B],
                            width: F
                        };
                        k.push(G)
                    }
                    return k
                }, [])
            },
            h = p(r),
            v = function(C) {
                return C.reduce(function(k, N) {
                    return k.width > N.width ? k : N
                })
            };
        if (!f) return h;
        for (var d = "…", y = function(C) {
                var k = l.slice(0, C),
                    N = pv({
                        breakAll: s,
                        style: c,
                        children: k + d
                    }).wordsWithComputedWidth,
                    B = p(N),
                    F = B.length > o || v(B).width > Number(i);
                return [F, B]
            }, b = 0, x = l.length - 1, w = 0, O; b <= x && w <= l.length - 1;) {
            var m = Math.floor((b + x) / 2),
                g = m - 1,
                A = y(g),
                P = hf(A, 2),
                _ = P[0],
                E = P[1],
                $ = y(m),
                T = hf($, 1),
                M = T[0];
            if (!_ && !M && (b = m + 1), _ && M && (x = m - 1), !_ && M) {
                O = E;
                break
            }
            w++
        }
        return O || h
    },
    vf = function(t) {
        var r = Y(t) ? [] : t.toString().split(fv);
        return [{
            words: r
        }]
    },
    _j = function(t) {
        var r = t.width,
            n = t.scaleToFit,
            i = t.children,
            a = t.style,
            o = t.breakAll,
            u = t.maxLines;
        if ((r || n) && !ct.isSsr) {
            var c, s, f = pv({
                breakAll: o,
                children: i,
                style: a
            });
            if (f) {
                var l = f.wordsWithComputedWidth,
                    p = f.spaceWidth;
                c = l, s = p
            } else return vf(i);
            return Pj({
                breakAll: o,
                children: i,
                maxLines: u,
                style: a
            }, c, s, r, n)
        }
        return vf(i)
    },
    yf = "#808080",
    ur = function(t) {
        var r = t.x,
            n = r === void 0 ? 0 : r,
            i = t.y,
            a = i === void 0 ? 0 : i,
            o = t.lineHeight,
            u = o === void 0 ? "1em" : o,
            c = t.capHeight,
            s = c === void 0 ? "0.71em" : c,
            f = t.scaleToFit,
            l = f === void 0 ? !1 : f,
            p = t.textAnchor,
            h = p === void 0 ? "start" : p,
            v = t.verticalAnchor,
            d = v === void 0 ? "end" : v,
            y = t.fill,
            b = y === void 0 ? yf : y,
            x = pf(t, gj),
            w = L.useMemo(function() {
                return _j({
                    breakAll: x.breakAll,
                    children: x.children,
                    maxLines: x.maxLines,
                    scaleToFit: l,
                    style: x.style,
                    width: x.width
                })
            }, [x.breakAll, x.children, x.maxLines, l, x.style, x.width]),
            O = x.dx,
            m = x.dy,
            g = x.angle,
            A = x.className,
            P = x.breakAll,
            _ = pf(x, bj);
        if (!Pe(n) || !Pe(a)) return null;
        var E = n + (R(O) ? O : 0),
            $ = a + (R(m) ? m : 0),
            T;
        switch (d) {
            case "start":
                T = Ko("calc(".concat(s, ")"));
                break;
            case "middle":
                T = Ko("calc(".concat((w.length - 1) / 2, " * -").concat(u, " + (").concat(s, " / 2))"));
                break;
            default:
                T = Ko("calc(".concat(w.length - 1, " * -").concat(u, ")"));
                break
        }
        var M = [];
        if (l) {
            var I = w[0].width,
                C = x.width;
            M.push("scale(".concat((R(C) ? C / I : 1) / I, ")"))
        }
        return g && M.push("rotate(".concat(g, ", ").concat(E, ", ").concat($, ")")), M.length && (_.transform = M.join(" ")), S.createElement("text", Nu({}, q(_, !0), {
            x: E,
            y: $,
            className: J("recharts-text", A),
            textAnchor: h,
            fill: b.includes("url") ? yf : b
        }), w.map(function(k, N) {
            var B = k.words.join(P ? "" : " ");
            return S.createElement("tspan", {
                x: E,
                dy: N === 0 ? T : u,
                key: "".concat(B, "-").concat(N)
            }, B)
        }))
    };

function Dt(e, t) {
    return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN
}

function $j(e, t) {
    return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN
}

function cs(e) {
    let t, r, n;
    e.length !== 2 ? (t = Dt, r = (u, c) => Dt(e(u), c), n = (u, c) => e(u) - c) : (t = e === Dt || e === $j ? e : Tj, r = e, n = e);

    function i(u, c, s = 0, f = u.length) {
        if (s < f) {
            if (t(c, c) !== 0) return f;
            do {
                const l = s + f >>> 1;
                r(u[l], c) < 0 ? s = l + 1 : f = l
            } while (s < f)
        }
        return s
    }

    function a(u, c, s = 0, f = u.length) {
        if (s < f) {
            if (t(c, c) !== 0) return f;
            do {
                const l = s + f >>> 1;
                r(u[l], c) <= 0 ? s = l + 1 : f = l
            } while (s < f)
        }
        return s
    }

    function o(u, c, s = 0, f = u.length) {
        const l = i(u, c, s, f - 1);
        return l > s && n(u[l - 1], c) > -n(u[l], c) ? l - 1 : l
    }
    return {
        left: i,
        center: o,
        right: a
    }
}

function Tj() {
    return 0
}

function hv(e) {
    return e === null ? NaN : +e
}

function* Ej(e, t) {
    for (let r of e) r != null && (r = +r) >= r && (yield r)
}
const jj = cs(Dt),
    gi = jj.right;
cs(hv).center;
class mf extends Map {
    constructor(t, r = Ij) {
        if (super(), Object.defineProperties(this, {
                _intern: {
                    value: new Map
                },
                _key: {
                    value: r
                }
            }), t != null)
            for (const [n, i] of t) this.set(n, i)
    }
    get(t) {
        return super.get(gf(this, t))
    }
    has(t) {
        return super.has(gf(this, t))
    }
    set(t, r) {
        return super.set(Mj(this, t), r)
    }
    delete(t) {
        return super.delete(Cj(this, t))
    }
}

function gf({
    _intern: e,
    _key: t
}, r) {
    const n = t(r);
    return e.has(n) ? e.get(n) : r
}

function Mj({
    _intern: e,
    _key: t
}, r) {
    const n = t(r);
    return e.has(n) ? e.get(n) : (e.set(n, r), r)
}

function Cj({
    _intern: e,
    _key: t
}, r) {
    const n = t(r);
    return e.has(n) && (r = e.get(n), e.delete(n)), r
}

function Ij(e) {
    return e !== null && typeof e == "object" ? e.valueOf() : e
}

function kj(e = Dt) {
    if (e === Dt) return dv;
    if (typeof e != "function") throw new TypeError("compare is not a function");
    return (t, r) => {
        const n = e(t, r);
        return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0)
    }
}

function dv(e, t) {
    return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0)
}
const Nj = Math.sqrt(50),
    Dj = Math.sqrt(10),
    Rj = Math.sqrt(2);

function ea(e, t, r) {
    const n = (t - e) / Math.max(0, r),
        i = Math.floor(Math.log10(n)),
        a = n / Math.pow(10, i),
        o = a >= Nj ? 10 : a >= Dj ? 5 : a >= Rj ? 2 : 1;
    let u, c, s;
    return i < 0 ? (s = Math.pow(10, -i) / o, u = Math.round(e * s), c = Math.round(t * s), u / s < e && ++u, c / s > t && --c, s = -s) : (s = Math.pow(10, i) * o, u = Math.round(e / s), c = Math.round(t / s), u * s < e && ++u, c * s > t && --c), c < u && .5 <= r && r < 2 ? ea(e, t, r * 2) : [u, c, s]
}

function Du(e, t, r) {
    if (t = +t, e = +e, r = +r, !(r > 0)) return [];
    if (e === t) return [e];
    const n = t < e,
        [i, a, o] = n ? ea(t, e, r) : ea(e, t, r);
    if (!(a >= i)) return [];
    const u = a - i + 1,
        c = new Array(u);
    if (n)
        if (o < 0)
            for (let s = 0; s < u; ++s) c[s] = (a - s) / -o;
        else
            for (let s = 0; s < u; ++s) c[s] = (a - s) * o;
    else if (o < 0)
        for (let s = 0; s < u; ++s) c[s] = (i + s) / -o;
    else
        for (let s = 0; s < u; ++s) c[s] = (i + s) * o;
    return c
}

function Ru(e, t, r) {
    return t = +t, e = +e, r = +r, ea(e, t, r)[2]
}

function Lu(e, t, r) {
    t = +t, e = +e, r = +r;
    const n = t < e,
        i = n ? Ru(t, e, r) : Ru(e, t, r);
    return (n ? -1 : 1) * (i < 0 ? 1 / -i : i)
}

function bf(e, t) {
    let r;
    for (const n of e) n != null && (r < n || r === void 0 && n >= n) && (r = n);
    return r
}

function xf(e, t) {
    let r;
    for (const n of e) n != null && (r > n || r === void 0 && n >= n) && (r = n);
    return r
}

function vv(e, t, r = 0, n = 1 / 0, i) {
    if (t = Math.floor(t), r = Math.floor(Math.max(0, r)), n = Math.floor(Math.min(e.length - 1, n)), !(r <= t && t <= n)) return e;
    for (i = i === void 0 ? dv : kj(i); n > r;) {
        if (n - r > 600) {
            const c = n - r + 1,
                s = t - r + 1,
                f = Math.log(c),
                l = .5 * Math.exp(2 * f / 3),
                p = .5 * Math.sqrt(f * l * (c - l) / c) * (s - c / 2 < 0 ? -1 : 1),
                h = Math.max(r, Math.floor(t - s * l / c + p)),
                v = Math.min(n, Math.floor(t + (c - s) * l / c + p));
            vv(e, t, h, v, i)
        }
        const a = e[t];
        let o = r,
            u = n;
        for (xn(e, r, t), i(e[n], a) > 0 && xn(e, r, n); o < u;) {
            for (xn(e, o, u), ++o, --u; i(e[o], a) < 0;) ++o;
            for (; i(e[u], a) > 0;) --u
        }
        i(e[r], a) === 0 ? xn(e, r, u) : (++u, xn(e, u, n)), u <= t && (r = u + 1), t <= u && (n = u - 1)
    }
    return e
}

function xn(e, t, r) {
    const n = e[t];
    e[t] = e[r], e[r] = n
}

function Lj(e, t, r) {
    if (e = Float64Array.from(Ej(e)), !(!(n = e.length) || isNaN(t = +t))) {
        if (t <= 0 || n < 2) return xf(e);
        if (t >= 1) return bf(e);
        var n, i = (n - 1) * t,
            a = Math.floor(i),
            o = bf(vv(e, a).subarray(0, a + 1)),
            u = xf(e.subarray(a + 1));
        return o + (u - o) * (i - a)
    }
}

function Bj(e, t, r = hv) {
    if (!(!(n = e.length) || isNaN(t = +t))) {
        if (t <= 0 || n < 2) return +r(e[0], 0, e);
        if (t >= 1) return +r(e[n - 1], n - 1, e);
        var n, i = (n - 1) * t,
            a = Math.floor(i),
            o = +r(e[a], a, e),
            u = +r(e[a + 1], a + 1, e);
        return o + (u - o) * (i - a)
    }
}

function Fj(e, t, r) {
    e = +e, t = +t, r = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +r;
    for (var n = -1, i = Math.max(0, Math.ceil((t - e) / r)) | 0, a = new Array(i); ++n < i;) a[n] = e + n * r;
    return a
}

function et(e, t) {
    switch (arguments.length) {
        case 0:
            break;
        case 1:
            this.range(e);
            break;
        default:
            this.range(t).domain(e);
            break
    }
    return this
}

function Et(e, t) {
    switch (arguments.length) {
        case 0:
            break;
        case 1:
            {
                typeof e == "function" ? this.interpolator(e) : this.range(e);
                break
            }
        default:
            {
                this.domain(e),
                typeof t == "function" ? this.interpolator(t) : this.range(t);
                break
            }
    }
    return this
}
const Bu = Symbol("implicit");

function ss() {
    var e = new mf,
        t = [],
        r = [],
        n = Bu;

    function i(a) {
        let o = e.get(a);
        if (o === void 0) {
            if (n !== Bu) return n;
            e.set(a, o = t.push(a) - 1)
        }
        return r[o % r.length]
    }
    return i.domain = function(a) {
        if (!arguments.length) return t.slice();
        t = [], e = new mf;
        for (const o of a) e.has(o) || e.set(o, t.push(o) - 1);
        return i
    }, i.range = function(a) {
        return arguments.length ? (r = Array.from(a), i) : r.slice()
    }, i.unknown = function(a) {
        return arguments.length ? (n = a, i) : n
    }, i.copy = function() {
        return ss(t, r).unknown(n)
    }, et.apply(i, arguments), i
}

function zn() {
    var e = ss().unknown(void 0),
        t = e.domain,
        r = e.range,
        n = 0,
        i = 1,
        a, o, u = !1,
        c = 0,
        s = 0,
        f = .5;
    delete e.unknown;

    function l() {
        var p = t().length,
            h = i < n,
            v = h ? i : n,
            d = h ? n : i;
        a = (d - v) / Math.max(1, p - c + s * 2), u && (a = Math.floor(a)), v += (d - v - a * (p - c)) * f, o = a * (1 - c), u && (v = Math.round(v), o = Math.round(o));
        var y = Fj(p).map(function(b) {
            return v + a * b
        });
        return r(h ? y.reverse() : y)
    }
    return e.domain = function(p) {
        return arguments.length ? (t(p), l()) : t()
    }, e.range = function(p) {
        return arguments.length ? ([n, i] = p, n = +n, i = +i, l()) : [n, i]
    }, e.rangeRound = function(p) {
        return [n, i] = p, n = +n, i = +i, u = !0, l()
    }, e.bandwidth = function() {
        return o
    }, e.step = function() {
        return a
    }, e.round = function(p) {
        return arguments.length ? (u = !!p, l()) : u
    }, e.padding = function(p) {
        return arguments.length ? (c = Math.min(1, s = +p), l()) : c
    }, e.paddingInner = function(p) {
        return arguments.length ? (c = Math.min(1, p), l()) : c
    }, e.paddingOuter = function(p) {
        return arguments.length ? (s = +p, l()) : s
    }, e.align = function(p) {
        return arguments.length ? (f = Math.max(0, Math.min(1, p)), l()) : f
    }, e.copy = function() {
        return zn(t(), [n, i]).round(u).paddingInner(c).paddingOuter(s).align(f)
    }, et.apply(l(), arguments)
}

function yv(e) {
    var t = e.copy;
    return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
        return yv(t())
    }, e
}

function jn() {
    return yv(zn.apply(null, arguments).paddingInner(1))
}

function ls(e, t, r) {
    e.prototype = t.prototype = r, r.constructor = e
}

function mv(e, t) {
    var r = Object.create(e.prototype);
    for (var n in t) r[n] = t[n];
    return r
}

function bi() {}
var Un = .7,
    ta = 1 / Un,
    _r = "\\s*([+-]?\\d+)\\s*",
    Hn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    st = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    Wj = /^#([0-9a-f]{3,8})$/,
    zj = new RegExp(`^rgb\\(${_r},${_r},${_r}\\)$`),
    Uj = new RegExp(`^rgb\\(${st},${st},${st}\\)$`),
    Hj = new RegExp(`^rgba\\(${_r},${_r},${_r},${Hn}\\)$`),
    qj = new RegExp(`^rgba\\(${st},${st},${st},${Hn}\\)$`),
    Kj = new RegExp(`^hsl\\(${Hn},${st},${st}\\)$`),
    Gj = new RegExp(`^hsla\\(${Hn},${st},${st},${Hn}\\)$`),
    wf = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
    };
ls(bi, qn, {
    copy(e) {
        return Object.assign(new this.constructor, this, e)
    },
    displayable() {
        return this.rgb().displayable()
    },
    hex: Of,
    formatHex: Of,
    formatHex8: Vj,
    formatHsl: Xj,
    formatRgb: Af,
    toString: Af
});

function Of() {
    return this.rgb().formatHex()
}

function Vj() {
    return this.rgb().formatHex8()
}

function Xj() {
    return gv(this).formatHsl()
}

function Af() {
    return this.rgb().formatRgb()
}

function qn(e) {
    var t, r;
    return e = (e + "").trim().toLowerCase(), (t = Wj.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Sf(t) : r === 3 ? new Be(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? Ei(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? Ei(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = zj.exec(e)) ? new Be(t[1], t[2], t[3], 1) : (t = Uj.exec(e)) ? new Be(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Hj.exec(e)) ? Ei(t[1], t[2], t[3], t[4]) : (t = qj.exec(e)) ? Ei(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Kj.exec(e)) ? $f(t[1], t[2] / 100, t[3] / 100, 1) : (t = Gj.exec(e)) ? $f(t[1], t[2] / 100, t[3] / 100, t[4]) : wf.hasOwnProperty(e) ? Sf(wf[e]) : e === "transparent" ? new Be(NaN, NaN, NaN, 0) : null
}

function Sf(e) {
    return new Be(e >> 16 & 255, e >> 8 & 255, e & 255, 1)
}

function Ei(e, t, r, n) {
    return n <= 0 && (e = t = r = NaN), new Be(e, t, r, n)
}

function Yj(e) {
    return e instanceof bi || (e = qn(e)), e ? (e = e.rgb(), new Be(e.r, e.g, e.b, e.opacity)) : new Be
}

function Fu(e, t, r, n) {
    return arguments.length === 1 ? Yj(e) : new Be(e, t, r, n ? ? 1)
}

function Be(e, t, r, n) {
    this.r = +e, this.g = +t, this.b = +r, this.opacity = +n
}
ls(Be, Fu, mv(bi, {
    brighter(e) {
        return e = e == null ? ta : Math.pow(ta, e), new Be(this.r * e, this.g * e, this.b * e, this.opacity)
    },
    darker(e) {
        return e = e == null ? Un : Math.pow(Un, e), new Be(this.r * e, this.g * e, this.b * e, this.opacity)
    },
    rgb() {
        return this
    },
    clamp() {
        return new Be(nr(this.r), nr(this.g), nr(this.b), ra(this.opacity))
    },
    displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
    },
    hex: Pf,
    formatHex: Pf,
    formatHex8: Zj,
    formatRgb: _f,
    toString: _f
}));

function Pf() {
    return `#${Qt(this.r)}${Qt(this.g)}${Qt(this.b)}`
}

function Zj() {
    return `#${Qt(this.r)}${Qt(this.g)}${Qt(this.b)}${Qt((isNaN(this.opacity)?1:this.opacity)*255)}`
}

function _f() {
    const e = ra(this.opacity);
    return `${e===1?"rgb(":"rgba("}${nr(this.r)}, ${nr(this.g)}, ${nr(this.b)}${e===1?")":`, ${e})`}`
}

function ra(e) {
    return isNaN(e) ? 1 : Math.max(0, Math.min(1, e))
}

function nr(e) {
    return Math.max(0, Math.min(255, Math.round(e) || 0))
}

function Qt(e) {
    return e = nr(e), (e < 16 ? "0" : "") + e.toString(16)
}

function $f(e, t, r, n) {
    return n <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new nt(e, t, r, n)
}

function gv(e) {
    if (e instanceof nt) return new nt(e.h, e.s, e.l, e.opacity);
    if (e instanceof bi || (e = qn(e)), !e) return new nt;
    if (e instanceof nt) return e;
    e = e.rgb();
    var t = e.r / 255,
        r = e.g / 255,
        n = e.b / 255,
        i = Math.min(t, r, n),
        a = Math.max(t, r, n),
        o = NaN,
        u = a - i,
        c = (a + i) / 2;
    return u ? (t === a ? o = (r - n) / u + (r < n) * 6 : r === a ? o = (n - t) / u + 2 : o = (t - r) / u + 4, u /= c < .5 ? a + i : 2 - a - i, o *= 60) : u = c > 0 && c < 1 ? 0 : o, new nt(o, u, c, e.opacity)
}

function Jj(e, t, r, n) {
    return arguments.length === 1 ? gv(e) : new nt(e, t, r, n ? ? 1)
}

function nt(e, t, r, n) {
    this.h = +e, this.s = +t, this.l = +r, this.opacity = +n
}
ls(nt, Jj, mv(bi, {
    brighter(e) {
        return e = e == null ? ta : Math.pow(ta, e), new nt(this.h, this.s, this.l * e, this.opacity)
    },
    darker(e) {
        return e = e == null ? Un : Math.pow(Un, e), new nt(this.h, this.s, this.l * e, this.opacity)
    },
    rgb() {
        var e = this.h % 360 + (this.h < 0) * 360,
            t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
            r = this.l,
            n = r + (r < .5 ? r : 1 - r) * t,
            i = 2 * r - n;
        return new Be(Go(e >= 240 ? e - 240 : e + 120, i, n), Go(e, i, n), Go(e < 120 ? e + 240 : e - 120, i, n), this.opacity)
    },
    clamp() {
        return new nt(Tf(this.h), ji(this.s), ji(this.l), ra(this.opacity))
    },
    displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
    },
    formatHsl() {
        const e = ra(this.opacity);
        return `${e===1?"hsl(":"hsla("}${Tf(this.h)}, ${ji(this.s)*100}%, ${ji(this.l)*100}%${e===1?")":`, ${e})`}`
    }
}));

function Tf(e) {
    return e = (e || 0) % 360, e < 0 ? e + 360 : e
}

function ji(e) {
    return Math.max(0, Math.min(1, e || 0))
}

function Go(e, t, r) {
    return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255
}
const fs = e => () => e;

function Qj(e, t) {
    return function(r) {
        return e + r * t
    }
}

function eM(e, t, r) {
    return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r,
        function(n) {
            return Math.pow(e + n * t, r)
        }
}

function tM(e) {
    return (e = +e) == 1 ? bv : function(t, r) {
        return r - t ? eM(t, r, e) : fs(isNaN(t) ? r : t)
    }
}

function bv(e, t) {
    var r = t - e;
    return r ? Qj(e, r) : fs(isNaN(e) ? t : e)
}
const Ef = function e(t) {
    var r = tM(t);

    function n(i, a) {
        var o = r((i = Fu(i)).r, (a = Fu(a)).r),
            u = r(i.g, a.g),
            c = r(i.b, a.b),
            s = bv(i.opacity, a.opacity);
        return function(f) {
            return i.r = o(f), i.g = u(f), i.b = c(f), i.opacity = s(f), i + ""
        }
    }
    return n.gamma = e, n
}(1);

function rM(e, t) {
    t || (t = []);
    var r = e ? Math.min(t.length, e.length) : 0,
        n = t.slice(),
        i;
    return function(a) {
        for (i = 0; i < r; ++i) n[i] = e[i] * (1 - a) + t[i] * a;
        return n
    }
}

function nM(e) {
    return ArrayBuffer.isView(e) && !(e instanceof DataView)
}

function iM(e, t) {
    var r = t ? t.length : 0,
        n = e ? Math.min(r, e.length) : 0,
        i = new Array(n),
        a = new Array(r),
        o;
    for (o = 0; o < n; ++o) i[o] = pn(e[o], t[o]);
    for (; o < r; ++o) a[o] = t[o];
    return function(u) {
        for (o = 0; o < n; ++o) a[o] = i[o](u);
        return a
    }
}

function aM(e, t) {
    var r = new Date;
    return e = +e, t = +t,
        function(n) {
            return r.setTime(e * (1 - n) + t * n), r
        }
}

function na(e, t) {
    return e = +e, t = +t,
        function(r) {
            return e * (1 - r) + t * r
        }
}

function oM(e, t) {
    var r = {},
        n = {},
        i;
    (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
    for (i in t) i in e ? r[i] = pn(e[i], t[i]) : n[i] = t[i];
    return function(a) {
        for (i in r) n[i] = r[i](a);
        return n
    }
}
var Wu = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    Vo = new RegExp(Wu.source, "g");

function uM(e) {
    return function() {
        return e
    }
}

function cM(e) {
    return function(t) {
        return e(t) + ""
    }
}

function sM(e, t) {
    var r = Wu.lastIndex = Vo.lastIndex = 0,
        n, i, a, o = -1,
        u = [],
        c = [];
    for (e = e + "", t = t + "";
        (n = Wu.exec(e)) && (i = Vo.exec(t));)(a = i.index) > r && (a = t.slice(r, a), u[o] ? u[o] += a : u[++o] = a), (n = n[0]) === (i = i[0]) ? u[o] ? u[o] += i : u[++o] = i : (u[++o] = null, c.push({
        i: o,
        x: na(n, i)
    })), r = Vo.lastIndex;
    return r < t.length && (a = t.slice(r), u[o] ? u[o] += a : u[++o] = a), u.length < 2 ? c[0] ? cM(c[0].x) : uM(t) : (t = c.length, function(s) {
        for (var f = 0, l; f < t; ++f) u[(l = c[f]).i] = l.x(s);
        return u.join("")
    })
}

function pn(e, t) {
    var r = typeof t,
        n;
    return t == null || r === "boolean" ? fs(t) : (r === "number" ? na : r === "string" ? (n = qn(t)) ? (t = n, Ef) : sM : t instanceof qn ? Ef : t instanceof Date ? aM : nM(t) ? rM : Array.isArray(t) ? iM : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? oM : na)(e, t)
}

function ps(e, t) {
    return e = +e, t = +t,
        function(r) {
            return Math.round(e * (1 - r) + t * r)
        }
}

function lM(e, t) {
    t === void 0 && (t = e, e = pn);
    for (var r = 0, n = t.length - 1, i = t[0], a = new Array(n < 0 ? 0 : n); r < n;) a[r] = e(i, i = t[++r]);
    return function(o) {
        var u = Math.max(0, Math.min(n - 1, Math.floor(o *= n)));
        return a[u](o - u)
    }
}

function fM(e) {
    return function() {
        return e
    }
}

function ia(e) {
    return +e
}
var jf = [0, 1];

function Ne(e) {
    return e
}

function zu(e, t) {
    return (t -= e = +e) ? function(r) {
        return (r - e) / t
    } : fM(isNaN(t) ? NaN : .5)
}

function pM(e, t) {
    var r;
    return e > t && (r = e, e = t, t = r),
        function(n) {
            return Math.max(e, Math.min(t, n))
        }
}

function hM(e, t, r) {
    var n = e[0],
        i = e[1],
        a = t[0],
        o = t[1];
    return i < n ? (n = zu(i, n), a = r(o, a)) : (n = zu(n, i), a = r(a, o)),
        function(u) {
            return a(n(u))
        }
}

function dM(e, t, r) {
    var n = Math.min(e.length, t.length) - 1,
        i = new Array(n),
        a = new Array(n),
        o = -1;
    for (e[n] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < n;) i[o] = zu(e[o], e[o + 1]), a[o] = r(t[o], t[o + 1]);
    return function(u) {
        var c = gi(e, u, 1, n) - 1;
        return a[c](i[c](u))
    }
}

function xi(e, t) {
    return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())
}

function uo() {
    var e = jf,
        t = jf,
        r = pn,
        n, i, a, o = Ne,
        u, c, s;

    function f() {
        var p = Math.min(e.length, t.length);
        return o !== Ne && (o = pM(e[0], e[p - 1])), u = p > 2 ? dM : hM, c = s = null, l
    }

    function l(p) {
        return p == null || isNaN(p = +p) ? a : (c || (c = u(e.map(n), t, r)))(n(o(p)))
    }
    return l.invert = function(p) {
            return o(i((s || (s = u(t, e.map(n), na)))(p)))
        }, l.domain = function(p) {
            return arguments.length ? (e = Array.from(p, ia), f()) : e.slice()
        }, l.range = function(p) {
            return arguments.length ? (t = Array.from(p), f()) : t.slice()
        }, l.rangeRound = function(p) {
            return t = Array.from(p), r = ps, f()
        }, l.clamp = function(p) {
            return arguments.length ? (o = p ? !0 : Ne, f()) : o !== Ne
        }, l.interpolate = function(p) {
            return arguments.length ? (r = p, f()) : r
        }, l.unknown = function(p) {
            return arguments.length ? (a = p, l) : a
        },
        function(p, h) {
            return n = p, i = h, f()
        }
}

function hs() {
    return uo()(Ne, Ne)
}

function vM(e) {
    return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10)
}

function aa(e, t) {
    if ((r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e")) < 0) return null;
    var r, n = e.slice(0, r);
    return [n.length > 1 ? n[0] + n.slice(2) : n, +e.slice(r + 1)]
}

function kr(e) {
    return e = aa(Math.abs(e)), e ? e[1] : NaN
}

function yM(e, t) {
    return function(r, n) {
        for (var i = r.length, a = [], o = 0, u = e[0], c = 0; i > 0 && u > 0 && (c + u + 1 > n && (u = Math.max(1, n - c)), a.push(r.substring(i -= u, i + u)), !((c += u + 1) > n));) u = e[o = (o + 1) % e.length];
        return a.reverse().join(t)
    }
}

function mM(e) {
    return function(t) {
        return t.replace(/[0-9]/g, function(r) {
            return e[+r]
        })
    }
}
var gM = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

function Kn(e) {
    if (!(t = gM.exec(e))) throw new Error("invalid format: " + e);
    var t;
    return new ds({
        fill: t[1],
        align: t[2],
        sign: t[3],
        symbol: t[4],
        zero: t[5],
        width: t[6],
        comma: t[7],
        precision: t[8] && t[8].slice(1),
        trim: t[9],
        type: t[10]
    })
}
Kn.prototype = ds.prototype;

function ds(e) {
    this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + ""
}
ds.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type
};

function bM(e) {
    e: for (var t = e.length, r = 1, n = -1, i; r < t; ++r) switch (e[r]) {
        case ".":
            n = i = r;
            break;
        case "0":
            n === 0 && (n = r), i = r;
            break;
        default:
            if (!+e[r]) break e;
            n > 0 && (n = 0);
            break
    }
    return n > 0 ? e.slice(0, n) + e.slice(i + 1) : e
}
var xv;

function xM(e, t) {
    var r = aa(e, t);
    if (!r) return e + "";
    var n = r[0],
        i = r[1],
        a = i - (xv = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1,
        o = n.length;
    return a === o ? n : a > o ? n + new Array(a - o + 1).join("0") : a > 0 ? n.slice(0, a) + "." + n.slice(a) : "0." + new Array(1 - a).join("0") + aa(e, Math.max(0, t + a - 1))[0]
}

function Mf(e, t) {
    var r = aa(e, t);
    if (!r) return e + "";
    var n = r[0],
        i = r[1];
    return i < 0 ? "0." + new Array(-i).join("0") + n : n.length > i + 1 ? n.slice(0, i + 1) + "." + n.slice(i + 1) : n + new Array(i - n.length + 2).join("0")
}
const Cf = {
    "%": (e, t) => (e * 100).toFixed(t),
    b: e => Math.round(e).toString(2),
    c: e => e + "",
    d: vM,
    e: (e, t) => e.toExponential(t),
    f: (e, t) => e.toFixed(t),
    g: (e, t) => e.toPrecision(t),
    o: e => Math.round(e).toString(8),
    p: (e, t) => Mf(e * 100, t),
    r: Mf,
    s: xM,
    X: e => Math.round(e).toString(16).toUpperCase(),
    x: e => Math.round(e).toString(16)
};

function If(e) {
    return e
}
var kf = Array.prototype.map,
    Nf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

function wM(e) {
    var t = e.grouping === void 0 || e.thousands === void 0 ? If : yM(kf.call(e.grouping, Number), e.thousands + ""),
        r = e.currency === void 0 ? "" : e.currency[0] + "",
        n = e.currency === void 0 ? "" : e.currency[1] + "",
        i = e.decimal === void 0 ? "." : e.decimal + "",
        a = e.numerals === void 0 ? If : mM(kf.call(e.numerals, String)),
        o = e.percent === void 0 ? "%" : e.percent + "",
        u = e.minus === void 0 ? "−" : e.minus + "",
        c = e.nan === void 0 ? "NaN" : e.nan + "";

    function s(l) {
        l = Kn(l);
        var p = l.fill,
            h = l.align,
            v = l.sign,
            d = l.symbol,
            y = l.zero,
            b = l.width,
            x = l.comma,
            w = l.precision,
            O = l.trim,
            m = l.type;
        m === "n" ? (x = !0, m = "g") : Cf[m] || (w === void 0 && (w = 12), O = !0, m = "g"), (y || p === "0" && h === "=") && (y = !0, p = "0", h = "=");
        var g = d === "$" ? r : d === "#" && /[boxX]/.test(m) ? "0" + m.toLowerCase() : "",
            A = d === "$" ? n : /[%p]/.test(m) ? o : "",
            P = Cf[m],
            _ = /[defgprs%]/.test(m);
        w = w === void 0 ? 6 : /[gprs]/.test(m) ? Math.max(1, Math.min(21, w)) : Math.max(0, Math.min(20, w));

        function E($) {
            var T = g,
                M = A,
                I, C, k;
            if (m === "c") M = P($) + M, $ = "";
            else {
                $ = +$;
                var N = $ < 0 || 1 / $ < 0;
                if ($ = isNaN($) ? c : P(Math.abs($), w), O && ($ = bM($)), N && +$ == 0 && v !== "+" && (N = !1), T = (N ? v === "(" ? v : u : v === "-" || v === "(" ? "" : v) + T, M = (m === "s" ? Nf[8 + xv / 3] : "") + M + (N && v === "(" ? ")" : ""), _) {
                    for (I = -1, C = $.length; ++I < C;)
                        if (k = $.charCodeAt(I), 48 > k || k > 57) {
                            M = (k === 46 ? i + $.slice(I + 1) : $.slice(I)) + M, $ = $.slice(0, I);
                            break
                        }
                }
            }
            x && !y && ($ = t($, 1 / 0));
            var B = T.length + $.length + M.length,
                F = B < b ? new Array(b - B + 1).join(p) : "";
            switch (x && y && ($ = t(F + $, F.length ? b - M.length : 1 / 0), F = ""), h) {
                case "<":
                    $ = T + $ + M + F;
                    break;
                case "=":
                    $ = T + F + $ + M;
                    break;
                case "^":
                    $ = F.slice(0, B = F.length >> 1) + T + $ + M + F.slice(B);
                    break;
                default:
                    $ = F + T + $ + M;
                    break
            }
            return a($)
        }
        return E.toString = function() {
            return l + ""
        }, E
    }

    function f(l, p) {
        var h = s((l = Kn(l), l.type = "f", l)),
            v = Math.max(-8, Math.min(8, Math.floor(kr(p) / 3))) * 3,
            d = Math.pow(10, -v),
            y = Nf[8 + v / 3];
        return function(b) {
            return h(d * b) + y
        }
    }
    return {
        format: s,
        formatPrefix: f
    }
}
var Mi, vs, wv;
OM({
    thousands: ",",
    grouping: [3],
    currency: ["$", ""]
});

function OM(e) {
    return Mi = wM(e), vs = Mi.format, wv = Mi.formatPrefix, Mi
}

function AM(e) {
    return Math.max(0, -kr(Math.abs(e)))
}

function SM(e, t) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(kr(t) / 3))) * 3 - kr(Math.abs(e)))
}

function PM(e, t) {
    return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, kr(t) - kr(e)) + 1
}

function Ov(e, t, r, n) {
    var i = Lu(e, t, r),
        a;
    switch (n = Kn(n ? ? ",f"), n.type) {
        case "s":
            {
                var o = Math.max(Math.abs(e), Math.abs(t));
                return n.precision == null && !isNaN(a = SM(i, o)) && (n.precision = a),
                wv(n, o)
            }
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
            {
                n.precision == null && !isNaN(a = PM(i, Math.max(Math.abs(e), Math.abs(t)))) && (n.precision = a - (n.type === "e"));
                break
            }
        case "f":
        case "%":
            {
                n.precision == null && !isNaN(a = AM(i)) && (n.precision = a - (n.type === "%") * 2);
                break
            }
    }
    return vs(n)
}

function Lt(e) {
    var t = e.domain;
    return e.ticks = function(r) {
        var n = t();
        return Du(n[0], n[n.length - 1], r ? ? 10)
    }, e.tickFormat = function(r, n) {
        var i = t();
        return Ov(i[0], i[i.length - 1], r ? ? 10, n)
    }, e.nice = function(r) {
        r == null && (r = 10);
        var n = t(),
            i = 0,
            a = n.length - 1,
            o = n[i],
            u = n[a],
            c, s, f = 10;
        for (u < o && (s = o, o = u, u = s, s = i, i = a, a = s); f-- > 0;) {
            if (s = Ru(o, u, r), s === c) return n[i] = o, n[a] = u, t(n);
            if (s > 0) o = Math.floor(o / s) * s, u = Math.ceil(u / s) * s;
            else if (s < 0) o = Math.ceil(o * s) / s, u = Math.floor(u * s) / s;
            else break;
            c = s
        }
        return e
    }, e
}

function oa() {
    var e = hs();
    return e.copy = function() {
        return xi(e, oa())
    }, et.apply(e, arguments), Lt(e)
}

function Av(e) {
    var t;

    function r(n) {
        return n == null || isNaN(n = +n) ? t : n
    }
    return r.invert = r, r.domain = r.range = function(n) {
        return arguments.length ? (e = Array.from(n, ia), r) : e.slice()
    }, r.unknown = function(n) {
        return arguments.length ? (t = n, r) : t
    }, r.copy = function() {
        return Av(e).unknown(t)
    }, e = arguments.length ? Array.from(e, ia) : [0, 1], Lt(r)
}

function Sv(e, t) {
    e = e.slice();
    var r = 0,
        n = e.length - 1,
        i = e[r],
        a = e[n],
        o;
    return a < i && (o = r, r = n, n = o, o = i, i = a, a = o), e[r] = t.floor(i), e[n] = t.ceil(a), e
}

function Df(e) {
    return Math.log(e)
}

function Rf(e) {
    return Math.exp(e)
}

function _M(e) {
    return -Math.log(-e)
}

function $M(e) {
    return -Math.exp(-e)
}

function TM(e) {
    return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e
}

function EM(e) {
    return e === 10 ? TM : e === Math.E ? Math.exp : t => Math.pow(e, t)
}

function jM(e) {
    return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), t => Math.log(t) / e)
}

function Lf(e) {
    return (t, r) => -e(-t, r)
}

function ys(e) {
    const t = e(Df, Rf),
        r = t.domain;
    let n = 10,
        i, a;

    function o() {
        return i = jM(n), a = EM(n), r()[0] < 0 ? (i = Lf(i), a = Lf(a), e(_M, $M)) : e(Df, Rf), t
    }
    return t.base = function(u) {
        return arguments.length ? (n = +u, o()) : n
    }, t.domain = function(u) {
        return arguments.length ? (r(u), o()) : r()
    }, t.ticks = u => {
        const c = r();
        let s = c[0],
            f = c[c.length - 1];
        const l = f < s;
        l && ([s, f] = [f, s]);
        let p = i(s),
            h = i(f),
            v, d;
        const y = u == null ? 10 : +u;
        let b = [];
        if (!(n % 1) && h - p < y) {
            if (p = Math.floor(p), h = Math.ceil(h), s > 0) {
                for (; p <= h; ++p)
                    for (v = 1; v < n; ++v)
                        if (d = p < 0 ? v / a(-p) : v * a(p), !(d < s)) {
                            if (d > f) break;
                            b.push(d)
                        }
            } else
                for (; p <= h; ++p)
                    for (v = n - 1; v >= 1; --v)
                        if (d = p > 0 ? v / a(-p) : v * a(p), !(d < s)) {
                            if (d > f) break;
                            b.push(d)
                        }
            b.length * 2 < y && (b = Du(s, f, y))
        } else b = Du(p, h, Math.min(h - p, y)).map(a);
        return l ? b.reverse() : b
    }, t.tickFormat = (u, c) => {
        if (u == null && (u = 10), c == null && (c = n === 10 ? "s" : ","), typeof c != "function" && (!(n % 1) && (c = Kn(c)).precision == null && (c.trim = !0), c = vs(c)), u === 1 / 0) return c;
        const s = Math.max(1, n * u / t.ticks().length);
        return f => {
            let l = f / a(Math.round(i(f)));
            return l * n < n - .5 && (l *= n), l <= s ? c(f) : ""
        }
    }, t.nice = () => r(Sv(r(), {
        floor: u => a(Math.floor(i(u))),
        ceil: u => a(Math.ceil(i(u)))
    })), t
}

function Pv() {
    const e = ys(uo()).domain([1, 10]);
    return e.copy = () => xi(e, Pv()).base(e.base()), et.apply(e, arguments), e
}

function Bf(e) {
    return function(t) {
        return Math.sign(t) * Math.log1p(Math.abs(t / e))
    }
}

function Ff(e) {
    return function(t) {
        return Math.sign(t) * Math.expm1(Math.abs(t)) * e
    }
}

function ms(e) {
    var t = 1,
        r = e(Bf(t), Ff(t));
    return r.constant = function(n) {
        return arguments.length ? e(Bf(t = +n), Ff(t)) : t
    }, Lt(r)
}

function _v() {
    var e = ms(uo());
    return e.copy = function() {
        return xi(e, _v()).constant(e.constant())
    }, et.apply(e, arguments)
}

function Wf(e) {
    return function(t) {
        return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e)
    }
}

function MM(e) {
    return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e)
}

function CM(e) {
    return e < 0 ? -e * e : e * e
}

function gs(e) {
    var t = e(Ne, Ne),
        r = 1;

    function n() {
        return r === 1 ? e(Ne, Ne) : r === .5 ? e(MM, CM) : e(Wf(r), Wf(1 / r))
    }
    return t.exponent = function(i) {
        return arguments.length ? (r = +i, n()) : r
    }, Lt(t)
}

function bs() {
    var e = gs(uo());
    return e.copy = function() {
        return xi(e, bs()).exponent(e.exponent())
    }, et.apply(e, arguments), e
}

function IM() {
    return bs.apply(null, arguments).exponent(.5)
}

function zf(e) {
    return Math.sign(e) * e * e
}

function kM(e) {
    return Math.sign(e) * Math.sqrt(Math.abs(e))
}

function $v() {
    var e = hs(),
        t = [0, 1],
        r = !1,
        n;

    function i(a) {
        var o = kM(e(a));
        return isNaN(o) ? n : r ? Math.round(o) : o
    }
    return i.invert = function(a) {
        return e.invert(zf(a))
    }, i.domain = function(a) {
        return arguments.length ? (e.domain(a), i) : e.domain()
    }, i.range = function(a) {
        return arguments.length ? (e.range((t = Array.from(a, ia)).map(zf)), i) : t.slice()
    }, i.rangeRound = function(a) {
        return i.range(a).round(!0)
    }, i.round = function(a) {
        return arguments.length ? (r = !!a, i) : r
    }, i.clamp = function(a) {
        return arguments.length ? (e.clamp(a), i) : e.clamp()
    }, i.unknown = function(a) {
        return arguments.length ? (n = a, i) : n
    }, i.copy = function() {
        return $v(e.domain(), t).round(r).clamp(e.clamp()).unknown(n)
    }, et.apply(i, arguments), Lt(i)
}

function Tv() {
    var e = [],
        t = [],
        r = [],
        n;

    function i() {
        var o = 0,
            u = Math.max(1, t.length);
        for (r = new Array(u - 1); ++o < u;) r[o - 1] = Bj(e, o / u);
        return a
    }

    function a(o) {
        return o == null || isNaN(o = +o) ? n : t[gi(r, o)]
    }
    return a.invertExtent = function(o) {
        var u = t.indexOf(o);
        return u < 0 ? [NaN, NaN] : [u > 0 ? r[u - 1] : e[0], u < r.length ? r[u] : e[e.length - 1]]
    }, a.domain = function(o) {
        if (!arguments.length) return e.slice();
        e = [];
        for (let u of o) u != null && !isNaN(u = +u) && e.push(u);
        return e.sort(Dt), i()
    }, a.range = function(o) {
        return arguments.length ? (t = Array.from(o), i()) : t.slice()
    }, a.unknown = function(o) {
        return arguments.length ? (n = o, a) : n
    }, a.quantiles = function() {
        return r.slice()
    }, a.copy = function() {
        return Tv().domain(e).range(t).unknown(n)
    }, et.apply(a, arguments)
}

function Ev() {
    var e = 0,
        t = 1,
        r = 1,
        n = [.5],
        i = [0, 1],
        a;

    function o(c) {
        return c != null && c <= c ? i[gi(n, c, 0, r)] : a
    }

    function u() {
        var c = -1;
        for (n = new Array(r); ++c < r;) n[c] = ((c + 1) * t - (c - r) * e) / (r + 1);
        return o
    }
    return o.domain = function(c) {
        return arguments.length ? ([e, t] = c, e = +e, t = +t, u()) : [e, t]
    }, o.range = function(c) {
        return arguments.length ? (r = (i = Array.from(c)).length - 1, u()) : i.slice()
    }, o.invertExtent = function(c) {
        var s = i.indexOf(c);
        return s < 0 ? [NaN, NaN] : s < 1 ? [e, n[0]] : s >= r ? [n[r - 1], t] : [n[s - 1], n[s]]
    }, o.unknown = function(c) {
        return arguments.length && (a = c), o
    }, o.thresholds = function() {
        return n.slice()
    }, o.copy = function() {
        return Ev().domain([e, t]).range(i).unknown(a)
    }, et.apply(Lt(o), arguments)
}

function jv() {
    var e = [.5],
        t = [0, 1],
        r, n = 1;

    function i(a) {
        return a != null && a <= a ? t[gi(e, a, 0, n)] : r
    }
    return i.domain = function(a) {
        return arguments.length ? (e = Array.from(a), n = Math.min(e.length, t.length - 1), i) : e.slice()
    }, i.range = function(a) {
        return arguments.length ? (t = Array.from(a), n = Math.min(e.length, t.length - 1), i) : t.slice()
    }, i.invertExtent = function(a) {
        var o = t.indexOf(a);
        return [e[o - 1], e[o]]
    }, i.unknown = function(a) {
        return arguments.length ? (r = a, i) : r
    }, i.copy = function() {
        return jv().domain(e).range(t).unknown(r)
    }, et.apply(i, arguments)
}
const Xo = new Date,
    Yo = new Date;

function _e(e, t, r, n) {
    function i(a) {
        return e(a = arguments.length === 0 ? new Date : new Date(+a)), a
    }
    return i.floor = a => (e(a = new Date(+a)), a), i.ceil = a => (e(a = new Date(a - 1)), t(a, 1), e(a), a), i.round = a => {
        const o = i(a),
            u = i.ceil(a);
        return a - o < u - a ? o : u
    }, i.offset = (a, o) => (t(a = new Date(+a), o == null ? 1 : Math.floor(o)), a), i.range = (a, o, u) => {
        const c = [];
        if (a = i.ceil(a), u = u == null ? 1 : Math.floor(u), !(a < o) || !(u > 0)) return c;
        let s;
        do c.push(s = new Date(+a)), t(a, u), e(a); while (s < a && a < o);
        return c
    }, i.filter = a => _e(o => {
        if (o >= o)
            for (; e(o), !a(o);) o.setTime(o - 1)
    }, (o, u) => {
        if (o >= o)
            if (u < 0)
                for (; ++u <= 0;)
                    for (; t(o, -1), !a(o););
            else
                for (; --u >= 0;)
                    for (; t(o, 1), !a(o););
    }), r && (i.count = (a, o) => (Xo.setTime(+a), Yo.setTime(+o), e(Xo), e(Yo), Math.floor(r(Xo, Yo))), i.every = a => (a = Math.floor(a), !isFinite(a) || !(a > 0) ? null : a > 1 ? i.filter(n ? o => n(o) % a === 0 : o => i.count(0, o) % a === 0) : i)), i
}
const ua = _e(() => {}, (e, t) => {
    e.setTime(+e + t)
}, (e, t) => t - e);
ua.every = e => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? _e(t => {
    t.setTime(Math.floor(t / e) * e)
}, (t, r) => {
    t.setTime(+t + r * e)
}, (t, r) => (r - t) / e) : ua);
ua.range;
const gt = 1e3,
    Ye = gt * 60,
    bt = Ye * 60,
    St = bt * 24,
    xs = St * 7,
    Uf = St * 30,
    Zo = St * 365,
    er = _e(e => {
        e.setTime(e - e.getMilliseconds())
    }, (e, t) => {
        e.setTime(+e + t * gt)
    }, (e, t) => (t - e) / gt, e => e.getUTCSeconds());
er.range;
const ws = _e(e => {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * gt)
}, (e, t) => {
    e.setTime(+e + t * Ye)
}, (e, t) => (t - e) / Ye, e => e.getMinutes());
ws.range;
const Os = _e(e => {
    e.setUTCSeconds(0, 0)
}, (e, t) => {
    e.setTime(+e + t * Ye)
}, (e, t) => (t - e) / Ye, e => e.getUTCMinutes());
Os.range;
const As = _e(e => {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * gt - e.getMinutes() * Ye)
}, (e, t) => {
    e.setTime(+e + t * bt)
}, (e, t) => (t - e) / bt, e => e.getHours());
As.range;
const Ss = _e(e => {
    e.setUTCMinutes(0, 0, 0)
}, (e, t) => {
    e.setTime(+e + t * bt)
}, (e, t) => (t - e) / bt, e => e.getUTCHours());
Ss.range;
const wi = _e(e => e.setHours(0, 0, 0, 0), (e, t) => e.setDate(e.getDate() + t), (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * Ye) / St, e => e.getDate() - 1);
wi.range;
const co = _e(e => {
    e.setUTCHours(0, 0, 0, 0)
}, (e, t) => {
    e.setUTCDate(e.getUTCDate() + t)
}, (e, t) => (t - e) / St, e => e.getUTCDate() - 1);
co.range;
const Mv = _e(e => {
    e.setUTCHours(0, 0, 0, 0)
}, (e, t) => {
    e.setUTCDate(e.getUTCDate() + t)
}, (e, t) => (t - e) / St, e => Math.floor(e / St));
Mv.range;

function pr(e) {
    return _e(t => {
        t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0)
    }, (t, r) => {
        t.setDate(t.getDate() + r * 7)
    }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * Ye) / xs)
}
const so = pr(0),
    ca = pr(1),
    NM = pr(2),
    DM = pr(3),
    Nr = pr(4),
    RM = pr(5),
    LM = pr(6);
so.range;
ca.range;
NM.range;
DM.range;
Nr.range;
RM.range;
LM.range;

function hr(e) {
    return _e(t => {
        t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0)
    }, (t, r) => {
        t.setUTCDate(t.getUTCDate() + r * 7)
    }, (t, r) => (r - t) / xs)
}
const lo = hr(0),
    sa = hr(1),
    BM = hr(2),
    FM = hr(3),
    Dr = hr(4),
    WM = hr(5),
    zM = hr(6);
lo.range;
sa.range;
BM.range;
FM.range;
Dr.range;
WM.range;
zM.range;
const Ps = _e(e => {
    e.setDate(1), e.setHours(0, 0, 0, 0)
}, (e, t) => {
    e.setMonth(e.getMonth() + t)
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, e => e.getMonth());
Ps.range;
const _s = _e(e => {
    e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0)
}, (e, t) => {
    e.setUTCMonth(e.getUTCMonth() + t)
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, e => e.getUTCMonth());
_s.range;
const Pt = _e(e => {
    e.setMonth(0, 1), e.setHours(0, 0, 0, 0)
}, (e, t) => {
    e.setFullYear(e.getFullYear() + t)
}, (e, t) => t.getFullYear() - e.getFullYear(), e => e.getFullYear());
Pt.every = e => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : _e(t => {
    t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0)
}, (t, r) => {
    t.setFullYear(t.getFullYear() + r * e)
});
Pt.range;
const _t = _e(e => {
    e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0)
}, (e, t) => {
    e.setUTCFullYear(e.getUTCFullYear() + t)
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), e => e.getUTCFullYear());
_t.every = e => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : _e(t => {
    t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0)
}, (t, r) => {
    t.setUTCFullYear(t.getUTCFullYear() + r * e)
});
_t.range;

function Cv(e, t, r, n, i, a) {
    const o = [
        [er, 1, gt],
        [er, 5, 5 * gt],
        [er, 15, 15 * gt],
        [er, 30, 30 * gt],
        [a, 1, Ye],
        [a, 5, 5 * Ye],
        [a, 15, 15 * Ye],
        [a, 30, 30 * Ye],
        [i, 1, bt],
        [i, 3, 3 * bt],
        [i, 6, 6 * bt],
        [i, 12, 12 * bt],
        [n, 1, St],
        [n, 2, 2 * St],
        [r, 1, xs],
        [t, 1, Uf],
        [t, 3, 3 * Uf],
        [e, 1, Zo]
    ];

    function u(s, f, l) {
        const p = f < s;
        p && ([s, f] = [f, s]);
        const h = l && typeof l.range == "function" ? l : c(s, f, l),
            v = h ? h.range(s, +f + 1) : [];
        return p ? v.reverse() : v
    }

    function c(s, f, l) {
        const p = Math.abs(f - s) / l,
            h = cs(([, , y]) => y).right(o, p);
        if (h === o.length) return e.every(Lu(s / Zo, f / Zo, l));
        if (h === 0) return ua.every(Math.max(Lu(s, f, l), 1));
        const [v, d] = o[p / o[h - 1][2] < o[h][2] / p ? h - 1 : h];
        return v.every(d)
    }
    return [u, c]
}
const [UM, HM] = Cv(_t, _s, lo, Mv, Ss, Os), [qM, KM] = Cv(Pt, Ps, so, wi, As, ws);

function Jo(e) {
    if (0 <= e.y && e.y < 100) {
        var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
        return t.setFullYear(e.y), t
    }
    return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L)
}

function Qo(e) {
    if (0 <= e.y && e.y < 100) {
        var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
        return t.setUTCFullYear(e.y), t
    }
    return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L))
}

function wn(e, t, r) {
    return {
        y: e,
        m: t,
        d: r,
        H: 0,
        M: 0,
        S: 0,
        L: 0
    }
}

function GM(e) {
    var t = e.dateTime,
        r = e.date,
        n = e.time,
        i = e.periods,
        a = e.days,
        o = e.shortDays,
        u = e.months,
        c = e.shortMonths,
        s = On(i),
        f = An(i),
        l = On(a),
        p = An(a),
        h = On(o),
        v = An(o),
        d = On(u),
        y = An(u),
        b = On(c),
        x = An(c),
        w = {
            a: N,
            A: B,
            b: F,
            B: H,
            c: null,
            d: Xf,
            e: Xf,
            f: yC,
            g: _C,
            G: TC,
            H: hC,
            I: dC,
            j: vC,
            L: Iv,
            m: mC,
            M: gC,
            p: G,
            q: z,
            Q: Jf,
            s: Qf,
            S: bC,
            u: xC,
            U: wC,
            V: OC,
            w: AC,
            W: SC,
            x: null,
            X: null,
            y: PC,
            Y: $C,
            Z: EC,
            "%": Zf
        },
        O = {
            a: X,
            A: fe,
            b: me,
            B: We,
            c: null,
            d: Yf,
            e: Yf,
            f: IC,
            g: UC,
            G: qC,
            H: jC,
            I: MC,
            j: CC,
            L: Nv,
            m: kC,
            M: NC,
            p: zt,
            q: De,
            Q: Jf,
            s: Qf,
            S: DC,
            u: RC,
            U: LC,
            V: BC,
            w: FC,
            W: WC,
            x: null,
            X: null,
            y: zC,
            Y: HC,
            Z: KC,
            "%": Zf
        },
        m = {
            a: E,
            A: $,
            b: T,
            B: M,
            c: I,
            d: Gf,
            e: Gf,
            f: sC,
            g: Kf,
            G: qf,
            H: Vf,
            I: Vf,
            j: aC,
            L: cC,
            m: iC,
            M: oC,
            p: _,
            q: nC,
            Q: fC,
            s: pC,
            S: uC,
            u: JM,
            U: QM,
            V: eC,
            w: ZM,
            W: tC,
            x: C,
            X: k,
            y: Kf,
            Y: qf,
            Z: rC,
            "%": lC
        };
    w.x = g(r, w), w.X = g(n, w), w.c = g(t, w), O.x = g(r, O), O.X = g(n, O), O.c = g(t, O);

    function g(W, Z) {
        return function(Q) {
            var D = [],
                ve = -1,
                te = 0,
                xe = W.length,
                we, Re, jt;
            for (Q instanceof Date || (Q = new Date(+Q)); ++ve < xe;) W.charCodeAt(ve) === 37 && (D.push(W.slice(te, ve)), (Re = Hf[we = W.charAt(++ve)]) != null ? we = W.charAt(++ve) : Re = we === "e" ? " " : "0", (jt = Z[we]) && (we = jt(Q, Re)), D.push(we), te = ve + 1);
            return D.push(W.slice(te, ve)), D.join("")
        }
    }

    function A(W, Z) {
        return function(Q) {
            var D = wn(1900, void 0, 1),
                ve = P(D, W, Q += "", 0),
                te, xe;
            if (ve != Q.length) return null;
            if ("Q" in D) return new Date(D.Q);
            if ("s" in D) return new Date(D.s * 1e3 + ("L" in D ? D.L : 0));
            if (Z && !("Z" in D) && (D.Z = 0), "p" in D && (D.H = D.H % 12 + D.p * 12), D.m === void 0 && (D.m = "q" in D ? D.q : 0), "V" in D) {
                if (D.V < 1 || D.V > 53) return null;
                "w" in D || (D.w = 1), "Z" in D ? (te = Qo(wn(D.y, 0, 1)), xe = te.getUTCDay(), te = xe > 4 || xe === 0 ? sa.ceil(te) : sa(te), te = co.offset(te, (D.V - 1) * 7), D.y = te.getUTCFullYear(), D.m = te.getUTCMonth(), D.d = te.getUTCDate() + (D.w + 6) % 7) : (te = Jo(wn(D.y, 0, 1)), xe = te.getDay(), te = xe > 4 || xe === 0 ? ca.ceil(te) : ca(te), te = wi.offset(te, (D.V - 1) * 7), D.y = te.getFullYear(), D.m = te.getMonth(), D.d = te.getDate() + (D.w + 6) % 7)
            } else("W" in D || "U" in D) && ("w" in D || (D.w = "u" in D ? D.u % 7 : "W" in D ? 1 : 0), xe = "Z" in D ? Qo(wn(D.y, 0, 1)).getUTCDay() : Jo(wn(D.y, 0, 1)).getDay(), D.m = 0, D.d = "W" in D ? (D.w + 6) % 7 + D.W * 7 - (xe + 5) % 7 : D.w + D.U * 7 - (xe + 6) % 7);
            return "Z" in D ? (D.H += D.Z / 100 | 0, D.M += D.Z % 100, Qo(D)) : Jo(D)
        }
    }

    function P(W, Z, Q, D) {
        for (var ve = 0, te = Z.length, xe = Q.length, we, Re; ve < te;) {
            if (D >= xe) return -1;
            if (we = Z.charCodeAt(ve++), we === 37) {
                if (we = Z.charAt(ve++), Re = m[we in Hf ? Z.charAt(ve++) : we], !Re || (D = Re(W, Q, D)) < 0) return -1
            } else if (we != Q.charCodeAt(D++)) return -1
        }
        return D
    }

    function _(W, Z, Q) {
        var D = s.exec(Z.slice(Q));
        return D ? (W.p = f.get(D[0].toLowerCase()), Q + D[0].length) : -1
    }

    function E(W, Z, Q) {
        var D = h.exec(Z.slice(Q));
        return D ? (W.w = v.get(D[0].toLowerCase()), Q + D[0].length) : -1
    }

    function $(W, Z, Q) {
        var D = l.exec(Z.slice(Q));
        return D ? (W.w = p.get(D[0].toLowerCase()), Q + D[0].length) : -1
    }

    function T(W, Z, Q) {
        var D = b.exec(Z.slice(Q));
        return D ? (W.m = x.get(D[0].toLowerCase()), Q + D[0].length) : -1
    }

    function M(W, Z, Q) {
        var D = d.exec(Z.slice(Q));
        return D ? (W.m = y.get(D[0].toLowerCase()), Q + D[0].length) : -1
    }

    function I(W, Z, Q) {
        return P(W, t, Z, Q)
    }

    function C(W, Z, Q) {
        return P(W, r, Z, Q)
    }

    function k(W, Z, Q) {
        return P(W, n, Z, Q)
    }

    function N(W) {
        return o[W.getDay()]
    }

    function B(W) {
        return a[W.getDay()]
    }

    function F(W) {
        return c[W.getMonth()]
    }

    function H(W) {
        return u[W.getMonth()]
    }

    function G(W) {
        return i[+(W.getHours() >= 12)]
    }

    function z(W) {
        return 1 + ~~(W.getMonth() / 3)
    }

    function X(W) {
        return o[W.getUTCDay()]
    }

    function fe(W) {
        return a[W.getUTCDay()]
    }

    function me(W) {
        return c[W.getUTCMonth()]
    }

    function We(W) {
        return u[W.getUTCMonth()]
    }

    function zt(W) {
        return i[+(W.getUTCHours() >= 12)]
    }

    function De(W) {
        return 1 + ~~(W.getUTCMonth() / 3)
    }
    return {
        format: function(W) {
            var Z = g(W += "", w);
            return Z.toString = function() {
                return W
            }, Z
        },
        parse: function(W) {
            var Z = A(W += "", !1);
            return Z.toString = function() {
                return W
            }, Z
        },
        utcFormat: function(W) {
            var Z = g(W += "", O);
            return Z.toString = function() {
                return W
            }, Z
        },
        utcParse: function(W) {
            var Z = A(W += "", !0);
            return Z.toString = function() {
                return W
            }, Z
        }
    }
}
var Hf = {
        "-": "",
        _: " ",
        0: "0"
    },
    Ee = /^\s*\d+/,
    VM = /^%/,
    XM = /[\\^$*+?|[\]().{}]/g;

function re(e, t, r) {
    var n = e < 0 ? "-" : "",
        i = (n ? -e : e) + "",
        a = i.length;
    return n + (a < r ? new Array(r - a + 1).join(t) + i : i)
}

function YM(e) {
    return e.replace(XM, "\\$&")
}

function On(e) {
    return new RegExp("^(?:" + e.map(YM).join("|") + ")", "i")
}

function An(e) {
    return new Map(e.map((t, r) => [t.toLowerCase(), r]))
}

function ZM(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 1));
    return n ? (e.w = +n[0], r + n[0].length) : -1
}

function JM(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 1));
    return n ? (e.u = +n[0], r + n[0].length) : -1
}

function QM(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.U = +n[0], r + n[0].length) : -1
}

function eC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.V = +n[0], r + n[0].length) : -1
}

function tC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.W = +n[0], r + n[0].length) : -1
}

function qf(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 4));
    return n ? (e.y = +n[0], r + n[0].length) : -1
}

function Kf(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), r + n[0].length) : -1
}

function rC(e, t, r) {
    var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
    return n ? (e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), r + n[0].length) : -1
}

function nC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 1));
    return n ? (e.q = n[0] * 3 - 3, r + n[0].length) : -1
}

function iC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.m = n[0] - 1, r + n[0].length) : -1
}

function Gf(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.d = +n[0], r + n[0].length) : -1
}

function aC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 3));
    return n ? (e.m = 0, e.d = +n[0], r + n[0].length) : -1
}

function Vf(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.H = +n[0], r + n[0].length) : -1
}

function oC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.M = +n[0], r + n[0].length) : -1
}

function uC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 2));
    return n ? (e.S = +n[0], r + n[0].length) : -1
}

function cC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 3));
    return n ? (e.L = +n[0], r + n[0].length) : -1
}

function sC(e, t, r) {
    var n = Ee.exec(t.slice(r, r + 6));
    return n ? (e.L = Math.floor(n[0] / 1e3), r + n[0].length) : -1
}

function lC(e, t, r) {
    var n = VM.exec(t.slice(r, r + 1));
    return n ? r + n[0].length : -1
}

function fC(e, t, r) {
    var n = Ee.exec(t.slice(r));
    return n ? (e.Q = +n[0], r + n[0].length) : -1
}

function pC(e, t, r) {
    var n = Ee.exec(t.slice(r));
    return n ? (e.s = +n[0], r + n[0].length) : -1
}

function Xf(e, t) {
    return re(e.getDate(), t, 2)
}

function hC(e, t) {
    return re(e.getHours(), t, 2)
}

function dC(e, t) {
    return re(e.getHours() % 12 || 12, t, 2)
}

function vC(e, t) {
    return re(1 + wi.count(Pt(e), e), t, 3)
}

function Iv(e, t) {
    return re(e.getMilliseconds(), t, 3)
}

function yC(e, t) {
    return Iv(e, t) + "000"
}

function mC(e, t) {
    return re(e.getMonth() + 1, t, 2)
}

function gC(e, t) {
    return re(e.getMinutes(), t, 2)
}

function bC(e, t) {
    return re(e.getSeconds(), t, 2)
}

function xC(e) {
    var t = e.getDay();
    return t === 0 ? 7 : t
}

function wC(e, t) {
    return re(so.count(Pt(e) - 1, e), t, 2)
}

function kv(e) {
    var t = e.getDay();
    return t >= 4 || t === 0 ? Nr(e) : Nr.ceil(e)
}

function OC(e, t) {
    return e = kv(e), re(Nr.count(Pt(e), e) + (Pt(e).getDay() === 4), t, 2)
}

function AC(e) {
    return e.getDay()
}

function SC(e, t) {
    return re(ca.count(Pt(e) - 1, e), t, 2)
}

function PC(e, t) {
    return re(e.getFullYear() % 100, t, 2)
}

function _C(e, t) {
    return e = kv(e), re(e.getFullYear() % 100, t, 2)
}

function $C(e, t) {
    return re(e.getFullYear() % 1e4, t, 4)
}

function TC(e, t) {
    var r = e.getDay();
    return e = r >= 4 || r === 0 ? Nr(e) : Nr.ceil(e), re(e.getFullYear() % 1e4, t, 4)
}

function EC(e) {
    var t = e.getTimezoneOffset();
    return (t > 0 ? "-" : (t *= -1, "+")) + re(t / 60 | 0, "0", 2) + re(t % 60, "0", 2)
}

function Yf(e, t) {
    return re(e.getUTCDate(), t, 2)
}

function jC(e, t) {
    return re(e.getUTCHours(), t, 2)
}

function MC(e, t) {
    return re(e.getUTCHours() % 12 || 12, t, 2)
}

function CC(e, t) {
    return re(1 + co.count(_t(e), e), t, 3)
}

function Nv(e, t) {
    return re(e.getUTCMilliseconds(), t, 3)
}

function IC(e, t) {
    return Nv(e, t) + "000"
}

function kC(e, t) {
    return re(e.getUTCMonth() + 1, t, 2)
}

function NC(e, t) {
    return re(e.getUTCMinutes(), t, 2)
}

function DC(e, t) {
    return re(e.getUTCSeconds(), t, 2)
}

function RC(e) {
    var t = e.getUTCDay();
    return t === 0 ? 7 : t
}

function LC(e, t) {
    return re(lo.count(_t(e) - 1, e), t, 2)
}

function Dv(e) {
    var t = e.getUTCDay();
    return t >= 4 || t === 0 ? Dr(e) : Dr.ceil(e)
}

function BC(e, t) {
    return e = Dv(e), re(Dr.count(_t(e), e) + (_t(e).getUTCDay() === 4), t, 2)
}

function FC(e) {
    return e.getUTCDay()
}

function WC(e, t) {
    return re(sa.count(_t(e) - 1, e), t, 2)
}

function zC(e, t) {
    return re(e.getUTCFullYear() % 100, t, 2)
}

function UC(e, t) {
    return e = Dv(e), re(e.getUTCFullYear() % 100, t, 2)
}

function HC(e, t) {
    return re(e.getUTCFullYear() % 1e4, t, 4)
}

function qC(e, t) {
    var r = e.getUTCDay();
    return e = r >= 4 || r === 0 ? Dr(e) : Dr.ceil(e), re(e.getUTCFullYear() % 1e4, t, 4)
}

function KC() {
    return "+0000"
}

function Zf() {
    return "%"
}

function Jf(e) {
    return +e
}

function Qf(e) {
    return Math.floor(+e / 1e3)
}
var mr, Rv, Lv;
GC({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: ["AM", "PM"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});

function GC(e) {
    return mr = GM(e), Rv = mr.format, mr.parse, Lv = mr.utcFormat, mr.utcParse, mr
}

function VC(e) {
    return new Date(e)
}

function XC(e) {
    return e instanceof Date ? +e : +new Date(+e)
}

function $s(e, t, r, n, i, a, o, u, c, s) {
    var f = hs(),
        l = f.invert,
        p = f.domain,
        h = s(".%L"),
        v = s(":%S"),
        d = s("%I:%M"),
        y = s("%I %p"),
        b = s("%a %d"),
        x = s("%b %d"),
        w = s("%B"),
        O = s("%Y");

    function m(g) {
        return (c(g) < g ? h : u(g) < g ? v : o(g) < g ? d : a(g) < g ? y : n(g) < g ? i(g) < g ? b : x : r(g) < g ? w : O)(g)
    }
    return f.invert = function(g) {
        return new Date(l(g))
    }, f.domain = function(g) {
        return arguments.length ? p(Array.from(g, XC)) : p().map(VC)
    }, f.ticks = function(g) {
        var A = p();
        return e(A[0], A[A.length - 1], g ? ? 10)
    }, f.tickFormat = function(g, A) {
        return A == null ? m : s(A)
    }, f.nice = function(g) {
        var A = p();
        return (!g || typeof g.range != "function") && (g = t(A[0], A[A.length - 1], g ? ? 10)), g ? p(Sv(A, g)) : f
    }, f.copy = function() {
        return xi(f, $s(e, t, r, n, i, a, o, u, c, s))
    }, f
}

function YC() {
    return et.apply($s(qM, KM, Pt, Ps, so, wi, As, ws, er, Rv).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
}

function ZC() {
    return et.apply($s(UM, HM, _t, _s, lo, co, Ss, Os, er, Lv).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
}

function fo() {
    var e = 0,
        t = 1,
        r, n, i, a, o = Ne,
        u = !1,
        c;

    function s(l) {
        return l == null || isNaN(l = +l) ? c : o(i === 0 ? .5 : (l = (a(l) - r) * i, u ? Math.max(0, Math.min(1, l)) : l))
    }
    s.domain = function(l) {
        return arguments.length ? ([e, t] = l, r = a(e = +e), n = a(t = +t), i = r === n ? 0 : 1 / (n - r), s) : [e, t]
    }, s.clamp = function(l) {
        return arguments.length ? (u = !!l, s) : u
    }, s.interpolator = function(l) {
        return arguments.length ? (o = l, s) : o
    };

    function f(l) {
        return function(p) {
            var h, v;
            return arguments.length ? ([h, v] = p, o = l(h, v), s) : [o(0), o(1)]
        }
    }
    return s.range = f(pn), s.rangeRound = f(ps), s.unknown = function(l) {
            return arguments.length ? (c = l, s) : c
        },
        function(l) {
            return a = l, r = l(e), n = l(t), i = r === n ? 0 : 1 / (n - r), s
        }
}

function Bt(e, t) {
    return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown())
}

function Bv() {
    var e = Lt(fo()(Ne));
    return e.copy = function() {
        return Bt(e, Bv())
    }, Et.apply(e, arguments)
}

function Fv() {
    var e = ys(fo()).domain([1, 10]);
    return e.copy = function() {
        return Bt(e, Fv()).base(e.base())
    }, Et.apply(e, arguments)
}

function Wv() {
    var e = ms(fo());
    return e.copy = function() {
        return Bt(e, Wv()).constant(e.constant())
    }, Et.apply(e, arguments)
}

function Ts() {
    var e = gs(fo());
    return e.copy = function() {
        return Bt(e, Ts()).exponent(e.exponent())
    }, Et.apply(e, arguments)
}

function JC() {
    return Ts.apply(null, arguments).exponent(.5)
}

function zv() {
    var e = [],
        t = Ne;

    function r(n) {
        if (n != null && !isNaN(n = +n)) return t((gi(e, n, 1) - 1) / (e.length - 1))
    }
    return r.domain = function(n) {
        if (!arguments.length) return e.slice();
        e = [];
        for (let i of n) i != null && !isNaN(i = +i) && e.push(i);
        return e.sort(Dt), r
    }, r.interpolator = function(n) {
        return arguments.length ? (t = n, r) : t
    }, r.range = function() {
        return e.map((n, i) => t(i / (e.length - 1)))
    }, r.quantiles = function(n) {
        return Array.from({
            length: n + 1
        }, (i, a) => Lj(e, a / n))
    }, r.copy = function() {
        return zv(t).domain(e)
    }, Et.apply(r, arguments)
}

function po() {
    var e = 0,
        t = .5,
        r = 1,
        n = 1,
        i, a, o, u, c, s = Ne,
        f, l = !1,
        p;

    function h(d) {
        return isNaN(d = +d) ? p : (d = .5 + ((d = +f(d)) - a) * (n * d < n * a ? u : c), s(l ? Math.max(0, Math.min(1, d)) : d))
    }
    h.domain = function(d) {
        return arguments.length ? ([e, t, r] = d, i = f(e = +e), a = f(t = +t), o = f(r = +r), u = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), n = a < i ? -1 : 1, h) : [e, t, r]
    }, h.clamp = function(d) {
        return arguments.length ? (l = !!d, h) : l
    }, h.interpolator = function(d) {
        return arguments.length ? (s = d, h) : s
    };

    function v(d) {
        return function(y) {
            var b, x, w;
            return arguments.length ? ([b, x, w] = y, s = lM(d, [b, x, w]), h) : [s(0), s(.5), s(1)]
        }
    }
    return h.range = v(pn), h.rangeRound = v(ps), h.unknown = function(d) {
            return arguments.length ? (p = d, h) : p
        },
        function(d) {
            return f = d, i = d(e), a = d(t), o = d(r), u = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), n = a < i ? -1 : 1, h
        }
}

function Uv() {
    var e = Lt(po()(Ne));
    return e.copy = function() {
        return Bt(e, Uv())
    }, Et.apply(e, arguments)
}

function Hv() {
    var e = ys(po()).domain([.1, 1, 10]);
    return e.copy = function() {
        return Bt(e, Hv()).base(e.base())
    }, Et.apply(e, arguments)
}

function qv() {
    var e = ms(po());
    return e.copy = function() {
        return Bt(e, qv()).constant(e.constant())
    }, Et.apply(e, arguments)
}

function Es() {
    var e = gs(po());
    return e.copy = function() {
        return Bt(e, Es()).exponent(e.exponent())
    }, Et.apply(e, arguments)
}

function QC() {
    return Es.apply(null, arguments).exponent(.5)
}
const ep = Object.freeze(Object.defineProperty({
    __proto__: null,
    scaleBand: zn,
    scaleDiverging: Uv,
    scaleDivergingLog: Hv,
    scaleDivergingPow: Es,
    scaleDivergingSqrt: QC,
    scaleDivergingSymlog: qv,
    scaleIdentity: Av,
    scaleImplicit: Bu,
    scaleLinear: oa,
    scaleLog: Pv,
    scaleOrdinal: ss,
    scalePoint: jn,
    scalePow: bs,
    scaleQuantile: Tv,
    scaleQuantize: Ev,
    scaleRadial: $v,
    scaleSequential: Bv,
    scaleSequentialLog: Fv,
    scaleSequentialPow: Ts,
    scaleSequentialQuantile: zv,
    scaleSequentialSqrt: JC,
    scaleSequentialSymlog: Wv,
    scaleSqrt: IM,
    scaleSymlog: _v,
    scaleThreshold: jv,
    scaleTime: YC,
    scaleUtc: ZC,
    tickFormat: Ov
}, Symbol.toStringTag, {
    value: "Module"
}));
var eI = tn;

function tI(e, t, r) {
    for (var n = -1, i = e.length; ++n < i;) {
        var a = e[n],
            o = t(a);
        if (o != null && (u === void 0 ? o === o && !eI(o) : r(o, u))) var u = o,
            c = a
    }
    return c
}
var ho = tI;

function rI(e, t) {
    return e > t
}
var Kv = rI,
    nI = ho,
    iI = Kv,
    aI = fn;

function oI(e) {
    return e && e.length ? nI(e, aI, iI) : void 0
}
var uI = oI;
const kt = oe(uI);

function cI(e, t) {
    return e < t
}
var Gv = cI,
    sI = ho,
    lI = Gv,
    fI = fn;

function pI(e) {
    return e && e.length ? sI(e, fI, lI) : void 0
}
var hI = pI;
const vo = oe(hI);
var dI = zc,
    vI = dt,
    yI = tv,
    mI = Fe;

function gI(e, t) {
    var r = mI(e) ? dI : yI;
    return r(e, vI(t))
}
var bI = gI,
    xI = Qd,
    wI = bI;

function OI(e, t) {
    return xI(wI(e, t), 1)
}
var AI = OI;
const SI = oe(AI);
var PI = ns;

function _I(e, t) {
    return PI(e, t)
}
var $I = _I;
const Rr = oe($I);
var hn = 1e9,
    TI = {
        precision: 20,
        rounding: 4,
        toExpNeg: -7,
        toExpPos: 21,
        LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
    },
    Ms, de = !0,
    Je = "[DecimalError] ",
    ir = Je + "Invalid argument: ",
    js = Je + "Exponent out of range: ",
    dn = Math.floor,
    Yt = Math.pow,
    EI = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
    He, $e = 1e7,
    he = 7,
    Vv = 9007199254740991,
    la = dn(Vv / he),
    U = {};
U.absoluteValue = U.abs = function() {
    var e = new this.constructor(this);
    return e.s && (e.s = 1), e
};
U.comparedTo = U.cmp = function(e) {
    var t, r, n, i, a = this;
    if (e = new a.constructor(e), a.s !== e.s) return a.s || -e.s;
    if (a.e !== e.e) return a.e > e.e ^ a.s < 0 ? 1 : -1;
    for (n = a.d.length, i = e.d.length, t = 0, r = n < i ? n : i; t < r; ++t)
        if (a.d[t] !== e.d[t]) return a.d[t] > e.d[t] ^ a.s < 0 ? 1 : -1;
    return n === i ? 0 : n > i ^ a.s < 0 ? 1 : -1
};
U.decimalPlaces = U.dp = function() {
    var e = this,
        t = e.d.length - 1,
        r = (t - e.e) * he;
    if (t = e.d[t], t)
        for (; t % 10 == 0; t /= 10) r--;
    return r < 0 ? 0 : r
};
U.dividedBy = U.div = function(e) {
    return Ot(this, new this.constructor(e))
};
U.dividedToIntegerBy = U.idiv = function(e) {
    var t = this,
        r = t.constructor;
    return ue(Ot(t, new r(e), 0, 1), r.precision)
};
U.equals = U.eq = function(e) {
    return !this.cmp(e)
};
U.exponent = function() {
    return be(this)
};
U.greaterThan = U.gt = function(e) {
    return this.cmp(e) > 0
};
U.greaterThanOrEqualTo = U.gte = function(e) {
    return this.cmp(e) >= 0
};
U.isInteger = U.isint = function() {
    return this.e > this.d.length - 2
};
U.isNegative = U.isneg = function() {
    return this.s < 0
};
U.isPositive = U.ispos = function() {
    return this.s > 0
};
U.isZero = function() {
    return this.s === 0
};
U.lessThan = U.lt = function(e) {
    return this.cmp(e) < 0
};
U.lessThanOrEqualTo = U.lte = function(e) {
    return this.cmp(e) < 1
};
U.logarithm = U.log = function(e) {
    var t, r = this,
        n = r.constructor,
        i = n.precision,
        a = i + 5;
    if (e === void 0) e = new n(10);
    else if (e = new n(e), e.s < 1 || e.eq(He)) throw Error(Je + "NaN");
    if (r.s < 1) throw Error(Je + (r.s ? "NaN" : "-Infinity"));
    return r.eq(He) ? new n(0) : (de = !1, t = Ot(Gn(r, a), Gn(e, a), a), de = !0, ue(t, i))
};
U.minus = U.sub = function(e) {
    var t = this;
    return e = new t.constructor(e), t.s == e.s ? Zv(t, e) : Xv(t, (e.s = -e.s, e))
};
U.modulo = U.mod = function(e) {
    var t, r = this,
        n = r.constructor,
        i = n.precision;
    if (e = new n(e), !e.s) throw Error(Je + "NaN");
    return r.s ? (de = !1, t = Ot(r, e, 0, 1).times(e), de = !0, r.minus(t)) : ue(new n(r), i)
};
U.naturalExponential = U.exp = function() {
    return Yv(this)
};
U.naturalLogarithm = U.ln = function() {
    return Gn(this)
};
U.negated = U.neg = function() {
    var e = new this.constructor(this);
    return e.s = -e.s || 0, e
};
U.plus = U.add = function(e) {
    var t = this;
    return e = new t.constructor(e), t.s == e.s ? Xv(t, e) : Zv(t, (e.s = -e.s, e))
};
U.precision = U.sd = function(e) {
    var t, r, n, i = this;
    if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(ir + e);
    if (t = be(i) + 1, n = i.d.length - 1, r = n * he + 1, n = i.d[n], n) {
        for (; n % 10 == 0; n /= 10) r--;
        for (n = i.d[0]; n >= 10; n /= 10) r++
    }
    return e && t > r ? t : r
};
U.squareRoot = U.sqrt = function() {
    var e, t, r, n, i, a, o, u = this,
        c = u.constructor;
    if (u.s < 1) {
        if (!u.s) return new c(0);
        throw Error(Je + "NaN")
    }
    for (e = be(u), de = !1, i = Math.sqrt(+u), i == 0 || i == 1 / 0 ? (t = ot(u.d), (t.length + e) % 2 == 0 && (t += "0"), i = Math.sqrt(t), e = dn((e + 1) / 2) - (e < 0 || e % 2), i == 1 / 0 ? t = "5e" + e : (t = i.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), n = new c(t)) : n = new c(i.toString()), r = c.precision, i = o = r + 3;;)
        if (a = n, n = a.plus(Ot(u, a, o + 2)).times(.5), ot(a.d).slice(0, o) === (t = ot(n.d)).slice(0, o)) {
            if (t = t.slice(o - 3, o + 1), i == o && t == "4999") {
                if (ue(a, r + 1, 0), a.times(a).eq(u)) {
                    n = a;
                    break
                }
            } else if (t != "9999") break;
            o += 4
        }
    return de = !0, ue(n, r)
};
U.times = U.mul = function(e) {
    var t, r, n, i, a, o, u, c, s, f = this,
        l = f.constructor,
        p = f.d,
        h = (e = new l(e)).d;
    if (!f.s || !e.s) return new l(0);
    for (e.s *= f.s, r = f.e + e.e, c = p.length, s = h.length, c < s && (a = p, p = h, h = a, o = c, c = s, s = o), a = [], o = c + s, n = o; n--;) a.push(0);
    for (n = s; --n >= 0;) {
        for (t = 0, i = c + n; i > n;) u = a[i] + h[n] * p[i - n - 1] + t, a[i--] = u % $e | 0, t = u / $e | 0;
        a[i] = (a[i] + t) % $e | 0
    }
    for (; !a[--o];) a.pop();
    return t ? ++r : a.shift(), e.d = a, e.e = r, de ? ue(e, l.precision) : e
};
U.toDecimalPlaces = U.todp = function(e, t) {
    var r = this,
        n = r.constructor;
    return r = new n(r), e === void 0 ? r : (ft(e, 0, hn), t === void 0 ? t = n.rounding : ft(t, 0, 8), ue(r, e + be(r) + 1, t))
};
U.toExponential = function(e, t) {
    var r, n = this,
        i = n.constructor;
    return e === void 0 ? r = cr(n, !0) : (ft(e, 0, hn), t === void 0 ? t = i.rounding : ft(t, 0, 8), n = ue(new i(n), e + 1, t), r = cr(n, !0, e + 1)), r
};
U.toFixed = function(e, t) {
    var r, n, i = this,
        a = i.constructor;
    return e === void 0 ? cr(i) : (ft(e, 0, hn), t === void 0 ? t = a.rounding : ft(t, 0, 8), n = ue(new a(i), e + be(i) + 1, t), r = cr(n.abs(), !1, e + be(n) + 1), i.isneg() && !i.isZero() ? "-" + r : r)
};
U.toInteger = U.toint = function() {
    var e = this,
        t = e.constructor;
    return ue(new t(e), be(e) + 1, t.rounding)
};
U.toNumber = function() {
    return +this
};
U.toPower = U.pow = function(e) {
    var t, r, n, i, a, o, u = this,
        c = u.constructor,
        s = 12,
        f = +(e = new c(e));
    if (!e.s) return new c(He);
    if (u = new c(u), !u.s) {
        if (e.s < 1) throw Error(Je + "Infinity");
        return u
    }
    if (u.eq(He)) return u;
    if (n = c.precision, e.eq(He)) return ue(u, n);
    if (t = e.e, r = e.d.length - 1, o = t >= r, a = u.s, o) {
        if ((r = f < 0 ? -f : f) <= Vv) {
            for (i = new c(He), t = Math.ceil(n / he + 4), de = !1; r % 2 && (i = i.times(u), rp(i.d, t)), r = dn(r / 2), r !== 0;) u = u.times(u), rp(u.d, t);
            return de = !0, e.s < 0 ? new c(He).div(i) : ue(i, n)
        }
    } else if (a < 0) throw Error(Je + "NaN");
    return a = a < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1, u.s = 1, de = !1, i = e.times(Gn(u, n + s)), de = !0, i = Yv(i), i.s = a, i
};
U.toPrecision = function(e, t) {
    var r, n, i = this,
        a = i.constructor;
    return e === void 0 ? (r = be(i), n = cr(i, r <= a.toExpNeg || r >= a.toExpPos)) : (ft(e, 1, hn), t === void 0 ? t = a.rounding : ft(t, 0, 8), i = ue(new a(i), e, t), r = be(i), n = cr(i, e <= r || r <= a.toExpNeg, e)), n
};
U.toSignificantDigits = U.tosd = function(e, t) {
    var r = this,
        n = r.constructor;
    return e === void 0 ? (e = n.precision, t = n.rounding) : (ft(e, 1, hn), t === void 0 ? t = n.rounding : ft(t, 0, 8)), ue(new n(r), e, t)
};
U.toString = U.valueOf = U.val = U.toJSON = U[Symbol.for("nodejs.util.inspect.custom")] = function() {
    var e = this,
        t = be(e),
        r = e.constructor;
    return cr(e, t <= r.toExpNeg || t >= r.toExpPos)
};

function Xv(e, t) {
    var r, n, i, a, o, u, c, s, f = e.constructor,
        l = f.precision;
    if (!e.s || !t.s) return t.s || (t = new f(e)), de ? ue(t, l) : t;
    if (c = e.d, s = t.d, o = e.e, i = t.e, c = c.slice(), a = o - i, a) {
        for (a < 0 ? (n = c, a = -a, u = s.length) : (n = s, i = o, u = c.length), o = Math.ceil(l / he), u = o > u ? o + 1 : u + 1, a > u && (a = u, n.length = 1), n.reverse(); a--;) n.push(0);
        n.reverse()
    }
    for (u = c.length, a = s.length, u - a < 0 && (a = u, n = s, s = c, c = n), r = 0; a;) r = (c[--a] = c[a] + s[a] + r) / $e | 0, c[a] %= $e;
    for (r && (c.unshift(r), ++i), u = c.length; c[--u] == 0;) c.pop();
    return t.d = c, t.e = i, de ? ue(t, l) : t
}

function ft(e, t, r) {
    if (e !== ~~e || e < t || e > r) throw Error(ir + e)
}

function ot(e) {
    var t, r, n, i = e.length - 1,
        a = "",
        o = e[0];
    if (i > 0) {
        for (a += o, t = 1; t < i; t++) n = e[t] + "", r = he - n.length, r && (a += Ct(r)), a += n;
        o = e[t], n = o + "", r = he - n.length, r && (a += Ct(r))
    } else if (o === 0) return "0";
    for (; o % 10 === 0;) o /= 10;
    return a + o
}
var Ot = function() {
    function e(n, i) {
        var a, o = 0,
            u = n.length;
        for (n = n.slice(); u--;) a = n[u] * i + o, n[u] = a % $e | 0, o = a / $e | 0;
        return o && n.unshift(o), n
    }

    function t(n, i, a, o) {
        var u, c;
        if (a != o) c = a > o ? 1 : -1;
        else
            for (u = c = 0; u < a; u++)
                if (n[u] != i[u]) {
                    c = n[u] > i[u] ? 1 : -1;
                    break
                } return c
    }

    function r(n, i, a) {
        for (var o = 0; a--;) n[a] -= o, o = n[a] < i[a] ? 1 : 0, n[a] = o * $e + n[a] - i[a];
        for (; !n[0] && n.length > 1;) n.shift()
    }
    return function(n, i, a, o) {
        var u, c, s, f, l, p, h, v, d, y, b, x, w, O, m, g, A, P, _ = n.constructor,
            E = n.s == i.s ? 1 : -1,
            $ = n.d,
            T = i.d;
        if (!n.s) return new _(n);
        if (!i.s) throw Error(Je + "Division by zero");
        for (c = n.e - i.e, A = T.length, m = $.length, h = new _(E), v = h.d = [], s = 0; T[s] == ($[s] || 0);) ++s;
        if (T[s] > ($[s] || 0) && --c, a == null ? x = a = _.precision : o ? x = a + (be(n) - be(i)) + 1 : x = a, x < 0) return new _(0);
        if (x = x / he + 2 | 0, s = 0, A == 1)
            for (f = 0, T = T[0], x++;
                (s < m || f) && x--; s++) w = f * $e + ($[s] || 0), v[s] = w / T | 0, f = w % T | 0;
        else {
            for (f = $e / (T[0] + 1) | 0, f > 1 && (T = e(T, f), $ = e($, f), A = T.length, m = $.length), O = A, d = $.slice(0, A), y = d.length; y < A;) d[y++] = 0;
            P = T.slice(), P.unshift(0), g = T[0], T[1] >= $e / 2 && ++g;
            do f = 0, u = t(T, d, A, y), u < 0 ? (b = d[0], A != y && (b = b * $e + (d[1] || 0)), f = b / g | 0, f > 1 ? (f >= $e && (f = $e - 1), l = e(T, f), p = l.length, y = d.length, u = t(l, d, p, y), u == 1 && (f--, r(l, A < p ? P : T, p))) : (f == 0 && (u = f = 1), l = T.slice()), p = l.length, p < y && l.unshift(0), r(d, l, y), u == -1 && (y = d.length, u = t(T, d, A, y), u < 1 && (f++, r(d, A < y ? P : T, y))), y = d.length) : u === 0 && (f++, d = [0]), v[s++] = f, u && d[0] ? d[y++] = $[O] || 0 : (d = [$[O]], y = 1); while ((O++ < m || d[0] !== void 0) && x--)
        }
        return v[0] || v.shift(), h.e = c, ue(h, o ? a + be(h) + 1 : a)
    }
}();

function Yv(e, t) {
    var r, n, i, a, o, u, c = 0,
        s = 0,
        f = e.constructor,
        l = f.precision;
    if (be(e) > 16) throw Error(js + be(e));
    if (!e.s) return new f(He);
    for (t == null ? (de = !1, u = l) : u = t, o = new f(.03125); e.abs().gte(.1);) e = e.times(o), s += 5;
    for (n = Math.log(Yt(2, s)) / Math.LN10 * 2 + 5 | 0, u += n, r = i = a = new f(He), f.precision = u;;) {
        if (i = ue(i.times(e), u), r = r.times(++c), o = a.plus(Ot(i, r, u)), ot(o.d).slice(0, u) === ot(a.d).slice(0, u)) {
            for (; s--;) a = ue(a.times(a), u);
            return f.precision = l, t == null ? (de = !0, ue(a, l)) : a
        }
        a = o
    }
}

function be(e) {
    for (var t = e.e * he, r = e.d[0]; r >= 10; r /= 10) t++;
    return t
}

function eu(e, t, r) {
    if (t > e.LN10.sd()) throw de = !0, r && (e.precision = r), Error(Je + "LN10 precision limit exceeded");
    return ue(new e(e.LN10), t)
}

function Ct(e) {
    for (var t = ""; e--;) t += "0";
    return t
}

function Gn(e, t) {
    var r, n, i, a, o, u, c, s, f, l = 1,
        p = 10,
        h = e,
        v = h.d,
        d = h.constructor,
        y = d.precision;
    if (h.s < 1) throw Error(Je + (h.s ? "NaN" : "-Infinity"));
    if (h.eq(He)) return new d(0);
    if (t == null ? (de = !1, s = y) : s = t, h.eq(10)) return t == null && (de = !0), eu(d, s);
    if (s += p, d.precision = s, r = ot(v), n = r.charAt(0), a = be(h), Math.abs(a) < 15e14) {
        for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3;) h = h.times(e), r = ot(h.d), n = r.charAt(0), l++;
        a = be(h), n > 1 ? (h = new d("0." + r), a++) : h = new d(n + "." + r.slice(1))
    } else return c = eu(d, s + 2, y).times(a + ""), h = Gn(new d(n + "." + r.slice(1)), s - p).plus(c), d.precision = y, t == null ? (de = !0, ue(h, y)) : h;
    for (u = o = h = Ot(h.minus(He), h.plus(He), s), f = ue(h.times(h), s), i = 3;;) {
        if (o = ue(o.times(f), s), c = u.plus(Ot(o, new d(i), s)), ot(c.d).slice(0, s) === ot(u.d).slice(0, s)) return u = u.times(2), a !== 0 && (u = u.plus(eu(d, s + 2, y).times(a + ""))), u = Ot(u, new d(l), s), d.precision = y, t == null ? (de = !0, ue(u, y)) : u;
        u = c, i += 2
    }
}

function tp(e, t) {
    var r, n, i;
    for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48;) ++n;
    for (i = t.length; t.charCodeAt(i - 1) === 48;) --i;
    if (t = t.slice(n, i), t) {
        if (i -= n, r = r - n - 1, e.e = dn(r / he), e.d = [], n = (r + 1) % he, r < 0 && (n += he), n < i) {
            for (n && e.d.push(+t.slice(0, n)), i -= he; n < i;) e.d.push(+t.slice(n, n += he));
            t = t.slice(n), n = he - t.length
        } else n -= i;
        for (; n--;) t += "0";
        if (e.d.push(+t), de && (e.e > la || e.e < -la)) throw Error(js + r)
    } else e.s = 0, e.e = 0, e.d = [0];
    return e
}

function ue(e, t, r) {
    var n, i, a, o, u, c, s, f, l = e.d;
    for (o = 1, a = l[0]; a >= 10; a /= 10) o++;
    if (n = t - o, n < 0) n += he, i = t, s = l[f = 0];
    else {
        if (f = Math.ceil((n + 1) / he), a = l.length, f >= a) return e;
        for (s = a = l[f], o = 1; a >= 10; a /= 10) o++;
        n %= he, i = n - he + o
    }
    if (r !== void 0 && (a = Yt(10, o - i - 1), u = s / a % 10 | 0, c = t < 0 || l[f + 1] !== void 0 || s % a, c = r < 4 ? (u || c) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : u > 5 || u == 5 && (r == 4 || c || r == 6 && (n > 0 ? i > 0 ? s / Yt(10, o - i) : 0 : l[f - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7))), t < 1 || !l[0]) return c ? (a = be(e), l.length = 1, t = t - a - 1, l[0] = Yt(10, (he - t % he) % he), e.e = dn(-t / he) || 0) : (l.length = 1, l[0] = e.e = e.s = 0), e;
    if (n == 0 ? (l.length = f, a = 1, f--) : (l.length = f + 1, a = Yt(10, he - n), l[f] = i > 0 ? (s / Yt(10, o - i) % Yt(10, i) | 0) * a : 0), c)
        for (;;)
            if (f == 0) {
                (l[0] += a) == $e && (l[0] = 1, ++e.e);
                break
            } else {
                if (l[f] += a, l[f] != $e) break;
                l[f--] = 0, a = 1
            }
    for (n = l.length; l[--n] === 0;) l.pop();
    if (de && (e.e > la || e.e < -la)) throw Error(js + be(e));
    return e
}

function Zv(e, t) {
    var r, n, i, a, o, u, c, s, f, l, p = e.constructor,
        h = p.precision;
    if (!e.s || !t.s) return t.s ? t.s = -t.s : t = new p(e), de ? ue(t, h) : t;
    if (c = e.d, l = t.d, n = t.e, s = e.e, c = c.slice(), o = s - n, o) {
        for (f = o < 0, f ? (r = c, o = -o, u = l.length) : (r = l, n = s, u = c.length), i = Math.max(Math.ceil(h / he), u) + 2, o > i && (o = i, r.length = 1), r.reverse(), i = o; i--;) r.push(0);
        r.reverse()
    } else {
        for (i = c.length, u = l.length, f = i < u, f && (u = i), i = 0; i < u; i++)
            if (c[i] != l[i]) {
                f = c[i] < l[i];
                break
            }
        o = 0
    }
    for (f && (r = c, c = l, l = r, t.s = -t.s), u = c.length, i = l.length - u; i > 0; --i) c[u++] = 0;
    for (i = l.length; i > o;) {
        if (c[--i] < l[i]) {
            for (a = i; a && c[--a] === 0;) c[a] = $e - 1;
            --c[a], c[i] += $e
        }
        c[i] -= l[i]
    }
    for (; c[--u] === 0;) c.pop();
    for (; c[0] === 0; c.shift()) --n;
    return c[0] ? (t.d = c, t.e = n, de ? ue(t, h) : t) : new p(0)
}

function cr(e, t, r) {
    var n, i = be(e),
        a = ot(e.d),
        o = a.length;
    return t ? (r && (n = r - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + Ct(n) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (i < 0 ? "e" : "e+") + i) : i < 0 ? (a = "0." + Ct(-i - 1) + a, r && (n = r - o) > 0 && (a += Ct(n))) : i >= o ? (a += Ct(i + 1 - o), r && (n = r - i - 1) > 0 && (a = a + "." + Ct(n))) : ((n = i + 1) < o && (a = a.slice(0, n) + "." + a.slice(n)), r && (n = r - o) > 0 && (i + 1 === o && (a += "."), a += Ct(n))), e.s < 0 ? "-" + a : a
}

function rp(e, t) {
    if (e.length > t) return e.length = t, !0
}

function Jv(e) {
    var t, r, n;

    function i(a) {
        var o = this;
        if (!(o instanceof i)) return new i(a);
        if (o.constructor = i, a instanceof i) {
            o.s = a.s, o.e = a.e, o.d = (a = a.d) ? a.slice() : a;
            return
        }
        if (typeof a == "number") {
            if (a * 0 !== 0) throw Error(ir + a);
            if (a > 0) o.s = 1;
            else if (a < 0) a = -a, o.s = -1;
            else {
                o.s = 0, o.e = 0, o.d = [0];
                return
            }
            if (a === ~~a && a < 1e7) {
                o.e = 0, o.d = [a];
                return
            }
            return tp(o, a.toString())
        } else if (typeof a != "string") throw Error(ir + a);
        if (a.charCodeAt(0) === 45 ? (a = a.slice(1), o.s = -1) : o.s = 1, EI.test(a)) tp(o, a);
        else throw Error(ir + a)
    }
    if (i.prototype = U, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = Jv, i.config = i.set = jI, e === void 0 && (e = {}), e)
        for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0; t < n.length;) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
    return i.config(e), i
}

function jI(e) {
    if (!e || typeof e != "object") throw Error(Je + "Object expected");
    var t, r, n, i = ["precision", 1, hn, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
    for (t = 0; t < i.length; t += 3)
        if ((n = e[r = i[t]]) !== void 0)
            if (dn(n) === n && n >= i[t + 1] && n <= i[t + 2]) this[r] = n;
            else throw Error(ir + r + ": " + n);
    if ((n = e[r = "LN10"]) !== void 0)
        if (n == Math.LN10) this[r] = new this(n);
        else throw Error(ir + r + ": " + n);
    return this
}
var Ms = Jv(TI);
He = new Ms(1);
const ae = Ms;

function MI(e) {
    return NI(e) || kI(e) || II(e) || CI()
}

function CI() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function II(e, t) {
    if (e) {
        if (typeof e == "string") return Uu(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Uu(e, t)
    }
}

function kI(e) {
    if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e)
}

function NI(e) {
    if (Array.isArray(e)) return Uu(e)
}

function Uu(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}
var DI = function(t) {
        return t
    },
    Qv = {
        "@@functional/placeholder": !0
    },
    ey = function(t) {
        return t === Qv
    },
    np = function(t) {
        return function r() {
            return arguments.length === 0 || arguments.length === 1 && ey(arguments.length <= 0 ? void 0 : arguments[0]) ? r : t.apply(void 0, arguments)
        }
    },
    RI = function e(t, r) {
        return t === 1 ? r : np(function() {
            for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
            var o = i.filter(function(u) {
                return u !== Qv
            }).length;
            return o >= t ? r.apply(void 0, i) : e(t - o, np(function() {
                for (var u = arguments.length, c = new Array(u), s = 0; s < u; s++) c[s] = arguments[s];
                var f = i.map(function(l) {
                    return ey(l) ? c.shift() : l
                });
                return r.apply(void 0, MI(f).concat(c))
            }))
        })
    },
    yo = function(t) {
        return RI(t.length, t)
    },
    Hu = function(t, r) {
        for (var n = [], i = t; i < r; ++i) n[i - t] = i;
        return n
    },
    LI = yo(function(e, t) {
        return Array.isArray(t) ? t.map(e) : Object.keys(t).map(function(r) {
            return t[r]
        }).map(e)
    }),
    BI = function() {
        for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
        if (!r.length) return DI;
        var i = r.reverse(),
            a = i[0],
            o = i.slice(1);
        return function() {
            return o.reduce(function(u, c) {
                return c(u)
            }, a.apply(void 0, arguments))
        }
    },
    qu = function(t) {
        return Array.isArray(t) ? t.reverse() : t.split("").reverse.join("")
    },
    ty = function(t) {
        var r = null,
            n = null;
        return function() {
            for (var i = arguments.length, a = new Array(i), o = 0; o < i; o++) a[o] = arguments[o];
            return r && a.every(function(u, c) {
                return u === r[c]
            }) || (r = a, n = t.apply(void 0, a)), n
        }
    };

function FI(e) {
    var t;
    return e === 0 ? t = 1 : t = Math.floor(new ae(e).abs().log(10).toNumber()) + 1, t
}

function WI(e, t, r) {
    for (var n = new ae(e), i = 0, a = []; n.lt(t) && i < 1e5;) a.push(n.toNumber()), n = n.add(r), i++;
    return a
}
var zI = yo(function(e, t, r) {
        var n = +e,
            i = +t;
        return n + r * (i - n)
    }),
    UI = yo(function(e, t, r) {
        var n = t - +e;
        return n = n || 1 / 0, (r - e) / n
    }),
    HI = yo(function(e, t, r) {
        var n = t - +e;
        return n = n || 1 / 0, Math.max(0, Math.min(1, (r - e) / n))
    });
const mo = {
    rangeStep: WI,
    getDigitCount: FI,
    interpolateNumber: zI,
    uninterpolateNumber: UI,
    uninterpolateTruncation: HI
};

function Ku(e) {
    return GI(e) || KI(e) || ry(e) || qI()
}

function qI() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function KI(e) {
    if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e)
}

function GI(e) {
    if (Array.isArray(e)) return Gu(e)
}

function Vn(e, t) {
    return YI(e) || XI(e, t) || ry(e, t) || VI()
}

function VI() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function ry(e, t) {
    if (e) {
        if (typeof e == "string") return Gu(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Gu(e, t)
    }
}

function Gu(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function XI(e, t) {
    if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(e)))) {
        var r = [],
            n = !0,
            i = !1,
            a = void 0;
        try {
            for (var o = e[Symbol.iterator](), u; !(n = (u = o.next()).done) && (r.push(u.value), !(t && r.length === t)); n = !0);
        } catch (c) {
            i = !0, a = c
        } finally {
            try {
                !n && o.return != null && o.return()
            } finally {
                if (i) throw a
            }
        }
        return r
    }
}

function YI(e) {
    if (Array.isArray(e)) return e
}

function ny(e) {
    var t = Vn(e, 2),
        r = t[0],
        n = t[1],
        i = r,
        a = n;
    return r > n && (i = n, a = r), [i, a]
}

function iy(e, t, r) {
    if (e.lte(0)) return new ae(0);
    var n = mo.getDigitCount(e.toNumber()),
        i = new ae(10).pow(n),
        a = e.div(i),
        o = n !== 1 ? .05 : .1,
        u = new ae(Math.ceil(a.div(o).toNumber())).add(r).mul(o),
        c = u.mul(i);
    return t ? c : new ae(Math.ceil(c))
}

function ZI(e, t, r) {
    var n = 1,
        i = new ae(e);
    if (!i.isint() && r) {
        var a = Math.abs(e);
        a < 1 ? (n = new ae(10).pow(mo.getDigitCount(e) - 1), i = new ae(Math.floor(i.div(n).toNumber())).mul(n)) : a > 1 && (i = new ae(Math.floor(e)))
    } else e === 0 ? i = new ae(Math.floor((t - 1) / 2)) : r || (i = new ae(Math.floor(e)));
    var o = Math.floor((t - 1) / 2),
        u = BI(LI(function(c) {
            return i.add(new ae(c - o).mul(n)).toNumber()
        }), Hu);
    return u(0, t)
}

function ay(e, t, r, n) {
    var i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
    if (!Number.isFinite((t - e) / (r - 1))) return {
        step: new ae(0),
        tickMin: new ae(0),
        tickMax: new ae(0)
    };
    var a = iy(new ae(t).sub(e).div(r - 1), n, i),
        o;
    e <= 0 && t >= 0 ? o = new ae(0) : (o = new ae(e).add(t).div(2), o = o.sub(new ae(o).mod(a)));
    var u = Math.ceil(o.sub(e).div(a).toNumber()),
        c = Math.ceil(new ae(t).sub(o).div(a).toNumber()),
        s = u + c + 1;
    return s > r ? ay(e, t, r, n, i + 1) : (s < r && (c = t > 0 ? c + (r - s) : c, u = t > 0 ? u : u + (r - s)), {
        step: a,
        tickMin: o.sub(new ae(u).mul(a)),
        tickMax: o.add(new ae(c).mul(a))
    })
}

function JI(e) {
    var t = Vn(e, 2),
        r = t[0],
        n = t[1],
        i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6,
        a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
        o = Math.max(i, 2),
        u = ny([r, n]),
        c = Vn(u, 2),
        s = c[0],
        f = c[1];
    if (s === -1 / 0 || f === 1 / 0) {
        var l = f === 1 / 0 ? [s].concat(Ku(Hu(0, i - 1).map(function() {
            return 1 / 0
        }))) : [].concat(Ku(Hu(0, i - 1).map(function() {
            return -1 / 0
        })), [f]);
        return r > n ? qu(l) : l
    }
    if (s === f) return ZI(s, i, a);
    var p = ay(s, f, o, a),
        h = p.step,
        v = p.tickMin,
        d = p.tickMax,
        y = mo.rangeStep(v, d.add(new ae(.1).mul(h)), h);
    return r > n ? qu(y) : y
}

function QI(e, t) {
    var r = Vn(e, 2),
        n = r[0],
        i = r[1],
        a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
        o = ny([n, i]),
        u = Vn(o, 2),
        c = u[0],
        s = u[1];
    if (c === -1 / 0 || s === 1 / 0) return [n, i];
    if (c === s) return [c];
    var f = Math.max(t, 2),
        l = iy(new ae(s).sub(c).div(f - 1), a, 0),
        p = [].concat(Ku(mo.rangeStep(new ae(c), new ae(s).sub(new ae(.99).mul(l)), l)), [s]);
    return n > i ? qu(p) : p
}
var ek = ty(JI),
    tk = ty(QI),
    rk = "Invariant failed";

function sr(e, t) {
    throw new Error(rk)
}
var nk = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

function Lr(e) {
    "@babel/helpers - typeof";
    return Lr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Lr(e)
}

function fa() {
    return fa = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, fa.apply(this, arguments)
}

function ik(e, t) {
    return ck(e) || uk(e, t) || ok(e, t) || ak()
}

function ak() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function ok(e, t) {
    if (e) {
        if (typeof e == "string") return ip(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ip(e, t)
    }
}

function ip(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function uk(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function ck(e) {
    if (Array.isArray(e)) return e
}

function sk(e, t) {
    if (e == null) return {};
    var r = lk(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function lk(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function fk(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function pk(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, cy(n.key), n)
    }
}

function hk(e, t, r) {
    return t && pk(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function dk(e, t, r) {
    return t = pa(t), vk(e, oy() ? Reflect.construct(t, r || [], pa(e).constructor) : t.apply(e, r))
}

function vk(e, t) {
    if (t && (Lr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return yk(e)
}

function yk(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function oy() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (oy = function() {
        return !!e
    })()
}

function pa(e) {
    return pa = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, pa(e)
}

function mk(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Vu(e, t)
}

function Vu(e, t) {
    return Vu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Vu(e, t)
}

function uy(e, t, r) {
    return t = cy(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function cy(e) {
    var t = gk(e, "string");
    return Lr(t) == "symbol" ? t : t + ""
}

function gk(e, t) {
    if (Lr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Lr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var go = function(e) {
    function t() {
        return fk(this, t), dk(this, t, arguments)
    }
    return mk(t, e), hk(t, [{
        key: "render",
        value: function() {
            var n = this.props,
                i = n.offset,
                a = n.layout,
                o = n.width,
                u = n.dataKey,
                c = n.data,
                s = n.dataPointFormatter,
                f = n.xAxis,
                l = n.yAxis,
                p = sk(n, nk),
                h = q(p, !1);
            this.props.direction === "x" && f.type !== "number" && sr();
            var v = c.map(function(d) {
                var y = s(d, u),
                    b = y.x,
                    x = y.y,
                    w = y.value,
                    O = y.errorVal;
                if (!O) return null;
                var m = [],
                    g, A;
                if (Array.isArray(O)) {
                    var P = ik(O, 2);
                    g = P[0], A = P[1]
                } else g = A = O;
                if (a === "vertical") {
                    var _ = f.scale,
                        E = x + i,
                        $ = E + o,
                        T = E - o,
                        M = _(w - g),
                        I = _(w + A);
                    m.push({
                        x1: I,
                        y1: $,
                        x2: I,
                        y2: T
                    }), m.push({
                        x1: M,
                        y1: E,
                        x2: I,
                        y2: E
                    }), m.push({
                        x1: M,
                        y1: $,
                        x2: M,
                        y2: T
                    })
                } else if (a === "horizontal") {
                    var C = l.scale,
                        k = b + i,
                        N = k - o,
                        B = k + o,
                        F = C(w - g),
                        H = C(w + A);
                    m.push({
                        x1: N,
                        y1: H,
                        x2: B,
                        y2: H
                    }), m.push({
                        x1: k,
                        y1: F,
                        x2: k,
                        y2: H
                    }), m.push({
                        x1: N,
                        y1: F,
                        x2: B,
                        y2: F
                    })
                }
                return S.createElement(ee, fa({
                    className: "recharts-errorBar",
                    key: "bar-".concat(m.map(function(G) {
                        return "".concat(G.x1, "-").concat(G.x2, "-").concat(G.y1, "-").concat(G.y2)
                    }))
                }, h), m.map(function(G) {
                    return S.createElement("line", fa({}, G, {
                        key: "line-".concat(G.x1, "-").concat(G.x2, "-").concat(G.y1, "-").concat(G.y2)
                    }))
                }))
            });
            return S.createElement(ee, {
                className: "recharts-errorBars"
            }, v)
        }
    }])
}(S.Component);
uy(go, "defaultProps", {
    stroke: "black",
    strokeWidth: 1.5,
    width: 5,
    offset: 0,
    layout: "horizontal"
});
uy(go, "displayName", "ErrorBar");

function Xn(e) {
    "@babel/helpers - typeof";
    return Xn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Xn(e)
}

function ap(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function qt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? ap(Object(r), !0).forEach(function(n) {
            bk(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ap(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function bk(e, t, r) {
    return t = xk(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function xk(e) {
    var t = wk(e, "string");
    return Xn(t) == "symbol" ? t : t + ""
}

function wk(e, t) {
    if (Xn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Xn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var sy = function(t) {
    var r = t.children,
        n = t.formattedGraphicalItems,
        i = t.legendWidth,
        a = t.legendContent,
        o = Ue(r, Pr);
    if (!o) return null;
    var u = Pr.defaultProps,
        c = u !== void 0 ? qt(qt({}, u), o.props) : {},
        s;
    return o.props && o.props.payload ? s = o.props && o.props.payload : a === "children" ? s = (n || []).reduce(function(f, l) {
        var p = l.item,
            h = l.props,
            v = h.sectors || h.data || [];
        return f.concat(v.map(function(d) {
            return {
                type: o.props.iconType || p.props.legendType,
                value: d.name,
                color: d.fill,
                payload: d
            }
        }))
    }, []) : s = (n || []).map(function(f) {
        var l = f.item,
            p = l.type.defaultProps,
            h = p !== void 0 ? qt(qt({}, p), l.props) : {},
            v = h.dataKey,
            d = h.name,
            y = h.legendType,
            b = h.hide;
        return {
            inactive: b,
            dataKey: v,
            type: c.iconType || y || "square",
            color: Cs(l),
            value: d || v,
            payload: h
        }
    }), qt(qt(qt({}, c), Pr.getWithHeight(o, i)), {}, {
        payload: s,
        item: o
    })
};

function Yn(e) {
    "@babel/helpers - typeof";
    return Yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Yn(e)
}

function op(e) {
    return Pk(e) || Sk(e) || Ak(e) || Ok()
}

function Ok() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function Ak(e, t) {
    if (e) {
        if (typeof e == "string") return Xu(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Xu(e, t)
    }
}

function Sk(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function Pk(e) {
    if (Array.isArray(e)) return Xu(e)
}

function Xu(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function up(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function ye(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? up(Object(r), !0).forEach(function(n) {
            $r(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : up(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function $r(e, t, r) {
    return t = _k(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function _k(e) {
    var t = $k(e, "string");
    return Yn(t) == "symbol" ? t : t + ""
}

function $k(e, t) {
    if (Yn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Yn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function Se(e, t, r) {
    return Y(e) || Y(t) ? r : Pe(t) ? qe(e, t, r) : V(t) ? t(e) : r
}

function Mn(e, t, r, n) {
    var i = SI(e, function(u) {
        return Se(u, t)
    });
    if (r === "number") {
        var a = i.filter(function(u) {
            return R(u) || parseFloat(u)
        });
        return a.length ? [vo(a), kt(a)] : [1 / 0, -1 / 0]
    }
    var o = n ? i.filter(function(u) {
        return !Y(u)
    }) : i;
    return o.map(function(u) {
        return Pe(u) || u instanceof Date ? u : ""
    })
}
var Tk = function(t) {
        var r, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
            i = arguments.length > 2 ? arguments[2] : void 0,
            a = arguments.length > 3 ? arguments[3] : void 0,
            o = -1,
            u = (r = n ? .length) !== null && r !== void 0 ? r : 0;
        if (u <= 1) return 0;
        if (a && a.axisType === "angleAxis" && Math.abs(Math.abs(a.range[1] - a.range[0]) - 360) <= 1e-6)
            for (var c = a.range, s = 0; s < u; s++) {
                var f = s > 0 ? i[s - 1].coordinate : i[u - 1].coordinate,
                    l = i[s].coordinate,
                    p = s >= u - 1 ? i[0].coordinate : i[s + 1].coordinate,
                    h = void 0;
                if (Ie(l - f) !== Ie(p - l)) {
                    var v = [];
                    if (Ie(p - l) === Ie(c[1] - c[0])) {
                        h = p;
                        var d = l + c[1] - c[0];
                        v[0] = Math.min(d, (d + f) / 2), v[1] = Math.max(d, (d + f) / 2)
                    } else {
                        h = f;
                        var y = p + c[1] - c[0];
                        v[0] = Math.min(l, (y + l) / 2), v[1] = Math.max(l, (y + l) / 2)
                    }
                    var b = [Math.min(l, (h + l) / 2), Math.max(l, (h + l) / 2)];
                    if (t > b[0] && t <= b[1] || t >= v[0] && t <= v[1]) {
                        o = i[s].index;
                        break
                    }
                } else {
                    var x = Math.min(f, p),
                        w = Math.max(f, p);
                    if (t > (x + l) / 2 && t <= (w + l) / 2) {
                        o = i[s].index;
                        break
                    }
                }
            } else
                for (var O = 0; O < u; O++)
                    if (O === 0 && t <= (n[O].coordinate + n[O + 1].coordinate) / 2 || O > 0 && O < u - 1 && t > (n[O].coordinate + n[O - 1].coordinate) / 2 && t <= (n[O].coordinate + n[O + 1].coordinate) / 2 || O === u - 1 && t > (n[O].coordinate + n[O - 1].coordinate) / 2) {
                        o = n[O].index;
                        break
                    }
        return o
    },
    Cs = function(t) {
        var r, n = t,
            i = n.type.displayName,
            a = (r = t.type) !== null && r !== void 0 && r.defaultProps ? ye(ye({}, t.type.defaultProps), t.props) : t.props,
            o = a.stroke,
            u = a.fill,
            c;
        switch (i) {
            case "Line":
                c = o;
                break;
            case "Area":
            case "Radar":
                c = o && o !== "none" ? o : u;
                break;
            default:
                c = u;
                break
        }
        return c
    },
    Ek = function(t) {
        var r = t.barSize,
            n = t.totalSize,
            i = t.stackGroups,
            a = i === void 0 ? {} : i;
        if (!a) return {};
        for (var o = {}, u = Object.keys(a), c = 0, s = u.length; c < s; c++)
            for (var f = a[u[c]].stackGroups, l = Object.keys(f), p = 0, h = l.length; p < h; p++) {
                var v = f[l[p]],
                    d = v.items,
                    y = v.cateAxisId,
                    b = d.filter(function(A) {
                        return wt(A.type).indexOf("Bar") >= 0
                    });
                if (b && b.length) {
                    var x = b[0].type.defaultProps,
                        w = x !== void 0 ? ye(ye({}, x), b[0].props) : b[0].props,
                        O = w.barSize,
                        m = w[y];
                    o[m] || (o[m] = []);
                    var g = Y(O) ? r : O;
                    o[m].push({
                        item: b[0],
                        stackList: b.slice(1),
                        barSize: Y(g) ? void 0 : ke(g, n, 0)
                    })
                }
            }
        return o
    },
    jk = function(t) {
        var r = t.barGap,
            n = t.barCategoryGap,
            i = t.bandSize,
            a = t.sizeList,
            o = a === void 0 ? [] : a,
            u = t.maxBarSize,
            c = o.length;
        if (c < 1) return null;
        var s = ke(r, i, 0, !0),
            f, l = [];
        if (o[0].barSize === +o[0].barSize) {
            var p = !1,
                h = i / c,
                v = o.reduce(function(O, m) {
                    return O + m.barSize || 0
                }, 0);
            v += (c - 1) * s, v >= i && (v -= (c - 1) * s, s = 0), v >= i && h > 0 && (p = !0, h *= .9, v = c * h);
            var d = (i - v) / 2 >> 0,
                y = {
                    offset: d - s,
                    size: 0
                };
            f = o.reduce(function(O, m) {
                var g = {
                        item: m.item,
                        position: {
                            offset: y.offset + y.size + s,
                            size: p ? h : m.barSize
                        }
                    },
                    A = [].concat(op(O), [g]);
                return y = A[A.length - 1].position, m.stackList && m.stackList.length && m.stackList.forEach(function(P) {
                    A.push({
                        item: P,
                        position: y
                    })
                }), A
            }, l)
        } else {
            var b = ke(n, i, 0, !0);
            i - 2 * b - (c - 1) * s <= 0 && (s = 0);
            var x = (i - 2 * b - (c - 1) * s) / c;
            x > 1 && (x >>= 0);
            var w = u === +u ? Math.min(x, u) : x;
            f = o.reduce(function(O, m, g) {
                var A = [].concat(op(O), [{
                    item: m.item,
                    position: {
                        offset: b + (x + s) * g + (x - w) / 2,
                        size: w
                    }
                }]);
                return m.stackList && m.stackList.length && m.stackList.forEach(function(P) {
                    A.push({
                        item: P,
                        position: A[A.length - 1].position
                    })
                }), A
            }, l)
        }
        return f
    },
    Mk = function(t, r, n, i) {
        var a = n.children,
            o = n.width,
            u = n.margin,
            c = o - (u.left || 0) - (u.right || 0),
            s = sy({
                children: a,
                legendWidth: c
            });
        if (s) {
            var f = i || {},
                l = f.width,
                p = f.height,
                h = s.align,
                v = s.verticalAlign,
                d = s.layout;
            if ((d === "vertical" || d === "horizontal" && v === "middle") && h !== "center" && R(t[h])) return ye(ye({}, t), {}, $r({}, h, t[h] + (l || 0)));
            if ((d === "horizontal" || d === "vertical" && h === "center") && v !== "middle" && R(t[v])) return ye(ye({}, t), {}, $r({}, v, t[v] + (p || 0)))
        }
        return t
    },
    Ck = function(t, r, n) {
        return Y(r) ? !0 : t === "horizontal" ? r === "yAxis" : t === "vertical" || n === "x" ? r === "xAxis" : n === "y" ? r === "yAxis" : !0
    },
    ly = function(t, r, n, i, a) {
        var o = r.props.children,
            u = Ze(o, go).filter(function(s) {
                return Ck(i, a, s.props.direction)
            });
        if (u && u.length) {
            var c = u.map(function(s) {
                return s.props.dataKey
            });
            return t.reduce(function(s, f) {
                var l = Se(f, n);
                if (Y(l)) return s;
                var p = Array.isArray(l) ? [vo(l), kt(l)] : [l, l],
                    h = c.reduce(function(v, d) {
                        var y = Se(f, d, 0),
                            b = p[0] - Math.abs(Array.isArray(y) ? y[0] : y),
                            x = p[1] + Math.abs(Array.isArray(y) ? y[1] : y);
                        return [Math.min(b, v[0]), Math.max(x, v[1])]
                    }, [1 / 0, -1 / 0]);
                return [Math.min(h[0], s[0]), Math.max(h[1], s[1])]
            }, [1 / 0, -1 / 0])
        }
        return null
    },
    Ik = function(t, r, n, i, a) {
        var o = r.map(function(u) {
            return ly(t, u, n, a, i)
        }).filter(function(u) {
            return !Y(u)
        });
        return o && o.length ? o.reduce(function(u, c) {
            return [Math.min(u[0], c[0]), Math.max(u[1], c[1])]
        }, [1 / 0, -1 / 0]) : null
    },
    fy = function(t, r, n, i, a) {
        var o = r.map(function(c) {
            var s = c.props.dataKey;
            return n === "number" && s && ly(t, c, s, i) || Mn(t, s, n, a)
        });
        if (n === "number") return o.reduce(function(c, s) {
            return [Math.min(c[0], s[0]), Math.max(c[1], s[1])]
        }, [1 / 0, -1 / 0]);
        var u = {};
        return o.reduce(function(c, s) {
            for (var f = 0, l = s.length; f < l; f++) u[s[f]] || (u[s[f]] = !0, c.push(s[f]));
            return c
        }, [])
    },
    py = function(t, r) {
        return t === "horizontal" && r === "xAxis" || t === "vertical" && r === "yAxis" || t === "centric" && r === "angleAxis" || t === "radial" && r === "radiusAxis"
    },
    hy = function(t, r, n, i) {
        if (i) return t.map(function(c) {
            return c.coordinate
        });
        var a, o, u = t.map(function(c) {
            return c.coordinate === r && (a = !0), c.coordinate === n && (o = !0), c.coordinate
        });
        return a || u.push(r), o || u.push(n), u
    },
    xt = function(t, r, n) {
        if (!t) return null;
        var i = t.scale,
            a = t.duplicateDomain,
            o = t.type,
            u = t.range,
            c = t.realScaleType === "scaleBand" ? i.bandwidth() / 2 : 2,
            s = (r || n) && o === "category" && i.bandwidth ? i.bandwidth() / c : 0;
        if (s = t.axisType === "angleAxis" && u ? .length >= 2 ? Ie(u[0] - u[1]) * 2 * s : s, r && (t.ticks || t.niceTicks)) {
            var f = (t.ticks || t.niceTicks).map(function(l) {
                var p = a ? a.indexOf(l) : l;
                return {
                    coordinate: i(p) + s,
                    value: l,
                    offset: s
                }
            });
            return f.filter(function(l) {
                return !un(l.coordinate)
            })
        }
        return t.isCategorical && t.categoricalDomain ? t.categoricalDomain.map(function(l, p) {
            return {
                coordinate: i(l) + s,
                value: l,
                index: p,
                offset: s
            }
        }) : i.ticks && !n ? i.ticks(t.tickCount).map(function(l) {
            return {
                coordinate: i(l) + s,
                value: l,
                offset: s
            }
        }) : i.domain().map(function(l, p) {
            return {
                coordinate: i(l) + s,
                value: a ? a[l] : l,
                index: p,
                offset: s
            }
        })
    },
    tu = new WeakMap,
    Ci = function(t, r) {
        if (typeof r != "function") return t;
        tu.has(t) || tu.set(t, new WeakMap);
        var n = tu.get(t);
        if (n.has(r)) return n.get(r);
        var i = function() {
            t.apply(void 0, arguments), r.apply(void 0, arguments)
        };
        return n.set(r, i), i
    },
    dy = function(t, r, n) {
        var i = t.scale,
            a = t.type,
            o = t.layout,
            u = t.axisType;
        if (i === "auto") return o === "radial" && u === "radiusAxis" ? {
            scale: zn(),
            realScaleType: "band"
        } : o === "radial" && u === "angleAxis" ? {
            scale: oa(),
            realScaleType: "linear"
        } : a === "category" && r && (r.indexOf("LineChart") >= 0 || r.indexOf("AreaChart") >= 0 || r.indexOf("ComposedChart") >= 0 && !n) ? {
            scale: jn(),
            realScaleType: "point"
        } : a === "category" ? {
            scale: zn(),
            realScaleType: "band"
        } : {
            scale: oa(),
            realScaleType: "linear"
        };
        if (ar(i)) {
            var c = "scale".concat(eo(i));
            return {
                scale: (ep[c] || jn)(),
                realScaleType: ep[c] ? c : "point"
            }
        }
        return V(i) ? {
            scale: i
        } : {
            scale: jn(),
            realScaleType: "point"
        }
    },
    cp = 1e-4,
    vy = function(t) {
        var r = t.domain();
        if (!(!r || r.length <= 2)) {
            var n = r.length,
                i = t.range(),
                a = Math.min(i[0], i[1]) - cp,
                o = Math.max(i[0], i[1]) + cp,
                u = t(r[0]),
                c = t(r[n - 1]);
            (u < a || u > o || c < a || c > o) && t.domain([r[0], r[n - 1]])
        }
    },
    kk = function(t, r) {
        if (!t) return null;
        for (var n = 0, i = t.length; n < i; n++)
            if (t[n].item === r) return t[n].position;
        return null
    },
    Nk = function(t, r) {
        if (!r || r.length !== 2 || !R(r[0]) || !R(r[1])) return t;
        var n = Math.min(r[0], r[1]),
            i = Math.max(r[0], r[1]),
            a = [t[0], t[1]];
        return (!R(t[0]) || t[0] < n) && (a[0] = n), (!R(t[1]) || t[1] > i) && (a[1] = i), a[0] > i && (a[0] = i), a[1] < n && (a[1] = n), a
    },
    Dk = function(t) {
        var r = t.length;
        if (!(r <= 0))
            for (var n = 0, i = t[0].length; n < i; ++n)
                for (var a = 0, o = 0, u = 0; u < r; ++u) {
                    var c = un(t[u][n][1]) ? t[u][n][0] : t[u][n][1];
                    c >= 0 ? (t[u][n][0] = a, t[u][n][1] = a + c, a = t[u][n][1]) : (t[u][n][0] = o, t[u][n][1] = o + c, o = t[u][n][1])
                }
    },
    Rk = function(t) {
        var r = t.length;
        if (!(r <= 0))
            for (var n = 0, i = t[0].length; n < i; ++n)
                for (var a = 0, o = 0; o < r; ++o) {
                    var u = un(t[o][n][1]) ? t[o][n][0] : t[o][n][1];
                    u >= 0 ? (t[o][n][0] = a, t[o][n][1] = a + u, a = t[o][n][1]) : (t[o][n][0] = 0, t[o][n][1] = 0)
                }
    },
    Lk = {
        sign: Dk,
        expand: nO,
        none: Er,
        silhouette: iO,
        wiggle: aO,
        positive: Rk
    },
    Bk = function(t, r, n) {
        var i = r.map(function(u) {
                return u.props.dataKey
            }),
            a = Lk[n],
            o = rO().keys(i).value(function(u, c) {
                return +Se(u, c, 0)
            }).order(xu).offset(a);
        return o(t)
    },
    Fk = function(t, r, n, i, a, o) {
        if (!t) return null;
        var u = o ? r.reverse() : r,
            c = {},
            s = u.reduce(function(l, p) {
                var h, v = (h = p.type) !== null && h !== void 0 && h.defaultProps ? ye(ye({}, p.type.defaultProps), p.props) : p.props,
                    d = v.stackId,
                    y = v.hide;
                if (y) return l;
                var b = v[n],
                    x = l[b] || {
                        hasStack: !1,
                        stackGroups: {}
                    };
                if (Pe(d)) {
                    var w = x.stackGroups[d] || {
                        numericAxisId: n,
                        cateAxisId: i,
                        items: []
                    };
                    w.items.push(p), x.hasStack = !0, x.stackGroups[d] = w
                } else x.stackGroups[cn("_stackId_")] = {
                    numericAxisId: n,
                    cateAxisId: i,
                    items: [p]
                };
                return ye(ye({}, l), {}, $r({}, b, x))
            }, c),
            f = {};
        return Object.keys(s).reduce(function(l, p) {
            var h = s[p];
            if (h.hasStack) {
                var v = {};
                h.stackGroups = Object.keys(h.stackGroups).reduce(function(d, y) {
                    var b = h.stackGroups[y];
                    return ye(ye({}, d), {}, $r({}, y, {
                        numericAxisId: n,
                        cateAxisId: i,
                        items: b.items,
                        stackedData: Bk(t, b.items, a)
                    }))
                }, v)
            }
            return ye(ye({}, l), {}, $r({}, p, h))
        }, f)
    },
    yy = function(t, r) {
        var n = r.realScaleType,
            i = r.type,
            a = r.tickCount,
            o = r.originalDomain,
            u = r.allowDecimals,
            c = n || r.scale;
        if (c !== "auto" && c !== "linear") return null;
        if (a && i === "number" && o && (o[0] === "auto" || o[1] === "auto")) {
            var s = t.domain();
            if (!s.length) return null;
            var f = ek(s, a, u);
            return t.domain([vo(f), kt(f)]), {
                niceTicks: f
            }
        }
        if (a && i === "number") {
            var l = t.domain(),
                p = tk(l, a, u);
            return {
                niceTicks: p
            }
        }
        return null
    };

function sp(e) {
    var t = e.axis,
        r = e.ticks,
        n = e.bandSize,
        i = e.entry,
        a = e.index,
        o = e.dataKey;
    if (t.type === "category") {
        if (!t.allowDuplicatedCategory && t.dataKey && !Y(i[t.dataKey])) {
            var u = Bi(r, "value", i[t.dataKey]);
            if (u) return u.coordinate + n / 2
        }
        return r[a] ? r[a].coordinate + n / 2 : null
    }
    var c = Se(i, Y(o) ? t.dataKey : o);
    return Y(c) ? null : t.scale(c)
}
var lp = function(t) {
        var r = t.axis,
            n = t.ticks,
            i = t.offset,
            a = t.bandSize,
            o = t.entry,
            u = t.index;
        if (r.type === "category") return n[u] ? n[u].coordinate + i : null;
        var c = Se(o, r.dataKey, r.domain[u]);
        return Y(c) ? null : r.scale(c) - a / 2 + i
    },
    Wk = function(t) {
        var r = t.numericAxis,
            n = r.scale.domain();
        if (r.type === "number") {
            var i = Math.min(n[0], n[1]),
                a = Math.max(n[0], n[1]);
            return i <= 0 && a >= 0 ? 0 : a < 0 ? a : i
        }
        return n[0]
    },
    zk = function(t, r) {
        var n, i = (n = t.type) !== null && n !== void 0 && n.defaultProps ? ye(ye({}, t.type.defaultProps), t.props) : t.props,
            a = i.stackId;
        if (Pe(a)) {
            var o = r[a];
            if (o) {
                var u = o.items.indexOf(t);
                return u >= 0 ? o.stackedData[u] : null
            }
        }
        return null
    },
    Uk = function(t) {
        return t.reduce(function(r, n) {
            return [vo(n.concat([r[0]]).filter(R)), kt(n.concat([r[1]]).filter(R))]
        }, [1 / 0, -1 / 0])
    },
    my = function(t, r, n) {
        return Object.keys(t).reduce(function(i, a) {
            var o = t[a],
                u = o.stackedData,
                c = u.reduce(function(s, f) {
                    var l = Uk(f.slice(r, n + 1));
                    return [Math.min(s[0], l[0]), Math.max(s[1], l[1])]
                }, [1 / 0, -1 / 0]);
            return [Math.min(c[0], i[0]), Math.max(c[1], i[1])]
        }, [1 / 0, -1 / 0]).map(function(i) {
            return i === 1 / 0 || i === -1 / 0 ? 0 : i
        })
    },
    fp = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
    pp = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
    Yu = function(t, r, n) {
        if (V(t)) return t(r, n);
        if (!Array.isArray(t)) return r;
        var i = [];
        if (R(t[0])) i[0] = n ? t[0] : Math.min(t[0], r[0]);
        else if (fp.test(t[0])) {
            var a = +fp.exec(t[0])[1];
            i[0] = r[0] - a
        } else V(t[0]) ? i[0] = t[0](r[0]) : i[0] = r[0];
        if (R(t[1])) i[1] = n ? t[1] : Math.max(t[1], r[1]);
        else if (pp.test(t[1])) {
            var o = +pp.exec(t[1])[1];
            i[1] = r[1] + o
        } else V(t[1]) ? i[1] = t[1](r[1]) : i[1] = r[1];
        return i
    },
    ha = function(t, r, n) {
        if (t && t.scale && t.scale.bandwidth) {
            var i = t.scale.bandwidth();
            if (!n || i > 0) return i
        }
        if (t && r && r.length >= 2) {
            for (var a = as(r, function(l) {
                    return l.coordinate
                }), o = 1 / 0, u = 1, c = a.length; u < c; u++) {
                var s = a[u],
                    f = a[u - 1];
                o = Math.min((s.coordinate || 0) - (f.coordinate || 0), o)
            }
            return o === 1 / 0 ? 0 : o
        }
        return n ? void 0 : 0
    },
    hp = function(t, r, n) {
        return !t || !t.length || Rr(t, qe(n, "type.defaultProps.domain")) ? r : t
    },
    gy = function(t, r) {
        var n = t.type.defaultProps ? ye(ye({}, t.type.defaultProps), t.props) : t.props,
            i = n.dataKey,
            a = n.name,
            o = n.unit,
            u = n.formatter,
            c = n.tooltipType,
            s = n.chartType,
            f = n.hide;
        return ye(ye({}, q(t, !1)), {}, {
            dataKey: i,
            unit: o,
            formatter: u,
            name: a || i,
            color: Cs(t),
            value: Se(r, i),
            type: c,
            payload: r,
            chartType: s,
            hide: f
        })
    };

function Zn(e) {
    "@babel/helpers - typeof";
    return Zn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Zn(e)
}

function dp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function mt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? dp(Object(r), !0).forEach(function(n) {
            by(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : dp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function by(e, t, r) {
    return t = Hk(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Hk(e) {
    var t = qk(e, "string");
    return Zn(t) == "symbol" ? t : t + ""
}

function qk(e, t) {
    if (Zn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Zn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function Kk(e, t) {
    return Yk(e) || Xk(e, t) || Vk(e, t) || Gk()
}

function Gk() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function Vk(e, t) {
    if (e) {
        if (typeof e == "string") return vp(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return vp(e, t)
    }
}

function vp(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function Xk(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function Yk(e) {
    if (Array.isArray(e)) return e
}
var da = Math.PI / 180,
    Zk = function(t) {
        return t * 180 / Math.PI
    },
    le = function(t, r, n, i) {
        return {
            x: t + Math.cos(-da * i) * n,
            y: r + Math.sin(-da * i) * n
        }
    },
    xy = function(t, r) {
        var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0
        };
        return Math.min(Math.abs(t - (n.left || 0) - (n.right || 0)), Math.abs(r - (n.top || 0) - (n.bottom || 0))) / 2
    },
    Jk = function(t, r, n, i, a) {
        var o = t.width,
            u = t.height,
            c = t.startAngle,
            s = t.endAngle,
            f = ke(t.cx, o, o / 2),
            l = ke(t.cy, u, u / 2),
            p = xy(o, u, n),
            h = ke(t.innerRadius, p, 0),
            v = ke(t.outerRadius, p, p * .8),
            d = Object.keys(r);
        return d.reduce(function(y, b) {
            var x = r[b],
                w = x.domain,
                O = x.reversed,
                m;
            if (Y(x.range)) i === "angleAxis" ? m = [c, s] : i === "radiusAxis" && (m = [h, v]), O && (m = [m[1], m[0]]);
            else {
                m = x.range;
                var g = m,
                    A = Kk(g, 2);
                c = A[0], s = A[1]
            }
            var P = dy(x, a),
                _ = P.realScaleType,
                E = P.scale;
            E.domain(w).range(m), vy(E);
            var $ = yy(E, mt(mt({}, x), {}, {
                    realScaleType: _
                })),
                T = mt(mt(mt({}, x), $), {}, {
                    range: m,
                    radius: v,
                    realScaleType: _,
                    scale: E,
                    cx: f,
                    cy: l,
                    innerRadius: h,
                    outerRadius: v,
                    startAngle: c,
                    endAngle: s
                });
            return mt(mt({}, y), {}, by({}, b, T))
        }, {})
    },
    Qk = function(t, r) {
        var n = t.x,
            i = t.y,
            a = r.x,
            o = r.y;
        return Math.sqrt(Math.pow(n - a, 2) + Math.pow(i - o, 2))
    },
    e2 = function(t, r) {
        var n = t.x,
            i = t.y,
            a = r.cx,
            o = r.cy,
            u = Qk({
                x: n,
                y: i
            }, {
                x: a,
                y: o
            });
        if (u <= 0) return {
            radius: u
        };
        var c = (n - a) / u,
            s = Math.acos(c);
        return i > o && (s = 2 * Math.PI - s), {
            radius: u,
            angle: Zk(s),
            angleInRadian: s
        }
    },
    t2 = function(t) {
        var r = t.startAngle,
            n = t.endAngle,
            i = Math.floor(r / 360),
            a = Math.floor(n / 360),
            o = Math.min(i, a);
        return {
            startAngle: r - o * 360,
            endAngle: n - o * 360
        }
    },
    r2 = function(t, r) {
        var n = r.startAngle,
            i = r.endAngle,
            a = Math.floor(n / 360),
            o = Math.floor(i / 360),
            u = Math.min(a, o);
        return t + u * 360
    },
    yp = function(t, r) {
        var n = t.x,
            i = t.y,
            a = e2({
                x: n,
                y: i
            }, r),
            o = a.radius,
            u = a.angle,
            c = r.innerRadius,
            s = r.outerRadius;
        if (o < c || o > s) return !1;
        if (o === 0) return !0;
        var f = t2(r),
            l = f.startAngle,
            p = f.endAngle,
            h = u,
            v;
        if (l <= p) {
            for (; h > p;) h -= 360;
            for (; h < l;) h += 360;
            v = h >= l && h <= p
        } else {
            for (; h > l;) h -= 360;
            for (; h < p;) h += 360;
            v = h >= p && h <= l
        }
        return v ? mt(mt({}, r), {}, {
            radius: o,
            angle: r2(h, r)
        }) : null
    },
    wy = function(t) {
        return !L.isValidElement(t) && !V(t) && typeof t != "boolean" ? t.className : ""
    };

function Jn(e) {
    "@babel/helpers - typeof";
    return Jn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Jn(e)
}
var n2 = ["offset"];

function i2(e) {
    return c2(e) || u2(e) || o2(e) || a2()
}

function a2() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function o2(e, t) {
    if (e) {
        if (typeof e == "string") return Zu(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Zu(e, t)
    }
}

function u2(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function c2(e) {
    if (Array.isArray(e)) return Zu(e)
}

function Zu(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function s2(e, t) {
    if (e == null) return {};
    var r = l2(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function l2(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function mp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Ae(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? mp(Object(r), !0).forEach(function(n) {
            f2(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : mp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function f2(e, t, r) {
    return t = p2(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function p2(e) {
    var t = h2(e, "string");
    return Jn(t) == "symbol" ? t : t + ""
}

function h2(e, t) {
    if (Jn(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Jn(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function Qn() {
    return Qn = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Qn.apply(this, arguments)
}
var d2 = function(t) {
        var r = t.value,
            n = t.formatter,
            i = Y(t.children) ? r : t.children;
        return V(n) ? n(i) : i
    },
    v2 = function(t, r) {
        var n = Ie(r - t),
            i = Math.min(Math.abs(r - t), 360);
        return n * i
    },
    y2 = function(t, r, n) {
        var i = t.position,
            a = t.viewBox,
            o = t.offset,
            u = t.className,
            c = a,
            s = c.cx,
            f = c.cy,
            l = c.innerRadius,
            p = c.outerRadius,
            h = c.startAngle,
            v = c.endAngle,
            d = c.clockWise,
            y = (l + p) / 2,
            b = v2(h, v),
            x = b >= 0 ? 1 : -1,
            w, O;
        i === "insideStart" ? (w = h + x * o, O = d) : i === "insideEnd" ? (w = v - x * o, O = !d) : i === "end" && (w = v + x * o, O = d), O = b <= 0 ? O : !O;
        var m = le(s, f, y, w),
            g = le(s, f, y, w + (O ? 1 : -1) * 359),
            A = "M".concat(m.x, ",").concat(m.y, `
    A`).concat(y, ",").concat(y, ",0,1,").concat(O ? 0 : 1, `,
    `).concat(g.x, ",").concat(g.y),
            P = Y(t.id) ? cn("recharts-radial-line-") : t.id;
        return S.createElement("text", Qn({}, n, {
            dominantBaseline: "central",
            className: J("recharts-radial-bar-label", u)
        }), S.createElement("defs", null, S.createElement("path", {
            id: P,
            d: A
        })), S.createElement("textPath", {
            xlinkHref: "#".concat(P)
        }, r))
    },
    m2 = function(t) {
        var r = t.viewBox,
            n = t.offset,
            i = t.position,
            a = r,
            o = a.cx,
            u = a.cy,
            c = a.innerRadius,
            s = a.outerRadius,
            f = a.startAngle,
            l = a.endAngle,
            p = (f + l) / 2;
        if (i === "outside") {
            var h = le(o, u, s + n, p),
                v = h.x,
                d = h.y;
            return {
                x: v,
                y: d,
                textAnchor: v >= o ? "start" : "end",
                verticalAnchor: "middle"
            }
        }
        if (i === "center") return {
            x: o,
            y: u,
            textAnchor: "middle",
            verticalAnchor: "middle"
        };
        if (i === "centerTop") return {
            x: o,
            y: u,
            textAnchor: "middle",
            verticalAnchor: "start"
        };
        if (i === "centerBottom") return {
            x: o,
            y: u,
            textAnchor: "middle",
            verticalAnchor: "end"
        };
        var y = (c + s) / 2,
            b = le(o, u, y, p),
            x = b.x,
            w = b.y;
        return {
            x,
            y: w,
            textAnchor: "middle",
            verticalAnchor: "middle"
        }
    },
    g2 = function(t) {
        var r = t.viewBox,
            n = t.parentViewBox,
            i = t.offset,
            a = t.position,
            o = r,
            u = o.x,
            c = o.y,
            s = o.width,
            f = o.height,
            l = f >= 0 ? 1 : -1,
            p = l * i,
            h = l > 0 ? "end" : "start",
            v = l > 0 ? "start" : "end",
            d = s >= 0 ? 1 : -1,
            y = d * i,
            b = d > 0 ? "end" : "start",
            x = d > 0 ? "start" : "end";
        if (a === "top") {
            var w = {
                x: u + s / 2,
                y: c - l * i,
                textAnchor: "middle",
                verticalAnchor: h
            };
            return Ae(Ae({}, w), n ? {
                height: Math.max(c - n.y, 0),
                width: s
            } : {})
        }
        if (a === "bottom") {
            var O = {
                x: u + s / 2,
                y: c + f + p,
                textAnchor: "middle",
                verticalAnchor: v
            };
            return Ae(Ae({}, O), n ? {
                height: Math.max(n.y + n.height - (c + f), 0),
                width: s
            } : {})
        }
        if (a === "left") {
            var m = {
                x: u - y,
                y: c + f / 2,
                textAnchor: b,
                verticalAnchor: "middle"
            };
            return Ae(Ae({}, m), n ? {
                width: Math.max(m.x - n.x, 0),
                height: f
            } : {})
        }
        if (a === "right") {
            var g = {
                x: u + s + y,
                y: c + f / 2,
                textAnchor: x,
                verticalAnchor: "middle"
            };
            return Ae(Ae({}, g), n ? {
                width: Math.max(n.x + n.width - g.x, 0),
                height: f
            } : {})
        }
        var A = n ? {
            width: s,
            height: f
        } : {};
        return a === "insideLeft" ? Ae({
            x: u + y,
            y: c + f / 2,
            textAnchor: x,
            verticalAnchor: "middle"
        }, A) : a === "insideRight" ? Ae({
            x: u + s - y,
            y: c + f / 2,
            textAnchor: b,
            verticalAnchor: "middle"
        }, A) : a === "insideTop" ? Ae({
            x: u + s / 2,
            y: c + p,
            textAnchor: "middle",
            verticalAnchor: v
        }, A) : a === "insideBottom" ? Ae({
            x: u + s / 2,
            y: c + f - p,
            textAnchor: "middle",
            verticalAnchor: h
        }, A) : a === "insideTopLeft" ? Ae({
            x: u + y,
            y: c + p,
            textAnchor: x,
            verticalAnchor: v
        }, A) : a === "insideTopRight" ? Ae({
            x: u + s - y,
            y: c + p,
            textAnchor: b,
            verticalAnchor: v
        }, A) : a === "insideBottomLeft" ? Ae({
            x: u + y,
            y: c + f - p,
            textAnchor: x,
            verticalAnchor: h
        }, A) : a === "insideBottomRight" ? Ae({
            x: u + s - y,
            y: c + f - p,
            textAnchor: b,
            verticalAnchor: h
        }, A) : rn(a) && (R(a.x) || Jt(a.x)) && (R(a.y) || Jt(a.y)) ? Ae({
            x: u + ke(a.x, s),
            y: c + ke(a.y, f),
            textAnchor: "end",
            verticalAnchor: "end"
        }, A) : Ae({
            x: u + s / 2,
            y: c + f / 2,
            textAnchor: "middle",
            verticalAnchor: "middle"
        }, A)
    },
    b2 = function(t) {
        return "cx" in t && R(t.cx)
    };

function Te(e) {
    var t = e.offset,
        r = t === void 0 ? 5 : t,
        n = s2(e, n2),
        i = Ae({
            offset: r
        }, n),
        a = i.viewBox,
        o = i.position,
        u = i.value,
        c = i.children,
        s = i.content,
        f = i.className,
        l = f === void 0 ? "" : f,
        p = i.textBreakAll;
    if (!a || Y(u) && Y(c) && !L.isValidElement(s) && !V(s)) return null;
    if (L.isValidElement(s)) return L.cloneElement(s, i);
    var h;
    if (V(s)) {
        if (h = L.createElement(s, i), L.isValidElement(h)) return h
    } else h = d2(i);
    var v = b2(a),
        d = q(i, !0);
    if (v && (o === "insideStart" || o === "insideEnd" || o === "end")) return y2(i, h, d);
    var y = v ? m2(i) : g2(i);
    return S.createElement(ur, Qn({
        className: J("recharts-label", l)
    }, d, y, {
        breakAll: p
    }), h)
}
Te.displayName = "Label";
var Oy = function(t) {
        var r = t.cx,
            n = t.cy,
            i = t.angle,
            a = t.startAngle,
            o = t.endAngle,
            u = t.r,
            c = t.radius,
            s = t.innerRadius,
            f = t.outerRadius,
            l = t.x,
            p = t.y,
            h = t.top,
            v = t.left,
            d = t.width,
            y = t.height,
            b = t.clockWise,
            x = t.labelViewBox;
        if (x) return x;
        if (R(d) && R(y)) {
            if (R(l) && R(p)) return {
                x: l,
                y: p,
                width: d,
                height: y
            };
            if (R(h) && R(v)) return {
                x: h,
                y: v,
                width: d,
                height: y
            }
        }
        return R(l) && R(p) ? {
            x: l,
            y: p,
            width: 0,
            height: 0
        } : R(r) && R(n) ? {
            cx: r,
            cy: n,
            startAngle: a || i || 0,
            endAngle: o || i || 0,
            innerRadius: s || 0,
            outerRadius: f || c || u || 0,
            clockWise: b
        } : t.viewBox ? t.viewBox : {}
    },
    x2 = function(t, r) {
        return t ? t === !0 ? S.createElement(Te, {
            key: "label-implicit",
            viewBox: r
        }) : Pe(t) ? S.createElement(Te, {
            key: "label-implicit",
            viewBox: r,
            value: t
        }) : L.isValidElement(t) ? t.type === Te ? L.cloneElement(t, {
            key: "label-implicit",
            viewBox: r
        }) : S.createElement(Te, {
            key: "label-implicit",
            content: t,
            viewBox: r
        }) : V(t) ? S.createElement(Te, {
            key: "label-implicit",
            content: t,
            viewBox: r
        }) : rn(t) ? S.createElement(Te, Qn({
            viewBox: r
        }, t, {
            key: "label-implicit"
        })) : null : null
    },
    w2 = function(t, r) {
        var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
        if (!t || !t.children && n && !t.label) return null;
        var i = t.children,
            a = Oy(t),
            o = Ze(i, Te).map(function(c, s) {
                return L.cloneElement(c, {
                    viewBox: r || a,
                    key: "label-".concat(s)
                })
            });
        if (!n) return o;
        var u = x2(t.label, r || a);
        return [u].concat(i2(o))
    };
Te.parseViewBox = Oy;
Te.renderCallByParent = w2;

function O2(e) {
    var t = e == null ? 0 : e.length;
    return t ? e[t - 1] : void 0
}
var A2 = O2;
const S2 = oe(A2);

function ei(e) {
    "@babel/helpers - typeof";
    return ei = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ei(e)
}
var P2 = ["valueAccessor"],
    _2 = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

function $2(e) {
    return M2(e) || j2(e) || E2(e) || T2()
}

function T2() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function E2(e, t) {
    if (e) {
        if (typeof e == "string") return Ju(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Ju(e, t)
    }
}

function j2(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function M2(e) {
    if (Array.isArray(e)) return Ju(e)
}

function Ju(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function va() {
    return va = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, va.apply(this, arguments)
}

function gp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function bp(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? gp(Object(r), !0).forEach(function(n) {
            C2(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : gp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function C2(e, t, r) {
    return t = I2(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function I2(e) {
    var t = k2(e, "string");
    return ei(t) == "symbol" ? t : t + ""
}

function k2(e, t) {
    if (ei(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ei(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function xp(e, t) {
    if (e == null) return {};
    var r = N2(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function N2(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}
var D2 = function(t) {
    return Array.isArray(t.value) ? S2(t.value) : t.value
};

function At(e) {
    var t = e.valueAccessor,
        r = t === void 0 ? D2 : t,
        n = xp(e, P2),
        i = n.data,
        a = n.dataKey,
        o = n.clockWise,
        u = n.id,
        c = n.textBreakAll,
        s = xp(n, _2);
    return !i || !i.length ? null : S.createElement(ee, {
        className: "recharts-label-list"
    }, i.map(function(f, l) {
        var p = Y(a) ? r(f, l) : Se(f && f.payload, a),
            h = Y(u) ? {} : {
                id: "".concat(u, "-").concat(l)
            };
        return S.createElement(Te, va({}, q(f, !0), s, h, {
            parentViewBox: f.parentViewBox,
            value: p,
            textBreakAll: c,
            viewBox: Te.parseViewBox(Y(o) ? f : bp(bp({}, f), {}, {
                clockWise: o
            })),
            key: "label-".concat(l),
            index: l
        }))
    }))
}
At.displayName = "LabelList";

function R2(e, t) {
    return e ? e === !0 ? S.createElement(At, {
        key: "labelList-implicit",
        data: t
    }) : S.isValidElement(e) || V(e) ? S.createElement(At, {
        key: "labelList-implicit",
        data: t,
        content: e
    }) : rn(e) ? S.createElement(At, va({
        data: t
    }, e, {
        key: "labelList-implicit"
    })) : null : null
}

function L2(e, t) {
    var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    if (!e || !e.children && r && !e.label) return null;
    var n = e.children,
        i = Ze(n, At).map(function(o, u) {
            return L.cloneElement(o, {
                data: t,
                key: "labelList-".concat(u)
            })
        });
    if (!r) return i;
    var a = R2(e.label, t);
    return [a].concat($2(i))
}
At.renderCallByParent = L2;

function ti(e) {
    "@babel/helpers - typeof";
    return ti = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ti(e)
}

function Qu() {
    return Qu = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Qu.apply(this, arguments)
}

function wp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Op(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? wp(Object(r), !0).forEach(function(n) {
            B2(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : wp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function B2(e, t, r) {
    return t = F2(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function F2(e) {
    var t = W2(e, "string");
    return ti(t) == "symbol" ? t : t + ""
}

function W2(e, t) {
    if (ti(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ti(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var z2 = function(t, r) {
        var n = Ie(r - t),
            i = Math.min(Math.abs(r - t), 359.999);
        return n * i
    },
    Ii = function(t) {
        var r = t.cx,
            n = t.cy,
            i = t.radius,
            a = t.angle,
            o = t.sign,
            u = t.isExternal,
            c = t.cornerRadius,
            s = t.cornerIsExternal,
            f = c * (u ? 1 : -1) + i,
            l = Math.asin(c / f) / da,
            p = s ? a : a + o * l,
            h = le(r, n, f, p),
            v = le(r, n, i, p),
            d = s ? a - o * l : a,
            y = le(r, n, f * Math.cos(l * da), d);
        return {
            center: h,
            circleTangency: v,
            lineTangency: y,
            theta: l
        }
    },
    Ay = function(t) {
        var r = t.cx,
            n = t.cy,
            i = t.innerRadius,
            a = t.outerRadius,
            o = t.startAngle,
            u = t.endAngle,
            c = z2(o, u),
            s = o + c,
            f = le(r, n, a, o),
            l = le(r, n, a, s),
            p = "M ".concat(f.x, ",").concat(f.y, `
    A `).concat(a, ",").concat(a, `,0,
    `).concat(+(Math.abs(c) > 180), ",").concat(+(o > s), `,
    `).concat(l.x, ",").concat(l.y, `
  `);
        if (i > 0) {
            var h = le(r, n, i, o),
                v = le(r, n, i, s);
            p += "L ".concat(v.x, ",").concat(v.y, `
            A `).concat(i, ",").concat(i, `,0,
            `).concat(+(Math.abs(c) > 180), ",").concat(+(o <= s), `,
            `).concat(h.x, ",").concat(h.y, " Z")
        } else p += "L ".concat(r, ",").concat(n, " Z");
        return p
    },
    U2 = function(t) {
        var r = t.cx,
            n = t.cy,
            i = t.innerRadius,
            a = t.outerRadius,
            o = t.cornerRadius,
            u = t.forceCornerRadius,
            c = t.cornerIsExternal,
            s = t.startAngle,
            f = t.endAngle,
            l = Ie(f - s),
            p = Ii({
                cx: r,
                cy: n,
                radius: a,
                angle: s,
                sign: l,
                cornerRadius: o,
                cornerIsExternal: c
            }),
            h = p.circleTangency,
            v = p.lineTangency,
            d = p.theta,
            y = Ii({
                cx: r,
                cy: n,
                radius: a,
                angle: f,
                sign: -l,
                cornerRadius: o,
                cornerIsExternal: c
            }),
            b = y.circleTangency,
            x = y.lineTangency,
            w = y.theta,
            O = c ? Math.abs(s - f) : Math.abs(s - f) - d - w;
        if (O < 0) return u ? "M ".concat(v.x, ",").concat(v.y, `
        a`).concat(o, ",").concat(o, ",0,0,1,").concat(o * 2, `,0
        a`).concat(o, ",").concat(o, ",0,0,1,").concat(-o * 2, `,0
      `) : Ay({
            cx: r,
            cy: n,
            innerRadius: i,
            outerRadius: a,
            startAngle: s,
            endAngle: f
        });
        var m = "M ".concat(v.x, ",").concat(v.y, `
    A`).concat(o, ",").concat(o, ",0,0,").concat(+(l < 0), ",").concat(h.x, ",").concat(h.y, `
    A`).concat(a, ",").concat(a, ",0,").concat(+(O > 180), ",").concat(+(l < 0), ",").concat(b.x, ",").concat(b.y, `
    A`).concat(o, ",").concat(o, ",0,0,").concat(+(l < 0), ",").concat(x.x, ",").concat(x.y, `
  `);
        if (i > 0) {
            var g = Ii({
                    cx: r,
                    cy: n,
                    radius: i,
                    angle: s,
                    sign: l,
                    isExternal: !0,
                    cornerRadius: o,
                    cornerIsExternal: c
                }),
                A = g.circleTangency,
                P = g.lineTangency,
                _ = g.theta,
                E = Ii({
                    cx: r,
                    cy: n,
                    radius: i,
                    angle: f,
                    sign: -l,
                    isExternal: !0,
                    cornerRadius: o,
                    cornerIsExternal: c
                }),
                $ = E.circleTangency,
                T = E.lineTangency,
                M = E.theta,
                I = c ? Math.abs(s - f) : Math.abs(s - f) - _ - M;
            if (I < 0 && o === 0) return "".concat(m, "L").concat(r, ",").concat(n, "Z");
            m += "L".concat(T.x, ",").concat(T.y, `
      A`).concat(o, ",").concat(o, ",0,0,").concat(+(l < 0), ",").concat($.x, ",").concat($.y, `
      A`).concat(i, ",").concat(i, ",0,").concat(+(I > 180), ",").concat(+(l > 0), ",").concat(A.x, ",").concat(A.y, `
      A`).concat(o, ",").concat(o, ",0,0,").concat(+(l < 0), ",").concat(P.x, ",").concat(P.y, "Z")
        } else m += "L".concat(r, ",").concat(n, "Z");
        return m
    },
    H2 = {
        cx: 0,
        cy: 0,
        innerRadius: 0,
        outerRadius: 0,
        startAngle: 0,
        endAngle: 0,
        cornerRadius: 0,
        forceCornerRadius: !1,
        cornerIsExternal: !1
    },
    Sy = function(t) {
        var r = Op(Op({}, H2), t),
            n = r.cx,
            i = r.cy,
            a = r.innerRadius,
            o = r.outerRadius,
            u = r.cornerRadius,
            c = r.forceCornerRadius,
            s = r.cornerIsExternal,
            f = r.startAngle,
            l = r.endAngle,
            p = r.className;
        if (o < a || f === l) return null;
        var h = J("recharts-sector", p),
            v = o - a,
            d = ke(u, v, 0, !0),
            y;
        return d > 0 && Math.abs(f - l) < 360 ? y = U2({
            cx: n,
            cy: i,
            innerRadius: a,
            outerRadius: o,
            cornerRadius: Math.min(d, v / 2),
            forceCornerRadius: c,
            cornerIsExternal: s,
            startAngle: f,
            endAngle: l
        }) : y = Ay({
            cx: n,
            cy: i,
            innerRadius: a,
            outerRadius: o,
            startAngle: f,
            endAngle: l
        }), S.createElement("path", Qu({}, q(r, !0), {
            className: h,
            d: y,
            role: "img"
        }))
    };

function ri(e) {
    "@babel/helpers - typeof";
    return ri = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ri(e)
}

function ec() {
    return ec = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, ec.apply(this, arguments)
}

function Ap(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Sp(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ap(Object(r), !0).forEach(function(n) {
            q2(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ap(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function q2(e, t, r) {
    return t = K2(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function K2(e) {
    var t = G2(e, "string");
    return ri(t) == "symbol" ? t : t + ""
}

function G2(e, t) {
    if (ri(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ri(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var Pp = {
        curveBasisClosed: qw,
        curveBasisOpen: Kw,
        curveBasis: Hw,
        curveBumpX: jw,
        curveBumpY: Mw,
        curveLinearClosed: Gw,
        curveLinear: ro,
        curveMonotoneX: Vw,
        curveMonotoneY: Xw,
        curveNatural: Yw,
        curveStep: Zw,
        curveStepAfter: Qw,
        curveStepBefore: Jw
    },
    ki = function(t) {
        return t.x === +t.x && t.y === +t.y
    },
    Sn = function(t) {
        return t.x
    },
    Pn = function(t) {
        return t.y
    },
    V2 = function(t, r) {
        if (V(t)) return t;
        var n = "curve".concat(eo(t));
        return (n === "curveMonotone" || n === "curveBump") && r ? Pp["".concat(n).concat(r === "vertical" ? "Y" : "X")] : Pp[n] || ro
    },
    X2 = function(t) {
        var r = t.type,
            n = r === void 0 ? "linear" : r,
            i = t.points,
            a = i === void 0 ? [] : i,
            o = t.baseLine,
            u = t.layout,
            c = t.connectNulls,
            s = c === void 0 ? !1 : c,
            f = V2(n, u),
            l = s ? a.filter(function(d) {
                return ki(d)
            }) : a,
            p;
        if (Array.isArray(o)) {
            var h = s ? o.filter(function(d) {
                    return ki(d)
                }) : o,
                v = l.map(function(d, y) {
                    return Sp(Sp({}, d), {}, {
                        base: h[y]
                    })
                });
            return u === "vertical" ? p = Si().y(Pn).x1(Sn).x0(function(d) {
                return d.base.x
            }) : p = Si().x(Sn).y1(Pn).y0(function(d) {
                return d.base.y
            }), p.defined(ki).curve(f), p(v)
        }
        return u === "vertical" && R(o) ? p = Si().y(Pn).x1(Sn).x0(o) : R(o) ? p = Si().x(Sn).y1(Pn).y0(o) : p = gd().x(Sn).y(Pn), p.defined(ki).curve(f), p(l)
    },
    Tr = function(t) {
        var r = t.className,
            n = t.points,
            i = t.path,
            a = t.pathRef;
        if ((!n || !n.length) && !i) return null;
        var o = n && n.length ? X2(t) : i;
        return L.createElement("path", ec({}, q(t, !1), Fi(t), {
            className: J("recharts-curve", r),
            d: o,
            ref: a
        }))
    },
    Py = {
        exports: {}
    },
    Y2 = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED",
    Z2 = Y2,
    J2 = Z2;

function _y() {}

function $y() {}
$y.resetWarningCache = _y;
var Q2 = function() {
    function e(n, i, a, o, u, c) {
        if (c !== J2) {
            var s = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
            throw s.name = "Invariant Violation", s
        }
    }
    e.isRequired = e;

    function t() {
        return e
    }
    var r = {
        array: e,
        bigint: e,
        bool: e,
        func: e,
        number: e,
        object: e,
        string: e,
        symbol: e,
        any: e,
        arrayOf: t,
        element: e,
        elementType: e,
        instanceOf: t,
        node: e,
        objectOf: t,
        oneOf: t,
        oneOfType: t,
        shape: t,
        exact: t,
        checkPropTypes: $y,
        resetWarningCache: _y
    };
    return r.PropTypes = r, r
};
Py.exports = Q2();
var eN = Py.exports;
const ne = oe(eN);
var tN = Object.getOwnPropertyNames,
    rN = Object.getOwnPropertySymbols,
    nN = Object.prototype.hasOwnProperty;

function _p(e, t) {
    return function(n, i, a) {
        return e(n, i, a) && t(n, i, a)
    }
}

function Ni(e) {
    return function(r, n, i) {
        if (!r || !n || typeof r != "object" || typeof n != "object") return e(r, n, i);
        var a = i.cache,
            o = a.get(r),
            u = a.get(n);
        if (o && u) return o === n && u === r;
        a.set(r, n), a.set(n, r);
        var c = e(r, n, i);
        return a.delete(r), a.delete(n), c
    }
}

function $p(e) {
    return tN(e).concat(rN(e))
}
var Ty = Object.hasOwn || function(e, t) {
    return nN.call(e, t)
};

function vn(e, t) {
    return e || t ? e === t : e === t || e !== e && t !== t
}
var Ey = "_owner",
    Tp = Object.getOwnPropertyDescriptor,
    Ep = Object.keys;

function iN(e, t, r) {
    var n = e.length;
    if (t.length !== n) return !1;
    for (; n-- > 0;)
        if (!r.equals(e[n], t[n], n, n, e, t, r)) return !1;
    return !0
}

function aN(e, t) {
    return vn(e.getTime(), t.getTime())
}

function jp(e, t, r) {
    if (e.size !== t.size) return !1;
    for (var n = {}, i = e.entries(), a = 0, o, u;
        (o = i.next()) && !o.done;) {
        for (var c = t.entries(), s = !1, f = 0;
            (u = c.next()) && !u.done;) {
            var l = o.value,
                p = l[0],
                h = l[1],
                v = u.value,
                d = v[0],
                y = v[1];
            !s && !n[f] && (s = r.equals(p, d, a, f, e, t, r) && r.equals(h, y, p, d, e, t, r)) && (n[f] = !0), f++
        }
        if (!s) return !1;
        a++
    }
    return !0
}

function oN(e, t, r) {
    var n = Ep(e),
        i = n.length;
    if (Ep(t).length !== i) return !1;
    for (var a; i-- > 0;)
        if (a = n[i], a === Ey && (e.$$typeof || t.$$typeof) && e.$$typeof !== t.$$typeof || !Ty(t, a) || !r.equals(e[a], t[a], a, a, e, t, r)) return !1;
    return !0
}

function _n(e, t, r) {
    var n = $p(e),
        i = n.length;
    if ($p(t).length !== i) return !1;
    for (var a, o, u; i-- > 0;)
        if (a = n[i], a === Ey && (e.$$typeof || t.$$typeof) && e.$$typeof !== t.$$typeof || !Ty(t, a) || !r.equals(e[a], t[a], a, a, e, t, r) || (o = Tp(e, a), u = Tp(t, a), (o || u) && (!o || !u || o.configurable !== u.configurable || o.enumerable !== u.enumerable || o.writable !== u.writable))) return !1;
    return !0
}

function uN(e, t) {
    return vn(e.valueOf(), t.valueOf())
}

function cN(e, t) {
    return e.source === t.source && e.flags === t.flags
}

function Mp(e, t, r) {
    if (e.size !== t.size) return !1;
    for (var n = {}, i = e.values(), a, o;
        (a = i.next()) && !a.done;) {
        for (var u = t.values(), c = !1, s = 0;
            (o = u.next()) && !o.done;) !c && !n[s] && (c = r.equals(a.value, o.value, a.value, o.value, e, t, r)) && (n[s] = !0), s++;
        if (!c) return !1
    }
    return !0
}

function sN(e, t) {
    var r = e.length;
    if (t.length !== r) return !1;
    for (; r-- > 0;)
        if (e[r] !== t[r]) return !1;
    return !0
}
var lN = "[object Arguments]",
    fN = "[object Boolean]",
    pN = "[object Date]",
    hN = "[object Map]",
    dN = "[object Number]",
    vN = "[object Object]",
    yN = "[object RegExp]",
    mN = "[object Set]",
    gN = "[object String]",
    bN = Array.isArray,
    Cp = typeof ArrayBuffer == "function" && ArrayBuffer.isView ? ArrayBuffer.isView : null,
    Ip = Object.assign,
    xN = Object.prototype.toString.call.bind(Object.prototype.toString);

function wN(e) {
    var t = e.areArraysEqual,
        r = e.areDatesEqual,
        n = e.areMapsEqual,
        i = e.areObjectsEqual,
        a = e.arePrimitiveWrappersEqual,
        o = e.areRegExpsEqual,
        u = e.areSetsEqual,
        c = e.areTypedArraysEqual;
    return function(f, l, p) {
        if (f === l) return !0;
        if (f == null || l == null || typeof f != "object" || typeof l != "object") return f !== f && l !== l;
        var h = f.constructor;
        if (h !== l.constructor) return !1;
        if (h === Object) return i(f, l, p);
        if (bN(f)) return t(f, l, p);
        if (Cp != null && Cp(f)) return c(f, l, p);
        if (h === Date) return r(f, l, p);
        if (h === RegExp) return o(f, l, p);
        if (h === Map) return n(f, l, p);
        if (h === Set) return u(f, l, p);
        var v = xN(f);
        return v === pN ? r(f, l, p) : v === yN ? o(f, l, p) : v === hN ? n(f, l, p) : v === mN ? u(f, l, p) : v === vN ? typeof f.then != "function" && typeof l.then != "function" && i(f, l, p) : v === lN ? i(f, l, p) : v === fN || v === dN || v === gN ? a(f, l, p) : !1
    }
}

function ON(e) {
    var t = e.circular,
        r = e.createCustomConfig,
        n = e.strict,
        i = {
            areArraysEqual: n ? _n : iN,
            areDatesEqual: aN,
            areMapsEqual: n ? _p(jp, _n) : jp,
            areObjectsEqual: n ? _n : oN,
            arePrimitiveWrappersEqual: uN,
            areRegExpsEqual: cN,
            areSetsEqual: n ? _p(Mp, _n) : Mp,
            areTypedArraysEqual: n ? _n : sN
        };
    if (r && (i = Ip({}, i, r(i))), t) {
        var a = Ni(i.areArraysEqual),
            o = Ni(i.areMapsEqual),
            u = Ni(i.areObjectsEqual),
            c = Ni(i.areSetsEqual);
        i = Ip({}, i, {
            areArraysEqual: a,
            areMapsEqual: o,
            areObjectsEqual: u,
            areSetsEqual: c
        })
    }
    return i
}

function AN(e) {
    return function(t, r, n, i, a, o, u) {
        return e(t, r, u)
    }
}

function SN(e) {
    var t = e.circular,
        r = e.comparator,
        n = e.createState,
        i = e.equals,
        a = e.strict;
    if (n) return function(c, s) {
        var f = n(),
            l = f.cache,
            p = l === void 0 ? t ? new WeakMap : void 0 : l,
            h = f.meta;
        return r(c, s, {
            cache: p,
            equals: i,
            meta: h,
            strict: a
        })
    };
    if (t) return function(c, s) {
        return r(c, s, {
            cache: new WeakMap,
            equals: i,
            meta: void 0,
            strict: a
        })
    };
    var o = {
        cache: void 0,
        equals: i,
        meta: void 0,
        strict: a
    };
    return function(c, s) {
        return r(c, s, o)
    }
}
var PN = Ft();
Ft({
    strict: !0
});
Ft({
    circular: !0
});
Ft({
    circular: !0,
    strict: !0
});
Ft({
    createInternalComparator: function() {
        return vn
    }
});
Ft({
    strict: !0,
    createInternalComparator: function() {
        return vn
    }
});
Ft({
    circular: !0,
    createInternalComparator: function() {
        return vn
    }
});
Ft({
    circular: !0,
    createInternalComparator: function() {
        return vn
    },
    strict: !0
});

function Ft(e) {
    e === void 0 && (e = {});
    var t = e.circular,
        r = t === void 0 ? !1 : t,
        n = e.createInternalComparator,
        i = e.createState,
        a = e.strict,
        o = a === void 0 ? !1 : a,
        u = ON(e),
        c = wN(u),
        s = n ? n(c) : AN(c);
    return SN({
        circular: r,
        comparator: c,
        createState: i,
        equals: s,
        strict: o
    })
}

function _N(e) {
    typeof requestAnimationFrame < "u" && requestAnimationFrame(e)
}

function kp(e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
        r = -1,
        n = function i(a) {
            r < 0 && (r = a), a - r > t ? (e(a), r = -1) : _N(i)
        };
    requestAnimationFrame(n)
}

function tc(e) {
    "@babel/helpers - typeof";
    return tc = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, tc(e)
}

function $N(e) {
    return MN(e) || jN(e) || EN(e) || TN()
}

function TN() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function EN(e, t) {
    if (e) {
        if (typeof e == "string") return Np(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Np(e, t)
    }
}

function Np(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function jN(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function MN(e) {
    if (Array.isArray(e)) return e
}

function CN() {
    var e = {},
        t = function() {
            return null
        },
        r = !1,
        n = function i(a) {
            if (!r) {
                if (Array.isArray(a)) {
                    if (!a.length) return;
                    var o = a,
                        u = $N(o),
                        c = u[0],
                        s = u.slice(1);
                    if (typeof c == "number") {
                        kp(i.bind(null, s), c);
                        return
                    }
                    i(c), kp(i.bind(null, s));
                    return
                }
                tc(a) === "object" && (e = a, t(e)), typeof a == "function" && a()
            }
        };
    return {
        stop: function() {
            r = !0
        },
        start: function(a) {
            r = !1, n(a)
        },
        subscribe: function(a) {
            return t = a,
                function() {
                    t = function() {
                        return null
                    }
                }
        }
    }
}

function ni(e) {
    "@babel/helpers - typeof";
    return ni = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ni(e)
}

function Dp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Rp(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Dp(Object(r), !0).forEach(function(n) {
            jy(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Dp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function jy(e, t, r) {
    return t = IN(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function IN(e) {
    var t = kN(e, "string");
    return ni(t) === "symbol" ? t : String(t)
}

function kN(e, t) {
    if (ni(e) !== "object" || e === null) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ni(n) !== "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var NN = function(t, r) {
        return [Object.keys(t), Object.keys(r)].reduce(function(n, i) {
            return n.filter(function(a) {
                return i.includes(a)
            })
        })
    },
    DN = function(t) {
        return t
    },
    RN = function(t) {
        return t.replace(/([A-Z])/g, function(r) {
            return "-".concat(r.toLowerCase())
        })
    },
    Cn = function(t, r) {
        return Object.keys(r).reduce(function(n, i) {
            return Rp(Rp({}, n), {}, jy({}, i, t(i, r[i])))
        }, {})
    },
    Lp = function(t, r, n) {
        return t.map(function(i) {
            return "".concat(RN(i), " ").concat(r, "ms ").concat(n)
        }).join(",")
    };

function LN(e, t) {
    return WN(e) || FN(e, t) || My(e, t) || BN()
}

function BN() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function FN(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function WN(e) {
    if (Array.isArray(e)) return e
}

function zN(e) {
    return qN(e) || HN(e) || My(e) || UN()
}

function UN() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function My(e, t) {
    if (e) {
        if (typeof e == "string") return rc(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return rc(e, t)
    }
}

function HN(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function qN(e) {
    if (Array.isArray(e)) return rc(e)
}

function rc(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}
var ya = 1e-4,
    Cy = function(t, r) {
        return [0, 3 * t, 3 * r - 6 * t, 3 * t - 3 * r + 1]
    },
    Iy = function(t, r) {
        return t.map(function(n, i) {
            return n * Math.pow(r, i)
        }).reduce(function(n, i) {
            return n + i
        })
    },
    Bp = function(t, r) {
        return function(n) {
            var i = Cy(t, r);
            return Iy(i, n)
        }
    },
    KN = function(t, r) {
        return function(n) {
            var i = Cy(t, r),
                a = [].concat(zN(i.map(function(o, u) {
                    return o * u
                }).slice(1)), [0]);
            return Iy(a, n)
        }
    },
    Fp = function() {
        for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
        var i = r[0],
            a = r[1],
            o = r[2],
            u = r[3];
        if (r.length === 1) switch (r[0]) {
            case "linear":
                i = 0, a = 0, o = 1, u = 1;
                break;
            case "ease":
                i = .25, a = .1, o = .25, u = 1;
                break;
            case "ease-in":
                i = .42, a = 0, o = 1, u = 1;
                break;
            case "ease-out":
                i = .42, a = 0, o = .58, u = 1;
                break;
            case "ease-in-out":
                i = 0, a = 0, o = .58, u = 1;
                break;
            default:
                {
                    var c = r[0].split("(");
                    if (c[0] === "cubic-bezier" && c[1].split(")")[0].split(",").length === 4) {
                        var s = c[1].split(")")[0].split(",").map(function(y) {
                                return parseFloat(y)
                            }),
                            f = LN(s, 4);
                        i = f[0], a = f[1], o = f[2], u = f[3]
                    }
                }
        }
        var l = Bp(i, o),
            p = Bp(a, u),
            h = KN(i, o),
            v = function(b) {
                return b > 1 ? 1 : b < 0 ? 0 : b
            },
            d = function(b) {
                for (var x = b > 1 ? 1 : b, w = x, O = 0; O < 8; ++O) {
                    var m = l(w) - x,
                        g = h(w);
                    if (Math.abs(m - x) < ya || g < ya) return p(w);
                    w = v(w - m / g)
                }
                return p(w)
            };
        return d.isStepper = !1, d
    },
    GN = function() {
        var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
            r = t.stiff,
            n = r === void 0 ? 100 : r,
            i = t.damping,
            a = i === void 0 ? 8 : i,
            o = t.dt,
            u = o === void 0 ? 17 : o,
            c = function(f, l, p) {
                var h = -(f - l) * n,
                    v = p * a,
                    d = p + (h - v) * u / 1e3,
                    y = p * u / 1e3 + f;
                return Math.abs(y - l) < ya && Math.abs(d) < ya ? [l, 0] : [y, d]
            };
        return c.isStepper = !0, c.dt = u, c
    },
    VN = function() {
        for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
        var i = r[0];
        if (typeof i == "string") switch (i) {
            case "ease":
            case "ease-in-out":
            case "ease-out":
            case "ease-in":
            case "linear":
                return Fp(i);
            case "spring":
                return GN();
            default:
                if (i.split("(")[0] === "cubic-bezier") return Fp(i)
        }
        return typeof i == "function" ? i : null
    };

function ii(e) {
    "@babel/helpers - typeof";
    return ii = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ii(e)
}

function Wp(e) {
    return ZN(e) || YN(e) || ky(e) || XN()
}

function XN() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function YN(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function ZN(e) {
    if (Array.isArray(e)) return ic(e)
}

function zp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function je(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? zp(Object(r), !0).forEach(function(n) {
            nc(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : zp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function nc(e, t, r) {
    return t = JN(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function JN(e) {
    var t = QN(e, "string");
    return ii(t) === "symbol" ? t : String(t)
}

function QN(e, t) {
    if (ii(e) !== "object" || e === null) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ii(n) !== "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function eD(e, t) {
    return nD(e) || rD(e, t) || ky(e, t) || tD()
}

function tD() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function ky(e, t) {
    if (e) {
        if (typeof e == "string") return ic(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ic(e, t)
    }
}

function ic(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function rD(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function nD(e) {
    if (Array.isArray(e)) return e
}
var ma = function(t, r, n) {
        return t + (r - t) * n
    },
    ac = function(t) {
        var r = t.from,
            n = t.to;
        return r !== n
    },
    iD = function e(t, r, n) {
        var i = Cn(function(a, o) {
            if (ac(o)) {
                var u = t(o.from, o.to, o.velocity),
                    c = eD(u, 2),
                    s = c[0],
                    f = c[1];
                return je(je({}, o), {}, {
                    from: s,
                    velocity: f
                })
            }
            return o
        }, r);
        return n < 1 ? Cn(function(a, o) {
            return ac(o) ? je(je({}, o), {}, {
                velocity: ma(o.velocity, i[a].velocity, n),
                from: ma(o.from, i[a].from, n)
            }) : o
        }, r) : e(t, i, n - 1)
    };
const aD = function(e, t, r, n, i) {
    var a = NN(e, t),
        o = a.reduce(function(y, b) {
            return je(je({}, y), {}, nc({}, b, [e[b], t[b]]))
        }, {}),
        u = a.reduce(function(y, b) {
            return je(je({}, y), {}, nc({}, b, {
                from: e[b],
                velocity: 0,
                to: t[b]
            }))
        }, {}),
        c = -1,
        s, f, l = function() {
            return null
        },
        p = function() {
            return Cn(function(b, x) {
                return x.from
            }, u)
        },
        h = function() {
            return !Object.values(u).filter(ac).length
        },
        v = function(b) {
            s || (s = b);
            var x = b - s,
                w = x / r.dt;
            u = iD(r, u, w), i(je(je(je({}, e), t), p())), s = b, h() || (c = requestAnimationFrame(l))
        },
        d = function(b) {
            f || (f = b);
            var x = (b - f) / n,
                w = Cn(function(m, g) {
                    return ma.apply(void 0, Wp(g).concat([r(x)]))
                }, o);
            if (i(je(je(je({}, e), t), w)), x < 1) c = requestAnimationFrame(l);
            else {
                var O = Cn(function(m, g) {
                    return ma.apply(void 0, Wp(g).concat([r(1)]))
                }, o);
                i(je(je(je({}, e), t), O))
            }
        };
    return l = r.isStepper ? v : d,
        function() {
            return requestAnimationFrame(l),
                function() {
                    cancelAnimationFrame(c)
                }
        }
};

function Br(e) {
    "@babel/helpers - typeof";
    return Br = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Br(e)
}
var oD = ["children", "begin", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

function uD(e, t) {
    if (e == null) return {};
    var r = cD(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function cD(e, t) {
    if (e == null) return {};
    var r = {},
        n = Object.keys(e),
        i, a;
    for (a = 0; a < n.length; a++) i = n[a], !(t.indexOf(i) >= 0) && (r[i] = e[i]);
    return r
}

function ru(e) {
    return pD(e) || fD(e) || lD(e) || sD()
}

function sD() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function lD(e, t) {
    if (e) {
        if (typeof e == "string") return oc(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return oc(e, t)
    }
}

function fD(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function pD(e) {
    if (Array.isArray(e)) return oc(e)
}

function oc(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function Up(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function tt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Up(Object(r), !0).forEach(function(n) {
            Tn(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Up(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function Tn(e, t, r) {
    return t = Ny(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function hD(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function dD(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Ny(n.key), n)
    }
}

function vD(e, t, r) {
    return t && dD(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function Ny(e) {
    var t = yD(e, "string");
    return Br(t) === "symbol" ? t : String(t)
}

function yD(e, t) {
    if (Br(e) !== "object" || e === null) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Br(n) !== "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function mD(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && uc(e, t)
}

function uc(e, t) {
    return uc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, uc(e, t)
}

function gD(e) {
    var t = bD();
    return function() {
        var n = ga(e),
            i;
        if (t) {
            var a = ga(this).constructor;
            i = Reflect.construct(n, arguments, a)
        } else i = n.apply(this, arguments);
        return cc(this, i)
    }
}

function cc(e, t) {
    if (t && (Br(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return sc(e)
}

function sc(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function bD() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
    if (typeof Proxy == "function") return !0;
    try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0
    } catch {
        return !1
    }
}

function ga(e) {
    return ga = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, ga(e)
}
var pt = function(e) {
    mD(r, e);
    var t = gD(r);

    function r(n, i) {
        var a;
        hD(this, r), a = t.call(this, n, i);
        var o = a.props,
            u = o.isActive,
            c = o.attributeName,
            s = o.from,
            f = o.to,
            l = o.steps,
            p = o.children,
            h = o.duration;
        if (a.handleStyleChange = a.handleStyleChange.bind(sc(a)), a.changeStyle = a.changeStyle.bind(sc(a)), !u || h <= 0) return a.state = {
            style: {}
        }, typeof p == "function" && (a.state = {
            style: f
        }), cc(a);
        if (l && l.length) a.state = {
            style: l[0].style
        };
        else if (s) {
            if (typeof p == "function") return a.state = {
                style: s
            }, cc(a);
            a.state = {
                style: c ? Tn({}, c, s) : s
            }
        } else a.state = {
            style: {}
        };
        return a
    }
    return vD(r, [{
        key: "componentDidMount",
        value: function() {
            var i = this.props,
                a = i.isActive,
                o = i.canBegin;
            this.mounted = !0, !(!a || !o) && this.runAnimation(this.props)
        }
    }, {
        key: "componentDidUpdate",
        value: function(i) {
            var a = this.props,
                o = a.isActive,
                u = a.canBegin,
                c = a.attributeName,
                s = a.shouldReAnimate,
                f = a.to,
                l = a.from,
                p = this.state.style;
            if (u) {
                if (!o) {
                    var h = {
                        style: c ? Tn({}, c, f) : f
                    };
                    this.state && p && (c && p[c] !== f || !c && p !== f) && this.setState(h);
                    return
                }
                if (!(PN(i.to, f) && i.canBegin && i.isActive)) {
                    var v = !i.canBegin || !i.isActive;
                    this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                    var d = v || s ? l : i.to;
                    if (this.state && p) {
                        var y = {
                            style: c ? Tn({}, c, d) : d
                        };
                        (c && p[c] !== d || !c && p !== d) && this.setState(y)
                    }
                    this.runAnimation(tt(tt({}, this.props), {}, {
                        from: d,
                        begin: 0
                    }))
                }
            }
        }
    }, {
        key: "componentWillUnmount",
        value: function() {
            this.mounted = !1;
            var i = this.props.onAnimationEnd;
            this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), i && i()
        }
    }, {
        key: "handleStyleChange",
        value: function(i) {
            this.changeStyle(i)
        }
    }, {
        key: "changeStyle",
        value: function(i) {
            this.mounted && this.setState({
                style: i
            })
        }
    }, {
        key: "runJSAnimation",
        value: function(i) {
            var a = this,
                o = i.from,
                u = i.to,
                c = i.duration,
                s = i.easing,
                f = i.begin,
                l = i.onAnimationEnd,
                p = i.onAnimationStart,
                h = aD(o, u, VN(s), c, this.changeStyle),
                v = function() {
                    a.stopJSAnimation = h()
                };
            this.manager.start([p, f, v, c, l])
        }
    }, {
        key: "runStepAnimation",
        value: function(i) {
            var a = this,
                o = i.steps,
                u = i.begin,
                c = i.onAnimationStart,
                s = o[0],
                f = s.style,
                l = s.duration,
                p = l === void 0 ? 0 : l,
                h = function(d, y, b) {
                    if (b === 0) return d;
                    var x = y.duration,
                        w = y.easing,
                        O = w === void 0 ? "ease" : w,
                        m = y.style,
                        g = y.properties,
                        A = y.onAnimationEnd,
                        P = b > 0 ? o[b - 1] : y,
                        _ = g || Object.keys(m);
                    if (typeof O == "function" || O === "spring") return [].concat(ru(d), [a.runJSAnimation.bind(a, {
                        from: P.style,
                        to: m,
                        duration: x,
                        easing: O
                    }), x]);
                    var E = Lp(_, x, O),
                        $ = tt(tt(tt({}, P.style), m), {}, {
                            transition: E
                        });
                    return [].concat(ru(d), [$, x, A]).filter(DN)
                };
            return this.manager.start([c].concat(ru(o.reduce(h, [f, Math.max(p, u)])), [i.onAnimationEnd]))
        }
    }, {
        key: "runAnimation",
        value: function(i) {
            this.manager || (this.manager = CN());
            var a = i.begin,
                o = i.duration,
                u = i.attributeName,
                c = i.to,
                s = i.easing,
                f = i.onAnimationStart,
                l = i.onAnimationEnd,
                p = i.steps,
                h = i.children,
                v = this.manager;
            if (this.unSubscribe = v.subscribe(this.handleStyleChange), typeof s == "function" || typeof h == "function" || s === "spring") {
                this.runJSAnimation(i);
                return
            }
            if (p.length > 1) {
                this.runStepAnimation(i);
                return
            }
            var d = u ? Tn({}, u, c) : c,
                y = Lp(Object.keys(d), o, s);
            v.start([f, a, tt(tt({}, d), {}, {
                transition: y
            }), o, l])
        }
    }, {
        key: "render",
        value: function() {
            var i = this.props,
                a = i.children;
            i.begin;
            var o = i.duration;
            i.attributeName, i.easing;
            var u = i.isActive;
            i.steps, i.from, i.to, i.canBegin, i.onAnimationEnd, i.shouldReAnimate, i.onAnimationReStart;
            var c = uD(i, oD),
                s = L.Children.count(a),
                f = this.state.style;
            if (typeof a == "function") return a(f);
            if (!u || s === 0 || o <= 0) return a;
            var l = function(h) {
                var v = h.props,
                    d = v.style,
                    y = d === void 0 ? {} : d,
                    b = v.className,
                    x = L.cloneElement(h, tt(tt({}, c), {}, {
                        style: tt(tt({}, y), f),
                        className: b
                    }));
                return x
            };
            return s === 1 ? l(L.Children.only(a)) : S.createElement("div", null, L.Children.map(a, function(p) {
                return l(p)
            }))
        }
    }]), r
}(L.PureComponent);
pt.displayName = "Animate";
pt.defaultProps = {
    begin: 0,
    duration: 1e3,
    from: "",
    to: "",
    attributeName: "",
    easing: "ease",
    isActive: !0,
    canBegin: !0,
    steps: [],
    onAnimationEnd: function() {},
    onAnimationStart: function() {}
};
pt.propTypes = {
    from: ne.oneOfType([ne.object, ne.string]),
    to: ne.oneOfType([ne.object, ne.string]),
    attributeName: ne.string,
    duration: ne.number,
    begin: ne.number,
    easing: ne.oneOfType([ne.string, ne.func]),
    steps: ne.arrayOf(ne.shape({
        duration: ne.number.isRequired,
        style: ne.object.isRequired,
        easing: ne.oneOfType([ne.oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), ne.func]),
        properties: ne.arrayOf("string"),
        onAnimationEnd: ne.func
    })),
    children: ne.oneOfType([ne.node, ne.func]),
    isActive: ne.bool,
    canBegin: ne.bool,
    onAnimationEnd: ne.func,
    shouldReAnimate: ne.bool,
    onAnimationStart: ne.func,
    onAnimationReStart: ne.func
};

function ai(e) {
    "@babel/helpers - typeof";
    return ai = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ai(e)
}

function ba() {
    return ba = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, ba.apply(this, arguments)
}

function xD(e, t) {
    return SD(e) || AD(e, t) || OD(e, t) || wD()
}

function wD() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function OD(e, t) {
    if (e) {
        if (typeof e == "string") return Hp(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Hp(e, t)
    }
}

function Hp(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function AD(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function SD(e) {
    if (Array.isArray(e)) return e
}

function qp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Kp(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? qp(Object(r), !0).forEach(function(n) {
            PD(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : qp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function PD(e, t, r) {
    return t = _D(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function _D(e) {
    var t = $D(e, "string");
    return ai(t) == "symbol" ? t : t + ""
}

function $D(e, t) {
    if (ai(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ai(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var Gp = function(t, r, n, i, a) {
        var o = Math.min(Math.abs(n) / 2, Math.abs(i) / 2),
            u = i >= 0 ? 1 : -1,
            c = n >= 0 ? 1 : -1,
            s = i >= 0 && n >= 0 || i < 0 && n < 0 ? 1 : 0,
            f;
        if (o > 0 && a instanceof Array) {
            for (var l = [0, 0, 0, 0], p = 0, h = 4; p < h; p++) l[p] = a[p] > o ? o : a[p];
            f = "M".concat(t, ",").concat(r + u * l[0]), l[0] > 0 && (f += "A ".concat(l[0], ",").concat(l[0], ",0,0,").concat(s, ",").concat(t + c * l[0], ",").concat(r)), f += "L ".concat(t + n - c * l[1], ",").concat(r), l[1] > 0 && (f += "A ".concat(l[1], ",").concat(l[1], ",0,0,").concat(s, `,
        `).concat(t + n, ",").concat(r + u * l[1])), f += "L ".concat(t + n, ",").concat(r + i - u * l[2]), l[2] > 0 && (f += "A ".concat(l[2], ",").concat(l[2], ",0,0,").concat(s, `,
        `).concat(t + n - c * l[2], ",").concat(r + i)), f += "L ".concat(t + c * l[3], ",").concat(r + i), l[3] > 0 && (f += "A ".concat(l[3], ",").concat(l[3], ",0,0,").concat(s, `,
        `).concat(t, ",").concat(r + i - u * l[3])), f += "Z"
        } else if (o > 0 && a === +a && a > 0) {
            var v = Math.min(o, a);
            f = "M ".concat(t, ",").concat(r + u * v, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(s, ",").concat(t + c * v, ",").concat(r, `
            L `).concat(t + n - c * v, ",").concat(r, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(s, ",").concat(t + n, ",").concat(r + u * v, `
            L `).concat(t + n, ",").concat(r + i - u * v, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(s, ",").concat(t + n - c * v, ",").concat(r + i, `
            L `).concat(t + c * v, ",").concat(r + i, `
            A `).concat(v, ",").concat(v, ",0,0,").concat(s, ",").concat(t, ",").concat(r + i - u * v, " Z")
        } else f = "M ".concat(t, ",").concat(r, " h ").concat(n, " v ").concat(i, " h ").concat(-n, " Z");
        return f
    },
    TD = function(t, r) {
        if (!t || !r) return !1;
        var n = t.x,
            i = t.y,
            a = r.x,
            o = r.y,
            u = r.width,
            c = r.height;
        if (Math.abs(u) > 0 && Math.abs(c) > 0) {
            var s = Math.min(a, a + u),
                f = Math.max(a, a + u),
                l = Math.min(o, o + c),
                p = Math.max(o, o + c);
            return n >= s && n <= f && i >= l && i <= p
        }
        return !1
    },
    ED = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        radius: 0,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: "ease"
    },
    Is = function(t) {
        var r = Kp(Kp({}, ED), t),
            n = L.useRef(),
            i = L.useState(-1),
            a = xD(i, 2),
            o = a[0],
            u = a[1];
        L.useEffect(function() {
            if (n.current && n.current.getTotalLength) try {
                var O = n.current.getTotalLength();
                O && u(O)
            } catch {}
        }, []);
        var c = r.x,
            s = r.y,
            f = r.width,
            l = r.height,
            p = r.radius,
            h = r.className,
            v = r.animationEasing,
            d = r.animationDuration,
            y = r.animationBegin,
            b = r.isAnimationActive,
            x = r.isUpdateAnimationActive;
        if (c !== +c || s !== +s || f !== +f || l !== +l || f === 0 || l === 0) return null;
        var w = J("recharts-rectangle", h);
        return x ? S.createElement(pt, {
            canBegin: o > 0,
            from: {
                width: f,
                height: l,
                x: c,
                y: s
            },
            to: {
                width: f,
                height: l,
                x: c,
                y: s
            },
            duration: d,
            animationEasing: v,
            isActive: x
        }, function(O) {
            var m = O.width,
                g = O.height,
                A = O.x,
                P = O.y;
            return S.createElement(pt, {
                canBegin: o > 0,
                from: "0px ".concat(o === -1 ? 1 : o, "px"),
                to: "".concat(o, "px 0px"),
                attributeName: "strokeDasharray",
                begin: y,
                duration: d,
                isActive: b,
                easing: v
            }, S.createElement("path", ba({}, q(r, !0), {
                className: w,
                d: Gp(A, P, m, g, p),
                ref: n
            })))
        }) : S.createElement("path", ba({}, q(r, !0), {
            className: w,
            d: Gp(c, s, f, l, p)
        }))
    },
    jD = ["points", "className", "baseLinePoints", "connectNulls"];

function xr() {
    return xr = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, xr.apply(this, arguments)
}

function MD(e, t) {
    if (e == null) return {};
    var r = CD(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function CD(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function Vp(e) {
    return DD(e) || ND(e) || kD(e) || ID()
}

function ID() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function kD(e, t) {
    if (e) {
        if (typeof e == "string") return lc(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return lc(e, t)
    }
}

function ND(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function DD(e) {
    if (Array.isArray(e)) return lc(e)
}

function lc(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}
var Xp = function(t) {
        return t && t.x === +t.x && t.y === +t.y
    },
    RD = function() {
        var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
            r = [
                []
            ];
        return t.forEach(function(n) {
            Xp(n) ? r[r.length - 1].push(n) : r[r.length - 1].length > 0 && r.push([])
        }), Xp(t[0]) && r[r.length - 1].push(t[0]), r[r.length - 1].length <= 0 && (r = r.slice(0, -1)), r
    },
    In = function(t, r) {
        var n = RD(t);
        r && (n = [n.reduce(function(a, o) {
            return [].concat(Vp(a), Vp(o))
        }, [])]);
        var i = n.map(function(a) {
            return a.reduce(function(o, u, c) {
                return "".concat(o).concat(c === 0 ? "M" : "L").concat(u.x, ",").concat(u.y)
            }, "")
        }).join("");
        return n.length === 1 ? "".concat(i, "Z") : i
    },
    LD = function(t, r, n) {
        var i = In(t, n);
        return "".concat(i.slice(-1) === "Z" ? i.slice(0, -1) : i, "L").concat(In(r.reverse(), n).slice(1))
    },
    BD = function(t) {
        var r = t.points,
            n = t.className,
            i = t.baseLinePoints,
            a = t.connectNulls,
            o = MD(t, jD);
        if (!r || !r.length) return null;
        var u = J("recharts-polygon", n);
        if (i && i.length) {
            var c = o.stroke && o.stroke !== "none",
                s = LD(r, i, a);
            return S.createElement("g", {
                className: u
            }, S.createElement("path", xr({}, q(o, !0), {
                fill: s.slice(-1) === "Z" ? o.fill : "none",
                stroke: "none",
                d: s
            })), c ? S.createElement("path", xr({}, q(o, !0), {
                fill: "none",
                d: In(r, a)
            })) : null, c ? S.createElement("path", xr({}, q(o, !0), {
                fill: "none",
                d: In(i, a)
            })) : null)
        }
        var f = In(r, a);
        return S.createElement("path", xr({}, q(o, !0), {
            fill: f.slice(-1) === "Z" ? o.fill : "none",
            className: u,
            d: f
        }))
    };

function fc() {
    return fc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, fc.apply(this, arguments)
}
var bo = function(t) {
    var r = t.cx,
        n = t.cy,
        i = t.r,
        a = t.className,
        o = J("recharts-dot", a);
    return r === +r && n === +n && i === +i ? L.createElement("circle", fc({}, q(t, !1), Fi(t), {
        className: o,
        cx: r,
        cy: n,
        r: i
    })) : null
};

function oi(e) {
    "@babel/helpers - typeof";
    return oi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, oi(e)
}
var FD = ["x", "y", "top", "left", "width", "height", "className"];

function pc() {
    return pc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, pc.apply(this, arguments)
}

function Yp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function WD(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Yp(Object(r), !0).forEach(function(n) {
            zD(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Yp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function zD(e, t, r) {
    return t = UD(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function UD(e) {
    var t = HD(e, "string");
    return oi(t) == "symbol" ? t : t + ""
}

function HD(e, t) {
    if (oi(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (oi(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function qD(e, t) {
    if (e == null) return {};
    var r = KD(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function KD(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}
var GD = function(t, r, n, i, a, o) {
        return "M".concat(t, ",").concat(a, "v").concat(i, "M").concat(o, ",").concat(r, "h").concat(n)
    },
    VD = function(t) {
        var r = t.x,
            n = r === void 0 ? 0 : r,
            i = t.y,
            a = i === void 0 ? 0 : i,
            o = t.top,
            u = o === void 0 ? 0 : o,
            c = t.left,
            s = c === void 0 ? 0 : c,
            f = t.width,
            l = f === void 0 ? 0 : f,
            p = t.height,
            h = p === void 0 ? 0 : p,
            v = t.className,
            d = qD(t, FD),
            y = WD({
                x: n,
                y: a,
                top: u,
                left: s,
                width: l,
                height: h
            }, d);
        return !R(n) || !R(a) || !R(l) || !R(h) || !R(u) || !R(s) ? null : S.createElement("path", pc({}, q(y, !0), {
            className: J("recharts-cross", v),
            d: GD(n, a, l, h, u, s)
        }))
    },
    XD = ho,
    YD = Kv,
    ZD = dt;

function JD(e, t) {
    return e && e.length ? XD(e, ZD(t), YD) : void 0
}
var QD = JD;
const eR = oe(QD);
var tR = ho,
    rR = dt,
    nR = Gv;

function iR(e, t) {
    return e && e.length ? tR(e, rR(t), nR) : void 0
}
var aR = iR;
const oR = oe(aR);
var uR = ["cx", "cy", "angle", "ticks", "axisLine"],
    cR = ["ticks", "tick", "angle", "tickFormatter", "stroke"];

function Fr(e) {
    "@babel/helpers - typeof";
    return Fr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Fr(e)
}

function kn() {
    return kn = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, kn.apply(this, arguments)
}

function Zp(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Kt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Zp(Object(r), !0).forEach(function(n) {
            xo(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Zp(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function Jp(e, t) {
    if (e == null) return {};
    var r = sR(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function sR(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function lR(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function Qp(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Ry(n.key), n)
    }
}

function fR(e, t, r) {
    return t && Qp(e.prototype, t), r && Qp(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function pR(e, t, r) {
    return t = xa(t), hR(e, Dy() ? Reflect.construct(t, r || [], xa(e).constructor) : t.apply(e, r))
}

function hR(e, t) {
    if (t && (Fr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return dR(e)
}

function dR(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Dy() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Dy = function() {
        return !!e
    })()
}

function xa(e) {
    return xa = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, xa(e)
}

function vR(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && hc(e, t)
}

function hc(e, t) {
    return hc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, hc(e, t)
}

function xo(e, t, r) {
    return t = Ry(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Ry(e) {
    var t = yR(e, "string");
    return Fr(t) == "symbol" ? t : t + ""
}

function yR(e, t) {
    if (Fr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Fr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var wo = function(e) {
    function t() {
        return lR(this, t), pR(this, t, arguments)
    }
    return vR(t, e), fR(t, [{
        key: "getTickValueCoord",
        value: function(n) {
            var i = n.coordinate,
                a = this.props,
                o = a.angle,
                u = a.cx,
                c = a.cy;
            return le(u, c, i, o)
        }
    }, {
        key: "getTickTextAnchor",
        value: function() {
            var n = this.props.orientation,
                i;
            switch (n) {
                case "left":
                    i = "end";
                    break;
                case "right":
                    i = "start";
                    break;
                default:
                    i = "middle";
                    break
            }
            return i
        }
    }, {
        key: "getViewBox",
        value: function() {
            var n = this.props,
                i = n.cx,
                a = n.cy,
                o = n.angle,
                u = n.ticks,
                c = eR(u, function(f) {
                    return f.coordinate || 0
                }),
                s = oR(u, function(f) {
                    return f.coordinate || 0
                });
            return {
                cx: i,
                cy: a,
                startAngle: o,
                endAngle: o,
                innerRadius: s.coordinate || 0,
                outerRadius: c.coordinate || 0
            }
        }
    }, {
        key: "renderAxisLine",
        value: function() {
            var n = this.props,
                i = n.cx,
                a = n.cy,
                o = n.angle,
                u = n.ticks,
                c = n.axisLine,
                s = Jp(n, uR),
                f = u.reduce(function(v, d) {
                    return [Math.min(v[0], d.coordinate), Math.max(v[1], d.coordinate)]
                }, [1 / 0, -1 / 0]),
                l = le(i, a, f[0], o),
                p = le(i, a, f[1], o),
                h = Kt(Kt(Kt({}, q(s, !1)), {}, {
                    fill: "none"
                }, q(c, !1)), {}, {
                    x1: l.x,
                    y1: l.y,
                    x2: p.x,
                    y2: p.y
                });
            return S.createElement("line", kn({
                className: "recharts-polar-radius-axis-line"
            }, h))
        }
    }, {
        key: "renderTicks",
        value: function() {
            var n = this,
                i = this.props,
                a = i.ticks,
                o = i.tick,
                u = i.angle,
                c = i.tickFormatter,
                s = i.stroke,
                f = Jp(i, cR),
                l = this.getTickTextAnchor(),
                p = q(f, !1),
                h = q(o, !1),
                v = a.map(function(d, y) {
                    var b = n.getTickValueCoord(d),
                        x = Kt(Kt(Kt(Kt({
                            textAnchor: l,
                            transform: "rotate(".concat(90 - u, ", ").concat(b.x, ", ").concat(b.y, ")")
                        }, p), {}, {
                            stroke: "none",
                            fill: s
                        }, h), {}, {
                            index: y
                        }, b), {}, {
                            payload: d
                        });
                    return S.createElement(ee, kn({
                        className: J("recharts-polar-radius-axis-tick", wy(o)),
                        key: "tick-".concat(d.coordinate)
                    }, or(n.props, d, y)), t.renderTickItem(o, x, c ? c(d.value, y) : d.value))
                });
            return S.createElement(ee, {
                className: "recharts-polar-radius-axis-ticks"
            }, v)
        }
    }, {
        key: "render",
        value: function() {
            var n = this.props,
                i = n.ticks,
                a = n.axisLine,
                o = n.tick;
            return !i || !i.length ? null : S.createElement(ee, {
                className: J("recharts-polar-radius-axis", this.props.className)
            }, a && this.renderAxisLine(), o && this.renderTicks(), Te.renderCallByParent(this.props, this.getViewBox()))
        }
    }], [{
        key: "renderTickItem",
        value: function(n, i, a) {
            var o;
            return S.isValidElement(n) ? o = S.cloneElement(n, i) : V(n) ? o = n(i) : o = S.createElement(ur, kn({}, i, {
                className: "recharts-polar-radius-axis-tick-value"
            }), a), o
        }
    }])
}(L.PureComponent);
xo(wo, "displayName", "PolarRadiusAxis");
xo(wo, "axisType", "radiusAxis");
xo(wo, "defaultProps", {
    type: "number",
    radiusAxisId: 0,
    cx: 0,
    cy: 0,
    angle: 0,
    orientation: "right",
    stroke: "#ccc",
    axisLine: !0,
    tick: !0,
    tickCount: 5,
    allowDataOverflow: !1,
    scale: "auto",
    allowDuplicatedCategory: !0
});

function Wr(e) {
    "@babel/helpers - typeof";
    return Wr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Wr(e)
}

function Zt() {
    return Zt = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Zt.apply(this, arguments)
}

function eh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Gt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? eh(Object(r), !0).forEach(function(n) {
            Oo(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : eh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function mR(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function th(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, By(n.key), n)
    }
}

function gR(e, t, r) {
    return t && th(e.prototype, t), r && th(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function bR(e, t, r) {
    return t = wa(t), xR(e, Ly() ? Reflect.construct(t, r || [], wa(e).constructor) : t.apply(e, r))
}

function xR(e, t) {
    if (t && (Wr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return wR(e)
}

function wR(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Ly() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Ly = function() {
        return !!e
    })()
}

function wa(e) {
    return wa = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, wa(e)
}

function OR(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && dc(e, t)
}

function dc(e, t) {
    return dc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, dc(e, t)
}

function Oo(e, t, r) {
    return t = By(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function By(e) {
    var t = AR(e, "string");
    return Wr(t) == "symbol" ? t : t + ""
}

function AR(e, t) {
    if (Wr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Wr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var SR = Math.PI / 180,
    rh = 1e-5,
    Ao = function(e) {
        function t() {
            return mR(this, t), bR(this, t, arguments)
        }
        return OR(t, e), gR(t, [{
            key: "getTickLineCoord",
            value: function(n) {
                var i = this.props,
                    a = i.cx,
                    o = i.cy,
                    u = i.radius,
                    c = i.orientation,
                    s = i.tickSize,
                    f = s || 8,
                    l = le(a, o, u, n.coordinate),
                    p = le(a, o, u + (c === "inner" ? -1 : 1) * f, n.coordinate);
                return {
                    x1: l.x,
                    y1: l.y,
                    x2: p.x,
                    y2: p.y
                }
            }
        }, {
            key: "getTickTextAnchor",
            value: function(n) {
                var i = this.props.orientation,
                    a = Math.cos(-n.coordinate * SR),
                    o;
                return a > rh ? o = i === "outer" ? "start" : "end" : a < -rh ? o = i === "outer" ? "end" : "start" : o = "middle", o
            }
        }, {
            key: "renderAxisLine",
            value: function() {
                var n = this.props,
                    i = n.cx,
                    a = n.cy,
                    o = n.radius,
                    u = n.axisLine,
                    c = n.axisLineType,
                    s = Gt(Gt({}, q(this.props, !1)), {}, {
                        fill: "none"
                    }, q(u, !1));
                if (c === "circle") return S.createElement(bo, Zt({
                    className: "recharts-polar-angle-axis-line"
                }, s, {
                    cx: i,
                    cy: a,
                    r: o
                }));
                var f = this.props.ticks,
                    l = f.map(function(p) {
                        return le(i, a, o, p.coordinate)
                    });
                return S.createElement(BD, Zt({
                    className: "recharts-polar-angle-axis-line"
                }, s, {
                    points: l
                }))
            }
        }, {
            key: "renderTicks",
            value: function() {
                var n = this,
                    i = this.props,
                    a = i.ticks,
                    o = i.tick,
                    u = i.tickLine,
                    c = i.tickFormatter,
                    s = i.stroke,
                    f = q(this.props, !1),
                    l = q(o, !1),
                    p = Gt(Gt({}, f), {}, {
                        fill: "none"
                    }, q(u, !1)),
                    h = a.map(function(v, d) {
                        var y = n.getTickLineCoord(v),
                            b = n.getTickTextAnchor(v),
                            x = Gt(Gt(Gt({
                                textAnchor: b
                            }, f), {}, {
                                stroke: "none",
                                fill: s
                            }, l), {}, {
                                index: d,
                                payload: v,
                                x: y.x2,
                                y: y.y2
                            });
                        return S.createElement(ee, Zt({
                            className: J("recharts-polar-angle-axis-tick", wy(o)),
                            key: "tick-".concat(v.coordinate)
                        }, or(n.props, v, d)), u && S.createElement("line", Zt({
                            className: "recharts-polar-angle-axis-tick-line"
                        }, p, y)), o && t.renderTickItem(o, x, c ? c(v.value, d) : v.value))
                    });
                return S.createElement(ee, {
                    className: "recharts-polar-angle-axis-ticks"
                }, h)
            }
        }, {
            key: "render",
            value: function() {
                var n = this.props,
                    i = n.ticks,
                    a = n.radius,
                    o = n.axisLine;
                return a <= 0 || !i || !i.length ? null : S.createElement(ee, {
                    className: J("recharts-polar-angle-axis", this.props.className)
                }, o && this.renderAxisLine(), this.renderTicks())
            }
        }], [{
            key: "renderTickItem",
            value: function(n, i, a) {
                var o;
                return S.isValidElement(n) ? o = S.cloneElement(n, i) : V(n) ? o = n(i) : o = S.createElement(ur, Zt({}, i, {
                    className: "recharts-polar-angle-axis-tick-value"
                }), a), o
            }
        }])
    }(L.PureComponent);
Oo(Ao, "displayName", "PolarAngleAxis");
Oo(Ao, "axisType", "angleAxis");
Oo(Ao, "defaultProps", {
    type: "category",
    angleAxisId: 0,
    scale: "auto",
    cx: 0,
    cy: 0,
    orientation: "outer",
    axisLine: !0,
    tickLine: !0,
    tickSize: 8,
    tick: !0,
    hide: !1,
    allowDuplicatedCategory: !0
});
var PR = zd,
    _R = PR(Object.getPrototypeOf, Object),
    $R = _R,
    TR = $t,
    ER = $R,
    jR = Tt,
    MR = "[object Object]",
    CR = Function.prototype,
    IR = Object.prototype,
    Fy = CR.toString,
    kR = IR.hasOwnProperty,
    NR = Fy.call(Object);

function DR(e) {
    if (!jR(e) || TR(e) != MR) return !1;
    var t = ER(e);
    if (t === null) return !0;
    var r = kR.call(t, "constructor") && t.constructor;
    return typeof r == "function" && r instanceof r && Fy.call(r) == NR
}
var RR = DR;
const LR = oe(RR);
var BR = $t,
    FR = Tt,
    WR = "[object Boolean]";

function zR(e) {
    return e === !0 || e === !1 || FR(e) && BR(e) == WR
}
var UR = zR;
const HR = oe(UR);

function ui(e) {
    "@babel/helpers - typeof";
    return ui = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ui(e)
}

function Oa() {
    return Oa = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Oa.apply(this, arguments)
}

function qR(e, t) {
    return XR(e) || VR(e, t) || GR(e, t) || KR()
}

function KR() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function GR(e, t) {
    if (e) {
        if (typeof e == "string") return nh(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return nh(e, t)
    }
}

function nh(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function VR(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function XR(e) {
    if (Array.isArray(e)) return e
}

function ih(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function ah(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? ih(Object(r), !0).forEach(function(n) {
            YR(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ih(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function YR(e, t, r) {
    return t = ZR(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function ZR(e) {
    var t = JR(e, "string");
    return ui(t) == "symbol" ? t : t + ""
}

function JR(e, t) {
    if (ui(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ui(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var oh = function(t, r, n, i, a) {
        var o = n - i,
            u;
        return u = "M ".concat(t, ",").concat(r), u += "L ".concat(t + n, ",").concat(r), u += "L ".concat(t + n - o / 2, ",").concat(r + a), u += "L ".concat(t + n - o / 2 - i, ",").concat(r + a), u += "L ".concat(t, ",").concat(r, " Z"), u
    },
    QR = {
        x: 0,
        y: 0,
        upperWidth: 0,
        lowerWidth: 0,
        height: 0,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: "ease"
    },
    eL = function(t) {
        var r = ah(ah({}, QR), t),
            n = L.useRef(),
            i = L.useState(-1),
            a = qR(i, 2),
            o = a[0],
            u = a[1];
        L.useEffect(function() {
            if (n.current && n.current.getTotalLength) try {
                var w = n.current.getTotalLength();
                w && u(w)
            } catch {}
        }, []);
        var c = r.x,
            s = r.y,
            f = r.upperWidth,
            l = r.lowerWidth,
            p = r.height,
            h = r.className,
            v = r.animationEasing,
            d = r.animationDuration,
            y = r.animationBegin,
            b = r.isUpdateAnimationActive;
        if (c !== +c || s !== +s || f !== +f || l !== +l || p !== +p || f === 0 && l === 0 || p === 0) return null;
        var x = J("recharts-trapezoid", h);
        return b ? S.createElement(pt, {
            canBegin: o > 0,
            from: {
                upperWidth: 0,
                lowerWidth: 0,
                height: p,
                x: c,
                y: s
            },
            to: {
                upperWidth: f,
                lowerWidth: l,
                height: p,
                x: c,
                y: s
            },
            duration: d,
            animationEasing: v,
            isActive: b
        }, function(w) {
            var O = w.upperWidth,
                m = w.lowerWidth,
                g = w.height,
                A = w.x,
                P = w.y;
            return S.createElement(pt, {
                canBegin: o > 0,
                from: "0px ".concat(o === -1 ? 1 : o, "px"),
                to: "".concat(o, "px 0px"),
                attributeName: "strokeDasharray",
                begin: y,
                duration: d,
                easing: v
            }, S.createElement("path", Oa({}, q(r, !0), {
                className: x,
                d: oh(A, P, O, m, g),
                ref: n
            })))
        }) : S.createElement("g", null, S.createElement("path", Oa({}, q(r, !0), {
            className: x,
            d: oh(c, s, f, l, p)
        })))
    },
    tL = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

function ci(e) {
    "@babel/helpers - typeof";
    return ci = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, ci(e)
}

function rL(e, t) {
    if (e == null) return {};
    var r = nL(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function nL(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function uh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Aa(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? uh(Object(r), !0).forEach(function(n) {
            iL(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : uh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function iL(e, t, r) {
    return t = aL(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function aL(e) {
    var t = oL(e, "string");
    return ci(t) == "symbol" ? t : t + ""
}

function oL(e, t) {
    if (ci(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (ci(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function uL(e, t) {
    return Aa(Aa({}, t), e)
}

function cL(e, t) {
    return e === "symbols"
}

function ch(e) {
    var t = e.shapeType,
        r = e.elementProps;
    switch (t) {
        case "rectangle":
            return S.createElement(Is, r);
        case "trapezoid":
            return S.createElement(eL, r);
        case "sector":
            return S.createElement(Sy, r);
        case "symbols":
            if (cL(t)) return S.createElement(Zc, r);
            break;
        default:
            return null
    }
}

function sL(e) {
    return L.isValidElement(e) ? e.props : e
}

function Wy(e) {
    var t = e.option,
        r = e.shapeType,
        n = e.propTransformer,
        i = n === void 0 ? uL : n,
        a = e.activeClassName,
        o = a === void 0 ? "recharts-active-shape" : a,
        u = e.isActive,
        c = rL(e, tL),
        s;
    if (L.isValidElement(t)) s = L.cloneElement(t, Aa(Aa({}, c), sL(t)));
    else if (V(t)) s = t(c);
    else if (LR(t) && !HR(t)) {
        var f = i(t, c);
        s = S.createElement(ch, {
            shapeType: r,
            elementProps: f
        })
    } else {
        var l = c;
        s = S.createElement(ch, {
            shapeType: r,
            elementProps: l
        })
    }
    return u ? S.createElement(ee, {
        className: o
    }, s) : s
}

function So(e, t) {
    return t != null && "trapezoids" in e.props
}

function Po(e, t) {
    return t != null && "sectors" in e.props
}

function si(e, t) {
    return t != null && "points" in e.props
}

function lL(e, t) {
    var r, n, i = e.x === (t == null || (r = t.labelViewBox) === null || r === void 0 ? void 0 : r.x) || e.x === t.x,
        a = e.y === (t == null || (n = t.labelViewBox) === null || n === void 0 ? void 0 : n.y) || e.y === t.y;
    return i && a
}

function fL(e, t) {
    var r = e.endAngle === t.endAngle,
        n = e.startAngle === t.startAngle;
    return r && n
}

function pL(e, t) {
    var r = e.x === t.x,
        n = e.y === t.y,
        i = e.z === t.z;
    return r && n && i
}

function hL(e, t) {
    var r;
    return So(e, t) ? r = lL : Po(e, t) ? r = fL : si(e, t) && (r = pL), r
}

function dL(e, t) {
    var r;
    return So(e, t) ? r = "trapezoids" : Po(e, t) ? r = "sectors" : si(e, t) && (r = "points"), r
}

function vL(e, t) {
    if (So(e, t)) {
        var r;
        return (r = t.tooltipPayload) === null || r === void 0 || (r = r[0]) === null || r === void 0 || (r = r.payload) === null || r === void 0 ? void 0 : r.payload
    }
    if (Po(e, t)) {
        var n;
        return (n = t.tooltipPayload) === null || n === void 0 || (n = n[0]) === null || n === void 0 || (n = n.payload) === null || n === void 0 ? void 0 : n.payload
    }
    return si(e, t) ? t.payload : {}
}

function yL(e) {
    var t = e.activeTooltipItem,
        r = e.graphicalItem,
        n = e.itemData,
        i = dL(r, t),
        a = vL(r, t),
        o = n.filter(function(c, s) {
            var f = Rr(a, c),
                l = r.props[i].filter(function(v) {
                    var d = hL(r, t);
                    return d(v, t)
                }),
                p = r.props[i].indexOf(l[l.length - 1]),
                h = s === p;
            return f && h
        }),
        u = n.indexOf(o[o.length - 1]);
    return u
}
var Li;

function zr(e) {
    "@babel/helpers - typeof";
    return zr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, zr(e)
}

function wr() {
    return wr = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, wr.apply(this, arguments)
}

function sh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function ce(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? sh(Object(r), !0).forEach(function(n) {
            Xe(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : sh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function mL(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function lh(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Uy(n.key), n)
    }
}

function gL(e, t, r) {
    return t && lh(e.prototype, t), r && lh(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function bL(e, t, r) {
    return t = Sa(t), xL(e, zy() ? Reflect.construct(t, r || [], Sa(e).constructor) : t.apply(e, r))
}

function xL(e, t) {
    if (t && (zr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return wL(e)
}

function wL(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function zy() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (zy = function() {
        return !!e
    })()
}

function Sa(e) {
    return Sa = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Sa(e)
}

function OL(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && vc(e, t)
}

function vc(e, t) {
    return vc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, vc(e, t)
}

function Xe(e, t, r) {
    return t = Uy(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Uy(e) {
    var t = AL(e, "string");
    return zr(t) == "symbol" ? t : t + ""
}

function AL(e, t) {
    if (zr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (zr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var Wt = function(e) {
    function t(r) {
        var n;
        return mL(this, t), n = bL(this, t, [r]), Xe(n, "pieRef", null), Xe(n, "sectorRefs", []), Xe(n, "id", cn("recharts-pie-")), Xe(n, "handleAnimationEnd", function() {
            var i = n.props.onAnimationEnd;
            n.setState({
                isAnimationFinished: !0
            }), V(i) && i()
        }), Xe(n, "handleAnimationStart", function() {
            var i = n.props.onAnimationStart;
            n.setState({
                isAnimationFinished: !1
            }), V(i) && i()
        }), n.state = {
            isAnimationFinished: !r.isAnimationActive,
            prevIsAnimationActive: r.isAnimationActive,
            prevAnimationId: r.animationId,
            sectorToFocus: 0
        }, n
    }
    return OL(t, e), gL(t, [{
        key: "isActiveIndex",
        value: function(n) {
            var i = this.props.activeIndex;
            return Array.isArray(i) ? i.indexOf(n) !== -1 : n === i
        }
    }, {
        key: "hasActiveIndex",
        value: function() {
            var n = this.props.activeIndex;
            return Array.isArray(n) ? n.length !== 0 : n || n === 0
        }
    }, {
        key: "renderLabels",
        value: function(n) {
            var i = this.props.isAnimationActive;
            if (i && !this.state.isAnimationFinished) return null;
            var a = this.props,
                o = a.label,
                u = a.labelLine,
                c = a.dataKey,
                s = a.valueKey,
                f = q(this.props, !1),
                l = q(o, !1),
                p = q(u, !1),
                h = o && o.offsetRadius || 20,
                v = n.map(function(d, y) {
                    var b = (d.startAngle + d.endAngle) / 2,
                        x = le(d.cx, d.cy, d.outerRadius + h, b),
                        w = ce(ce(ce(ce({}, f), d), {}, {
                            stroke: "none"
                        }, l), {}, {
                            index: y,
                            textAnchor: t.getTextAnchor(x.x, d.cx)
                        }, x),
                        O = ce(ce(ce(ce({}, f), d), {}, {
                            fill: "none",
                            stroke: d.fill
                        }, p), {}, {
                            index: y,
                            points: [le(d.cx, d.cy, d.outerRadius, b), x]
                        }),
                        m = c;
                    return Y(c) && Y(s) ? m = "value" : Y(c) && (m = s), S.createElement(ee, {
                        key: "label-".concat(d.startAngle, "-").concat(d.endAngle, "-").concat(d.midAngle, "-").concat(y)
                    }, u && t.renderLabelLineItem(u, O, "line"), t.renderLabelItem(o, w, Se(d, m)))
                });
            return S.createElement(ee, {
                className: "recharts-pie-labels"
            }, v)
        }
    }, {
        key: "renderSectorsStatically",
        value: function(n) {
            var i = this,
                a = this.props,
                o = a.activeShape,
                u = a.blendStroke,
                c = a.inactiveShape;
            return n.map(function(s, f) {
                if (s ? .startAngle === 0 && s ? .endAngle === 0 && n.length !== 1) return null;
                var l = i.isActiveIndex(f),
                    p = c && i.hasActiveIndex() ? c : null,
                    h = l ? o : p,
                    v = ce(ce({}, s), {}, {
                        stroke: u ? s.fill : s.stroke,
                        tabIndex: -1
                    });
                return S.createElement(ee, wr({
                    ref: function(y) {
                        y && !i.sectorRefs.includes(y) && i.sectorRefs.push(y)
                    },
                    tabIndex: -1,
                    className: "recharts-pie-sector"
                }, or(i.props, s, f), {
                    key: "sector-".concat(s ? .startAngle, "-").concat(s ? .endAngle, "-").concat(s.midAngle, "-").concat(f)
                }), S.createElement(Wy, wr({
                    option: h,
                    isActive: l,
                    shapeType: "sector"
                }, v)))
            })
        }
    }, {
        key: "renderSectorsWithAnimation",
        value: function() {
            var n = this,
                i = this.props,
                a = i.sectors,
                o = i.isAnimationActive,
                u = i.animationBegin,
                c = i.animationDuration,
                s = i.animationEasing,
                f = i.animationId,
                l = this.state,
                p = l.prevSectors,
                h = l.prevIsAnimationActive;
            return S.createElement(pt, {
                begin: u,
                duration: c,
                isActive: o,
                easing: s,
                from: {
                    t: 0
                },
                to: {
                    t: 1
                },
                key: "pie-".concat(f, "-").concat(h),
                onAnimationStart: this.handleAnimationStart,
                onAnimationEnd: this.handleAnimationEnd
            }, function(v) {
                var d = v.t,
                    y = [],
                    b = a && a[0],
                    x = b.startAngle;
                return a.forEach(function(w, O) {
                    var m = p && p[O],
                        g = O > 0 ? qe(w, "paddingAngle", 0) : 0;
                    if (m) {
                        var A = Le(m.endAngle - m.startAngle, w.endAngle - w.startAngle),
                            P = ce(ce({}, w), {}, {
                                startAngle: x + g,
                                endAngle: x + A(d) + g
                            });
                        y.push(P), x = P.endAngle
                    } else {
                        var _ = w.endAngle,
                            E = w.startAngle,
                            $ = Le(0, _ - E),
                            T = $(d),
                            M = ce(ce({}, w), {}, {
                                startAngle: x + g,
                                endAngle: x + T + g
                            });
                        y.push(M), x = M.endAngle
                    }
                }), S.createElement(ee, null, n.renderSectorsStatically(y))
            })
        }
    }, {
        key: "attachKeyboardHandlers",
        value: function(n) {
            var i = this;
            n.onkeydown = function(a) {
                if (!a.altKey) switch (a.key) {
                    case "ArrowLeft":
                        {
                            var o = ++i.state.sectorToFocus % i.sectorRefs.length;i.sectorRefs[o].focus(),
                            i.setState({
                                sectorToFocus: o
                            });
                            break
                        }
                    case "ArrowRight":
                        {
                            var u = --i.state.sectorToFocus < 0 ? i.sectorRefs.length - 1 : i.state.sectorToFocus % i.sectorRefs.length;i.sectorRefs[u].focus(),
                            i.setState({
                                sectorToFocus: u
                            });
                            break
                        }
                    case "Escape":
                        {
                            i.sectorRefs[i.state.sectorToFocus].blur(),
                            i.setState({
                                sectorToFocus: 0
                            });
                            break
                        }
                }
            }
        }
    }, {
        key: "renderSectors",
        value: function() {
            var n = this.props,
                i = n.sectors,
                a = n.isAnimationActive,
                o = this.state.prevSectors;
            return a && i && i.length && (!o || !Rr(o, i)) ? this.renderSectorsWithAnimation() : this.renderSectorsStatically(i)
        }
    }, {
        key: "componentDidMount",
        value: function() {
            this.pieRef && this.attachKeyboardHandlers(this.pieRef)
        }
    }, {
        key: "render",
        value: function() {
            var n = this,
                i = this.props,
                a = i.hide,
                o = i.sectors,
                u = i.className,
                c = i.label,
                s = i.cx,
                f = i.cy,
                l = i.innerRadius,
                p = i.outerRadius,
                h = i.isAnimationActive,
                v = this.state.isAnimationFinished;
            if (a || !o || !o.length || !R(s) || !R(f) || !R(l) || !R(p)) return null;
            var d = J("recharts-pie", u);
            return S.createElement(ee, {
                tabIndex: this.props.rootTabIndex,
                className: d,
                ref: function(b) {
                    n.pieRef = b
                }
            }, this.renderSectors(), c && this.renderLabels(o), Te.renderCallByParent(this.props, null, !1), (!h || v) && At.renderCallByParent(this.props, o, !1))
        }
    }], [{
        key: "getDerivedStateFromProps",
        value: function(n, i) {
            return i.prevIsAnimationActive !== n.isAnimationActive ? {
                prevIsAnimationActive: n.isAnimationActive,
                prevAnimationId: n.animationId,
                curSectors: n.sectors,
                prevSectors: [],
                isAnimationFinished: !0
            } : n.isAnimationActive && n.animationId !== i.prevAnimationId ? {
                prevAnimationId: n.animationId,
                curSectors: n.sectors,
                prevSectors: i.curSectors,
                isAnimationFinished: !0
            } : n.sectors !== i.curSectors ? {
                curSectors: n.sectors,
                isAnimationFinished: !0
            } : null
        }
    }, {
        key: "getTextAnchor",
        value: function(n, i) {
            return n > i ? "start" : n < i ? "end" : "middle"
        }
    }, {
        key: "renderLabelLineItem",
        value: function(n, i, a) {
            if (S.isValidElement(n)) return S.cloneElement(n, i);
            if (V(n)) return n(i);
            var o = J("recharts-pie-label-line", typeof n != "boolean" ? n.className : "");
            return S.createElement(Tr, wr({}, i, {
                key: a,
                type: "linear",
                className: o
            }))
        }
    }, {
        key: "renderLabelItem",
        value: function(n, i, a) {
            if (S.isValidElement(n)) return S.cloneElement(n, i);
            var o = a;
            if (V(n) && (o = n(i), S.isValidElement(o))) return o;
            var u = J("recharts-pie-label-text", typeof n != "boolean" && !V(n) ? n.className : "");
            return S.createElement(ur, wr({}, i, {
                alignmentBaseline: "middle",
                className: u
            }), o)
        }
    }])
}(L.PureComponent);
Li = Wt;
Xe(Wt, "displayName", "Pie");
Xe(Wt, "defaultProps", {
    stroke: "#fff",
    fill: "#808080",
    legendType: "rect",
    cx: "50%",
    cy: "50%",
    startAngle: 0,
    endAngle: 360,
    innerRadius: 0,
    outerRadius: "80%",
    paddingAngle: 0,
    labelLine: !0,
    hide: !1,
    minAngle: 0,
    isAnimationActive: !ct.isSsr,
    animationBegin: 400,
    animationDuration: 1500,
    animationEasing: "ease",
    nameKey: "name",
    blendStroke: !1,
    rootTabIndex: 0
});
Xe(Wt, "parseDeltaAngle", function(e, t) {
    var r = Ie(t - e),
        n = Math.min(Math.abs(t - e), 360);
    return r * n
});
Xe(Wt, "getRealPieData", function(e) {
    var t = e.data,
        r = e.children,
        n = q(e, !1),
        i = Ze(r, us);
    return t && t.length ? t.map(function(a, o) {
        return ce(ce(ce({
            payload: a
        }, n), a), i && i[o] && i[o].props)
    }) : i && i.length ? i.map(function(a) {
        return ce(ce({}, n), a.props)
    }) : []
});
Xe(Wt, "parseCoordinateOfPie", function(e, t) {
    var r = t.top,
        n = t.left,
        i = t.width,
        a = t.height,
        o = xy(i, a),
        u = n + ke(e.cx, i, i / 2),
        c = r + ke(e.cy, a, a / 2),
        s = ke(e.innerRadius, o, 0),
        f = ke(e.outerRadius, o, o * .8),
        l = e.maxRadius || Math.sqrt(i * i + a * a) / 2;
    return {
        cx: u,
        cy: c,
        innerRadius: s,
        outerRadius: f,
        maxRadius: l
    }
});
Xe(Wt, "getComposedData", function(e) {
    var t = e.item,
        r = e.offset,
        n = t.type.defaultProps !== void 0 ? ce(ce({}, t.type.defaultProps), t.props) : t.props,
        i = Li.getRealPieData(n);
    if (!i || !i.length) return null;
    var a = n.cornerRadius,
        o = n.startAngle,
        u = n.endAngle,
        c = n.paddingAngle,
        s = n.dataKey,
        f = n.nameKey,
        l = n.valueKey,
        p = n.tooltipType,
        h = Math.abs(n.minAngle),
        v = Li.parseCoordinateOfPie(n, r),
        d = Li.parseDeltaAngle(o, u),
        y = Math.abs(d),
        b = s;
    Y(s) && Y(l) ? (it(!1, `Use "dataKey" to specify the value of pie,
      the props "valueKey" will be deprecated in 1.1.0`), b = "value") : Y(s) && (it(!1, `Use "dataKey" to specify the value of pie,
      the props "valueKey" will be deprecated in 1.1.0`), b = l);
    var x = i.filter(function(P) {
            return Se(P, b, 0) !== 0
        }).length,
        w = (y >= 360 ? x : x - 1) * c,
        O = y - x * h - w,
        m = i.reduce(function(P, _) {
            var E = Se(_, b, 0);
            return P + (R(E) ? E : 0)
        }, 0),
        g;
    if (m > 0) {
        var A;
        g = i.map(function(P, _) {
            var E = Se(P, b, 0),
                $ = Se(P, f, _),
                T = (R(E) ? E : 0) / m,
                M;
            _ ? M = A.endAngle + Ie(d) * c * (E !== 0 ? 1 : 0) : M = o;
            var I = M + Ie(d) * ((E !== 0 ? h : 0) + T * O),
                C = (M + I) / 2,
                k = (v.innerRadius + v.outerRadius) / 2,
                N = [{
                    name: $,
                    value: E,
                    payload: P,
                    dataKey: b,
                    type: p
                }],
                B = le(v.cx, v.cy, k, C);
            return A = ce(ce(ce({
                percent: T,
                cornerRadius: a,
                name: $,
                tooltipPayload: N,
                midAngle: C,
                middleRadius: k,
                tooltipPosition: B
            }, P), v), {}, {
                value: Se(P, b),
                startAngle: M,
                endAngle: I,
                payload: P,
                paddingAngle: Ie(d) * c
            }), A
        })
    }
    return ce(ce({}, v), {}, {
        sectors: g,
        data: i
    })
});
var SL = Math.ceil,
    PL = Math.max;

function _L(e, t, r, n) {
    for (var i = -1, a = PL(SL((t - e) / (r || 1)), 0), o = Array(a); a--;) o[n ? a : ++i] = e, e += r;
    return o
}
var $L = _L,
    TL = uv,
    fh = 1 / 0,
    EL = 17976931348623157e292;

function jL(e) {
    if (!e) return e === 0 ? e : 0;
    if (e = TL(e), e === fh || e === -fh) {
        var t = e < 0 ? -1 : 1;
        return t * EL
    }
    return e === e ? e : 0
}
var Hy = jL,
    ML = $L,
    CL = oo,
    nu = Hy;

function IL(e) {
    return function(t, r, n) {
        return n && typeof n != "number" && CL(t, r, n) && (r = n = void 0), t = nu(t), r === void 0 ? (r = t, t = 0) : r = nu(r), n = n === void 0 ? t < r ? 1 : -1 : nu(n), ML(t, r, n, e)
    }
}
var kL = IL,
    NL = kL,
    DL = NL(),
    RL = DL;
const Pa = oe(RL);

function li(e) {
    "@babel/helpers - typeof";
    return li = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, li(e)
}

function ph(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function hh(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? ph(Object(r), !0).forEach(function(n) {
            qy(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ph(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function qy(e, t, r) {
    return t = LL(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function LL(e) {
    var t = BL(e, "string");
    return li(t) == "symbol" ? t : t + ""
}

function BL(e, t) {
    if (li(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (li(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var FL = ["Webkit", "Moz", "O", "ms"],
    WL = function(t, r) {
        var n = t.replace(/(\w)/, function(a) {
                return a.toUpperCase()
            }),
            i = FL.reduce(function(a, o) {
                return hh(hh({}, a), {}, qy({}, o + n, r))
            }, {});
        return i[t] = r, i
    };

function Ur(e) {
    "@babel/helpers - typeof";
    return Ur = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Ur(e)
}

function _a() {
    return _a = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, _a.apply(this, arguments)
}

function dh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function iu(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? dh(Object(r), !0).forEach(function(n) {
            ze(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : dh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function zL(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function vh(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Gy(n.key), n)
    }
}

function UL(e, t, r) {
    return t && vh(e.prototype, t), r && vh(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function HL(e, t, r) {
    return t = $a(t), qL(e, Ky() ? Reflect.construct(t, r || [], $a(e).constructor) : t.apply(e, r))
}

function qL(e, t) {
    if (t && (Ur(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return KL(e)
}

function KL(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Ky() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Ky = function() {
        return !!e
    })()
}

function $a(e) {
    return $a = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, $a(e)
}

function GL(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && yc(e, t)
}

function yc(e, t) {
    return yc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, yc(e, t)
}

function ze(e, t, r) {
    return t = Gy(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Gy(e) {
    var t = VL(e, "string");
    return Ur(t) == "symbol" ? t : t + ""
}

function VL(e, t) {
    if (Ur(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Ur(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var XL = function(t) {
        var r = t.data,
            n = t.startIndex,
            i = t.endIndex,
            a = t.x,
            o = t.width,
            u = t.travellerWidth;
        if (!r || !r.length) return {};
        var c = r.length,
            s = jn().domain(Pa(0, c)).range([a, a + o - u]),
            f = s.domain().map(function(l) {
                return s(l)
            });
        return {
            isTextActive: !1,
            isSlideMoving: !1,
            isTravellerMoving: !1,
            isTravellerFocused: !1,
            startX: s(n),
            endX: s(i),
            scale: s,
            scaleValues: f
        }
    },
    yh = function(t) {
        return t.changedTouches && !!t.changedTouches.length
    },
    Hr = function(e) {
        function t(r) {
            var n;
            return zL(this, t), n = HL(this, t, [r]), ze(n, "handleDrag", function(i) {
                n.leaveTimer && (clearTimeout(n.leaveTimer), n.leaveTimer = null), n.state.isTravellerMoving ? n.handleTravellerMove(i) : n.state.isSlideMoving && n.handleSlideDrag(i)
            }), ze(n, "handleTouchMove", function(i) {
                i.changedTouches != null && i.changedTouches.length > 0 && n.handleDrag(i.changedTouches[0])
            }), ze(n, "handleDragEnd", function() {
                n.setState({
                    isTravellerMoving: !1,
                    isSlideMoving: !1
                }, function() {
                    var i = n.props,
                        a = i.endIndex,
                        o = i.onDragEnd,
                        u = i.startIndex;
                    o ? .({
                        endIndex: a,
                        startIndex: u
                    })
                }), n.detachDragEndListener()
            }), ze(n, "handleLeaveWrapper", function() {
                (n.state.isTravellerMoving || n.state.isSlideMoving) && (n.leaveTimer = window.setTimeout(n.handleDragEnd, n.props.leaveTimeOut))
            }), ze(n, "handleEnterSlideOrTraveller", function() {
                n.setState({
                    isTextActive: !0
                })
            }), ze(n, "handleLeaveSlideOrTraveller", function() {
                n.setState({
                    isTextActive: !1
                })
            }), ze(n, "handleSlideDragStart", function(i) {
                var a = yh(i) ? i.changedTouches[0] : i;
                n.setState({
                    isTravellerMoving: !1,
                    isSlideMoving: !0,
                    slideMoveStartX: a.pageX
                }), n.attachDragEndListener()
            }), n.travellerDragStartHandlers = {
                startX: n.handleTravellerDragStart.bind(n, "startX"),
                endX: n.handleTravellerDragStart.bind(n, "endX")
            }, n.state = {}, n
        }
        return GL(t, e), UL(t, [{
            key: "componentWillUnmount",
            value: function() {
                this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
            }
        }, {
            key: "getIndex",
            value: function(n) {
                var i = n.startX,
                    a = n.endX,
                    o = this.state.scaleValues,
                    u = this.props,
                    c = u.gap,
                    s = u.data,
                    f = s.length - 1,
                    l = Math.min(i, a),
                    p = Math.max(i, a),
                    h = t.getIndexInRange(o, l),
                    v = t.getIndexInRange(o, p);
                return {
                    startIndex: h - h % c,
                    endIndex: v === f ? f : v - v % c
                }
            }
        }, {
            key: "getTextOfTick",
            value: function(n) {
                var i = this.props,
                    a = i.data,
                    o = i.tickFormatter,
                    u = i.dataKey,
                    c = Se(a[n], u, n);
                return V(o) ? o(c, n) : c
            }
        }, {
            key: "attachDragEndListener",
            value: function() {
                window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0)
            }
        }, {
            key: "detachDragEndListener",
            value: function() {
                window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0)
            }
        }, {
            key: "handleSlideDrag",
            value: function(n) {
                var i = this.state,
                    a = i.slideMoveStartX,
                    o = i.startX,
                    u = i.endX,
                    c = this.props,
                    s = c.x,
                    f = c.width,
                    l = c.travellerWidth,
                    p = c.startIndex,
                    h = c.endIndex,
                    v = c.onChange,
                    d = n.pageX - a;
                d > 0 ? d = Math.min(d, s + f - l - u, s + f - l - o) : d < 0 && (d = Math.max(d, s - o, s - u));
                var y = this.getIndex({
                    startX: o + d,
                    endX: u + d
                });
                (y.startIndex !== p || y.endIndex !== h) && v && v(y), this.setState({
                    startX: o + d,
                    endX: u + d,
                    slideMoveStartX: n.pageX
                })
            }
        }, {
            key: "handleTravellerDragStart",
            value: function(n, i) {
                var a = yh(i) ? i.changedTouches[0] : i;
                this.setState({
                    isSlideMoving: !1,
                    isTravellerMoving: !0,
                    movingTravellerId: n,
                    brushMoveStartX: a.pageX
                }), this.attachDragEndListener()
            }
        }, {
            key: "handleTravellerMove",
            value: function(n) {
                var i = this.state,
                    a = i.brushMoveStartX,
                    o = i.movingTravellerId,
                    u = i.endX,
                    c = i.startX,
                    s = this.state[o],
                    f = this.props,
                    l = f.x,
                    p = f.width,
                    h = f.travellerWidth,
                    v = f.onChange,
                    d = f.gap,
                    y = f.data,
                    b = {
                        startX: this.state.startX,
                        endX: this.state.endX
                    },
                    x = n.pageX - a;
                x > 0 ? x = Math.min(x, l + p - h - s) : x < 0 && (x = Math.max(x, l - s)), b[o] = s + x;
                var w = this.getIndex(b),
                    O = w.startIndex,
                    m = w.endIndex,
                    g = function() {
                        var P = y.length - 1;
                        return o === "startX" && (u > c ? O % d === 0 : m % d === 0) || u < c && m === P || o === "endX" && (u > c ? m % d === 0 : O % d === 0) || u > c && m === P
                    };
                this.setState(ze(ze({}, o, s + x), "brushMoveStartX", n.pageX), function() {
                    v && g() && v(w)
                })
            }
        }, {
            key: "handleTravellerMoveKeyboard",
            value: function(n, i) {
                var a = this,
                    o = this.state,
                    u = o.scaleValues,
                    c = o.startX,
                    s = o.endX,
                    f = this.state[i],
                    l = u.indexOf(f);
                if (l !== -1) {
                    var p = l + n;
                    if (!(p === -1 || p >= u.length)) {
                        var h = u[p];
                        i === "startX" && h >= s || i === "endX" && h <= c || this.setState(ze({}, i, h), function() {
                            a.props.onChange(a.getIndex({
                                startX: a.state.startX,
                                endX: a.state.endX
                            }))
                        })
                    }
                }
            }
        }, {
            key: "renderBackground",
            value: function() {
                var n = this.props,
                    i = n.x,
                    a = n.y,
                    o = n.width,
                    u = n.height,
                    c = n.fill,
                    s = n.stroke;
                return S.createElement("rect", {
                    stroke: s,
                    fill: c,
                    x: i,
                    y: a,
                    width: o,
                    height: u
                })
            }
        }, {
            key: "renderPanorama",
            value: function() {
                var n = this.props,
                    i = n.x,
                    a = n.y,
                    o = n.width,
                    u = n.height,
                    c = n.data,
                    s = n.children,
                    f = n.padding,
                    l = L.Children.only(s);
                return l ? S.cloneElement(l, {
                    x: i,
                    y: a,
                    width: o,
                    height: u,
                    margin: f,
                    compact: !0,
                    data: c
                }) : null
            }
        }, {
            key: "renderTravellerLayer",
            value: function(n, i) {
                var a, o, u = this,
                    c = this.props,
                    s = c.y,
                    f = c.travellerWidth,
                    l = c.height,
                    p = c.traveller,
                    h = c.ariaLabel,
                    v = c.data,
                    d = c.startIndex,
                    y = c.endIndex,
                    b = Math.max(n, this.props.x),
                    x = iu(iu({}, q(this.props, !1)), {}, {
                        x: b,
                        y: s,
                        width: f,
                        height: l
                    }),
                    w = h || "Min value: ".concat((a = v[d]) === null || a === void 0 ? void 0 : a.name, ", Max value: ").concat((o = v[y]) === null || o === void 0 ? void 0 : o.name);
                return S.createElement(ee, {
                    tabIndex: 0,
                    role: "slider",
                    "aria-label": w,
                    "aria-valuenow": n,
                    className: "recharts-brush-traveller",
                    onMouseEnter: this.handleEnterSlideOrTraveller,
                    onMouseLeave: this.handleLeaveSlideOrTraveller,
                    onMouseDown: this.travellerDragStartHandlers[i],
                    onTouchStart: this.travellerDragStartHandlers[i],
                    onKeyDown: function(m) {
                        ["ArrowLeft", "ArrowRight"].includes(m.key) && (m.preventDefault(), m.stopPropagation(), u.handleTravellerMoveKeyboard(m.key === "ArrowRight" ? 1 : -1, i))
                    },
                    onFocus: function() {
                        u.setState({
                            isTravellerFocused: !0
                        })
                    },
                    onBlur: function() {
                        u.setState({
                            isTravellerFocused: !1
                        })
                    },
                    style: {
                        cursor: "col-resize"
                    }
                }, t.renderTraveller(p, x))
            }
        }, {
            key: "renderSlide",
            value: function(n, i) {
                var a = this.props,
                    o = a.y,
                    u = a.height,
                    c = a.stroke,
                    s = a.travellerWidth,
                    f = Math.min(n, i) + s,
                    l = Math.max(Math.abs(i - n) - s, 0);
                return S.createElement("rect", {
                    className: "recharts-brush-slide",
                    onMouseEnter: this.handleEnterSlideOrTraveller,
                    onMouseLeave: this.handleLeaveSlideOrTraveller,
                    onMouseDown: this.handleSlideDragStart,
                    onTouchStart: this.handleSlideDragStart,
                    style: {
                        cursor: "move"
                    },
                    stroke: "none",
                    fill: c,
                    fillOpacity: .2,
                    x: f,
                    y: o,
                    width: l,
                    height: u
                })
            }
        }, {
            key: "renderText",
            value: function() {
                var n = this.props,
                    i = n.startIndex,
                    a = n.endIndex,
                    o = n.y,
                    u = n.height,
                    c = n.travellerWidth,
                    s = n.stroke,
                    f = this.state,
                    l = f.startX,
                    p = f.endX,
                    h = 5,
                    v = {
                        pointerEvents: "none",
                        fill: s
                    };
                return S.createElement(ee, {
                    className: "recharts-brush-texts"
                }, S.createElement(ur, _a({
                    textAnchor: "end",
                    verticalAnchor: "middle",
                    x: Math.min(l, p) - h,
                    y: o + u / 2
                }, v), this.getTextOfTick(i)), S.createElement(ur, _a({
                    textAnchor: "start",
                    verticalAnchor: "middle",
                    x: Math.max(l, p) + c + h,
                    y: o + u / 2
                }, v), this.getTextOfTick(a)))
            }
        }, {
            key: "render",
            value: function() {
                var n = this.props,
                    i = n.data,
                    a = n.className,
                    o = n.children,
                    u = n.x,
                    c = n.y,
                    s = n.width,
                    f = n.height,
                    l = n.alwaysShowText,
                    p = this.state,
                    h = p.startX,
                    v = p.endX,
                    d = p.isTextActive,
                    y = p.isSlideMoving,
                    b = p.isTravellerMoving,
                    x = p.isTravellerFocused;
                if (!i || !i.length || !R(u) || !R(c) || !R(s) || !R(f) || s <= 0 || f <= 0) return null;
                var w = J("recharts-brush", a),
                    O = S.Children.count(o) === 1,
                    m = WL("userSelect", "none");
                return S.createElement(ee, {
                    className: w,
                    onMouseLeave: this.handleLeaveWrapper,
                    onTouchMove: this.handleTouchMove,
                    style: m
                }, this.renderBackground(), O && this.renderPanorama(), this.renderSlide(h, v), this.renderTravellerLayer(h, "startX"), this.renderTravellerLayer(v, "endX"), (d || y || b || x || l) && this.renderText())
            }
        }], [{
            key: "renderDefaultTraveller",
            value: function(n) {
                var i = n.x,
                    a = n.y,
                    o = n.width,
                    u = n.height,
                    c = n.stroke,
                    s = Math.floor(a + u / 2) - 1;
                return S.createElement(S.Fragment, null, S.createElement("rect", {
                    x: i,
                    y: a,
                    width: o,
                    height: u,
                    fill: c,
                    stroke: "none"
                }), S.createElement("line", {
                    x1: i + 1,
                    y1: s,
                    x2: i + o - 1,
                    y2: s,
                    fill: "none",
                    stroke: "#fff"
                }), S.createElement("line", {
                    x1: i + 1,
                    y1: s + 2,
                    x2: i + o - 1,
                    y2: s + 2,
                    fill: "none",
                    stroke: "#fff"
                }))
            }
        }, {
            key: "renderTraveller",
            value: function(n, i) {
                var a;
                return S.isValidElement(n) ? a = S.cloneElement(n, i) : V(n) ? a = n(i) : a = t.renderDefaultTraveller(i), a
            }
        }, {
            key: "getDerivedStateFromProps",
            value: function(n, i) {
                var a = n.data,
                    o = n.width,
                    u = n.x,
                    c = n.travellerWidth,
                    s = n.updateId,
                    f = n.startIndex,
                    l = n.endIndex;
                if (a !== i.prevData || s !== i.prevUpdateId) return iu({
                    prevData: a,
                    prevTravellerWidth: c,
                    prevUpdateId: s,
                    prevX: u,
                    prevWidth: o
                }, a && a.length ? XL({
                    data: a,
                    width: o,
                    x: u,
                    travellerWidth: c,
                    startIndex: f,
                    endIndex: l
                }) : {
                    scale: null,
                    scaleValues: null
                });
                if (i.scale && (o !== i.prevWidth || u !== i.prevX || c !== i.prevTravellerWidth)) {
                    i.scale.range([u, u + o - c]);
                    var p = i.scale.domain().map(function(h) {
                        return i.scale(h)
                    });
                    return {
                        prevData: a,
                        prevTravellerWidth: c,
                        prevUpdateId: s,
                        prevX: u,
                        prevWidth: o,
                        startX: i.scale(n.startIndex),
                        endX: i.scale(n.endIndex),
                        scaleValues: p
                    }
                }
                return null
            }
        }, {
            key: "getIndexInRange",
            value: function(n, i) {
                for (var a = n.length, o = 0, u = a - 1; u - o > 1;) {
                    var c = Math.floor((o + u) / 2);
                    n[c] > i ? u = c : o = c
                }
                return i >= n[u] ? u : o
            }
        }])
    }(L.PureComponent);
ze(Hr, "displayName", "Brush");
ze(Hr, "defaultProps", {
    height: 40,
    travellerWidth: 5,
    gap: 1,
    fill: "#fff",
    stroke: "#666",
    padding: {
        top: 1,
        right: 1,
        bottom: 1,
        left: 1
    },
    leaveTimeOut: 1e3,
    alwaysShowText: !1
});
var YL = is;

function ZL(e, t) {
    var r;
    return YL(e, function(n, i, a) {
        return r = t(n, i, a), !r
    }), !!r
}
var JL = ZL,
    QL = kd,
    eB = dt,
    tB = JL,
    rB = Fe,
    nB = oo;

function iB(e, t, r) {
    var n = rB(e) ? QL : tB;
    return r && nB(e, t, r) && (t = void 0), n(e, eB(t))
}
var aB = iB;
const oB = oe(aB);
var lt = function(t, r) {
        var n = t.alwaysShow,
            i = t.ifOverflow;
        return n && (i = "extendDomain"), i === r
    },
    mh = rv;

function uB(e, t, r) {
    t == "__proto__" && mh ? mh(e, t, {
        configurable: !0,
        enumerable: !0,
        value: r,
        writable: !0
    }) : e[t] = r
}
var cB = uB,
    sB = cB,
    lB = ev,
    fB = dt;

function pB(e, t) {
    var r = {};
    return t = fB(t), lB(e, function(n, i, a) {
        sB(r, i, t(n, i, a))
    }), r
}
var hB = pB;
const dB = oe(hB);

function vB(e, t) {
    for (var r = -1, n = e == null ? 0 : e.length; ++r < n;)
        if (!t(e[r], r, e)) return !1;
    return !0
}
var yB = vB,
    mB = is;

function gB(e, t) {
    var r = !0;
    return mB(e, function(n, i, a) {
        return r = !!t(n, i, a), r
    }), r
}
var bB = gB,
    xB = yB,
    wB = bB,
    OB = dt,
    AB = Fe,
    SB = oo;

function PB(e, t, r) {
    var n = AB(e) ? xB : wB;
    return r && SB(e, t, r) && (t = void 0), n(e, OB(t))
}
var _B = PB;
const Vy = oe(_B);
var $B = ["x", "y"];

function fi(e) {
    "@babel/helpers - typeof";
    return fi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, fi(e)
}

function mc() {
    return mc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, mc.apply(this, arguments)
}

function gh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function $n(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? gh(Object(r), !0).forEach(function(n) {
            TB(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : gh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function TB(e, t, r) {
    return t = EB(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function EB(e) {
    var t = jB(e, "string");
    return fi(t) == "symbol" ? t : t + ""
}

function jB(e, t) {
    if (fi(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (fi(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function MB(e, t) {
    if (e == null) return {};
    var r = CB(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function CB(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function IB(e, t) {
    var r = e.x,
        n = e.y,
        i = MB(e, $B),
        a = "".concat(r),
        o = parseInt(a, 10),
        u = "".concat(n),
        c = parseInt(u, 10),
        s = "".concat(t.height || i.height),
        f = parseInt(s, 10),
        l = "".concat(t.width || i.width),
        p = parseInt(l, 10);
    return $n($n($n($n($n({}, t), i), o ? {
        x: o
    } : {}), c ? {
        y: c
    } : {}), {}, {
        height: f,
        width: p,
        name: t.name,
        radius: t.radius
    })
}

function bh(e) {
    return S.createElement(Wy, mc({
        shapeType: "rectangle",
        propTransformer: IB,
        activeClassName: "recharts-active-bar"
    }, e))
}
var kB = function(t) {
        var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        return function(n, i) {
            if (typeof t == "number") return t;
            var a = R(n) || vx(n);
            return a ? t(n, i) : (a || sr(), r)
        }
    },
    NB = ["value", "background"],
    Xy;

function qr(e) {
    "@babel/helpers - typeof";
    return qr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, qr(e)
}

function DB(e, t) {
    if (e == null) return {};
    var r = RB(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function RB(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function Ta() {
    return Ta = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Ta.apply(this, arguments)
}

function xh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function ge(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? xh(Object(r), !0).forEach(function(n) {
            Nt(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : xh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function LB(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function wh(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Zy(n.key), n)
    }
}

function BB(e, t, r) {
    return t && wh(e.prototype, t), r && wh(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function FB(e, t, r) {
    return t = Ea(t), WB(e, Yy() ? Reflect.construct(t, r || [], Ea(e).constructor) : t.apply(e, r))
}

function WB(e, t) {
    if (t && (qr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return zB(e)
}

function zB(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Yy() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Yy = function() {
        return !!e
    })()
}

function Ea(e) {
    return Ea = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Ea(e)
}

function UB(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && gc(e, t)
}

function gc(e, t) {
    return gc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, gc(e, t)
}

function Nt(e, t, r) {
    return t = Zy(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Zy(e) {
    var t = HB(e, "string");
    return qr(t) == "symbol" ? t : t + ""
}

function HB(e, t) {
    if (qr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (qr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var yn = function(e) {
    function t() {
        var r;
        LB(this, t);
        for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
        return r = FB(this, t, [].concat(i)), Nt(r, "state", {
            isAnimationFinished: !1
        }), Nt(r, "id", cn("recharts-bar-")), Nt(r, "handleAnimationEnd", function() {
            var o = r.props.onAnimationEnd;
            r.setState({
                isAnimationFinished: !0
            }), o && o()
        }), Nt(r, "handleAnimationStart", function() {
            var o = r.props.onAnimationStart;
            r.setState({
                isAnimationFinished: !1
            }), o && o()
        }), r
    }
    return UB(t, e), BB(t, [{
        key: "renderRectanglesStatically",
        value: function(n) {
            var i = this,
                a = this.props,
                o = a.shape,
                u = a.dataKey,
                c = a.activeIndex,
                s = a.activeBar,
                f = q(this.props, !1);
            return n && n.map(function(l, p) {
                var h = p === c,
                    v = h ? s : o,
                    d = ge(ge(ge({}, f), l), {}, {
                        isActive: h,
                        option: v,
                        index: p,
                        dataKey: u,
                        onAnimationStart: i.handleAnimationStart,
                        onAnimationEnd: i.handleAnimationEnd
                    });
                return S.createElement(ee, Ta({
                    className: "recharts-bar-rectangle"
                }, or(i.props, l, p), {
                    key: "rectangle-".concat(l ? .x, "-").concat(l ? .y, "-").concat(l ? .value, "-").concat(p)
                }), S.createElement(bh, d))
            })
        }
    }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
            var n = this,
                i = this.props,
                a = i.data,
                o = i.layout,
                u = i.isAnimationActive,
                c = i.animationBegin,
                s = i.animationDuration,
                f = i.animationEasing,
                l = i.animationId,
                p = this.state.prevData;
            return S.createElement(pt, {
                begin: c,
                duration: s,
                isActive: u,
                easing: f,
                from: {
                    t: 0
                },
                to: {
                    t: 1
                },
                key: "bar-".concat(l),
                onAnimationEnd: this.handleAnimationEnd,
                onAnimationStart: this.handleAnimationStart
            }, function(h) {
                var v = h.t,
                    d = a.map(function(y, b) {
                        var x = p && p[b];
                        if (x) {
                            var w = Le(x.x, y.x),
                                O = Le(x.y, y.y),
                                m = Le(x.width, y.width),
                                g = Le(x.height, y.height);
                            return ge(ge({}, y), {}, {
                                x: w(v),
                                y: O(v),
                                width: m(v),
                                height: g(v)
                            })
                        }
                        if (o === "horizontal") {
                            var A = Le(0, y.height),
                                P = A(v);
                            return ge(ge({}, y), {}, {
                                y: y.y + y.height - P,
                                height: P
                            })
                        }
                        var _ = Le(0, y.width),
                            E = _(v);
                        return ge(ge({}, y), {}, {
                            width: E
                        })
                    });
                return S.createElement(ee, null, n.renderRectanglesStatically(d))
            })
        }
    }, {
        key: "renderRectangles",
        value: function() {
            var n = this.props,
                i = n.data,
                a = n.isAnimationActive,
                o = this.state.prevData;
            return a && i && i.length && (!o || !Rr(o, i)) ? this.renderRectanglesWithAnimation() : this.renderRectanglesStatically(i)
        }
    }, {
        key: "renderBackground",
        value: function() {
            var n = this,
                i = this.props,
                a = i.data,
                o = i.dataKey,
                u = i.activeIndex,
                c = q(this.props.background, !1);
            return a.map(function(s, f) {
                s.value;
                var l = s.background,
                    p = DB(s, NB);
                if (!l) return null;
                var h = ge(ge(ge(ge(ge({}, p), {}, {
                    fill: "#eee"
                }, l), c), or(n.props, s, f)), {}, {
                    onAnimationStart: n.handleAnimationStart,
                    onAnimationEnd: n.handleAnimationEnd,
                    dataKey: o,
                    index: f,
                    className: "recharts-bar-background-rectangle"
                });
                return S.createElement(bh, Ta({
                    key: "background-bar-".concat(f),
                    option: n.props.background,
                    isActive: f === u
                }, h))
            })
        }
    }, {
        key: "renderErrorBar",
        value: function(n, i) {
            if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
            var a = this.props,
                o = a.data,
                u = a.xAxis,
                c = a.yAxis,
                s = a.layout,
                f = a.children,
                l = Ze(f, go);
            if (!l) return null;
            var p = s === "vertical" ? o[0].height / 2 : o[0].width / 2,
                h = function(y, b) {
                    var x = Array.isArray(y.value) ? y.value[1] : y.value;
                    return {
                        x: y.x,
                        y: y.y,
                        value: x,
                        errorVal: Se(y, b)
                    }
                },
                v = {
                    clipPath: n ? "url(#clipPath-".concat(i, ")") : null
                };
            return S.createElement(ee, v, l.map(function(d) {
                return S.cloneElement(d, {
                    key: "error-bar-".concat(i, "-").concat(d.props.dataKey),
                    data: o,
                    xAxis: u,
                    yAxis: c,
                    layout: s,
                    offset: p,
                    dataPointFormatter: h
                })
            }))
        }
    }, {
        key: "render",
        value: function() {
            var n = this.props,
                i = n.hide,
                a = n.data,
                o = n.className,
                u = n.xAxis,
                c = n.yAxis,
                s = n.left,
                f = n.top,
                l = n.width,
                p = n.height,
                h = n.isAnimationActive,
                v = n.background,
                d = n.id;
            if (i || !a || !a.length) return null;
            var y = this.state.isAnimationFinished,
                b = J("recharts-bar", o),
                x = u && u.allowDataOverflow,
                w = c && c.allowDataOverflow,
                O = x || w,
                m = Y(d) ? this.id : d;
            return S.createElement(ee, {
                className: b
            }, x || w ? S.createElement("defs", null, S.createElement("clipPath", {
                id: "clipPath-".concat(m)
            }, S.createElement("rect", {
                x: x ? s : s - l / 2,
                y: w ? f : f - p / 2,
                width: x ? l : l * 2,
                height: w ? p : p * 2
            }))) : null, S.createElement(ee, {
                className: "recharts-bar-rectangles",
                clipPath: O ? "url(#clipPath-".concat(m, ")") : null
            }, v ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(O, m), (!h || y) && At.renderCallByParent(this.props, a))
        }
    }], [{
        key: "getDerivedStateFromProps",
        value: function(n, i) {
            return n.animationId !== i.prevAnimationId ? {
                prevAnimationId: n.animationId,
                curData: n.data,
                prevData: i.curData
            } : n.data !== i.curData ? {
                curData: n.data
            } : null
        }
    }])
}(L.PureComponent);
Xy = yn;
Nt(yn, "displayName", "Bar");
Nt(yn, "defaultProps", {
    xAxisId: 0,
    yAxisId: 0,
    legendType: "rect",
    minPointSize: 0,
    hide: !1,
    data: [],
    layout: "vertical",
    activeBar: !1,
    isAnimationActive: !ct.isSsr,
    animationBegin: 0,
    animationDuration: 400,
    animationEasing: "ease"
});
Nt(yn, "getComposedData", function(e) {
    var t = e.props,
        r = e.item,
        n = e.barPosition,
        i = e.bandSize,
        a = e.xAxis,
        o = e.yAxis,
        u = e.xAxisTicks,
        c = e.yAxisTicks,
        s = e.stackedData,
        f = e.dataStartIndex,
        l = e.displayedData,
        p = e.offset,
        h = kk(n, r);
    if (!h) return null;
    var v = t.layout,
        d = r.type.defaultProps,
        y = d !== void 0 ? ge(ge({}, d), r.props) : r.props,
        b = y.dataKey,
        x = y.children,
        w = y.minPointSize,
        O = v === "horizontal" ? o : a,
        m = s ? O.scale.domain() : null,
        g = Wk({
            numericAxis: O
        }),
        A = Ze(x, us),
        P = l.map(function(_, E) {
            var $, T, M, I, C, k;
            s ? $ = Nk(s[f + E], m) : ($ = Se(_, b), Array.isArray($) || ($ = [g, $]));
            var N = kB(w, Xy.defaultProps.minPointSize)($[1], E);
            if (v === "horizontal") {
                var B, F = [o.scale($[0]), o.scale($[1])],
                    H = F[0],
                    G = F[1];
                T = lp({
                    axis: a,
                    ticks: u,
                    bandSize: i,
                    offset: h.offset,
                    entry: _,
                    index: E
                }), M = (B = G ? ? H) !== null && B !== void 0 ? B : void 0, I = h.size;
                var z = H - G;
                if (C = Number.isNaN(z) ? 0 : z, k = {
                        x: T,
                        y: o.y,
                        width: I,
                        height: o.height
                    }, Math.abs(N) > 0 && Math.abs(C) < Math.abs(N)) {
                    var X = Ie(C || N) * (Math.abs(N) - Math.abs(C));
                    M -= X, C += X
                }
            } else {
                var fe = [a.scale($[0]), a.scale($[1])],
                    me = fe[0],
                    We = fe[1];
                if (T = me, M = lp({
                        axis: o,
                        ticks: c,
                        bandSize: i,
                        offset: h.offset,
                        entry: _,
                        index: E
                    }), I = We - me, C = h.size, k = {
                        x: a.x,
                        y: M,
                        width: a.width,
                        height: C
                    }, Math.abs(N) > 0 && Math.abs(I) < Math.abs(N)) {
                    var zt = Ie(I || N) * (Math.abs(N) - Math.abs(I));
                    I += zt
                }
            }
            return ge(ge(ge({}, _), {}, {
                x: T,
                y: M,
                width: I,
                height: C,
                value: s ? $ : $[1],
                payload: _,
                background: k
            }, A && A[E] && A[E].props), {}, {
                tooltipPayload: [gy(r, _)],
                tooltipPosition: {
                    x: T + I / 2,
                    y: M + C / 2
                }
            })
        });
    return ge({
        data: P,
        layout: v
    }, p)
});

function pi(e) {
    "@babel/helpers - typeof";
    return pi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, pi(e)
}

function qB(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function Oh(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Jy(n.key), n)
    }
}

function KB(e, t, r) {
    return t && Oh(e.prototype, t), r && Oh(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function Ah(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function rt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ah(Object(r), !0).forEach(function(n) {
            _o(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ah(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function _o(e, t, r) {
    return t = Jy(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Jy(e) {
    var t = GB(e, "string");
    return pi(t) == "symbol" ? t : t + ""
}

function GB(e, t) {
    if (pi(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (pi(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var Qy = function(t, r, n, i, a) {
        var o = t.width,
            u = t.height,
            c = t.layout,
            s = t.children,
            f = Object.keys(r),
            l = {
                left: n.left,
                leftMirror: n.left,
                right: o - n.right,
                rightMirror: o - n.right,
                top: n.top,
                topMirror: n.top,
                bottom: u - n.bottom,
                bottomMirror: u - n.bottom
            },
            p = !!Ue(s, yn);
        return f.reduce(function(h, v) {
            var d = r[v],
                y = d.orientation,
                b = d.domain,
                x = d.padding,
                w = x === void 0 ? {} : x,
                O = d.mirror,
                m = d.reversed,
                g = "".concat(y).concat(O ? "Mirror" : ""),
                A, P, _, E, $;
            if (d.type === "number" && (d.padding === "gap" || d.padding === "no-gap")) {
                var T = b[1] - b[0],
                    M = 1 / 0,
                    I = d.categoricalDomain.sort(gx);
                if (I.forEach(function(fe, me) {
                        me > 0 && (M = Math.min((fe || 0) - (I[me - 1] || 0), M))
                    }), Number.isFinite(M)) {
                    var C = M / T,
                        k = d.layout === "vertical" ? n.height : n.width;
                    if (d.padding === "gap" && (A = C * k / 2), d.padding === "no-gap") {
                        var N = ke(t.barCategoryGap, C * k),
                            B = C * k / 2;
                        A = B - N - (B - N) / k * N
                    }
                }
            }
            i === "xAxis" ? P = [n.left + (w.left || 0) + (A || 0), n.left + n.width - (w.right || 0) - (A || 0)] : i === "yAxis" ? P = c === "horizontal" ? [n.top + n.height - (w.bottom || 0), n.top + (w.top || 0)] : [n.top + (w.top || 0) + (A || 0), n.top + n.height - (w.bottom || 0) - (A || 0)] : P = d.range, m && (P = [P[1], P[0]]);
            var F = dy(d, a, p),
                H = F.scale,
                G = F.realScaleType;
            H.domain(b).range(P), vy(H);
            var z = yy(H, rt(rt({}, d), {}, {
                realScaleType: G
            }));
            i === "xAxis" ? ($ = y === "top" && !O || y === "bottom" && O, _ = n.left, E = l[g] - $ * d.height) : i === "yAxis" && ($ = y === "left" && !O || y === "right" && O, _ = l[g] - $ * d.width, E = n.top);
            var X = rt(rt(rt({}, d), z), {}, {
                realScaleType: G,
                x: _,
                y: E,
                scale: H,
                width: i === "xAxis" ? n.width : d.width,
                height: i === "yAxis" ? n.height : d.height
            });
            return X.bandSize = ha(X, z), !d.hide && i === "xAxis" ? l[g] += ($ ? -1 : 1) * X.height : d.hide || (l[g] += ($ ? -1 : 1) * X.width), rt(rt({}, h), {}, _o({}, v, X))
        }, {})
    },
    em = function(t, r) {
        var n = t.x,
            i = t.y,
            a = r.x,
            o = r.y;
        return {
            x: Math.min(n, a),
            y: Math.min(i, o),
            width: Math.abs(a - n),
            height: Math.abs(o - i)
        }
    },
    VB = function(t) {
        var r = t.x1,
            n = t.y1,
            i = t.x2,
            a = t.y2;
        return em({
            x: r,
            y: n
        }, {
            x: i,
            y: a
        })
    },
    tm = function() {
        function e(t) {
            qB(this, e), this.scale = t
        }
        return KB(e, [{
            key: "domain",
            get: function() {
                return this.scale.domain
            }
        }, {
            key: "range",
            get: function() {
                return this.scale.range
            }
        }, {
            key: "rangeMin",
            get: function() {
                return this.range()[0]
            }
        }, {
            key: "rangeMax",
            get: function() {
                return this.range()[1]
            }
        }, {
            key: "bandwidth",
            get: function() {
                return this.scale.bandwidth
            }
        }, {
            key: "apply",
            value: function(r) {
                var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                    i = n.bandAware,
                    a = n.position;
                if (r !== void 0) {
                    if (a) switch (a) {
                        case "start":
                            return this.scale(r);
                        case "middle":
                            {
                                var o = this.bandwidth ? this.bandwidth() / 2 : 0;
                                return this.scale(r) + o
                            }
                        case "end":
                            {
                                var u = this.bandwidth ? this.bandwidth() : 0;
                                return this.scale(r) + u
                            }
                        default:
                            return this.scale(r)
                    }
                    if (i) {
                        var c = this.bandwidth ? this.bandwidth() / 2 : 0;
                        return this.scale(r) + c
                    }
                    return this.scale(r)
                }
            }
        }, {
            key: "isInRange",
            value: function(r) {
                var n = this.range(),
                    i = n[0],
                    a = n[n.length - 1];
                return i <= a ? r >= i && r <= a : r >= a && r <= i
            }
        }], [{
            key: "create",
            value: function(r) {
                return new e(r)
            }
        }])
    }();
_o(tm, "EPS", 1e-4);
var ks = function(t) {
    var r = Object.keys(t).reduce(function(n, i) {
        return rt(rt({}, n), {}, _o({}, i, tm.create(t[i])))
    }, {});
    return rt(rt({}, r), {}, {
        apply: function(i) {
            var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
                o = a.bandAware,
                u = a.position;
            return dB(i, function(c, s) {
                return r[s].apply(c, {
                    bandAware: o,
                    position: u
                })
            })
        },
        isInRange: function(i) {
            return Vy(i, function(a, o) {
                return r[o].isInRange(a)
            })
        }
    })
};

function XB(e) {
    return (e % 180 + 180) % 180
}
var YB = function(t) {
        var r = t.width,
            n = t.height,
            i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
            a = XB(i),
            o = a * Math.PI / 180,
            u = Math.atan(n / r),
            c = o > u && o < Math.PI - u ? n / Math.sin(o) : r / Math.cos(o);
        return Math.abs(c)
    },
    ZB = dt,
    JB = mi,
    QB = io;

function eF(e) {
    return function(t, r, n) {
        var i = Object(t);
        if (!JB(t)) {
            var a = ZB(r);
            t = QB(t), r = function(u) {
                return a(i[u], u, i)
            }
        }
        var o = e(t, r, n);
        return o > -1 ? i[a ? t[o] : o] : void 0
    }
}
var tF = eF,
    rF = Hy;

function nF(e) {
    var t = rF(e),
        r = t % 1;
    return t === t ? r ? t - r : t : 0
}
var iF = nF,
    aF = Vd,
    oF = dt,
    uF = iF,
    cF = Math.max;

function sF(e, t, r) {
    var n = e == null ? 0 : e.length;
    if (!n) return -1;
    var i = r == null ? 0 : uF(r);
    return i < 0 && (i = cF(n + i, 0)), aF(e, oF(t), i)
}
var lF = sF,
    fF = tF,
    pF = lF,
    hF = fF(pF),
    dF = hF;
const vF = oe(dF);
var yF = b0(function(e) {
        return {
            x: e.left,
            y: e.top,
            width: e.width,
            height: e.height
        }
    }, function(e) {
        return ["l", e.left, "t", e.top, "w", e.width, "h", e.height].join("")
    }),
    Ns = L.createContext(void 0),
    Ds = L.createContext(void 0),
    rm = L.createContext(void 0),
    nm = L.createContext({}),
    im = L.createContext(void 0),
    am = L.createContext(0),
    om = L.createContext(0),
    Sh = function(t) {
        var r = t.state,
            n = r.xAxisMap,
            i = r.yAxisMap,
            a = r.offset,
            o = t.clipPathId,
            u = t.children,
            c = t.width,
            s = t.height,
            f = yF(a);
        return S.createElement(Ns.Provider, {
            value: n
        }, S.createElement(Ds.Provider, {
            value: i
        }, S.createElement(nm.Provider, {
            value: a
        }, S.createElement(rm.Provider, {
            value: f
        }, S.createElement(im.Provider, {
            value: o
        }, S.createElement(am.Provider, {
            value: s
        }, S.createElement(om.Provider, {
            value: c
        }, u)))))))
    },
    mF = function() {
        return L.useContext(im)
    },
    um = function(t) {
        var r = L.useContext(Ns);
        r == null && sr();
        var n = r[t];
        return n == null && sr(), n
    },
    gF = function() {
        var t = L.useContext(Ns);
        return It(t)
    },
    bF = function() {
        var t = L.useContext(Ds),
            r = vF(t, function(n) {
                return Vy(n.domain, Number.isFinite)
            });
        return r || It(t)
    },
    cm = function(t) {
        var r = L.useContext(Ds);
        r == null && sr();
        var n = r[t];
        return n == null && sr(), n
    },
    xF = function() {
        var t = L.useContext(rm);
        return t
    },
    wF = function() {
        return L.useContext(nm)
    },
    Rs = function() {
        return L.useContext(om)
    },
    Ls = function() {
        return L.useContext(am)
    };

function Kr(e) {
    "@babel/helpers - typeof";
    return Kr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Kr(e)
}

function OF(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function AF(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, lm(n.key), n)
    }
}

function SF(e, t, r) {
    return t && AF(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function PF(e, t, r) {
    return t = ja(t), _F(e, sm() ? Reflect.construct(t, r || [], ja(e).constructor) : t.apply(e, r))
}

function _F(e, t) {
    if (t && (Kr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return $F(e)
}

function $F(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function sm() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (sm = function() {
        return !!e
    })()
}

function ja(e) {
    return ja = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, ja(e)
}

function TF(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && bc(e, t)
}

function bc(e, t) {
    return bc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, bc(e, t)
}

function Ph(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function _h(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ph(Object(r), !0).forEach(function(n) {
            Bs(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ph(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function Bs(e, t, r) {
    return t = lm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function lm(e) {
    var t = EF(e, "string");
    return Kr(t) == "symbol" ? t : t + ""
}

function EF(e, t) {
    if (Kr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Kr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function jF(e, t) {
    return kF(e) || IF(e, t) || CF(e, t) || MF()
}

function MF() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function CF(e, t) {
    if (e) {
        if (typeof e == "string") return $h(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return $h(e, t)
    }
}

function $h(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function IF(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function kF(e) {
    if (Array.isArray(e)) return e
}

function xc() {
    return xc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, xc.apply(this, arguments)
}
var NF = function(t, r) {
        var n;
        return S.isValidElement(t) ? n = S.cloneElement(t, r) : V(t) ? n = t(r) : n = S.createElement("line", xc({}, r, {
            className: "recharts-reference-line-line"
        })), n
    },
    DF = function(t, r, n, i, a, o, u, c, s) {
        var f = a.x,
            l = a.y,
            p = a.width,
            h = a.height;
        if (n) {
            var v = s.y,
                d = t.y.apply(v, {
                    position: o
                });
            if (lt(s, "discard") && !t.y.isInRange(d)) return null;
            var y = [{
                x: f + p,
                y: d
            }, {
                x: f,
                y: d
            }];
            return c === "left" ? y.reverse() : y
        }
        if (r) {
            var b = s.x,
                x = t.x.apply(b, {
                    position: o
                });
            if (lt(s, "discard") && !t.x.isInRange(x)) return null;
            var w = [{
                x,
                y: l + h
            }, {
                x,
                y: l
            }];
            return u === "top" ? w.reverse() : w
        }
        if (i) {
            var O = s.segment,
                m = O.map(function(g) {
                    return t.apply(g, {
                        position: o
                    })
                });
            return lt(s, "discard") && oB(m, function(g) {
                return !t.isInRange(g)
            }) ? null : m
        }
        return null
    };

function RF(e) {
    var t = e.x,
        r = e.y,
        n = e.segment,
        i = e.xAxisId,
        a = e.yAxisId,
        o = e.shape,
        u = e.className,
        c = e.alwaysShow,
        s = mF(),
        f = um(i),
        l = cm(a),
        p = xF();
    if (!s || !p) return null;
    it(c === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
    var h = ks({
            x: f.scale,
            y: l.scale
        }),
        v = Pe(t),
        d = Pe(r),
        y = n && n.length === 2,
        b = DF(h, v, d, y, p, e.position, f.orientation, l.orientation, e);
    if (!b) return null;
    var x = jF(b, 2),
        w = x[0],
        O = w.x,
        m = w.y,
        g = x[1],
        A = g.x,
        P = g.y,
        _ = lt(e, "hidden") ? "url(#".concat(s, ")") : void 0,
        E = _h(_h({
            clipPath: _
        }, q(e, !0)), {}, {
            x1: O,
            y1: m,
            x2: A,
            y2: P
        });
    return S.createElement(ee, {
        className: J("recharts-reference-line", u)
    }, NF(o, E), Te.renderCallByParent(e, VB({
        x1: O,
        y1: m,
        x2: A,
        y2: P
    })))
}
var Fs = function(e) {
    function t() {
        return OF(this, t), PF(this, t, arguments)
    }
    return TF(t, e), SF(t, [{
        key: "render",
        value: function() {
            return S.createElement(RF, this.props)
        }
    }])
}(S.Component);
Bs(Fs, "displayName", "ReferenceLine");
Bs(Fs, "defaultProps", {
    isFront: !1,
    ifOverflow: "discard",
    xAxisId: 0,
    yAxisId: 0,
    fill: "none",
    stroke: "#ccc",
    fillOpacity: 1,
    strokeWidth: 1,
    position: "middle"
});

function wc() {
    return wc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, wc.apply(this, arguments)
}

function Gr(e) {
    "@babel/helpers - typeof";
    return Gr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Gr(e)
}

function Th(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Eh(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Th(Object(r), !0).forEach(function(n) {
            $o(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Th(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function LF(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function BF(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, pm(n.key), n)
    }
}

function FF(e, t, r) {
    return t && BF(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function WF(e, t, r) {
    return t = Ma(t), zF(e, fm() ? Reflect.construct(t, r || [], Ma(e).constructor) : t.apply(e, r))
}

function zF(e, t) {
    if (t && (Gr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return UF(e)
}

function UF(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function fm() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (fm = function() {
        return !!e
    })()
}

function Ma(e) {
    return Ma = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Ma(e)
}

function HF(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Oc(e, t)
}

function Oc(e, t) {
    return Oc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Oc(e, t)
}

function $o(e, t, r) {
    return t = pm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function pm(e) {
    var t = qF(e, "string");
    return Gr(t) == "symbol" ? t : t + ""
}

function qF(e, t) {
    if (Gr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Gr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var KF = function(t) {
        var r = t.x,
            n = t.y,
            i = t.xAxis,
            a = t.yAxis,
            o = ks({
                x: i.scale,
                y: a.scale
            }),
            u = o.apply({
                x: r,
                y: n
            }, {
                bandAware: !0
            });
        return lt(t, "discard") && !o.isInRange(u) ? null : u
    },
    To = function(e) {
        function t() {
            return LF(this, t), WF(this, t, arguments)
        }
        return HF(t, e), FF(t, [{
            key: "render",
            value: function() {
                var n = this.props,
                    i = n.x,
                    a = n.y,
                    o = n.r,
                    u = n.alwaysShow,
                    c = n.clipPathId,
                    s = Pe(i),
                    f = Pe(a);
                if (it(u === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !s || !f) return null;
                var l = KF(this.props);
                if (!l) return null;
                var p = l.x,
                    h = l.y,
                    v = this.props,
                    d = v.shape,
                    y = v.className,
                    b = lt(this.props, "hidden") ? "url(#".concat(c, ")") : void 0,
                    x = Eh(Eh({
                        clipPath: b
                    }, q(this.props, !0)), {}, {
                        cx: p,
                        cy: h
                    });
                return S.createElement(ee, {
                    className: J("recharts-reference-dot", y)
                }, t.renderDot(d, x), Te.renderCallByParent(this.props, {
                    x: p - o,
                    y: h - o,
                    width: 2 * o,
                    height: 2 * o
                }))
            }
        }])
    }(S.Component);
$o(To, "displayName", "ReferenceDot");
$o(To, "defaultProps", {
    isFront: !1,
    ifOverflow: "discard",
    xAxisId: 0,
    yAxisId: 0,
    r: 10,
    fill: "#fff",
    stroke: "#ccc",
    fillOpacity: 1,
    strokeWidth: 1
});
$o(To, "renderDot", function(e, t) {
    var r;
    return S.isValidElement(e) ? r = S.cloneElement(e, t) : V(e) ? r = e(t) : r = S.createElement(bo, wc({}, t, {
        cx: t.cx,
        cy: t.cy,
        className: "recharts-reference-dot-dot"
    })), r
});

function Ac() {
    return Ac = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Ac.apply(this, arguments)
}

function Vr(e) {
    "@babel/helpers - typeof";
    return Vr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Vr(e)
}

function jh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Mh(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? jh(Object(r), !0).forEach(function(n) {
            Eo(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : jh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function GF(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function VF(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, dm(n.key), n)
    }
}

function XF(e, t, r) {
    return t && VF(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function YF(e, t, r) {
    return t = Ca(t), ZF(e, hm() ? Reflect.construct(t, r || [], Ca(e).constructor) : t.apply(e, r))
}

function ZF(e, t) {
    if (t && (Vr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return JF(e)
}

function JF(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function hm() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (hm = function() {
        return !!e
    })()
}

function Ca(e) {
    return Ca = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Ca(e)
}

function QF(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Sc(e, t)
}

function Sc(e, t) {
    return Sc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Sc(e, t)
}

function Eo(e, t, r) {
    return t = dm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function dm(e) {
    var t = e3(e, "string");
    return Vr(t) == "symbol" ? t : t + ""
}

function e3(e, t) {
    if (Vr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Vr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var t3 = function(t, r, n, i, a) {
        var o = a.x1,
            u = a.x2,
            c = a.y1,
            s = a.y2,
            f = a.xAxis,
            l = a.yAxis;
        if (!f || !l) return null;
        var p = ks({
                x: f.scale,
                y: l.scale
            }),
            h = {
                x: t ? p.x.apply(o, {
                    position: "start"
                }) : p.x.rangeMin,
                y: n ? p.y.apply(c, {
                    position: "start"
                }) : p.y.rangeMin
            },
            v = {
                x: r ? p.x.apply(u, {
                    position: "end"
                }) : p.x.rangeMax,
                y: i ? p.y.apply(s, {
                    position: "end"
                }) : p.y.rangeMax
            };
        return lt(a, "discard") && (!p.isInRange(h) || !p.isInRange(v)) ? null : em(h, v)
    },
    jo = function(e) {
        function t() {
            return GF(this, t), YF(this, t, arguments)
        }
        return QF(t, e), XF(t, [{
            key: "render",
            value: function() {
                var n = this.props,
                    i = n.x1,
                    a = n.x2,
                    o = n.y1,
                    u = n.y2,
                    c = n.className,
                    s = n.alwaysShow,
                    f = n.clipPathId;
                it(s === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
                var l = Pe(i),
                    p = Pe(a),
                    h = Pe(o),
                    v = Pe(u),
                    d = this.props.shape;
                if (!l && !p && !h && !v && !d) return null;
                var y = t3(l, p, h, v, this.props);
                if (!y && !d) return null;
                var b = lt(this.props, "hidden") ? "url(#".concat(f, ")") : void 0;
                return S.createElement(ee, {
                    className: J("recharts-reference-area", c)
                }, t.renderRect(d, Mh(Mh({
                    clipPath: b
                }, q(this.props, !0)), y)), Te.renderCallByParent(this.props, y))
            }
        }])
    }(S.Component);
Eo(jo, "displayName", "ReferenceArea");
Eo(jo, "defaultProps", {
    isFront: !1,
    ifOverflow: "discard",
    xAxisId: 0,
    yAxisId: 0,
    r: 10,
    fill: "#ccc",
    fillOpacity: .5,
    stroke: "none",
    strokeWidth: 1
});
Eo(jo, "renderRect", function(e, t) {
    var r;
    return S.isValidElement(e) ? r = S.cloneElement(e, t) : V(e) ? r = e(t) : r = S.createElement(Is, Ac({}, t, {
        className: "recharts-reference-area-rect"
    })), r
});

function vm(e, t, r) {
    if (t < 1) return [];
    if (t === 1 && r === void 0) return e;
    for (var n = [], i = 0; i < e.length; i += t) n.push(e[i]);
    return n
}

function r3(e, t, r) {
    var n = {
        width: e.width + t.width,
        height: e.height + t.height
    };
    return YB(n, r)
}

function n3(e, t, r) {
    var n = r === "width",
        i = e.x,
        a = e.y,
        o = e.width,
        u = e.height;
    return t === 1 ? {
        start: n ? i : a,
        end: n ? i + o : a + u
    } : {
        start: n ? i + o : a + u,
        end: n ? i : a
    }
}

function Ia(e, t, r, n, i) {
    if (e * t < e * n || e * t > e * i) return !1;
    var a = r();
    return e * (t - e * a / 2 - n) >= 0 && e * (t + e * a / 2 - i) <= 0
}

function i3(e, t) {
    return vm(e, t + 1)
}

function a3(e, t, r, n, i) {
    for (var a = (n || []).slice(), o = t.start, u = t.end, c = 0, s = 1, f = o, l = function() {
            var v = n ? .[c];
            if (v === void 0) return {
                v: vm(n, s)
            };
            var d = c,
                y, b = function() {
                    return y === void 0 && (y = r(v, d)), y
                },
                x = v.coordinate,
                w = c === 0 || Ia(e, x, b, f, u);
            w || (c = 0, f = o, s += 1), w && (f = x + e * (b() / 2 + i), c += s)
        }, p; s <= a.length;)
        if (p = l(), p) return p.v;
    return []
}

function hi(e) {
    "@babel/helpers - typeof";
    return hi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, hi(e)
}

function Ch(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Me(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ch(Object(r), !0).forEach(function(n) {
            o3(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ch(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function o3(e, t, r) {
    return t = u3(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function u3(e) {
    var t = c3(e, "string");
    return hi(t) == "symbol" ? t : t + ""
}

function c3(e, t) {
    if (hi(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (hi(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function s3(e, t, r, n, i) {
    for (var a = (n || []).slice(), o = a.length, u = t.start, c = t.end, s = function(p) {
            var h = a[p],
                v, d = function() {
                    return v === void 0 && (v = r(h, p)), v
                };
            if (p === o - 1) {
                var y = e * (h.coordinate + e * d() / 2 - c);
                a[p] = h = Me(Me({}, h), {}, {
                    tickCoord: y > 0 ? h.coordinate - y * e : h.coordinate
                })
            } else a[p] = h = Me(Me({}, h), {}, {
                tickCoord: h.coordinate
            });
            var b = Ia(e, h.tickCoord, d, u, c);
            b && (c = h.tickCoord - e * (d() / 2 + i), a[p] = Me(Me({}, h), {}, {
                isShow: !0
            }))
        }, f = o - 1; f >= 0; f--) s(f);
    return a
}

function l3(e, t, r, n, i, a) {
    var o = (n || []).slice(),
        u = o.length,
        c = t.start,
        s = t.end;
    if (a) {
        var f = n[u - 1],
            l = r(f, u - 1),
            p = e * (f.coordinate + e * l / 2 - s);
        o[u - 1] = f = Me(Me({}, f), {}, {
            tickCoord: p > 0 ? f.coordinate - p * e : f.coordinate
        });
        var h = Ia(e, f.tickCoord, function() {
            return l
        }, c, s);
        h && (s = f.tickCoord - e * (l / 2 + i), o[u - 1] = Me(Me({}, f), {}, {
            isShow: !0
        }))
    }
    for (var v = a ? u - 1 : u, d = function(x) {
            var w = o[x],
                O, m = function() {
                    return O === void 0 && (O = r(w, x)), O
                };
            if (x === 0) {
                var g = e * (w.coordinate - e * m() / 2 - c);
                o[x] = w = Me(Me({}, w), {}, {
                    tickCoord: g < 0 ? w.coordinate - g * e : w.coordinate
                })
            } else o[x] = w = Me(Me({}, w), {}, {
                tickCoord: w.coordinate
            });
            var A = Ia(e, w.tickCoord, m, c, s);
            A && (c = w.tickCoord + e * (m() / 2 + i), o[x] = Me(Me({}, w), {}, {
                isShow: !0
            }))
        }, y = 0; y < v; y++) d(y);
    return o
}

function Ws(e, t, r) {
    var n = e.tick,
        i = e.ticks,
        a = e.viewBox,
        o = e.minTickGap,
        u = e.orientation,
        c = e.interval,
        s = e.tickFormatter,
        f = e.unit,
        l = e.angle;
    if (!i || !i.length || !n) return [];
    if (R(c) || ct.isSsr) return i3(i, typeof c == "number" && R(c) ? c : 0);
    var p = [],
        h = u === "top" || u === "bottom" ? "width" : "height",
        v = f && h === "width" ? En(f, {
            fontSize: t,
            letterSpacing: r
        }) : {
            width: 0,
            height: 0
        },
        d = function(w, O) {
            var m = V(s) ? s(w.value, O) : w.value;
            return h === "width" ? r3(En(m, {
                fontSize: t,
                letterSpacing: r
            }), v, l) : En(m, {
                fontSize: t,
                letterSpacing: r
            })[h]
        },
        y = i.length >= 2 ? Ie(i[1].coordinate - i[0].coordinate) : 1,
        b = n3(a, y, h);
    return c === "equidistantPreserveStart" ? a3(y, b, d, i, o) : (c === "preserveStart" || c === "preserveStartEnd" ? p = l3(y, b, d, i, o, c === "preserveStartEnd") : p = s3(y, b, d, i, o), p.filter(function(x) {
        return x.isShow
    }))
}
var f3 = ["viewBox"],
    p3 = ["viewBox"],
    h3 = ["ticks"];

function Xr(e) {
    "@babel/helpers - typeof";
    return Xr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Xr(e)
}

function Or() {
    return Or = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Or.apply(this, arguments)
}

function Ih(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Oe(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Ih(Object(r), !0).forEach(function(n) {
            zs(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ih(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function au(e, t) {
    if (e == null) return {};
    var r = d3(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function d3(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function v3(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function kh(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, mm(n.key), n)
    }
}

function y3(e, t, r) {
    return t && kh(e.prototype, t), r && kh(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function m3(e, t, r) {
    return t = ka(t), g3(e, ym() ? Reflect.construct(t, r || [], ka(e).constructor) : t.apply(e, r))
}

function g3(e, t) {
    if (t && (Xr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return b3(e)
}

function b3(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function ym() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (ym = function() {
        return !!e
    })()
}

function ka(e) {
    return ka = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, ka(e)
}

function x3(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Pc(e, t)
}

function Pc(e, t) {
    return Pc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Pc(e, t)
}

function zs(e, t, r) {
    return t = mm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function mm(e) {
    var t = w3(e, "string");
    return Xr(t) == "symbol" ? t : t + ""
}

function w3(e, t) {
    if (Xr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Xr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var mn = function(e) {
    function t(r) {
        var n;
        return v3(this, t), n = m3(this, t, [r]), n.state = {
            fontSize: "",
            letterSpacing: ""
        }, n
    }
    return x3(t, e), y3(t, [{
        key: "shouldComponentUpdate",
        value: function(n, i) {
            var a = n.viewBox,
                o = au(n, f3),
                u = this.props,
                c = u.viewBox,
                s = au(u, p3);
            return !Sr(a, c) || !Sr(o, s) || !Sr(i, this.state)
        }
    }, {
        key: "componentDidMount",
        value: function() {
            var n = this.layerReference;
            if (n) {
                var i = n.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
                i && this.setState({
                    fontSize: window.getComputedStyle(i).fontSize,
                    letterSpacing: window.getComputedStyle(i).letterSpacing
                })
            }
        }
    }, {
        key: "getTickLineCoord",
        value: function(n) {
            var i = this.props,
                a = i.x,
                o = i.y,
                u = i.width,
                c = i.height,
                s = i.orientation,
                f = i.tickSize,
                l = i.mirror,
                p = i.tickMargin,
                h, v, d, y, b, x, w = l ? -1 : 1,
                O = n.tickSize || f,
                m = R(n.tickCoord) ? n.tickCoord : n.coordinate;
            switch (s) {
                case "top":
                    h = v = n.coordinate, y = o + +!l * c, d = y - w * O, x = d - w * p, b = m;
                    break;
                case "left":
                    d = y = n.coordinate, v = a + +!l * u, h = v - w * O, b = h - w * p, x = m;
                    break;
                case "right":
                    d = y = n.coordinate, v = a + +l * u, h = v + w * O, b = h + w * p, x = m;
                    break;
                default:
                    h = v = n.coordinate, y = o + +l * c, d = y + w * O, x = d + w * p, b = m;
                    break
            }
            return {
                line: {
                    x1: h,
                    y1: d,
                    x2: v,
                    y2: y
                },
                tick: {
                    x: b,
                    y: x
                }
            }
        }
    }, {
        key: "getTickTextAnchor",
        value: function() {
            var n = this.props,
                i = n.orientation,
                a = n.mirror,
                o;
            switch (i) {
                case "left":
                    o = a ? "start" : "end";
                    break;
                case "right":
                    o = a ? "end" : "start";
                    break;
                default:
                    o = "middle";
                    break
            }
            return o
        }
    }, {
        key: "getTickVerticalAnchor",
        value: function() {
            var n = this.props,
                i = n.orientation,
                a = n.mirror,
                o = "end";
            switch (i) {
                case "left":
                case "right":
                    o = "middle";
                    break;
                case "top":
                    o = a ? "start" : "end";
                    break;
                default:
                    o = a ? "end" : "start";
                    break
            }
            return o
        }
    }, {
        key: "renderAxisLine",
        value: function() {
            var n = this.props,
                i = n.x,
                a = n.y,
                o = n.width,
                u = n.height,
                c = n.orientation,
                s = n.mirror,
                f = n.axisLine,
                l = Oe(Oe(Oe({}, q(this.props, !1)), q(f, !1)), {}, {
                    fill: "none"
                });
            if (c === "top" || c === "bottom") {
                var p = +(c === "top" && !s || c === "bottom" && s);
                l = Oe(Oe({}, l), {}, {
                    x1: i,
                    y1: a + p * u,
                    x2: i + o,
                    y2: a + p * u
                })
            } else {
                var h = +(c === "left" && !s || c === "right" && s);
                l = Oe(Oe({}, l), {}, {
                    x1: i + h * o,
                    y1: a,
                    x2: i + h * o,
                    y2: a + u
                })
            }
            return S.createElement("line", Or({}, l, {
                className: J("recharts-cartesian-axis-line", qe(f, "className"))
            }))
        }
    }, {
        key: "renderTicks",
        value: function(n, i, a) {
            var o = this,
                u = this.props,
                c = u.tickLine,
                s = u.stroke,
                f = u.tick,
                l = u.tickFormatter,
                p = u.unit,
                h = Ws(Oe(Oe({}, this.props), {}, {
                    ticks: n
                }), i, a),
                v = this.getTickTextAnchor(),
                d = this.getTickVerticalAnchor(),
                y = q(this.props, !1),
                b = q(f, !1),
                x = Oe(Oe({}, y), {}, {
                    fill: "none"
                }, q(c, !1)),
                w = h.map(function(O, m) {
                    var g = o.getTickLineCoord(O),
                        A = g.line,
                        P = g.tick,
                        _ = Oe(Oe(Oe(Oe({
                            textAnchor: v,
                            verticalAnchor: d
                        }, y), {}, {
                            stroke: "none",
                            fill: s
                        }, b), P), {}, {
                            index: m,
                            payload: O,
                            visibleTicksCount: h.length,
                            tickFormatter: l
                        });
                    return S.createElement(ee, Or({
                        className: "recharts-cartesian-axis-tick",
                        key: "tick-".concat(O.value, "-").concat(O.coordinate, "-").concat(O.tickCoord)
                    }, or(o.props, O, m)), c && S.createElement("line", Or({}, x, A, {
                        className: J("recharts-cartesian-axis-tick-line", qe(c, "className"))
                    })), f && t.renderTickItem(f, _, "".concat(V(l) ? l(O.value, m) : O.value).concat(p || "")))
                });
            return S.createElement("g", {
                className: "recharts-cartesian-axis-ticks"
            }, w)
        }
    }, {
        key: "render",
        value: function() {
            var n = this,
                i = this.props,
                a = i.axisLine,
                o = i.width,
                u = i.height,
                c = i.ticksGenerator,
                s = i.className,
                f = i.hide;
            if (f) return null;
            var l = this.props,
                p = l.ticks,
                h = au(l, h3),
                v = p;
            return V(c) && (v = p && p.length > 0 ? c(this.props) : c(h)), o <= 0 || u <= 0 || !v || !v.length ? null : S.createElement(ee, {
                className: J("recharts-cartesian-axis", s),
                ref: function(y) {
                    n.layerReference = y
                }
            }, a && this.renderAxisLine(), this.renderTicks(v, this.state.fontSize, this.state.letterSpacing), Te.renderCallByParent(this.props))
        }
    }], [{
        key: "renderTickItem",
        value: function(n, i, a) {
            var o, u = J(i.className, "recharts-cartesian-axis-tick-value");
            return S.isValidElement(n) ? o = S.cloneElement(n, Oe(Oe({}, i), {}, {
                className: u
            })) : V(n) ? o = n(Oe(Oe({}, i), {}, {
                className: u
            })) : o = S.createElement(ur, Or({}, i, {
                className: "recharts-cartesian-axis-tick-value"
            }), a), o
        }
    }])
}(L.Component);
zs(mn, "displayName", "CartesianAxis");
zs(mn, "defaultProps", {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    viewBox: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    },
    orientation: "bottom",
    ticks: [],
    stroke: "#666",
    tickLine: !0,
    axisLine: !0,
    tick: !0,
    mirror: !1,
    minTickGap: 5,
    tickSize: 6,
    tickMargin: 2,
    interval: "preserveEnd"
});
var O3 = ["x1", "y1", "x2", "y2", "key"],
    A3 = ["offset"];

function lr(e) {
    "@babel/helpers - typeof";
    return lr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, lr(e)
}

function Nh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Ce(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Nh(Object(r), !0).forEach(function(n) {
            S3(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Nh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function S3(e, t, r) {
    return t = P3(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function P3(e) {
    var t = _3(e, "string");
    return lr(t) == "symbol" ? t : t + ""
}

function _3(e, t) {
    if (lr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (lr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function tr() {
    return tr = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, tr.apply(this, arguments)
}

function Dh(e, t) {
    if (e == null) return {};
    var r = $3(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function $3(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}
var T3 = function(t) {
    var r = t.fill;
    if (!r || r === "none") return null;
    var n = t.fillOpacity,
        i = t.x,
        a = t.y,
        o = t.width,
        u = t.height,
        c = t.ry;
    return S.createElement("rect", {
        x: i,
        y: a,
        ry: c,
        width: o,
        height: u,
        stroke: "none",
        fill: r,
        fillOpacity: n,
        className: "recharts-cartesian-grid-bg"
    })
};

function gm(e, t) {
    var r;
    if (S.isValidElement(e)) r = S.cloneElement(e, t);
    else if (V(e)) r = e(t);
    else {
        var n = t.x1,
            i = t.y1,
            a = t.x2,
            o = t.y2,
            u = t.key,
            c = Dh(t, O3),
            s = q(c, !1);
        s.offset;
        var f = Dh(s, A3);
        r = S.createElement("line", tr({}, f, {
            x1: n,
            y1: i,
            x2: a,
            y2: o,
            fill: "none",
            key: u
        }))
    }
    return r
}

function E3(e) {
    var t = e.x,
        r = e.width,
        n = e.horizontal,
        i = n === void 0 ? !0 : n,
        a = e.horizontalPoints;
    if (!i || !a || !a.length) return null;
    var o = a.map(function(u, c) {
        var s = Ce(Ce({}, e), {}, {
            x1: t,
            y1: u,
            x2: t + r,
            y2: u,
            key: "line-".concat(c),
            index: c
        });
        return gm(i, s)
    });
    return S.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
    }, o)
}

function j3(e) {
    var t = e.y,
        r = e.height,
        n = e.vertical,
        i = n === void 0 ? !0 : n,
        a = e.verticalPoints;
    if (!i || !a || !a.length) return null;
    var o = a.map(function(u, c) {
        var s = Ce(Ce({}, e), {}, {
            x1: u,
            y1: t,
            x2: u,
            y2: t + r,
            key: "line-".concat(c),
            index: c
        });
        return gm(i, s)
    });
    return S.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
    }, o)
}

function M3(e) {
    var t = e.horizontalFill,
        r = e.fillOpacity,
        n = e.x,
        i = e.y,
        a = e.width,
        o = e.height,
        u = e.horizontalPoints,
        c = e.horizontal,
        s = c === void 0 ? !0 : c;
    if (!s || !t || !t.length) return null;
    var f = u.map(function(p) {
        return Math.round(p + i - i)
    }).sort(function(p, h) {
        return p - h
    });
    i !== f[0] && f.unshift(0);
    var l = f.map(function(p, h) {
        var v = !f[h + 1],
            d = v ? i + o - p : f[h + 1] - p;
        if (d <= 0) return null;
        var y = h % t.length;
        return S.createElement("rect", {
            key: "react-".concat(h),
            y: p,
            x: n,
            height: d,
            width: a,
            stroke: "none",
            fill: t[y],
            fillOpacity: r,
            className: "recharts-cartesian-grid-bg"
        })
    });
    return S.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
    }, l)
}

function C3(e) {
    var t = e.vertical,
        r = t === void 0 ? !0 : t,
        n = e.verticalFill,
        i = e.fillOpacity,
        a = e.x,
        o = e.y,
        u = e.width,
        c = e.height,
        s = e.verticalPoints;
    if (!r || !n || !n.length) return null;
    var f = s.map(function(p) {
        return Math.round(p + a - a)
    }).sort(function(p, h) {
        return p - h
    });
    a !== f[0] && f.unshift(0);
    var l = f.map(function(p, h) {
        var v = !f[h + 1],
            d = v ? a + u - p : f[h + 1] - p;
        if (d <= 0) return null;
        var y = h % n.length;
        return S.createElement("rect", {
            key: "react-".concat(h),
            x: p,
            y: o,
            width: d,
            height: c,
            stroke: "none",
            fill: n[y],
            fillOpacity: i,
            className: "recharts-cartesian-grid-bg"
        })
    });
    return S.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
    }, l)
}
var I3 = function(t, r) {
        var n = t.xAxis,
            i = t.width,
            a = t.height,
            o = t.offset;
        return hy(Ws(Ce(Ce(Ce({}, mn.defaultProps), n), {}, {
            ticks: xt(n, !0),
            viewBox: {
                x: 0,
                y: 0,
                width: i,
                height: a
            }
        })), o.left, o.left + o.width, r)
    },
    k3 = function(t, r) {
        var n = t.yAxis,
            i = t.width,
            a = t.height,
            o = t.offset;
        return hy(Ws(Ce(Ce(Ce({}, mn.defaultProps), n), {}, {
            ticks: xt(n, !0),
            viewBox: {
                x: 0,
                y: 0,
                width: i,
                height: a
            }
        })), o.top, o.top + o.height, r)
    },
    gr = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
    };

function N3(e) {
    var t, r, n, i, a, o, u = Rs(),
        c = Ls(),
        s = wF(),
        f = Ce(Ce({}, e), {}, {
            stroke: (t = e.stroke) !== null && t !== void 0 ? t : gr.stroke,
            fill: (r = e.fill) !== null && r !== void 0 ? r : gr.fill,
            horizontal: (n = e.horizontal) !== null && n !== void 0 ? n : gr.horizontal,
            horizontalFill: (i = e.horizontalFill) !== null && i !== void 0 ? i : gr.horizontalFill,
            vertical: (a = e.vertical) !== null && a !== void 0 ? a : gr.vertical,
            verticalFill: (o = e.verticalFill) !== null && o !== void 0 ? o : gr.verticalFill,
            x: R(e.x) ? e.x : s.left,
            y: R(e.y) ? e.y : s.top,
            width: R(e.width) ? e.width : s.width,
            height: R(e.height) ? e.height : s.height
        }),
        l = f.x,
        p = f.y,
        h = f.width,
        v = f.height,
        d = f.syncWithTicks,
        y = f.horizontalValues,
        b = f.verticalValues,
        x = gF(),
        w = bF();
    if (!R(h) || h <= 0 || !R(v) || v <= 0 || !R(l) || l !== +l || !R(p) || p !== +p) return null;
    var O = f.verticalCoordinatesGenerator || I3,
        m = f.horizontalCoordinatesGenerator || k3,
        g = f.horizontalPoints,
        A = f.verticalPoints;
    if ((!g || !g.length) && V(m)) {
        var P = y && y.length,
            _ = m({
                yAxis: w ? Ce(Ce({}, w), {}, {
                    ticks: P ? y : w.ticks
                }) : void 0,
                width: u,
                height: c,
                offset: s
            }, P ? !0 : d);
        it(Array.isArray(_), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(lr(_), "]")), Array.isArray(_) && (g = _)
    }
    if ((!A || !A.length) && V(O)) {
        var E = b && b.length,
            $ = O({
                xAxis: x ? Ce(Ce({}, x), {}, {
                    ticks: E ? b : x.ticks
                }) : void 0,
                width: u,
                height: c,
                offset: s
            }, E ? !0 : d);
        it(Array.isArray($), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(lr($), "]")), Array.isArray($) && (A = $)
    }
    return S.createElement("g", {
        className: "recharts-cartesian-grid"
    }, S.createElement(T3, {
        fill: f.fill,
        fillOpacity: f.fillOpacity,
        x: f.x,
        y: f.y,
        width: f.width,
        height: f.height,
        ry: f.ry
    }), S.createElement(E3, tr({}, f, {
        offset: s,
        horizontalPoints: g,
        xAxis: x,
        yAxis: w
    })), S.createElement(j3, tr({}, f, {
        offset: s,
        verticalPoints: A,
        xAxis: x,
        yAxis: w
    })), S.createElement(M3, tr({}, f, {
        horizontalPoints: g
    })), S.createElement(C3, tr({}, f, {
        verticalPoints: A
    })))
}
N3.displayName = "CartesianGrid";
var D3 = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
    R3 = ["key"],
    bm;

function Yr(e) {
    "@babel/helpers - typeof";
    return Yr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Yr(e)
}

function xm(e, t) {
    if (e == null) return {};
    var r = L3(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function L3(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function rr() {
    return rr = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, rr.apply(this, arguments)
}

function Rh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Mt(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Rh(Object(r), !0).forEach(function(n) {
            ut(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Rh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function B3(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function Lh(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Om(n.key), n)
    }
}

function F3(e, t, r) {
    return t && Lh(e.prototype, t), r && Lh(e, r), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function W3(e, t, r) {
    return t = Na(t), z3(e, wm() ? Reflect.construct(t, r || [], Na(e).constructor) : t.apply(e, r))
}

function z3(e, t) {
    if (t && (Yr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return U3(e)
}

function U3(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function wm() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (wm = function() {
        return !!e
    })()
}

function Na(e) {
    return Na = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Na(e)
}

function H3(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && _c(e, t)
}

function _c(e, t) {
    return _c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, _c(e, t)
}

function ut(e, t, r) {
    return t = Om(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Om(e) {
    var t = q3(e, "string");
    return Yr(t) == "symbol" ? t : t + ""
}

function q3(e, t) {
    if (Yr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Yr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var dr = function(e) {
    function t() {
        var r;
        B3(this, t);
        for (var n = arguments.length, i = new Array(n), a = 0; a < n; a++) i[a] = arguments[a];
        return r = W3(this, t, [].concat(i)), ut(r, "state", {
            isAnimationFinished: !0
        }), ut(r, "id", cn("recharts-area-")), ut(r, "handleAnimationEnd", function() {
            var o = r.props.onAnimationEnd;
            r.setState({
                isAnimationFinished: !0
            }), V(o) && o()
        }), ut(r, "handleAnimationStart", function() {
            var o = r.props.onAnimationStart;
            r.setState({
                isAnimationFinished: !1
            }), V(o) && o()
        }), r
    }
    return H3(t, e), F3(t, [{
        key: "renderDots",
        value: function(n, i, a) {
            var o = this.props.isAnimationActive,
                u = this.state.isAnimationFinished;
            if (o && !u) return null;
            var c = this.props,
                s = c.dot,
                f = c.points,
                l = c.dataKey,
                p = q(this.props, !1),
                h = q(s, !0),
                v = f.map(function(y, b) {
                    var x = Mt(Mt(Mt({
                        key: "dot-".concat(b),
                        r: 3
                    }, p), h), {}, {
                        index: b,
                        cx: y.x,
                        cy: y.y,
                        dataKey: l,
                        value: y.value,
                        payload: y.payload,
                        points: f
                    });
                    return t.renderDotItem(s, x)
                }),
                d = {
                    clipPath: n ? "url(#clipPath-".concat(i ? "" : "dots-").concat(a, ")") : null
                };
            return S.createElement(ee, rr({
                className: "recharts-area-dots"
            }, d), v)
        }
    }, {
        key: "renderHorizontalRect",
        value: function(n) {
            var i = this.props,
                a = i.baseLine,
                o = i.points,
                u = i.strokeWidth,
                c = o[0].x,
                s = o[o.length - 1].x,
                f = n * Math.abs(c - s),
                l = kt(o.map(function(p) {
                    return p.y || 0
                }));
            return R(a) && typeof a == "number" ? l = Math.max(a, l) : a && Array.isArray(a) && a.length && (l = Math.max(kt(a.map(function(p) {
                return p.y || 0
            })), l)), R(l) ? S.createElement("rect", {
                x: c < s ? c : c - f,
                y: 0,
                width: f,
                height: Math.floor(l + (u ? parseInt("".concat(u), 10) : 1))
            }) : null
        }
    }, {
        key: "renderVerticalRect",
        value: function(n) {
            var i = this.props,
                a = i.baseLine,
                o = i.points,
                u = i.strokeWidth,
                c = o[0].y,
                s = o[o.length - 1].y,
                f = n * Math.abs(c - s),
                l = kt(o.map(function(p) {
                    return p.x || 0
                }));
            return R(a) && typeof a == "number" ? l = Math.max(a, l) : a && Array.isArray(a) && a.length && (l = Math.max(kt(a.map(function(p) {
                return p.x || 0
            })), l)), R(l) ? S.createElement("rect", {
                x: 0,
                y: c < s ? c : c - f,
                width: l + (u ? parseInt("".concat(u), 10) : 1),
                height: Math.floor(f)
            }) : null
        }
    }, {
        key: "renderClipRect",
        value: function(n) {
            var i = this.props.layout;
            return i === "vertical" ? this.renderVerticalRect(n) : this.renderHorizontalRect(n)
        }
    }, {
        key: "renderAreaStatically",
        value: function(n, i, a, o) {
            var u = this.props,
                c = u.layout,
                s = u.type,
                f = u.stroke,
                l = u.connectNulls,
                p = u.isRange;
            u.ref;
            var h = xm(u, D3);
            return S.createElement(ee, {
                clipPath: a ? "url(#clipPath-".concat(o, ")") : null
            }, S.createElement(Tr, rr({}, q(h, !0), {
                points: n,
                connectNulls: l,
                type: s,
                baseLine: i,
                layout: c,
                stroke: "none",
                className: "recharts-area-area"
            })), f !== "none" && S.createElement(Tr, rr({}, q(this.props, !1), {
                className: "recharts-area-curve",
                layout: c,
                type: s,
                connectNulls: l,
                fill: "none",
                points: n
            })), f !== "none" && p && S.createElement(Tr, rr({}, q(this.props, !1), {
                className: "recharts-area-curve",
                layout: c,
                type: s,
                connectNulls: l,
                fill: "none",
                points: i
            })))
        }
    }, {
        key: "renderAreaWithAnimation",
        value: function(n, i) {
            var a = this,
                o = this.props,
                u = o.points,
                c = o.baseLine,
                s = o.isAnimationActive,
                f = o.animationBegin,
                l = o.animationDuration,
                p = o.animationEasing,
                h = o.animationId,
                v = this.state,
                d = v.prevPoints,
                y = v.prevBaseLine;
            return S.createElement(pt, {
                begin: f,
                duration: l,
                isActive: s,
                easing: p,
                from: {
                    t: 0
                },
                to: {
                    t: 1
                },
                key: "area-".concat(h),
                onAnimationEnd: this.handleAnimationEnd,
                onAnimationStart: this.handleAnimationStart
            }, function(b) {
                var x = b.t;
                if (d) {
                    var w = d.length / u.length,
                        O = u.map(function(P, _) {
                            var E = Math.floor(_ * w);
                            if (d[E]) {
                                var $ = d[E],
                                    T = Le($.x, P.x),
                                    M = Le($.y, P.y);
                                return Mt(Mt({}, P), {}, {
                                    x: T(x),
                                    y: M(x)
                                })
                            }
                            return P
                        }),
                        m;
                    if (R(c) && typeof c == "number") {
                        var g = Le(y, c);
                        m = g(x)
                    } else if (Y(c) || un(c)) {
                        var A = Le(y, 0);
                        m = A(x)
                    } else m = c.map(function(P, _) {
                        var E = Math.floor(_ * w);
                        if (y[E]) {
                            var $ = y[E],
                                T = Le($.x, P.x),
                                M = Le($.y, P.y);
                            return Mt(Mt({}, P), {}, {
                                x: T(x),
                                y: M(x)
                            })
                        }
                        return P
                    });
                    return a.renderAreaStatically(O, m, n, i)
                }
                return S.createElement(ee, null, S.createElement("defs", null, S.createElement("clipPath", {
                    id: "animationClipPath-".concat(i)
                }, a.renderClipRect(x))), S.createElement(ee, {
                    clipPath: "url(#animationClipPath-".concat(i, ")")
                }, a.renderAreaStatically(u, c, n, i)))
            })
        }
    }, {
        key: "renderArea",
        value: function(n, i) {
            var a = this.props,
                o = a.points,
                u = a.baseLine,
                c = a.isAnimationActive,
                s = this.state,
                f = s.prevPoints,
                l = s.prevBaseLine,
                p = s.totalLength;
            return c && o && o.length && (!f && p > 0 || !Rr(f, o) || !Rr(l, u)) ? this.renderAreaWithAnimation(n, i) : this.renderAreaStatically(o, u, n, i)
        }
    }, {
        key: "render",
        value: function() {
            var n, i = this.props,
                a = i.hide,
                o = i.dot,
                u = i.points,
                c = i.className,
                s = i.top,
                f = i.left,
                l = i.xAxis,
                p = i.yAxis,
                h = i.width,
                v = i.height,
                d = i.isAnimationActive,
                y = i.id;
            if (a || !u || !u.length) return null;
            var b = this.state.isAnimationFinished,
                x = u.length === 1,
                w = J("recharts-area", c),
                O = l && l.allowDataOverflow,
                m = p && p.allowDataOverflow,
                g = O || m,
                A = Y(y) ? this.id : y,
                P = (n = q(o, !1)) !== null && n !== void 0 ? n : {
                    r: 3,
                    strokeWidth: 2
                },
                _ = P.r,
                E = _ === void 0 ? 3 : _,
                $ = P.strokeWidth,
                T = $ === void 0 ? 2 : $,
                M = $x(o) ? o : {},
                I = M.clipDot,
                C = I === void 0 ? !0 : I,
                k = E * 2 + T;
            return S.createElement(ee, {
                className: w
            }, O || m ? S.createElement("defs", null, S.createElement("clipPath", {
                id: "clipPath-".concat(A)
            }, S.createElement("rect", {
                x: O ? f : f - h / 2,
                y: m ? s : s - v / 2,
                width: O ? h : h * 2,
                height: m ? v : v * 2
            })), !C && S.createElement("clipPath", {
                id: "clipPath-dots-".concat(A)
            }, S.createElement("rect", {
                x: f - k / 2,
                y: s - k / 2,
                width: h + k,
                height: v + k
            }))) : null, x ? null : this.renderArea(g, A), (o || x) && this.renderDots(g, C, A), (!d || b) && At.renderCallByParent(this.props, u))
        }
    }], [{
        key: "getDerivedStateFromProps",
        value: function(n, i) {
            return n.animationId !== i.prevAnimationId ? {
                prevAnimationId: n.animationId,
                curPoints: n.points,
                curBaseLine: n.baseLine,
                prevPoints: i.curPoints,
                prevBaseLine: i.curBaseLine
            } : n.points !== i.curPoints || n.baseLine !== i.curBaseLine ? {
                curPoints: n.points,
                curBaseLine: n.baseLine
            } : null
        }
    }])
}(L.PureComponent);
bm = dr;
ut(dr, "displayName", "Area");
ut(dr, "defaultProps", {
    stroke: "#3182bd",
    fill: "#3182bd",
    fillOpacity: .6,
    xAxisId: 0,
    yAxisId: 0,
    legendType: "line",
    connectNulls: !1,
    points: [],
    dot: !1,
    activeDot: !0,
    hide: !1,
    isAnimationActive: !ct.isSsr,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease"
});
ut(dr, "getBaseValue", function(e, t, r, n) {
    var i = e.layout,
        a = e.baseValue,
        o = t.props.baseValue,
        u = o ? ? a;
    if (R(u) && typeof u == "number") return u;
    var c = i === "horizontal" ? n : r,
        s = c.scale.domain();
    if (c.type === "number") {
        var f = Math.max(s[0], s[1]),
            l = Math.min(s[0], s[1]);
        return u === "dataMin" ? l : u === "dataMax" || f < 0 ? f : Math.max(Math.min(s[0], s[1]), 0)
    }
    return u === "dataMin" ? s[0] : u === "dataMax" ? s[1] : s[0]
});
ut(dr, "getComposedData", function(e) {
    var t = e.props,
        r = e.item,
        n = e.xAxis,
        i = e.yAxis,
        a = e.xAxisTicks,
        o = e.yAxisTicks,
        u = e.bandSize,
        c = e.dataKey,
        s = e.stackedData,
        f = e.dataStartIndex,
        l = e.displayedData,
        p = e.offset,
        h = t.layout,
        v = s && s.length,
        d = bm.getBaseValue(t, r, n, i),
        y = h === "horizontal",
        b = !1,
        x = l.map(function(O, m) {
            var g;
            v ? g = s[f + m] : (g = Se(O, c), Array.isArray(g) ? b = !0 : g = [d, g]);
            var A = g[1] == null || v && Se(O, c) == null;
            return y ? {
                x: sp({
                    axis: n,
                    ticks: a,
                    bandSize: u,
                    entry: O,
                    index: m
                }),
                y: A ? null : i.scale(g[1]),
                value: g,
                payload: O
            } : {
                x: A ? null : n.scale(g[1]),
                y: sp({
                    axis: i,
                    ticks: o,
                    bandSize: u,
                    entry: O,
                    index: m
                }),
                value: g,
                payload: O
            }
        }),
        w;
    return v || b ? w = x.map(function(O) {
        var m = Array.isArray(O.value) ? O.value[0] : null;
        return y ? {
            x: O.x,
            y: m != null && O.y != null ? i.scale(m) : null
        } : {
            x: m != null ? n.scale(m) : null,
            y: O.y
        }
    }) : w = y ? i.scale(d) : n.scale(d), Mt({
        points: x,
        baseLine: w,
        layout: h,
        isRange: b
    }, p)
});
ut(dr, "renderDotItem", function(e, t) {
    var r;
    if (S.isValidElement(e)) r = S.cloneElement(e, t);
    else if (V(e)) r = e(t);
    else {
        var n = J("recharts-area-dot", typeof e != "boolean" ? e.className : ""),
            i = t.key,
            a = xm(t, R3);
        r = S.createElement(bo, rr({}, a, {
            key: i,
            className: n
        }))
    }
    return r
});

function Zr(e) {
    "@babel/helpers - typeof";
    return Zr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Zr(e)
}

function K3(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function G3(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Pm(n.key), n)
    }
}

function V3(e, t, r) {
    return t && G3(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function X3(e, t, r) {
    return t = Da(t), Y3(e, Am() ? Reflect.construct(t, r || [], Da(e).constructor) : t.apply(e, r))
}

function Y3(e, t) {
    if (t && (Zr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return Z3(e)
}

function Z3(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Am() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Am = function() {
        return !!e
    })()
}

function Da(e) {
    return Da = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Da(e)
}

function J3(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && $c(e, t)
}

function $c(e, t) {
    return $c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, $c(e, t)
}

function Sm(e, t, r) {
    return t = Pm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Pm(e) {
    var t = Q3(e, "string");
    return Zr(t) == "symbol" ? t : t + ""
}

function Q3(e, t) {
    if (Zr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Zr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function Tc() {
    return Tc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Tc.apply(this, arguments)
}

function eW(e) {
    var t = e.xAxisId,
        r = Rs(),
        n = Ls(),
        i = um(t);
    return i == null ? null : L.createElement(mn, Tc({}, i, {
        className: J("recharts-".concat(i.axisType, " ").concat(i.axisType), i.className),
        viewBox: {
            x: 0,
            y: 0,
            width: r,
            height: n
        },
        ticksGenerator: function(o) {
            return xt(o, !0)
        }
    }))
}
var Mo = function(e) {
    function t() {
        return K3(this, t), X3(this, t, arguments)
    }
    return J3(t, e), V3(t, [{
        key: "render",
        value: function() {
            return L.createElement(eW, this.props)
        }
    }])
}(L.Component);
Sm(Mo, "displayName", "XAxis");
Sm(Mo, "defaultProps", {
    allowDecimals: !0,
    hide: !1,
    orientation: "bottom",
    width: 0,
    height: 30,
    mirror: !1,
    xAxisId: 0,
    tickCount: 5,
    type: "category",
    padding: {
        left: 0,
        right: 0
    },
    allowDataOverflow: !1,
    scale: "auto",
    reversed: !1,
    allowDuplicatedCategory: !0
});

function Jr(e) {
    "@babel/helpers - typeof";
    return Jr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Jr(e)
}

function tW(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function rW(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Tm(n.key), n)
    }
}

function nW(e, t, r) {
    return t && rW(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function iW(e, t, r) {
    return t = Ra(t), aW(e, _m() ? Reflect.construct(t, r || [], Ra(e).constructor) : t.apply(e, r))
}

function aW(e, t) {
    if (t && (Jr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return oW(e)
}

function oW(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function _m() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (_m = function() {
        return !!e
    })()
}

function Ra(e) {
    return Ra = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, Ra(e)
}

function uW(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Ec(e, t)
}

function Ec(e, t) {
    return Ec = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Ec(e, t)
}

function $m(e, t, r) {
    return t = Tm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function Tm(e) {
    var t = cW(e, "string");
    return Jr(t) == "symbol" ? t : t + ""
}

function cW(e, t) {
    if (Jr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Jr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function jc() {
    return jc = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, jc.apply(this, arguments)
}
var sW = function(t) {
        var r = t.yAxisId,
            n = Rs(),
            i = Ls(),
            a = cm(r);
        return a == null ? null : L.createElement(mn, jc({}, a, {
            className: J("recharts-".concat(a.axisType, " ").concat(a.axisType), a.className),
            viewBox: {
                x: 0,
                y: 0,
                width: n,
                height: i
            },
            ticksGenerator: function(u) {
                return xt(u, !0)
            }
        }))
    },
    Co = function(e) {
        function t() {
            return tW(this, t), iW(this, t, arguments)
        }
        return uW(t, e), nW(t, [{
            key: "render",
            value: function() {
                return L.createElement(sW, this.props)
            }
        }])
    }(L.Component);
$m(Co, "displayName", "YAxis");
$m(Co, "defaultProps", {
    allowDuplicatedCategory: !0,
    allowDecimals: !0,
    hide: !1,
    orientation: "left",
    width: 60,
    height: 0,
    mirror: !1,
    yAxisId: 0,
    tickCount: 5,
    type: "number",
    padding: {
        top: 0,
        bottom: 0
    },
    allowDataOverflow: !1,
    scale: "auto",
    reversed: !1
});

function Bh(e) {
    return hW(e) || pW(e) || fW(e) || lW()
}

function lW() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function fW(e, t) {
    if (e) {
        if (typeof e == "string") return Mc(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Mc(e, t)
    }
}

function pW(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function hW(e) {
    if (Array.isArray(e)) return Mc(e)
}

function Mc(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}
var Cc = function(t, r, n, i, a) {
        var o = Ze(t, Fs),
            u = Ze(t, To),
            c = [].concat(Bh(o), Bh(u)),
            s = Ze(t, jo),
            f = "".concat(i, "Id"),
            l = i[0],
            p = r;
        if (c.length && (p = c.reduce(function(d, y) {
                if (y.props[f] === n && lt(y.props, "extendDomain") && R(y.props[l])) {
                    var b = y.props[l];
                    return [Math.min(d[0], b), Math.max(d[1], b)]
                }
                return d
            }, p)), s.length) {
            var h = "".concat(l, "1"),
                v = "".concat(l, "2");
            p = s.reduce(function(d, y) {
                if (y.props[f] === n && lt(y.props, "extendDomain") && R(y.props[h]) && R(y.props[v])) {
                    var b = y.props[h],
                        x = y.props[v];
                    return [Math.min(d[0], b, x), Math.max(d[1], b, x)]
                }
                return d
            }, p)
        }
        return a && a.length && (p = a.reduce(function(d, y) {
            return R(y) ? [Math.min(d[0], y), Math.max(d[1], y)] : d
        }, p)), p
    },
    Em = {
        exports: {}
    };
(function(e) {
    var t = Object.prototype.hasOwnProperty,
        r = "~";

    function n() {}
    Object.create && (n.prototype = Object.create(null), new n().__proto__ || (r = !1));

    function i(c, s, f) {
        this.fn = c, this.context = s, this.once = f || !1
    }

    function a(c, s, f, l, p) {
        if (typeof f != "function") throw new TypeError("The listener must be a function");
        var h = new i(f, l || c, p),
            v = r ? r + s : s;
        return c._events[v] ? c._events[v].fn ? c._events[v] = [c._events[v], h] : c._events[v].push(h) : (c._events[v] = h, c._eventsCount++), c
    }

    function o(c, s) {
        --c._eventsCount === 0 ? c._events = new n : delete c._events[s]
    }

    function u() {
        this._events = new n, this._eventsCount = 0
    }
    u.prototype.eventNames = function() {
        var s = [],
            f, l;
        if (this._eventsCount === 0) return s;
        for (l in f = this._events) t.call(f, l) && s.push(r ? l.slice(1) : l);
        return Object.getOwnPropertySymbols ? s.concat(Object.getOwnPropertySymbols(f)) : s
    }, u.prototype.listeners = function(s) {
        var f = r ? r + s : s,
            l = this._events[f];
        if (!l) return [];
        if (l.fn) return [l.fn];
        for (var p = 0, h = l.length, v = new Array(h); p < h; p++) v[p] = l[p].fn;
        return v
    }, u.prototype.listenerCount = function(s) {
        var f = r ? r + s : s,
            l = this._events[f];
        return l ? l.fn ? 1 : l.length : 0
    }, u.prototype.emit = function(s, f, l, p, h, v) {
        var d = r ? r + s : s;
        if (!this._events[d]) return !1;
        var y = this._events[d],
            b = arguments.length,
            x, w;
        if (y.fn) {
            switch (y.once && this.removeListener(s, y.fn, void 0, !0), b) {
                case 1:
                    return y.fn.call(y.context), !0;
                case 2:
                    return y.fn.call(y.context, f), !0;
                case 3:
                    return y.fn.call(y.context, f, l), !0;
                case 4:
                    return y.fn.call(y.context, f, l, p), !0;
                case 5:
                    return y.fn.call(y.context, f, l, p, h), !0;
                case 6:
                    return y.fn.call(y.context, f, l, p, h, v), !0
            }
            for (w = 1, x = new Array(b - 1); w < b; w++) x[w - 1] = arguments[w];
            y.fn.apply(y.context, x)
        } else {
            var O = y.length,
                m;
            for (w = 0; w < O; w++) switch (y[w].once && this.removeListener(s, y[w].fn, void 0, !0), b) {
                case 1:
                    y[w].fn.call(y[w].context);
                    break;
                case 2:
                    y[w].fn.call(y[w].context, f);
                    break;
                case 3:
                    y[w].fn.call(y[w].context, f, l);
                    break;
                case 4:
                    y[w].fn.call(y[w].context, f, l, p);
                    break;
                default:
                    if (!x)
                        for (m = 1, x = new Array(b - 1); m < b; m++) x[m - 1] = arguments[m];
                    y[w].fn.apply(y[w].context, x)
            }
        }
        return !0
    }, u.prototype.on = function(s, f, l) {
        return a(this, s, f, l, !1)
    }, u.prototype.once = function(s, f, l) {
        return a(this, s, f, l, !0)
    }, u.prototype.removeListener = function(s, f, l, p) {
        var h = r ? r + s : s;
        if (!this._events[h]) return this;
        if (!f) return o(this, h), this;
        var v = this._events[h];
        if (v.fn) v.fn === f && (!p || v.once) && (!l || v.context === l) && o(this, h);
        else {
            for (var d = 0, y = [], b = v.length; d < b; d++)(v[d].fn !== f || p && !v[d].once || l && v[d].context !== l) && y.push(v[d]);
            y.length ? this._events[h] = y.length === 1 ? y[0] : y : o(this, h)
        }
        return this
    }, u.prototype.removeAllListeners = function(s) {
        var f;
        return s ? (f = r ? r + s : s, this._events[f] && o(this, f)) : (this._events = new n, this._eventsCount = 0), this
    }, u.prototype.off = u.prototype.removeListener, u.prototype.addListener = u.prototype.on, u.prefixed = r, u.EventEmitter = u, e.exports = u
})(Em);
var dW = Em.exports;
const vW = oe(dW);
var ou = new vW,
    uu = "recharts.syncMouseEvents";

function di(e) {
    "@babel/helpers - typeof";
    return di = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, di(e)
}

function yW(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function mW(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, jm(n.key), n)
    }
}

function gW(e, t, r) {
    return t && mW(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function cu(e, t, r) {
    return t = jm(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function jm(e) {
    var t = bW(e, "string");
    return di(t) == "symbol" ? t : t + ""
}

function bW(e, t) {
    if (di(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t);
        if (di(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return String(e)
}
var xW = function() {
    function e() {
        yW(this, e), cu(this, "activeIndex", 0), cu(this, "coordinateList", []), cu(this, "layout", "horizontal")
    }
    return gW(e, [{
        key: "setDetails",
        value: function(r) {
            var n, i = r.coordinateList,
                a = i === void 0 ? null : i,
                o = r.container,
                u = o === void 0 ? null : o,
                c = r.layout,
                s = c === void 0 ? null : c,
                f = r.offset,
                l = f === void 0 ? null : f,
                p = r.mouseHandlerCallback,
                h = p === void 0 ? null : p;
            this.coordinateList = (n = a ? ? this.coordinateList) !== null && n !== void 0 ? n : [], this.container = u ? ? this.container, this.layout = s ? ? this.layout, this.offset = l ? ? this.offset, this.mouseHandlerCallback = h ? ? this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
    }, {
        key: "focus",
        value: function() {
            this.spoofMouse()
        }
    }, {
        key: "keyboardEvent",
        value: function(r) {
            if (this.coordinateList.length !== 0) switch (r.key) {
                case "ArrowRight":
                    {
                        if (this.layout !== "horizontal") return;this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1),
                        this.spoofMouse();
                        break
                    }
                case "ArrowLeft":
                    {
                        if (this.layout !== "horizontal") return;this.activeIndex = Math.max(this.activeIndex - 1, 0),
                        this.spoofMouse();
                        break
                    }
            }
        }
    }, {
        key: "setIndex",
        value: function(r) {
            this.activeIndex = r
        }
    }, {
        key: "spoofMouse",
        value: function() {
            var r, n;
            if (this.layout === "horizontal" && this.coordinateList.length !== 0) {
                var i = this.container.getBoundingClientRect(),
                    a = i.x,
                    o = i.y,
                    u = i.height,
                    c = this.coordinateList[this.activeIndex].coordinate,
                    s = ((r = window) === null || r === void 0 ? void 0 : r.scrollX) || 0,
                    f = ((n = window) === null || n === void 0 ? void 0 : n.scrollY) || 0,
                    l = a + c + s,
                    p = o + this.offset.top + u / 2 + f;
                this.mouseHandlerCallback({
                    pageX: l,
                    pageY: p
                })
            }
        }
    }])
}();

function wW(e, t, r) {
    if (r === "number" && t === !0 && Array.isArray(e)) {
        var n = e ? .[0],
            i = e ? .[1];
        if (n && i && R(n) && R(i)) return !0
    }
    return !1
}

function OW(e, t, r, n) {
    var i = n / 2;
    return {
        stroke: "none",
        fill: "#ccc",
        x: e === "horizontal" ? t.x - i : r.left + .5,
        y: e === "horizontal" ? r.top + .5 : t.y - i,
        width: e === "horizontal" ? n : r.width - 1,
        height: e === "horizontal" ? r.height - 1 : n
    }
}

function Mm(e) {
    var t = e.cx,
        r = e.cy,
        n = e.radius,
        i = e.startAngle,
        a = e.endAngle,
        o = le(t, r, n, i),
        u = le(t, r, n, a);
    return {
        points: [o, u],
        cx: t,
        cy: r,
        radius: n,
        startAngle: i,
        endAngle: a
    }
}

function AW(e, t, r) {
    var n, i, a, o;
    if (e === "horizontal") n = t.x, a = n, i = r.top, o = r.top + r.height;
    else if (e === "vertical") i = t.y, o = i, n = r.left, a = r.left + r.width;
    else if (t.cx != null && t.cy != null)
        if (e === "centric") {
            var u = t.cx,
                c = t.cy,
                s = t.innerRadius,
                f = t.outerRadius,
                l = t.angle,
                p = le(u, c, s, l),
                h = le(u, c, f, l);
            n = p.x, i = p.y, a = h.x, o = h.y
        } else return Mm(t);
    return [{
        x: n,
        y: i
    }, {
        x: a,
        y: o
    }]
}

function vi(e) {
    "@babel/helpers - typeof";
    return vi = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, vi(e)
}

function Fh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function Di(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Fh(Object(r), !0).forEach(function(n) {
            SW(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function SW(e, t, r) {
    return t = PW(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function PW(e) {
    var t = _W(e, "string");
    return vi(t) == "symbol" ? t : t + ""
}

function _W(e, t) {
    if (vi(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (vi(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}

function $W(e) {
    var t, r, n = e.element,
        i = e.tooltipEventType,
        a = e.isActive,
        o = e.activeCoordinate,
        u = e.activePayload,
        c = e.offset,
        s = e.activeTooltipIndex,
        f = e.tooltipAxisBandSize,
        l = e.layout,
        p = e.chartName,
        h = (t = n.props.cursor) !== null && t !== void 0 ? t : (r = n.type.defaultProps) === null || r === void 0 ? void 0 : r.cursor;
    if (!n || !h || !a || !o || p !== "ScatterChart" && i !== "axis") return null;
    var v, d = Tr;
    if (p === "ScatterChart") v = o, d = VD;
    else if (p === "BarChart") v = OW(l, o, c, f), d = Is;
    else if (l === "radial") {
        var y = Mm(o),
            b = y.cx,
            x = y.cy,
            w = y.radius,
            O = y.startAngle,
            m = y.endAngle;
        v = {
            cx: b,
            cy: x,
            startAngle: O,
            endAngle: m,
            innerRadius: w,
            outerRadius: w
        }, d = Sy
    } else v = {
        points: AW(l, o, c)
    }, d = Tr;
    var g = Di(Di(Di(Di({
        stroke: "#ccc",
        pointerEvents: "none"
    }, c), v), q(h, !1)), {}, {
        payload: u,
        payloadIndex: s,
        className: J("recharts-tooltip-cursor", h.className)
    });
    return L.isValidElement(h) ? L.cloneElement(h, g) : L.createElement(d, g)
}
var TW = ["item"],
    EW = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

function Qr(e) {
    "@babel/helpers - typeof";
    return Qr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
        return typeof t
    } : function(t) {
        return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
    }, Qr(e)
}

function Ar() {
    return Ar = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
        }
        return e
    }, Ar.apply(this, arguments)
}

function Wh(e, t) {
    return CW(e) || MW(e, t) || Im(e, t) || jW()
}

function jW() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function MW(e, t) {
    var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
    if (r != null) {
        var n, i, a, o, u = [],
            c = !0,
            s = !1;
        try {
            if (a = (r = r.call(e)).next, t !== 0)
                for (; !(c = (n = a.call(r)).done) && (u.push(n.value), u.length !== t); c = !0);
        } catch (f) {
            s = !0, i = f
        } finally {
            try {
                if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return
            } finally {
                if (s) throw i
            }
        }
        return u
    }
}

function CW(e) {
    if (Array.isArray(e)) return e
}

function zh(e, t) {
    if (e == null) return {};
    var r = IW(e, t),
        n, i;
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (i = 0; i < a.length; i++) n = a[i], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n])
    }
    return r
}

function IW(e, t) {
    if (e == null) return {};
    var r = {};
    for (var n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)) {
            if (t.indexOf(n) >= 0) continue;
            r[n] = e[n]
        }
    return r
}

function kW(e, t) {
    if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}

function NW(e, t) {
    for (var r = 0; r < t.length; r++) {
        var n = t[r];
        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, km(n.key), n)
    }
}

function DW(e, t, r) {
    return t && NW(e.prototype, t), Object.defineProperty(e, "prototype", {
        writable: !1
    }), e
}

function RW(e, t, r) {
    return t = La(t), LW(e, Cm() ? Reflect.construct(t, r || [], La(e).constructor) : t.apply(e, r))
}

function LW(e, t) {
    if (t && (Qr(t) === "object" || typeof t == "function")) return t;
    if (t !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return BW(e)
}

function BW(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e
}

function Cm() {
    try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
    } catch {}
    return (Cm = function() {
        return !!e
    })()
}

function La(e) {
    return La = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
        return r.__proto__ || Object.getPrototypeOf(r)
    }, La(e)
}

function FW(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Super expression must either be null or a function");
    e.prototype = Object.create(t && t.prototype, {
        constructor: {
            value: e,
            writable: !0,
            configurable: !0
        }
    }), Object.defineProperty(e, "prototype", {
        writable: !1
    }), t && Ic(e, t)
}

function Ic(e, t) {
    return Ic = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
        return n.__proto__ = i, n
    }, Ic(e, t)
}

function en(e) {
    return UW(e) || zW(e) || Im(e) || WW()
}

function WW() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
}

function Im(e, t) {
    if (e) {
        if (typeof e == "string") return kc(e, t);
        var r = Object.prototype.toString.call(e).slice(8, -1);
        if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
        if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return kc(e, t)
    }
}

function zW(e) {
    if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e)
}

function UW(e) {
    if (Array.isArray(e)) return kc(e)
}

function kc(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
    return n
}

function Uh(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        t && (n = n.filter(function(i) {
            return Object.getOwnPropertyDescriptor(e, i).enumerable
        })), r.push.apply(r, n)
    }
    return r
}

function j(e) {
    for (var t = 1; t < arguments.length; t++) {
        var r = arguments[t] != null ? arguments[t] : {};
        t % 2 ? Uh(Object(r), !0).forEach(function(n) {
            K(e, n, r[n])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Uh(Object(r)).forEach(function(n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n))
        })
    }
    return e
}

function K(e, t, r) {
    return t = km(t), t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = r, e
}

function km(e) {
    var t = HW(e, "string");
    return Qr(t) == "symbol" ? t : t + ""
}

function HW(e, t) {
    if (Qr(e) != "object" || !e) return e;
    var r = e[Symbol.toPrimitive];
    if (r !== void 0) {
        var n = r.call(e, t || "default");
        if (Qr(n) != "object") return n;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (t === "string" ? String : Number)(e)
}
var qW = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
    },
    KW = {
        width: "100%",
        height: "100%"
    },
    Nm = {
        x: 0,
        y: 0
    };

function Ri(e) {
    return e
}
var GW = function(t, r) {
        return r === "horizontal" ? t.x : r === "vertical" ? t.y : r === "centric" ? t.angle : t.radius
    },
    VW = function(t, r, n, i) {
        var a = r.find(function(f) {
            return f && f.index === n
        });
        if (a) {
            if (t === "horizontal") return {
                x: a.coordinate,
                y: i.y
            };
            if (t === "vertical") return {
                x: i.x,
                y: a.coordinate
            };
            if (t === "centric") {
                var o = a.coordinate,
                    u = i.radius;
                return j(j(j({}, i), le(i.cx, i.cy, u, o)), {}, {
                    angle: o,
                    radius: u
                })
            }
            var c = a.coordinate,
                s = i.angle;
            return j(j(j({}, i), le(i.cx, i.cy, c, s)), {}, {
                angle: s,
                radius: c
            })
        }
        return Nm
    },
    Io = function(t, r) {
        var n = r.graphicalItems,
            i = r.dataStartIndex,
            a = r.dataEndIndex,
            o = (n ? ? []).reduce(function(u, c) {
                var s = c.props.data;
                return s && s.length ? [].concat(en(u), en(s)) : u
            }, []);
        return o.length > 0 ? o : t && t.length && R(i) && R(a) ? t.slice(i, a + 1) : []
    };

function Dm(e) {
    return e === "number" ? [0, "auto"] : void 0
}
var Nc = function(t, r, n, i) {
        var a = t.graphicalItems,
            o = t.tooltipAxis,
            u = Io(r, t);
        return n < 0 || !a || !a.length || n >= u.length ? null : a.reduce(function(c, s) {
            var f, l = (f = s.props.data) !== null && f !== void 0 ? f : r;
            l && t.dataStartIndex + t.dataEndIndex !== 0 && t.dataEndIndex - t.dataStartIndex >= n && (l = l.slice(t.dataStartIndex, t.dataEndIndex + 1));
            var p;
            if (o.dataKey && !o.allowDuplicatedCategory) {
                var h = l === void 0 ? u : l;
                p = Bi(h, o.dataKey, i)
            } else p = l && l[n] || u[n];
            return p ? [].concat(en(c), [gy(s, p)]) : c
        }, [])
    },
    Hh = function(t, r, n, i) {
        var a = i || {
                x: t.chartX,
                y: t.chartY
            },
            o = GW(a, n),
            u = t.orderedTooltipTicks,
            c = t.tooltipAxis,
            s = t.tooltipTicks,
            f = Tk(o, u, s, c);
        if (f >= 0 && s) {
            var l = s[f] && s[f].value,
                p = Nc(t, r, f, l),
                h = VW(n, u, f, a);
            return {
                activeTooltipIndex: f,
                activeLabel: l,
                activePayload: p,
                activeCoordinate: h
            }
        }
        return null
    },
    XW = function(t, r) {
        var n = r.axes,
            i = r.graphicalItems,
            a = r.axisType,
            o = r.axisIdKey,
            u = r.stackGroups,
            c = r.dataStartIndex,
            s = r.dataEndIndex,
            f = t.layout,
            l = t.children,
            p = t.stackOffset,
            h = py(f, a);
        return n.reduce(function(v, d) {
            var y, b = d.type.defaultProps !== void 0 ? j(j({}, d.type.defaultProps), d.props) : d.props,
                x = b.type,
                w = b.dataKey,
                O = b.allowDataOverflow,
                m = b.allowDuplicatedCategory,
                g = b.scale,
                A = b.ticks,
                P = b.includeHidden,
                _ = b[o];
            if (v[_]) return v;
            var E = Io(t.data, {
                    graphicalItems: i.filter(function(z) {
                        var X, fe = o in z.props ? z.props[o] : (X = z.type.defaultProps) === null || X === void 0 ? void 0 : X[o];
                        return fe === _
                    }),
                    dataStartIndex: c,
                    dataEndIndex: s
                }),
                $ = E.length,
                T, M, I;
            wW(b.domain, O, x) && (T = Yu(b.domain, null, O), h && (x === "number" || g !== "auto") && (I = Mn(E, w, "category")));
            var C = Dm(x);
            if (!T || T.length === 0) {
                var k, N = (k = b.domain) !== null && k !== void 0 ? k : C;
                if (w) {
                    if (T = Mn(E, w, x), x === "category" && h) {
                        var B = mx(T);
                        m && B ? (M = T, T = Pa(0, $)) : m || (T = hp(N, T, d).reduce(function(z, X) {
                            return z.indexOf(X) >= 0 ? z : [].concat(en(z), [X])
                        }, []))
                    } else if (x === "category") m ? T = T.filter(function(z) {
                        return z !== "" && !Y(z)
                    }) : T = hp(N, T, d).reduce(function(z, X) {
                        return z.indexOf(X) >= 0 || X === "" || Y(X) ? z : [].concat(en(z), [X])
                    }, []);
                    else if (x === "number") {
                        var F = Ik(E, i.filter(function(z) {
                            var X, fe, me = o in z.props ? z.props[o] : (X = z.type.defaultProps) === null || X === void 0 ? void 0 : X[o],
                                We = "hide" in z.props ? z.props.hide : (fe = z.type.defaultProps) === null || fe === void 0 ? void 0 : fe.hide;
                            return me === _ && (P || !We)
                        }), w, a, f);
                        F && (T = F)
                    }
                    h && (x === "number" || g !== "auto") && (I = Mn(E, w, "category"))
                } else h ? T = Pa(0, $) : u && u[_] && u[_].hasStack && x === "number" ? T = p === "expand" ? [0, 1] : my(u[_].stackGroups, c, s) : T = fy(E, i.filter(function(z) {
                    var X = o in z.props ? z.props[o] : z.type.defaultProps[o],
                        fe = "hide" in z.props ? z.props.hide : z.type.defaultProps.hide;
                    return X === _ && (P || !fe)
                }), x, f, !0);
                if (x === "number") T = Cc(l, T, _, a, A), N && (T = Yu(N, T, O));
                else if (x === "category" && N) {
                    var H = N,
                        G = T.every(function(z) {
                            return H.indexOf(z) >= 0
                        });
                    G && (T = H)
                }
            }
            return j(j({}, v), {}, K({}, _, j(j({}, b), {}, {
                axisType: a,
                domain: T,
                categoricalDomain: I,
                duplicateDomain: M,
                originalDomain: (y = b.domain) !== null && y !== void 0 ? y : C,
                isCategorical: h,
                layout: f
            })))
        }, {})
    },
    YW = function(t, r) {
        var n = r.graphicalItems,
            i = r.Axis,
            a = r.axisType,
            o = r.axisIdKey,
            u = r.stackGroups,
            c = r.dataStartIndex,
            s = r.dataEndIndex,
            f = t.layout,
            l = t.children,
            p = Io(t.data, {
                graphicalItems: n,
                dataStartIndex: c,
                dataEndIndex: s
            }),
            h = p.length,
            v = py(f, a),
            d = -1;
        return n.reduce(function(y, b) {
            var x = b.type.defaultProps !== void 0 ? j(j({}, b.type.defaultProps), b.props) : b.props,
                w = x[o],
                O = Dm("number");
            if (!y[w]) {
                d++;
                var m;
                return v ? m = Pa(0, h) : u && u[w] && u[w].hasStack ? (m = my(u[w].stackGroups, c, s), m = Cc(l, m, w, a)) : (m = Yu(O, fy(p, n.filter(function(g) {
                    var A, P, _ = o in g.props ? g.props[o] : (A = g.type.defaultProps) === null || A === void 0 ? void 0 : A[o],
                        E = "hide" in g.props ? g.props.hide : (P = g.type.defaultProps) === null || P === void 0 ? void 0 : P.hide;
                    return _ === w && !E
                }), "number", f), i.defaultProps.allowDataOverflow), m = Cc(l, m, w, a)), j(j({}, y), {}, K({}, w, j(j({
                    axisType: a
                }, i.defaultProps), {}, {
                    hide: !0,
                    orientation: qe(qW, "".concat(a, ".").concat(d % 2), null),
                    domain: m,
                    originalDomain: O,
                    isCategorical: v,
                    layout: f
                })))
            }
            return y
        }, {})
    },
    ZW = function(t, r) {
        var n = r.axisType,
            i = n === void 0 ? "xAxis" : n,
            a = r.AxisComp,
            o = r.graphicalItems,
            u = r.stackGroups,
            c = r.dataStartIndex,
            s = r.dataEndIndex,
            f = t.children,
            l = "".concat(i, "Id"),
            p = Ze(f, a),
            h = {};
        return p && p.length ? h = XW(t, {
            axes: p,
            graphicalItems: o,
            axisType: i,
            axisIdKey: l,
            stackGroups: u,
            dataStartIndex: c,
            dataEndIndex: s
        }) : o && o.length && (h = YW(t, {
            Axis: a,
            graphicalItems: o,
            axisType: i,
            axisIdKey: l,
            stackGroups: u,
            dataStartIndex: c,
            dataEndIndex: s
        })), h
    },
    JW = function(t) {
        var r = It(t),
            n = xt(r, !1, !0);
        return {
            tooltipTicks: n,
            orderedTooltipTicks: as(n, function(i) {
                return i.coordinate
            }),
            tooltipAxis: r,
            tooltipAxisBandSize: ha(r, n)
        }
    },
    qh = function(t) {
        var r = t.children,
            n = t.defaultShowTooltip,
            i = Ue(r, Hr),
            a = 0,
            o = 0;
        return t.data && t.data.length !== 0 && (o = t.data.length - 1), i && i.props && (i.props.startIndex >= 0 && (a = i.props.startIndex), i.props.endIndex >= 0 && (o = i.props.endIndex)), {
            chartX: 0,
            chartY: 0,
            dataStartIndex: a,
            dataEndIndex: o,
            activeTooltipIndex: -1,
            isTooltipActive: !!n
        }
    },
    QW = function(t) {
        return !t || !t.length ? !1 : t.some(function(r) {
            var n = wt(r && r.type);
            return n && n.indexOf("Bar") >= 0
        })
    },
    Kh = function(t) {
        return t === "horizontal" ? {
            numericAxisName: "yAxis",
            cateAxisName: "xAxis"
        } : t === "vertical" ? {
            numericAxisName: "xAxis",
            cateAxisName: "yAxis"
        } : t === "centric" ? {
            numericAxisName: "radiusAxis",
            cateAxisName: "angleAxis"
        } : {
            numericAxisName: "angleAxis",
            cateAxisName: "radiusAxis"
        }
    },
    ez = function(t, r) {
        var n = t.props,
            i = t.graphicalItems,
            a = t.xAxisMap,
            o = a === void 0 ? {} : a,
            u = t.yAxisMap,
            c = u === void 0 ? {} : u,
            s = n.width,
            f = n.height,
            l = n.children,
            p = n.margin || {},
            h = Ue(l, Hr),
            v = Ue(l, Pr),
            d = Object.keys(c).reduce(function(m, g) {
                var A = c[g],
                    P = A.orientation;
                return !A.mirror && !A.hide ? j(j({}, m), {}, K({}, P, m[P] + A.width)) : m
            }, {
                left: p.left || 0,
                right: p.right || 0
            }),
            y = Object.keys(o).reduce(function(m, g) {
                var A = o[g],
                    P = A.orientation;
                return !A.mirror && !A.hide ? j(j({}, m), {}, K({}, P, qe(m, "".concat(P)) + A.height)) : m
            }, {
                top: p.top || 0,
                bottom: p.bottom || 0
            }),
            b = j(j({}, y), d),
            x = b.bottom;
        h && (b.bottom += h.props.height || Hr.defaultProps.height), v && r && (b = Mk(b, i, n, r));
        var w = s - b.left - b.right,
            O = f - b.top - b.bottom;
        return j(j({
            brushBottom: x
        }, b), {}, {
            width: Math.max(w, 0),
            height: Math.max(O, 0)
        })
    },
    tz = function(t, r) {
        if (r === "xAxis") return t[r].width;
        if (r === "yAxis") return t[r].height
    },
    Us = function(t) {
        var r = t.chartName,
            n = t.GraphicalChild,
            i = t.defaultTooltipEventType,
            a = i === void 0 ? "axis" : i,
            o = t.validateTooltipEventTypes,
            u = o === void 0 ? ["axis"] : o,
            c = t.axisComponents,
            s = t.legendContent,
            f = t.formatAxisMap,
            l = t.defaultProps,
            p = function(b, x) {
                var w = x.graphicalItems,
                    O = x.stackGroups,
                    m = x.offset,
                    g = x.updateId,
                    A = x.dataStartIndex,
                    P = x.dataEndIndex,
                    _ = b.barSize,
                    E = b.layout,
                    $ = b.barGap,
                    T = b.barCategoryGap,
                    M = b.maxBarSize,
                    I = Kh(E),
                    C = I.numericAxisName,
                    k = I.cateAxisName,
                    N = QW(w),
                    B = [];
                return w.forEach(function(F, H) {
                    var G = Io(b.data, {
                            graphicalItems: [F],
                            dataStartIndex: A,
                            dataEndIndex: P
                        }),
                        z = F.type.defaultProps !== void 0 ? j(j({}, F.type.defaultProps), F.props) : F.props,
                        X = z.dataKey,
                        fe = z.maxBarSize,
                        me = z["".concat(C, "Id")],
                        We = z["".concat(k, "Id")],
                        zt = {},
                        De = c.reduce(function(Ut, Ht) {
                            var ko = x["".concat(Ht.axisType, "Map")],
                                Hs = z["".concat(Ht.axisType, "Id")];
                            ko && ko[Hs] || Ht.axisType === "zAxis" || sr();
                            var qs = ko[Hs];
                            return j(j({}, Ut), {}, K(K({}, Ht.axisType, qs), "".concat(Ht.axisType, "Ticks"), xt(qs)))
                        }, zt),
                        W = De[k],
                        Z = De["".concat(k, "Ticks")],
                        Q = O && O[me] && O[me].hasStack && zk(F, O[me].stackGroups),
                        D = wt(F.type).indexOf("Bar") >= 0,
                        ve = ha(W, Z),
                        te = [],
                        xe = N && Ek({
                            barSize: _,
                            stackGroups: O,
                            totalSize: tz(De, k)
                        });
                    if (D) {
                        var we, Re, jt = Y(fe) ? M : fe,
                            vr = (we = (Re = ha(W, Z, !0)) !== null && Re !== void 0 ? Re : jt) !== null && we !== void 0 ? we : 0;
                        te = jk({
                            barGap: $,
                            barCategoryGap: T,
                            bandSize: vr !== ve ? vr : ve,
                            sizeList: xe[We],
                            maxBarSize: jt
                        }), vr !== ve && (te = te.map(function(Ut) {
                            return j(j({}, Ut), {}, {
                                position: j(j({}, Ut.position), {}, {
                                    offset: Ut.position.offset - vr / 2
                                })
                            })
                        }))
                    }
                    var Oi = F && F.type && F.type.getComposedData;
                    Oi && B.push({
                        props: j(j({}, Oi(j(j({}, De), {}, {
                            displayedData: G,
                            props: b,
                            dataKey: X,
                            item: F,
                            bandSize: ve,
                            barPosition: te,
                            offset: m,
                            stackedData: Q,
                            layout: E,
                            dataStartIndex: A,
                            dataEndIndex: P
                        }))), {}, K(K(K({
                            key: F.key || "item-".concat(H)
                        }, C, De[C]), k, De[k]), "animationId", g)),
                        childIndex: jx(F, b.children),
                        item: F
                    })
                }), B
            },
            h = function(b, x) {
                var w = b.props,
                    O = b.dataStartIndex,
                    m = b.dataEndIndex,
                    g = b.updateId;
                if (!al({
                        props: w
                    })) return null;
                var A = w.children,
                    P = w.layout,
                    _ = w.stackOffset,
                    E = w.data,
                    $ = w.reverseStackOrder,
                    T = Kh(P),
                    M = T.numericAxisName,
                    I = T.cateAxisName,
                    C = Ze(A, n),
                    k = Fk(E, C, "".concat(M, "Id"), "".concat(I, "Id"), _, $),
                    N = c.reduce(function(z, X) {
                        var fe = "".concat(X.axisType, "Map");
                        return j(j({}, z), {}, K({}, fe, ZW(w, j(j({}, X), {}, {
                            graphicalItems: C,
                            stackGroups: X.axisType === M && k,
                            dataStartIndex: O,
                            dataEndIndex: m
                        }))))
                    }, {}),
                    B = ez(j(j({}, N), {}, {
                        props: w,
                        graphicalItems: C
                    }), x ? .legendBBox);
                Object.keys(N).forEach(function(z) {
                    N[z] = f(w, N[z], B, z.replace("Map", ""), r)
                });
                var F = N["".concat(I, "Map")],
                    H = JW(F),
                    G = p(w, j(j({}, N), {}, {
                        dataStartIndex: O,
                        dataEndIndex: m,
                        updateId: g,
                        graphicalItems: C,
                        stackGroups: k,
                        offset: B
                    }));
                return j(j({
                    formattedGraphicalItems: G,
                    graphicalItems: C,
                    offset: B,
                    stackGroups: k
                }, H), N)
            },
            v = function(y) {
                function b(x) {
                    var w, O, m;
                    return kW(this, b), m = RW(this, b, [x]), K(m, "eventEmitterSymbol", Symbol("rechartsEventEmitter")), K(m, "accessibilityManager", new xW), K(m, "handleLegendBBoxUpdate", function(g) {
                        if (g) {
                            var A = m.state,
                                P = A.dataStartIndex,
                                _ = A.dataEndIndex,
                                E = A.updateId;
                            m.setState(j({
                                legendBBox: g
                            }, h({
                                props: m.props,
                                dataStartIndex: P,
                                dataEndIndex: _,
                                updateId: E
                            }, j(j({}, m.state), {}, {
                                legendBBox: g
                            }))))
                        }
                    }), K(m, "handleReceiveSyncEvent", function(g, A, P) {
                        if (m.props.syncId === g) {
                            if (P === m.eventEmitterSymbol && typeof m.props.syncMethod != "function") return;
                            m.applySyncEvent(A)
                        }
                    }), K(m, "handleBrushChange", function(g) {
                        var A = g.startIndex,
                            P = g.endIndex;
                        if (A !== m.state.dataStartIndex || P !== m.state.dataEndIndex) {
                            var _ = m.state.updateId;
                            m.setState(function() {
                                return j({
                                    dataStartIndex: A,
                                    dataEndIndex: P
                                }, h({
                                    props: m.props,
                                    dataStartIndex: A,
                                    dataEndIndex: P,
                                    updateId: _
                                }, m.state))
                            }), m.triggerSyncEvent({
                                dataStartIndex: A,
                                dataEndIndex: P
                            })
                        }
                    }), K(m, "handleMouseEnter", function(g) {
                        var A = m.getMouseInfo(g);
                        if (A) {
                            var P = j(j({}, A), {}, {
                                isTooltipActive: !0
                            });
                            m.setState(P), m.triggerSyncEvent(P);
                            var _ = m.props.onMouseEnter;
                            V(_) && _(P, g)
                        }
                    }), K(m, "triggeredAfterMouseMove", function(g) {
                        var A = m.getMouseInfo(g),
                            P = A ? j(j({}, A), {}, {
                                isTooltipActive: !0
                            }) : {
                                isTooltipActive: !1
                            };
                        m.setState(P), m.triggerSyncEvent(P);
                        var _ = m.props.onMouseMove;
                        V(_) && _(P, g)
                    }), K(m, "handleItemMouseEnter", function(g) {
                        m.setState(function() {
                            return {
                                isTooltipActive: !0,
                                activeItem: g,
                                activePayload: g.tooltipPayload,
                                activeCoordinate: g.tooltipPosition || {
                                    x: g.cx,
                                    y: g.cy
                                }
                            }
                        })
                    }), K(m, "handleItemMouseLeave", function() {
                        m.setState(function() {
                            return {
                                isTooltipActive: !1
                            }
                        })
                    }), K(m, "handleMouseMove", function(g) {
                        g.persist(), m.throttleTriggeredAfterMouseMove(g)
                    }), K(m, "handleMouseLeave", function(g) {
                        m.throttleTriggeredAfterMouseMove.cancel();
                        var A = {
                            isTooltipActive: !1
                        };
                        m.setState(A), m.triggerSyncEvent(A);
                        var P = m.props.onMouseLeave;
                        V(P) && P(A, g)
                    }), K(m, "handleOuterEvent", function(g) {
                        var A = Ex(g),
                            P = qe(m.props, "".concat(A));
                        if (A && V(P)) {
                            var _, E;
                            /.*touch.*/i.test(A) ? E = m.getMouseInfo(g.changedTouches[0]) : E = m.getMouseInfo(g), P((_ = E) !== null && _ !== void 0 ? _ : {}, g)
                        }
                    }), K(m, "handleClick", function(g) {
                        var A = m.getMouseInfo(g);
                        if (A) {
                            var P = j(j({}, A), {}, {
                                isTooltipActive: !0
                            });
                            m.setState(P), m.triggerSyncEvent(P);
                            var _ = m.props.onClick;
                            V(_) && _(P, g)
                        }
                    }), K(m, "handleMouseDown", function(g) {
                        var A = m.props.onMouseDown;
                        if (V(A)) {
                            var P = m.getMouseInfo(g);
                            A(P, g)
                        }
                    }), K(m, "handleMouseUp", function(g) {
                        var A = m.props.onMouseUp;
                        if (V(A)) {
                            var P = m.getMouseInfo(g);
                            A(P, g)
                        }
                    }), K(m, "handleTouchMove", function(g) {
                        g.changedTouches != null && g.changedTouches.length > 0 && m.throttleTriggeredAfterMouseMove(g.changedTouches[0])
                    }), K(m, "handleTouchStart", function(g) {
                        g.changedTouches != null && g.changedTouches.length > 0 && m.handleMouseDown(g.changedTouches[0])
                    }), K(m, "handleTouchEnd", function(g) {
                        g.changedTouches != null && g.changedTouches.length > 0 && m.handleMouseUp(g.changedTouches[0])
                    }), K(m, "handleDoubleClick", function(g) {
                        var A = m.props.onDoubleClick;
                        if (V(A)) {
                            var P = m.getMouseInfo(g);
                            A(P, g)
                        }
                    }), K(m, "handleContextMenu", function(g) {
                        var A = m.props.onContextMenu;
                        if (V(A)) {
                            var P = m.getMouseInfo(g);
                            A(P, g)
                        }
                    }), K(m, "triggerSyncEvent", function(g) {
                        m.props.syncId !== void 0 && ou.emit(uu, m.props.syncId, g, m.eventEmitterSymbol)
                    }), K(m, "applySyncEvent", function(g) {
                        var A = m.props,
                            P = A.layout,
                            _ = A.syncMethod,
                            E = m.state.updateId,
                            $ = g.dataStartIndex,
                            T = g.dataEndIndex;
                        if (g.dataStartIndex !== void 0 || g.dataEndIndex !== void 0) m.setState(j({
                            dataStartIndex: $,
                            dataEndIndex: T
                        }, h({
                            props: m.props,
                            dataStartIndex: $,
                            dataEndIndex: T,
                            updateId: E
                        }, m.state)));
                        else if (g.activeTooltipIndex !== void 0) {
                            var M = g.chartX,
                                I = g.chartY,
                                C = g.activeTooltipIndex,
                                k = m.state,
                                N = k.offset,
                                B = k.tooltipTicks;
                            if (!N) return;
                            if (typeof _ == "function") C = _(B, g);
                            else if (_ === "value") {
                                C = -1;
                                for (var F = 0; F < B.length; F++)
                                    if (B[F].value === g.activeLabel) {
                                        C = F;
                                        break
                                    }
                            }
                            var H = j(j({}, N), {}, {
                                    x: N.left,
                                    y: N.top
                                }),
                                G = Math.min(M, H.x + H.width),
                                z = Math.min(I, H.y + H.height),
                                X = B[C] && B[C].value,
                                fe = Nc(m.state, m.props.data, C),
                                me = B[C] ? {
                                    x: P === "horizontal" ? B[C].coordinate : G,
                                    y: P === "horizontal" ? z : B[C].coordinate
                                } : Nm;
                            m.setState(j(j({}, g), {}, {
                                activeLabel: X,
                                activeCoordinate: me,
                                activePayload: fe,
                                activeTooltipIndex: C
                            }))
                        } else m.setState(g)
                    }), K(m, "renderCursor", function(g) {
                        var A, P = m.state,
                            _ = P.isTooltipActive,
                            E = P.activeCoordinate,
                            $ = P.activePayload,
                            T = P.offset,
                            M = P.activeTooltipIndex,
                            I = P.tooltipAxisBandSize,
                            C = m.getTooltipEventType(),
                            k = (A = g.props.active) !== null && A !== void 0 ? A : _,
                            N = m.props.layout,
                            B = g.key || "_recharts-cursor";
                        return S.createElement($W, {
                            key: B,
                            activeCoordinate: E,
                            activePayload: $,
                            activeTooltipIndex: M,
                            chartName: r,
                            element: g,
                            isActive: k,
                            layout: N,
                            offset: T,
                            tooltipAxisBandSize: I,
                            tooltipEventType: C
                        })
                    }), K(m, "renderPolarAxis", function(g, A, P) {
                        var _ = qe(g, "type.axisType"),
                            E = qe(m.state, "".concat(_, "Map")),
                            $ = g.type.defaultProps,
                            T = $ !== void 0 ? j(j({}, $), g.props) : g.props,
                            M = E && E[T["".concat(_, "Id")]];
                        return L.cloneElement(g, j(j({}, M), {}, {
                            className: J(_, M.className),
                            key: g.key || "".concat(A, "-").concat(P),
                            ticks: xt(M, !0)
                        }))
                    }), K(m, "renderPolarGrid", function(g) {
                        var A = g.props,
                            P = A.radialLines,
                            _ = A.polarAngles,
                            E = A.polarRadius,
                            $ = m.state,
                            T = $.radiusAxisMap,
                            M = $.angleAxisMap,
                            I = It(T),
                            C = It(M),
                            k = C.cx,
                            N = C.cy,
                            B = C.innerRadius,
                            F = C.outerRadius;
                        return L.cloneElement(g, {
                            polarAngles: Array.isArray(_) ? _ : xt(C, !0).map(function(H) {
                                return H.coordinate
                            }),
                            polarRadius: Array.isArray(E) ? E : xt(I, !0).map(function(H) {
                                return H.coordinate
                            }),
                            cx: k,
                            cy: N,
                            innerRadius: B,
                            outerRadius: F,
                            key: g.key || "polar-grid",
                            radialLines: P
                        })
                    }), K(m, "renderLegend", function() {
                        var g = m.state.formattedGraphicalItems,
                            A = m.props,
                            P = A.children,
                            _ = A.width,
                            E = A.height,
                            $ = m.props.margin || {},
                            T = _ - ($.left || 0) - ($.right || 0),
                            M = sy({
                                children: P,
                                formattedGraphicalItems: g,
                                legendWidth: T,
                                legendContent: s
                            });
                        if (!M) return null;
                        var I = M.item,
                            C = zh(M, TW);
                        return L.cloneElement(I, j(j({}, C), {}, {
                            chartWidth: _,
                            chartHeight: E,
                            margin: $,
                            onBBoxUpdate: m.handleLegendBBoxUpdate
                        }))
                    }), K(m, "renderTooltip", function() {
                        var g, A = m.props,
                            P = A.children,
                            _ = A.accessibilityLayer,
                            E = Ue(P, yt);
                        if (!E) return null;
                        var $ = m.state,
                            T = $.isTooltipActive,
                            M = $.activeCoordinate,
                            I = $.activePayload,
                            C = $.activeLabel,
                            k = $.offset,
                            N = (g = E.props.active) !== null && g !== void 0 ? g : T;
                        return L.cloneElement(E, {
                            viewBox: j(j({}, k), {}, {
                                x: k.left,
                                y: k.top
                            }),
                            active: N,
                            label: C,
                            payload: N ? I : [],
                            coordinate: M,
                            accessibilityLayer: _
                        })
                    }), K(m, "renderBrush", function(g) {
                        var A = m.props,
                            P = A.margin,
                            _ = A.data,
                            E = m.state,
                            $ = E.offset,
                            T = E.dataStartIndex,
                            M = E.dataEndIndex,
                            I = E.updateId;
                        return L.cloneElement(g, {
                            key: g.key || "_recharts-brush",
                            onChange: Ci(m.handleBrushChange, g.props.onChange),
                            data: _,
                            x: R(g.props.x) ? g.props.x : $.left,
                            y: R(g.props.y) ? g.props.y : $.top + $.height + $.brushBottom - (P.bottom || 0),
                            width: R(g.props.width) ? g.props.width : $.width,
                            startIndex: T,
                            endIndex: M,
                            updateId: "brush-".concat(I)
                        })
                    }), K(m, "renderReferenceElement", function(g, A, P) {
                        if (!g) return null;
                        var _ = m,
                            E = _.clipPathId,
                            $ = m.state,
                            T = $.xAxisMap,
                            M = $.yAxisMap,
                            I = $.offset,
                            C = g.type.defaultProps || {},
                            k = g.props,
                            N = k.xAxisId,
                            B = N === void 0 ? C.xAxisId : N,
                            F = k.yAxisId,
                            H = F === void 0 ? C.yAxisId : F;
                        return L.cloneElement(g, {
                            key: g.key || "".concat(A, "-").concat(P),
                            xAxis: T[B],
                            yAxis: M[H],
                            viewBox: {
                                x: I.left,
                                y: I.top,
                                width: I.width,
                                height: I.height
                            },
                            clipPathId: E
                        })
                    }), K(m, "renderActivePoints", function(g) {
                        var A = g.item,
                            P = g.activePoint,
                            _ = g.basePoint,
                            E = g.childIndex,
                            $ = g.isRange,
                            T = [],
                            M = A.props.key,
                            I = A.item.type.defaultProps !== void 0 ? j(j({}, A.item.type.defaultProps), A.item.props) : A.item.props,
                            C = I.activeDot,
                            k = I.dataKey,
                            N = j(j({
                                index: E,
                                dataKey: k,
                                cx: P.x,
                                cy: P.y,
                                r: 4,
                                fill: Cs(A.item),
                                strokeWidth: 2,
                                stroke: "#fff",
                                payload: P.payload,
                                value: P.value
                            }, q(C, !1)), Fi(C));
                        return T.push(b.renderActiveDot(C, N, "".concat(M, "-activePoint-").concat(E))), _ ? T.push(b.renderActiveDot(C, j(j({}, N), {}, {
                            cx: _.x,
                            cy: _.y
                        }), "".concat(M, "-basePoint-").concat(E))) : $ && T.push(null), T
                    }), K(m, "renderGraphicChild", function(g, A, P) {
                        var _ = m.filterFormatItem(g, A, P);
                        if (!_) return null;
                        var E = m.getTooltipEventType(),
                            $ = m.state,
                            T = $.isTooltipActive,
                            M = $.tooltipAxis,
                            I = $.activeTooltipIndex,
                            C = $.activeLabel,
                            k = m.props.children,
                            N = Ue(k, yt),
                            B = _.props,
                            F = B.points,
                            H = B.isRange,
                            G = B.baseLine,
                            z = _.item.type.defaultProps !== void 0 ? j(j({}, _.item.type.defaultProps), _.item.props) : _.item.props,
                            X = z.activeDot,
                            fe = z.hide,
                            me = z.activeBar,
                            We = z.activeShape,
                            zt = !!(!fe && T && N && (X || me || We)),
                            De = {};
                        E !== "axis" && N && N.props.trigger === "click" ? De = {
                            onClick: Ci(m.handleItemMouseEnter, g.props.onClick)
                        } : E !== "axis" && (De = {
                            onMouseLeave: Ci(m.handleItemMouseLeave, g.props.onMouseLeave),
                            onMouseEnter: Ci(m.handleItemMouseEnter, g.props.onMouseEnter)
                        });
                        var W = L.cloneElement(g, j(j({}, _.props), De));

                        function Z(Ht) {
                            return typeof M.dataKey == "function" ? M.dataKey(Ht.payload) : null
                        }
                        if (zt)
                            if (I >= 0) {
                                var Q, D;
                                if (M.dataKey && !M.allowDuplicatedCategory) {
                                    var ve = typeof M.dataKey == "function" ? Z : "payload.".concat(M.dataKey.toString());
                                    Q = Bi(F, ve, C), D = H && G && Bi(G, ve, C)
                                } else Q = F ? .[I], D = H && G && G[I];
                                if (We || me) {
                                    var te = g.props.activeIndex !== void 0 ? g.props.activeIndex : I;
                                    return [L.cloneElement(g, j(j(j({}, _.props), De), {}, {
                                        activeIndex: te
                                    })), null, null]
                                }
                                if (!Y(Q)) return [W].concat(en(m.renderActivePoints({
                                    item: _,
                                    activePoint: Q,
                                    basePoint: D,
                                    childIndex: I,
                                    isRange: H
                                })))
                            } else {
                                var xe, we = (xe = m.getItemByXY(m.state.activeCoordinate)) !== null && xe !== void 0 ? xe : {
                                        graphicalItem: W
                                    },
                                    Re = we.graphicalItem,
                                    jt = Re.item,
                                    vr = jt === void 0 ? g : jt,
                                    Oi = Re.childIndex,
                                    Ut = j(j(j({}, _.props), De), {}, {
                                        activeIndex: Oi
                                    });
                                return [L.cloneElement(vr, Ut), null, null]
                            }
                        return H ? [W, null, null] : [W, null]
                    }), K(m, "renderCustomized", function(g, A, P) {
                        return L.cloneElement(g, j(j({
                            key: "recharts-customized-".concat(P)
                        }, m.props), m.state))
                    }), K(m, "renderMap", {
                        CartesianGrid: {
                            handler: Ri,
                            once: !0
                        },
                        ReferenceArea: {
                            handler: m.renderReferenceElement
                        },
                        ReferenceLine: {
                            handler: Ri
                        },
                        ReferenceDot: {
                            handler: m.renderReferenceElement
                        },
                        XAxis: {
                            handler: Ri
                        },
                        YAxis: {
                            handler: Ri
                        },
                        Brush: {
                            handler: m.renderBrush,
                            once: !0
                        },
                        Bar: {
                            handler: m.renderGraphicChild
                        },
                        Line: {
                            handler: m.renderGraphicChild
                        },
                        Area: {
                            handler: m.renderGraphicChild
                        },
                        Radar: {
                            handler: m.renderGraphicChild
                        },
                        RadialBar: {
                            handler: m.renderGraphicChild
                        },
                        Scatter: {
                            handler: m.renderGraphicChild
                        },
                        Pie: {
                            handler: m.renderGraphicChild
                        },
                        Funnel: {
                            handler: m.renderGraphicChild
                        },
                        Tooltip: {
                            handler: m.renderCursor,
                            once: !0
                        },
                        PolarGrid: {
                            handler: m.renderPolarGrid,
                            once: !0
                        },
                        PolarAngleAxis: {
                            handler: m.renderPolarAxis
                        },
                        PolarRadiusAxis: {
                            handler: m.renderPolarAxis
                        },
                        Customized: {
                            handler: m.renderCustomized
                        }
                    }), m.clipPathId = "".concat((w = x.id) !== null && w !== void 0 ? w : cn("recharts"), "-clip"), m.throttleTriggeredAfterMouseMove = cv(m.triggeredAfterMouseMove, (O = x.throttleDelay) !== null && O !== void 0 ? O : 1e3 / 60), m.state = {}, m
                }
                return FW(b, y), DW(b, [{
                    key: "componentDidMount",
                    value: function() {
                        var w, O;
                        this.addListener(), this.accessibilityManager.setDetails({
                            container: this.container,
                            offset: {
                                left: (w = this.props.margin.left) !== null && w !== void 0 ? w : 0,
                                top: (O = this.props.margin.top) !== null && O !== void 0 ? O : 0
                            },
                            coordinateList: this.state.tooltipTicks,
                            mouseHandlerCallback: this.triggeredAfterMouseMove,
                            layout: this.props.layout
                        }), this.displayDefaultTooltip()
                    }
                }, {
                    key: "displayDefaultTooltip",
                    value: function() {
                        var w = this.props,
                            O = w.children,
                            m = w.data,
                            g = w.height,
                            A = w.layout,
                            P = Ue(O, yt);
                        if (P) {
                            var _ = P.props.defaultIndex;
                            if (!(typeof _ != "number" || _ < 0 || _ > this.state.tooltipTicks.length - 1)) {
                                var E = this.state.tooltipTicks[_] && this.state.tooltipTicks[_].value,
                                    $ = Nc(this.state, m, _, E),
                                    T = this.state.tooltipTicks[_].coordinate,
                                    M = (this.state.offset.top + g) / 2,
                                    I = A === "horizontal",
                                    C = I ? {
                                        x: T,
                                        y: M
                                    } : {
                                        y: T,
                                        x: M
                                    },
                                    k = this.state.formattedGraphicalItems.find(function(B) {
                                        var F = B.item;
                                        return F.type.name === "Scatter"
                                    });
                                k && (C = j(j({}, C), k.props.points[_].tooltipPosition), $ = k.props.points[_].tooltipPayload);
                                var N = {
                                    activeTooltipIndex: _,
                                    isTooltipActive: !0,
                                    activeLabel: E,
                                    activePayload: $,
                                    activeCoordinate: C
                                };
                                this.setState(N), this.renderCursor(P), this.accessibilityManager.setIndex(_)
                            }
                        }
                    }
                }, {
                    key: "getSnapshotBeforeUpdate",
                    value: function(w, O) {
                        if (!this.props.accessibilityLayer) return null;
                        if (this.state.tooltipTicks !== O.tooltipTicks && this.accessibilityManager.setDetails({
                                coordinateList: this.state.tooltipTicks
                            }), this.props.layout !== w.layout && this.accessibilityManager.setDetails({
                                layout: this.props.layout
                            }), this.props.margin !== w.margin) {
                            var m, g;
                            this.accessibilityManager.setDetails({
                                offset: {
                                    left: (m = this.props.margin.left) !== null && m !== void 0 ? m : 0,
                                    top: (g = this.props.margin.top) !== null && g !== void 0 ? g : 0
                                }
                            })
                        }
                        return null
                    }
                }, {
                    key: "componentDidUpdate",
                    value: function(w) {
                        fu([Ue(w.children, yt)], [Ue(this.props.children, yt)]) || this.displayDefaultTooltip()
                    }
                }, {
                    key: "componentWillUnmount",
                    value: function() {
                        this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
                    }
                }, {
                    key: "getTooltipEventType",
                    value: function() {
                        var w = Ue(this.props.children, yt);
                        if (w && typeof w.props.shared == "boolean") {
                            var O = w.props.shared ? "axis" : "item";
                            return u.indexOf(O) >= 0 ? O : a
                        }
                        return a
                    }
                }, {
                    key: "getMouseInfo",
                    value: function(w) {
                        if (!this.container) return null;
                        var O = this.container,
                            m = O.getBoundingClientRect(),
                            g = rj(m),
                            A = {
                                chartX: Math.round(w.pageX - g.left),
                                chartY: Math.round(w.pageY - g.top)
                            },
                            P = m.width / O.offsetWidth || 1,
                            _ = this.inRange(A.chartX, A.chartY, P);
                        if (!_) return null;
                        var E = this.state,
                            $ = E.xAxisMap,
                            T = E.yAxisMap,
                            M = this.getTooltipEventType(),
                            I = Hh(this.state, this.props.data, this.props.layout, _);
                        if (M !== "axis" && $ && T) {
                            var C = It($).scale,
                                k = It(T).scale,
                                N = C && C.invert ? C.invert(A.chartX) : null,
                                B = k && k.invert ? k.invert(A.chartY) : null;
                            return j(j({}, A), {}, {
                                xValue: N,
                                yValue: B
                            }, I)
                        }
                        return I ? j(j({}, A), I) : null
                    }
                }, {
                    key: "inRange",
                    value: function(w, O) {
                        var m = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1,
                            g = this.props.layout,
                            A = w / m,
                            P = O / m;
                        if (g === "horizontal" || g === "vertical") {
                            var _ = this.state.offset,
                                E = A >= _.left && A <= _.left + _.width && P >= _.top && P <= _.top + _.height;
                            return E ? {
                                x: A,
                                y: P
                            } : null
                        }
                        var $ = this.state,
                            T = $.angleAxisMap,
                            M = $.radiusAxisMap;
                        if (T && M) {
                            var I = It(T);
                            return yp({
                                x: A,
                                y: P
                            }, I)
                        }
                        return null
                    }
                }, {
                    key: "parseEventsOfWrapper",
                    value: function() {
                        var w = this.props.children,
                            O = this.getTooltipEventType(),
                            m = Ue(w, yt),
                            g = {};
                        m && O === "axis" && (m.props.trigger === "click" ? g = {
                            onClick: this.handleClick
                        } : g = {
                            onMouseEnter: this.handleMouseEnter,
                            onDoubleClick: this.handleDoubleClick,
                            onMouseMove: this.handleMouseMove,
                            onMouseLeave: this.handleMouseLeave,
                            onTouchMove: this.handleTouchMove,
                            onTouchStart: this.handleTouchStart,
                            onTouchEnd: this.handleTouchEnd,
                            onContextMenu: this.handleContextMenu
                        });
                        var A = Fi(this.props, this.handleOuterEvent);
                        return j(j({}, A), g)
                    }
                }, {
                    key: "addListener",
                    value: function() {
                        ou.on(uu, this.handleReceiveSyncEvent)
                    }
                }, {
                    key: "removeListener",
                    value: function() {
                        ou.removeListener(uu, this.handleReceiveSyncEvent)
                    }
                }, {
                    key: "filterFormatItem",
                    value: function(w, O, m) {
                        for (var g = this.state.formattedGraphicalItems, A = 0, P = g.length; A < P; A++) {
                            var _ = g[A];
                            if (_.item === w || _.props.key === w.key || O === wt(_.item.type) && m === _.childIndex) return _
                        }
                        return null
                    }
                }, {
                    key: "renderClipPath",
                    value: function() {
                        var w = this.clipPathId,
                            O = this.state.offset,
                            m = O.left,
                            g = O.top,
                            A = O.height,
                            P = O.width;
                        return S.createElement("defs", null, S.createElement("clipPath", {
                            id: w
                        }, S.createElement("rect", {
                            x: m,
                            y: g,
                            height: A,
                            width: P
                        })))
                    }
                }, {
                    key: "getXScales",
                    value: function() {
                        var w = this.state.xAxisMap;
                        return w ? Object.entries(w).reduce(function(O, m) {
                            var g = Wh(m, 2),
                                A = g[0],
                                P = g[1];
                            return j(j({}, O), {}, K({}, A, P.scale))
                        }, {}) : null
                    }
                }, {
                    key: "getYScales",
                    value: function() {
                        var w = this.state.yAxisMap;
                        return w ? Object.entries(w).reduce(function(O, m) {
                            var g = Wh(m, 2),
                                A = g[0],
                                P = g[1];
                            return j(j({}, O), {}, K({}, A, P.scale))
                        }, {}) : null
                    }
                }, {
                    key: "getXScaleByAxisId",
                    value: function(w) {
                        var O;
                        return (O = this.state.xAxisMap) === null || O === void 0 || (O = O[w]) === null || O === void 0 ? void 0 : O.scale
                    }
                }, {
                    key: "getYScaleByAxisId",
                    value: function(w) {
                        var O;
                        return (O = this.state.yAxisMap) === null || O === void 0 || (O = O[w]) === null || O === void 0 ? void 0 : O.scale
                    }
                }, {
                    key: "getItemByXY",
                    value: function(w) {
                        var O = this.state,
                            m = O.formattedGraphicalItems,
                            g = O.activeItem;
                        if (m && m.length)
                            for (var A = 0, P = m.length; A < P; A++) {
                                var _ = m[A],
                                    E = _.props,
                                    $ = _.item,
                                    T = $.type.defaultProps !== void 0 ? j(j({}, $.type.defaultProps), $.props) : $.props,
                                    M = wt($.type);
                                if (M === "Bar") {
                                    var I = (E.data || []).find(function(B) {
                                        return TD(w, B)
                                    });
                                    if (I) return {
                                        graphicalItem: _,
                                        payload: I
                                    }
                                } else if (M === "RadialBar") {
                                    var C = (E.data || []).find(function(B) {
                                        return yp(w, B)
                                    });
                                    if (C) return {
                                        graphicalItem: _,
                                        payload: C
                                    }
                                } else if (So(_, g) || Po(_, g) || si(_, g)) {
                                    var k = yL({
                                            graphicalItem: _,
                                            activeTooltipItem: g,
                                            itemData: T.data
                                        }),
                                        N = T.activeIndex === void 0 ? k : T.activeIndex;
                                    return {
                                        graphicalItem: j(j({}, _), {}, {
                                            childIndex: N
                                        }),
                                        payload: si(_, g) ? T.data[k] : _.props.data[k]
                                    }
                                }
                            }
                        return null
                    }
                }, {
                    key: "render",
                    value: function() {
                        var w = this;
                        if (!al(this)) return null;
                        var O = this.props,
                            m = O.children,
                            g = O.className,
                            A = O.width,
                            P = O.height,
                            _ = O.style,
                            E = O.compact,
                            $ = O.title,
                            T = O.desc,
                            M = zh(O, EW),
                            I = q(M, !1);
                        if (E) return S.createElement(Sh, {
                            state: this.state,
                            width: this.props.width,
                            height: this.props.height,
                            clipPathId: this.clipPathId
                        }, S.createElement(hu, Ar({}, I, {
                            width: A,
                            height: P,
                            title: $,
                            desc: T
                        }), this.renderClipPath(), ul(m, this.renderMap)));
                        if (this.props.accessibilityLayer) {
                            var C, k;
                            I.tabIndex = (C = this.props.tabIndex) !== null && C !== void 0 ? C : 0, I.role = (k = this.props.role) !== null && k !== void 0 ? k : "application", I.onKeyDown = function(B) {
                                w.accessibilityManager.keyboardEvent(B)
                            }, I.onFocus = function() {
                                w.accessibilityManager.focus()
                            }
                        }
                        var N = this.parseEventsOfWrapper();
                        return S.createElement(Sh, {
                            state: this.state,
                            width: this.props.width,
                            height: this.props.height,
                            clipPathId: this.clipPathId
                        }, S.createElement("div", Ar({
                            className: J("recharts-wrapper", g),
                            style: j({
                                position: "relative",
                                cursor: "default",
                                width: A,
                                height: P
                            }, _)
                        }, N, {
                            ref: function(F) {
                                w.container = F
                            }
                        }), S.createElement(hu, Ar({}, I, {
                            width: A,
                            height: P,
                            title: $,
                            desc: T,
                            style: KW
                        }), this.renderClipPath(), ul(m, this.renderMap)), this.renderLegend(), this.renderTooltip()))
                    }
                }])
            }(L.Component);
        K(v, "displayName", r), K(v, "defaultProps", j({
            layout: "horizontal",
            stackOffset: "none",
            barCategoryGap: "10%",
            barGap: 4,
            margin: {
                top: 5,
                right: 5,
                bottom: 5,
                left: 5
            },
            reverseStackOrder: !1,
            syncMethod: "index"
        }, l)), K(v, "getDerivedStateFromProps", function(y, b) {
            var x = y.dataKey,
                w = y.data,
                O = y.children,
                m = y.width,
                g = y.height,
                A = y.layout,
                P = y.stackOffset,
                _ = y.margin,
                E = b.dataStartIndex,
                $ = b.dataEndIndex;
            if (b.updateId === void 0) {
                var T = qh(y);
                return j(j(j({}, T), {}, {
                    updateId: 0
                }, h(j(j({
                    props: y
                }, T), {}, {
                    updateId: 0
                }), b)), {}, {
                    prevDataKey: x,
                    prevData: w,
                    prevWidth: m,
                    prevHeight: g,
                    prevLayout: A,
                    prevStackOffset: P,
                    prevMargin: _,
                    prevChildren: O
                })
            }
            if (x !== b.prevDataKey || w !== b.prevData || m !== b.prevWidth || g !== b.prevHeight || A !== b.prevLayout || P !== b.prevStackOffset || !Sr(_, b.prevMargin)) {
                var M = qh(y),
                    I = {
                        chartX: b.chartX,
                        chartY: b.chartY,
                        isTooltipActive: b.isTooltipActive
                    },
                    C = j(j({}, Hh(b, w, A)), {}, {
                        updateId: b.updateId + 1
                    }),
                    k = j(j(j({}, M), I), C);
                return j(j(j({}, k), h(j({
                    props: y
                }, k), b)), {}, {
                    prevDataKey: x,
                    prevData: w,
                    prevWidth: m,
                    prevHeight: g,
                    prevLayout: A,
                    prevStackOffset: P,
                    prevMargin: _,
                    prevChildren: O
                })
            }
            if (!fu(O, b.prevChildren)) {
                var N, B, F, H, G = Ue(O, Hr),
                    z = G && (N = (B = G.props) === null || B === void 0 ? void 0 : B.startIndex) !== null && N !== void 0 ? N : E,
                    X = G && (F = (H = G.props) === null || H === void 0 ? void 0 : H.endIndex) !== null && F !== void 0 ? F : $,
                    fe = z !== E || X !== $,
                    me = !Y(w),
                    We = me && !fe ? b.updateId : b.updateId + 1;
                return j(j({
                    updateId: We
                }, h(j(j({
                    props: y
                }, b), {}, {
                    updateId: We,
                    dataStartIndex: z,
                    dataEndIndex: X
                }), b)), {}, {
                    prevChildren: O,
                    dataStartIndex: z,
                    dataEndIndex: X
                })
            }
            return null
        }), K(v, "renderActiveDot", function(y, b, x) {
            var w;
            return L.isValidElement(y) ? w = L.cloneElement(y, b) : V(y) ? w = y(b) : w = S.createElement(bo, b), S.createElement(ee, {
                className: "recharts-active-dot",
                key: x
            }, w)
        });
        var d = L.forwardRef(function(b, x) {
            return S.createElement(v, Ar({}, b, {
                ref: x
            }))
        });
        return d.displayName = v.displayName, d
    },
    iz = Us({
        chartName: "BarChart",
        GraphicalChild: yn,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
            axisType: "xAxis",
            AxisComp: Mo
        }, {
            axisType: "yAxis",
            AxisComp: Co
        }],
        formatAxisMap: Qy
    }),
    az = Us({
        chartName: "PieChart",
        GraphicalChild: Wt,
        validateTooltipEventTypes: ["item"],
        defaultTooltipEventType: "item",
        legendContent: "children",
        axisComponents: [{
            axisType: "angleAxis",
            AxisComp: Ao
        }, {
            axisType: "radiusAxis",
            AxisComp: wo
        }],
        formatAxisMap: Jk,
        defaultProps: {
            layout: "centric",
            startAngle: 0,
            endAngle: 360,
            cx: "50%",
            cy: "50%",
            innerRadius: 0,
            outerRadius: "80%"
        }
    }),
    oz = Us({
        chartName: "AreaChart",
        GraphicalChild: dr,
        axisComponents: [{
            axisType: "xAxis",
            AxisComp: Mo
        }, {
            axisType: "yAxis",
            AxisComp: Co
        }],
        formatAxisMap: Qy
    });
export {
    oz as A, iz as B, N3 as C, az as P, nz as R, yt as T, Mo as X, Co as Y, dr as a, yn as b, J as c, Wt as d, us as e
};