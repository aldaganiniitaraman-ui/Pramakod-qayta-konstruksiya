const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/StorePage-MXV5h2uf.js", "assets/vendor-radix-BMUjBydj.js", "assets/vendor-react-0UbFf74s.js", "assets/seoContent-CSYvvrFF.js", "assets/arrow-left-y9aFVnJZ.js", "assets/vendor-charts-B7Tf9Jx3.js", "assets/vendor-query-CwrUhsur.js", "assets/Categories-BAdDwCJr.js", "assets/CategoryPage-tqgFcFS1.js", "assets/trending-up-uX2xjU1n.js", "assets/vendor-date-DIYN7X9p.js", "assets/Stores-D_EvOh34.js", "assets/Blog-BkzvpmrV.js", "assets/BlogPost-Bmr0s2SC.js", "assets/purify.es-C5KSVp3G.js", "assets/PromoPage-Cow_hF-G.js", "assets/Products-C1tvdA2K.js", "assets/Auth-5-SfsK-J.js", "assets/label-B8KtSuuk.js", "assets/percent-Bik2DPH7.js", "assets/user-Dhq8f1QN.js", "assets/NotFound-BV9On4Qy.js", "assets/ExportPdf-D0ubbVq0.js", "assets/AdminLayout-D2HxDmd-.js", "assets/image-jbNAvuZ5.js", "assets/tags-DnEyOvN_.js", "assets/file-text-DQAFWynd.js", "assets/users-DiOvXX1f.js", "assets/star-AiUF66Fu.js", "assets/AdminDashboard-DYF2wyD_.js", "assets/alert-dialog-C0uRN2vQ.js", "assets/share-2-CHlKooWn.js", "assets/globe-DfPwQxaA.js", "assets/AdminBanners-BsY3BtkJ.js", "assets/tabs-7it3DQ0Y.js", "assets/switch-C3AABNZY.js", "assets/table-D7EcfXkC.js", "assets/sortable.esm-DFoyPLZN.js", "assets/plus-BNuwG9ig.js", "assets/link-ETbmmE3H.js", "assets/upload-BwhePxuH.js", "assets/eye-off-TeGwIBet.js", "assets/trash-2-fIRgCRC8.js", "assets/AdminCategories-DlHuLM0u.js", "assets/loader-circle-DEyfi1h5.js", "assets/wand-sparkles-DCq1av6o.js", "assets/AdminBrands-CZRZ_erk.js", "assets/AdminPartners-26H7U7Dm.js", "assets/AdminPromoCodes-C4slduSV.js", "assets/textarea-CfObmb3A.js", "assets/checkbox-BY3vbtZo.js", "assets/search-YEsER2hO.js", "assets/AdminUsers-DEgG8vR2.js", "assets/AdminBlog-BiXfiQ6h.js", "assets/AdminCronJobs-DtyzyCBe.js", "assets/card-Ba6SRQY9.js", "assets/AdminProducts-QNRT9s3q.js", "assets/AdminSettings-DqgMF2yn.js", "assets/save-B-iivUKj.js", "assets/AdminFeaturedBrands-BLgZ3iS1.js"]))) => i.map(i => d[i]);
var fi = Object.defineProperty;
var mi = (t, e, r) => e in t ? fi(t, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: r
}) : t[e] = r;
var Pe = (t, e, r) => mi(t, typeof e != "symbol" ? e + "" : e, r);
import {
    c as Fn,
    a as vs,
    u as ur,
    j as o,
    B as pi,
    P as Ne,
    V as Vn,
    b as hr,
    d as Hn,
    e as or,
    f as xe,
    R as gi,
    g as yi,
    h as Kn,
    i as vi,
    C as Wn,
    k as bi,
    S as wi,
    O as fr,
    l as mr,
    m as Gn,
    T as pr,
    D as gr,
    n as Jn,
    o as Yn,
    p as Qn,
    q as Xn,
    r as Zn,
    s as xi,
    t as ea,
    I as ta,
    v as ra,
    w as sa,
    x as na,
    L as aa,
    y as oa,
    z as _i,
    A as ki,
    E as ia,
    F as ji,
    G as la,
    H as Ti,
    J as ca,
    K as da,
    M as Si,
    N as ua,
    Q as Ei,
    U as ha,
    W as fa,
    X as Ci,
    Y as Ai,
    Z as ma,
    _ as Ni,
    $ as Ri
} from "./vendor-radix-BMUjBydj.js";
import {
    a as pa,
    g as bs,
    R as _,
    r as p,
    b as Oi,
    L as W,
    u as ga,
    B as Pi,
    e as Ii,
    f as J,
    h as $i
} from "./vendor-react-0UbFf74s.js";
import {
    c as ya
} from "./vendor-charts-B7Tf9Jx3.js";
import {
    u as ws,
    Q as Di,
    a as Li
} from "./vendor-query-CwrUhsur.js";
(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload")) return;
    for (const n of document.querySelectorAll('link[rel="modulepreload"]')) s(n);
    new MutationObserver(n => {
        for (const a of n)
            if (a.type === "childList")
                for (const i of a.addedNodes) i.tagName === "LINK" && i.rel === "modulepreload" && s(i)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function r(n) {
        const a = {};
        return n.integrity && (a.integrity = n.integrity), n.referrerPolicy && (a.referrerPolicy = n.referrerPolicy), n.crossOrigin === "use-credentials" ? a.credentials = "include" : n.crossOrigin === "anonymous" ? a.credentials = "omit" : a.credentials = "same-origin", a
    }

    function s(n) {
        if (n.ep) return;
        n.ep = !0;
        const a = r(n);
        fetch(n.href, a)
    }
})();
var va, Ys = pa;
va = Ys.createRoot, Ys.hydrateRoot;
var Ui = typeof Element < "u",
    zi = typeof Map == "function",
    Mi = typeof Set == "function",
    Bi = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;

function er(t, e) {
    if (t === e) return !0;
    if (t && e && typeof t == "object" && typeof e == "object") {
        if (t.constructor !== e.constructor) return !1;
        var r, s, n;
        if (Array.isArray(t)) {
            if (r = t.length, r != e.length) return !1;
            for (s = r; s-- !== 0;)
                if (!er(t[s], e[s])) return !1;
            return !0
        }
        var a;
        if (zi && t instanceof Map && e instanceof Map) {
            if (t.size !== e.size) return !1;
            for (a = t.entries(); !(s = a.next()).done;)
                if (!e.has(s.value[0])) return !1;
            for (a = t.entries(); !(s = a.next()).done;)
                if (!er(s.value[1], e.get(s.value[0]))) return !1;
            return !0
        }
        if (Mi && t instanceof Set && e instanceof Set) {
            if (t.size !== e.size) return !1;
            for (a = t.entries(); !(s = a.next()).done;)
                if (!e.has(s.value[0])) return !1;
            return !0
        }
        if (Bi && ArrayBuffer.isView(t) && ArrayBuffer.isView(e)) {
            if (r = t.length, r != e.length) return !1;
            for (s = r; s-- !== 0;)
                if (t[s] !== e[s]) return !1;
            return !0
        }
        if (t.constructor === RegExp) return t.source === e.source && t.flags === e.flags;
        if (t.valueOf !== Object.prototype.valueOf && typeof t.valueOf == "function" && typeof e.valueOf == "function") return t.valueOf() === e.valueOf();
        if (t.toString !== Object.prototype.toString && typeof t.toString == "function" && typeof e.toString == "function") return t.toString() === e.toString();
        if (n = Object.keys(t), r = n.length, r !== Object.keys(e).length) return !1;
        for (s = r; s-- !== 0;)
            if (!Object.prototype.hasOwnProperty.call(e, n[s])) return !1;
        if (Ui && t instanceof Element) return !1;
        for (s = r; s-- !== 0;)
            if (!((n[s] === "_owner" || n[s] === "__v" || n[s] === "__o") && t.$$typeof) && !er(t[n[s]], e[n[s]])) return !1;
        return !0
    }
    return t !== t && e !== e
}
var qi = function(e, r) {
    try {
        return er(e, r)
    } catch (s) {
        if ((s.message || "").match(/stack|recursion/i)) return console.warn("react-fast-compare cannot handle circular refs"), !1;
        throw s
    }
};
const Fi = bs(qi);
var Vi = function(t, e, r, s, n, a, i, l) {
        if (!t) {
            var c;
            if (e === void 0) c = new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
            else {
                var d = [r, s, n, a, i, l],
                    h = 0;
                c = new Error(e.replace(/%s/g, function() {
                    return d[h++]
                })), c.name = "Invariant Violation"
            }
            throw c.framesToPop = 1, c
        }
    },
    Hi = Vi;
const Qs = bs(Hi);
var Ki = function(e, r, s, n) {
    var a = s ? s.call(n, e, r) : void 0;
    if (a !== void 0) return !!a;
    if (e === r) return !0;
    if (typeof e != "object" || !e || typeof r != "object" || !r) return !1;
    var i = Object.keys(e),
        l = Object.keys(r);
    if (i.length !== l.length) return !1;
    for (var c = Object.prototype.hasOwnProperty.bind(r), d = 0; d < i.length; d++) {
        var h = i[d];
        if (!c(h)) return !1;
        var m = e[h],
            g = r[h];
        if (a = s ? s.call(n, m, g, h) : void 0, a === !1 || a === void 0 && m !== g) return !1
    }
    return !0
};
const Wi = bs(Ki);
var ba = (t => (t.BASE = "base", t.BODY = "body", t.HEAD = "head", t.HTML = "html", t.LINK = "link", t.META = "meta", t.NOSCRIPT = "noscript", t.SCRIPT = "script", t.STYLE = "style", t.TITLE = "title", t.FRAGMENT = "Symbol(react.fragment)", t))(ba || {}),
    Rr = {
        link: {
            rel: ["amphtml", "canonical", "alternate"]
        },
        script: {
            type: ["application/ld+json"]
        },
        meta: {
            charset: "",
            name: ["generator", "robots", "description"],
            property: ["og:type", "og:title", "og:url", "og:image", "og:image:alt", "og:description", "twitter:url", "twitter:title", "twitter:description", "twitter:image", "twitter:image:alt", "twitter:card", "twitter:site"]
        }
    },
    Xs = Object.values(ba),
    xs = {
        accesskey: "accessKey",
        charset: "charSet",
        class: "className",
        contenteditable: "contentEditable",
        contextmenu: "contextMenu",
        "http-equiv": "httpEquiv",
        itemprop: "itemProp",
        tabindex: "tabIndex"
    },
    Gi = Object.entries(xs).reduce((t, [e, r]) => (t[r] = e, t), {}),
    Ae = "data-rh",
    wt = {
        DEFAULT_TITLE: "defaultTitle",
        DEFER: "defer",
        ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
        ON_CHANGE_CLIENT_STATE: "onChangeClientState",
        TITLE_TEMPLATE: "titleTemplate",
        PRIORITIZE_SEO_TAGS: "prioritizeSeoTags"
    },
    xt = (t, e) => {
        for (let r = t.length - 1; r >= 0; r -= 1) {
            const s = t[r];
            if (Object.prototype.hasOwnProperty.call(s, e)) return s[e]
        }
        return null
    },
    Ji = t => {
        let e = xt(t, "title");
        const r = xt(t, wt.TITLE_TEMPLATE);
        if (Array.isArray(e) && (e = e.join("")), r && e) return r.replace(/%s/g, () => e);
        const s = xt(t, wt.DEFAULT_TITLE);
        return e || s || void 0
    },
    Yi = t => xt(t, wt.ON_CHANGE_CLIENT_STATE) || (() => {}),
    Or = (t, e) => e.filter(r => typeof r[t] < "u").map(r => r[t]).reduce((r, s) => ({ ...r,
        ...s
    }), {}),
    Qi = (t, e) => e.filter(r => typeof r.base < "u").map(r => r.base).reverse().reduce((r, s) => {
        if (!r.length) {
            const n = Object.keys(s);
            for (let a = 0; a < n.length; a += 1) {
                const l = n[a].toLowerCase();
                if (t.indexOf(l) !== -1 && s[l]) return r.concat(s)
            }
        }
        return r
    }, []),
    Xi = t => console && typeof console.warn == "function" && console.warn(t),
    At = (t, e, r) => {
        const s = {};
        return r.filter(n => Array.isArray(n[t]) ? !0 : (typeof n[t] < "u" && Xi(`Helmet: ${t} should be of type "Array". Instead found type "${typeof n[t]}"`), !1)).map(n => n[t]).reverse().reduce((n, a) => {
            const i = {};
            a.filter(c => {
                let d;
                const h = Object.keys(c);
                for (let g = 0; g < h.length; g += 1) {
                    const u = h[g],
                        y = u.toLowerCase();
                    e.indexOf(y) !== -1 && !(d === "rel" && c[d].toLowerCase() === "canonical") && !(y === "rel" && c[y].toLowerCase() === "stylesheet") && (d = y), e.indexOf(u) !== -1 && (u === "innerHTML" || u === "cssText" || u === "itemprop") && (d = u)
                }
                if (!d || !c[d]) return !1;
                const m = c[d].toLowerCase();
                return s[d] || (s[d] = {}), i[d] || (i[d] = {}), s[d][m] ? !1 : (i[d][m] = !0, !0)
            }).reverse().forEach(c => n.push(c));
            const l = Object.keys(i);
            for (let c = 0; c < l.length; c += 1) {
                const d = l[c],
                    h = { ...s[d],
                        ...i[d]
                    };
                s[d] = h
            }
            return n
        }, []).reverse()
    },
    Zi = (t, e) => {
        if (Array.isArray(t) && t.length) {
            for (let r = 0; r < t.length; r += 1)
                if (t[r][e]) return !0
        }
        return !1
    },
    el = t => ({
        baseTag: Qi(["href"], t),
        bodyAttributes: Or("bodyAttributes", t),
        defer: xt(t, wt.DEFER),
        encode: xt(t, wt.ENCODE_SPECIAL_CHARACTERS),
        htmlAttributes: Or("htmlAttributes", t),
        linkTags: At("link", ["rel", "href"], t),
        metaTags: At("meta", ["name", "charset", "http-equiv", "property", "itemprop"], t),
        noscriptTags: At("noscript", ["innerHTML"], t),
        onChangeClientState: Yi(t),
        scriptTags: At("script", ["src", "innerHTML"], t),
        styleTags: At("style", ["cssText"], t),
        title: Ji(t),
        titleAttributes: Or("titleAttributes", t),
        prioritizeSeoTags: Zi(t, wt.PRIORITIZE_SEO_TAGS)
    }),
    wa = t => Array.isArray(t) ? t.join("") : t,
    tl = (t, e) => {
        const r = Object.keys(t);
        for (let s = 0; s < r.length; s += 1)
            if (e[r[s]] && e[r[s]].includes(t[r[s]])) return !0;
        return !1
    },
    Pr = (t, e) => Array.isArray(t) ? t.reduce((r, s) => (tl(s, e) ? r.priority.push(s) : r.default.push(s), r), {
        priority: [],
        default: []
    }) : {
        default: t,
        priority: []
    },
    Zs = (t, e) => ({ ...t,
        [e]: void 0
    }),
    rl = ["noscript", "script", "style"],
    Yr = (t, e = !0) => e === !1 ? String(t) : String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;"),
    xa = t => Object.keys(t).reduce((e, r) => {
        const s = typeof t[r] < "u" ? `${r}="${t[r]}"` : `${r}`;
        return e ? `${e} ${s}` : s
    }, ""),
    sl = (t, e, r, s) => {
        const n = xa(r),
            a = wa(e);
        return n ? `<${t} ${Ae}="true" ${n}>${Yr(a,s)}</${t}>` : `<${t} ${Ae}="true">${Yr(a,s)}</${t}>`
    },
    nl = (t, e, r = !0) => e.reduce((s, n) => {
        const a = n,
            i = Object.keys(a).filter(d => !(d === "innerHTML" || d === "cssText")).reduce((d, h) => {
                const m = typeof a[h] > "u" ? h : `${h}="${Yr(a[h],r)}"`;
                return d ? `${d} ${m}` : m
            }, ""),
            l = a.innerHTML || a.cssText || "",
            c = rl.indexOf(t) === -1;
        return `${s}<${t} ${Ae}="true" ${i}${c?"/>":`>${l}</${t}>`}`
    }, ""),
    _a = (t, e = {}) => Object.keys(t).reduce((r, s) => {
        const n = xs[s];
        return r[n || s] = t[s], r
    }, e),
    al = (t, e, r) => {
        const s = {
                key: e,
                [Ae]: !0
            },
            n = _a(r, s);
        return [_.createElement("title", n, e)]
    },
    tr = (t, e) => e.map((r, s) => {
        const n = {
            key: s,
            [Ae]: !0
        };
        return Object.keys(r).forEach(a => {
            const l = xs[a] || a;
            if (l === "innerHTML" || l === "cssText") {
                const c = r.innerHTML || r.cssText;
                n.dangerouslySetInnerHTML = {
                    __html: c
                }
            } else n[l] = r[a]
        }), _.createElement(t, n)
    }),
    we = (t, e, r = !0) => {
        switch (t) {
            case "title":
                return {
                    toComponent: () => al(t, e.title, e.titleAttributes),
                    toString: () => sl(t, e.title, e.titleAttributes, r)
                };
            case "bodyAttributes":
            case "htmlAttributes":
                return {
                    toComponent: () => _a(e),
                    toString: () => xa(e)
                };
            default:
                return {
                    toComponent: () => tr(t, e),
                    toString: () => nl(t, e, r)
                }
        }
    },
    ol = ({
        metaTags: t,
        linkTags: e,
        scriptTags: r,
        encode: s
    }) => {
        const n = Pr(t, Rr.meta),
            a = Pr(e, Rr.link),
            i = Pr(r, Rr.script);
        return {
            priorityMethods: {
                toComponent: () => [...tr("meta", n.priority), ...tr("link", a.priority), ...tr("script", i.priority)],
                toString: () => `${we("meta",n.priority,s)} ${we("link",a.priority,s)} ${we("script",i.priority,s)}`
            },
            metaTags: n.default,
            linkTags: a.default,
            scriptTags: i.default
        }
    },
    il = t => {
        const {
            baseTag: e,
            bodyAttributes: r,
            encode: s = !0,
            htmlAttributes: n,
            noscriptTags: a,
            styleTags: i,
            title: l = "",
            titleAttributes: c,
            prioritizeSeoTags: d
        } = t;
        let {
            linkTags: h,
            metaTags: m,
            scriptTags: g
        } = t, u = {
            toComponent: () => {},
            toString: () => ""
        };
        return d && ({
            priorityMethods: u,
            linkTags: h,
            metaTags: m,
            scriptTags: g
        } = ol(t)), {
            priority: u,
            base: we("base", e, s),
            bodyAttributes: we("bodyAttributes", r, s),
            htmlAttributes: we("htmlAttributes", n, s),
            link: we("link", h, s),
            meta: we("meta", m, s),
            noscript: we("noscript", a, s),
            script: we("script", g, s),
            style: we("style", i, s),
            title: we("title", {
                title: l,
                titleAttributes: c
            }, s)
        }
    },
    Qr = il,
    Wt = [],
    ka = !!(typeof window < "u" && window.document && window.document.createElement),
    Xr = class {
        constructor(t, e) {
            Pe(this, "instances", []);
            Pe(this, "canUseDOM", ka);
            Pe(this, "context");
            Pe(this, "value", {
                setHelmet: t => {
                    this.context.helmet = t
                },
                helmetInstances: {
                    get: () => this.canUseDOM ? Wt : this.instances,
                    add: t => {
                        (this.canUseDOM ? Wt : this.instances).push(t)
                    },
                    remove: t => {
                        const e = (this.canUseDOM ? Wt : this.instances).indexOf(t);
                        (this.canUseDOM ? Wt : this.instances).splice(e, 1)
                    }
                }
            });
            this.context = t, this.canUseDOM = e || !1, e || (t.helmet = Qr({
                baseTag: [],
                bodyAttributes: {},
                encodeSpecialCharacters: !0,
                htmlAttributes: {},
                linkTags: [],
                metaTags: [],
                noscriptTags: [],
                scriptTags: [],
                styleTags: [],
                title: "",
                titleAttributes: {}
            }))
        }
    },
    ll = {},
    ja = _.createContext(ll),
    rt, Ta = (rt = class extends p.Component {
        constructor(r) {
            super(r);
            Pe(this, "helmetData");
            this.helmetData = new Xr(this.props.context || {}, rt.canUseDOM)
        }
        render() {
            return _.createElement(ja.Provider, {
                value: this.helmetData.value
            }, this.props.children)
        }
    }, Pe(rt, "canUseDOM", ka), rt),
    ot = (t, e) => {
        const r = document.head || document.querySelector("head"),
            s = r.querySelectorAll(`${t}[${Ae}]`),
            n = [].slice.call(s),
            a = [];
        let i;
        return e && e.length && e.forEach(l => {
            const c = document.createElement(t);
            for (const d in l)
                if (Object.prototype.hasOwnProperty.call(l, d))
                    if (d === "innerHTML") c.innerHTML = l.innerHTML;
                    else if (d === "cssText") c.styleSheet ? c.styleSheet.cssText = l.cssText : c.appendChild(document.createTextNode(l.cssText));
            else {
                const h = d,
                    m = typeof l[h] > "u" ? "" : l[h];
                c.setAttribute(d, m)
            }
            c.setAttribute(Ae, "true"), n.some((d, h) => (i = h, c.isEqualNode(d))) ? n.splice(i, 1) : a.push(c)
        }), n.forEach(l => l.parentNode ? .removeChild(l)), a.forEach(l => r.appendChild(l)), {
            oldTags: n,
            newTags: a
        }
    },
    Zr = (t, e) => {
        const r = document.getElementsByTagName(t)[0];
        if (!r) return;
        const s = r.getAttribute(Ae),
            n = s ? s.split(",") : [],
            a = [...n],
            i = Object.keys(e);
        for (const l of i) {
            const c = e[l] || "";
            r.getAttribute(l) !== c && r.setAttribute(l, c), n.indexOf(l) === -1 && n.push(l);
            const d = a.indexOf(l);
            d !== -1 && a.splice(d, 1)
        }
        for (let l = a.length - 1; l >= 0; l -= 1) r.removeAttribute(a[l]);
        n.length === a.length ? r.removeAttribute(Ae) : r.getAttribute(Ae) !== i.join(",") && r.setAttribute(Ae, i.join(","))
    },
    cl = (t, e) => {
        typeof t < "u" && document.title !== t && (document.title = wa(t)), Zr("title", e)
    },
    en = (t, e) => {
        const {
            baseTag: r,
            bodyAttributes: s,
            htmlAttributes: n,
            linkTags: a,
            metaTags: i,
            noscriptTags: l,
            onChangeClientState: c,
            scriptTags: d,
            styleTags: h,
            title: m,
            titleAttributes: g
        } = t;
        Zr("body", s), Zr("html", n), cl(m, g);
        const u = {
                baseTag: ot("base", r),
                linkTags: ot("link", a),
                metaTags: ot("meta", i),
                noscriptTags: ot("noscript", l),
                scriptTags: ot("script", d),
                styleTags: ot("style", h)
            },
            y = {},
            f = {};
        Object.keys(u).forEach(v => {
            const {
                newTags: x,
                oldTags: b
            } = u[v];
            x.length && (y[v] = x), b.length && (f[v] = u[v].oldTags)
        }), e && e(), c(t, y, f)
    },
    Nt = null,
    dl = t => {
        Nt && cancelAnimationFrame(Nt), t.defer ? Nt = requestAnimationFrame(() => {
            en(t, () => {
                Nt = null
            })
        }) : (en(t), Nt = null)
    },
    ul = dl,
    tn = class extends p.Component {
        constructor() {
            super(...arguments);
            Pe(this, "rendered", !1)
        }
        shouldComponentUpdate(e) {
            return !Wi(e, this.props)
        }
        componentDidUpdate() {
            this.emitChange()
        }
        componentWillUnmount() {
            const {
                helmetInstances: e
            } = this.props.context;
            e.remove(this), this.emitChange()
        }
        emitChange() {
            const {
                helmetInstances: e,
                setHelmet: r
            } = this.props.context;
            let s = null;
            const n = el(e.get().map(a => {
                const i = { ...a.props
                };
                return delete i.context, i
            }));
            Ta.canUseDOM ? ul(n) : Qr && (s = Qr(n)), r(s)
        }
        init() {
            if (this.rendered) return;
            this.rendered = !0;
            const {
                helmetInstances: e
            } = this.props.context;
            e.add(this), this.emitChange()
        }
        render() {
            return this.init(), null
        }
    },
    Jr, Sa = (Jr = class extends p.Component {
        shouldComponentUpdate(t) {
            return !Fi(Zs(this.props, "helmetData"), Zs(t, "helmetData"))
        }
        mapNestedChildrenToProps(t, e) {
            if (!e) return null;
            switch (t.type) {
                case "script":
                case "noscript":
                    return {
                        innerHTML: e
                    };
                case "style":
                    return {
                        cssText: e
                    };
                default:
                    throw new Error(`<${t.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`)
            }
        }
        flattenArrayTypeChildren(t, e, r, s) {
            return { ...e,
                [t.type]: [...e[t.type] || [], { ...r,
                    ...this.mapNestedChildrenToProps(t, s)
                }]
            }
        }
        mapObjectTypeChildren(t, e, r, s) {
            switch (t.type) {
                case "title":
                    return { ...e,
                        [t.type]: s,
                        titleAttributes: { ...r
                        }
                    };
                case "body":
                    return { ...e,
                        bodyAttributes: { ...r
                        }
                    };
                case "html":
                    return { ...e,
                        htmlAttributes: { ...r
                        }
                    };
                default:
                    return { ...e,
                        [t.type]: { ...r
                        }
                    }
            }
        }
        mapArrayTypeChildrenToProps(t, e) {
            let r = { ...e
            };
            return Object.keys(t).forEach(s => {
                r = { ...r,
                    [s]: t[s]
                }
            }), r
        }
        warnOnInvalidChildren(t, e) {
            return Qs(Xs.some(r => t.type === r), typeof t.type == "function" ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information." : `Only elements types ${Xs.join(", ")} are allowed. Helmet does not support rendering <${t.type}> elements. Refer to our API for more information.`), Qs(!e || typeof e == "string" || Array.isArray(e) && !e.some(r => typeof r != "string"), `Helmet expects a string as a child of <${t.type}>. Did you forget to wrap your children in braces? ( <${t.type}>{\`\`}</${t.type}> ) Refer to our API for more information.`), !0
        }
        mapChildrenToProps(t, e) {
            let r = {};
            return _.Children.forEach(t, s => {
                if (!s || !s.props) return;
                const {
                    children: n,
                    ...a
                } = s.props, i = Object.keys(a).reduce((c, d) => (c[Gi[d] || d] = a[d], c), {});
                let {
                    type: l
                } = s;
                switch (typeof l == "symbol" ? l = l.toString() : this.warnOnInvalidChildren(s, n), l) {
                    case "Symbol(react.fragment)":
                        e = this.mapChildrenToProps(n, e);
                        break;
                    case "link":
                    case "meta":
                    case "noscript":
                    case "script":
                    case "style":
                        r = this.flattenArrayTypeChildren(s, r, i, n);
                        break;
                    default:
                        e = this.mapObjectTypeChildren(s, e, i, n);
                        break
                }
            }), this.mapArrayTypeChildrenToProps(r, e)
        }
        render() {
            const {
                children: t,
                ...e
            } = this.props;
            let r = { ...e
                },
                {
                    helmetData: s
                } = e;
            if (t && (r = this.mapChildrenToProps(t, r)), s && !(s instanceof Xr)) {
                const n = s;
                s = new Xr(n.context, !0), delete r.helmetData
            }
            return s ? _.createElement(tn, { ...r,
                context: s.value
            }) : _.createElement(ja.Consumer, null, n => _.createElement(tn, { ...r,
                context: n
            }))
        }
    }, Pe(Jr, "defaultProps", {
        defer: !0,
        encodeSpecialCharacters: !0,
        prioritizeSeoTags: !1
    }), Jr);
const hl = "modulepreload",
    fl = function(t) {
        return "/" + t
    },
    rn = {},
    Z = function(e, r, s) {
        let n = Promise.resolve();
        if (r && r.length > 0) {
            document.getElementsByTagName("link");
            const i = document.querySelector("meta[property=csp-nonce]"),
                l = i ? .nonce || i ? .getAttribute("nonce");
            n = Promise.allSettled(r.map(c => {
                if (c = fl(c), c in rn) return;
                rn[c] = !0;
                const d = c.endsWith(".css"),
                    h = d ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${c}"]${h}`)) return;
                const m = document.createElement("link");
                if (m.rel = d ? "stylesheet" : hl, d || (m.as = "script"), m.crossOrigin = "", m.href = c, l && m.setAttribute("nonce", l), document.head.appendChild(m), d) return new Promise((g, u) => {
                    m.addEventListener("load", g), m.addEventListener("error", () => u(new Error(`Unable to preload CSS for ${c}`)))
                })
            }))
        }

        function a(i) {
            const l = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (l.payload = i, window.dispatchEvent(l), !l.defaultPrevented) throw i
        }
        return n.then(i => {
            for (const l of i || []) l.status === "rejected" && a(l.reason);
            return e().catch(a)
        })
    },
    ml = 1,
    pl = 1e6;
let Ir = 0;

function gl() {
    return Ir = (Ir + 1) % Number.MAX_SAFE_INTEGER, Ir.toString()
}
const $r = new Map,
    sn = t => {
        if ($r.has(t)) return;
        const e = setTimeout(() => {
            $r.delete(t), It({
                type: "REMOVE_TOAST",
                toastId: t
            })
        }, pl);
        $r.set(t, e)
    },
    yl = (t, e) => {
        switch (e.type) {
            case "ADD_TOAST":
                return { ...t,
                    toasts: [e.toast, ...t.toasts].slice(0, ml)
                };
            case "UPDATE_TOAST":
                return { ...t,
                    toasts: t.toasts.map(r => r.id === e.toast.id ? { ...r,
                        ...e.toast
                    } : r)
                };
            case "DISMISS_TOAST":
                {
                    const {
                        toastId: r
                    } = e;
                    return r ? sn(r) : t.toasts.forEach(s => {
                        sn(s.id)
                    }),
                    { ...t,
                        toasts: t.toasts.map(s => s.id === r || r === void 0 ? { ...s,
                            open: !1
                        } : s)
                    }
                }
            case "REMOVE_TOAST":
                return e.toastId === void 0 ? { ...t,
                    toasts: []
                } : { ...t,
                    toasts: t.toasts.filter(r => r.id !== e.toastId)
                }
        }
    },
    rr = [];
let sr = {
    toasts: []
};

function It(t) {
    sr = yl(sr, t), rr.forEach(e => {
        e(sr)
    })
}

function vl({ ...t
}) {
    const e = gl(),
        r = n => It({
            type: "UPDATE_TOAST",
            toast: { ...n,
                id: e
            }
        }),
        s = () => It({
            type: "DISMISS_TOAST",
            toastId: e
        });
    return It({
        type: "ADD_TOAST",
        toast: { ...t,
            id: e,
            open: !0,
            onOpenChange: n => {
                n || s()
            }
        }
    }), {
        id: e,
        dismiss: s,
        update: r
    }
}

function bl() {
    const [t, e] = p.useState(sr);
    return p.useEffect(() => (rr.push(e), () => {
        const r = rr.indexOf(e);
        r > -1 && rr.splice(r, 1)
    }), [t]), { ...t,
        toast: vl,
        dismiss: r => It({
            type: "DISMISS_TOAST",
            toastId: r
        })
    }
}
var _s = "ToastProvider",
    [ks, wl, xl] = Fn("Toast"),
    [Ea, Hm] = vs("Toast", [xl]),
    [_l, yr] = Ea(_s),
    Ca = t => {
        const {
            __scopeToast: e,
            label: r = "Notification",
            duration: s = 5e3,
            swipeDirection: n = "right",
            swipeThreshold: a = 50,
            children: i
        } = t, [l, c] = p.useState(null), [d, h] = p.useState(0), m = p.useRef(!1), g = p.useRef(!1);
        return r.trim() || console.error(`Invalid prop \`label\` supplied to \`${_s}\`. Expected non-empty \`string\`.`), o.jsx(ks.Provider, {
            scope: e,
            children: o.jsx(_l, {
                scope: e,
                label: r,
                duration: s,
                swipeDirection: n,
                swipeThreshold: a,
                toastCount: d,
                viewport: l,
                onViewportChange: c,
                onToastAdd: p.useCallback(() => h(u => u + 1), []),
                onToastRemove: p.useCallback(() => h(u => u - 1), []),
                isFocusedToastEscapeKeyDownRef: m,
                isClosePausedRef: g,
                children: i
            })
        })
    };
Ca.displayName = _s;
var Aa = "ToastViewport",
    kl = ["F8"],
    es = "toast.viewportPause",
    ts = "toast.viewportResume",
    Na = p.forwardRef((t, e) => {
        const {
            __scopeToast: r,
            hotkey: s = kl,
            label: n = "Notifications ({hotkey})",
            ...a
        } = t, i = yr(Aa, r), l = wl(r), c = p.useRef(null), d = p.useRef(null), h = p.useRef(null), m = p.useRef(null), g = ur(e, m, i.onViewportChange), u = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""), y = i.toastCount > 0;
        p.useEffect(() => {
            const v = x => {
                s.length !== 0 && s.every(w => x[w] || x.code === w) && m.current ? .focus()
            };
            return document.addEventListener("keydown", v), () => document.removeEventListener("keydown", v)
        }, [s]), p.useEffect(() => {
            const v = c.current,
                x = m.current;
            if (y && v && x) {
                const b = () => {
                        if (!i.isClosePausedRef.current) {
                            const j = new CustomEvent(es);
                            x.dispatchEvent(j), i.isClosePausedRef.current = !0
                        }
                    },
                    w = () => {
                        if (i.isClosePausedRef.current) {
                            const j = new CustomEvent(ts);
                            x.dispatchEvent(j), i.isClosePausedRef.current = !1
                        }
                    },
                    k = j => {
                        !v.contains(j.relatedTarget) && w()
                    },
                    C = () => {
                        v.contains(document.activeElement) || w()
                    };
                return v.addEventListener("focusin", b), v.addEventListener("focusout", k), v.addEventListener("pointermove", b), v.addEventListener("pointerleave", C), window.addEventListener("blur", b), window.addEventListener("focus", w), () => {
                    v.removeEventListener("focusin", b), v.removeEventListener("focusout", k), v.removeEventListener("pointermove", b), v.removeEventListener("pointerleave", C), window.removeEventListener("blur", b), window.removeEventListener("focus", w)
                }
            }
        }, [y, i.isClosePausedRef]);
        const f = p.useCallback(({
            tabbingDirection: v
        }) => {
            const b = l().map(w => {
                const k = w.ref.current,
                    C = [k, ...Dl(k)];
                return v === "forwards" ? C : C.reverse()
            });
            return (v === "forwards" ? b.reverse() : b).flat()
        }, [l]);
        return p.useEffect(() => {
            const v = m.current;
            if (v) {
                const x = b => {
                    const w = b.altKey || b.ctrlKey || b.metaKey;
                    if (b.key === "Tab" && !w) {
                        const C = document.activeElement,
                            j = b.shiftKey;
                        if (b.target === v && j) {
                            d.current ? .focus();
                            return
                        }
                        const H = f({
                                tabbingDirection: j ? "backwards" : "forwards"
                            }),
                            fe = H.findIndex(ne => ne === C);
                        Dr(H.slice(fe + 1)) ? b.preventDefault() : j ? d.current ? .focus() : h.current ? .focus()
                    }
                };
                return v.addEventListener("keydown", x), () => v.removeEventListener("keydown", x)
            }
        }, [l, f]), o.jsxs(pi, {
            ref: c,
            role: "region",
            "aria-label": n.replace("{hotkey}", u),
            tabIndex: -1,
            style: {
                pointerEvents: y ? void 0 : "none"
            },
            children: [y && o.jsx(rs, {
                ref: d,
                onFocusFromOutsideViewport: () => {
                    const v = f({
                        tabbingDirection: "forwards"
                    });
                    Dr(v)
                }
            }), o.jsx(ks.Slot, {
                scope: r,
                children: o.jsx(Ne.ol, {
                    tabIndex: -1,
                    ...a,
                    ref: g
                })
            }), y && o.jsx(rs, {
                ref: h,
                onFocusFromOutsideViewport: () => {
                    const v = f({
                        tabbingDirection: "backwards"
                    });
                    Dr(v)
                }
            })]
        })
    });
Na.displayName = Aa;
var Ra = "ToastFocusProxy",
    rs = p.forwardRef((t, e) => {
        const {
            __scopeToast: r,
            onFocusFromOutsideViewport: s,
            ...n
        } = t, a = yr(Ra, r);
        return o.jsx(Vn, {
            "aria-hidden": !0,
            tabIndex: 0,
            ...n,
            ref: e,
            style: {
                position: "fixed"
            },
            onFocus: i => {
                const l = i.relatedTarget;
                !a.viewport ? .contains(l) && s()
            }
        })
    });
rs.displayName = Ra;
var Vt = "Toast",
    jl = "toast.swipeStart",
    Tl = "toast.swipeMove",
    Sl = "toast.swipeCancel",
    El = "toast.swipeEnd",
    Oa = p.forwardRef((t, e) => {
        const {
            forceMount: r,
            open: s,
            defaultOpen: n,
            onOpenChange: a,
            ...i
        } = t, [l, c] = hr({
            prop: s,
            defaultProp: n ? ? !0,
            onChange: a,
            caller: Vt
        });
        return o.jsx(Hn, {
            present: r || l,
            children: o.jsx(Nl, {
                open: l,
                ...i,
                ref: e,
                onClose: () => c(!1),
                onPause: or(t.onPause),
                onResume: or(t.onResume),
                onSwipeStart: xe(t.onSwipeStart, d => {
                    d.currentTarget.setAttribute("data-swipe", "start")
                }),
                onSwipeMove: xe(t.onSwipeMove, d => {
                    const {
                        x: h,
                        y: m
                    } = d.detail.delta;
                    d.currentTarget.setAttribute("data-swipe", "move"), d.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${h}px`), d.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${m}px`)
                }),
                onSwipeCancel: xe(t.onSwipeCancel, d => {
                    d.currentTarget.setAttribute("data-swipe", "cancel"), d.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), d.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), d.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), d.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
                }),
                onSwipeEnd: xe(t.onSwipeEnd, d => {
                    const {
                        x: h,
                        y: m
                    } = d.detail.delta;
                    d.currentTarget.setAttribute("data-swipe", "end"), d.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), d.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), d.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${h}px`), d.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${m}px`), c(!1)
                })
            })
        })
    });
Oa.displayName = Vt;
var [Cl, Al] = Ea(Vt, {
    onClose() {}
}), Nl = p.forwardRef((t, e) => {
    const {
        __scopeToast: r,
        type: s = "foreground",
        duration: n,
        open: a,
        onClose: i,
        onEscapeKeyDown: l,
        onPause: c,
        onResume: d,
        onSwipeStart: h,
        onSwipeMove: m,
        onSwipeCancel: g,
        onSwipeEnd: u,
        ...y
    } = t, f = yr(Vt, r), [v, x] = p.useState(null), b = ur(e, A => x(A)), w = p.useRef(null), k = p.useRef(null), C = n || f.duration, j = p.useRef(0), O = p.useRef(C), V = p.useRef(0), {
        onToastAdd: H,
        onToastRemove: fe
    } = f, ne = or(() => {
        v ? .contains(document.activeElement) && f.viewport ? .focus(), i()
    }), I = p.useCallback(A => {
        !A || A === 1 / 0 || (window.clearTimeout(V.current), j.current = new Date().getTime(), V.current = window.setTimeout(ne, A))
    }, [ne]);
    p.useEffect(() => {
        const A = f.viewport;
        if (A) {
            const M = () => {
                    I(O.current), d ? .()
                },
                B = () => {
                    const re = new Date().getTime() - j.current;
                    O.current = O.current - re, window.clearTimeout(V.current), c ? .()
                };
            return A.addEventListener(es, B), A.addEventListener(ts, M), () => {
                A.removeEventListener(es, B), A.removeEventListener(ts, M)
            }
        }
    }, [f.viewport, C, c, d, I]), p.useEffect(() => {
        a && !f.isClosePausedRef.current && I(C)
    }, [a, C, f.isClosePausedRef, I]), p.useEffect(() => (H(), () => fe()), [H, fe]);
    const ve = p.useMemo(() => v ? za(v) : null, [v]);
    return f.viewport ? o.jsxs(o.Fragment, {
        children: [ve && o.jsx(Rl, {
            __scopeToast: r,
            role: "status",
            "aria-live": s === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: ve
        }), o.jsx(Cl, {
            scope: r,
            onClose: ne,
            children: pa.createPortal(o.jsx(ks.ItemSlot, {
                scope: r,
                children: o.jsx(gi, {
                    asChild: !0,
                    onEscapeKeyDown: xe(l, () => {
                        f.isFocusedToastEscapeKeyDownRef.current || ne(), f.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: o.jsx(Ne.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": a ? "open" : "closed",
                        "data-swipe-direction": f.swipeDirection,
                        ...y,
                        ref: b,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...t.style
                        },
                        onKeyDown: xe(t.onKeyDown, A => {
                            A.key === "Escape" && (l ? .(A.nativeEvent), A.nativeEvent.defaultPrevented || (f.isFocusedToastEscapeKeyDownRef.current = !0, ne()))
                        }),
                        onPointerDown: xe(t.onPointerDown, A => {
                            A.button === 0 && (w.current = {
                                x: A.clientX,
                                y: A.clientY
                            })
                        }),
                        onPointerMove: xe(t.onPointerMove, A => {
                            if (!w.current) return;
                            const M = A.clientX - w.current.x,
                                B = A.clientY - w.current.y,
                                re = !!k.current,
                                ue = ["left", "right"].includes(f.swipeDirection),
                                N = ["left", "up"].includes(f.swipeDirection) ? Math.min : Math.max,
                                ae = ue ? N(0, M) : 0,
                                ie = ue ? 0 : N(0, B),
                                L = A.pointerType === "touch" ? 10 : 2,
                                U = {
                                    x: ae,
                                    y: ie
                                },
                                q = {
                                    originalEvent: A,
                                    delta: U
                                };
                            re ? (k.current = U, Gt(Tl, m, q, {
                                discrete: !1
                            })) : nn(U, f.swipeDirection, L) ? (k.current = U, Gt(jl, h, q, {
                                discrete: !1
                            }), A.target.setPointerCapture(A.pointerId)) : (Math.abs(M) > L || Math.abs(B) > L) && (w.current = null)
                        }),
                        onPointerUp: xe(t.onPointerUp, A => {
                            const M = k.current,
                                B = A.target;
                            if (B.hasPointerCapture(A.pointerId) && B.releasePointerCapture(A.pointerId), k.current = null, w.current = null, M) {
                                const re = A.currentTarget,
                                    ue = {
                                        originalEvent: A,
                                        delta: M
                                    };
                                nn(M, f.swipeDirection, f.swipeThreshold) ? Gt(El, u, ue, {
                                    discrete: !0
                                }) : Gt(Sl, g, ue, {
                                    discrete: !0
                                }), re.addEventListener("click", N => N.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), f.viewport)
        })]
    }) : null
}), Rl = t => {
    const {
        __scopeToast: e,
        children: r,
        ...s
    } = t, n = yr(Vt, e), [a, i] = p.useState(!1), [l, c] = p.useState(!1);
    return Il(() => i(!0)), p.useEffect(() => {
        const d = window.setTimeout(() => c(!0), 1e3);
        return () => window.clearTimeout(d)
    }, []), l ? null : o.jsx(yi, {
        asChild: !0,
        children: o.jsx(Vn, { ...s,
            children: a && o.jsxs(o.Fragment, {
                children: [n.label, " ", r]
            })
        })
    })
}, Ol = "ToastTitle", Pa = p.forwardRef((t, e) => {
    const {
        __scopeToast: r,
        ...s
    } = t;
    return o.jsx(Ne.div, { ...s,
        ref: e
    })
});
Pa.displayName = Ol;
var Pl = "ToastDescription",
    Ia = p.forwardRef((t, e) => {
        const {
            __scopeToast: r,
            ...s
        } = t;
        return o.jsx(Ne.div, { ...s,
            ref: e
        })
    });
Ia.displayName = Pl;
var $a = "ToastAction",
    Da = p.forwardRef((t, e) => {
        const {
            altText: r,
            ...s
        } = t;
        return r.trim() ? o.jsx(Ua, {
            altText: r,
            asChild: !0,
            children: o.jsx(js, { ...s,
                ref: e
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${$a}\`. Expected non-empty \`string\`.`), null)
    });
Da.displayName = $a;
var La = "ToastClose",
    js = p.forwardRef((t, e) => {
        const {
            __scopeToast: r,
            ...s
        } = t, n = Al(La, r);
        return o.jsx(Ua, {
            asChild: !0,
            children: o.jsx(Ne.button, {
                type: "button",
                ...s,
                ref: e,
                onClick: xe(t.onClick, n.onClose)
            })
        })
    });
js.displayName = La;
var Ua = p.forwardRef((t, e) => {
    const {
        __scopeToast: r,
        altText: s,
        ...n
    } = t;
    return o.jsx(Ne.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": s || void 0,
        ...n,
        ref: e
    })
});

function za(t) {
    const e = [];
    return Array.from(t.childNodes).forEach(s => {
        if (s.nodeType === s.TEXT_NODE && s.textContent && e.push(s.textContent), $l(s)) {
            const n = s.ariaHidden || s.hidden || s.style.display === "none",
                a = s.dataset.radixToastAnnounceExclude === "";
            if (!n)
                if (a) {
                    const i = s.dataset.radixToastAnnounceAlt;
                    i && e.push(i)
                } else e.push(...za(s))
        }
    }), e
}

function Gt(t, e, r, {
    discrete: s
}) {
    const n = r.originalEvent.currentTarget,
        a = new CustomEvent(t, {
            bubbles: !0,
            cancelable: !0,
            detail: r
        });
    e && n.addEventListener(t, e, {
        once: !0
    }), s ? vi(n, a) : n.dispatchEvent(a)
}
var nn = (t, e, r = 0) => {
    const s = Math.abs(t.x),
        n = Math.abs(t.y),
        a = s > n;
    return e === "left" || e === "right" ? a && s > r : !a && n > r
};

function Il(t = () => {}) {
    const e = or(t);
    Kn(() => {
        let r = 0,
            s = 0;
        return r = window.requestAnimationFrame(() => s = window.requestAnimationFrame(e)), () => {
            window.cancelAnimationFrame(r), window.cancelAnimationFrame(s)
        }
    }, [e])
}

function $l(t) {
    return t.nodeType === t.ELEMENT_NODE
}

function Dl(t) {
    const e = [],
        r = document.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, {
            acceptNode: s => {
                const n = s.tagName === "INPUT" && s.type === "hidden";
                return s.disabled || s.hidden || n ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; r.nextNode();) e.push(r.currentNode);
    return e
}

function Dr(t) {
    const e = document.activeElement;
    return t.some(r => r === e ? !0 : (r.focus(), document.activeElement !== e))
}
var Ll = Ca,
    Ma = Na,
    Ba = Oa,
    qa = Pa,
    Fa = Ia,
    Va = Da,
    Ha = js;
const an = t => typeof t == "boolean" ? `${t}` : t === 0 ? "0" : t,
    on = ya,
    Ts = (t, e) => r => {
        var s;
        if (e ? .variants == null) return on(t, r ? .class, r ? .className);
        const {
            variants: n,
            defaultVariants: a
        } = e, i = Object.keys(n).map(d => {
            const h = r ? .[d],
                m = a ? .[d];
            if (h === null) return null;
            const g = an(h) || an(m);
            return n[d][g]
        }), l = r && Object.entries(r).reduce((d, h) => {
            let [m, g] = h;
            return g === void 0 || (d[m] = g), d
        }, {}), c = e == null || (s = e.compoundVariants) === null || s === void 0 ? void 0 : s.reduce((d, h) => {
            let {
                class: m,
                className: g,
                ...u
            } = h;
            return Object.entries(u).every(y => {
                let [f, v] = y;
                return Array.isArray(v) ? v.includes({ ...a,
                    ...l
                }[f]) : { ...a,
                    ...l
                }[f] === v
            }) ? [...d, m, g] : d
        }, []);
        return on(t, i, c, r ? .class, r ? .className)
    };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ul = t => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    Ka = (...t) => t.filter((e, r, s) => !!e && e.trim() !== "" && s.indexOf(e) === r).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var zl = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ml = p.forwardRef(({
    color: t = "currentColor",
    size: e = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: s,
    className: n = "",
    children: a,
    iconNode: i,
    ...l
}, c) => p.createElement("svg", {
    ref: c,
    ...zl,
    width: e,
    height: e,
    stroke: t,
    strokeWidth: s ? Number(r) * 24 / Number(e) : r,
    className: Ka("lucide", n),
    ...l
}, [...i.map(([d, h]) => p.createElement(d, h)), ...Array.isArray(a) ? a : [a]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z = (t, e) => {
    const r = p.forwardRef(({
        className: s,
        ...n
    }, a) => p.createElement(Ml, {
        ref: a,
        iconNode: e,
        className: Ka(`lucide-${Ul(t)}`, s),
        ...n
    }));
    return r.displayName = `${t}`, r
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bl = z("ArrowRight", [
    ["path", {
        d: "M5 12h14",
        key: "1ays0h"
    }],
    ["path", {
        d: "m12 5 7 7-7 7",
        key: "xquz4c"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ql = z("ArrowUpNarrowWide", [
    ["path", {
        d: "m3 8 4-4 4 4",
        key: "11wl7u"
    }],
    ["path", {
        d: "M7 4v16",
        key: "1glfcx"
    }],
    ["path", {
        d: "M11 12h4",
        key: "q8tih4"
    }],
    ["path", {
        d: "M11 16h7",
        key: "uosisv"
    }],
    ["path", {
        d: "M11 20h10",
        key: "jvxblo"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fl = z("Calendar", [
    ["path", {
        d: "M8 2v4",
        key: "1cmpym"
    }],
    ["path", {
        d: "M16 2v4",
        key: "4m81vk"
    }],
    ["rect", {
        width: "18",
        height: "18",
        x: "3",
        y: "4",
        rx: "2",
        key: "1hopcy"
    }],
    ["path", {
        d: "M3 10h18",
        key: "8toen8"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ss = z("Check", [
    ["path", {
        d: "M20 6 9 17l-5-5",
        key: "1gmf2c"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vr = z("ChevronDown", [
    ["path", {
        d: "m6 9 6 6 6-6",
        key: "qrunsl"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wa = z("ChevronLeft", [
    ["path", {
        d: "m15 18-6-6 6-6",
        key: "1wnfg3"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Es = z("ChevronRight", [
    ["path", {
        d: "m9 18 6-6-6-6",
        key: "mthhwq"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vl = z("ChevronUp", [
    ["path", {
        d: "m18 15-6-6-6 6",
        key: "153udz"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hl = z("CircleHelp", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["path", {
        d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
        key: "1u773s"
    }],
    ["path", {
        d: "M12 17h.01",
        key: "p32p05"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kl = z("Circle", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wl = z("Clock", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["polyline", {
        points: "12 6 12 12 16 14",
        key: "68esgv"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gl = z("Copy", [
    ["rect", {
        width: "14",
        height: "14",
        x: "8",
        y: "8",
        rx: "2",
        ry: "2",
        key: "17jyea"
    }],
    ["path", {
        d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        key: "zix9uf"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ln = z("ExternalLink", [
    ["path", {
        d: "M15 3h6v6",
        key: "1q9fwt"
    }],
    ["path", {
        d: "M10 14 21 3",
        key: "gplh6r"
    }],
    ["path", {
        d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        key: "a6xqqp"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jl = z("Eye", [
    ["path", {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "3",
        key: "1v7zrd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yl = z("Flame", [
    ["path", {
        d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
        key: "96xj49"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ql = z("Gift", [
    ["rect", {
        x: "3",
        y: "8",
        width: "18",
        height: "4",
        rx: "1",
        key: "bkv52"
    }],
    ["path", {
        d: "M12 8v13",
        key: "1c76mn"
    }],
    ["path", {
        d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",
        key: "6wjy6b"
    }],
    ["path", {
        d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
        key: "1ihvrl"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xl = z("Heart", [
    ["path", {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zl = z("Info", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }],
    ["path", {
        d: "M12 16v-4",
        key: "1dtifu"
    }],
    ["path", {
        d: "M12 8h.01",
        key: "e9boi3"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cn = z("Instagram", [
    ["rect", {
        width: "20",
        height: "20",
        x: "2",
        y: "2",
        rx: "5",
        ry: "5",
        key: "2e1cvw"
    }],
    ["path", {
        d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",
        key: "9exkf1"
    }],
    ["line", {
        x1: "17.5",
        x2: "17.51",
        y1: "6.5",
        y2: "6.5",
        key: "r4j83e"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ec = z("MapPin", [
    ["path", {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
    }],
    ["circle", {
        cx: "12",
        cy: "10",
        r: "3",
        key: "ilqhr7"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tc = z("Menu", [
    ["line", {
        x1: "4",
        x2: "20",
        y1: "12",
        y2: "12",
        key: "1e0a9i"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "6",
        y2: "6",
        key: "1owob3"
    }],
    ["line", {
        x1: "4",
        x2: "20",
        y1: "18",
        y2: "18",
        key: "yk5zj1"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nr = z("MessageCircle", [
    ["path", {
        d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
        key: "vv11sd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rc = z("Monitor", [
    ["rect", {
        width: "20",
        height: "14",
        x: "2",
        y: "3",
        rx: "2",
        key: "48i651"
    }],
    ["line", {
        x1: "8",
        x2: "16",
        y1: "21",
        y2: "21",
        key: "1svkeh"
    }],
    ["line", {
        x1: "12",
        x2: "12",
        y1: "17",
        y2: "21",
        key: "vw1qmm"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dn = z("Moon", [
    ["path", {
        d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",
        key: "a7tn18"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sc = z("Phone", [
    ["path", {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const un = z("Settings", [
    ["path", {
        d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
        key: "1qme2f"
    }],
    ["circle", {
        cx: "12",
        cy: "12",
        r: "3",
        key: "1v7zrd"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hn = z("Sun", [
    ["circle", {
        cx: "12",
        cy: "12",
        r: "4",
        key: "4exip2"
    }],
    ["path", {
        d: "M12 2v2",
        key: "tus03m"
    }],
    ["path", {
        d: "M12 20v2",
        key: "1lh1kg"
    }],
    ["path", {
        d: "m4.93 4.93 1.41 1.41",
        key: "149t6j"
    }],
    ["path", {
        d: "m17.66 17.66 1.41 1.41",
        key: "ptbguv"
    }],
    ["path", {
        d: "M2 12h2",
        key: "1t8f8n"
    }],
    ["path", {
        d: "M20 12h2",
        key: "1q8mjw"
    }],
    ["path", {
        d: "m6.34 17.66-1.41 1.41",
        key: "1m8zz5"
    }],
    ["path", {
        d: "m19.07 4.93-1.41 1.41",
        key: "1shlcs"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nc = z("Tag", [
    ["path", {
        d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
        key: "vktsd0"
    }],
    ["circle", {
        cx: "7.5",
        cy: "7.5",
        r: ".5",
        fill: "currentColor",
        key: "kqv944"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const br = z("X", [
    ["path", {
        d: "M18 6 6 18",
        key: "1bl5f8"
    }],
    ["path", {
        d: "m6 6 12 12",
        key: "d8bk6v"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ac = z("Youtube", [
    ["path", {
        d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
        key: "1q2vi4"
    }],
    ["path", {
        d: "m10 15 5-3-5-3z",
        key: "1jp15x"
    }]
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oc = z("Zap", [
        ["path", {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db"
        }]
    ]),
    Cs = "-",
    ic = t => {
        const e = cc(t),
            {
                conflictingClassGroups: r,
                conflictingClassGroupModifiers: s
            } = t;
        return {
            getClassGroupId: i => {
                const l = i.split(Cs);
                return l[0] === "" && l.length !== 1 && l.shift(), Ga(l, e) || lc(i)
            },
            getConflictingClassGroupIds: (i, l) => {
                const c = r[i] || [];
                return l && s[i] ? [...c, ...s[i]] : c
            }
        }
    },
    Ga = (t, e) => {
        if (t.length === 0) return e.classGroupId;
        const r = t[0],
            s = e.nextPart.get(r),
            n = s ? Ga(t.slice(1), s) : void 0;
        if (n) return n;
        if (e.validators.length === 0) return;
        const a = t.join(Cs);
        return e.validators.find(({
            validator: i
        }) => i(a)) ? .classGroupId
    },
    fn = /^\[(.+)\]$/,
    lc = t => {
        if (fn.test(t)) {
            const e = fn.exec(t)[1],
                r = e ? .substring(0, e.indexOf(":"));
            if (r) return "arbitrary.." + r
        }
    },
    cc = t => {
        const {
            theme: e,
            prefix: r
        } = t, s = {
            nextPart: new Map,
            validators: []
        };
        return uc(Object.entries(t.classGroups), r).forEach(([a, i]) => {
            ss(i, s, a, e)
        }), s
    },
    ss = (t, e, r, s) => {
        t.forEach(n => {
            if (typeof n == "string") {
                const a = n === "" ? e : mn(e, n);
                a.classGroupId = r;
                return
            }
            if (typeof n == "function") {
                if (dc(n)) {
                    ss(n(s), e, r, s);
                    return
                }
                e.validators.push({
                    validator: n,
                    classGroupId: r
                });
                return
            }
            Object.entries(n).forEach(([a, i]) => {
                ss(i, mn(e, a), r, s)
            })
        })
    },
    mn = (t, e) => {
        let r = t;
        return e.split(Cs).forEach(s => {
            r.nextPart.has(s) || r.nextPart.set(s, {
                nextPart: new Map,
                validators: []
            }), r = r.nextPart.get(s)
        }), r
    },
    dc = t => t.isThemeGetter,
    uc = (t, e) => e ? t.map(([r, s]) => {
        const n = s.map(a => typeof a == "string" ? e + a : typeof a == "object" ? Object.fromEntries(Object.entries(a).map(([i, l]) => [e + i, l])) : a);
        return [r, n]
    }) : t,
    hc = t => {
        if (t < 1) return {
            get: () => {},
            set: () => {}
        };
        let e = 0,
            r = new Map,
            s = new Map;
        const n = (a, i) => {
            r.set(a, i), e++, e > t && (e = 0, s = r, r = new Map)
        };
        return {
            get(a) {
                let i = r.get(a);
                if (i !== void 0) return i;
                if ((i = s.get(a)) !== void 0) return n(a, i), i
            },
            set(a, i) {
                r.has(a) ? r.set(a, i) : n(a, i)
            }
        }
    },
    Ja = "!",
    fc = t => {
        const {
            separator: e,
            experimentalParseClassName: r
        } = t, s = e.length === 1, n = e[0], a = e.length, i = l => {
            const c = [];
            let d = 0,
                h = 0,
                m;
            for (let v = 0; v < l.length; v++) {
                let x = l[v];
                if (d === 0) {
                    if (x === n && (s || l.slice(v, v + a) === e)) {
                        c.push(l.slice(h, v)), h = v + a;
                        continue
                    }
                    if (x === "/") {
                        m = v;
                        continue
                    }
                }
                x === "[" ? d++ : x === "]" && d--
            }
            const g = c.length === 0 ? l : l.substring(h),
                u = g.startsWith(Ja),
                y = u ? g.substring(1) : g,
                f = m && m > h ? m - h : void 0;
            return {
                modifiers: c,
                hasImportantModifier: u,
                baseClassName: y,
                maybePostfixModifierPosition: f
            }
        };
        return r ? l => r({
            className: l,
            parseClassName: i
        }) : i
    },
    mc = t => {
        if (t.length <= 1) return t;
        const e = [];
        let r = [];
        return t.forEach(s => {
            s[0] === "[" ? (e.push(...r.sort(), s), r = []) : r.push(s)
        }), e.push(...r.sort()), e
    },
    pc = t => ({
        cache: hc(t.cacheSize),
        parseClassName: fc(t),
        ...ic(t)
    }),
    gc = /\s+/,
    yc = (t, e) => {
        const {
            parseClassName: r,
            getClassGroupId: s,
            getConflictingClassGroupIds: n
        } = e, a = [], i = t.trim().split(gc);
        let l = "";
        for (let c = i.length - 1; c >= 0; c -= 1) {
            const d = i[c],
                {
                    modifiers: h,
                    hasImportantModifier: m,
                    baseClassName: g,
                    maybePostfixModifierPosition: u
                } = r(d);
            let y = !!u,
                f = s(y ? g.substring(0, u) : g);
            if (!f) {
                if (!y) {
                    l = d + (l.length > 0 ? " " + l : l);
                    continue
                }
                if (f = s(g), !f) {
                    l = d + (l.length > 0 ? " " + l : l);
                    continue
                }
                y = !1
            }
            const v = mc(h).join(":"),
                x = m ? v + Ja : v,
                b = x + f;
            if (a.includes(b)) continue;
            a.push(b);
            const w = n(f, y);
            for (let k = 0; k < w.length; ++k) {
                const C = w[k];
                a.push(x + C)
            }
            l = d + (l.length > 0 ? " " + l : l)
        }
        return l
    };

function vc() {
    let t = 0,
        e, r, s = "";
    for (; t < arguments.length;)(e = arguments[t++]) && (r = Ya(e)) && (s && (s += " "), s += r);
    return s
}
const Ya = t => {
    if (typeof t == "string") return t;
    let e, r = "";
    for (let s = 0; s < t.length; s++) t[s] && (e = Ya(t[s])) && (r && (r += " "), r += e);
    return r
};

function bc(t, ...e) {
    let r, s, n, a = i;

    function i(c) {
        const d = e.reduce((h, m) => m(h), t());
        return r = pc(d), s = r.cache.get, n = r.cache.set, a = l, l(c)
    }

    function l(c) {
        const d = s(c);
        if (d) return d;
        const h = yc(c, r);
        return n(c, h), h
    }
    return function() {
        return a(vc.apply(null, arguments))
    }
}
const Y = t => {
        const e = r => r[t] || [];
        return e.isThemeGetter = !0, e
    },
    Qa = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    wc = /^\d+\/\d+$/,
    xc = new Set(["px", "full", "screen"]),
    _c = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    kc = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    jc = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    Tc = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    Sc = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    Ie = t => _t(t) || xc.has(t) || wc.test(t),
    Be = t => jt(t, "length", Ic),
    _t = t => !!t && !Number.isNaN(Number(t)),
    Lr = t => jt(t, "number", _t),
    Rt = t => !!t && Number.isInteger(Number(t)),
    Ec = t => t.endsWith("%") && _t(t.slice(0, -1)),
    $ = t => Qa.test(t),
    qe = t => _c.test(t),
    Cc = new Set(["length", "size", "percentage"]),
    Ac = t => jt(t, Cc, Xa),
    Nc = t => jt(t, "position", Xa),
    Rc = new Set(["image", "url"]),
    Oc = t => jt(t, Rc, Dc),
    Pc = t => jt(t, "", $c),
    Ot = () => !0,
    jt = (t, e, r) => {
        const s = Qa.exec(t);
        return s ? s[1] ? typeof e == "string" ? s[1] === e : e.has(s[1]) : r(s[2]) : !1
    },
    Ic = t => kc.test(t) && !jc.test(t),
    Xa = () => !1,
    $c = t => Tc.test(t),
    Dc = t => Sc.test(t),
    Lc = () => {
        const t = Y("colors"),
            e = Y("spacing"),
            r = Y("blur"),
            s = Y("brightness"),
            n = Y("borderColor"),
            a = Y("borderRadius"),
            i = Y("borderSpacing"),
            l = Y("borderWidth"),
            c = Y("contrast"),
            d = Y("grayscale"),
            h = Y("hueRotate"),
            m = Y("invert"),
            g = Y("gap"),
            u = Y("gradientColorStops"),
            y = Y("gradientColorStopPositions"),
            f = Y("inset"),
            v = Y("margin"),
            x = Y("opacity"),
            b = Y("padding"),
            w = Y("saturate"),
            k = Y("scale"),
            C = Y("sepia"),
            j = Y("skew"),
            O = Y("space"),
            V = Y("translate"),
            H = () => ["auto", "contain", "none"],
            fe = () => ["auto", "hidden", "clip", "visible", "scroll"],
            ne = () => ["auto", $, e],
            I = () => [$, e],
            ve = () => ["", Ie, Be],
            A = () => ["auto", _t, $],
            M = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
            B = () => ["solid", "dashed", "dotted", "double", "none"],
            re = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            ue = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
            N = () => ["", "0", $],
            ae = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            ie = () => [_t, $];
        return {
            cacheSize: 500,
            separator: ":",
            theme: {
                colors: [Ot],
                spacing: [Ie, Be],
                blur: ["none", "", qe, $],
                brightness: ie(),
                borderColor: [t],
                borderRadius: ["none", "", "full", qe, $],
                borderSpacing: I(),
                borderWidth: ve(),
                contrast: ie(),
                grayscale: N(),
                hueRotate: ie(),
                invert: N(),
                gap: I(),
                gradientColorStops: [t],
                gradientColorStopPositions: [Ec, Be],
                inset: ne(),
                margin: ne(),
                opacity: ie(),
                padding: I(),
                saturate: ie(),
                scale: ie(),
                sepia: N(),
                skew: ie(),
                space: I(),
                translate: I()
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", "video", $]
                }],
                container: ["container"],
                columns: [{
                    columns: [qe]
                }],
                "break-after": [{
                    "break-after": ae()
                }],
                "break-before": [{
                    "break-before": ae()
                }],
                "break-inside": [{
                    "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                }],
                "box-decoration": [{
                    "box-decoration": ["slice", "clone"]
                }],
                box: [{
                    box: ["border", "content"]
                }],
                display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                float: [{
                    float: ["right", "left", "none", "start", "end"]
                }],
                clear: [{
                    clear: ["left", "right", "both", "none", "start", "end"]
                }],
                isolation: ["isolate", "isolation-auto"],
                "object-fit": [{
                    object: ["contain", "cover", "fill", "none", "scale-down"]
                }],
                "object-position": [{
                    object: [...M(), $]
                }],
                overflow: [{
                    overflow: fe()
                }],
                "overflow-x": [{
                    "overflow-x": fe()
                }],
                "overflow-y": [{
                    "overflow-y": fe()
                }],
                overscroll: [{
                    overscroll: H()
                }],
                "overscroll-x": [{
                    "overscroll-x": H()
                }],
                "overscroll-y": [{
                    "overscroll-y": H()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: [f]
                }],
                "inset-x": [{
                    "inset-x": [f]
                }],
                "inset-y": [{
                    "inset-y": [f]
                }],
                start: [{
                    start: [f]
                }],
                end: [{
                    end: [f]
                }],
                top: [{
                    top: [f]
                }],
                right: [{
                    right: [f]
                }],
                bottom: [{
                    bottom: [f]
                }],
                left: [{
                    left: [f]
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: ["auto", Rt, $]
                }],
                basis: [{
                    basis: ne()
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["wrap", "wrap-reverse", "nowrap"]
                }],
                flex: [{
                    flex: ["1", "auto", "initial", "none", $]
                }],
                grow: [{
                    grow: N()
                }],
                shrink: [{
                    shrink: N()
                }],
                order: [{
                    order: ["first", "last", "none", Rt, $]
                }],
                "grid-cols": [{
                    "grid-cols": [Ot]
                }],
                "col-start-end": [{
                    col: ["auto", {
                        span: ["full", Rt, $]
                    }, $]
                }],
                "col-start": [{
                    "col-start": A()
                }],
                "col-end": [{
                    "col-end": A()
                }],
                "grid-rows": [{
                    "grid-rows": [Ot]
                }],
                "row-start-end": [{
                    row: ["auto", {
                        span: [Rt, $]
                    }, $]
                }],
                "row-start": [{
                    "row-start": A()
                }],
                "row-end": [{
                    "row-end": A()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": ["auto", "min", "max", "fr", $]
                }],
                "auto-rows": [{
                    "auto-rows": ["auto", "min", "max", "fr", $]
                }],
                gap: [{
                    gap: [g]
                }],
                "gap-x": [{
                    "gap-x": [g]
                }],
                "gap-y": [{
                    "gap-y": [g]
                }],
                "justify-content": [{
                    justify: ["normal", ...ue()]
                }],
                "justify-items": [{
                    "justify-items": ["start", "end", "center", "stretch"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", "start", "end", "center", "stretch"]
                }],
                "align-content": [{
                    content: ["normal", ...ue(), "baseline"]
                }],
                "align-items": [{
                    items: ["start", "end", "center", "baseline", "stretch"]
                }],
                "align-self": [{
                    self: ["auto", "start", "end", "center", "stretch", "baseline"]
                }],
                "place-content": [{
                    "place-content": [...ue(), "baseline"]
                }],
                "place-items": [{
                    "place-items": ["start", "end", "center", "baseline", "stretch"]
                }],
                "place-self": [{
                    "place-self": ["auto", "start", "end", "center", "stretch"]
                }],
                p: [{
                    p: [b]
                }],
                px: [{
                    px: [b]
                }],
                py: [{
                    py: [b]
                }],
                ps: [{
                    ps: [b]
                }],
                pe: [{
                    pe: [b]
                }],
                pt: [{
                    pt: [b]
                }],
                pr: [{
                    pr: [b]
                }],
                pb: [{
                    pb: [b]
                }],
                pl: [{
                    pl: [b]
                }],
                m: [{
                    m: [v]
                }],
                mx: [{
                    mx: [v]
                }],
                my: [{
                    my: [v]
                }],
                ms: [{
                    ms: [v]
                }],
                me: [{
                    me: [v]
                }],
                mt: [{
                    mt: [v]
                }],
                mr: [{
                    mr: [v]
                }],
                mb: [{
                    mb: [v]
                }],
                ml: [{
                    ml: [v]
                }],
                "space-x": [{
                    "space-x": [O]
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": [O]
                }],
                "space-y-reverse": ["space-y-reverse"],
                w: [{
                    w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", $, e]
                }],
                "min-w": [{
                    "min-w": [$, e, "min", "max", "fit"]
                }],
                "max-w": [{
                    "max-w": [$, e, "none", "full", "min", "max", "fit", "prose", {
                        screen: [qe]
                    }, qe]
                }],
                h: [{
                    h: [$, e, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "min-h": [{
                    "min-h": [$, e, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                "max-h": [{
                    "max-h": [$, e, "min", "max", "fit", "svh", "lvh", "dvh"]
                }],
                size: [{
                    size: [$, e, "auto", "min", "max", "fit"]
                }],
                "font-size": [{
                    text: ["base", qe, Be]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Lr]
                }],
                "font-family": [{
                    font: [Ot]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                tracking: [{
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", $]
                }],
                "line-clamp": [{
                    "line-clamp": ["none", _t, Lr]
                }],
                leading: [{
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Ie, $]
                }],
                "list-image": [{
                    "list-image": ["none", $]
                }],
                "list-style-type": [{
                    list: ["none", "disc", "decimal", $]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "placeholder-color": [{
                    placeholder: [t]
                }],
                "placeholder-opacity": [{
                    "placeholder-opacity": [x]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "text-color": [{
                    text: [t]
                }],
                "text-opacity": [{
                    "text-opacity": [x]
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...B(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: ["auto", "from-font", Ie, Be]
                }],
                "underline-offset": [{
                    "underline-offset": ["auto", Ie, $]
                }],
                "text-decoration-color": [{
                    decoration: [t]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: I()
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", $]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", $]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-opacity": [{
                    "bg-opacity": [x]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: [...M(), Nc]
                }],
                "bg-repeat": [{
                    bg: ["no-repeat", {
                        repeat: ["", "x", "y", "round", "space"]
                    }]
                }],
                "bg-size": [{
                    bg: ["auto", "cover", "contain", Ac]
                }],
                "bg-image": [{
                    bg: ["none", {
                        "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                    }, Oc]
                }],
                "bg-color": [{
                    bg: [t]
                }],
                "gradient-from-pos": [{
                    from: [y]
                }],
                "gradient-via-pos": [{
                    via: [y]
                }],
                "gradient-to-pos": [{
                    to: [y]
                }],
                "gradient-from": [{
                    from: [u]
                }],
                "gradient-via": [{
                    via: [u]
                }],
                "gradient-to": [{
                    to: [u]
                }],
                rounded: [{
                    rounded: [a]
                }],
                "rounded-s": [{
                    "rounded-s": [a]
                }],
                "rounded-e": [{
                    "rounded-e": [a]
                }],
                "rounded-t": [{
                    "rounded-t": [a]
                }],
                "rounded-r": [{
                    "rounded-r": [a]
                }],
                "rounded-b": [{
                    "rounded-b": [a]
                }],
                "rounded-l": [{
                    "rounded-l": [a]
                }],
                "rounded-ss": [{
                    "rounded-ss": [a]
                }],
                "rounded-se": [{
                    "rounded-se": [a]
                }],
                "rounded-ee": [{
                    "rounded-ee": [a]
                }],
                "rounded-es": [{
                    "rounded-es": [a]
                }],
                "rounded-tl": [{
                    "rounded-tl": [a]
                }],
                "rounded-tr": [{
                    "rounded-tr": [a]
                }],
                "rounded-br": [{
                    "rounded-br": [a]
                }],
                "rounded-bl": [{
                    "rounded-bl": [a]
                }],
                "border-w": [{
                    border: [l]
                }],
                "border-w-x": [{
                    "border-x": [l]
                }],
                "border-w-y": [{
                    "border-y": [l]
                }],
                "border-w-s": [{
                    "border-s": [l]
                }],
                "border-w-e": [{
                    "border-e": [l]
                }],
                "border-w-t": [{
                    "border-t": [l]
                }],
                "border-w-r": [{
                    "border-r": [l]
                }],
                "border-w-b": [{
                    "border-b": [l]
                }],
                "border-w-l": [{
                    "border-l": [l]
                }],
                "border-opacity": [{
                    "border-opacity": [x]
                }],
                "border-style": [{
                    border: [...B(), "hidden"]
                }],
                "divide-x": [{
                    "divide-x": [l]
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": [l]
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "divide-opacity": [{
                    "divide-opacity": [x]
                }],
                "divide-style": [{
                    divide: B()
                }],
                "border-color": [{
                    border: [n]
                }],
                "border-color-x": [{
                    "border-x": [n]
                }],
                "border-color-y": [{
                    "border-y": [n]
                }],
                "border-color-s": [{
                    "border-s": [n]
                }],
                "border-color-e": [{
                    "border-e": [n]
                }],
                "border-color-t": [{
                    "border-t": [n]
                }],
                "border-color-r": [{
                    "border-r": [n]
                }],
                "border-color-b": [{
                    "border-b": [n]
                }],
                "border-color-l": [{
                    "border-l": [n]
                }],
                "divide-color": [{
                    divide: [n]
                }],
                "outline-style": [{
                    outline: ["", ...B()]
                }],
                "outline-offset": [{
                    "outline-offset": [Ie, $]
                }],
                "outline-w": [{
                    outline: [Ie, Be]
                }],
                "outline-color": [{
                    outline: [t]
                }],
                "ring-w": [{
                    ring: ve()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: [t]
                }],
                "ring-opacity": [{
                    "ring-opacity": [x]
                }],
                "ring-offset-w": [{
                    "ring-offset": [Ie, Be]
                }],
                "ring-offset-color": [{
                    "ring-offset": [t]
                }],
                shadow: [{
                    shadow: ["", "inner", "none", qe, Pc]
                }],
                "shadow-color": [{
                    shadow: [Ot]
                }],
                opacity: [{
                    opacity: [x]
                }],
                "mix-blend": [{
                    "mix-blend": [...re(), "plus-lighter", "plus-darker"]
                }],
                "bg-blend": [{
                    "bg-blend": re()
                }],
                filter: [{
                    filter: ["", "none"]
                }],
                blur: [{
                    blur: [r]
                }],
                brightness: [{
                    brightness: [s]
                }],
                contrast: [{
                    contrast: [c]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", qe, $]
                }],
                grayscale: [{
                    grayscale: [d]
                }],
                "hue-rotate": [{
                    "hue-rotate": [h]
                }],
                invert: [{
                    invert: [m]
                }],
                saturate: [{
                    saturate: [w]
                }],
                sepia: [{
                    sepia: [C]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none"]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": [r]
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [s]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [c]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": [d]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [h]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": [m]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [x]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [w]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": [C]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": [i]
                }],
                "border-spacing-x": [{
                    "border-spacing-x": [i]
                }],
                "border-spacing-y": [{
                    "border-spacing-y": [i]
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", $]
                }],
                duration: [{
                    duration: ie()
                }],
                ease: [{
                    ease: ["linear", "in", "out", "in-out", $]
                }],
                delay: [{
                    delay: ie()
                }],
                animate: [{
                    animate: ["none", "spin", "ping", "pulse", "bounce", $]
                }],
                transform: [{
                    transform: ["", "gpu", "none"]
                }],
                scale: [{
                    scale: [k]
                }],
                "scale-x": [{
                    "scale-x": [k]
                }],
                "scale-y": [{
                    "scale-y": [k]
                }],
                rotate: [{
                    rotate: [Rt, $]
                }],
                "translate-x": [{
                    "translate-x": [V]
                }],
                "translate-y": [{
                    "translate-y": [V]
                }],
                "skew-x": [{
                    "skew-x": [j]
                }],
                "skew-y": [{
                    "skew-y": [j]
                }],
                "transform-origin": [{
                    origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", $]
                }],
                accent: [{
                    accent: ["auto", t]
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", $]
                }],
                "caret-color": [{
                    caret: [t]
                }],
                "pointer-events": [{
                    "pointer-events": ["none", "auto"]
                }],
                resize: [{
                    resize: ["none", "y", "x", ""]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scroll-m": [{
                    "scroll-m": I()
                }],
                "scroll-mx": [{
                    "scroll-mx": I()
                }],
                "scroll-my": [{
                    "scroll-my": I()
                }],
                "scroll-ms": [{
                    "scroll-ms": I()
                }],
                "scroll-me": [{
                    "scroll-me": I()
                }],
                "scroll-mt": [{
                    "scroll-mt": I()
                }],
                "scroll-mr": [{
                    "scroll-mr": I()
                }],
                "scroll-mb": [{
                    "scroll-mb": I()
                }],
                "scroll-ml": [{
                    "scroll-ml": I()
                }],
                "scroll-p": [{
                    "scroll-p": I()
                }],
                "scroll-px": [{
                    "scroll-px": I()
                }],
                "scroll-py": [{
                    "scroll-py": I()
                }],
                "scroll-ps": [{
                    "scroll-ps": I()
                }],
                "scroll-pe": [{
                    "scroll-pe": I()
                }],
                "scroll-pt": [{
                    "scroll-pt": I()
                }],
                "scroll-pr": [{
                    "scroll-pr": I()
                }],
                "scroll-pb": [{
                    "scroll-pb": I()
                }],
                "scroll-pl": [{
                    "scroll-pl": I()
                }],
                "snap-align": [{
                    snap: ["start", "end", "center", "align-none"]
                }],
                "snap-stop": [{
                    snap: ["normal", "always"]
                }],
                "snap-type": [{
                    snap: ["none", "x", "y", "both"]
                }],
                "snap-strictness": [{
                    snap: ["mandatory", "proximity"]
                }],
                touch: [{
                    touch: ["auto", "none", "manipulation"]
                }],
                "touch-x": [{
                    "touch-pan": ["x", "left", "right"]
                }],
                "touch-y": [{
                    "touch-pan": ["y", "up", "down"]
                }],
                "touch-pz": ["touch-pinch-zoom"],
                select: [{
                    select: ["none", "text", "all", "auto"]
                }],
                "will-change": [{
                    "will-change": ["auto", "scroll", "contents", "transform", $]
                }],
                fill: [{
                    fill: [t, "none"]
                }],
                "stroke-w": [{
                    stroke: [Ie, Be, Lr]
                }],
                stroke: [{
                    stroke: [t, "none"]
                }],
                sr: ["sr-only", "not-sr-only"],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                mx: ["mr", "ml"],
                my: ["mt", "mb"],
                size: ["w", "h"],
                "font-size": ["leading"],
                "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                "fvn-ordinal": ["fvn-normal"],
                "fvn-slashed-zero": ["fvn-normal"],
                "fvn-figure": ["fvn-normal"],
                "fvn-spacing": ["fvn-normal"],
                "fvn-fraction": ["fvn-normal"],
                "line-clamp": ["display", "overflow"],
                rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                "rounded-s": ["rounded-ss", "rounded-es"],
                "rounded-e": ["rounded-se", "rounded-ee"],
                "rounded-t": ["rounded-tl", "rounded-tr"],
                "rounded-r": ["rounded-tr", "rounded-br"],
                "rounded-b": ["rounded-br", "rounded-bl"],
                "rounded-l": ["rounded-tl", "rounded-bl"],
                "border-spacing": ["border-spacing-x", "border-spacing-y"],
                "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            }
        }
    },
    Uc = bc(Lc);

function D(...t) {
    return Uc(ya(t))
}
const zc = Ll,
    Za = p.forwardRef(({
        className: t,
        ...e
    }, r) => o.jsx(Ma, {
        ref: r,
        className: D("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", t),
        ...e
    }));
Za.displayName = Ma.displayName;
const Mc = Ts("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
        variants: {
            variant: {
                default: "border bg-background text-foreground",
                destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }),
    eo = p.forwardRef(({
        className: t,
        variant: e,
        ...r
    }, s) => o.jsx(Ba, {
        ref: s,
        className: D(Mc({
            variant: e
        }), t),
        ...r
    }));
eo.displayName = Ba.displayName;
const Bc = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(Va, {
    ref: r,
    className: D("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", t),
    ...e
}));
Bc.displayName = Va.displayName;
const to = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(Ha, {
    ref: r,
    className: D("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", t),
    "toast-close": "",
    ...e,
    children: o.jsx(br, {
        className: "h-4 w-4"
    })
}));
to.displayName = Ha.displayName;
const ro = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(qa, {
    ref: r,
    className: D("text-sm font-semibold", t),
    ...e
}));
ro.displayName = qa.displayName;
const so = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(Fa, {
    ref: r,
    className: D("text-sm opacity-90", t),
    ...e
}));
so.displayName = Fa.displayName;

function qc() {
    const {
        toasts: t
    } = bl();
    return o.jsxs(zc, {
        children: [t.map(function({
            id: e,
            title: r,
            description: s,
            action: n,
            ...a
        }) {
            return o.jsxs(eo, { ...a,
                children: [o.jsxs("div", {
                    className: "grid gap-1",
                    children: [r && o.jsx(ro, {
                        children: r
                    }), s && o.jsx(so, {
                        children: s
                    })]
                }), n, o.jsx(to, {})]
            }, e)
        }), o.jsx(Za, {})]
    })
}
var pn = ["light", "dark"],
    Fc = "(prefers-color-scheme: dark)",
    Vc = p.createContext(void 0),
    Hc = {
        setTheme: t => {},
        themes: []
    },
    Kc = () => {
        var t;
        return (t = p.useContext(Vc)) != null ? t : Hc
    };
p.memo(({
    forcedTheme: t,
    storageKey: e,
    attribute: r,
    enableSystem: s,
    enableColorScheme: n,
    defaultTheme: a,
    value: i,
    attrs: l,
    nonce: c
}) => {
    let d = a === "system",
        h = r === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map(y=>`'${y}'`).join(",")})`};` : `var d=document.documentElement,n='${r}',s='setAttribute';`,
        m = n ? pn.includes(a) && a ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${a}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : "",
        g = (y, f = !1, v = !0) => {
            let x = i ? i[y] : y,
                b = f ? y + "|| ''" : `'${x}'`,
                w = "";
            return n && v && !f && pn.includes(y) && (w += `d.style.colorScheme = '${y}';`), r === "class" ? f || x ? w += `c.add(${b})` : w += "null" : x && (w += `d[s](n,${b})`), w
        },
        u = t ? `!function(){${h}${g(t)}}()` : s ? `!function(){try{${h}var e=localStorage.getItem('${e}');if('system'===e||(!e&&${d})){var t='${Fc}',m=window.matchMedia(t);if(m.media!==t||m.matches){${g("dark")}}else{${g("light")}}}else if(e){${i?`var x=${JSON.stringify(i)};`:""}${g(i?"x[e]":"e",!0)}}${d?"":"else{"+g(a,!1,!1)+"}"}${m}}catch(e){}}()` : `!function(){try{${h}var e=localStorage.getItem('${e}');if(e){${i?`var x=${JSON.stringify(i)};`:""}${g(i?"x[e]":"e",!0)}}else{${g(a,!1,!1)};}${m}}catch(t){}}();`;
    return p.createElement("script", {
        nonce: c,
        dangerouslySetInnerHTML: {
            __html: u
        }
    })
});
var Wc = t => {
        switch (t) {
            case "success":
                return Yc;
            case "info":
                return Xc;
            case "warning":
                return Qc;
            case "error":
                return Zc;
            default:
                return null
        }
    },
    Gc = Array(12).fill(0),
    Jc = ({
        visible: t,
        className: e
    }) => _.createElement("div", {
        className: ["sonner-loading-wrapper", e].filter(Boolean).join(" "),
        "data-visible": t
    }, _.createElement("div", {
        className: "sonner-spinner"
    }, Gc.map((r, s) => _.createElement("div", {
        className: "sonner-loading-bar",
        key: `spinner-bar-${s}`
    })))),
    Yc = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd"
    })),
    Qc = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd"
    })),
    Xc = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd"
    })),
    Zc = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20"
    }, _.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd"
    })),
    ed = _.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, _.createElement("line", {
        x1: "18",
        y1: "6",
        x2: "6",
        y2: "18"
    }), _.createElement("line", {
        x1: "6",
        y1: "6",
        x2: "18",
        y2: "18"
    })),
    td = () => {
        let [t, e] = _.useState(document.hidden);
        return _.useEffect(() => {
            let r = () => {
                e(document.hidden)
            };
            return document.addEventListener("visibilitychange", r), () => window.removeEventListener("visibilitychange", r)
        }, []), t
    },
    ns = 1,
    rd = class {
        constructor() {
            this.subscribe = t => (this.subscribers.push(t), () => {
                let e = this.subscribers.indexOf(t);
                this.subscribers.splice(e, 1)
            }), this.publish = t => {
                this.subscribers.forEach(e => e(t))
            }, this.addToast = t => {
                this.publish(t), this.toasts = [...this.toasts, t]
            }, this.create = t => {
                var e;
                let {
                    message: r,
                    ...s
                } = t, n = typeof t ? .id == "number" || ((e = t.id) == null ? void 0 : e.length) > 0 ? t.id : ns++, a = this.toasts.find(l => l.id === n), i = t.dismissible === void 0 ? !0 : t.dismissible;
                return this.dismissedToasts.has(n) && this.dismissedToasts.delete(n), a ? this.toasts = this.toasts.map(l => l.id === n ? (this.publish({ ...l,
                    ...t,
                    id: n,
                    title: r
                }), { ...l,
                    ...t,
                    id: n,
                    dismissible: i,
                    title: r
                }) : l) : this.addToast({
                    title: r,
                    ...s,
                    dismissible: i,
                    id: n
                }), n
            }, this.dismiss = t => (this.dismissedToasts.add(t), t || this.toasts.forEach(e => {
                this.subscribers.forEach(r => r({
                    id: e.id,
                    dismiss: !0
                }))
            }), this.subscribers.forEach(e => e({
                id: t,
                dismiss: !0
            })), t), this.message = (t, e) => this.create({ ...e,
                message: t
            }), this.error = (t, e) => this.create({ ...e,
                message: t,
                type: "error"
            }), this.success = (t, e) => this.create({ ...e,
                type: "success",
                message: t
            }), this.info = (t, e) => this.create({ ...e,
                type: "info",
                message: t
            }), this.warning = (t, e) => this.create({ ...e,
                type: "warning",
                message: t
            }), this.loading = (t, e) => this.create({ ...e,
                type: "loading",
                message: t
            }), this.promise = (t, e) => {
                if (!e) return;
                let r;
                e.loading !== void 0 && (r = this.create({ ...e,
                    promise: t,
                    type: "loading",
                    message: e.loading,
                    description: typeof e.description != "function" ? e.description : void 0
                }));
                let s = t instanceof Promise ? t : t(),
                    n = r !== void 0,
                    a, i = s.then(async c => {
                        if (a = ["resolve", c], _.isValidElement(c)) n = !1, this.create({
                            id: r,
                            type: "default",
                            message: c
                        });
                        else if (nd(c) && !c.ok) {
                            n = !1;
                            let d = typeof e.error == "function" ? await e.error(`HTTP error! status: ${c.status}`) : e.error,
                                h = typeof e.description == "function" ? await e.description(`HTTP error! status: ${c.status}`) : e.description;
                            this.create({
                                id: r,
                                type: "error",
                                message: d,
                                description: h
                            })
                        } else if (e.success !== void 0) {
                            n = !1;
                            let d = typeof e.success == "function" ? await e.success(c) : e.success,
                                h = typeof e.description == "function" ? await e.description(c) : e.description;
                            this.create({
                                id: r,
                                type: "success",
                                message: d,
                                description: h
                            })
                        }
                    }).catch(async c => {
                        if (a = ["reject", c], e.error !== void 0) {
                            n = !1;
                            let d = typeof e.error == "function" ? await e.error(c) : e.error,
                                h = typeof e.description == "function" ? await e.description(c) : e.description;
                            this.create({
                                id: r,
                                type: "error",
                                message: d,
                                description: h
                            })
                        }
                    }).finally(() => {
                        var c;
                        n && (this.dismiss(r), r = void 0), (c = e.finally) == null || c.call(e)
                    }),
                    l = () => new Promise((c, d) => i.then(() => a[0] === "reject" ? d(a[1]) : c(a[1])).catch(d));
                return typeof r != "string" && typeof r != "number" ? {
                    unwrap: l
                } : Object.assign(r, {
                    unwrap: l
                })
            }, this.custom = (t, e) => {
                let r = e ? .id || ns++;
                return this.create({
                    jsx: t(r),
                    id: r,
                    ...e
                }), r
            }, this.getActiveToasts = () => this.toasts.filter(t => !this.dismissedToasts.has(t.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = new Set
        }
    },
    me = new rd,
    sd = (t, e) => {
        let r = e ? .id || ns++;
        return me.addToast({
            title: t,
            ...e,
            id: r
        }), r
    },
    nd = t => t && typeof t == "object" && "ok" in t && typeof t.ok == "boolean" && "status" in t && typeof t.status == "number",
    ad = sd,
    od = () => me.toasts,
    id = () => me.getActiveToasts(),
    ld = Object.assign(ad, {
        success: me.success,
        info: me.info,
        warning: me.warning,
        error: me.error,
        custom: me.custom,
        message: me.message,
        promise: me.promise,
        dismiss: me.dismiss,
        loading: me.loading
    }, {
        getHistory: od,
        getToasts: id
    });

function cd(t, {
    insertAt: e
} = {}) {
    if (typeof document > "u") return;
    let r = document.head || document.getElementsByTagName("head")[0],
        s = document.createElement("style");
    s.type = "text/css", e === "top" && r.firstChild ? r.insertBefore(s, r.firstChild) : r.appendChild(s), s.styleSheet ? s.styleSheet.cssText = t : s.appendChild(document.createTextNode(t))
}
cd(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);

function Jt(t) {
    return t.label !== void 0
}
var dd = 3,
    ud = "32px",
    hd = "16px",
    gn = 4e3,
    fd = 356,
    md = 14,
    pd = 20,
    gd = 200;

function Te(...t) {
    return t.filter(Boolean).join(" ")
}

function yd(t) {
    let [e, r] = t.split("-"), s = [];
    return e && s.push(e), r && s.push(r), s
}
var vd = t => {
    var e, r, s, n, a, i, l, c, d, h, m;
    let {
        invert: g,
        toast: u,
        unstyled: y,
        interacting: f,
        setHeights: v,
        visibleToasts: x,
        heights: b,
        index: w,
        toasts: k,
        expanded: C,
        removeToast: j,
        defaultRichColors: O,
        closeButton: V,
        style: H,
        cancelButtonStyle: fe,
        actionButtonStyle: ne,
        className: I = "",
        descriptionClassName: ve = "",
        duration: A,
        position: M,
        gap: B,
        loadingIcon: re,
        expandByDefault: ue,
        classNames: N,
        icons: ae,
        closeButtonAriaLabel: ie = "Close toast",
        pauseWhenPageIsHidden: L
    } = t, [U, q] = _.useState(null), [he, Oe] = _.useState(null), [G, Tt] = _.useState(!1), [R, St] = _.useState(!1), [Et, Er] = _.useState(!1), [qs, ei] = _.useState(!1), [ti, Fs] = _.useState(!1), [ri, Cr] = _.useState(0), [si, Vs] = _.useState(0), Ct = _.useRef(u.duration || A || gn), Hs = _.useRef(null), He = _.useRef(null), ni = w === 0, ai = w + 1 <= x, be = u.type, st = u.dismissible !== !1, oi = u.className || "", ii = u.descriptionClassName || "", Kt = _.useMemo(() => b.findIndex(P => P.toastId === u.id) || 0, [b, u.id]), li = _.useMemo(() => {
        var P;
        return (P = u.closeButton) != null ? P : V
    }, [u.closeButton, V]), Ks = _.useMemo(() => u.duration || A || gn, [u.duration, A]), Ar = _.useRef(0), nt = _.useRef(0), Ws = _.useRef(0), at = _.useRef(null), [ci, di] = M.split("-"), Gs = _.useMemo(() => b.reduce((P, F, X) => X >= Kt ? P : P + F.height, 0), [b, Kt]), Js = td(), ui = u.invert || g, Nr = be === "loading";
    nt.current = _.useMemo(() => Kt * B + Gs, [Kt, Gs]), _.useEffect(() => {
        Ct.current = Ks
    }, [Ks]), _.useEffect(() => {
        Tt(!0)
    }, []), _.useEffect(() => {
        let P = He.current;
        if (P) {
            let F = P.getBoundingClientRect().height;
            return Vs(F), v(X => [{
                toastId: u.id,
                height: F,
                position: u.position
            }, ...X]), () => v(X => X.filter(_e => _e.toastId !== u.id))
        }
    }, [v, u.id]), _.useLayoutEffect(() => {
        if (!G) return;
        let P = He.current,
            F = P.style.height;
        P.style.height = "auto";
        let X = P.getBoundingClientRect().height;
        P.style.height = F, Vs(X), v(_e => _e.find(ke => ke.toastId === u.id) ? _e.map(ke => ke.toastId === u.id ? { ...ke,
            height: X
        } : ke) : [{
            toastId: u.id,
            height: X,
            position: u.position
        }, ..._e])
    }, [G, u.title, u.description, v, u.id]);
    let Ue = _.useCallback(() => {
        St(!0), Cr(nt.current), v(P => P.filter(F => F.toastId !== u.id)), setTimeout(() => {
            j(u)
        }, gd)
    }, [u, j, v, nt]);
    _.useEffect(() => {
        if (u.promise && be === "loading" || u.duration === 1 / 0 || u.type === "loading") return;
        let P;
        return C || f || L && Js ? (() => {
            if (Ws.current < Ar.current) {
                let F = new Date().getTime() - Ar.current;
                Ct.current = Ct.current - F
            }
            Ws.current = new Date().getTime()
        })() : Ct.current !== 1 / 0 && (Ar.current = new Date().getTime(), P = setTimeout(() => {
            var F;
            (F = u.onAutoClose) == null || F.call(u, u), Ue()
        }, Ct.current)), () => clearTimeout(P)
    }, [C, f, u, be, L, Js, Ue]), _.useEffect(() => {
        u.delete && Ue()
    }, [Ue, u.delete]);

    function hi() {
        var P, F, X;
        return ae != null && ae.loading ? _.createElement("div", {
            className: Te(N ? .loader, (P = u ? .classNames) == null ? void 0 : P.loader, "sonner-loader"),
            "data-visible": be === "loading"
        }, ae.loading) : re ? _.createElement("div", {
            className: Te(N ? .loader, (F = u ? .classNames) == null ? void 0 : F.loader, "sonner-loader"),
            "data-visible": be === "loading"
        }, re) : _.createElement(Jc, {
            className: Te(N ? .loader, (X = u ? .classNames) == null ? void 0 : X.loader),
            visible: be === "loading"
        })
    }
    return _.createElement("li", {
        tabIndex: 0,
        ref: He,
        className: Te(I, oi, N ? .toast, (e = u ? .classNames) == null ? void 0 : e.toast, N ? .default, N ? .[be], (r = u ? .classNames) == null ? void 0 : r[be]),
        "data-sonner-toast": "",
        "data-rich-colors": (s = u.richColors) != null ? s : O,
        "data-styled": !(u.jsx || u.unstyled || y),
        "data-mounted": G,
        "data-promise": !!u.promise,
        "data-swiped": ti,
        "data-removed": R,
        "data-visible": ai,
        "data-y-position": ci,
        "data-x-position": di,
        "data-index": w,
        "data-front": ni,
        "data-swiping": Et,
        "data-dismissible": st,
        "data-type": be,
        "data-invert": ui,
        "data-swipe-out": qs,
        "data-swipe-direction": he,
        "data-expanded": !!(C || ue && G),
        style: {
            "--index": w,
            "--toasts-before": w,
            "--z-index": k.length - w,
            "--offset": `${R?ri:nt.current}px`,
            "--initial-height": ue ? "auto" : `${si}px`,
            ...H,
            ...u.style
        },
        onDragEnd: () => {
            Er(!1), q(null), at.current = null
        },
        onPointerDown: P => {
            Nr || !st || (Hs.current = new Date, Cr(nt.current), P.target.setPointerCapture(P.pointerId), P.target.tagName !== "BUTTON" && (Er(!0), at.current = {
                x: P.clientX,
                y: P.clientY
            }))
        },
        onPointerUp: () => {
            var P, F, X, _e;
            if (qs || !st) return;
            at.current = null;
            let ke = Number(((P = He.current) == null ? void 0 : P.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0),
                ze = Number(((F = He.current) == null ? void 0 : F.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0),
                Ke = new Date().getTime() - ((X = Hs.current) == null ? void 0 : X.getTime()),
                je = U === "x" ? ke : ze,
                Me = Math.abs(je) / Ke;
            if (Math.abs(je) >= pd || Me > .11) {
                Cr(nt.current), (_e = u.onDismiss) == null || _e.call(u, u), Oe(U === "x" ? ke > 0 ? "right" : "left" : ze > 0 ? "down" : "up"), Ue(), ei(!0), Fs(!1);
                return
            }
            Er(!1), q(null)
        },
        onPointerMove: P => {
            var F, X, _e, ke;
            if (!at.current || !st || ((F = window.getSelection()) == null ? void 0 : F.toString().length) > 0) return;
            let ze = P.clientY - at.current.y,
                Ke = P.clientX - at.current.x,
                je = (X = t.swipeDirections) != null ? X : yd(M);
            !U && (Math.abs(Ke) > 1 || Math.abs(ze) > 1) && q(Math.abs(Ke) > Math.abs(ze) ? "x" : "y");
            let Me = {
                x: 0,
                y: 0
            };
            U === "y" ? (je.includes("top") || je.includes("bottom")) && (je.includes("top") && ze < 0 || je.includes("bottom") && ze > 0) && (Me.y = ze) : U === "x" && (je.includes("left") || je.includes("right")) && (je.includes("left") && Ke < 0 || je.includes("right") && Ke > 0) && (Me.x = Ke), (Math.abs(Me.x) > 0 || Math.abs(Me.y) > 0) && Fs(!0), (_e = He.current) == null || _e.style.setProperty("--swipe-amount-x", `${Me.x}px`), (ke = He.current) == null || ke.style.setProperty("--swipe-amount-y", `${Me.y}px`)
        }
    }, li && !u.jsx ? _.createElement("button", {
        "aria-label": ie,
        "data-disabled": Nr,
        "data-close-button": !0,
        onClick: Nr || !st ? () => {} : () => {
            var P;
            Ue(), (P = u.onDismiss) == null || P.call(u, u)
        },
        className: Te(N ? .closeButton, (n = u ? .classNames) == null ? void 0 : n.closeButton)
    }, (a = ae ? .close) != null ? a : ed) : null, u.jsx || p.isValidElement(u.title) ? u.jsx ? u.jsx : typeof u.title == "function" ? u.title() : u.title : _.createElement(_.Fragment, null, be || u.icon || u.promise ? _.createElement("div", {
        "data-icon": "",
        className: Te(N ? .icon, (i = u ? .classNames) == null ? void 0 : i.icon)
    }, u.promise || u.type === "loading" && !u.icon ? u.icon || hi() : null, u.type !== "loading" ? u.icon || ae ? .[be] || Wc(be) : null) : null, _.createElement("div", {
        "data-content": "",
        className: Te(N ? .content, (l = u ? .classNames) == null ? void 0 : l.content)
    }, _.createElement("div", {
        "data-title": "",
        className: Te(N ? .title, (c = u ? .classNames) == null ? void 0 : c.title)
    }, typeof u.title == "function" ? u.title() : u.title), u.description ? _.createElement("div", {
        "data-description": "",
        className: Te(ve, ii, N ? .description, (d = u ? .classNames) == null ? void 0 : d.description)
    }, typeof u.description == "function" ? u.description() : u.description) : null), p.isValidElement(u.cancel) ? u.cancel : u.cancel && Jt(u.cancel) ? _.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: u.cancelButtonStyle || fe,
        onClick: P => {
            var F, X;
            Jt(u.cancel) && st && ((X = (F = u.cancel).onClick) == null || X.call(F, P), Ue())
        },
        className: Te(N ? .cancelButton, (h = u ? .classNames) == null ? void 0 : h.cancelButton)
    }, u.cancel.label) : null, p.isValidElement(u.action) ? u.action : u.action && Jt(u.action) ? _.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: u.actionButtonStyle || ne,
        onClick: P => {
            var F, X;
            Jt(u.action) && ((X = (F = u.action).onClick) == null || X.call(F, P), !P.defaultPrevented && Ue())
        },
        className: Te(N ? .actionButton, (m = u ? .classNames) == null ? void 0 : m.actionButton)
    }, u.action.label) : null))
};

function yn() {
    if (typeof window > "u" || typeof document > "u") return "ltr";
    let t = document.documentElement.getAttribute("dir");
    return t === "auto" || !t ? window.getComputedStyle(document.documentElement).direction : t
}

function bd(t, e) {
    let r = {};
    return [t, e].forEach((s, n) => {
        let a = n === 1,
            i = a ? "--mobile-offset" : "--offset",
            l = a ? hd : ud;

        function c(d) {
            ["top", "right", "bottom", "left"].forEach(h => {
                r[`${i}-${h}`] = typeof d == "number" ? `${d}px` : d
            })
        }
        typeof s == "number" || typeof s == "string" ? c(s) : typeof s == "object" ? ["top", "right", "bottom", "left"].forEach(d => {
            s[d] === void 0 ? r[`${i}-${d}`] = l : r[`${i}-${d}`] = typeof s[d] == "number" ? `${s[d]}px` : s[d]
        }) : c(l)
    }), r
}
var wd = p.forwardRef(function(t, e) {
    let {
        invert: r,
        position: s = "bottom-right",
        hotkey: n = ["altKey", "KeyT"],
        expand: a,
        closeButton: i,
        className: l,
        offset: c,
        mobileOffset: d,
        theme: h = "light",
        richColors: m,
        duration: g,
        style: u,
        visibleToasts: y = dd,
        toastOptions: f,
        dir: v = yn(),
        gap: x = md,
        loadingIcon: b,
        icons: w,
        containerAriaLabel: k = "Notifications",
        pauseWhenPageIsHidden: C
    } = t, [j, O] = _.useState([]), V = _.useMemo(() => Array.from(new Set([s].concat(j.filter(L => L.position).map(L => L.position)))), [j, s]), [H, fe] = _.useState([]), [ne, I] = _.useState(!1), [ve, A] = _.useState(!1), [M, B] = _.useState(h !== "system" ? h : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"), re = _.useRef(null), ue = n.join("+").replace(/Key/g, "").replace(/Digit/g, ""), N = _.useRef(null), ae = _.useRef(!1), ie = _.useCallback(L => {
        O(U => {
            var q;
            return (q = U.find(he => he.id === L.id)) != null && q.delete || me.dismiss(L.id), U.filter(({
                id: he
            }) => he !== L.id)
        })
    }, []);
    return _.useEffect(() => me.subscribe(L => {
        if (L.dismiss) {
            O(U => U.map(q => q.id === L.id ? { ...q,
                delete: !0
            } : q));
            return
        }
        setTimeout(() => {
            Oi.flushSync(() => {
                O(U => {
                    let q = U.findIndex(he => he.id === L.id);
                    return q !== -1 ? [...U.slice(0, q), { ...U[q],
                        ...L
                    }, ...U.slice(q + 1)] : [L, ...U]
                })
            })
        })
    }), []), _.useEffect(() => {
        if (h !== "system") {
            B(h);
            return
        }
        if (h === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? B("dark") : B("light")), typeof window > "u") return;
        let L = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            L.addEventListener("change", ({
                matches: U
            }) => {
                B(U ? "dark" : "light")
            })
        } catch {
            L.addListener(({
                matches: q
            }) => {
                try {
                    B(q ? "dark" : "light")
                } catch (he) {
                    console.error(he)
                }
            })
        }
    }, [h]), _.useEffect(() => {
        j.length <= 1 && I(!1)
    }, [j]), _.useEffect(() => {
        let L = U => {
            var q, he;
            n.every(Oe => U[Oe] || U.code === Oe) && (I(!0), (q = re.current) == null || q.focus()), U.code === "Escape" && (document.activeElement === re.current || (he = re.current) != null && he.contains(document.activeElement)) && I(!1)
        };
        return document.addEventListener("keydown", L), () => document.removeEventListener("keydown", L)
    }, [n]), _.useEffect(() => {
        if (re.current) return () => {
            N.current && (N.current.focus({
                preventScroll: !0
            }), N.current = null, ae.current = !1)
        }
    }, [re.current]), _.createElement("section", {
        ref: e,
        "aria-label": `${k} ${ue}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, V.map((L, U) => {
        var q;
        let [he, Oe] = L.split("-");
        return j.length ? _.createElement("ol", {
            key: L,
            dir: v === "auto" ? yn() : v,
            tabIndex: -1,
            ref: re,
            className: l,
            "data-sonner-toaster": !0,
            "data-theme": M,
            "data-y-position": he,
            "data-lifted": ne && j.length > 1 && !a,
            "data-x-position": Oe,
            style: {
                "--front-toast-height": `${((q=H[0])==null?void 0:q.height)||0}px`,
                "--width": `${fd}px`,
                "--gap": `${x}px`,
                ...u,
                ...bd(c, d)
            },
            onBlur: G => {
                ae.current && !G.currentTarget.contains(G.relatedTarget) && (ae.current = !1, N.current && (N.current.focus({
                    preventScroll: !0
                }), N.current = null))
            },
            onFocus: G => {
                G.target instanceof HTMLElement && G.target.dataset.dismissible === "false" || ae.current || (ae.current = !0, N.current = G.relatedTarget)
            },
            onMouseEnter: () => I(!0),
            onMouseMove: () => I(!0),
            onMouseLeave: () => {
                ve || I(!1)
            },
            onDragEnd: () => I(!1),
            onPointerDown: G => {
                G.target instanceof HTMLElement && G.target.dataset.dismissible === "false" || A(!0)
            },
            onPointerUp: () => A(!1)
        }, j.filter(G => !G.position && U === 0 || G.position === L).map((G, Tt) => {
            var R, St;
            return _.createElement(vd, {
                key: G.id,
                icons: w,
                index: Tt,
                toast: G,
                defaultRichColors: m,
                duration: (R = f ? .duration) != null ? R : g,
                className: f ? .className,
                descriptionClassName: f ? .descriptionClassName,
                invert: r,
                visibleToasts: y,
                closeButton: (St = f ? .closeButton) != null ? St : i,
                interacting: ve,
                position: L,
                style: f ? .style,
                unstyled: f ? .unstyled,
                classNames: f ? .classNames,
                cancelButtonStyle: f ? .cancelButtonStyle,
                actionButtonStyle: f ? .actionButtonStyle,
                removeToast: ie,
                toasts: j.filter(Et => Et.position == G.position),
                heights: H.filter(Et => Et.position == G.position),
                setHeights: fe,
                expandByDefault: a,
                gap: x,
                loadingIcon: b,
                expanded: ne,
                pauseWhenPageIsHidden: C,
                swipeDirections: t.swipeDirections
            })
        })) : null
    }))
});
const xd = ({ ...t
    }) => {
        const {
            theme: e = "system"
        } = Kc();
        return o.jsx(wd, {
            theme: e,
            className: "toaster group",
            toastOptions: {
                classNames: {
                    toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                    description: "group-[.toast]:text-muted-foreground",
                    actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                    cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
                }
            },
            ...t
        })
    },
    _d = bi,
    kd = p.forwardRef(({
        className: t,
        sideOffset: e = 4,
        ...r
    }, s) => o.jsx(Wn, {
        ref: s,
        sideOffset: e,
        className: D("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", t),
        ...r
    }));
kd.displayName = Wn.displayName;

function jd(t, e, r, s) {
    function n(a) {
        return a instanceof r ? a : new r(function(i) {
            i(a)
        })
    }
    return new(r || (r = Promise))(function(a, i) {
        function l(h) {
            try {
                d(s.next(h))
            } catch (m) {
                i(m)
            }
        }

        function c(h) {
            try {
                d(s.throw(h))
            } catch (m) {
                i(m)
            }
        }

        function d(h) {
            h.done ? a(h.value) : n(h.value).then(l, c)
        }
        d((s = s.apply(t, e || [])).next())
    })
}
const Td = t => t ? (...e) => t(...e) : (...e) => fetch(...e);
class As extends Error {
    constructor(e, r = "FunctionsError", s) {
        super(e), this.name = r, this.context = s
    }
}
class Sd extends As {
    constructor(e) {
        super("Failed to send a request to the Edge Function", "FunctionsFetchError", e)
    }
}
class vn extends As {
    constructor(e) {
        super("Relay Error invoking the Edge Function", "FunctionsRelayError", e)
    }
}
class bn extends As {
    constructor(e) {
        super("Edge Function returned a non-2xx status code", "FunctionsHttpError", e)
    }
}
var as;
(function(t) {
    t.Any = "any", t.ApNortheast1 = "ap-northeast-1", t.ApNortheast2 = "ap-northeast-2", t.ApSouth1 = "ap-south-1", t.ApSoutheast1 = "ap-southeast-1", t.ApSoutheast2 = "ap-southeast-2", t.CaCentral1 = "ca-central-1", t.EuCentral1 = "eu-central-1", t.EuWest1 = "eu-west-1", t.EuWest2 = "eu-west-2", t.EuWest3 = "eu-west-3", t.SaEast1 = "sa-east-1", t.UsEast1 = "us-east-1", t.UsWest1 = "us-west-1", t.UsWest2 = "us-west-2"
})(as || (as = {}));
class Ed {
    constructor(e, {
        headers: r = {},
        customFetch: s,
        region: n = as.Any
    } = {}) {
        this.url = e, this.headers = r, this.region = n, this.fetch = Td(s)
    }
    setAuth(e) {
        this.headers.Authorization = `Bearer ${e}`
    }
    invoke(e) {
        return jd(this, arguments, void 0, function*(r, s = {}) {
            var n;
            let a, i;
            try {
                const {
                    headers: l,
                    method: c,
                    body: d,
                    signal: h,
                    timeout: m
                } = s;
                let g = {},
                    {
                        region: u
                    } = s;
                u || (u = this.region);
                const y = new URL(`${this.url}/${r}`);
                u && u !== "any" && (g["x-region"] = u, y.searchParams.set("forceFunctionRegion", u));
                let f;
                d && (l && !Object.prototype.hasOwnProperty.call(l, "Content-Type") || !l) ? typeof Blob < "u" && d instanceof Blob || d instanceof ArrayBuffer ? (g["Content-Type"] = "application/octet-stream", f = d) : typeof d == "string" ? (g["Content-Type"] = "text/plain", f = d) : typeof FormData < "u" && d instanceof FormData ? f = d : (g["Content-Type"] = "application/json", f = JSON.stringify(d)) : d && typeof d != "string" && !(typeof Blob < "u" && d instanceof Blob) && !(d instanceof ArrayBuffer) && !(typeof FormData < "u" && d instanceof FormData) ? f = JSON.stringify(d) : f = d;
                let v = h;
                m && (i = new AbortController, a = setTimeout(() => i.abort(), m), h ? (v = i.signal, h.addEventListener("abort", () => i.abort())) : v = i.signal);
                const x = yield this.fetch(y.toString(), {
                    method: c || "POST",
                    headers: Object.assign(Object.assign(Object.assign({}, g), this.headers), l),
                    body: f,
                    signal: v
                }).catch(C => {
                    throw new Sd(C)
                }), b = x.headers.get("x-relay-error");
                if (b && b === "true") throw new vn(x);
                if (!x.ok) throw new bn(x);
                let w = ((n = x.headers.get("Content-Type")) !== null && n !== void 0 ? n : "text/plain").split(";")[0].trim(),
                    k;
                return w === "application/json" ? k = yield x.json(): w === "application/octet-stream" || w === "application/pdf" ? k = yield x.blob(): w === "text/event-stream" ? k = x : w === "multipart/form-data" ? k = yield x.formData(): k = yield x.text(), {
                    data: k,
                    error: null,
                    response: x
                }
            } catch (l) {
                return {
                    data: null,
                    error: l,
                    response: l instanceof bn || l instanceof vn ? l.context : void 0
                }
            } finally {
                a && clearTimeout(a)
            }
        })
    }
}
var Cd = class extends Error {
        constructor(t) {
            super(t.message), this.name = "PostgrestError", this.details = t.details, this.hint = t.hint, this.code = t.code
        }
    },
    Ad = class {
        constructor(t) {
            var e, r;
            this.shouldThrowOnError = !1, this.method = t.method, this.url = t.url, this.headers = new Headers(t.headers), this.schema = t.schema, this.body = t.body, this.shouldThrowOnError = (e = t.shouldThrowOnError) !== null && e !== void 0 ? e : !1, this.signal = t.signal, this.isMaybeSingle = (r = t.isMaybeSingle) !== null && r !== void 0 ? r : !1, t.fetch ? this.fetch = t.fetch : this.fetch = fetch
        }
        throwOnError() {
            return this.shouldThrowOnError = !0, this
        }
        setHeader(t, e) {
            return this.headers = new Headers(this.headers), this.headers.set(t, e), this
        }
        then(t, e) {
            var r = this;
            this.schema === void 0 || (["GET", "HEAD"].includes(this.method) ? this.headers.set("Accept-Profile", this.schema) : this.headers.set("Content-Profile", this.schema)), this.method !== "GET" && this.method !== "HEAD" && this.headers.set("Content-Type", "application/json");
            const s = this.fetch;
            let n = s(this.url.toString(), {
                method: this.method,
                headers: this.headers,
                body: JSON.stringify(this.body),
                signal: this.signal
            }).then(async a => {
                let i = null,
                    l = null,
                    c = null,
                    d = a.status,
                    h = a.statusText;
                if (a.ok) {
                    var m, g;
                    if (r.method !== "HEAD") {
                        var u;
                        const x = await a.text();
                        x === "" || (r.headers.get("Accept") === "text/csv" || r.headers.get("Accept") && (!((u = r.headers.get("Accept")) === null || u === void 0) && u.includes("application/vnd.pgrst.plan+text")) ? l = x : l = JSON.parse(x))
                    }
                    const f = (m = r.headers.get("Prefer")) === null || m === void 0 ? void 0 : m.match(/count=(exact|planned|estimated)/),
                        v = (g = a.headers.get("content-range")) === null || g === void 0 ? void 0 : g.split("/");
                    f && v && v.length > 1 && (c = parseInt(v[1])), r.isMaybeSingle && r.method === "GET" && Array.isArray(l) && (l.length > 1 ? (i = {
                        code: "PGRST116",
                        details: `Results contain ${l.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                        hint: null,
                        message: "JSON object requested, multiple (or no) rows returned"
                    }, l = null, c = null, d = 406, h = "Not Acceptable") : l.length === 1 ? l = l[0] : l = null)
                } else {
                    var y;
                    const f = await a.text();
                    try {
                        i = JSON.parse(f), Array.isArray(i) && a.status === 404 && (l = [], i = null, d = 200, h = "OK")
                    } catch {
                        a.status === 404 && f === "" ? (d = 204, h = "No Content") : i = {
                            message: f
                        }
                    }
                    if (i && r.isMaybeSingle && (!(i == null || (y = i.details) === null || y === void 0) && y.includes("0 rows")) && (i = null, d = 200, h = "OK"), i && r.shouldThrowOnError) throw new Cd(i)
                }
                return {
                    error: i,
                    data: l,
                    count: c,
                    status: d,
                    statusText: h
                }
            });
            return this.shouldThrowOnError || (n = n.catch(a => {
                var i;
                let l = "";
                const c = a ? .cause;
                if (c) {
                    var d, h, m, g;
                    const y = (d = c ? .message) !== null && d !== void 0 ? d : "",
                        f = (h = c ? .code) !== null && h !== void 0 ? h : "";
                    l = `${(m=a?.name)!==null&&m!==void 0?m:"FetchError"}: ${a?.message}`, l += `

Caused by: ${(g=c?.name)!==null&&g!==void 0?g:"Error"}: ${y}`, f && (l += ` (${f})`), c ? .stack && (l += `
${c.stack}`)
                } else {
                    var u;
                    l = (u = a ? .stack) !== null && u !== void 0 ? u : ""
                }
                return {
                    error: {
                        message: `${(i=a?.name)!==null&&i!==void 0?i:"FetchError"}: ${a?.message}`,
                        details: l,
                        hint: "",
                        code: ""
                    },
                    data: null,
                    count: null,
                    status: 0,
                    statusText: ""
                }
            })), n.then(t, e)
        }
        returns() {
            return this
        }
        overrideTypes() {
            return this
        }
    },
    Nd = class extends Ad {
        select(t) {
            let e = !1;
            const r = (t ? ? "*").split("").map(s => /\s/.test(s) && !e ? "" : (s === '"' && (e = !e), s)).join("");
            return this.url.searchParams.set("select", r), this.headers.append("Prefer", "return=representation"), this
        }
        order(t, {
            ascending: e = !0,
            nullsFirst: r,
            foreignTable: s,
            referencedTable: n = s
        } = {}) {
            const a = n ? `${n}.order` : "order",
                i = this.url.searchParams.get(a);
            return this.url.searchParams.set(a, `${i?`${i},`:""}${t}.${e?"asc":"desc"}${r===void 0?"":r?".nullsfirst":".nullslast"}`), this
        }
        limit(t, {
            foreignTable: e,
            referencedTable: r = e
        } = {}) {
            const s = typeof r > "u" ? "limit" : `${r}.limit`;
            return this.url.searchParams.set(s, `${t}`), this
        }
        range(t, e, {
            foreignTable: r,
            referencedTable: s = r
        } = {}) {
            const n = typeof s > "u" ? "offset" : `${s}.offset`,
                a = typeof s > "u" ? "limit" : `${s}.limit`;
            return this.url.searchParams.set(n, `${t}`), this.url.searchParams.set(a, `${e-t+1}`), this
        }
        abortSignal(t) {
            return this.signal = t, this
        }
        single() {
            return this.headers.set("Accept", "application/vnd.pgrst.object+json"), this
        }
        maybeSingle() {
            return this.method === "GET" ? this.headers.set("Accept", "application/json") : this.headers.set("Accept", "application/vnd.pgrst.object+json"), this.isMaybeSingle = !0, this
        }
        csv() {
            return this.headers.set("Accept", "text/csv"), this
        }
        geojson() {
            return this.headers.set("Accept", "application/geo+json"), this
        }
        explain({
            analyze: t = !1,
            verbose: e = !1,
            settings: r = !1,
            buffers: s = !1,
            wal: n = !1,
            format: a = "text"
        } = {}) {
            var i;
            const l = [t ? "analyze" : null, e ? "verbose" : null, r ? "settings" : null, s ? "buffers" : null, n ? "wal" : null].filter(Boolean).join("|"),
                c = (i = this.headers.get("Accept")) !== null && i !== void 0 ? i : "application/json";
            return this.headers.set("Accept", `application/vnd.pgrst.plan+${a}; for="${c}"; options=${l};`), a === "json" ? this : this
        }
        rollback() {
            return this.headers.append("Prefer", "tx=rollback"), this
        }
        returns() {
            return this
        }
        maxAffected(t) {
            return this.headers.append("Prefer", "handling=strict"), this.headers.append("Prefer", `max-affected=${t}`), this
        }
    };
const wn = new RegExp("[,()]");
var ft = class extends Nd {
        eq(t, e) {
            return this.url.searchParams.append(t, `eq.${e}`), this
        }
        neq(t, e) {
            return this.url.searchParams.append(t, `neq.${e}`), this
        }
        gt(t, e) {
            return this.url.searchParams.append(t, `gt.${e}`), this
        }
        gte(t, e) {
            return this.url.searchParams.append(t, `gte.${e}`), this
        }
        lt(t, e) {
            return this.url.searchParams.append(t, `lt.${e}`), this
        }
        lte(t, e) {
            return this.url.searchParams.append(t, `lte.${e}`), this
        }
        like(t, e) {
            return this.url.searchParams.append(t, `like.${e}`), this
        }
        likeAllOf(t, e) {
            return this.url.searchParams.append(t, `like(all).{${e.join(",")}}`), this
        }
        likeAnyOf(t, e) {
            return this.url.searchParams.append(t, `like(any).{${e.join(",")}}`), this
        }
        ilike(t, e) {
            return this.url.searchParams.append(t, `ilike.${e}`), this
        }
        ilikeAllOf(t, e) {
            return this.url.searchParams.append(t, `ilike(all).{${e.join(",")}}`), this
        }
        ilikeAnyOf(t, e) {
            return this.url.searchParams.append(t, `ilike(any).{${e.join(",")}}`), this
        }
        regexMatch(t, e) {
            return this.url.searchParams.append(t, `match.${e}`), this
        }
        regexIMatch(t, e) {
            return this.url.searchParams.append(t, `imatch.${e}`), this
        }
        is(t, e) {
            return this.url.searchParams.append(t, `is.${e}`), this
        }
        isDistinct(t, e) {
            return this.url.searchParams.append(t, `isdistinct.${e}`), this
        } in (t, e) {
            const r = Array.from(new Set(e)).map(s => typeof s == "string" && wn.test(s) ? `"${s}"` : `${s}`).join(",");
            return this.url.searchParams.append(t, `in.(${r})`), this
        }
        notIn(t, e) {
            const r = Array.from(new Set(e)).map(s => typeof s == "string" && wn.test(s) ? `"${s}"` : `${s}`).join(",");
            return this.url.searchParams.append(t, `not.in.(${r})`), this
        }
        contains(t, e) {
            return typeof e == "string" ? this.url.searchParams.append(t, `cs.${e}`) : Array.isArray(e) ? this.url.searchParams.append(t, `cs.{${e.join(",")}}`) : this.url.searchParams.append(t, `cs.${JSON.stringify(e)}`), this
        }
        containedBy(t, e) {
            return typeof e == "string" ? this.url.searchParams.append(t, `cd.${e}`) : Array.isArray(e) ? this.url.searchParams.append(t, `cd.{${e.join(",")}}`) : this.url.searchParams.append(t, `cd.${JSON.stringify(e)}`), this
        }
        rangeGt(t, e) {
            return this.url.searchParams.append(t, `sr.${e}`), this
        }
        rangeGte(t, e) {
            return this.url.searchParams.append(t, `nxl.${e}`), this
        }
        rangeLt(t, e) {
            return this.url.searchParams.append(t, `sl.${e}`), this
        }
        rangeLte(t, e) {
            return this.url.searchParams.append(t, `nxr.${e}`), this
        }
        rangeAdjacent(t, e) {
            return this.url.searchParams.append(t, `adj.${e}`), this
        }
        overlaps(t, e) {
            return typeof e == "string" ? this.url.searchParams.append(t, `ov.${e}`) : this.url.searchParams.append(t, `ov.{${e.join(",")}}`), this
        }
        textSearch(t, e, {
            config: r,
            type: s
        } = {}) {
            let n = "";
            s === "plain" ? n = "pl" : s === "phrase" ? n = "ph" : s === "websearch" && (n = "w");
            const a = r === void 0 ? "" : `(${r})`;
            return this.url.searchParams.append(t, `${n}fts${a}.${e}`), this
        }
        match(t) {
            return Object.entries(t).forEach(([e, r]) => {
                this.url.searchParams.append(e, `eq.${r}`)
            }), this
        }
        not(t, e, r) {
            return this.url.searchParams.append(t, `not.${e}.${r}`), this
        }
        or(t, {
            foreignTable: e,
            referencedTable: r = e
        } = {}) {
            const s = r ? `${r}.or` : "or";
            return this.url.searchParams.append(s, `(${t})`), this
        }
        filter(t, e, r) {
            return this.url.searchParams.append(t, `${e}.${r}`), this
        }
    },
    Rd = class {
        constructor(t, {
            headers: e = {},
            schema: r,
            fetch: s
        }) {
            this.url = t, this.headers = new Headers(e), this.schema = r, this.fetch = s
        }
        cloneRequestState() {
            return {
                url: new URL(this.url.toString()),
                headers: new Headers(this.headers)
            }
        }
        select(t, e) {
            const {
                head: r = !1,
                count: s
            } = e ? ? {}, n = r ? "HEAD" : "GET";
            let a = !1;
            const i = (t ? ? "*").split("").map(d => /\s/.test(d) && !a ? "" : (d === '"' && (a = !a), d)).join(""),
                {
                    url: l,
                    headers: c
                } = this.cloneRequestState();
            return l.searchParams.set("select", i), s && c.append("Prefer", `count=${s}`), new ft({
                method: n,
                url: l,
                headers: c,
                schema: this.schema,
                fetch: this.fetch
            })
        }
        insert(t, {
            count: e,
            defaultToNull: r = !0
        } = {}) {
            var s;
            const n = "POST",
                {
                    url: a,
                    headers: i
                } = this.cloneRequestState();
            if (e && i.append("Prefer", `count=${e}`), r || i.append("Prefer", "missing=default"), Array.isArray(t)) {
                const l = t.reduce((c, d) => c.concat(Object.keys(d)), []);
                if (l.length > 0) {
                    const c = [...new Set(l)].map(d => `"${d}"`);
                    a.searchParams.set("columns", c.join(","))
                }
            }
            return new ft({
                method: n,
                url: a,
                headers: i,
                schema: this.schema,
                body: t,
                fetch: (s = this.fetch) !== null && s !== void 0 ? s : fetch
            })
        }
        upsert(t, {
            onConflict: e,
            ignoreDuplicates: r = !1,
            count: s,
            defaultToNull: n = !0
        } = {}) {
            var a;
            const i = "POST",
                {
                    url: l,
                    headers: c
                } = this.cloneRequestState();
            if (c.append("Prefer", `resolution=${r?"ignore":"merge"}-duplicates`), e !== void 0 && l.searchParams.set("on_conflict", e), s && c.append("Prefer", `count=${s}`), n || c.append("Prefer", "missing=default"), Array.isArray(t)) {
                const d = t.reduce((h, m) => h.concat(Object.keys(m)), []);
                if (d.length > 0) {
                    const h = [...new Set(d)].map(m => `"${m}"`);
                    l.searchParams.set("columns", h.join(","))
                }
            }
            return new ft({
                method: i,
                url: l,
                headers: c,
                schema: this.schema,
                body: t,
                fetch: (a = this.fetch) !== null && a !== void 0 ? a : fetch
            })
        }
        update(t, {
            count: e
        } = {}) {
            var r;
            const s = "PATCH",
                {
                    url: n,
                    headers: a
                } = this.cloneRequestState();
            return e && a.append("Prefer", `count=${e}`), new ft({
                method: s,
                url: n,
                headers: a,
                schema: this.schema,
                body: t,
                fetch: (r = this.fetch) !== null && r !== void 0 ? r : fetch
            })
        }
        delete({
            count: t
        } = {}) {
            var e;
            const r = "DELETE",
                {
                    url: s,
                    headers: n
                } = this.cloneRequestState();
            return t && n.append("Prefer", `count=${t}`), new ft({
                method: r,
                url: s,
                headers: n,
                schema: this.schema,
                fetch: (e = this.fetch) !== null && e !== void 0 ? e : fetch
            })
        }
    },
    Od = class no {
        constructor(e, {
            headers: r = {},
            schema: s,
            fetch: n
        } = {}) {
            this.url = e, this.headers = new Headers(r), this.schemaName = s, this.fetch = n
        }
        from(e) {
            if (!e || typeof e != "string" || e.trim() === "") throw new Error("Invalid relation name: relation must be a non-empty string.");
            return new Rd(new URL(`${this.url}/${e}`), {
                headers: new Headers(this.headers),
                schema: this.schemaName,
                fetch: this.fetch
            })
        }
        schema(e) {
            return new no(this.url, {
                headers: this.headers,
                schema: e,
                fetch: this.fetch
            })
        }
        rpc(e, r = {}, {
            head: s = !1,
            get: n = !1,
            count: a
        } = {}) {
            var i;
            let l;
            const c = new URL(`${this.url}/rpc/${e}`);
            let d;
            const h = u => u !== null && typeof u == "object" && (!Array.isArray(u) || u.some(h)),
                m = s && Object.values(r).some(h);
            m ? (l = "POST", d = r) : s || n ? (l = s ? "HEAD" : "GET", Object.entries(r).filter(([u, y]) => y !== void 0).map(([u, y]) => [u, Array.isArray(y) ? `{${y.join(",")}}` : `${y}`]).forEach(([u, y]) => {
                c.searchParams.append(u, y)
            })) : (l = "POST", d = r);
            const g = new Headers(this.headers);
            return m ? g.set("Prefer", a ? `count=${a},return=minimal` : "return=minimal") : a && g.set("Prefer", `count=${a}`), new ft({
                method: l,
                url: c,
                headers: g,
                schema: this.schemaName,
                body: d,
                fetch: (i = this.fetch) !== null && i !== void 0 ? i : fetch
            })
        }
    };
class Pd {
    constructor() {}
    static detectEnvironment() {
        var e;
        if (typeof WebSocket < "u") return {
            type: "native",
            constructor: WebSocket
        };
        if (typeof globalThis < "u" && typeof globalThis.WebSocket < "u") return {
            type: "native",
            constructor: globalThis.WebSocket
        };
        if (typeof global < "u" && typeof global.WebSocket < "u") return {
            type: "native",
            constructor: global.WebSocket
        };
        if (typeof globalThis < "u" && typeof globalThis.WebSocketPair < "u" && typeof globalThis.WebSocket > "u") return {
            type: "cloudflare",
            error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
            workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."
        };
        if (typeof globalThis < "u" && globalThis.EdgeRuntime || typeof navigator < "u" && (!((e = navigator.userAgent) === null || e === void 0) && e.includes("Vercel-Edge"))) return {
            type: "unsupported",
            error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
            workaround: "Use serverless functions or a different deployment target for WebSocket functionality."
        };
        const r = globalThis.process;
        if (r) {
            const s = r.versions;
            if (s && s.node) {
                const n = s.node,
                    a = parseInt(n.replace(/^v/, "").split(".")[0]);
                return a >= 22 ? typeof globalThis.WebSocket < "u" ? {
                    type: "native",
                    constructor: globalThis.WebSocket
                } : {
                    type: "unsupported",
                    error: `Node.js ${a} detected but native WebSocket not found.`,
                    workaround: "Provide a WebSocket implementation via the transport option."
                } : {
                    type: "unsupported",
                    error: `Node.js ${a} detected without native WebSocket support.`,
                    workaround: `For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`
                }
            }
        }
        return {
            type: "unsupported",
            error: "Unknown JavaScript runtime without WebSocket support.",
            workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."
        }
    }
    static getWebSocketConstructor() {
        const e = this.detectEnvironment();
        if (e.constructor) return e.constructor;
        let r = e.error || "WebSocket not supported in this environment.";
        throw e.workaround && (r += `

Suggested solution: ${e.workaround}`), new Error(r)
    }
    static createWebSocket(e, r) {
        const s = this.getWebSocketConstructor();
        return new s(e, r)
    }
    static isWebSocketSupported() {
        try {
            const e = this.detectEnvironment();
            return e.type === "native" || e.type === "ws"
        } catch {
            return !1
        }
    }
}
const Id = "2.90.1",
    $d = `realtime-js/${Id}`,
    ao = "1.0.0",
    Dd = "2.0.0",
    xn = ao,
    os = 1e4,
    Ld = 1e3,
    Ud = 100;
var Fe;
(function(t) {
    t[t.connecting = 0] = "connecting", t[t.open = 1] = "open", t[t.closing = 2] = "closing", t[t.closed = 3] = "closed"
})(Fe || (Fe = {}));
var oe;
(function(t) {
    t.closed = "closed", t.errored = "errored", t.joined = "joined", t.joining = "joining", t.leaving = "leaving"
})(oe || (oe = {}));
var Ce;
(function(t) {
    t.close = "phx_close", t.error = "phx_error", t.join = "phx_join", t.reply = "phx_reply", t.leave = "phx_leave", t.access_token = "access_token"
})(Ce || (Ce = {}));
var is;
(function(t) {
    t.websocket = "websocket"
})(is || (is = {}));
var Ye;
(function(t) {
    t.Connecting = "connecting", t.Open = "open", t.Closing = "closing", t.Closed = "closed"
})(Ye || (Ye = {}));
class zd {
    constructor(e) {
        this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = {
            userBroadcastPush: 3,
            userBroadcast: 4
        }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = [], this.allowedMetadataKeys = e ? ? []
    }
    encode(e, r) {
        if (e.event === this.BROADCAST_EVENT && !(e.payload instanceof ArrayBuffer) && typeof e.payload.event == "string") return r(this._binaryEncodeUserBroadcastPush(e));
        let s = [e.join_ref, e.ref, e.topic, e.event, e.payload];
        return r(JSON.stringify(s))
    }
    _binaryEncodeUserBroadcastPush(e) {
        var r;
        return this._isArrayBuffer((r = e.payload) === null || r === void 0 ? void 0 : r.payload) ? this._encodeBinaryUserBroadcastPush(e) : this._encodeJsonUserBroadcastPush(e)
    }
    _encodeBinaryUserBroadcastPush(e) {
        var r, s;
        const n = (s = (r = e.payload) === null || r === void 0 ? void 0 : r.payload) !== null && s !== void 0 ? s : new ArrayBuffer(0);
        return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, n)
    }
    _encodeJsonUserBroadcastPush(e) {
        var r, s;
        const n = (s = (r = e.payload) === null || r === void 0 ? void 0 : r.payload) !== null && s !== void 0 ? s : {},
            i = new TextEncoder().encode(JSON.stringify(n)).buffer;
        return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, i)
    }
    _encodeUserBroadcastPush(e, r, s) {
        var n, a;
        const i = e.topic,
            l = (n = e.ref) !== null && n !== void 0 ? n : "",
            c = (a = e.join_ref) !== null && a !== void 0 ? a : "",
            d = e.payload.event,
            h = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {},
            m = Object.keys(h).length === 0 ? "" : JSON.stringify(h);
        if (c.length > 255) throw new Error(`joinRef length ${c.length} exceeds maximum of 255`);
        if (l.length > 255) throw new Error(`ref length ${l.length} exceeds maximum of 255`);
        if (i.length > 255) throw new Error(`topic length ${i.length} exceeds maximum of 255`);
        if (d.length > 255) throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);
        if (m.length > 255) throw new Error(`metadata length ${m.length} exceeds maximum of 255`);
        const g = this.USER_BROADCAST_PUSH_META_LENGTH + c.length + l.length + i.length + d.length + m.length,
            u = new ArrayBuffer(this.HEADER_LENGTH + g);
        let y = new DataView(u),
            f = 0;
        y.setUint8(f++, this.KINDS.userBroadcastPush), y.setUint8(f++, c.length), y.setUint8(f++, l.length), y.setUint8(f++, i.length), y.setUint8(f++, d.length), y.setUint8(f++, m.length), y.setUint8(f++, r), Array.from(c, x => y.setUint8(f++, x.charCodeAt(0))), Array.from(l, x => y.setUint8(f++, x.charCodeAt(0))), Array.from(i, x => y.setUint8(f++, x.charCodeAt(0))), Array.from(d, x => y.setUint8(f++, x.charCodeAt(0))), Array.from(m, x => y.setUint8(f++, x.charCodeAt(0)));
        var v = new Uint8Array(u.byteLength + s.byteLength);
        return v.set(new Uint8Array(u), 0), v.set(new Uint8Array(s), u.byteLength), v.buffer
    }
    decode(e, r) {
        if (this._isArrayBuffer(e)) {
            let s = this._binaryDecode(e);
            return r(s)
        }
        if (typeof e == "string") {
            const s = JSON.parse(e),
                [n, a, i, l, c] = s;
            return r({
                join_ref: n,
                ref: a,
                topic: i,
                event: l,
                payload: c
            })
        }
        return r({})
    }
    _binaryDecode(e) {
        const r = new DataView(e),
            s = r.getUint8(0),
            n = new TextDecoder;
        switch (s) {
            case this.KINDS.userBroadcast:
                return this._decodeUserBroadcast(e, r, n)
        }
    }
    _decodeUserBroadcast(e, r, s) {
        const n = r.getUint8(1),
            a = r.getUint8(2),
            i = r.getUint8(3),
            l = r.getUint8(4);
        let c = this.HEADER_LENGTH + 4;
        const d = s.decode(e.slice(c, c + n));
        c = c + n;
        const h = s.decode(e.slice(c, c + a));
        c = c + a;
        const m = s.decode(e.slice(c, c + i));
        c = c + i;
        const g = e.slice(c, e.byteLength),
            u = l === this.JSON_ENCODING ? JSON.parse(s.decode(g)) : g,
            y = {
                type: this.BROADCAST_EVENT,
                event: h,
                payload: u
            };
        return i > 0 && (y.meta = JSON.parse(m)), {
            join_ref: null,
            ref: null,
            topic: d,
            event: this.BROADCAST_EVENT,
            payload: y
        }
    }
    _isArrayBuffer(e) {
        var r;
        return e instanceof ArrayBuffer || ((r = e ? .constructor) === null || r === void 0 ? void 0 : r.name) === "ArrayBuffer"
    }
    _pick(e, r) {
        return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([s]) => r.includes(s)))
    }
}
class oo {
    constructor(e, r) {
        this.callback = e, this.timerCalc = r, this.timer = void 0, this.tries = 0, this.callback = e, this.timerCalc = r
    }
    reset() {
        this.tries = 0, clearTimeout(this.timer), this.timer = void 0
    }
    scheduleTimeout() {
        clearTimeout(this.timer), this.timer = setTimeout(() => {
            this.tries = this.tries + 1, this.callback()
        }, this.timerCalc(this.tries + 1))
    }
}
var K;
(function(t) {
    t.abstime = "abstime", t.bool = "bool", t.date = "date", t.daterange = "daterange", t.float4 = "float4", t.float8 = "float8", t.int2 = "int2", t.int4 = "int4", t.int4range = "int4range", t.int8 = "int8", t.int8range = "int8range", t.json = "json", t.jsonb = "jsonb", t.money = "money", t.numeric = "numeric", t.oid = "oid", t.reltime = "reltime", t.text = "text", t.time = "time", t.timestamp = "timestamp", t.timestamptz = "timestamptz", t.timetz = "timetz", t.tsrange = "tsrange", t.tstzrange = "tstzrange"
})(K || (K = {}));
const _n = (t, e, r = {}) => {
        var s;
        const n = (s = r.skipTypes) !== null && s !== void 0 ? s : [];
        return e ? Object.keys(e).reduce((a, i) => (a[i] = Md(i, t, e, n), a), {}) : {}
    },
    Md = (t, e, r, s) => {
        const n = e.find(l => l.name === t),
            a = n ? .type,
            i = r[t];
        return a && !s.includes(a) ? io(a, i) : ls(i)
    },
    io = (t, e) => {
        if (t.charAt(0) === "_") {
            const r = t.slice(1, t.length);
            return Vd(e, r)
        }
        switch (t) {
            case K.bool:
                return Bd(e);
            case K.float4:
            case K.float8:
            case K.int2:
            case K.int4:
            case K.int8:
            case K.numeric:
            case K.oid:
                return qd(e);
            case K.json:
            case K.jsonb:
                return Fd(e);
            case K.timestamp:
                return Hd(e);
            case K.abstime:
            case K.date:
            case K.daterange:
            case K.int4range:
            case K.int8range:
            case K.money:
            case K.reltime:
            case K.text:
            case K.time:
            case K.timestamptz:
            case K.timetz:
            case K.tsrange:
            case K.tstzrange:
                return ls(e);
            default:
                return ls(e)
        }
    },
    ls = t => t,
    Bd = t => {
        switch (t) {
            case "t":
                return !0;
            case "f":
                return !1;
            default:
                return t
        }
    },
    qd = t => {
        if (typeof t == "string") {
            const e = parseFloat(t);
            if (!Number.isNaN(e)) return e
        }
        return t
    },
    Fd = t => {
        if (typeof t == "string") try {
            return JSON.parse(t)
        } catch {
            return t
        }
        return t
    },
    Vd = (t, e) => {
        if (typeof t != "string") return t;
        const r = t.length - 1,
            s = t[r];
        if (t[0] === "{" && s === "}") {
            let a;
            const i = t.slice(1, r);
            try {
                a = JSON.parse("[" + i + "]")
            } catch {
                a = i ? i.split(",") : []
            }
            return a.map(l => io(e, l))
        }
        return t
    },
    Hd = t => typeof t == "string" ? t.replace(" ", "T") : t,
    lo = t => {
        const e = new URL(t);
        return e.protocol = e.protocol.replace(/^ws/i, "http"), e.pathname = e.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), e.pathname === "" || e.pathname === "/" ? e.pathname = "/api/broadcast" : e.pathname = e.pathname + "/api/broadcast", e.href
    };
class Ur {
    constructor(e, r, s = {}, n = os) {
        this.channel = e, this.event = r, this.payload = s, this.timeout = n, this.sent = !1, this.timeoutTimer = void 0, this.ref = "", this.receivedResp = null, this.recHooks = [], this.refEvent = null
    }
    resend(e) {
        this.timeout = e, this._cancelRefEvent(), this.ref = "", this.refEvent = null, this.receivedResp = null, this.sent = !1, this.send()
    }
    send() {
        this._hasReceived("timeout") || (this.startTimeout(), this.sent = !0, this.channel.socket.push({
            topic: this.channel.topic,
            event: this.event,
            payload: this.payload,
            ref: this.ref,
            join_ref: this.channel._joinRef()
        }))
    }
    updatePayload(e) {
        this.payload = Object.assign(Object.assign({}, this.payload), e)
    }
    receive(e, r) {
        var s;
        return this._hasReceived(e) && r((s = this.receivedResp) === null || s === void 0 ? void 0 : s.response), this.recHooks.push({
            status: e,
            callback: r
        }), this
    }
    startTimeout() {
        if (this.timeoutTimer) return;
        this.ref = this.channel.socket._makeRef(), this.refEvent = this.channel._replyEventName(this.ref);
        const e = r => {
            this._cancelRefEvent(), this._cancelTimeout(), this.receivedResp = r, this._matchReceive(r)
        };
        this.channel._on(this.refEvent, {}, e), this.timeoutTimer = setTimeout(() => {
            this.trigger("timeout", {})
        }, this.timeout)
    }
    trigger(e, r) {
        this.refEvent && this.channel._trigger(this.refEvent, {
            status: e,
            response: r
        })
    }
    destroy() {
        this._cancelRefEvent(), this._cancelTimeout()
    }
    _cancelRefEvent() {
        this.refEvent && this.channel._off(this.refEvent, {})
    }
    _cancelTimeout() {
        clearTimeout(this.timeoutTimer), this.timeoutTimer = void 0
    }
    _matchReceive({
        status: e,
        response: r
    }) {
        this.recHooks.filter(s => s.status === e).forEach(s => s.callback(r))
    }
    _hasReceived(e) {
        return this.receivedResp && this.receivedResp.status === e
    }
}
var kn;
(function(t) {
    t.SYNC = "sync", t.JOIN = "join", t.LEAVE = "leave"
})(kn || (kn = {}));
class $t {
    constructor(e, r) {
        this.channel = e, this.state = {}, this.pendingDiffs = [], this.joinRef = null, this.enabled = !1, this.caller = {
            onJoin: () => {},
            onLeave: () => {},
            onSync: () => {}
        };
        const s = r ? .events || {
            state: "presence_state",
            diff: "presence_diff"
        };
        this.channel._on(s.state, {}, n => {
            const {
                onJoin: a,
                onLeave: i,
                onSync: l
            } = this.caller;
            this.joinRef = this.channel._joinRef(), this.state = $t.syncState(this.state, n, a, i), this.pendingDiffs.forEach(c => {
                this.state = $t.syncDiff(this.state, c, a, i)
            }), this.pendingDiffs = [], l()
        }), this.channel._on(s.diff, {}, n => {
            const {
                onJoin: a,
                onLeave: i,
                onSync: l
            } = this.caller;
            this.inPendingSyncState() ? this.pendingDiffs.push(n) : (this.state = $t.syncDiff(this.state, n, a, i), l())
        }), this.onJoin((n, a, i) => {
            this.channel._trigger("presence", {
                event: "join",
                key: n,
                currentPresences: a,
                newPresences: i
            })
        }), this.onLeave((n, a, i) => {
            this.channel._trigger("presence", {
                event: "leave",
                key: n,
                currentPresences: a,
                leftPresences: i
            })
        }), this.onSync(() => {
            this.channel._trigger("presence", {
                event: "sync"
            })
        })
    }
    static syncState(e, r, s, n) {
        const a = this.cloneDeep(e),
            i = this.transformState(r),
            l = {},
            c = {};
        return this.map(a, (d, h) => {
            i[d] || (c[d] = h)
        }), this.map(i, (d, h) => {
            const m = a[d];
            if (m) {
                const g = h.map(v => v.presence_ref),
                    u = m.map(v => v.presence_ref),
                    y = h.filter(v => u.indexOf(v.presence_ref) < 0),
                    f = m.filter(v => g.indexOf(v.presence_ref) < 0);
                y.length > 0 && (l[d] = y), f.length > 0 && (c[d] = f)
            } else l[d] = h
        }), this.syncDiff(a, {
            joins: l,
            leaves: c
        }, s, n)
    }
    static syncDiff(e, r, s, n) {
        const {
            joins: a,
            leaves: i
        } = {
            joins: this.transformState(r.joins),
            leaves: this.transformState(r.leaves)
        };
        return s || (s = () => {}), n || (n = () => {}), this.map(a, (l, c) => {
            var d;
            const h = (d = e[l]) !== null && d !== void 0 ? d : [];
            if (e[l] = this.cloneDeep(c), h.length > 0) {
                const m = e[l].map(u => u.presence_ref),
                    g = h.filter(u => m.indexOf(u.presence_ref) < 0);
                e[l].unshift(...g)
            }
            s(l, h, c)
        }), this.map(i, (l, c) => {
            let d = e[l];
            if (!d) return;
            const h = c.map(m => m.presence_ref);
            d = d.filter(m => h.indexOf(m.presence_ref) < 0), e[l] = d, n(l, d, c), d.length === 0 && delete e[l]
        }), e
    }
    static map(e, r) {
        return Object.getOwnPropertyNames(e).map(s => r(s, e[s]))
    }
    static transformState(e) {
        return e = this.cloneDeep(e), Object.getOwnPropertyNames(e).reduce((r, s) => {
            const n = e[s];
            return "metas" in n ? r[s] = n.metas.map(a => (a.presence_ref = a.phx_ref, delete a.phx_ref, delete a.phx_ref_prev, a)) : r[s] = n, r
        }, {})
    }
    static cloneDeep(e) {
        return JSON.parse(JSON.stringify(e))
    }
    onJoin(e) {
        this.caller.onJoin = e
    }
    onLeave(e) {
        this.caller.onLeave = e
    }
    onSync(e) {
        this.caller.onSync = e
    }
    inPendingSyncState() {
        return !this.joinRef || this.joinRef !== this.channel._joinRef()
    }
}
var jn;
(function(t) {
    t.ALL = "*", t.INSERT = "INSERT", t.UPDATE = "UPDATE", t.DELETE = "DELETE"
})(jn || (jn = {}));
var Dt;
(function(t) {
    t.BROADCAST = "broadcast", t.PRESENCE = "presence", t.POSTGRES_CHANGES = "postgres_changes", t.SYSTEM = "system"
})(Dt || (Dt = {}));
var $e;
(function(t) {
    t.SUBSCRIBED = "SUBSCRIBED", t.TIMED_OUT = "TIMED_OUT", t.CLOSED = "CLOSED", t.CHANNEL_ERROR = "CHANNEL_ERROR"
})($e || ($e = {}));
class bt {
    constructor(e, r = {
        config: {}
    }, s) {
        var n, a;
        if (this.topic = e, this.params = r, this.socket = s, this.bindings = {}, this.state = oe.closed, this.joinedOnce = !1, this.pushBuffer = [], this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({
                broadcast: {
                    ack: !1,
                    self: !1
                },
                presence: {
                    key: "",
                    enabled: !1
                },
                private: !1
            }, r.config), this.timeout = this.socket.timeout, this.joinPush = new Ur(this, Ce.join, this.params, this.timeout), this.rejoinTimer = new oo(() => this._rejoinUntilConnected(), this.socket.reconnectAfterMs), this.joinPush.receive("ok", () => {
                this.state = oe.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach(i => i.send()), this.pushBuffer = []
            }), this._onClose(() => {
                this.rejoinTimer.reset(), this.socket.log("channel", `close ${this.topic} ${this._joinRef()}`), this.state = oe.closed, this.socket._remove(this)
            }), this._onError(i => {
                this._isLeaving() || this._isClosed() || (this.socket.log("channel", `error ${this.topic}`, i), this.state = oe.errored, this.rejoinTimer.scheduleTimeout())
            }), this.joinPush.receive("timeout", () => {
                this._isJoining() && (this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), this.state = oe.errored, this.rejoinTimer.scheduleTimeout())
            }), this.joinPush.receive("error", i => {
                this._isLeaving() || this._isClosed() || (this.socket.log("channel", `error ${this.topic}`, i), this.state = oe.errored, this.rejoinTimer.scheduleTimeout())
            }), this._on(Ce.reply, {}, (i, l) => {
                this._trigger(this._replyEventName(l), i)
            }), this.presence = new $t(this), this.broadcastEndpointURL = lo(this.socket.endPoint), this.private = this.params.config.private || !1, !this.private && (!((a = (n = this.params.config) === null || n === void 0 ? void 0 : n.broadcast) === null || a === void 0) && a.replay)) throw `tried to use replay on public channel '${this.topic}'. It must be a private channel.`
    }
    subscribe(e, r = this.timeout) {
        var s, n, a;
        if (this.socket.isConnected() || this.socket.connect(), this.state == oe.closed) {
            const {
                config: {
                    broadcast: i,
                    presence: l,
                    private: c
                }
            } = this.params, d = (n = (s = this.bindings.postgres_changes) === null || s === void 0 ? void 0 : s.map(u => u.filter)) !== null && n !== void 0 ? n : [], h = !!this.bindings[Dt.PRESENCE] && this.bindings[Dt.PRESENCE].length > 0 || ((a = this.params.config.presence) === null || a === void 0 ? void 0 : a.enabled) === !0, m = {}, g = {
                broadcast: i,
                presence: Object.assign(Object.assign({}, l), {
                    enabled: h
                }),
                postgres_changes: d,
                private: c
            };
            this.socket.accessTokenValue && (m.access_token = this.socket.accessTokenValue), this._onError(u => e ? .($e.CHANNEL_ERROR, u)), this._onClose(() => e ? .($e.CLOSED)), this.updateJoinPayload(Object.assign({
                config: g
            }, m)), this.joinedOnce = !0, this._rejoin(r), this.joinPush.receive("ok", async ({
                postgres_changes: u
            }) => {
                var y;
                if (this.socket._isManualToken() || this.socket.setAuth(), u === void 0) {
                    e ? .($e.SUBSCRIBED);
                    return
                } else {
                    const f = this.bindings.postgres_changes,
                        v = (y = f ? .length) !== null && y !== void 0 ? y : 0,
                        x = [];
                    for (let b = 0; b < v; b++) {
                        const w = f[b],
                            {
                                filter: {
                                    event: k,
                                    schema: C,
                                    table: j,
                                    filter: O
                                }
                            } = w,
                            V = u && u[b];
                        if (V && V.event === k && bt.isFilterValueEqual(V.schema, C) && bt.isFilterValueEqual(V.table, j) && bt.isFilterValueEqual(V.filter, O)) x.push(Object.assign(Object.assign({}, w), {
                            id: V.id
                        }));
                        else {
                            this.unsubscribe(), this.state = oe.errored, e ? .($e.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
                            return
                        }
                    }
                    this.bindings.postgres_changes = x, e && e($e.SUBSCRIBED);
                    return
                }
            }).receive("error", u => {
                this.state = oe.errored, e ? .($e.CHANNEL_ERROR, new Error(JSON.stringify(Object.values(u).join(", ") || "error")))
            }).receive("timeout", () => {
                e ? .($e.TIMED_OUT)
            })
        }
        return this
    }
    presenceState() {
        return this.presence.state
    }
    async track(e, r = {}) {
        return await this.send({
            type: "presence",
            event: "track",
            payload: e
        }, r.timeout || this.timeout)
    }
    async untrack(e = {}) {
        return await this.send({
            type: "presence",
            event: "untrack"
        }, e)
    }
    on(e, r, s) {
        return this.state === oe.joined && e === Dt.PRESENCE && (this.socket.log("channel", `resubscribe to ${this.topic} due to change in presence callbacks on joined channel`), this.unsubscribe().then(async () => await this.subscribe())), this._on(e, r, s)
    }
    async httpSend(e, r, s = {}) {
        var n;
        if (r == null) return Promise.reject("Payload is required for httpSend()");
        const a = {
            apikey: this.socket.apiKey ? this.socket.apiKey : "",
            "Content-Type": "application/json"
        };
        this.socket.accessTokenValue && (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
        const i = {
                method: "POST",
                headers: a,
                body: JSON.stringify({
                    messages: [{
                        topic: this.subTopic,
                        event: e,
                        payload: r,
                        private: this.private
                    }]
                })
            },
            l = await this._fetchWithTimeout(this.broadcastEndpointURL, i, (n = s.timeout) !== null && n !== void 0 ? n : this.timeout);
        if (l.status === 202) return {
            success: !0
        };
        let c = l.statusText;
        try {
            const d = await l.json();
            c = d.error || d.message || c
        } catch {}
        return Promise.reject(new Error(c))
    }
    async send(e, r = {}) {
        var s, n;
        if (!this._canPush() && e.type === "broadcast") {
            console.warn("Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.");
            const {
                event: a,
                payload: i
            } = e, l = {
                apikey: this.socket.apiKey ? this.socket.apiKey : "",
                "Content-Type": "application/json"
            };
            this.socket.accessTokenValue && (l.Authorization = `Bearer ${this.socket.accessTokenValue}`);
            const c = {
                method: "POST",
                headers: l,
                body: JSON.stringify({
                    messages: [{
                        topic: this.subTopic,
                        event: a,
                        payload: i,
                        private: this.private
                    }]
                })
            };
            try {
                const d = await this._fetchWithTimeout(this.broadcastEndpointURL, c, (s = r.timeout) !== null && s !== void 0 ? s : this.timeout);
                return await ((n = d.body) === null || n === void 0 ? void 0 : n.cancel()), d.ok ? "ok" : "error"
            } catch (d) {
                return d.name === "AbortError" ? "timed out" : "error"
            }
        } else return new Promise(a => {
            var i, l, c;
            const d = this._push(e.type, e, r.timeout || this.timeout);
            e.type === "broadcast" && !(!((c = (l = (i = this.params) === null || i === void 0 ? void 0 : i.config) === null || l === void 0 ? void 0 : l.broadcast) === null || c === void 0) && c.ack) && a("ok"), d.receive("ok", () => a("ok")), d.receive("error", () => a("error")), d.receive("timeout", () => a("timed out"))
        })
    }
    updateJoinPayload(e) {
        this.joinPush.updatePayload(e)
    }
    unsubscribe(e = this.timeout) {
        this.state = oe.leaving;
        const r = () => {
            this.socket.log("channel", `leave ${this.topic}`), this._trigger(Ce.close, "leave", this._joinRef())
        };
        this.joinPush.destroy();
        let s = null;
        return new Promise(n => {
            s = new Ur(this, Ce.leave, {}, e), s.receive("ok", () => {
                r(), n("ok")
            }).receive("timeout", () => {
                r(), n("timed out")
            }).receive("error", () => {
                n("error")
            }), s.send(), this._canPush() || s.trigger("ok", {})
        }).finally(() => {
            s ? .destroy()
        })
    }
    teardown() {
        this.pushBuffer.forEach(e => e.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = oe.closed, this.bindings = {}
    }
    async _fetchWithTimeout(e, r, s) {
        const n = new AbortController,
            a = setTimeout(() => n.abort(), s),
            i = await this.socket.fetch(e, Object.assign(Object.assign({}, r), {
                signal: n.signal
            }));
        return clearTimeout(a), i
    }
    _push(e, r, s = this.timeout) {
        if (!this.joinedOnce) throw `tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;
        let n = new Ur(this, e, r, s);
        return this._canPush() ? n.send() : this._addToPushBuffer(n), n
    }
    _addToPushBuffer(e) {
        if (e.startTimeout(), this.pushBuffer.push(e), this.pushBuffer.length > Ud) {
            const r = this.pushBuffer.shift();
            r && (r.destroy(), this.socket.log("channel", `discarded push due to buffer overflow: ${r.event}`, r.payload))
        }
    }
    _onMessage(e, r, s) {
        return r
    }
    _isMember(e) {
        return this.topic === e
    }
    _joinRef() {
        return this.joinPush.ref
    }
    _trigger(e, r, s) {
        var n, a;
        const i = e.toLocaleLowerCase(),
            {
                close: l,
                error: c,
                leave: d,
                join: h
            } = Ce;
        if (s && [l, c, d, h].indexOf(i) >= 0 && s !== this._joinRef()) return;
        let g = this._onMessage(i, r, s);
        if (r && !g) throw "channel onMessage callbacks must return the payload, modified or unmodified";
        ["insert", "update", "delete"].includes(i) ? (n = this.bindings.postgres_changes) === null || n === void 0 || n.filter(u => {
            var y, f, v;
            return ((y = u.filter) === null || y === void 0 ? void 0 : y.event) === "*" || ((v = (f = u.filter) === null || f === void 0 ? void 0 : f.event) === null || v === void 0 ? void 0 : v.toLocaleLowerCase()) === i
        }).map(u => u.callback(g, s)) : (a = this.bindings[i]) === null || a === void 0 || a.filter(u => {
            var y, f, v, x, b, w, k, C;
            if (["broadcast", "presence", "postgres_changes"].includes(i))
                if ("id" in u) {
                    const j = u.id,
                        O = (y = u.filter) === null || y === void 0 ? void 0 : y.event;
                    return j && ((f = r.ids) === null || f === void 0 ? void 0 : f.includes(j)) && (O === "*" || O ? .toLocaleLowerCase() === ((v = r.data) === null || v === void 0 ? void 0 : v.type.toLocaleLowerCase())) && (!(!((x = u.filter) === null || x === void 0) && x.table) || u.filter.table === ((b = r.data) === null || b === void 0 ? void 0 : b.table))
                } else {
                    const j = (k = (w = u ? .filter) === null || w === void 0 ? void 0 : w.event) === null || k === void 0 ? void 0 : k.toLocaleLowerCase();
                    return j === "*" || j === ((C = r ? .event) === null || C === void 0 ? void 0 : C.toLocaleLowerCase())
                }
            else return u.type.toLocaleLowerCase() === i
        }).map(u => {
            if (typeof g == "object" && "ids" in g) {
                const y = g.data,
                    {
                        schema: f,
                        table: v,
                        commit_timestamp: x,
                        type: b,
                        errors: w
                    } = y;
                g = Object.assign(Object.assign({}, {
                    schema: f,
                    table: v,
                    commit_timestamp: x,
                    eventType: b,
                    new: {},
                    old: {},
                    errors: w
                }), this._getPayloadRecords(y))
            }
            u.callback(g, s)
        })
    }
    _isClosed() {
        return this.state === oe.closed
    }
    _isJoined() {
        return this.state === oe.joined
    }
    _isJoining() {
        return this.state === oe.joining
    }
    _isLeaving() {
        return this.state === oe.leaving
    }
    _replyEventName(e) {
        return `chan_reply_${e}`
    }
    _on(e, r, s) {
        const n = e.toLocaleLowerCase(),
            a = {
                type: n,
                filter: r,
                callback: s
            };
        return this.bindings[n] ? this.bindings[n].push(a) : this.bindings[n] = [a], this
    }
    _off(e, r) {
        const s = e.toLocaleLowerCase();
        return this.bindings[s] && (this.bindings[s] = this.bindings[s].filter(n => {
            var a;
            return !(((a = n.type) === null || a === void 0 ? void 0 : a.toLocaleLowerCase()) === s && bt.isEqual(n.filter, r))
        })), this
    }
    static isEqual(e, r) {
        if (Object.keys(e).length !== Object.keys(r).length) return !1;
        for (const s in e)
            if (e[s] !== r[s]) return !1;
        return !0
    }
    static isFilterValueEqual(e, r) {
        return (e ? ? void 0) === (r ? ? void 0)
    }
    _rejoinUntilConnected() {
        this.rejoinTimer.scheduleTimeout(), this.socket.isConnected() && this._rejoin()
    }
    _onClose(e) {
        this._on(Ce.close, {}, e)
    }
    _onError(e) {
        this._on(Ce.error, {}, r => e(r))
    }
    _canPush() {
        return this.socket.isConnected() && this._isJoined()
    }
    _rejoin(e = this.timeout) {
        this._isLeaving() || (this.socket._leaveOpenTopic(this.topic), this.state = oe.joining, this.joinPush.resend(e))
    }
    _getPayloadRecords(e) {
        const r = {
            new: {},
            old: {}
        };
        return (e.type === "INSERT" || e.type === "UPDATE") && (r.new = _n(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (r.old = _n(e.columns, e.old_record)), r
    }
}
const zr = () => {},
    Yt = {
        HEARTBEAT_INTERVAL: 25e3,
        RECONNECT_DELAY: 10,
        HEARTBEAT_TIMEOUT_FALLBACK: 100
    },
    Kd = [1e3, 2e3, 5e3, 1e4],
    Wd = 1e4,
    Gd = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class Jd {
    constructor(e, r) {
        var s;
        if (this.accessTokenValue = null, this.apiKey = null, this._manuallySetToken = !1, this.channels = new Array, this.endPoint = "", this.httpEndpoint = "", this.headers = {}, this.params = {}, this.timeout = os, this.transport = null, this.heartbeatIntervalMs = Yt.HEARTBEAT_INTERVAL, this.heartbeatTimer = void 0, this.pendingHeartbeatRef = null, this.heartbeatCallback = zr, this.ref = 0, this.reconnectTimer = null, this.vsn = xn, this.logger = zr, this.conn = null, this.sendBuffer = [], this.serializer = new zd, this.stateChangeCallbacks = {
                open: [],
                close: [],
                error: [],
                message: []
            }, this.accessToken = null, this._connectionState = "disconnected", this._wasManualDisconnect = !1, this._authPromise = null, this._heartbeatSentAt = null, this._resolveFetch = n => n ? (...a) => n(...a) : (...a) => fetch(...a), !(!((s = r ? .params) === null || s === void 0) && s.apikey)) throw new Error("API key is required to connect to Realtime");
        this.apiKey = r.params.apikey, this.endPoint = `${e}/${is.websocket}`, this.httpEndpoint = lo(e), this._initializeOptions(r), this._setupReconnectionTimer(), this.fetch = this._resolveFetch(r ? .fetch)
    }
    connect() {
        if (!(this.isConnecting() || this.isDisconnecting() || this.conn !== null && this.isConnected())) {
            if (this._setConnectionState("connecting"), this.accessToken && !this._authPromise && this._setAuthSafely("connect"), this.transport) this.conn = new this.transport(this.endpointURL());
            else try {
                this.conn = Pd.createWebSocket(this.endpointURL())
            } catch (e) {
                this._setConnectionState("disconnected");
                const r = e.message;
                throw r.includes("Node.js") ? new Error(`${r}

To use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`) : new Error(`WebSocket not available: ${r}`)
            }
            this._setupConnectionHandlers()
        }
    }
    endpointURL() {
        return this._appendParams(this.endPoint, Object.assign({}, this.params, {
            vsn: this.vsn
        }))
    }
    disconnect(e, r) {
        if (!this.isDisconnecting())
            if (this._setConnectionState("disconnecting", !0), this.conn) {
                const s = setTimeout(() => {
                    this._setConnectionState("disconnected")
                }, 100);
                this.conn.onclose = () => {
                    clearTimeout(s), this._setConnectionState("disconnected")
                }, typeof this.conn.close == "function" && (e ? this.conn.close(e, r ? ? "") : this.conn.close()), this._teardownConnection()
            } else this._setConnectionState("disconnected")
    }
    getChannels() {
        return this.channels
    }
    async removeChannel(e) {
        const r = await e.unsubscribe();
        return this.channels.length === 0 && this.disconnect(), r
    }
    async removeAllChannels() {
        const e = await Promise.all(this.channels.map(r => r.unsubscribe()));
        return this.channels = [], this.disconnect(), e
    }
    log(e, r, s) {
        this.logger(e, r, s)
    }
    connectionState() {
        switch (this.conn && this.conn.readyState) {
            case Fe.connecting:
                return Ye.Connecting;
            case Fe.open:
                return Ye.Open;
            case Fe.closing:
                return Ye.Closing;
            default:
                return Ye.Closed
        }
    }
    isConnected() {
        return this.connectionState() === Ye.Open
    }
    isConnecting() {
        return this._connectionState === "connecting"
    }
    isDisconnecting() {
        return this._connectionState === "disconnecting"
    }
    channel(e, r = {
        config: {}
    }) {
        const s = `realtime:${e}`,
            n = this.getChannels().find(a => a.topic === s);
        if (n) return n; {
            const a = new bt(`realtime:${e}`, r, this);
            return this.channels.push(a), a
        }
    }
    push(e) {
        const {
            topic: r,
            event: s,
            payload: n,
            ref: a
        } = e, i = () => {
            this.encode(e, l => {
                var c;
                (c = this.conn) === null || c === void 0 || c.send(l)
            })
        };
        this.log("push", `${r} ${s} (${a})`, n), this.isConnected() ? i() : this.sendBuffer.push(i)
    }
    async setAuth(e = null) {
        this._authPromise = this._performAuth(e);
        try {
            await this._authPromise
        } finally {
            this._authPromise = null
        }
    }
    _isManualToken() {
        return this._manuallySetToken
    }
    async sendHeartbeat() {
        var e;
        if (!this.isConnected()) {
            try {
                this.heartbeatCallback("disconnected")
            } catch (r) {
                this.log("error", "error in heartbeat callback", r)
            }
            return
        }
        if (this.pendingHeartbeatRef) {
            this.pendingHeartbeatRef = null, this._heartbeatSentAt = null, this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
            try {
                this.heartbeatCallback("timeout")
            } catch (r) {
                this.log("error", "error in heartbeat callback", r)
            }
            this._wasManualDisconnect = !1, (e = this.conn) === null || e === void 0 || e.close(Ld, "heartbeat timeout"), setTimeout(() => {
                var r;
                this.isConnected() || (r = this.reconnectTimer) === null || r === void 0 || r.scheduleTimeout()
            }, Yt.HEARTBEAT_TIMEOUT_FALLBACK);
            return
        }
        this._heartbeatSentAt = Date.now(), this.pendingHeartbeatRef = this._makeRef(), this.push({
            topic: "phoenix",
            event: "heartbeat",
            payload: {},
            ref: this.pendingHeartbeatRef
        });
        try {
            this.heartbeatCallback("sent")
        } catch (r) {
            this.log("error", "error in heartbeat callback", r)
        }
        this._setAuthSafely("heartbeat")
    }
    onHeartbeat(e) {
        this.heartbeatCallback = e
    }
    flushSendBuffer() {
        this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach(e => e()), this.sendBuffer = [])
    }
    _makeRef() {
        let e = this.ref + 1;
        return e === this.ref ? this.ref = 0 : this.ref = e, this.ref.toString()
    }
    _leaveOpenTopic(e) {
        let r = this.channels.find(s => s.topic === e && (s._isJoined() || s._isJoining()));
        r && (this.log("transport", `leaving duplicate topic "${e}"`), r.unsubscribe())
    }
    _remove(e) {
        this.channels = this.channels.filter(r => r.topic !== e.topic)
    }
    _onConnMessage(e) {
        this.decode(e.data, r => {
            if (r.topic === "phoenix" && r.event === "phx_reply" && r.ref && r.ref === this.pendingHeartbeatRef) {
                const d = this._heartbeatSentAt ? Date.now() - this._heartbeatSentAt : void 0;
                try {
                    this.heartbeatCallback(r.payload.status === "ok" ? "ok" : "error", d)
                } catch (h) {
                    this.log("error", "error in heartbeat callback", h)
                }
                this._heartbeatSentAt = null, this.pendingHeartbeatRef = null
            }
            const {
                topic: s,
                event: n,
                payload: a,
                ref: i
            } = r, l = i ? `(${i})` : "", c = a.status || "";
            this.log("receive", `${c} ${s} ${n} ${l}`.trim(), a), this.channels.filter(d => d._isMember(s)).forEach(d => d._trigger(n, a, i)), this._triggerStateCallbacks("message", r)
        })
    }
    _clearTimer(e) {
        var r;
        e === "heartbeat" && this.heartbeatTimer ? (clearInterval(this.heartbeatTimer), this.heartbeatTimer = void 0) : e === "reconnect" && ((r = this.reconnectTimer) === null || r === void 0 || r.reset())
    }
    _clearAllTimers() {
        this._clearTimer("heartbeat"), this._clearTimer("reconnect")
    }
    _setupConnectionHandlers() {
        this.conn && ("binaryType" in this.conn && (this.conn.binaryType = "arraybuffer"), this.conn.onopen = () => this._onConnOpen(), this.conn.onerror = e => this._onConnError(e), this.conn.onmessage = e => this._onConnMessage(e), this.conn.onclose = e => this._onConnClose(e), this.conn.readyState === Fe.open && this._onConnOpen())
    }
    _teardownConnection() {
        if (this.conn) {
            if (this.conn.readyState === Fe.open || this.conn.readyState === Fe.connecting) try {
                this.conn.close()
            } catch (e) {
                this.log("error", "Error closing connection", e)
            }
            this.conn.onopen = null, this.conn.onerror = null, this.conn.onmessage = null, this.conn.onclose = null, this.conn = null
        }
        this._clearAllTimers(), this._terminateWorker(), this.channels.forEach(e => e.teardown())
    }
    _onConnOpen() {
        this._setConnectionState("connected"), this.log("transport", `connected to ${this.endpointURL()}`), (this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())).then(() => {
            this.flushSendBuffer()
        }).catch(r => {
            this.log("error", "error waiting for auth on connect", r), this.flushSendBuffer()
        }), this._clearTimer("reconnect"), this.worker ? this.workerRef || this._startWorkerHeartbeat() : this._startHeartbeat(), this._triggerStateCallbacks("open")
    }
    _startHeartbeat() {
        this.heartbeatTimer && clearInterval(this.heartbeatTimer), this.heartbeatTimer = setInterval(() => this.sendHeartbeat(), this.heartbeatIntervalMs)
    }
    _startWorkerHeartbeat() {
        this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
        const e = this._workerObjectUrl(this.workerUrl);
        this.workerRef = new Worker(e), this.workerRef.onerror = r => {
            this.log("worker", "worker error", r.message), this._terminateWorker()
        }, this.workerRef.onmessage = r => {
            r.data.event === "keepAlive" && this.sendHeartbeat()
        }, this.workerRef.postMessage({
            event: "start",
            interval: this.heartbeatIntervalMs
        })
    }
    _terminateWorker() {
        this.workerRef && (this.log("worker", "terminating worker"), this.workerRef.terminate(), this.workerRef = void 0)
    }
    _onConnClose(e) {
        var r;
        this._setConnectionState("disconnected"), this.log("transport", "close", e), this._triggerChanError(), this._clearTimer("heartbeat"), this._wasManualDisconnect || (r = this.reconnectTimer) === null || r === void 0 || r.scheduleTimeout(), this._triggerStateCallbacks("close", e)
    }
    _onConnError(e) {
        this._setConnectionState("disconnected"), this.log("transport", `${e}`), this._triggerChanError(), this._triggerStateCallbacks("error", e)
    }
    _triggerChanError() {
        this.channels.forEach(e => e._trigger(Ce.error))
    }
    _appendParams(e, r) {
        if (Object.keys(r).length === 0) return e;
        const s = e.match(/\?/) ? "&" : "?",
            n = new URLSearchParams(r);
        return `${e}${s}${n}`
    }
    _workerObjectUrl(e) {
        let r;
        if (e) r = e;
        else {
            const s = new Blob([Gd], {
                type: "application/javascript"
            });
            r = URL.createObjectURL(s)
        }
        return r
    }
    _setConnectionState(e, r = !1) {
        this._connectionState = e, e === "connecting" ? this._wasManualDisconnect = !1 : e === "disconnecting" && (this._wasManualDisconnect = r)
    }
    async _performAuth(e = null) {
        let r, s = !1;
        if (e) r = e, s = !0;
        else if (this.accessToken) try {
            r = await this.accessToken()
        } catch (n) {
            this.log("error", "Error fetching access token from callback", n), r = this.accessTokenValue
        } else r = this.accessTokenValue;
        s ? this._manuallySetToken = !0 : this.accessToken && (this._manuallySetToken = !1), this.accessTokenValue != r && (this.accessTokenValue = r, this.channels.forEach(n => {
            const a = {
                access_token: r,
                version: $d
            };
            r && n.updateJoinPayload(a), n.joinedOnce && n._isJoined() && n._push(Ce.access_token, {
                access_token: r
            })
        }))
    }
    async _waitForAuthIfNeeded() {
        this._authPromise && await this._authPromise
    }
    _setAuthSafely(e = "general") {
        this._isManualToken() || this.setAuth().catch(r => {
            this.log("error", `Error setting auth in ${e}`, r)
        })
    }
    _triggerStateCallbacks(e, r) {
        try {
            this.stateChangeCallbacks[e].forEach(s => {
                try {
                    s(r)
                } catch (n) {
                    this.log("error", `error in ${e} callback`, n)
                }
            })
        } catch (s) {
            this.log("error", `error triggering ${e} callbacks`, s)
        }
    }
    _setupReconnectionTimer() {
        this.reconnectTimer = new oo(async () => {
            setTimeout(async () => {
                await this._waitForAuthIfNeeded(), this.isConnected() || this.connect()
            }, Yt.RECONNECT_DELAY)
        }, this.reconnectAfterMs)
    }
    _initializeOptions(e) {
        var r, s, n, a, i, l, c, d, h, m, g, u;
        switch (this.transport = (r = e ? .transport) !== null && r !== void 0 ? r : null, this.timeout = (s = e ? .timeout) !== null && s !== void 0 ? s : os, this.heartbeatIntervalMs = (n = e ? .heartbeatIntervalMs) !== null && n !== void 0 ? n : Yt.HEARTBEAT_INTERVAL, this.worker = (a = e ? .worker) !== null && a !== void 0 ? a : !1, this.accessToken = (i = e ? .accessToken) !== null && i !== void 0 ? i : null, this.heartbeatCallback = (l = e ? .heartbeatCallback) !== null && l !== void 0 ? l : zr, this.vsn = (c = e ? .vsn) !== null && c !== void 0 ? c : xn, e ? .params && (this.params = e.params), e ? .logger && (this.logger = e.logger), (e ? .logLevel || e ? .log_level) && (this.logLevel = e.logLevel || e.log_level, this.params = Object.assign(Object.assign({}, this.params), {
            log_level: this.logLevel
        })), this.reconnectAfterMs = (d = e ? .reconnectAfterMs) !== null && d !== void 0 ? d : y => Kd[y - 1] || Wd, this.vsn) {
            case ao:
                this.encode = (h = e ? .encode) !== null && h !== void 0 ? h : (y, f) => f(JSON.stringify(y)), this.decode = (m = e ? .decode) !== null && m !== void 0 ? m : (y, f) => f(JSON.parse(y));
                break;
            case Dd:
                this.encode = (g = e ? .encode) !== null && g !== void 0 ? g : this.serializer.encode.bind(this.serializer), this.decode = (u = e ? .decode) !== null && u !== void 0 ? u : this.serializer.decode.bind(this.serializer);
                break;
            default:
                throw new Error(`Unsupported serializer version: ${this.vsn}`)
        }
        if (this.worker) {
            if (typeof window < "u" && !window.Worker) throw new Error("Web Worker is not supported");
            this.workerUrl = e ? .workerUrl
        }
    }
}
var Ut = class extends Error {
    constructor(t, e) {
        super(t), this.name = "IcebergError", this.status = e.status, this.icebergType = e.icebergType, this.icebergCode = e.icebergCode, this.details = e.details, this.isCommitStateUnknown = e.icebergType === "CommitStateUnknownException" || [500, 502, 504].includes(e.status) && e.icebergType ? .includes("CommitState") === !0
    }
    isNotFound() {
        return this.status === 404
    }
    isConflict() {
        return this.status === 409
    }
    isAuthenticationTimeout() {
        return this.status === 419
    }
};

function Yd(t, e, r) {
    const s = new URL(e, t);
    if (r)
        for (const [n, a] of Object.entries(r)) a !== void 0 && s.searchParams.set(n, a);
    return s.toString()
}
async function Qd(t) {
    return !t || t.type === "none" ? {} : t.type === "bearer" ? {
        Authorization: `Bearer ${t.token}`
    } : t.type === "header" ? {
        [t.name]: t.value
    } : t.type === "custom" ? await t.getHeaders() : {}
}

function Xd(t) {
    const e = t.fetchImpl ? ? globalThis.fetch;
    return {
        async request({
            method: r,
            path: s,
            query: n,
            body: a,
            headers: i
        }) {
            const l = Yd(t.baseUrl, s, n),
                c = await Qd(t.auth),
                d = await e(l, {
                    method: r,
                    headers: { ...a ? {
                            "Content-Type": "application/json"
                        } : {},
                        ...c,
                        ...i
                    },
                    body: a ? JSON.stringify(a) : void 0
                }),
                h = await d.text(),
                m = (d.headers.get("content-type") || "").includes("application/json"),
                g = m && h ? JSON.parse(h) : h;
            if (!d.ok) {
                const u = m ? g : void 0,
                    y = u ? .error;
                throw new Ut(y ? .message ? ? `Request failed with status ${d.status}`, {
                    status: d.status,
                    icebergType: y ? .type,
                    icebergCode: y ? .code,
                    details: u
                })
            }
            return {
                status: d.status,
                headers: d.headers,
                data: g
            }
        }
    }
}

function Qt(t) {
    return t.join("")
}
var Zd = class {
    constructor(t, e = "") {
        this.client = t, this.prefix = e
    }
    async listNamespaces(t) {
        const e = t ? {
            parent: Qt(t.namespace)
        } : void 0;
        return (await this.client.request({
            method: "GET",
            path: `${this.prefix}/namespaces`,
            query: e
        })).data.namespaces.map(s => ({
            namespace: s
        }))
    }
    async createNamespace(t, e) {
        const r = {
            namespace: t.namespace,
            properties: e ? .properties
        };
        return (await this.client.request({
            method: "POST",
            path: `${this.prefix}/namespaces`,
            body: r
        })).data
    }
    async dropNamespace(t) {
        await this.client.request({
            method: "DELETE",
            path: `${this.prefix}/namespaces/${Qt(t.namespace)}`
        })
    }
    async loadNamespaceMetadata(t) {
        return {
            properties: (await this.client.request({
                method: "GET",
                path: `${this.prefix}/namespaces/${Qt(t.namespace)}`
            })).data.properties
        }
    }
    async namespaceExists(t) {
        try {
            return await this.client.request({
                method: "HEAD",
                path: `${this.prefix}/namespaces/${Qt(t.namespace)}`
            }), !0
        } catch (e) {
            if (e instanceof Ut && e.status === 404) return !1;
            throw e
        }
    }
    async createNamespaceIfNotExists(t, e) {
        try {
            return await this.createNamespace(t, e)
        } catch (r) {
            if (r instanceof Ut && r.status === 409) return;
            throw r
        }
    }
};

function it(t) {
    return t.join("")
}
var eu = class {
        constructor(t, e = "", r) {
            this.client = t, this.prefix = e, this.accessDelegation = r
        }
        async listTables(t) {
            return (await this.client.request({
                method: "GET",
                path: `${this.prefix}/namespaces/${it(t.namespace)}/tables`
            })).data.identifiers
        }
        async createTable(t, e) {
            const r = {};
            return this.accessDelegation && (r["X-Iceberg-Access-Delegation"] = this.accessDelegation), (await this.client.request({
                method: "POST",
                path: `${this.prefix}/namespaces/${it(t.namespace)}/tables`,
                body: e,
                headers: r
            })).data.metadata
        }
        async updateTable(t, e) {
            const r = await this.client.request({
                method: "POST",
                path: `${this.prefix}/namespaces/${it(t.namespace)}/tables/${t.name}`,
                body: e
            });
            return {
                "metadata-location": r.data["metadata-location"],
                metadata: r.data.metadata
            }
        }
        async dropTable(t, e) {
            await this.client.request({
                method: "DELETE",
                path: `${this.prefix}/namespaces/${it(t.namespace)}/tables/${t.name}`,
                query: {
                    purgeRequested: String(e ? .purge ? ? !1)
                }
            })
        }
        async loadTable(t) {
            const e = {};
            return this.accessDelegation && (e["X-Iceberg-Access-Delegation"] = this.accessDelegation), (await this.client.request({
                method: "GET",
                path: `${this.prefix}/namespaces/${it(t.namespace)}/tables/${t.name}`,
                headers: e
            })).data.metadata
        }
        async tableExists(t) {
            const e = {};
            this.accessDelegation && (e["X-Iceberg-Access-Delegation"] = this.accessDelegation);
            try {
                return await this.client.request({
                    method: "HEAD",
                    path: `${this.prefix}/namespaces/${it(t.namespace)}/tables/${t.name}`,
                    headers: e
                }), !0
            } catch (r) {
                if (r instanceof Ut && r.status === 404) return !1;
                throw r
            }
        }
        async createTableIfNotExists(t, e) {
            try {
                return await this.createTable(t, e)
            } catch (r) {
                if (r instanceof Ut && r.status === 409) return await this.loadTable({
                    namespace: t.namespace,
                    name: e.name
                });
                throw r
            }
        }
    },
    tu = class {
        constructor(t) {
            let e = "v1";
            t.catalogName && (e += `/${t.catalogName}`);
            const r = t.baseUrl.endsWith("/") ? t.baseUrl : `${t.baseUrl}/`;
            this.client = Xd({
                baseUrl: r,
                auth: t.auth,
                fetchImpl: t.fetch
            }), this.accessDelegation = t.accessDelegation ? .join(","), this.namespaceOps = new Zd(this.client, e), this.tableOps = new eu(this.client, e, this.accessDelegation)
        }
        async listNamespaces(t) {
            return this.namespaceOps.listNamespaces(t)
        }
        async createNamespace(t, e) {
            return this.namespaceOps.createNamespace(t, e)
        }
        async dropNamespace(t) {
            await this.namespaceOps.dropNamespace(t)
        }
        async loadNamespaceMetadata(t) {
            return this.namespaceOps.loadNamespaceMetadata(t)
        }
        async listTables(t) {
            return this.tableOps.listTables(t)
        }
        async createTable(t, e) {
            return this.tableOps.createTable(t, e)
        }
        async updateTable(t, e) {
            return this.tableOps.updateTable(t, e)
        }
        async dropTable(t, e) {
            await this.tableOps.dropTable(t, e)
        }
        async loadTable(t) {
            return this.tableOps.loadTable(t)
        }
        async namespaceExists(t) {
            return this.namespaceOps.namespaceExists(t)
        }
        async tableExists(t) {
            return this.tableOps.tableExists(t)
        }
        async createNamespaceIfNotExists(t, e) {
            return this.namespaceOps.createNamespaceIfNotExists(t, e)
        }
        async createTableIfNotExists(t, e) {
            return this.tableOps.createTableIfNotExists(t, e)
        }
    },
    wr = class extends Error {
        constructor(t) {
            super(t), this.__isStorageError = !0, this.name = "StorageError"
        }
    };

function ee(t) {
    return typeof t == "object" && t !== null && "__isStorageError" in t
}
var ru = class extends wr {
        constructor(t, e, r) {
            super(t), this.name = "StorageApiError", this.status = e, this.statusCode = r
        }
        toJSON() {
            return {
                name: this.name,
                message: this.message,
                status: this.status,
                statusCode: this.statusCode
            }
        }
    },
    cs = class extends wr {
        constructor(t, e) {
            super(t), this.name = "StorageUnknownError", this.originalError = e
        }
    };
const Ns = t => t ? (...e) => t(...e) : (...e) => fetch(...e),
    su = () => Response,
    ds = t => {
        if (Array.isArray(t)) return t.map(r => ds(r));
        if (typeof t == "function" || t !== Object(t)) return t;
        const e = {};
        return Object.entries(t).forEach(([r, s]) => {
            const n = r.replace(/([-_][a-z])/gi, a => a.toUpperCase().replace(/[-_]/g, ""));
            e[n] = ds(s)
        }), e
    },
    nu = t => {
        if (typeof t != "object" || t === null) return !1;
        const e = Object.getPrototypeOf(t);
        return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in t) && !(Symbol.iterator in t)
    },
    au = t => !t || typeof t != "string" || t.length === 0 || t.length > 100 || t.trim() !== t || t.includes("/") || t.includes("\\") ? !1 : /^[\w!.\*'() &$@=;:+,?-]+$/.test(t);

function zt(t) {
    "@babel/helpers - typeof";
    return zt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    }, zt(t)
}

function ou(t, e) {
    if (zt(t) != "object" || !t) return t;
    var r = t[Symbol.toPrimitive];
    if (r !== void 0) {
        var s = r.call(t, e || "default");
        if (zt(s) != "object") return s;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (e === "string" ? String : Number)(t)
}

function iu(t) {
    var e = ou(t, "string");
    return zt(e) == "symbol" ? e : e + ""
}

function lu(t, e, r) {
    return (e = iu(e)) in t ? Object.defineProperty(t, e, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : t[e] = r, t
}

function Tn(t, e) {
    var r = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(t);
        e && (s = s.filter(function(n) {
            return Object.getOwnPropertyDescriptor(t, n).enumerable
        })), r.push.apply(r, s)
    }
    return r
}

function E(t) {
    for (var e = 1; e < arguments.length; e++) {
        var r = arguments[e] != null ? arguments[e] : {};
        e % 2 ? Tn(Object(r), !0).forEach(function(s) {
            lu(t, s, r[s])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : Tn(Object(r)).forEach(function(s) {
            Object.defineProperty(t, s, Object.getOwnPropertyDescriptor(r, s))
        })
    }
    return t
}
const Mr = t => {
        var e;
        return t.msg || t.message || t.error_description || (typeof t.error == "string" ? t.error : (e = t.error) === null || e === void 0 ? void 0 : e.message) || JSON.stringify(t)
    },
    cu = async (t, e, r) => {
        t instanceof await su() && !r ? .noResolveJson ? t.json().then(s => {
            const n = t.status || 500,
                a = s ? .statusCode || n + "";
            e(new ru(Mr(s), n, a))
        }).catch(s => {
            e(new cs(Mr(s), s))
        }) : e(new cs(Mr(t), t))
    },
    du = (t, e, r, s) => {
        const n = {
            method: t,
            headers: e ? .headers || {}
        };
        return t === "GET" || !s ? n : (nu(s) ? (n.headers = E({
            "Content-Type": "application/json"
        }, e ? .headers), n.body = JSON.stringify(s)) : n.body = s, e ? .duplex && (n.duplex = e.duplex), E(E({}, n), r))
    };
async function Ht(t, e, r, s, n, a) {
    return new Promise((i, l) => {
        t(r, du(e, s, n, a)).then(c => {
            if (!c.ok) throw c;
            return s ? .noResolveJson ? c : c.json()
        }).then(c => i(c)).catch(c => cu(c, l, s))
    })
}
async function Mt(t, e, r, s) {
    return Ht(t, "GET", e, r, s)
}
async function Ee(t, e, r, s, n) {
    return Ht(t, "POST", e, s, n, r)
}
async function us(t, e, r, s, n) {
    return Ht(t, "PUT", e, s, n, r)
}
async function uu(t, e, r, s) {
    return Ht(t, "HEAD", e, E(E({}, r), {}, {
        noResolveJson: !0
    }), s)
}
async function Rs(t, e, r, s, n) {
    return Ht(t, "DELETE", e, s, n, r)
}
var hu = class {
    constructor(t, e) {
        this.downloadFn = t, this.shouldThrowOnError = e
    }
    then(t, e) {
        return this.execute().then(t, e)
    }
    async execute() {
        var t = this;
        try {
            return {
                data: (await t.downloadFn()).body,
                error: null
            }
        } catch (e) {
            if (t.shouldThrowOnError) throw e;
            if (ee(e)) return {
                data: null,
                error: e
            };
            throw e
        }
    }
};
let co;
co = Symbol.toStringTag;
var fu = class {
    constructor(t, e) {
        this.downloadFn = t, this.shouldThrowOnError = e, this[co] = "BlobDownloadBuilder", this.promise = null
    }
    asStream() {
        return new hu(this.downloadFn, this.shouldThrowOnError)
    }
    then(t, e) {
        return this.getPromise().then(t, e)
    } catch (t) {
        return this.getPromise().catch(t)
    } finally(t) {
        return this.getPromise().finally(t)
    }
    getPromise() {
        return this.promise || (this.promise = this.execute()), this.promise
    }
    async execute() {
        var t = this;
        try {
            return {
                data: await (await t.downloadFn()).blob(),
                error: null
            }
        } catch (e) {
            if (t.shouldThrowOnError) throw e;
            if (ee(e)) return {
                data: null,
                error: e
            };
            throw e
        }
    }
};
const mu = {
        limit: 100,
        offset: 0,
        sortBy: {
            column: "name",
            order: "asc"
        }
    },
    Sn = {
        cacheControl: "3600",
        contentType: "text/plain;charset=UTF-8",
        upsert: !1
    };
var pu = class {
    constructor(t, e = {}, r, s) {
        this.shouldThrowOnError = !1, this.url = t, this.headers = e, this.bucketId = r, this.fetch = Ns(s)
    }
    throwOnError() {
        return this.shouldThrowOnError = !0, this
    }
    async uploadOrUpdate(t, e, r, s) {
        var n = this;
        try {
            let a;
            const i = E(E({}, Sn), s);
            let l = E(E({}, n.headers), t === "POST" && {
                "x-upsert": String(i.upsert)
            });
            const c = i.metadata;
            typeof Blob < "u" && r instanceof Blob ? (a = new FormData, a.append("cacheControl", i.cacheControl), c && a.append("metadata", n.encodeMetadata(c)), a.append("", r)) : typeof FormData < "u" && r instanceof FormData ? (a = r, a.has("cacheControl") || a.append("cacheControl", i.cacheControl), c && !a.has("metadata") && a.append("metadata", n.encodeMetadata(c))) : (a = r, l["cache-control"] = `max-age=${i.cacheControl}`, l["content-type"] = i.contentType, c && (l["x-metadata"] = n.toBase64(n.encodeMetadata(c))), (typeof ReadableStream < "u" && a instanceof ReadableStream || a && typeof a == "object" && "pipe" in a && typeof a.pipe == "function") && !i.duplex && (i.duplex = "half")), s ? .headers && (l = E(E({}, l), s.headers));
            const d = n._removeEmptyFolders(e),
                h = n._getFinalPath(d),
                m = await (t == "PUT" ? us : Ee)(n.fetch, `${n.url}/object/${h}`, a, E({
                    headers: l
                }, i ? .duplex ? {
                    duplex: i.duplex
                } : {}));
            return {
                data: {
                    path: d,
                    id: m.Id,
                    fullPath: m.Key
                },
                error: null
            }
        } catch (a) {
            if (n.shouldThrowOnError) throw a;
            if (ee(a)) return {
                data: null,
                error: a
            };
            throw a
        }
    }
    async upload(t, e, r) {
        return this.uploadOrUpdate("POST", t, e, r)
    }
    async uploadToSignedUrl(t, e, r, s) {
        var n = this;
        const a = n._removeEmptyFolders(t),
            i = n._getFinalPath(a),
            l = new URL(n.url + `/object/upload/sign/${i}`);
        l.searchParams.set("token", e);
        try {
            let c;
            const d = E({
                    upsert: Sn.upsert
                }, s),
                h = E(E({}, n.headers), {
                    "x-upsert": String(d.upsert)
                });
            return typeof Blob < "u" && r instanceof Blob ? (c = new FormData, c.append("cacheControl", d.cacheControl), c.append("", r)) : typeof FormData < "u" && r instanceof FormData ? (c = r, c.append("cacheControl", d.cacheControl)) : (c = r, h["cache-control"] = `max-age=${d.cacheControl}`, h["content-type"] = d.contentType), {
                data: {
                    path: a,
                    fullPath: (await us(n.fetch, l.toString(), c, {
                        headers: h
                    })).Key
                },
                error: null
            }
        } catch (c) {
            if (n.shouldThrowOnError) throw c;
            if (ee(c)) return {
                data: null,
                error: c
            };
            throw c
        }
    }
    async createSignedUploadUrl(t, e) {
        var r = this;
        try {
            let s = r._getFinalPath(t);
            const n = E({}, r.headers);
            e ? .upsert && (n["x-upsert"] = "true");
            const a = await Ee(r.fetch, `${r.url}/object/upload/sign/${s}`, {}, {
                    headers: n
                }),
                i = new URL(r.url + a.url),
                l = i.searchParams.get("token");
            if (!l) throw new wr("No token returned by API");
            return {
                data: {
                    signedUrl: i.toString(),
                    path: t,
                    token: l
                },
                error: null
            }
        } catch (s) {
            if (r.shouldThrowOnError) throw s;
            if (ee(s)) return {
                data: null,
                error: s
            };
            throw s
        }
    }
    async update(t, e, r) {
        return this.uploadOrUpdate("PUT", t, e, r)
    }
    async move(t, e, r) {
        var s = this;
        try {
            return {
                data: await Ee(s.fetch, `${s.url}/object/move`, {
                    bucketId: s.bucketId,
                    sourceKey: t,
                    destinationKey: e,
                    destinationBucket: r ? .destinationBucket
                }, {
                    headers: s.headers
                }),
                error: null
            }
        } catch (n) {
            if (s.shouldThrowOnError) throw n;
            if (ee(n)) return {
                data: null,
                error: n
            };
            throw n
        }
    }
    async copy(t, e, r) {
        var s = this;
        try {
            return {
                data: {
                    path: (await Ee(s.fetch, `${s.url}/object/copy`, {
                        bucketId: s.bucketId,
                        sourceKey: t,
                        destinationKey: e,
                        destinationBucket: r ? .destinationBucket
                    }, {
                        headers: s.headers
                    })).Key
                },
                error: null
            }
        } catch (n) {
            if (s.shouldThrowOnError) throw n;
            if (ee(n)) return {
                data: null,
                error: n
            };
            throw n
        }
    }
    async createSignedUrl(t, e, r) {
        var s = this;
        try {
            let n = s._getFinalPath(t),
                a = await Ee(s.fetch, `${s.url}/object/sign/${n}`, E({
                    expiresIn: e
                }, r ? .transform ? {
                    transform: r.transform
                } : {}), {
                    headers: s.headers
                });
            const i = r ? .download ? `&download=${r.download===!0?"":r.download}` : "";
            return a = {
                signedUrl: encodeURI(`${s.url}${a.signedURL}${i}`)
            }, {
                data: a,
                error: null
            }
        } catch (n) {
            if (s.shouldThrowOnError) throw n;
            if (ee(n)) return {
                data: null,
                error: n
            };
            throw n
        }
    }
    async createSignedUrls(t, e, r) {
        var s = this;
        try {
            const n = await Ee(s.fetch, `${s.url}/object/sign/${s.bucketId}`, {
                    expiresIn: e,
                    paths: t
                }, {
                    headers: s.headers
                }),
                a = r ? .download ? `&download=${r.download===!0?"":r.download}` : "";
            return {
                data: n.map(i => E(E({}, i), {}, {
                    signedUrl: i.signedURL ? encodeURI(`${s.url}${i.signedURL}${a}`) : null
                })),
                error: null
            }
        } catch (n) {
            if (s.shouldThrowOnError) throw n;
            if (ee(n)) return {
                data: null,
                error: n
            };
            throw n
        }
    }
    download(t, e) {
        const r = typeof e ? .transform < "u" ? "render/image/authenticated" : "object",
            s = this.transformOptsToQueryString(e ? .transform || {}),
            n = s ? `?${s}` : "",
            a = this._getFinalPath(t),
            i = () => Mt(this.fetch, `${this.url}/${r}/${a}${n}`, {
                headers: this.headers,
                noResolveJson: !0
            });
        return new fu(i, this.shouldThrowOnError)
    }
    async info(t) {
        var e = this;
        const r = e._getFinalPath(t);
        try {
            return {
                data: ds(await Mt(e.fetch, `${e.url}/object/info/${r}`, {
                    headers: e.headers
                })),
                error: null
            }
        } catch (s) {
            if (e.shouldThrowOnError) throw s;
            if (ee(s)) return {
                data: null,
                error: s
            };
            throw s
        }
    }
    async exists(t) {
        var e = this;
        const r = e._getFinalPath(t);
        try {
            return await uu(e.fetch, `${e.url}/object/${r}`, {
                headers: e.headers
            }), {
                data: !0,
                error: null
            }
        } catch (s) {
            if (e.shouldThrowOnError) throw s;
            if (ee(s) && s instanceof cs) {
                const n = s.originalError;
                if ([400, 404].includes(n ? .status)) return {
                    data: !1,
                    error: s
                }
            }
            throw s
        }
    }
    getPublicUrl(t, e) {
        const r = this._getFinalPath(t),
            s = [],
            n = e ? .download ? `download=${e.download===!0?"":e.download}` : "";
        n !== "" && s.push(n);
        const a = typeof e ? .transform < "u" ? "render/image" : "object",
            i = this.transformOptsToQueryString(e ? .transform || {});
        i !== "" && s.push(i);
        let l = s.join("&");
        return l !== "" && (l = `?${l}`), {
            data: {
                publicUrl: encodeURI(`${this.url}/${a}/public/${r}${l}`)
            }
        }
    }
    async remove(t) {
        var e = this;
        try {
            return {
                data: await Rs(e.fetch, `${e.url}/object/${e.bucketId}`, {
                    prefixes: t
                }, {
                    headers: e.headers
                }),
                error: null
            }
        } catch (r) {
            if (e.shouldThrowOnError) throw r;
            if (ee(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
    async list(t, e, r) {
        var s = this;
        try {
            const n = E(E(E({}, mu), e), {}, {
                prefix: t || ""
            });
            return {
                data: await Ee(s.fetch, `${s.url}/object/list/${s.bucketId}`, n, {
                    headers: s.headers
                }, r),
                error: null
            }
        } catch (n) {
            if (s.shouldThrowOnError) throw n;
            if (ee(n)) return {
                data: null,
                error: n
            };
            throw n
        }
    }
    async listV2(t, e) {
        var r = this;
        try {
            const s = E({}, t);
            return {
                data: await Ee(r.fetch, `${r.url}/object/list-v2/${r.bucketId}`, s, {
                    headers: r.headers
                }, e),
                error: null
            }
        } catch (s) {
            if (r.shouldThrowOnError) throw s;
            if (ee(s)) return {
                data: null,
                error: s
            };
            throw s
        }
    }
    encodeMetadata(t) {
        return JSON.stringify(t)
    }
    toBase64(t) {
        return typeof Buffer < "u" ? Buffer.from(t).toString("base64") : btoa(t)
    }
    _getFinalPath(t) {
        return `${this.bucketId}/${t.replace(/^\/+/,"")}`
    }
    _removeEmptyFolders(t) {
        return t.replace(/^\/|\/$/g, "").replace(/\/+/g, "/")
    }
    transformOptsToQueryString(t) {
        const e = [];
        return t.width && e.push(`width=${t.width}`), t.height && e.push(`height=${t.height}`), t.resize && e.push(`resize=${t.resize}`), t.format && e.push(`format=${t.format}`), t.quality && e.push(`quality=${t.quality}`), e.join("&")
    }
};
const uo = "2.90.1",
    ho = {
        "X-Client-Info": `storage-js/${uo}`
    };
var gu = class {
        constructor(t, e = {}, r, s) {
            this.shouldThrowOnError = !1;
            const n = new URL(t);
            s ? .useNewHostname && /supabase\.(co|in|red)$/.test(n.hostname) && !n.hostname.includes("storage.supabase.") && (n.hostname = n.hostname.replace("supabase.", "storage.supabase.")), this.url = n.href.replace(/\/$/, ""), this.headers = E(E({}, ho), e), this.fetch = Ns(r)
        }
        throwOnError() {
            return this.shouldThrowOnError = !0, this
        }
        async listBuckets(t) {
            var e = this;
            try {
                const r = e.listBucketOptionsToQueryString(t);
                return {
                    data: await Mt(e.fetch, `${e.url}/bucket${r}`, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async getBucket(t) {
            var e = this;
            try {
                return {
                    data: await Mt(e.fetch, `${e.url}/bucket/${t}`, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async createBucket(t, e = {
            public: !1
        }) {
            var r = this;
            try {
                return {
                    data: await Ee(r.fetch, `${r.url}/bucket`, {
                        id: t,
                        name: t,
                        type: e.type,
                        public: e.public,
                        file_size_limit: e.fileSizeLimit,
                        allowed_mime_types: e.allowedMimeTypes
                    }, {
                        headers: r.headers
                    }),
                    error: null
                }
            } catch (s) {
                if (r.shouldThrowOnError) throw s;
                if (ee(s)) return {
                    data: null,
                    error: s
                };
                throw s
            }
        }
        async updateBucket(t, e) {
            var r = this;
            try {
                return {
                    data: await us(r.fetch, `${r.url}/bucket/${t}`, {
                        id: t,
                        name: t,
                        public: e.public,
                        file_size_limit: e.fileSizeLimit,
                        allowed_mime_types: e.allowedMimeTypes
                    }, {
                        headers: r.headers
                    }),
                    error: null
                }
            } catch (s) {
                if (r.shouldThrowOnError) throw s;
                if (ee(s)) return {
                    data: null,
                    error: s
                };
                throw s
            }
        }
        async emptyBucket(t) {
            var e = this;
            try {
                return {
                    data: await Ee(e.fetch, `${e.url}/bucket/${t}/empty`, {}, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async deleteBucket(t) {
            var e = this;
            try {
                return {
                    data: await Rs(e.fetch, `${e.url}/bucket/${t}`, {}, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        listBucketOptionsToQueryString(t) {
            const e = {};
            return t && ("limit" in t && (e.limit = String(t.limit)), "offset" in t && (e.offset = String(t.offset)), t.search && (e.search = t.search), t.sortColumn && (e.sortColumn = t.sortColumn), t.sortOrder && (e.sortOrder = t.sortOrder)), Object.keys(e).length > 0 ? "?" + new URLSearchParams(e).toString() : ""
        }
    },
    yu = class {
        constructor(t, e = {}, r) {
            this.shouldThrowOnError = !1, this.url = t.replace(/\/$/, ""), this.headers = E(E({}, ho), e), this.fetch = Ns(r)
        }
        throwOnError() {
            return this.shouldThrowOnError = !0, this
        }
        async createBucket(t) {
            var e = this;
            try {
                return {
                    data: await Ee(e.fetch, `${e.url}/bucket`, {
                        name: t
                    }, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async listBuckets(t) {
            var e = this;
            try {
                const r = new URLSearchParams;
                t ? .limit !== void 0 && r.set("limit", t.limit.toString()), t ? .offset !== void 0 && r.set("offset", t.offset.toString()), t ? .sortColumn && r.set("sortColumn", t.sortColumn), t ? .sortOrder && r.set("sortOrder", t.sortOrder), t ? .search && r.set("search", t.search);
                const s = r.toString(),
                    n = s ? `${e.url}/bucket?${s}` : `${e.url}/bucket`;
                return {
                    data: await Mt(e.fetch, n, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async deleteBucket(t) {
            var e = this;
            try {
                return {
                    data: await Rs(e.fetch, `${e.url}/bucket/${t}`, {}, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ee(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        from(t) {
            var e = this;
            if (!au(t)) throw new wr("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");
            const r = new tu({
                    baseUrl: this.url,
                    catalogName: t,
                    auth: {
                        type: "custom",
                        getHeaders: async () => e.headers
                    },
                    fetch: this.fetch
                }),
                s = this.shouldThrowOnError;
            return new Proxy(r, {
                get(n, a) {
                    const i = n[a];
                    return typeof i != "function" ? i : async (...l) => {
                        try {
                            return {
                                data: await i.apply(n, l),
                                error: null
                            }
                        } catch (c) {
                            if (s) throw c;
                            return {
                                data: null,
                                error: c
                            }
                        }
                    }
                }
            })
        }
    };
const Os = {
    "X-Client-Info": `storage-js/${uo}`,
    "Content-Type": "application/json"
};
var fo = class extends Error {
    constructor(t) {
        super(t), this.__isStorageVectorsError = !0, this.name = "StorageVectorsError"
    }
};

function ge(t) {
    return typeof t == "object" && t !== null && "__isStorageVectorsError" in t
}
var Br = class extends fo {
        constructor(t, e, r) {
            super(t), this.name = "StorageVectorsApiError", this.status = e, this.statusCode = r
        }
        toJSON() {
            return {
                name: this.name,
                message: this.message,
                status: this.status,
                statusCode: this.statusCode
            }
        }
    },
    vu = class extends fo {
        constructor(t, e) {
            super(t), this.name = "StorageVectorsUnknownError", this.originalError = e
        }
    };
const Ps = t => t ? (...e) => t(...e) : (...e) => fetch(...e),
    bu = t => {
        if (typeof t != "object" || t === null) return !1;
        const e = Object.getPrototypeOf(t);
        return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in t) && !(Symbol.iterator in t)
    },
    En = t => t.msg || t.message || t.error_description || t.error || JSON.stringify(t),
    wu = async (t, e, r) => {
        if (t && typeof t == "object" && "status" in t && "ok" in t && typeof t.status == "number" && !r ? .noResolveJson) {
            const s = t.status || 500,
                n = t;
            if (typeof n.json == "function") n.json().then(a => {
                const i = a ? .statusCode || a ? .code || s + "";
                e(new Br(En(a), s, i))
            }).catch(() => {
                const a = s + "";
                e(new Br(n.statusText || `HTTP ${s} error`, s, a))
            });
            else {
                const a = s + "";
                e(new Br(n.statusText || `HTTP ${s} error`, s, a))
            }
        } else e(new vu(En(t), t))
    },
    xu = (t, e, r, s) => {
        const n = {
            method: t,
            headers: e ? .headers || {}
        };
        return s ? (bu(s) ? (n.headers = E({
            "Content-Type": "application/json"
        }, e ? .headers), n.body = JSON.stringify(s)) : n.body = s, E(E({}, n), r)) : n
    };
async function _u(t, e, r, s, n, a) {
    return new Promise((i, l) => {
        t(r, xu(e, s, n, a)).then(c => {
            if (!c.ok) throw c;
            if (s ? .noResolveJson) return c;
            const d = c.headers.get("content-type");
            return !d || !d.includes("application/json") ? {} : c.json()
        }).then(c => i(c)).catch(c => wu(c, l, s))
    })
}
async function ye(t, e, r, s, n) {
    return _u(t, "POST", e, s, n, r)
}
var ku = class {
        constructor(t, e = {}, r) {
            this.shouldThrowOnError = !1, this.url = t.replace(/\/$/, ""), this.headers = E(E({}, Os), e), this.fetch = Ps(r)
        }
        throwOnError() {
            return this.shouldThrowOnError = !0, this
        }
        async createIndex(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/CreateIndex`, t, {
                        headers: e.headers
                    }) || {},
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async getIndex(t, e) {
            var r = this;
            try {
                return {
                    data: await ye(r.fetch, `${r.url}/GetIndex`, {
                        vectorBucketName: t,
                        indexName: e
                    }, {
                        headers: r.headers
                    }),
                    error: null
                }
            } catch (s) {
                if (r.shouldThrowOnError) throw s;
                if (ge(s)) return {
                    data: null,
                    error: s
                };
                throw s
            }
        }
        async listIndexes(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/ListIndexes`, t, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async deleteIndex(t, e) {
            var r = this;
            try {
                return {
                    data: await ye(r.fetch, `${r.url}/DeleteIndex`, {
                        vectorBucketName: t,
                        indexName: e
                    }, {
                        headers: r.headers
                    }) || {},
                    error: null
                }
            } catch (s) {
                if (r.shouldThrowOnError) throw s;
                if (ge(s)) return {
                    data: null,
                    error: s
                };
                throw s
            }
        }
    },
    ju = class {
        constructor(t, e = {}, r) {
            this.shouldThrowOnError = !1, this.url = t.replace(/\/$/, ""), this.headers = E(E({}, Os), e), this.fetch = Ps(r)
        }
        throwOnError() {
            return this.shouldThrowOnError = !0, this
        }
        async putVectors(t) {
            var e = this;
            try {
                if (t.vectors.length < 1 || t.vectors.length > 500) throw new Error("Vector batch size must be between 1 and 500 items");
                return {
                    data: await ye(e.fetch, `${e.url}/PutVectors`, t, {
                        headers: e.headers
                    }) || {},
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async getVectors(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/GetVectors`, t, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async listVectors(t) {
            var e = this;
            try {
                if (t.segmentCount !== void 0) {
                    if (t.segmentCount < 1 || t.segmentCount > 16) throw new Error("segmentCount must be between 1 and 16");
                    if (t.segmentIndex !== void 0 && (t.segmentIndex < 0 || t.segmentIndex >= t.segmentCount)) throw new Error(`segmentIndex must be between 0 and ${t.segmentCount-1}`)
                }
                return {
                    data: await ye(e.fetch, `${e.url}/ListVectors`, t, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async queryVectors(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/QueryVectors`, t, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async deleteVectors(t) {
            var e = this;
            try {
                if (t.keys.length < 1 || t.keys.length > 500) throw new Error("Keys batch size must be between 1 and 500 items");
                return {
                    data: await ye(e.fetch, `${e.url}/DeleteVectors`, t, {
                        headers: e.headers
                    }) || {},
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
    },
    Tu = class {
        constructor(t, e = {}, r) {
            this.shouldThrowOnError = !1, this.url = t.replace(/\/$/, ""), this.headers = E(E({}, Os), e), this.fetch = Ps(r)
        }
        throwOnError() {
            return this.shouldThrowOnError = !0, this
        }
        async createBucket(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/CreateVectorBucket`, {
                        vectorBucketName: t
                    }, {
                        headers: e.headers
                    }) || {},
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async getBucket(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/GetVectorBucket`, {
                        vectorBucketName: t
                    }, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async listBuckets(t = {}) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/ListVectorBuckets`, t, {
                        headers: e.headers
                    }),
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
        async deleteBucket(t) {
            var e = this;
            try {
                return {
                    data: await ye(e.fetch, `${e.url}/DeleteVectorBucket`, {
                        vectorBucketName: t
                    }, {
                        headers: e.headers
                    }) || {},
                    error: null
                }
            } catch (r) {
                if (e.shouldThrowOnError) throw r;
                if (ge(r)) return {
                    data: null,
                    error: r
                };
                throw r
            }
        }
    },
    Su = class extends Tu {
        constructor(t, e = {}) {
            super(t, e.headers || {}, e.fetch)
        }
        from(t) {
            return new Eu(this.url, this.headers, t, this.fetch)
        }
        async createBucket(t) {
            var e = () => super.createBucket,
                r = this;
            return e().call(r, t)
        }
        async getBucket(t) {
            var e = () => super.getBucket,
                r = this;
            return e().call(r, t)
        }
        async listBuckets(t = {}) {
            var e = () => super.listBuckets,
                r = this;
            return e().call(r, t)
        }
        async deleteBucket(t) {
            var e = () => super.deleteBucket,
                r = this;
            return e().call(r, t)
        }
    },
    Eu = class extends ku {
        constructor(t, e, r, s) {
            super(t, e, s), this.vectorBucketName = r
        }
        async createIndex(t) {
            var e = () => super.createIndex,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName
            }))
        }
        async listIndexes(t = {}) {
            var e = () => super.listIndexes,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName
            }))
        }
        async getIndex(t) {
            var e = () => super.getIndex,
                r = this;
            return e().call(r, r.vectorBucketName, t)
        }
        async deleteIndex(t) {
            var e = () => super.deleteIndex,
                r = this;
            return e().call(r, r.vectorBucketName, t)
        }
        index(t) {
            return new Cu(this.url, this.headers, this.vectorBucketName, t, this.fetch)
        }
    },
    Cu = class extends ju {
        constructor(t, e, r, s, n) {
            super(t, e, n), this.vectorBucketName = r, this.indexName = s
        }
        async putVectors(t) {
            var e = () => super.putVectors,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName,
                indexName: r.indexName
            }))
        }
        async getVectors(t) {
            var e = () => super.getVectors,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName,
                indexName: r.indexName
            }))
        }
        async listVectors(t = {}) {
            var e = () => super.listVectors,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName,
                indexName: r.indexName
            }))
        }
        async queryVectors(t) {
            var e = () => super.queryVectors,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName,
                indexName: r.indexName
            }))
        }
        async deleteVectors(t) {
            var e = () => super.deleteVectors,
                r = this;
            return e().call(r, E(E({}, t), {}, {
                vectorBucketName: r.vectorBucketName,
                indexName: r.indexName
            }))
        }
    },
    Au = class extends gu {
        constructor(t, e = {}, r, s) {
            super(t, e, r, s)
        }
        from(t) {
            return new pu(this.url, this.headers, t, this.fetch)
        }
        get vectors() {
            return new Su(this.url + "/vector", {
                headers: this.headers,
                fetch: this.fetch
            })
        }
        get analytics() {
            return new yu(this.url + "/iceberg", this.headers, this.fetch)
        }
    };

function xr(t, e) {
    var r = {};
    for (var s in t) Object.prototype.hasOwnProperty.call(t, s) && e.indexOf(s) < 0 && (r[s] = t[s]);
    if (t != null && typeof Object.getOwnPropertySymbols == "function")
        for (var n = 0, s = Object.getOwnPropertySymbols(t); n < s.length; n++) e.indexOf(s[n]) < 0 && Object.prototype.propertyIsEnumerable.call(t, s[n]) && (r[s[n]] = t[s[n]]);
    return r
}
const mo = "2.90.1",
    mt = 30 * 1e3,
    hs = 3,
    qr = hs * mt,
    Nu = "http://localhost:9999",
    Ru = "supabase.auth.token",
    Ou = {
        "X-Client-Info": `gotrue-js/${mo}`
    },
    fs = "X-Supabase-Api-Version",
    po = {
        "2024-01-01": {
            timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
            name: "2024-01-01"
        }
    },
    Pu = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,
    Iu = 10 * 60 * 1e3;
class Bt extends Error {
    constructor(e, r, s) {
        super(e), this.__isAuthError = !0, this.name = "AuthError", this.status = r, this.code = s
    }
}

function T(t) {
    return typeof t == "object" && t !== null && "__isAuthError" in t
}
class $u extends Bt {
    constructor(e, r, s) {
        super(e, r, s), this.name = "AuthApiError", this.status = r, this.code = s
    }
}

function Du(t) {
    return T(t) && t.name === "AuthApiError"
}
class Qe extends Bt {
    constructor(e, r) {
        super(e), this.name = "AuthUnknownError", this.originalError = r
    }
}
class De extends Bt {
    constructor(e, r, s, n) {
        super(e, s, n), this.name = r, this.status = s
    }
}
class pe extends De {
    constructor() {
        super("Auth session missing!", "AuthSessionMissingError", 400, void 0)
    }
}

function Lu(t) {
    return T(t) && t.name === "AuthSessionMissingError"
}
class lt extends De {
    constructor() {
        super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0)
    }
}
class Xt extends De {
    constructor(e) {
        super(e, "AuthInvalidCredentialsError", 400, void 0)
    }
}
class Zt extends De {
    constructor(e, r = null) {
        super(e, "AuthImplicitGrantRedirectError", 500, void 0), this.details = null, this.details = r
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            details: this.details
        }
    }
}

function Uu(t) {
    return T(t) && t.name === "AuthImplicitGrantRedirectError"
}
class Cn extends De {
    constructor(e, r = null) {
        super(e, "AuthPKCEGrantCodeExchangeError", 500, void 0), this.details = null, this.details = r
    }
    toJSON() {
        return {
            name: this.name,
            message: this.message,
            status: this.status,
            details: this.details
        }
    }
}
class zu extends De {
    constructor() {
        super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.", "AuthPKCECodeVerifierMissingError", 400, "pkce_code_verifier_not_found")
    }
}
class ms extends De {
    constructor(e, r) {
        super(e, "AuthRetryableFetchError", r, void 0)
    }
}

function Fr(t) {
    return T(t) && t.name === "AuthRetryableFetchError"
}
class An extends De {
    constructor(e, r, s) {
        super(e, "AuthWeakPasswordError", r, "weak_password"), this.reasons = s
    }
}
class ps extends De {
    constructor(e) {
        super(e, "AuthInvalidJwtError", 400, "invalid_jwt")
    }
}
const ir = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),
    Nn = ` 	
\r=`.split(""),
    Mu = (() => {
        const t = new Array(128);
        for (let e = 0; e < t.length; e += 1) t[e] = -1;
        for (let e = 0; e < Nn.length; e += 1) t[Nn[e].charCodeAt(0)] = -2;
        for (let e = 0; e < ir.length; e += 1) t[ir[e].charCodeAt(0)] = e;
        return t
    })();

function Rn(t, e, r) {
    if (t !== null)
        for (e.queue = e.queue << 8 | t, e.queuedBits += 8; e.queuedBits >= 6;) {
            const s = e.queue >> e.queuedBits - 6 & 63;
            r(ir[s]), e.queuedBits -= 6
        } else if (e.queuedBits > 0)
            for (e.queue = e.queue << 6 - e.queuedBits, e.queuedBits = 6; e.queuedBits >= 6;) {
                const s = e.queue >> e.queuedBits - 6 & 63;
                r(ir[s]), e.queuedBits -= 6
            }
}

function go(t, e, r) {
    const s = Mu[t];
    if (s > -1)
        for (e.queue = e.queue << 6 | s, e.queuedBits += 6; e.queuedBits >= 8;) r(e.queue >> e.queuedBits - 8 & 255), e.queuedBits -= 8;
    else {
        if (s === -2) return;
        throw new Error(`Invalid Base64-URL character "${String.fromCharCode(t)}"`)
    }
}

function On(t) {
    const e = [],
        r = i => {
            e.push(String.fromCodePoint(i))
        },
        s = {
            utf8seq: 0,
            codepoint: 0
        },
        n = {
            queue: 0,
            queuedBits: 0
        },
        a = i => {
            Fu(i, s, r)
        };
    for (let i = 0; i < t.length; i += 1) go(t.charCodeAt(i), n, a);
    return e.join("")
}

function Bu(t, e) {
    if (t <= 127) {
        e(t);
        return
    } else if (t <= 2047) {
        e(192 | t >> 6), e(128 | t & 63);
        return
    } else if (t <= 65535) {
        e(224 | t >> 12), e(128 | t >> 6 & 63), e(128 | t & 63);
        return
    } else if (t <= 1114111) {
        e(240 | t >> 18), e(128 | t >> 12 & 63), e(128 | t >> 6 & 63), e(128 | t & 63);
        return
    }
    throw new Error(`Unrecognized Unicode codepoint: ${t.toString(16)}`)
}

function qu(t, e) {
    for (let r = 0; r < t.length; r += 1) {
        let s = t.charCodeAt(r);
        if (s > 55295 && s <= 56319) {
            const n = (s - 55296) * 1024 & 65535;
            s = (t.charCodeAt(r + 1) - 56320 & 65535 | n) + 65536, r += 1
        }
        Bu(s, e)
    }
}

function Fu(t, e, r) {
    if (e.utf8seq === 0) {
        if (t <= 127) {
            r(t);
            return
        }
        for (let s = 1; s < 6; s += 1)
            if (!(t >> 7 - s & 1)) {
                e.utf8seq = s;
                break
            }
        if (e.utf8seq === 2) e.codepoint = t & 31;
        else if (e.utf8seq === 3) e.codepoint = t & 15;
        else if (e.utf8seq === 4) e.codepoint = t & 7;
        else throw new Error("Invalid UTF-8 sequence");
        e.utf8seq -= 1
    } else if (e.utf8seq > 0) {
        if (t <= 127) throw new Error("Invalid UTF-8 sequence");
        e.codepoint = e.codepoint << 6 | t & 63, e.utf8seq -= 1, e.utf8seq === 0 && r(e.codepoint)
    }
}

function kt(t) {
    const e = [],
        r = {
            queue: 0,
            queuedBits: 0
        },
        s = n => {
            e.push(n)
        };
    for (let n = 0; n < t.length; n += 1) go(t.charCodeAt(n), r, s);
    return new Uint8Array(e)
}

function Vu(t) {
    const e = [];
    return qu(t, r => e.push(r)), new Uint8Array(e)
}

function tt(t) {
    const e = [],
        r = {
            queue: 0,
            queuedBits: 0
        },
        s = n => {
            e.push(n)
        };
    return t.forEach(n => Rn(n, r, s)), Rn(null, r, s), e.join("")
}

function Hu(t) {
    return Math.round(Date.now() / 1e3) + t
}

function Ku() {
    return Symbol("auth-callback")
}
const ce = () => typeof window < "u" && typeof document < "u",
    We = {
        tested: !1,
        writable: !1
    },
    yo = () => {
        if (!ce()) return !1;
        try {
            if (typeof globalThis.localStorage != "object") return !1
        } catch {
            return !1
        }
        if (We.tested) return We.writable;
        const t = `lswt-${Math.random()}${Math.random()}`;
        try {
            globalThis.localStorage.setItem(t, t), globalThis.localStorage.removeItem(t), We.tested = !0, We.writable = !0
        } catch {
            We.tested = !0, We.writable = !1
        }
        return We.writable
    };

function Wu(t) {
    const e = {},
        r = new URL(t);
    if (r.hash && r.hash[0] === "#") try {
        new URLSearchParams(r.hash.substring(1)).forEach((n, a) => {
            e[a] = n
        })
    } catch {}
    return r.searchParams.forEach((s, n) => {
        e[n] = s
    }), e
}
const vo = t => t ? (...e) => t(...e) : (...e) => fetch(...e),
    Gu = t => typeof t == "object" && t !== null && "status" in t && "ok" in t && "json" in t && typeof t.json == "function",
    pt = async (t, e, r) => {
        await t.setItem(e, JSON.stringify(r))
    },
    Ge = async (t, e) => {
        const r = await t.getItem(e);
        if (!r) return null;
        try {
            return JSON.parse(r)
        } catch {
            return r
        }
    },
    le = async (t, e) => {
        await t.removeItem(e)
    };
class _r {
    constructor() {
        this.promise = new _r.promiseConstructor((e, r) => {
            this.resolve = e, this.reject = r
        })
    }
}
_r.promiseConstructor = Promise;

function Vr(t) {
    const e = t.split(".");
    if (e.length !== 3) throw new ps("Invalid JWT structure");
    for (let s = 0; s < e.length; s++)
        if (!Pu.test(e[s])) throw new ps("JWT not in base64url format");
    return {
        header: JSON.parse(On(e[0])),
        payload: JSON.parse(On(e[1])),
        signature: kt(e[2]),
        raw: {
            header: e[0],
            payload: e[1]
        }
    }
}
async function Ju(t) {
    return await new Promise(e => {
        setTimeout(() => e(null), t)
    })
}

function Yu(t, e) {
    return new Promise((s, n) => {
        (async () => {
            for (let a = 0; a < 1 / 0; a++) try {
                const i = await t(a);
                if (!e(a, null, i)) {
                    s(i);
                    return
                }
            } catch (i) {
                if (!e(a, i)) {
                    n(i);
                    return
                }
            }
        })()
    })
}

function Qu(t) {
    return ("0" + t.toString(16)).substr(-2)
}

function Xu() {
    const e = new Uint32Array(56);
    if (typeof crypto > "u") {
        const r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",
            s = r.length;
        let n = "";
        for (let a = 0; a < 56; a++) n += r.charAt(Math.floor(Math.random() * s));
        return n
    }
    return crypto.getRandomValues(e), Array.from(e, Qu).join("")
}
async function Zu(t) {
    const r = new TextEncoder().encode(t),
        s = await crypto.subtle.digest("SHA-256", r),
        n = new Uint8Array(s);
    return Array.from(n).map(a => String.fromCharCode(a)).join("")
}
async function eh(t) {
    if (!(typeof crypto < "u" && typeof crypto.subtle < "u" && typeof TextEncoder < "u")) return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."), t;
    const r = await Zu(t);
    return btoa(r).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}
async function ct(t, e, r = !1) {
    const s = Xu();
    let n = s;
    r && (n += "/PASSWORD_RECOVERY"), await pt(t, `${e}-code-verifier`, n);
    const a = await eh(s);
    return [a, s === a ? "plain" : "s256"]
}
const th = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;

function rh(t) {
    const e = t.headers.get(fs);
    if (!e || !e.match(th)) return null;
    try {
        return new Date(`${e}T00:00:00.0Z`)
    } catch {
        return null
    }
}

function sh(t) {
    if (!t) throw new Error("Missing exp claim");
    const e = Math.floor(Date.now() / 1e3);
    if (t <= e) throw new Error("JWT has expired")
}

function nh(t) {
    switch (t) {
        case "RS256":
            return {
                name: "RSASSA-PKCS1-v1_5",
                hash: {
                    name: "SHA-256"
                }
            };
        case "ES256":
            return {
                name: "ECDSA",
                namedCurve: "P-256",
                hash: {
                    name: "SHA-256"
                }
            };
        default:
            throw new Error("Invalid alg claim")
    }
}
const ah = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function dt(t) {
    if (!ah.test(t)) throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")
}

function Hr() {
    const t = {};
    return new Proxy(t, {
        get: (e, r) => {
            if (r === "__isUserNotAvailableProxy") return !0;
            if (typeof r == "symbol") {
                const s = r.toString();
                if (s === "Symbol(Symbol.toPrimitive)" || s === "Symbol(Symbol.toStringTag)" || s === "Symbol(util.inspect.custom)") return
            }
            throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${r}" property of the session object is not supported. Please use getUser() instead.`)
        },
        set: (e, r) => {
            throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)
        },
        deleteProperty: (e, r) => {
            throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)
        }
    })
}

function oh(t, e) {
    return new Proxy(t, {
        get: (r, s, n) => {
            if (s === "__isInsecureUserWarningProxy") return !0;
            if (typeof s == "symbol") {
                const a = s.toString();
                if (a === "Symbol(Symbol.toPrimitive)" || a === "Symbol(Symbol.toStringTag)" || a === "Symbol(util.inspect.custom)" || a === "Symbol(nodejs.util.inspect.custom)") return Reflect.get(r, s, n)
            }
            return !e.value && typeof s == "string" && (console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."), e.value = !0), Reflect.get(r, s, n)
        }
    })
}

function Pn(t) {
    return JSON.parse(JSON.stringify(t))
}
const Je = t => t.msg || t.message || t.error_description || t.error || JSON.stringify(t),
    ih = [502, 503, 504];
async function In(t) {
    var e;
    if (!Gu(t)) throw new ms(Je(t), 0);
    if (ih.includes(t.status)) throw new ms(Je(t), t.status);
    let r;
    try {
        r = await t.json()
    } catch (a) {
        throw new Qe(Je(a), a)
    }
    let s;
    const n = rh(t);
    if (n && n.getTime() >= po["2024-01-01"].timestamp && typeof r == "object" && r && typeof r.code == "string" ? s = r.code : typeof r == "object" && r && typeof r.error_code == "string" && (s = r.error_code), s) {
        if (s === "weak_password") throw new An(Je(r), t.status, ((e = r.weak_password) === null || e === void 0 ? void 0 : e.reasons) || []);
        if (s === "session_not_found") throw new pe
    } else if (typeof r == "object" && r && typeof r.weak_password == "object" && r.weak_password && Array.isArray(r.weak_password.reasons) && r.weak_password.reasons.length && r.weak_password.reasons.reduce((a, i) => a && typeof i == "string", !0)) throw new An(Je(r), t.status, r.weak_password.reasons);
    throw new $u(Je(r), t.status || 500, s)
}
const lh = (t, e, r, s) => {
    const n = {
        method: t,
        headers: e ? .headers || {}
    };
    return t === "GET" ? n : (n.headers = Object.assign({
        "Content-Type": "application/json;charset=UTF-8"
    }, e ? .headers), n.body = JSON.stringify(s), Object.assign(Object.assign({}, n), r))
};
async function S(t, e, r, s) {
    var n;
    const a = Object.assign({}, s ? .headers);
    a[fs] || (a[fs] = po["2024-01-01"].name), s ? .jwt && (a.Authorization = `Bearer ${s.jwt}`);
    const i = (n = s ? .query) !== null && n !== void 0 ? n : {};
    s ? .redirectTo && (i.redirect_to = s.redirectTo);
    const l = Object.keys(i).length ? "?" + new URLSearchParams(i).toString() : "",
        c = await ch(t, e, r + l, {
            headers: a,
            noResolveJson: s ? .noResolveJson
        }, {}, s ? .body);
    return s ? .xform ? s ? .xform(c) : {
        data: Object.assign({}, c),
        error: null
    }
}
async function ch(t, e, r, s, n, a) {
    const i = lh(e, s, n, a);
    let l;
    try {
        l = await t(r, Object.assign({}, i))
    } catch (c) {
        throw console.error(c), new ms(Je(c), 0)
    }
    if (l.ok || await In(l), s ? .noResolveJson) return l;
    try {
        return await l.json()
    } catch (c) {
        await In(c)
    }
}

function Se(t) {
    var e;
    let r = null;
    hh(t) && (r = Object.assign({}, t), t.expires_at || (r.expires_at = Hu(t.expires_in)));
    const s = (e = t.user) !== null && e !== void 0 ? e : t;
    return {
        data: {
            session: r,
            user: s
        },
        error: null
    }
}

function $n(t) {
    const e = Se(t);
    return !e.error && t.weak_password && typeof t.weak_password == "object" && Array.isArray(t.weak_password.reasons) && t.weak_password.reasons.length && t.weak_password.message && typeof t.weak_password.message == "string" && t.weak_password.reasons.reduce((r, s) => r && typeof s == "string", !0) && (e.data.weak_password = t.weak_password), e
}

function Ve(t) {
    var e;
    return {
        data: {
            user: (e = t.user) !== null && e !== void 0 ? e : t
        },
        error: null
    }
}

function dh(t) {
    return {
        data: t,
        error: null
    }
}

function uh(t) {
    const {
        action_link: e,
        email_otp: r,
        hashed_token: s,
        redirect_to: n,
        verification_type: a
    } = t, i = xr(t, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"]), l = {
        action_link: e,
        email_otp: r,
        hashed_token: s,
        redirect_to: n,
        verification_type: a
    }, c = Object.assign({}, i);
    return {
        data: {
            properties: l,
            user: c
        },
        error: null
    }
}

function Dn(t) {
    return t
}

function hh(t) {
    return t.access_token && t.refresh_token && t.expires_in
}
const Kr = ["global", "local", "others"];
class fh {
    constructor({
        url: e = "",
        headers: r = {},
        fetch: s
    }) {
        this.url = e, this.headers = r, this.fetch = vo(s), this.mfa = {
            listFactors: this._listFactors.bind(this),
            deleteFactor: this._deleteFactor.bind(this)
        }, this.oauth = {
            listClients: this._listOAuthClients.bind(this),
            createClient: this._createOAuthClient.bind(this),
            getClient: this._getOAuthClient.bind(this),
            updateClient: this._updateOAuthClient.bind(this),
            deleteClient: this._deleteOAuthClient.bind(this),
            regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this)
        }
    }
    async signOut(e, r = Kr[0]) {
        if (Kr.indexOf(r) < 0) throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Kr.join(", ")}`);
        try {
            return await S(this.fetch, "POST", `${this.url}/logout?scope=${r}`, {
                headers: this.headers,
                jwt: e,
                noResolveJson: !0
            }), {
                data: null,
                error: null
            }
        } catch (s) {
            if (T(s)) return {
                data: null,
                error: s
            };
            throw s
        }
    }
    async inviteUserByEmail(e, r = {}) {
        try {
            return await S(this.fetch, "POST", `${this.url}/invite`, {
                body: {
                    email: e,
                    data: r.data
                },
                headers: this.headers,
                redirectTo: r.redirectTo,
                xform: Ve
            })
        } catch (s) {
            if (T(s)) return {
                data: {
                    user: null
                },
                error: s
            };
            throw s
        }
    }
    async generateLink(e) {
        try {
            const {
                options: r
            } = e, s = xr(e, ["options"]), n = Object.assign(Object.assign({}, s), r);
            return "newEmail" in s && (n.new_email = s ? .newEmail, delete n.newEmail), await S(this.fetch, "POST", `${this.url}/admin/generate_link`, {
                body: n,
                headers: this.headers,
                xform: uh,
                redirectTo: r ? .redirectTo
            })
        } catch (r) {
            if (T(r)) return {
                data: {
                    properties: null,
                    user: null
                },
                error: r
            };
            throw r
        }
    }
    async createUser(e) {
        try {
            return await S(this.fetch, "POST", `${this.url}/admin/users`, {
                body: e,
                headers: this.headers,
                xform: Ve
            })
        } catch (r) {
            if (T(r)) return {
                data: {
                    user: null
                },
                error: r
            };
            throw r
        }
    }
    async listUsers(e) {
        var r, s, n, a, i, l, c;
        try {
            const d = {
                    nextPage: null,
                    lastPage: 0,
                    total: 0
                },
                h = await S(this.fetch, "GET", `${this.url}/admin/users`, {
                    headers: this.headers,
                    noResolveJson: !0,
                    query: {
                        page: (s = (r = e ? .page) === null || r === void 0 ? void 0 : r.toString()) !== null && s !== void 0 ? s : "",
                        per_page: (a = (n = e ? .perPage) === null || n === void 0 ? void 0 : n.toString()) !== null && a !== void 0 ? a : ""
                    },
                    xform: Dn
                });
            if (h.error) throw h.error;
            const m = await h.json(),
                g = (i = h.headers.get("x-total-count")) !== null && i !== void 0 ? i : 0,
                u = (c = (l = h.headers.get("link")) === null || l === void 0 ? void 0 : l.split(",")) !== null && c !== void 0 ? c : [];
            return u.length > 0 && (u.forEach(y => {
                const f = parseInt(y.split(";")[0].split("=")[1].substring(0, 1)),
                    v = JSON.parse(y.split(";")[1].split("=")[1]);
                d[`${v}Page`] = f
            }), d.total = parseInt(g)), {
                data: Object.assign(Object.assign({}, m), d),
                error: null
            }
        } catch (d) {
            if (T(d)) return {
                data: {
                    users: []
                },
                error: d
            };
            throw d
        }
    }
    async getUserById(e) {
        dt(e);
        try {
            return await S(this.fetch, "GET", `${this.url}/admin/users/${e}`, {
                headers: this.headers,
                xform: Ve
            })
        } catch (r) {
            if (T(r)) return {
                data: {
                    user: null
                },
                error: r
            };
            throw r
        }
    }
    async updateUserById(e, r) {
        dt(e);
        try {
            return await S(this.fetch, "PUT", `${this.url}/admin/users/${e}`, {
                body: r,
                headers: this.headers,
                xform: Ve
            })
        } catch (s) {
            if (T(s)) return {
                data: {
                    user: null
                },
                error: s
            };
            throw s
        }
    }
    async deleteUser(e, r = !1) {
        dt(e);
        try {
            return await S(this.fetch, "DELETE", `${this.url}/admin/users/${e}`, {
                headers: this.headers,
                body: {
                    should_soft_delete: r
                },
                xform: Ve
            })
        } catch (s) {
            if (T(s)) return {
                data: {
                    user: null
                },
                error: s
            };
            throw s
        }
    }
    async _listFactors(e) {
        dt(e.userId);
        try {
            const {
                data: r,
                error: s
            } = await S(this.fetch, "GET", `${this.url}/admin/users/${e.userId}/factors`, {
                headers: this.headers,
                xform: n => ({
                    data: {
                        factors: n
                    },
                    error: null
                })
            });
            return {
                data: r,
                error: s
            }
        } catch (r) {
            if (T(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
    async _deleteFactor(e) {
        dt(e.userId), dt(e.id);
        try {
            return {
                data: await S(this.fetch, "DELETE", `${this.url}/admin/users/${e.userId}/factors/${e.id}`, {
                    headers: this.headers
                }),
                error: null
            }
        } catch (r) {
            if (T(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
    async _listOAuthClients(e) {
        var r, s, n, a, i, l, c;
        try {
            const d = {
                    nextPage: null,
                    lastPage: 0,
                    total: 0
                },
                h = await S(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
                    headers: this.headers,
                    noResolveJson: !0,
                    query: {
                        page: (s = (r = e ? .page) === null || r === void 0 ? void 0 : r.toString()) !== null && s !== void 0 ? s : "",
                        per_page: (a = (n = e ? .perPage) === null || n === void 0 ? void 0 : n.toString()) !== null && a !== void 0 ? a : ""
                    },
                    xform: Dn
                });
            if (h.error) throw h.error;
            const m = await h.json(),
                g = (i = h.headers.get("x-total-count")) !== null && i !== void 0 ? i : 0,
                u = (c = (l = h.headers.get("link")) === null || l === void 0 ? void 0 : l.split(",")) !== null && c !== void 0 ? c : [];
            return u.length > 0 && (u.forEach(y => {
                const f = parseInt(y.split(";")[0].split("=")[1].substring(0, 1)),
                    v = JSON.parse(y.split(";")[1].split("=")[1]);
                d[`${v}Page`] = f
            }), d.total = parseInt(g)), {
                data: Object.assign(Object.assign({}, m), d),
                error: null
            }
        } catch (d) {
            if (T(d)) return {
                data: {
                    clients: []
                },
                error: d
            };
            throw d
        }
    }
    async _createOAuthClient(e) {
        try {
            return await S(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
                body: e,
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if (T(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
    async _getOAuthClient(e) {
        try {
            return await S(this.fetch, "GET", `${this.url}/admin/oauth/clients/${e}`, {
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if (T(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
    async _updateOAuthClient(e, r) {
        try {
            return await S(this.fetch, "PUT", `${this.url}/admin/oauth/clients/${e}`, {
                body: r,
                headers: this.headers,
                xform: s => ({
                    data: s,
                    error: null
                })
            })
        } catch (s) {
            if (T(s)) return {
                data: null,
                error: s
            };
            throw s
        }
    }
    async _deleteOAuthClient(e) {
        try {
            return await S(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${e}`, {
                headers: this.headers,
                noResolveJson: !0
            }), {
                data: null,
                error: null
            }
        } catch (r) {
            if (T(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
    async _regenerateOAuthClientSecret(e) {
        try {
            return await S(this.fetch, "POST", `${this.url}/admin/oauth/clients/${e}/regenerate_secret`, {
                headers: this.headers,
                xform: r => ({
                    data: r,
                    error: null
                })
            })
        } catch (r) {
            if (T(r)) return {
                data: null,
                error: r
            };
            throw r
        }
    }
}

function Ln(t = {}) {
    return {
        getItem: e => t[e] || null,
        setItem: (e, r) => {
            t[e] = r
        },
        removeItem: e => {
            delete t[e]
        }
    }
}
const ut = {
    debug: !!(globalThis && yo() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug") === "true")
};
class bo extends Error {
    constructor(e) {
        super(e), this.isAcquireTimeout = !0
    }
}
class mh extends bo {}
async function ph(t, e, r) {
    ut.debug && console.log("@supabase/gotrue-js: navigatorLock: acquire lock", t, e);
    const s = new globalThis.AbortController;
    return e > 0 && setTimeout(() => {
        s.abort(), ut.debug && console.log("@supabase/gotrue-js: navigatorLock acquire timed out", t)
    }, e), await Promise.resolve().then(() => globalThis.navigator.locks.request(t, e === 0 ? {
        mode: "exclusive",
        ifAvailable: !0
    } : {
        mode: "exclusive",
        signal: s.signal
    }, async n => {
        if (n) {
            ut.debug && console.log("@supabase/gotrue-js: navigatorLock: acquired", t, n.name);
            try {
                return await r()
            } finally {
                ut.debug && console.log("@supabase/gotrue-js: navigatorLock: released", t, n.name)
            }
        } else {
            if (e === 0) throw ut.debug && console.log("@supabase/gotrue-js: navigatorLock: not immediately available", t), new mh(`Acquiring an exclusive Navigator LockManager lock "${t}" immediately failed`);
            if (ut.debug) try {
                const a = await globalThis.navigator.locks.query();
                console.log("@supabase/gotrue-js: Navigator LockManager state", JSON.stringify(a, null, "  "))
            } catch (a) {
                console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state", a)
            }
            return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"), await r()
        }
    }))
}

function gh() {
    if (typeof globalThis != "object") try {
        Object.defineProperty(Object.prototype, "__magic__", {
            get: function() {
                return this
            },
            configurable: !0
        }), __magic__.globalThis = __magic__, delete Object.prototype.__magic__
    } catch {
        typeof self < "u" && (self.globalThis = self)
    }
}

function wo(t) {
    if (!/^0x[a-fA-F0-9]{40}$/.test(t)) throw new Error(`@supabase/auth-js: Address "${t}" is invalid.`);
    return t.toLowerCase()
}

function yh(t) {
    return parseInt(t, 16)
}

function vh(t) {
    const e = new TextEncoder().encode(t);
    return "0x" + Array.from(e, s => s.toString(16).padStart(2, "0")).join("")
}

function bh(t) {
    var e;
    const {
        chainId: r,
        domain: s,
        expirationTime: n,
        issuedAt: a = new Date,
        nonce: i,
        notBefore: l,
        requestId: c,
        resources: d,
        scheme: h,
        uri: m,
        version: g
    } = t; {
        if (!Number.isInteger(r)) throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${r}`);
        if (!s) throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');
        if (i && i.length < 8) throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${i}`);
        if (!m) throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');
        if (g !== "1") throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${g}`);
        if (!((e = t.statement) === null || e === void 0) && e.includes(`
`)) throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${t.statement}`)
    }
    const u = wo(t.address),
        y = h ? `${h}://${s}` : s,
        f = t.statement ? `${t.statement}
` : "",
        v = `${y} wants you to sign in with your Ethereum account:
${u}

${f}`;
    let x = `URI: ${m}
Version: ${g}
Chain ID: ${r}${i?`
Nonce: ${i}`:""}
Issued At: ${a.toISOString()}`;
    if (n && (x += `
Expiration Time: ${n.toISOString()}`), l && (x += `
Not Before: ${l.toISOString()}`), c && (x += `
Request ID: ${c}`), d) {
        let b = `
Resources:`;
        for (const w of d) {
            if (!w || typeof w != "string") throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${w}`);
            b += `
- ${w}`
        }
        x += b
    }
    return `${v}
${x}`
}
class se extends Error {
    constructor({
        message: e,
        code: r,
        cause: s,
        name: n
    }) {
        var a;
        super(e, {
            cause: s
        }), this.__isWebAuthnError = !0, this.name = (a = n ? ? (s instanceof Error ? s.name : void 0)) !== null && a !== void 0 ? a : "Unknown Error", this.code = r
    }
}
class lr extends se {
    constructor(e, r) {
        super({
            code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
            cause: r,
            message: e
        }), this.name = "WebAuthnUnknownError", this.originalError = r
    }
}

function wh({
    error: t,
    options: e
}) {
    var r, s, n;
    const {
        publicKey: a
    } = e;
    if (!a) throw Error("options was missing required publicKey property");
    if (t.name === "AbortError") {
        if (e.signal instanceof AbortSignal) return new se({
            message: "Registration ceremony was sent an abort signal",
            code: "ERROR_CEREMONY_ABORTED",
            cause: t
        })
    } else if (t.name === "ConstraintError") {
        if (((r = a.authenticatorSelection) === null || r === void 0 ? void 0 : r.requireResidentKey) === !0) return new se({
            message: "Discoverable credentials were required but no available authenticator supported it",
            code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
            cause: t
        });
        if (e.mediation === "conditional" && ((s = a.authenticatorSelection) === null || s === void 0 ? void 0 : s.userVerification) === "required") return new se({
            message: "User verification was required during automatic registration but it could not be performed",
            code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
            cause: t
        });
        if (((n = a.authenticatorSelection) === null || n === void 0 ? void 0 : n.userVerification) === "required") return new se({
            message: "User verification was required but no available authenticator supported it",
            code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
            cause: t
        })
    } else {
        if (t.name === "InvalidStateError") return new se({
            message: "The authenticator was previously registered",
            code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
            cause: t
        });
        if (t.name === "NotAllowedError") return new se({
            message: t.message,
            code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
            cause: t
        });
        if (t.name === "NotSupportedError") return a.pubKeyCredParams.filter(l => l.type === "public-key").length === 0 ? new se({
            message: 'No entry in pubKeyCredParams was of type "public-key"',
            code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
            cause: t
        }) : new se({
            message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
            code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
            cause: t
        });
        if (t.name === "SecurityError") {
            const i = window.location.hostname;
            if (xo(i)) {
                if (a.rp.id !== i) return new se({
                    message: `The RP ID "${a.rp.id}" is invalid for this domain`,
                    code: "ERROR_INVALID_RP_ID",
                    cause: t
                })
            } else return new se({
                message: `${window.location.hostname} is an invalid domain`,
                code: "ERROR_INVALID_DOMAIN",
                cause: t
            })
        } else if (t.name === "TypeError") {
            if (a.user.id.byteLength < 1 || a.user.id.byteLength > 64) return new se({
                message: "User ID was not between 1 and 64 characters",
                code: "ERROR_INVALID_USER_ID_LENGTH",
                cause: t
            })
        } else if (t.name === "UnknownError") return new se({
            message: "The authenticator was unable to process the specified options, or could not create a new credential",
            code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
            cause: t
        })
    }
    return new se({
        message: "a Non-Webauthn related error has occurred",
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: t
    })
}

function xh({
    error: t,
    options: e
}) {
    const {
        publicKey: r
    } = e;
    if (!r) throw Error("options was missing required publicKey property");
    if (t.name === "AbortError") {
        if (e.signal instanceof AbortSignal) return new se({
            message: "Authentication ceremony was sent an abort signal",
            code: "ERROR_CEREMONY_ABORTED",
            cause: t
        })
    } else {
        if (t.name === "NotAllowedError") return new se({
            message: t.message,
            code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
            cause: t
        });
        if (t.name === "SecurityError") {
            const s = window.location.hostname;
            if (xo(s)) {
                if (r.rpId !== s) return new se({
                    message: `The RP ID "${r.rpId}" is invalid for this domain`,
                    code: "ERROR_INVALID_RP_ID",
                    cause: t
                })
            } else return new se({
                message: `${window.location.hostname} is an invalid domain`,
                code: "ERROR_INVALID_DOMAIN",
                cause: t
            })
        } else if (t.name === "UnknownError") return new se({
            message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
            code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
            cause: t
        })
    }
    return new se({
        message: "a Non-Webauthn related error has occurred",
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: t
    })
}
class _h {
    createNewAbortSignal() {
        if (this.controller) {
            const r = new Error("Cancelling existing WebAuthn API call for new one");
            r.name = "AbortError", this.controller.abort(r)
        }
        const e = new AbortController;
        return this.controller = e, e.signal
    }
    cancelCeremony() {
        if (this.controller) {
            const e = new Error("Manually cancelling existing WebAuthn API call");
            e.name = "AbortError", this.controller.abort(e), this.controller = void 0
        }
    }
}
const kh = new _h;

function jh(t) {
    if (!t) throw new Error("Credential creation options are required");
    if (typeof PublicKeyCredential < "u" && "parseCreationOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseCreationOptionsFromJSON == "function") return PublicKeyCredential.parseCreationOptionsFromJSON(t);
    const {
        challenge: e,
        user: r,
        excludeCredentials: s
    } = t, n = xr(t, ["challenge", "user", "excludeCredentials"]), a = kt(e).buffer, i = Object.assign(Object.assign({}, r), {
        id: kt(r.id).buffer
    }), l = Object.assign(Object.assign({}, n), {
        challenge: a,
        user: i
    });
    if (s && s.length > 0) {
        l.excludeCredentials = new Array(s.length);
        for (let c = 0; c < s.length; c++) {
            const d = s[c];
            l.excludeCredentials[c] = Object.assign(Object.assign({}, d), {
                id: kt(d.id).buffer,
                type: d.type || "public-key",
                transports: d.transports
            })
        }
    }
    return l
}

function Th(t) {
    if (!t) throw new Error("Credential request options are required");
    if (typeof PublicKeyCredential < "u" && "parseRequestOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseRequestOptionsFromJSON == "function") return PublicKeyCredential.parseRequestOptionsFromJSON(t);
    const {
        challenge: e,
        allowCredentials: r
    } = t, s = xr(t, ["challenge", "allowCredentials"]), n = kt(e).buffer, a = Object.assign(Object.assign({}, s), {
        challenge: n
    });
    if (r && r.length > 0) {
        a.allowCredentials = new Array(r.length);
        for (let i = 0; i < r.length; i++) {
            const l = r[i];
            a.allowCredentials[i] = Object.assign(Object.assign({}, l), {
                id: kt(l.id).buffer,
                type: l.type || "public-key",
                transports: l.transports
            })
        }
    }
    return a
}

function Sh(t) {
    var e;
    if ("toJSON" in t && typeof t.toJSON == "function") return t.toJSON();
    const r = t;
    return {
        id: t.id,
        rawId: t.id,
        response: {
            attestationObject: tt(new Uint8Array(t.response.attestationObject)),
            clientDataJSON: tt(new Uint8Array(t.response.clientDataJSON))
        },
        type: "public-key",
        clientExtensionResults: t.getClientExtensionResults(),
        authenticatorAttachment: (e = r.authenticatorAttachment) !== null && e !== void 0 ? e : void 0
    }
}

function Eh(t) {
    var e;
    if ("toJSON" in t && typeof t.toJSON == "function") return t.toJSON();
    const r = t,
        s = t.getClientExtensionResults(),
        n = t.response;
    return {
        id: t.id,
        rawId: t.id,
        response: {
            authenticatorData: tt(new Uint8Array(n.authenticatorData)),
            clientDataJSON: tt(new Uint8Array(n.clientDataJSON)),
            signature: tt(new Uint8Array(n.signature)),
            userHandle: n.userHandle ? tt(new Uint8Array(n.userHandle)) : void 0
        },
        type: "public-key",
        clientExtensionResults: s,
        authenticatorAttachment: (e = r.authenticatorAttachment) !== null && e !== void 0 ? e : void 0
    }
}

function xo(t) {
    return t === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(t)
}

function Un() {
    var t, e;
    return !!(ce() && "PublicKeyCredential" in window && window.PublicKeyCredential && "credentials" in navigator && typeof((t = navigator ? .credentials) === null || t === void 0 ? void 0 : t.create) == "function" && typeof((e = navigator ? .credentials) === null || e === void 0 ? void 0 : e.get) == "function")
}
async function Ch(t) {
    try {
        const e = await navigator.credentials.create(t);
        return e ? e instanceof PublicKeyCredential ? {
            data: e,
            error: null
        } : {
            data: null,
            error: new lr("Browser returned unexpected credential type", e)
        } : {
            data: null,
            error: new lr("Empty credential response", e)
        }
    } catch (e) {
        return {
            data: null,
            error: wh({
                error: e,
                options: t
            })
        }
    }
}
async function Ah(t) {
    try {
        const e = await navigator.credentials.get(t);
        return e ? e instanceof PublicKeyCredential ? {
            data: e,
            error: null
        } : {
            data: null,
            error: new lr("Browser returned unexpected credential type", e)
        } : {
            data: null,
            error: new lr("Empty credential response", e)
        }
    } catch (e) {
        return {
            data: null,
            error: xh({
                error: e,
                options: t
            })
        }
    }
}
const Nh = {
        hints: ["security-key"],
        authenticatorSelection: {
            authenticatorAttachment: "cross-platform",
            requireResidentKey: !1,
            userVerification: "preferred",
            residentKey: "discouraged"
        },
        attestation: "direct"
    },
    Rh = {
        userVerification: "preferred",
        hints: ["security-key"],
        attestation: "direct"
    };

function cr(...t) {
    const e = n => n !== null && typeof n == "object" && !Array.isArray(n),
        r = n => n instanceof ArrayBuffer || ArrayBuffer.isView(n),
        s = {};
    for (const n of t)
        if (n)
            for (const a in n) {
                const i = n[a];
                if (i !== void 0)
                    if (Array.isArray(i)) s[a] = i;
                    else if (r(i)) s[a] = i;
                else if (e(i)) {
                    const l = s[a];
                    e(l) ? s[a] = cr(l, i) : s[a] = cr(i)
                } else s[a] = i
            }
    return s
}

function Oh(t, e) {
    return cr(Nh, t, e || {})
}

function Ph(t, e) {
    return cr(Rh, t, e || {})
}
class Ih {
    constructor(e) {
        this.client = e, this.enroll = this._enroll.bind(this), this.challenge = this._challenge.bind(this), this.verify = this._verify.bind(this), this.authenticate = this._authenticate.bind(this), this.register = this._register.bind(this)
    }
    async _enroll(e) {
        return this.client.mfa.enroll(Object.assign(Object.assign({}, e), {
            factorType: "webauthn"
        }))
    }
    async _challenge({
        factorId: e,
        webauthn: r,
        friendlyName: s,
        signal: n
    }, a) {
        try {
            const {
                data: i,
                error: l
            } = await this.client.mfa.challenge({
                factorId: e,
                webauthn: r
            });
            if (!i) return {
                data: null,
                error: l
            };
            const c = n ? ? kh.createNewAbortSignal();
            if (i.webauthn.type === "create") {
                const {
                    user: d
                } = i.webauthn.credential_options.publicKey;
                d.name || (d.name = `${d.id}:${s}`), d.displayName || (d.displayName = d.name)
            }
            switch (i.webauthn.type) {
                case "create":
                    {
                        const d = Oh(i.webauthn.credential_options.publicKey, a ? .create),
                            {
                                data: h,
                                error: m
                            } = await Ch({
                                publicKey: d,
                                signal: c
                            });
                        return h ? {
                            data: {
                                factorId: e,
                                challengeId: i.id,
                                webauthn: {
                                    type: i.webauthn.type,
                                    credential_response: h
                                }
                            },
                            error: null
                        } : {
                            data: null,
                            error: m
                        }
                    }
                case "request":
                    {
                        const d = Ph(i.webauthn.credential_options.publicKey, a ? .request),
                            {
                                data: h,
                                error: m
                            } = await Ah(Object.assign(Object.assign({}, i.webauthn.credential_options), {
                                publicKey: d,
                                signal: c
                            }));
                        return h ? {
                            data: {
                                factorId: e,
                                challengeId: i.id,
                                webauthn: {
                                    type: i.webauthn.type,
                                    credential_response: h
                                }
                            },
                            error: null
                        } : {
                            data: null,
                            error: m
                        }
                    }
            }
        } catch (i) {
            return T(i) ? {
                data: null,
                error: i
            } : {
                data: null,
                error: new Qe("Unexpected error in challenge", i)
            }
        }
    }
    async _verify({
        challengeId: e,
        factorId: r,
        webauthn: s
    }) {
        return this.client.mfa.verify({
            factorId: r,
            challengeId: e,
            webauthn: s
        })
    }
    async _authenticate({
        factorId: e,
        webauthn: {
            rpId: r = typeof window < "u" ? window.location.hostname : void 0,
            rpOrigins: s = typeof window < "u" ? [window.location.origin] : void 0,
            signal: n
        } = {}
    }, a) {
        if (!r) return {
            data: null,
            error: new Bt("rpId is required for WebAuthn authentication")
        };
        try {
            if (!Un()) return {
                data: null,
                error: new Qe("Browser does not support WebAuthn", null)
            };
            const {
                data: i,
                error: l
            } = await this.challenge({
                factorId: e,
                webauthn: {
                    rpId: r,
                    rpOrigins: s
                },
                signal: n
            }, {
                request: a
            });
            if (!i) return {
                data: null,
                error: l
            };
            const {
                webauthn: c
            } = i;
            return this._verify({
                factorId: e,
                challengeId: i.challengeId,
                webauthn: {
                    type: c.type,
                    rpId: r,
                    rpOrigins: s,
                    credential_response: c.credential_response
                }
            })
        } catch (i) {
            return T(i) ? {
                data: null,
                error: i
            } : {
                data: null,
                error: new Qe("Unexpected error in authenticate", i)
            }
        }
    }
    async _register({
        friendlyName: e,
        webauthn: {
            rpId: r = typeof window < "u" ? window.location.hostname : void 0,
            rpOrigins: s = typeof window < "u" ? [window.location.origin] : void 0,
            signal: n
        } = {}
    }, a) {
        if (!r) return {
            data: null,
            error: new Bt("rpId is required for WebAuthn registration")
        };
        try {
            if (!Un()) return {
                data: null,
                error: new Qe("Browser does not support WebAuthn", null)
            };
            const {
                data: i,
                error: l
            } = await this._enroll({
                friendlyName: e
            });
            if (!i) return await this.client.mfa.listFactors().then(h => {
                var m;
                return (m = h.data) === null || m === void 0 ? void 0 : m.all.find(g => g.factor_type === "webauthn" && g.friendly_name === e && g.status !== "unverified")
            }).then(h => h ? this.client.mfa.unenroll({
                factorId: h ? .id
            }) : void 0), {
                data: null,
                error: l
            };
            const {
                data: c,
                error: d
            } = await this._challenge({
                factorId: i.id,
                friendlyName: i.friendly_name,
                webauthn: {
                    rpId: r,
                    rpOrigins: s
                },
                signal: n
            }, {
                create: a
            });
            return c ? this._verify({
                factorId: i.id,
                challengeId: c.challengeId,
                webauthn: {
                    rpId: r,
                    rpOrigins: s,
                    type: c.webauthn.type,
                    credential_response: c.webauthn.credential_response
                }
            }) : {
                data: null,
                error: d
            }
        } catch (i) {
            return T(i) ? {
                data: null,
                error: i
            } : {
                data: null,
                error: new Qe("Unexpected error in register", i)
            }
        }
    }
}
gh();
const $h = {
    url: Nu,
    storageKey: Ru,
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    headers: Ou,
    flowType: "implicit",
    debug: !1,
    hasCustomAuthorizationHeader: !1,
    throwOnError: !1,
    lockAcquireTimeout: 1e4
};
async function zn(t, e, r) {
    return await r()
}
const ht = {};
class qt {
    get jwks() {
        var e, r;
        return (r = (e = ht[this.storageKey]) === null || e === void 0 ? void 0 : e.jwks) !== null && r !== void 0 ? r : {
            keys: []
        }
    }
    set jwks(e) {
        ht[this.storageKey] = Object.assign(Object.assign({}, ht[this.storageKey]), {
            jwks: e
        })
    }
    get jwks_cached_at() {
        var e, r;
        return (r = (e = ht[this.storageKey]) === null || e === void 0 ? void 0 : e.cachedAt) !== null && r !== void 0 ? r : Number.MIN_SAFE_INTEGER
    }
    set jwks_cached_at(e) {
        ht[this.storageKey] = Object.assign(Object.assign({}, ht[this.storageKey]), {
            cachedAt: e
        })
    }
    constructor(e) {
        var r, s, n;
        this.userStorage = null, this.memoryStorage = null, this.stateChangeEmitters = new Map, this.autoRefreshTicker = null, this.autoRefreshTickTimeout = null, this.visibilityChangedCallback = null, this.refreshingDeferred = null, this.initializePromise = null, this.detectSessionInUrl = !0, this.hasCustomAuthorizationHeader = !1, this.suppressGetSessionWarning = !1, this.lockAcquired = !1, this.pendingInLock = [], this.broadcastChannel = null, this.logger = console.log;
        const a = Object.assign(Object.assign({}, $h), e);
        if (this.storageKey = a.storageKey, this.instanceID = (r = qt.nextInstanceID[this.storageKey]) !== null && r !== void 0 ? r : 0, qt.nextInstanceID[this.storageKey] = this.instanceID + 1, this.logDebugMessages = !!a.debug, typeof a.debug == "function" && (this.logger = a.debug), this.instanceID > 0 && ce()) {
            const i = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
            console.warn(i), this.logDebugMessages && console.trace(i)
        }
        if (this.persistSession = a.persistSession, this.autoRefreshToken = a.autoRefreshToken, this.admin = new fh({
                url: a.url,
                headers: a.headers,
                fetch: a.fetch
            }), this.url = a.url, this.headers = a.headers, this.fetch = vo(a.fetch), this.lock = a.lock || zn, this.detectSessionInUrl = a.detectSessionInUrl, this.flowType = a.flowType, this.hasCustomAuthorizationHeader = a.hasCustomAuthorizationHeader, this.throwOnError = a.throwOnError, this.lockAcquireTimeout = a.lockAcquireTimeout, a.lock ? this.lock = a.lock : this.persistSession && ce() && (!((s = globalThis ? .navigator) === null || s === void 0) && s.locks) ? this.lock = ph : this.lock = zn, this.jwks || (this.jwks = {
                keys: []
            }, this.jwks_cached_at = Number.MIN_SAFE_INTEGER), this.mfa = {
                verify: this._verify.bind(this),
                enroll: this._enroll.bind(this),
                unenroll: this._unenroll.bind(this),
                challenge: this._challenge.bind(this),
                listFactors: this._listFactors.bind(this),
                challengeAndVerify: this._challengeAndVerify.bind(this),
                getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
                webauthn: new Ih(this)
            }, this.oauth = {
                getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
                approveAuthorization: this._approveAuthorization.bind(this),
                denyAuthorization: this._denyAuthorization.bind(this),
                listGrants: this._listOAuthGrants.bind(this),
                revokeGrant: this._revokeOAuthGrant.bind(this)
            }, this.persistSession ? (a.storage ? this.storage = a.storage : yo() ? this.storage = globalThis.localStorage : (this.memoryStorage = {}, this.storage = Ln(this.memoryStorage)), a.userStorage && (this.userStorage = a.userStorage)) : (this.memoryStorage = {}, this.storage = Ln(this.memoryStorage)), ce() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
            try {
                this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey)
            } catch (i) {
                console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", i)
            }(n = this.broadcastChannel) === null || n === void 0 || n.addEventListener("message", async i => {
                this._debug("received broadcast notification from other tab or client", i), await this._notifyAllSubscribers(i.data.event, i.data.session, !1)
            })
        }
        this.initialize()
    }
    isThrowOnErrorEnabled() {
        return this.throwOnError
    }
    _returnResult(e) {
        if (this.throwOnError && e && e.error) throw e.error;
        return e
    }
    _logPrefix() {
        return `GoTrueClient@${this.storageKey}:${this.instanceID} (${mo}) ${new Date().toISOString()}`
    }
    _debug(...e) {
        return this.logDebugMessages && this.logger(this._logPrefix(), ...e), this
    }
    async initialize() {
        return this.initializePromise ? await this.initializePromise : (this.initializePromise = (async () => await this._acquireLock(this.lockAcquireTimeout, async () => await this._initialize()))(), await this.initializePromise)
    }
    async _initialize() {
        var e;
        try {
            let r = {},
                s = "none";
            if (ce() && (r = Wu(window.location.href), this._isImplicitGrantCallback(r) ? s = "implicit" : await this._isPKCECallback(r) && (s = "pkce")), ce() && this.detectSessionInUrl && s !== "none") {
                const {
                    data: n,
                    error: a
                } = await this._getSessionFromURL(r, s);
                if (a) {
                    if (this._debug("#_initialize()", "error detecting session from URL", a), Uu(a)) {
                        const c = (e = a.details) === null || e === void 0 ? void 0 : e.code;
                        if (c === "identity_already_exists" || c === "identity_not_found" || c === "single_identity_not_deletable") return {
                            error: a
                        }
                    }
                    return {
                        error: a
                    }
                }
                const {
                    session: i,
                    redirectType: l
                } = n;
                return this._debug("#_initialize()", "detected session in URL", i, "redirect type", l), await this._saveSession(i), setTimeout(async () => {
                    l === "recovery" ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", i) : await this._notifyAllSubscribers("SIGNED_IN", i)
                }, 0), {
                    error: null
                }
            }
            return await this._recoverAndRefresh(), {
                error: null
            }
        } catch (r) {
            return T(r) ? this._returnResult({
                error: r
            }) : this._returnResult({
                error: new Qe("Unexpected error during initialization", r)
            })
        } finally {
            await this._handleVisibilityChange(), this._debug("#_initialize()", "end")
        }
    }
    async signInAnonymously(e) {
        var r, s, n;
        try {
            const a = await S(this.fetch, "POST", `${this.url}/signup`, {
                    headers: this.headers,
                    body: {
                        data: (s = (r = e ? .options) === null || r === void 0 ? void 0 : r.data) !== null && s !== void 0 ? s : {},
                        gotrue_meta_security: {
                            captcha_token: (n = e ? .options) === null || n === void 0 ? void 0 : n.captchaToken
                        }
                    },
                    xform: Se
                }),
                {
                    data: i,
                    error: l
                } = a;
            if (l || !i) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: l
            });
            const c = i.session,
                d = i.user;
            return i.session && (await this._saveSession(i.session), await this._notifyAllSubscribers("SIGNED_IN", c)), this._returnResult({
                data: {
                    user: d,
                    session: c
                },
                error: null
            })
        } catch (a) {
            if (T(a)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: a
            });
            throw a
        }
    }
    async signUp(e) {
        var r, s, n;
        try {
            let a;
            if ("email" in e) {
                const {
                    email: h,
                    password: m,
                    options: g
                } = e;
                let u = null,
                    y = null;
                this.flowType === "pkce" && ([u, y] = await ct(this.storage, this.storageKey)), a = await S(this.fetch, "POST", `${this.url}/signup`, {
                    headers: this.headers,
                    redirectTo: g ? .emailRedirectTo,
                    body: {
                        email: h,
                        password: m,
                        data: (r = g ? .data) !== null && r !== void 0 ? r : {},
                        gotrue_meta_security: {
                            captcha_token: g ? .captchaToken
                        },
                        code_challenge: u,
                        code_challenge_method: y
                    },
                    xform: Se
                })
            } else if ("phone" in e) {
                const {
                    phone: h,
                    password: m,
                    options: g
                } = e;
                a = await S(this.fetch, "POST", `${this.url}/signup`, {
                    headers: this.headers,
                    body: {
                        phone: h,
                        password: m,
                        data: (s = g ? .data) !== null && s !== void 0 ? s : {},
                        channel: (n = g ? .channel) !== null && n !== void 0 ? n : "sms",
                        gotrue_meta_security: {
                            captcha_token: g ? .captchaToken
                        }
                    },
                    xform: Se
                })
            } else throw new Xt("You must provide either an email or phone number and a password");
            const {
                data: i,
                error: l
            } = a;
            if (l || !i) return await le(this.storage, `${this.storageKey}-code-verifier`), this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: l
            });
            const c = i.session,
                d = i.user;
            return i.session && (await this._saveSession(i.session), await this._notifyAllSubscribers("SIGNED_IN", c)), this._returnResult({
                data: {
                    user: d,
                    session: c
                },
                error: null
            })
        } catch (a) {
            if (await le(this.storage, `${this.storageKey}-code-verifier`), T(a)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: a
            });
            throw a
        }
    }
    async signInWithPassword(e) {
        try {
            let r;
            if ("email" in e) {
                const {
                    email: a,
                    password: i,
                    options: l
                } = e;
                r = await S(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
                    headers: this.headers,
                    body: {
                        email: a,
                        password: i,
                        gotrue_meta_security: {
                            captcha_token: l ? .captchaToken
                        }
                    },
                    xform: $n
                })
            } else if ("phone" in e) {
                const {
                    phone: a,
                    password: i,
                    options: l
                } = e;
                r = await S(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
                    headers: this.headers,
                    body: {
                        phone: a,
                        password: i,
                        gotrue_meta_security: {
                            captcha_token: l ? .captchaToken
                        }
                    },
                    xform: $n
                })
            } else throw new Xt("You must provide either an email or phone number and a password");
            const {
                data: s,
                error: n
            } = r;
            if (n) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: n
            });
            if (!s || !s.session || !s.user) {
                const a = new lt;
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: a
                })
            }
            return s.session && (await this._saveSession(s.session), await this._notifyAllSubscribers("SIGNED_IN", s.session)), this._returnResult({
                data: Object.assign({
                    user: s.user,
                    session: s.session
                }, s.weak_password ? {
                    weakPassword: s.weak_password
                } : null),
                error: n
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: r
            });
            throw r
        }
    }
    async signInWithOAuth(e) {
        var r, s, n, a;
        return await this._handleProviderSignIn(e.provider, {
            redirectTo: (r = e.options) === null || r === void 0 ? void 0 : r.redirectTo,
            scopes: (s = e.options) === null || s === void 0 ? void 0 : s.scopes,
            queryParams: (n = e.options) === null || n === void 0 ? void 0 : n.queryParams,
            skipBrowserRedirect: (a = e.options) === null || a === void 0 ? void 0 : a.skipBrowserRedirect
        })
    }
    async exchangeCodeForSession(e) {
        return await this.initializePromise, this._acquireLock(this.lockAcquireTimeout, async () => this._exchangeCodeForSession(e))
    }
    async signInWithWeb3(e) {
        const {
            chain: r
        } = e;
        switch (r) {
            case "ethereum":
                return await this.signInWithEthereum(e);
            case "solana":
                return await this.signInWithSolana(e);
            default:
                throw new Error(`@supabase/auth-js: Unsupported chain "${r}"`)
        }
    }
    async signInWithEthereum(e) {
        var r, s, n, a, i, l, c, d, h, m, g;
        let u, y;
        if ("message" in e) u = e.message, y = e.signature;
        else {
            const {
                chain: f,
                wallet: v,
                statement: x,
                options: b
            } = e;
            let w;
            if (ce())
                if (typeof v == "object") w = v;
                else {
                    const H = window;
                    if ("ethereum" in H && typeof H.ethereum == "object" && "request" in H.ethereum && typeof H.ethereum.request == "function") w = H.ethereum;
                    else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")
                }
            else {
                if (typeof v != "object" || !b ? .url) throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
                w = v
            }
            const k = new URL((r = b ? .url) !== null && r !== void 0 ? r : window.location.href),
                C = await w.request({
                    method: "eth_requestAccounts"
                }).then(H => H).catch(() => {
                    throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")
                });
            if (!C || C.length === 0) throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");
            const j = wo(C[0]);
            let O = (s = b ? .signInWithEthereum) === null || s === void 0 ? void 0 : s.chainId;
            if (!O) {
                const H = await w.request({
                    method: "eth_chainId"
                });
                O = yh(H)
            }
            const V = {
                domain: k.host,
                address: j,
                statement: x,
                uri: k.href,
                version: "1",
                chainId: O,
                nonce: (n = b ? .signInWithEthereum) === null || n === void 0 ? void 0 : n.nonce,
                issuedAt: (i = (a = b ? .signInWithEthereum) === null || a === void 0 ? void 0 : a.issuedAt) !== null && i !== void 0 ? i : new Date,
                expirationTime: (l = b ? .signInWithEthereum) === null || l === void 0 ? void 0 : l.expirationTime,
                notBefore: (c = b ? .signInWithEthereum) === null || c === void 0 ? void 0 : c.notBefore,
                requestId: (d = b ? .signInWithEthereum) === null || d === void 0 ? void 0 : d.requestId,
                resources: (h = b ? .signInWithEthereum) === null || h === void 0 ? void 0 : h.resources
            };
            u = bh(V), y = await w.request({
                method: "personal_sign",
                params: [vh(u), j]
            })
        }
        try {
            const {
                data: f,
                error: v
            } = await S(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
                headers: this.headers,
                body: Object.assign({
                    chain: "ethereum",
                    message: u,
                    signature: y
                }, !((m = e.options) === null || m === void 0) && m.captchaToken ? {
                    gotrue_meta_security: {
                        captcha_token: (g = e.options) === null || g === void 0 ? void 0 : g.captchaToken
                    }
                } : null),
                xform: Se
            });
            if (v) throw v;
            if (!f || !f.session || !f.user) {
                const x = new lt;
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: x
                })
            }
            return f.session && (await this._saveSession(f.session), await this._notifyAllSubscribers("SIGNED_IN", f.session)), this._returnResult({
                data: Object.assign({}, f),
                error: v
            })
        } catch (f) {
            if (T(f)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: f
            });
            throw f
        }
    }
    async signInWithSolana(e) {
        var r, s, n, a, i, l, c, d, h, m, g, u;
        let y, f;
        if ("message" in e) y = e.message, f = e.signature;
        else {
            const {
                chain: v,
                wallet: x,
                statement: b,
                options: w
            } = e;
            let k;
            if (ce())
                if (typeof x == "object") k = x;
                else {
                    const j = window;
                    if ("solana" in j && typeof j.solana == "object" && ("signIn" in j.solana && typeof j.solana.signIn == "function" || "signMessage" in j.solana && typeof j.solana.signMessage == "function")) k = j.solana;
                    else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")
                }
            else {
                if (typeof x != "object" || !w ? .url) throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
                k = x
            }
            const C = new URL((r = w ? .url) !== null && r !== void 0 ? r : window.location.href);
            if ("signIn" in k && k.signIn) {
                const j = await k.signIn(Object.assign(Object.assign(Object.assign({
                    issuedAt: new Date().toISOString()
                }, w ? .signInWithSolana), {
                    version: "1",
                    domain: C.host,
                    uri: C.href
                }), b ? {
                    statement: b
                } : null));
                let O;
                if (Array.isArray(j) && j[0] && typeof j[0] == "object") O = j[0];
                else if (j && typeof j == "object" && "signedMessage" in j && "signature" in j) O = j;
                else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
                if ("signedMessage" in O && "signature" in O && (typeof O.signedMessage == "string" || O.signedMessage instanceof Uint8Array) && O.signature instanceof Uint8Array) y = typeof O.signedMessage == "string" ? O.signedMessage : new TextDecoder().decode(O.signedMessage), f = O.signature;
                else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")
            } else {
                if (!("signMessage" in k) || typeof k.signMessage != "function" || !("publicKey" in k) || typeof k != "object" || !k.publicKey || !("toBase58" in k.publicKey) || typeof k.publicKey.toBase58 != "function") throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
                y = [`${C.host} wants you to sign in with your Solana account:`, k.publicKey.toBase58(), ...b ? ["", b, ""] : [""], "Version: 1", `URI: ${C.href}`, `Issued At: ${(n=(s=w?.signInWithSolana)===null||s===void 0?void 0:s.issuedAt)!==null&&n!==void 0?n:new Date().toISOString()}`, ...!((a = w ? .signInWithSolana) === null || a === void 0) && a.notBefore ? [`Not Before: ${w.signInWithSolana.notBefore}`] : [], ...!((i = w ? .signInWithSolana) === null || i === void 0) && i.expirationTime ? [`Expiration Time: ${w.signInWithSolana.expirationTime}`] : [], ...!((l = w ? .signInWithSolana) === null || l === void 0) && l.chainId ? [`Chain ID: ${w.signInWithSolana.chainId}`] : [], ...!((c = w ? .signInWithSolana) === null || c === void 0) && c.nonce ? [`Nonce: ${w.signInWithSolana.nonce}`] : [], ...!((d = w ? .signInWithSolana) === null || d === void 0) && d.requestId ? [`Request ID: ${w.signInWithSolana.requestId}`] : [], ...!((m = (h = w ? .signInWithSolana) === null || h === void 0 ? void 0 : h.resources) === null || m === void 0) && m.length ? ["Resources", ...w.signInWithSolana.resources.map(O => `- ${O}`)] : []].join(`
`);
                const j = await k.signMessage(new TextEncoder().encode(y), "utf8");
                if (!j || !(j instanceof Uint8Array)) throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
                f = j
            }
        }
        try {
            const {
                data: v,
                error: x
            } = await S(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
                headers: this.headers,
                body: Object.assign({
                    chain: "solana",
                    message: y,
                    signature: tt(f)
                }, !((g = e.options) === null || g === void 0) && g.captchaToken ? {
                    gotrue_meta_security: {
                        captcha_token: (u = e.options) === null || u === void 0 ? void 0 : u.captchaToken
                    }
                } : null),
                xform: Se
            });
            if (x) throw x;
            if (!v || !v.session || !v.user) {
                const b = new lt;
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: b
                })
            }
            return v.session && (await this._saveSession(v.session), await this._notifyAllSubscribers("SIGNED_IN", v.session)), this._returnResult({
                data: Object.assign({}, v),
                error: x
            })
        } catch (v) {
            if (T(v)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: v
            });
            throw v
        }
    }
    async _exchangeCodeForSession(e) {
        const r = await Ge(this.storage, `${this.storageKey}-code-verifier`),
            [s, n] = (r ? ? "").split("/");
        try {
            if (!s && this.flowType === "pkce") throw new zu;
            const {
                data: a,
                error: i
            } = await S(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
                headers: this.headers,
                body: {
                    auth_code: e,
                    code_verifier: s
                },
                xform: Se
            });
            if (await le(this.storage, `${this.storageKey}-code-verifier`), i) throw i;
            if (!a || !a.session || !a.user) {
                const l = new lt;
                return this._returnResult({
                    data: {
                        user: null,
                        session: null,
                        redirectType: null
                    },
                    error: l
                })
            }
            return a.session && (await this._saveSession(a.session), await this._notifyAllSubscribers("SIGNED_IN", a.session)), this._returnResult({
                data: Object.assign(Object.assign({}, a), {
                    redirectType: n ? ? null
                }),
                error: i
            })
        } catch (a) {
            if (await le(this.storage, `${this.storageKey}-code-verifier`), T(a)) return this._returnResult({
                data: {
                    user: null,
                    session: null,
                    redirectType: null
                },
                error: a
            });
            throw a
        }
    }
    async signInWithIdToken(e) {
        try {
            const {
                options: r,
                provider: s,
                token: n,
                access_token: a,
                nonce: i
            } = e, l = await S(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
                headers: this.headers,
                body: {
                    provider: s,
                    id_token: n,
                    access_token: a,
                    nonce: i,
                    gotrue_meta_security: {
                        captcha_token: r ? .captchaToken
                    }
                },
                xform: Se
            }), {
                data: c,
                error: d
            } = l;
            if (d) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: d
            });
            if (!c || !c.session || !c.user) {
                const h = new lt;
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: h
                })
            }
            return c.session && (await this._saveSession(c.session), await this._notifyAllSubscribers("SIGNED_IN", c.session)), this._returnResult({
                data: c,
                error: d
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: r
            });
            throw r
        }
    }
    async signInWithOtp(e) {
        var r, s, n, a, i;
        try {
            if ("email" in e) {
                const {
                    email: l,
                    options: c
                } = e;
                let d = null,
                    h = null;
                this.flowType === "pkce" && ([d, h] = await ct(this.storage, this.storageKey));
                const {
                    error: m
                } = await S(this.fetch, "POST", `${this.url}/otp`, {
                    headers: this.headers,
                    body: {
                        email: l,
                        data: (r = c ? .data) !== null && r !== void 0 ? r : {},
                        create_user: (s = c ? .shouldCreateUser) !== null && s !== void 0 ? s : !0,
                        gotrue_meta_security: {
                            captcha_token: c ? .captchaToken
                        },
                        code_challenge: d,
                        code_challenge_method: h
                    },
                    redirectTo: c ? .emailRedirectTo
                });
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: m
                })
            }
            if ("phone" in e) {
                const {
                    phone: l,
                    options: c
                } = e, {
                    data: d,
                    error: h
                } = await S(this.fetch, "POST", `${this.url}/otp`, {
                    headers: this.headers,
                    body: {
                        phone: l,
                        data: (n = c ? .data) !== null && n !== void 0 ? n : {},
                        create_user: (a = c ? .shouldCreateUser) !== null && a !== void 0 ? a : !0,
                        gotrue_meta_security: {
                            captcha_token: c ? .captchaToken
                        },
                        channel: (i = c ? .channel) !== null && i !== void 0 ? i : "sms"
                    }
                });
                return this._returnResult({
                    data: {
                        user: null,
                        session: null,
                        messageId: d ? .message_id
                    },
                    error: h
                })
            }
            throw new Xt("You must provide either an email or phone number.")
        } catch (l) {
            if (await le(this.storage, `${this.storageKey}-code-verifier`), T(l)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: l
            });
            throw l
        }
    }
    async verifyOtp(e) {
        var r, s;
        try {
            let n, a;
            "options" in e && (n = (r = e.options) === null || r === void 0 ? void 0 : r.redirectTo, a = (s = e.options) === null || s === void 0 ? void 0 : s.captchaToken);
            const {
                data: i,
                error: l
            } = await S(this.fetch, "POST", `${this.url}/verify`, {
                headers: this.headers,
                body: Object.assign(Object.assign({}, e), {
                    gotrue_meta_security: {
                        captcha_token: a
                    }
                }),
                redirectTo: n,
                xform: Se
            });
            if (l) throw l;
            if (!i) throw new Error("An error occurred on token verification.");
            const c = i.session,
                d = i.user;
            return c ? .access_token && (await this._saveSession(c), await this._notifyAllSubscribers(e.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", c)), this._returnResult({
                data: {
                    user: d,
                    session: c
                },
                error: null
            })
        } catch (n) {
            if (T(n)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: n
            });
            throw n
        }
    }
    async signInWithSSO(e) {
        var r, s, n, a, i;
        try {
            let l = null,
                c = null;
            this.flowType === "pkce" && ([l, c] = await ct(this.storage, this.storageKey));
            const d = await S(this.fetch, "POST", `${this.url}/sso`, {
                body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in e ? {
                    provider_id: e.providerId
                } : null), "domain" in e ? {
                    domain: e.domain
                } : null), {
                    redirect_to: (s = (r = e.options) === null || r === void 0 ? void 0 : r.redirectTo) !== null && s !== void 0 ? s : void 0
                }), !((n = e ? .options) === null || n === void 0) && n.captchaToken ? {
                    gotrue_meta_security: {
                        captcha_token: e.options.captchaToken
                    }
                } : null), {
                    skip_http_redirect: !0,
                    code_challenge: l,
                    code_challenge_method: c
                }),
                headers: this.headers,
                xform: dh
            });
            return !((a = d.data) === null || a === void 0) && a.url && ce() && !(!((i = e.options) === null || i === void 0) && i.skipBrowserRedirect) && window.location.assign(d.data.url), this._returnResult(d)
        } catch (l) {
            if (await le(this.storage, `${this.storageKey}-code-verifier`), T(l)) return this._returnResult({
                data: null,
                error: l
            });
            throw l
        }
    }
    async reauthenticate() {
        return await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => await this._reauthenticate())
    }
    async _reauthenticate() {
        try {
            return await this._useSession(async e => {
                const {
                    data: {
                        session: r
                    },
                    error: s
                } = e;
                if (s) throw s;
                if (!r) throw new pe;
                const {
                    error: n
                } = await S(this.fetch, "GET", `${this.url}/reauthenticate`, {
                    headers: this.headers,
                    jwt: r.access_token
                });
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: n
                })
            })
        } catch (e) {
            if (T(e)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: e
            });
            throw e
        }
    }
    async resend(e) {
        try {
            const r = `${this.url}/resend`;
            if ("email" in e) {
                const {
                    email: s,
                    type: n,
                    options: a
                } = e, {
                    error: i
                } = await S(this.fetch, "POST", r, {
                    headers: this.headers,
                    body: {
                        email: s,
                        type: n,
                        gotrue_meta_security: {
                            captcha_token: a ? .captchaToken
                        }
                    },
                    redirectTo: a ? .emailRedirectTo
                });
                return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: i
                })
            } else if ("phone" in e) {
                const {
                    phone: s,
                    type: n,
                    options: a
                } = e, {
                    data: i,
                    error: l
                } = await S(this.fetch, "POST", r, {
                    headers: this.headers,
                    body: {
                        phone: s,
                        type: n,
                        gotrue_meta_security: {
                            captcha_token: a ? .captchaToken
                        }
                    }
                });
                return this._returnResult({
                    data: {
                        user: null,
                        session: null,
                        messageId: i ? .message_id
                    },
                    error: l
                })
            }
            throw new Xt("You must provide either an email or phone number and a type")
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: r
            });
            throw r
        }
    }
    async getSession() {
        return await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => this._useSession(async r => r))
    }
    async _acquireLock(e, r) {
        this._debug("#_acquireLock", "begin", e);
        try {
            if (this.lockAcquired) {
                const s = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve(),
                    n = (async () => (await s, await r()))();
                return this.pendingInLock.push((async () => {
                    try {
                        await n
                    } catch {}
                })()), n
            }
            return await this.lock(`lock:${this.storageKey}`, e, async () => {
                this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
                try {
                    this.lockAcquired = !0;
                    const s = r();
                    for (this.pendingInLock.push((async () => {
                            try {
                                await s
                            } catch {}
                        })()), await s; this.pendingInLock.length;) {
                        const n = [...this.pendingInLock];
                        await Promise.all(n), this.pendingInLock.splice(0, n.length)
                    }
                    return await s
                } finally {
                    this._debug("#_acquireLock", "lock released for storage key", this.storageKey), this.lockAcquired = !1
                }
            })
        } finally {
            this._debug("#_acquireLock", "end")
        }
    }
    async _useSession(e) {
        this._debug("#_useSession", "begin");
        try {
            const r = await this.__loadSession();
            return await e(r)
        } finally {
            this._debug("#_useSession", "end")
        }
    }
    async __loadSession() {
        this._debug("#__loadSession()", "begin"), this.lockAcquired || this._debug("#__loadSession()", "used outside of an acquired lock!", new Error().stack);
        try {
            let e = null;
            const r = await Ge(this.storage, this.storageKey);
            if (this._debug("#getSession()", "session from storage", r), r !== null && (this._isValidSession(r) ? e = r : (this._debug("#getSession()", "session from storage is not valid"), await this._removeSession())), !e) return {
                data: {
                    session: null
                },
                error: null
            };
            const s = e.expires_at ? e.expires_at * 1e3 - Date.now() < qr : !1;
            if (this._debug("#__loadSession()", `session has${s?"":" not"} expired`, "expires_at", e.expires_at), !s) {
                if (this.userStorage) {
                    const i = await Ge(this.userStorage, this.storageKey + "-user");
                    i ? .user ? e.user = i.user : e.user = Hr()
                }
                if (this.storage.isServer && e.user && !e.user.__isUserNotAvailableProxy) {
                    const i = {
                        value: this.suppressGetSessionWarning
                    };
                    e.user = oh(e.user, i), i.value && (this.suppressGetSessionWarning = !0)
                }
                return {
                    data: {
                        session: e
                    },
                    error: null
                }
            }
            const {
                data: n,
                error: a
            } = await this._callRefreshToken(e.refresh_token);
            return a ? this._returnResult({
                data: {
                    session: null
                },
                error: a
            }) : this._returnResult({
                data: {
                    session: n
                },
                error: null
            })
        } finally {
            this._debug("#__loadSession()", "end")
        }
    }
    async getUser(e) {
        if (e) return await this._getUser(e);
        await this.initializePromise;
        const r = await this._acquireLock(this.lockAcquireTimeout, async () => await this._getUser());
        return r.data.user && (this.suppressGetSessionWarning = !0), r
    }
    async _getUser(e) {
        try {
            return e ? await S(this.fetch, "GET", `${this.url}/user`, {
                headers: this.headers,
                jwt: e,
                xform: Ve
            }) : await this._useSession(async r => {
                var s, n, a;
                const {
                    data: i,
                    error: l
                } = r;
                if (l) throw l;
                return !(!((s = i.session) === null || s === void 0) && s.access_token) && !this.hasCustomAuthorizationHeader ? {
                    data: {
                        user: null
                    },
                    error: new pe
                } : await S(this.fetch, "GET", `${this.url}/user`, {
                    headers: this.headers,
                    jwt: (a = (n = i.session) === null || n === void 0 ? void 0 : n.access_token) !== null && a !== void 0 ? a : void 0,
                    xform: Ve
                })
            })
        } catch (r) {
            if (T(r)) return Lu(r) && (await this._removeSession(), await le(this.storage, `${this.storageKey}-code-verifier`)), this._returnResult({
                data: {
                    user: null
                },
                error: r
            });
            throw r
        }
    }
    async updateUser(e, r = {}) {
        return await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => await this._updateUser(e, r))
    }
    async _updateUser(e, r = {}) {
        try {
            return await this._useSession(async s => {
                const {
                    data: n,
                    error: a
                } = s;
                if (a) throw a;
                if (!n.session) throw new pe;
                const i = n.session;
                let l = null,
                    c = null;
                this.flowType === "pkce" && e.email != null && ([l, c] = await ct(this.storage, this.storageKey));
                const {
                    data: d,
                    error: h
                } = await S(this.fetch, "PUT", `${this.url}/user`, {
                    headers: this.headers,
                    redirectTo: r ? .emailRedirectTo,
                    body: Object.assign(Object.assign({}, e), {
                        code_challenge: l,
                        code_challenge_method: c
                    }),
                    jwt: i.access_token,
                    xform: Ve
                });
                if (h) throw h;
                return i.user = d.user, await this._saveSession(i), await this._notifyAllSubscribers("USER_UPDATED", i), this._returnResult({
                    data: {
                        user: i.user
                    },
                    error: null
                })
            })
        } catch (s) {
            if (await le(this.storage, `${this.storageKey}-code-verifier`), T(s)) return this._returnResult({
                data: {
                    user: null
                },
                error: s
            });
            throw s
        }
    }
    async setSession(e) {
        return await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => await this._setSession(e))
    }
    async _setSession(e) {
        try {
            if (!e.access_token || !e.refresh_token) throw new pe;
            const r = Date.now() / 1e3;
            let s = r,
                n = !0,
                a = null;
            const {
                payload: i
            } = Vr(e.access_token);
            if (i.exp && (s = i.exp, n = s <= r), n) {
                const {
                    data: l,
                    error: c
                } = await this._callRefreshToken(e.refresh_token);
                if (c) return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: c
                });
                if (!l) return {
                    data: {
                        user: null,
                        session: null
                    },
                    error: null
                };
                a = l
            } else {
                const {
                    data: l,
                    error: c
                } = await this._getUser(e.access_token);
                if (c) throw c;
                a = {
                    access_token: e.access_token,
                    refresh_token: e.refresh_token,
                    user: l.user,
                    token_type: "bearer",
                    expires_in: s - r,
                    expires_at: s
                }, await this._saveSession(a), await this._notifyAllSubscribers("SIGNED_IN", a)
            }
            return this._returnResult({
                data: {
                    user: a.user,
                    session: a
                },
                error: null
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: {
                    session: null,
                    user: null
                },
                error: r
            });
            throw r
        }
    }
    async refreshSession(e) {
        return await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => await this._refreshSession(e))
    }
    async _refreshSession(e) {
        try {
            return await this._useSession(async r => {
                var s;
                if (!e) {
                    const {
                        data: i,
                        error: l
                    } = r;
                    if (l) throw l;
                    e = (s = i.session) !== null && s !== void 0 ? s : void 0
                }
                if (!e ? .refresh_token) throw new pe;
                const {
                    data: n,
                    error: a
                } = await this._callRefreshToken(e.refresh_token);
                return a ? this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: a
                }) : n ? this._returnResult({
                    data: {
                        user: n.user,
                        session: n
                    },
                    error: null
                }) : this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: null
                })
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: {
                    user: null,
                    session: null
                },
                error: r
            });
            throw r
        }
    }
    async _getSessionFromURL(e, r) {
        try {
            if (!ce()) throw new Zt("No browser detected.");
            if (e.error || e.error_description || e.error_code) throw new Zt(e.error_description || "Error in URL with unspecified error_description", {
                error: e.error || "unspecified_error",
                code: e.error_code || "unspecified_code"
            });
            switch (r) {
                case "implicit":
                    if (this.flowType === "pkce") throw new Cn("Not a valid PKCE flow url.");
                    break;
                case "pkce":
                    if (this.flowType === "implicit") throw new Zt("Not a valid implicit grant flow url.");
                    break;
                default:
            }
            if (r === "pkce") {
                if (this._debug("#_initialize()", "begin", "is PKCE flow", !0), !e.code) throw new Cn("No code detected.");
                const {
                    data: b,
                    error: w
                } = await this._exchangeCodeForSession(e.code);
                if (w) throw w;
                const k = new URL(window.location.href);
                return k.searchParams.delete("code"), window.history.replaceState(window.history.state, "", k.toString()), {
                    data: {
                        session: b.session,
                        redirectType: null
                    },
                    error: null
                }
            }
            const {
                provider_token: s,
                provider_refresh_token: n,
                access_token: a,
                refresh_token: i,
                expires_in: l,
                expires_at: c,
                token_type: d
            } = e;
            if (!a || !l || !i || !d) throw new Zt("No session defined in URL");
            const h = Math.round(Date.now() / 1e3),
                m = parseInt(l);
            let g = h + m;
            c && (g = parseInt(c));
            const u = g - h;
            u * 1e3 <= mt && console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${u}s, should have been closer to ${m}s`);
            const y = g - m;
            h - y >= 120 ? console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", y, g, h) : h - y < 0 && console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", y, g, h);
            const {
                data: f,
                error: v
            } = await this._getUser(a);
            if (v) throw v;
            const x = {
                provider_token: s,
                provider_refresh_token: n,
                access_token: a,
                expires_in: m,
                expires_at: g,
                refresh_token: i,
                token_type: d,
                user: f.user
            };
            return window.location.hash = "", this._debug("#_getSessionFromURL()", "clearing window.location.hash"), this._returnResult({
                data: {
                    session: x,
                    redirectType: e.type
                },
                error: null
            })
        } catch (s) {
            if (T(s)) return this._returnResult({
                data: {
                    session: null,
                    redirectType: null
                },
                error: s
            });
            throw s
        }
    }
    _isImplicitGrantCallback(e) {
        return typeof this.detectSessionInUrl == "function" ? this.detectSessionInUrl(new URL(window.location.href), e) : !!(e.access_token || e.error_description)
    }
    async _isPKCECallback(e) {
        const r = await Ge(this.storage, `${this.storageKey}-code-verifier`);
        return !!(e.code && r)
    }
    async signOut(e = {
        scope: "global"
    }) {
        return await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => await this._signOut(e))
    }
    async _signOut({
        scope: e
    } = {
        scope: "global"
    }) {
        return await this._useSession(async r => {
            var s;
            const {
                data: n,
                error: a
            } = r;
            if (a) return this._returnResult({
                error: a
            });
            const i = (s = n.session) === null || s === void 0 ? void 0 : s.access_token;
            if (i) {
                const {
                    error: l
                } = await this.admin.signOut(i, e);
                if (l && !(Du(l) && (l.status === 404 || l.status === 401 || l.status === 403))) return this._returnResult({
                    error: l
                })
            }
            return e !== "others" && (await this._removeSession(), await le(this.storage, `${this.storageKey}-code-verifier`)), this._returnResult({
                error: null
            })
        })
    }
    onAuthStateChange(e) {
        const r = Ku(),
            s = {
                id: r,
                callback: e,
                unsubscribe: () => {
                    this._debug("#unsubscribe()", "state change callback with id removed", r), this.stateChangeEmitters.delete(r)
                }
            };
        return this._debug("#onAuthStateChange()", "registered callback with id", r), this.stateChangeEmitters.set(r, s), (async () => (await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => {
            this._emitInitialSession(r)
        })))(), {
            data: {
                subscription: s
            }
        }
    }
    async _emitInitialSession(e) {
        return await this._useSession(async r => {
            var s, n;
            try {
                const {
                    data: {
                        session: a
                    },
                    error: i
                } = r;
                if (i) throw i;
                await ((s = this.stateChangeEmitters.get(e)) === null || s === void 0 ? void 0 : s.callback("INITIAL_SESSION", a)), this._debug("INITIAL_SESSION", "callback id", e, "session", a)
            } catch (a) {
                await ((n = this.stateChangeEmitters.get(e)) === null || n === void 0 ? void 0 : n.callback("INITIAL_SESSION", null)), this._debug("INITIAL_SESSION", "callback id", e, "error", a), console.error(a)
            }
        })
    }
    async resetPasswordForEmail(e, r = {}) {
        let s = null,
            n = null;
        this.flowType === "pkce" && ([s, n] = await ct(this.storage, this.storageKey, !0));
        try {
            return await S(this.fetch, "POST", `${this.url}/recover`, {
                body: {
                    email: e,
                    code_challenge: s,
                    code_challenge_method: n,
                    gotrue_meta_security: {
                        captcha_token: r.captchaToken
                    }
                },
                headers: this.headers,
                redirectTo: r.redirectTo
            })
        } catch (a) {
            if (await le(this.storage, `${this.storageKey}-code-verifier`), T(a)) return this._returnResult({
                data: null,
                error: a
            });
            throw a
        }
    }
    async getUserIdentities() {
        var e;
        try {
            const {
                data: r,
                error: s
            } = await this.getUser();
            if (s) throw s;
            return this._returnResult({
                data: {
                    identities: (e = r.user.identities) !== null && e !== void 0 ? e : []
                },
                error: null
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: null,
                error: r
            });
            throw r
        }
    }
    async linkIdentity(e) {
        return "token" in e ? this.linkIdentityIdToken(e) : this.linkIdentityOAuth(e)
    }
    async linkIdentityOAuth(e) {
        var r;
        try {
            const {
                data: s,
                error: n
            } = await this._useSession(async a => {
                var i, l, c, d, h;
                const {
                    data: m,
                    error: g
                } = a;
                if (g) throw g;
                const u = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, e.provider, {
                    redirectTo: (i = e.options) === null || i === void 0 ? void 0 : i.redirectTo,
                    scopes: (l = e.options) === null || l === void 0 ? void 0 : l.scopes,
                    queryParams: (c = e.options) === null || c === void 0 ? void 0 : c.queryParams,
                    skipBrowserRedirect: !0
                });
                return await S(this.fetch, "GET", u, {
                    headers: this.headers,
                    jwt: (h = (d = m.session) === null || d === void 0 ? void 0 : d.access_token) !== null && h !== void 0 ? h : void 0
                })
            });
            if (n) throw n;
            return ce() && !(!((r = e.options) === null || r === void 0) && r.skipBrowserRedirect) && window.location.assign(s ? .url), this._returnResult({
                data: {
                    provider: e.provider,
                    url: s ? .url
                },
                error: null
            })
        } catch (s) {
            if (T(s)) return this._returnResult({
                data: {
                    provider: e.provider,
                    url: null
                },
                error: s
            });
            throw s
        }
    }
    async linkIdentityIdToken(e) {
        return await this._useSession(async r => {
            var s;
            try {
                const {
                    error: n,
                    data: {
                        session: a
                    }
                } = r;
                if (n) throw n;
                const {
                    options: i,
                    provider: l,
                    token: c,
                    access_token: d,
                    nonce: h
                } = e, m = await S(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
                    headers: this.headers,
                    jwt: (s = a ? .access_token) !== null && s !== void 0 ? s : void 0,
                    body: {
                        provider: l,
                        id_token: c,
                        access_token: d,
                        nonce: h,
                        link_identity: !0,
                        gotrue_meta_security: {
                            captcha_token: i ? .captchaToken
                        }
                    },
                    xform: Se
                }), {
                    data: g,
                    error: u
                } = m;
                return u ? this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: u
                }) : !g || !g.session || !g.user ? this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: new lt
                }) : (g.session && (await this._saveSession(g.session), await this._notifyAllSubscribers("USER_UPDATED", g.session)), this._returnResult({
                    data: g,
                    error: u
                }))
            } catch (n) {
                if (await le(this.storage, `${this.storageKey}-code-verifier`), T(n)) return this._returnResult({
                    data: {
                        user: null,
                        session: null
                    },
                    error: n
                });
                throw n
            }
        })
    }
    async unlinkIdentity(e) {
        try {
            return await this._useSession(async r => {
                var s, n;
                const {
                    data: a,
                    error: i
                } = r;
                if (i) throw i;
                return await S(this.fetch, "DELETE", `${this.url}/user/identities/${e.identity_id}`, {
                    headers: this.headers,
                    jwt: (n = (s = a.session) === null || s === void 0 ? void 0 : s.access_token) !== null && n !== void 0 ? n : void 0
                })
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: null,
                error: r
            });
            throw r
        }
    }
    async _refreshAccessToken(e) {
        const r = `#_refreshAccessToken(${e.substring(0,5)}...)`;
        this._debug(r, "begin");
        try {
            const s = Date.now();
            return await Yu(async n => (n > 0 && await Ju(200 * Math.pow(2, n - 1)), this._debug(r, "refreshing attempt", n), await S(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
                body: {
                    refresh_token: e
                },
                headers: this.headers,
                xform: Se
            })), (n, a) => {
                const i = 200 * Math.pow(2, n);
                return a && Fr(a) && Date.now() + i - s < mt
            })
        } catch (s) {
            if (this._debug(r, "error", s), T(s)) return this._returnResult({
                data: {
                    session: null,
                    user: null
                },
                error: s
            });
            throw s
        } finally {
            this._debug(r, "end")
        }
    }
    _isValidSession(e) {
        return typeof e == "object" && e !== null && "access_token" in e && "refresh_token" in e && "expires_at" in e
    }
    async _handleProviderSignIn(e, r) {
        const s = await this._getUrlForProvider(`${this.url}/authorize`, e, {
            redirectTo: r.redirectTo,
            scopes: r.scopes,
            queryParams: r.queryParams
        });
        return this._debug("#_handleProviderSignIn()", "provider", e, "options", r, "url", s), ce() && !r.skipBrowserRedirect && window.location.assign(s), {
            data: {
                provider: e,
                url: s
            },
            error: null
        }
    }
    async _recoverAndRefresh() {
        var e, r;
        const s = "#_recoverAndRefresh()";
        this._debug(s, "begin");
        try {
            const n = await Ge(this.storage, this.storageKey);
            if (n && this.userStorage) {
                let i = await Ge(this.userStorage, this.storageKey + "-user");
                !this.storage.isServer && Object.is(this.storage, this.userStorage) && !i && (i = {
                    user: n.user
                }, await pt(this.userStorage, this.storageKey + "-user", i)), n.user = (e = i ? .user) !== null && e !== void 0 ? e : Hr()
            } else if (n && !n.user && !n.user) {
                const i = await Ge(this.storage, this.storageKey + "-user");
                i && i ? .user ? (n.user = i.user, await le(this.storage, this.storageKey + "-user"), await pt(this.storage, this.storageKey, n)) : n.user = Hr()
            }
            if (this._debug(s, "session from storage", n), !this._isValidSession(n)) {
                this._debug(s, "session is not valid"), n !== null && await this._removeSession();
                return
            }
            const a = ((r = n.expires_at) !== null && r !== void 0 ? r : 1 / 0) * 1e3 - Date.now() < qr;
            if (this._debug(s, `session has${a?"":" not"} expired with margin of ${qr}s`), a) {
                if (this.autoRefreshToken && n.refresh_token) {
                    const {
                        error: i
                    } = await this._callRefreshToken(n.refresh_token);
                    i && (console.error(i), Fr(i) || (this._debug(s, "refresh failed with a non-retryable error, removing the session", i), await this._removeSession()))
                }
            } else if (n.user && n.user.__isUserNotAvailableProxy === !0) try {
                const {
                    data: i,
                    error: l
                } = await this._getUser(n.access_token);
                !l && i ? .user ? (n.user = i.user, await this._saveSession(n), await this._notifyAllSubscribers("SIGNED_IN", n)) : this._debug(s, "could not get user data, skipping SIGNED_IN notification")
            } catch (i) {
                console.error("Error getting user data:", i), this._debug(s, "error getting user data, skipping SIGNED_IN notification", i)
            } else await this._notifyAllSubscribers("SIGNED_IN", n)
        } catch (n) {
            this._debug(s, "error", n), console.error(n);
            return
        } finally {
            this._debug(s, "end")
        }
    }
    async _callRefreshToken(e) {
        var r, s;
        if (!e) throw new pe;
        if (this.refreshingDeferred) return this.refreshingDeferred.promise;
        const n = `#_callRefreshToken(${e.substring(0,5)}...)`;
        this._debug(n, "begin");
        try {
            this.refreshingDeferred = new _r;
            const {
                data: a,
                error: i
            } = await this._refreshAccessToken(e);
            if (i) throw i;
            if (!a.session) throw new pe;
            await this._saveSession(a.session), await this._notifyAllSubscribers("TOKEN_REFRESHED", a.session);
            const l = {
                data: a.session,
                error: null
            };
            return this.refreshingDeferred.resolve(l), l
        } catch (a) {
            if (this._debug(n, "error", a), T(a)) {
                const i = {
                    data: null,
                    error: a
                };
                return Fr(a) || await this._removeSession(), (r = this.refreshingDeferred) === null || r === void 0 || r.resolve(i), i
            }
            throw (s = this.refreshingDeferred) === null || s === void 0 || s.reject(a), a
        } finally {
            this.refreshingDeferred = null, this._debug(n, "end")
        }
    }
    async _notifyAllSubscribers(e, r, s = !0) {
        const n = `#_notifyAllSubscribers(${e})`;
        this._debug(n, "begin", r, `broadcast = ${s}`);
        try {
            this.broadcastChannel && s && this.broadcastChannel.postMessage({
                event: e,
                session: r
            });
            const a = [],
                i = Array.from(this.stateChangeEmitters.values()).map(async l => {
                    try {
                        await l.callback(e, r)
                    } catch (c) {
                        a.push(c)
                    }
                });
            if (await Promise.all(i), a.length > 0) {
                for (let l = 0; l < a.length; l += 1) console.error(a[l]);
                throw a[0]
            }
        } finally {
            this._debug(n, "end")
        }
    }
    async _saveSession(e) {
        this._debug("#_saveSession()", e), this.suppressGetSessionWarning = !0, await le(this.storage, `${this.storageKey}-code-verifier`);
        const r = Object.assign({}, e),
            s = r.user && r.user.__isUserNotAvailableProxy === !0;
        if (this.userStorage) {
            !s && r.user && await pt(this.userStorage, this.storageKey + "-user", {
                user: r.user
            });
            const n = Object.assign({}, r);
            delete n.user;
            const a = Pn(n);
            await pt(this.storage, this.storageKey, a)
        } else {
            const n = Pn(r);
            await pt(this.storage, this.storageKey, n)
        }
    }
    async _removeSession() {
        this._debug("#_removeSession()"), this.suppressGetSessionWarning = !1, await le(this.storage, this.storageKey), await le(this.storage, this.storageKey + "-code-verifier"), await le(this.storage, this.storageKey + "-user"), this.userStorage && await le(this.userStorage, this.storageKey + "-user"), await this._notifyAllSubscribers("SIGNED_OUT", null)
    }
    _removeVisibilityChangedCallback() {
        this._debug("#_removeVisibilityChangedCallback()");
        const e = this.visibilityChangedCallback;
        this.visibilityChangedCallback = null;
        try {
            e && ce() && window ? .removeEventListener && window.removeEventListener("visibilitychange", e)
        } catch (r) {
            console.error("removing visibilitychange callback failed", r)
        }
    }
    async _startAutoRefresh() {
        await this._stopAutoRefresh(), this._debug("#_startAutoRefresh()");
        const e = setInterval(() => this._autoRefreshTokenTick(), mt);
        this.autoRefreshTicker = e, e && typeof e == "object" && typeof e.unref == "function" ? e.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(e);
        const r = setTimeout(async () => {
            await this.initializePromise, await this._autoRefreshTokenTick()
        }, 0);
        this.autoRefreshTickTimeout = r, r && typeof r == "object" && typeof r.unref == "function" ? r.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(r)
    }
    async _stopAutoRefresh() {
        this._debug("#_stopAutoRefresh()");
        const e = this.autoRefreshTicker;
        this.autoRefreshTicker = null, e && clearInterval(e);
        const r = this.autoRefreshTickTimeout;
        this.autoRefreshTickTimeout = null, r && clearTimeout(r)
    }
    async startAutoRefresh() {
        this._removeVisibilityChangedCallback(), await this._startAutoRefresh()
    }
    async stopAutoRefresh() {
        this._removeVisibilityChangedCallback(), await this._stopAutoRefresh()
    }
    async _autoRefreshTokenTick() {
        this._debug("#_autoRefreshTokenTick()", "begin");
        try {
            await this._acquireLock(0, async () => {
                try {
                    const e = Date.now();
                    try {
                        return await this._useSession(async r => {
                            const {
                                data: {
                                    session: s
                                }
                            } = r;
                            if (!s || !s.refresh_token || !s.expires_at) {
                                this._debug("#_autoRefreshTokenTick()", "no session");
                                return
                            }
                            const n = Math.floor((s.expires_at * 1e3 - e) / mt);
                            this._debug("#_autoRefreshTokenTick()", `access token expires in ${n} ticks, a tick lasts ${mt}ms, refresh threshold is ${hs} ticks`), n <= hs && await this._callRefreshToken(s.refresh_token)
                        })
                    } catch (r) {
                        console.error("Auto refresh tick failed with error. This is likely a transient error.", r)
                    }
                } finally {
                    this._debug("#_autoRefreshTokenTick()", "end")
                }
            })
        } catch (e) {
            if (e.isAcquireTimeout || e instanceof bo) this._debug("auto refresh token tick lock not available");
            else throw e
        }
    }
    async _handleVisibilityChange() {
        if (this._debug("#_handleVisibilityChange()"), !ce() || !window ? .addEventListener) return this.autoRefreshToken && this.startAutoRefresh(), !1;
        try {
            this.visibilityChangedCallback = async () => await this._onVisibilityChanged(!1), window ? .addEventListener("visibilitychange", this.visibilityChangedCallback), await this._onVisibilityChanged(!0)
        } catch (e) {
            console.error("_handleVisibilityChange", e)
        }
    }
    async _onVisibilityChanged(e) {
        const r = `#_onVisibilityChanged(${e})`;
        this._debug(r, "visibilityState", document.visibilityState), document.visibilityState === "visible" ? (this.autoRefreshToken && this._startAutoRefresh(), e || (await this.initializePromise, await this._acquireLock(this.lockAcquireTimeout, async () => {
            if (document.visibilityState !== "visible") {
                this._debug(r, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
                return
            }
            await this._recoverAndRefresh()
        }))) : document.visibilityState === "hidden" && this.autoRefreshToken && this._stopAutoRefresh()
    }
    async _getUrlForProvider(e, r, s) {
        const n = [`provider=${encodeURIComponent(r)}`];
        if (s ? .redirectTo && n.push(`redirect_to=${encodeURIComponent(s.redirectTo)}`), s ? .scopes && n.push(`scopes=${encodeURIComponent(s.scopes)}`), this.flowType === "pkce") {
            const [a, i] = await ct(this.storage, this.storageKey), l = new URLSearchParams({
                code_challenge: `${encodeURIComponent(a)}`,
                code_challenge_method: `${encodeURIComponent(i)}`
            });
            n.push(l.toString())
        }
        if (s ? .queryParams) {
            const a = new URLSearchParams(s.queryParams);
            n.push(a.toString())
        }
        return s ? .skipBrowserRedirect && n.push(`skip_http_redirect=${s.skipBrowserRedirect}`), `${e}?${n.join("&")}`
    }
    async _unenroll(e) {
        try {
            return await this._useSession(async r => {
                var s;
                const {
                    data: n,
                    error: a
                } = r;
                return a ? this._returnResult({
                    data: null,
                    error: a
                }) : await S(this.fetch, "DELETE", `${this.url}/factors/${e.factorId}`, {
                    headers: this.headers,
                    jwt: (s = n ? .session) === null || s === void 0 ? void 0 : s.access_token
                })
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: null,
                error: r
            });
            throw r
        }
    }
    async _enroll(e) {
        try {
            return await this._useSession(async r => {
                var s, n;
                const {
                    data: a,
                    error: i
                } = r;
                if (i) return this._returnResult({
                    data: null,
                    error: i
                });
                const l = Object.assign({
                        friendly_name: e.friendlyName,
                        factor_type: e.factorType
                    }, e.factorType === "phone" ? {
                        phone: e.phone
                    } : e.factorType === "totp" ? {
                        issuer: e.issuer
                    } : {}),
                    {
                        data: c,
                        error: d
                    } = await S(this.fetch, "POST", `${this.url}/factors`, {
                        body: l,
                        headers: this.headers,
                        jwt: (s = a ? .session) === null || s === void 0 ? void 0 : s.access_token
                    });
                return d ? this._returnResult({
                    data: null,
                    error: d
                }) : (e.factorType === "totp" && c.type === "totp" && (!((n = c ? .totp) === null || n === void 0) && n.qr_code) && (c.totp.qr_code = `data:image/svg+xml;utf-8,${c.totp.qr_code}`), this._returnResult({
                    data: c,
                    error: null
                }))
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: null,
                error: r
            });
            throw r
        }
    }
    async _verify(e) {
        return this._acquireLock(this.lockAcquireTimeout, async () => {
            try {
                return await this._useSession(async r => {
                    var s;
                    const {
                        data: n,
                        error: a
                    } = r;
                    if (a) return this._returnResult({
                        data: null,
                        error: a
                    });
                    const i = Object.assign({
                            challenge_id: e.challengeId
                        }, "webauthn" in e ? {
                            webauthn: Object.assign(Object.assign({}, e.webauthn), {
                                credential_response: e.webauthn.type === "create" ? Sh(e.webauthn.credential_response) : Eh(e.webauthn.credential_response)
                            })
                        } : {
                            code: e.code
                        }),
                        {
                            data: l,
                            error: c
                        } = await S(this.fetch, "POST", `${this.url}/factors/${e.factorId}/verify`, {
                            body: i,
                            headers: this.headers,
                            jwt: (s = n ? .session) === null || s === void 0 ? void 0 : s.access_token
                        });
                    return c ? this._returnResult({
                        data: null,
                        error: c
                    }) : (await this._saveSession(Object.assign({
                        expires_at: Math.round(Date.now() / 1e3) + l.expires_in
                    }, l)), await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", l), this._returnResult({
                        data: l,
                        error: c
                    }))
                })
            } catch (r) {
                if (T(r)) return this._returnResult({
                    data: null,
                    error: r
                });
                throw r
            }
        })
    }
    async _challenge(e) {
        return this._acquireLock(this.lockAcquireTimeout, async () => {
            try {
                return await this._useSession(async r => {
                    var s;
                    const {
                        data: n,
                        error: a
                    } = r;
                    if (a) return this._returnResult({
                        data: null,
                        error: a
                    });
                    const i = await S(this.fetch, "POST", `${this.url}/factors/${e.factorId}/challenge`, {
                        body: e,
                        headers: this.headers,
                        jwt: (s = n ? .session) === null || s === void 0 ? void 0 : s.access_token
                    });
                    if (i.error) return i;
                    const {
                        data: l
                    } = i;
                    if (l.type !== "webauthn") return {
                        data: l,
                        error: null
                    };
                    switch (l.webauthn.type) {
                        case "create":
                            return {
                                data: Object.assign(Object.assign({}, l), {
                                    webauthn: Object.assign(Object.assign({}, l.webauthn), {
                                        credential_options: Object.assign(Object.assign({}, l.webauthn.credential_options), {
                                            publicKey: jh(l.webauthn.credential_options.publicKey)
                                        })
                                    })
                                }),
                                error: null
                            };
                        case "request":
                            return {
                                data: Object.assign(Object.assign({}, l), {
                                    webauthn: Object.assign(Object.assign({}, l.webauthn), {
                                        credential_options: Object.assign(Object.assign({}, l.webauthn.credential_options), {
                                            publicKey: Th(l.webauthn.credential_options.publicKey)
                                        })
                                    })
                                }),
                                error: null
                            }
                    }
                })
            } catch (r) {
                if (T(r)) return this._returnResult({
                    data: null,
                    error: r
                });
                throw r
            }
        })
    }
    async _challengeAndVerify(e) {
        const {
            data: r,
            error: s
        } = await this._challenge({
            factorId: e.factorId
        });
        return s ? this._returnResult({
            data: null,
            error: s
        }) : await this._verify({
            factorId: e.factorId,
            challengeId: r.id,
            code: e.code
        })
    }
    async _listFactors() {
        var e;
        const {
            data: {
                user: r
            },
            error: s
        } = await this.getUser();
        if (s) return {
            data: null,
            error: s
        };
        const n = {
            all: [],
            phone: [],
            totp: [],
            webauthn: []
        };
        for (const a of (e = r ? .factors) !== null && e !== void 0 ? e : []) n.all.push(a), a.status === "verified" && n[a.factor_type].push(a);
        return {
            data: n,
            error: null
        }
    }
    async _getAuthenticatorAssuranceLevel() {
        var e, r;
        const {
            data: {
                session: s
            },
            error: n
        } = await this.getSession();
        if (n) return this._returnResult({
            data: null,
            error: n
        });
        if (!s) return {
            data: {
                currentLevel: null,
                nextLevel: null,
                currentAuthenticationMethods: []
            },
            error: null
        };
        const {
            payload: a
        } = Vr(s.access_token);
        let i = null;
        a.aal && (i = a.aal);
        let l = i;
        ((r = (e = s.user.factors) === null || e === void 0 ? void 0 : e.filter(h => h.status === "verified")) !== null && r !== void 0 ? r : []).length > 0 && (l = "aal2");
        const d = a.amr || [];
        return {
            data: {
                currentLevel: i,
                nextLevel: l,
                currentAuthenticationMethods: d
            },
            error: null
        }
    }
    async _getAuthorizationDetails(e) {
        try {
            return await this._useSession(async r => {
                const {
                    data: {
                        session: s
                    },
                    error: n
                } = r;
                return n ? this._returnResult({
                    data: null,
                    error: n
                }) : s ? await S(this.fetch, "GET", `${this.url}/oauth/authorizations/${e}`, {
                    headers: this.headers,
                    jwt: s.access_token,
                    xform: a => ({
                        data: a,
                        error: null
                    })
                }) : this._returnResult({
                    data: null,
                    error: new pe
                })
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: null,
                error: r
            });
            throw r
        }
    }
    async _approveAuthorization(e, r) {
        try {
            return await this._useSession(async s => {
                const {
                    data: {
                        session: n
                    },
                    error: a
                } = s;
                if (a) return this._returnResult({
                    data: null,
                    error: a
                });
                if (!n) return this._returnResult({
                    data: null,
                    error: new pe
                });
                const i = await S(this.fetch, "POST", `${this.url}/oauth/authorizations/${e}/consent`, {
                    headers: this.headers,
                    jwt: n.access_token,
                    body: {
                        action: "approve"
                    },
                    xform: l => ({
                        data: l,
                        error: null
                    })
                });
                return i.data && i.data.redirect_url && ce() && !r ? .skipBrowserRedirect && window.location.assign(i.data.redirect_url), i
            })
        } catch (s) {
            if (T(s)) return this._returnResult({
                data: null,
                error: s
            });
            throw s
        }
    }
    async _denyAuthorization(e, r) {
        try {
            return await this._useSession(async s => {
                const {
                    data: {
                        session: n
                    },
                    error: a
                } = s;
                if (a) return this._returnResult({
                    data: null,
                    error: a
                });
                if (!n) return this._returnResult({
                    data: null,
                    error: new pe
                });
                const i = await S(this.fetch, "POST", `${this.url}/oauth/authorizations/${e}/consent`, {
                    headers: this.headers,
                    jwt: n.access_token,
                    body: {
                        action: "deny"
                    },
                    xform: l => ({
                        data: l,
                        error: null
                    })
                });
                return i.data && i.data.redirect_url && ce() && !r ? .skipBrowserRedirect && window.location.assign(i.data.redirect_url), i
            })
        } catch (s) {
            if (T(s)) return this._returnResult({
                data: null,
                error: s
            });
            throw s
        }
    }
    async _listOAuthGrants() {
        try {
            return await this._useSession(async e => {
                const {
                    data: {
                        session: r
                    },
                    error: s
                } = e;
                return s ? this._returnResult({
                    data: null,
                    error: s
                }) : r ? await S(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
                    headers: this.headers,
                    jwt: r.access_token,
                    xform: n => ({
                        data: n,
                        error: null
                    })
                }) : this._returnResult({
                    data: null,
                    error: new pe
                })
            })
        } catch (e) {
            if (T(e)) return this._returnResult({
                data: null,
                error: e
            });
            throw e
        }
    }
    async _revokeOAuthGrant(e) {
        try {
            return await this._useSession(async r => {
                const {
                    data: {
                        session: s
                    },
                    error: n
                } = r;
                return n ? this._returnResult({
                    data: null,
                    error: n
                }) : s ? (await S(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
                    headers: this.headers,
                    jwt: s.access_token,
                    query: {
                        client_id: e.clientId
                    },
                    noResolveJson: !0
                }), {
                    data: {},
                    error: null
                }) : this._returnResult({
                    data: null,
                    error: new pe
                })
            })
        } catch (r) {
            if (T(r)) return this._returnResult({
                data: null,
                error: r
            });
            throw r
        }
    }
    async fetchJwk(e, r = {
        keys: []
    }) {
        let s = r.keys.find(l => l.kid === e);
        if (s) return s;
        const n = Date.now();
        if (s = this.jwks.keys.find(l => l.kid === e), s && this.jwks_cached_at + Iu > n) return s;
        const {
            data: a,
            error: i
        } = await S(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, {
            headers: this.headers
        });
        if (i) throw i;
        return !a.keys || a.keys.length === 0 || (this.jwks = a, this.jwks_cached_at = n, s = a.keys.find(l => l.kid === e), !s) ? null : s
    }
    async getClaims(e, r = {}) {
        try {
            let s = e;
            if (!s) {
                const {
                    data: u,
                    error: y
                } = await this.getSession();
                if (y || !u.session) return this._returnResult({
                    data: null,
                    error: y
                });
                s = u.session.access_token
            }
            const {
                header: n,
                payload: a,
                signature: i,
                raw: {
                    header: l,
                    payload: c
                }
            } = Vr(s);
            r ? .allowExpired || sh(a.exp);
            const d = !n.alg || n.alg.startsWith("HS") || !n.kid || !("crypto" in globalThis && "subtle" in globalThis.crypto) ? null : await this.fetchJwk(n.kid, r ? .keys ? {
                keys: r.keys
            } : r ? .jwks);
            if (!d) {
                const {
                    error: u
                } = await this.getUser(s);
                if (u) throw u;
                return {
                    data: {
                        claims: a,
                        header: n,
                        signature: i
                    },
                    error: null
                }
            }
            const h = nh(n.alg),
                m = await crypto.subtle.importKey("jwk", d, h, !0, ["verify"]);
            if (!await crypto.subtle.verify(h, m, i, Vu(`${l}.${c}`))) throw new ps("Invalid JWT signature");
            return {
                data: {
                    claims: a,
                    header: n,
                    signature: i
                },
                error: null
            }
        } catch (s) {
            if (T(s)) return this._returnResult({
                data: null,
                error: s
            });
            throw s
        }
    }
}
qt.nextInstanceID = {};
const Dh = qt,
    Lh = "2.90.1";
let Pt = "";
typeof Deno < "u" ? Pt = "deno" : typeof document < "u" ? Pt = "web" : typeof navigator < "u" && navigator.product === "ReactNative" ? Pt = "react-native" : Pt = "node";
const Uh = {
        "X-Client-Info": `supabase-js-${Pt}/${Lh}`
    },
    zh = {
        headers: Uh
    },
    Mh = {
        schema: "public"
    },
    Bh = {
        autoRefreshToken: !0,
        persistSession: !0,
        detectSessionInUrl: !0,
        flowType: "implicit"
    },
    qh = {};

function Ft(t) {
    "@babel/helpers - typeof";
    return Ft = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
        return typeof e
    } : function(e) {
        return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
    }, Ft(t)
}

function Fh(t, e) {
    if (Ft(t) != "object" || !t) return t;
    var r = t[Symbol.toPrimitive];
    if (r !== void 0) {
        var s = r.call(t, e || "default");
        if (Ft(s) != "object") return s;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (e === "string" ? String : Number)(t)
}

function Vh(t) {
    var e = Fh(t, "string");
    return Ft(e) == "symbol" ? e : e + ""
}

function Hh(t, e, r) {
    return (e = Vh(e)) in t ? Object.defineProperty(t, e, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : t[e] = r, t
}

function Mn(t, e) {
    var r = Object.keys(t);
    if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(t);
        e && (s = s.filter(function(n) {
            return Object.getOwnPropertyDescriptor(t, n).enumerable
        })), r.push.apply(r, s)
    }
    return r
}

function te(t) {
    for (var e = 1; e < arguments.length; e++) {
        var r = arguments[e] != null ? arguments[e] : {};
        e % 2 ? Mn(Object(r), !0).forEach(function(s) {
            Hh(t, s, r[s])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : Mn(Object(r)).forEach(function(s) {
            Object.defineProperty(t, s, Object.getOwnPropertyDescriptor(r, s))
        })
    }
    return t
}
const Kh = t => t ? (...e) => t(...e) : (...e) => fetch(...e),
    Wh = () => Headers,
    Gh = (t, e, r) => {
        const s = Kh(r),
            n = Wh();
        return async (a, i) => {
            var l;
            const c = (l = await e()) !== null && l !== void 0 ? l : t;
            let d = new n(i ? .headers);
            return d.has("apikey") || d.set("apikey", t), d.has("Authorization") || d.set("Authorization", `Bearer ${c}`), s(a, te(te({}, i), {}, {
                headers: d
            }))
        }
    };

function Jh(t) {
    return t.endsWith("/") ? t : t + "/"
}

function Yh(t, e) {
    var r, s;
    const {
        db: n,
        auth: a,
        realtime: i,
        global: l
    } = t, {
        db: c,
        auth: d,
        realtime: h,
        global: m
    } = e, g = {
        db: te(te({}, c), n),
        auth: te(te({}, d), a),
        realtime: te(te({}, h), i),
        storage: {},
        global: te(te(te({}, m), l), {}, {
            headers: te(te({}, (r = m ? .headers) !== null && r !== void 0 ? r : {}), (s = l ? .headers) !== null && s !== void 0 ? s : {})
        }),
        accessToken: async () => ""
    };
    return t.accessToken ? g.accessToken = t.accessToken : delete g.accessToken, g
}

function Qh(t) {
    const e = t ? .trim();
    if (!e) throw new Error("supabaseUrl is required.");
    if (!e.match(/^https?:\/\//i)) throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
    try {
        return new URL(Jh(e))
    } catch {
        throw Error("Invalid supabaseUrl: Provided URL is malformed.")
    }
}
var Xh = class extends Dh {
        constructor(t) {
            super(t)
        }
    },
    Zh = class {
        constructor(t, e, r) {
            var s, n;
            this.supabaseUrl = t, this.supabaseKey = e;
            const a = Qh(t);
            if (!e) throw new Error("supabaseKey is required.");
            this.realtimeUrl = new URL("realtime/v1", a), this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace("http", "ws"), this.authUrl = new URL("auth/v1", a), this.storageUrl = new URL("storage/v1", a), this.functionsUrl = new URL("functions/v1", a);
            const i = `sb-${a.hostname.split(".")[0]}-auth-token`,
                l = {
                    db: Mh,
                    realtime: qh,
                    auth: te(te({}, Bh), {}, {
                        storageKey: i
                    }),
                    global: zh
                },
                c = Yh(r ? ? {}, l);
            if (this.storageKey = (s = c.auth.storageKey) !== null && s !== void 0 ? s : "", this.headers = (n = c.global.headers) !== null && n !== void 0 ? n : {}, c.accessToken) this.accessToken = c.accessToken, this.auth = new Proxy({}, {
                get: (h, m) => {
                    throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(m)} is not possible`)
                }
            });
            else {
                var d;
                this.auth = this._initSupabaseAuthClient((d = c.auth) !== null && d !== void 0 ? d : {}, this.headers, c.global.fetch)
            }
            this.fetch = Gh(e, this._getAccessToken.bind(this), c.global.fetch), this.realtime = this._initRealtimeClient(te({
                headers: this.headers,
                accessToken: this._getAccessToken.bind(this)
            }, c.realtime)), this.accessToken && this.accessToken().then(h => this.realtime.setAuth(h)).catch(h => console.warn("Failed to set initial Realtime auth token:", h)), this.rest = new Od(new URL("rest/v1", a).href, {
                headers: this.headers,
                schema: c.db.schema,
                fetch: this.fetch
            }), this.storage = new Au(this.storageUrl.href, this.headers, this.fetch, r ? .storage), c.accessToken || this._listenForAuthEvents()
        }
        get functions() {
            return new Ed(this.functionsUrl.href, {
                headers: this.headers,
                customFetch: this.fetch
            })
        }
        from(t) {
            return this.rest.from(t)
        }
        schema(t) {
            return this.rest.schema(t)
        }
        rpc(t, e = {}, r = {
            head: !1,
            get: !1,
            count: void 0
        }) {
            return this.rest.rpc(t, e, r)
        }
        channel(t, e = {
            config: {}
        }) {
            return this.realtime.channel(t, e)
        }
        getChannels() {
            return this.realtime.getChannels()
        }
        removeChannel(t) {
            return this.realtime.removeChannel(t)
        }
        removeAllChannels() {
            return this.realtime.removeAllChannels()
        }
        async _getAccessToken() {
            var t = this,
                e, r;
            if (t.accessToken) return await t.accessToken();
            const {
                data: s
            } = await t.auth.getSession();
            return (e = (r = s.session) === null || r === void 0 ? void 0 : r.access_token) !== null && e !== void 0 ? e : t.supabaseKey
        }
        _initSupabaseAuthClient({
            autoRefreshToken: t,
            persistSession: e,
            detectSessionInUrl: r,
            storage: s,
            userStorage: n,
            storageKey: a,
            flowType: i,
            lock: l,
            debug: c,
            throwOnError: d
        }, h, m) {
            const g = {
                Authorization: `Bearer ${this.supabaseKey}`,
                apikey: `${this.supabaseKey}`
            };
            return new Xh({
                url: this.authUrl.href,
                headers: te(te({}, g), h),
                storageKey: a,
                autoRefreshToken: t,
                persistSession: e,
                detectSessionInUrl: r,
                storage: s,
                userStorage: n,
                flowType: i,
                lock: l,
                debug: c,
                throwOnError: d,
                fetch: m,
                hasCustomAuthorizationHeader: Object.keys(this.headers).some(u => u.toLowerCase() === "authorization")
            })
        }
        _initRealtimeClient(t) {
            return new Jd(this.realtimeUrl.href, te(te({}, t), {}, {
                params: te(te({}, {
                    apikey: this.supabaseKey
                }), t ? .params)
            }))
        }
        _listenForAuthEvents() {
            return this.auth.onAuthStateChange((t, e) => {
                this._handleTokenChanged(t, "CLIENT", e ? .access_token)
            })
        }
        _handleTokenChanged(t, e, r) {
            (t === "TOKEN_REFRESHED" || t === "SIGNED_IN") && this.changedAccessToken !== r ? (this.changedAccessToken = r, this.realtime.setAuth(r)) : t === "SIGNED_OUT" && (this.realtime.setAuth(), e == "STORAGE" && this.auth.signOut(), this.changedAccessToken = void 0)
        }
    };
const ef = (t, e, r) => new Zh(t, e, r);

function tf() {
    if (typeof window < "u") return !1;
    const t = globalThis.process;
    if (!t) return !1;
    const e = t.version;
    if (e == null) return !1;
    const r = e.match(/^v(\d+)\./);
    return r ? parseInt(r[1], 10) <= 18 : !1
}
tf() && console.warn("⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217");
const rf = "https://ktzzynollqtyenikzbvf.supabase.co",
    sf = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0enp5bm9sbHF0eWVuaWt6YnZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2NDg5NDAsImV4cCI6MjA4MTIyNDk0MH0.SDwl7qSs73dsdzaHBjivN5ZU13HbnUFQOZt0TwUWs9Y",
    Q = ef(rf, sf, {
        auth: {
            storage: localStorage,
            persistSession: !0,
            autoRefreshToken: !0
        }
    }),
    kr = () => ws({
        queryKey: ["site-settings"],
        queryFn: async () => {
            const {
                data: t,
                error: e
            } = await Q.from("site_settings").select("key, value");
            if (e) throw e;
            const r = {
                site_favicon: null,
                site_logo: null,
                site_name: null,
                copyright_text: null,
                meta_title: null,
                meta_description: null,
                meta_keywords: null,
                google_site_verification: null,
                yandex_site_verification: null,
                telegram_url: null,
                instagram_url: null,
                facebook_url: null,
                threads_url: null,
                pinterest_url: null,
                tiktok_url: null,
                phone_number: null
            };
            return t ? .forEach(s => {
                s.key in r && (r[s.key] = s.value)
            }), r
        },
        staleTime: 1e3 * 60 * 5
    }),
    nf = () => {
        const {
            data: t
        } = kr();
        p.useEffect(() => {
            if (t ? .site_favicon) {
                const e = document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]');
                if (e.forEach(r => {
                        r.href = t.site_favicon
                    }), e.length === 0) {
                    const r = document.createElement("link");
                    r.rel = "icon", r.type = "image/png", r.href = t.site_favicon, document.head.appendChild(r)
                }
            }
        }, [t ? .site_favicon])
    },
    _o = p.createContext(void 0),
    af = ({
        children: t
    }) => {
        const [e, r] = p.useState(null), [s, n] = p.useState(null), [a, i] = p.useState(!1), [l, c] = p.useState(!0), d = u => {
            setTimeout(async () => {
                const {
                    data: y
                } = await Q.from("user_roles").select("role").eq("user_id", u).eq("role", "admin").maybeSingle();
                i(!!y)
            }, 0)
        };
        p.useEffect(() => {
            const {
                data: {
                    subscription: u
                }
            } = Q.auth.onAuthStateChange((y, f) => {
                n(f), r(f ? .user ? ? null), f ? .user ? d(f.user.id) : i(!1), c(!1)
            });
            return Q.auth.getSession().then(({
                data: {
                    session: y
                }
            }) => {
                n(y), r(y ? .user ? ? null), y ? .user && d(y.user.id), c(!1)
            }), () => u.unsubscribe()
        }, []);
        const h = async (u, y) => {
                const {
                    error: f
                } = await Q.auth.signInWithPassword({
                    email: u,
                    password: y
                });
                return {
                    error: f
                }
            },
            m = async (u, y, f) => {
                const v = `${window.location.origin}/`,
                    {
                        error: x
                    } = await Q.auth.signUp({
                        email: u,
                        password: y,
                        options: {
                            emailRedirectTo: v,
                            data: {
                                full_name: f
                            }
                        }
                    });
                return {
                    error: x
                }
            },
            g = async () => {
                await Q.auth.signOut()
            };
        return o.jsx(_o.Provider, {
            value: {
                user: e,
                session: s,
                isAdmin: a,
                loading: l,
                signIn: h,
                signUp: m,
                signOut: g
            },
            children: t
        })
    },
    of = () => {
        const t = p.useContext(_o);
        if (!t) throw new Error("useAuth must be used within an AuthProvider");
        return t
    },
    Bn = {
        uz: {
            home: "Bosh sahifa",
            categories: "Kategoriyalar",
            stores: "Brendlar",
            featuredBrands: "Mashhur brendlar",
            blog: "Blog",
            heroTitle: "Eng yaxshi chegirmalar va promo kodlar",
            heroSubtitle: "O'zbekistondagi eng mashhur do'konlardan chegirma kodlarini toping va tejang!",
            searchPlaceholder: "Qidiruv...",
            search: "Qidirish",
            allCategories: "Barcha kategoriyalar",
            viewAll: "Barchasini ko'rish",
            promoCodes: "promo kod",
            all: "Barchasi",
            allPromoCodes: "Barcha promokodlar",
            codesCount: "ta kod",
            copyCode: "Nusxalash",
            copied: "Nusxalandi!",
            codeCopied: "Kod nusxalandi!",
            copiedToClipboard: "bufferga nusxalandi",
            goToSite: "Saytga o'tish",
            tutorial: "Qo'llanma",
            validUntil: "Amal qilish muddati:",
            expired: "Muddati tugagan",
            hotDeal: "HOT",
            inactive: "Faol emas",
            new: "Yangi",
            unknown: "Noma'lum",
            showCode: "Kodni ko'rish",
            coverageArea: "Amal qilish hududi",
            allUzbekistan: "Butun O'zbekiston",
            sortBy: "Saralash",
            sortByDate: "Sana",
            sortByName: "Nom",
            sortByPopularity: "Mashhur",
            aboutUs: "Biz haqimizda",
            howItWorks: "Qanday ishlaydi",
            contact: "Bog'lanish",
            addStore: "Do'kon qo'shish",
            affiliate: "Affiliate",
            advertising: "Reklama",
            faq: "FAQ",
            allRightsReserved: "Barcha huquqlar himoyalangan",
            information: "Ma'lumot",
            partnership: "Hamkorlik",
            platformDescription: "O'zbekistondagi eng yaxshi promokodlar va chegirmalar platformasi.",
            madeWith: "bilan yaratildi",
            aboutTitle: "Biz haqimizda",
            aboutPlatformTitle: "PromoKod - O'zbekistonning #1 chegirmalar platformasi",
            aboutDescription1: "Biz 2024-yildan beri O'zbekiston bo'ylab eng yaxshi promokodlar va chegirmalarni yig'ib, foydalanuvchilarga bepul ulashib kelmoqdamiz.",
            aboutDescription2: "Bizning maqsadimiz - har bir o'zbek fuqarosiga onlayn xarid qilishda tejash imkoniyatini berish. Biz Uzum Market, Korzinka, Makro va boshqa yirik do'konlar bilan hamkorlik qilamiz.",
            aboutFeatures: `🎯 Har kuni yangi promokodlar
💰 100% bepul xizmat
✅ Tekshirilgan va ishlaydigan kodlar`,
            howItWorksTitle: "Qanday ishlaydi?",
            howStep1Title: "Do'konni tanlang",
            howStep1Desc: "Saytimizdan o'zingizga kerakli do'konni toping - Uzum, Korzinka, Makro va boshqalar.",
            howStep2Title: "Promokodni nusxalang",
            howStep2Desc: `"Nusxalash" tugmasini bosing - kod avtomatik buferingizga ko'chiriladi.`,
            howStep3Title: "Chegirmani oling",
            howStep3Desc: "Do'kon saytida xarid qilayotganda promokodni kiriting va chegirmadan bahramand bo'ling!",
            contactTitle: "Bog'lanish",
            contactDescription: "Savollaringiz bormi? Biz bilan Telegram orqali bog'laning!",
            workingHours: "Ish vaqti: 09:00 - 21:00 (Dushanba - Shanba)",
            faqTitle: "Ko'p so'raladigan savollar",
            faqQ1: "Promokodlar bepulmi?",
            faqA1: "Ha, bizning barcha promokodlarimiz mutlaqo bepul! Siz hech qanday to'lov qilmasdan chegirmalardan foydalanishingiz mumkin.",
            faqQ2: "Promokod ishlamasa nima qilaman?",
            faqA2: "Ba'zi promokodlarning muddati tugagan bo'lishi mumkin. Bunday holda boshqa kodlarni sinab ko'ring yoki biz bilan bog'laning - tezda yangilab qo'yamiz.",
            faqQ3: "Bir promokodni necha marta ishlatish mumkin?",
            faqA3: "Bu har bir promokodga bog'liq. Ba'zilari faqat bir marta, ba'zilari esa cheksiz ishlatilishi mumkin. Promokod tavsifida ko'rsatilgan.",
            faqQ4: "Yangi promokodlar qachon qo'shiladi?",
            faqA4: "Biz har kuni yangi promokodlarni qidirib topamiz va saytga qo'shamiz. Eng so'nggi chegirmalardan xabardor bo'lish uchun saytimizga tez-tez tashrif buyuring!",
            faqQ5: "O'z do'konimni qanday qo'shaman?",
            faqA5: "Agar siz do'kon egasi bo'lsangiz va promokodlaringizni joylashtirmoqchi bo'lsangiz, Telegram orqali @MURODOV_AKMAL ga murojaat qiling.",
            addStoreTitle: "Do'kon qo'shish",
            affiliateTitle: "Affiliate dasturi",
            addStoreMessage: "Do'kon qo'shmoqchi bo'lsangiz telegramdan bog'laning",
            advertisingTitle: "Reklama",
            advertisingMessage: "Reklama berish uchun telegramdan bog'laning",
            loading: "Yuklanmoqda...",
            noResults: "Hech narsa topilmadi",
            noResultsDescription: "Boshqa kalit so'z bilan qidirib ko'ring",
            error: "Xatolik yuz berdi",
            back: "Orqaga",
            login: "Kirish",
            logout: "Chiqish",
            homePage: "Bosh sahifa"
        },
        ru: {
            home: "Главная",
            categories: "Категории",
            stores: "Бренды",
            featuredBrands: "Популярные бренды",
            blog: "Блог",
            heroTitle: "Лучшие скидки и промокоды",
            heroSubtitle: "Находите коды скидок от самых популярных магазинов Узбекистана и экономьте!",
            searchPlaceholder: "Поиск...",
            search: "Поиск",
            allCategories: "Все категории",
            viewAll: "Смотреть все",
            promoCodes: "промокодов",
            all: "Все",
            allPromoCodes: "Все промокоды",
            codesCount: "кодов",
            copyCode: "Копировать",
            copied: "Скопировано!",
            codeCopied: "Код скопирован!",
            copiedToClipboard: "скопирован в буфер",
            goToSite: "Перейти на сайт",
            tutorial: "Инструкция",
            validUntil: "Действует до:",
            expired: "Истёк",
            hotDeal: "HOT",
            inactive: "Неактивен",
            new: "Новое",
            unknown: "Неизвестно",
            showCode: "Показать код",
            coverageArea: "Зона действия",
            allUzbekistan: "Весь Узбекистан",
            sortBy: "Сортировка",
            sortByDate: "Дата",
            sortByName: "Название",
            sortByPopularity: "Популярные",
            aboutUs: "О нас",
            howItWorks: "Как это работает",
            contact: "Контакты",
            addStore: "Добавить магазин",
            affiliate: "Партнёрам",
            advertising: "Реклама",
            faq: "FAQ",
            allRightsReserved: "Все права защищены",
            information: "Информация",
            partnership: "Сотрудничество",
            platformDescription: "Лучшая платформа промокодов и скидок в Узбекистане.",
            madeWith: "сделано с",
            aboutTitle: "О нас",
            aboutPlatformTitle: "PromoKod - платформа скидок №1 в Узбекистане",
            aboutDescription1: "С 2024 года мы собираем лучшие промокоды и скидки по всему Узбекистану и бесплатно делимся ими с пользователями.",
            aboutDescription2: "Наша цель — дать каждому гражданину Узбекистана возможность экономить при онлайн-покупках. Мы сотрудничаем с Uzum Market, Korzinka, Makro и другими крупными магазинами.",
            aboutFeatures: `🎯 Новые промокоды каждый день
💰 100% бесплатный сервис
✅ Проверенные и рабочие коды`,
            howItWorksTitle: "Как это работает?",
            howStep1Title: "Выберите магазин",
            howStep1Desc: "Найдите нужный магазин на нашем сайте — Uzum, Korzinka, Makro и другие.",
            howStep2Title: "Скопируйте промокод",
            howStep2Desc: "Нажмите кнопку «Копировать» — код автоматически скопируется в буфер обмена.",
            howStep3Title: "Получите скидку",
            howStep3Desc: "Введите промокод при оформлении заказа на сайте магазина и наслаждайтесь скидкой!",
            contactTitle: "Контакты",
            contactDescription: "Есть вопросы? Свяжитесь с нами через Telegram!",
            workingHours: "Рабочее время: 09:00 - 21:00 (Пн - Сб)",
            faqTitle: "Часто задаваемые вопросы",
            faqQ1: "Промокоды бесплатные?",
            faqA1: "Да, все наши промокоды абсолютно бесплатны! Вы можете использовать скидки без какой-либо оплаты.",
            faqQ2: "Что делать, если промокод не работает?",
            faqA2: "Срок действия некоторых промокодов мог истечь. В таком случае попробуйте другие коды или свяжитесь с нами — мы быстро обновим.",
            faqQ3: "Сколько раз можно использовать один промокод?",
            faqA3: "Это зависит от каждого промокода. Некоторые можно использовать только один раз, другие — неограниченно. Указано в описании промокода.",
            faqQ4: "Когда добавляются новые промокоды?",
            faqA4: "Мы ежедневно ищем и добавляем новые промокоды. Заходите на наш сайт чаще, чтобы быть в курсе последних скидок!",
            faqQ5: "Как добавить свой магазин?",
            faqA5: "Если вы владелец магазина и хотите разместить свои промокоды, обратитесь через Telegram к @MURODOV_AKMAL.",
            addStoreTitle: "Добавить магазин",
            affiliateTitle: "Партнёрская программа",
            addStoreMessage: "Свяжитесь с нами в Telegram, чтобы добавить магазин",
            advertisingTitle: "Реклама",
            advertisingMessage: "Свяжитесь с нами в Telegram для размещения рекламы",
            loading: "Загрузка...",
            noResults: "Ничего не найдено",
            noResultsDescription: "Попробуйте другое ключевое слово",
            error: "Произошла ошибка",
            back: "Назад",
            login: "Войти",
            logout: "Выйти",
            homePage: "Главная"
        },
        "uz-cyrl": {
            home: "Бош саҳифа",
            categories: "Категориялар",
            stores: "Брендлар",
            featuredBrands: "Машҳур брендлар",
            blog: "Блог",
            heroTitle: "Энг яхши чегирмалар ва промо кодлар",
            heroSubtitle: "Ўзбекистондаги энг машҳур дўконлардан чегирма кодларини топинг ва тежанг!",
            searchPlaceholder: "Қидирув...",
            search: "Қидириш",
            allCategories: "Барча категориялар",
            viewAll: "Барчасини кўриш",
            promoCodes: "промо код",
            all: "Барчаси",
            allPromoCodes: "Барча промокодлар",
            codesCount: "та код",
            copyCode: "Нусхалаш",
            copied: "Нусхаланди!",
            codeCopied: "Код нусхаланди!",
            copiedToClipboard: "буферга нусхаланди",
            goToSite: "Сайтга ўтиш",
            tutorial: "Қўлланма",
            validUntil: "Амал қилиш муддати:",
            expired: "Муддати тугаган",
            hotDeal: "HOT",
            inactive: "Фаол эмас",
            new: "Янги",
            unknown: "Номаълум",
            showCode: "Кодни кўриш",
            coverageArea: "Амал қилиш ҳудуди",
            allUzbekistan: "Бутун Ўзбекистон",
            sortBy: "Саралаш",
            sortByDate: "Сана",
            sortByName: "Ном",
            sortByPopularity: "Машҳур",
            aboutUs: "Биз ҳақимизда",
            howItWorks: "Қандай ишлайди",
            contact: "Боғланиш",
            addStore: "Дўкон қўшиш",
            affiliate: "Affiliate",
            advertising: "Реклама",
            faq: "FAQ",
            allRightsReserved: "Барча ҳуқуқлар ҳимояланган",
            information: "Маълумот",
            partnership: "Ҳамкорлик",
            platformDescription: "Ўзбекистондаги энг яхши промокодлар ва чегирмалар платформаси.",
            madeWith: "билан яратилди",
            aboutTitle: "Биз ҳақимизда",
            aboutPlatformTitle: "PromoKod - Ўзбекистоннинг #1 чегирмалар платформаси",
            aboutDescription1: "Биз 2024-йилдан бери Ўзбекистон бўйлаб энг яхши промокодлар ва чегирмаларни йиғиб, фойдаланувчиларга бепул улашиб келмоқдамиз.",
            aboutDescription2: "Бизнинг мақсадимиз - ҳар бир ўзбек фуқаросига онлайн харид қилишда тежаш имкониятини бериш. Биз Uzum Market, Korzinka, Makro ва бошқа йирик дўконлар билан ҳамкорлик қиламиз.",
            aboutFeatures: `🎯 Ҳар куни янги промокодлар
💰 100% бепул хизмат
✅ Текширилган ва ишлайдиган кодлар`,
            howItWorksTitle: "Қандай ишлайди?",
            howStep1Title: "Дўконни танланг",
            howStep1Desc: "Сайтимиздан ўзингизга керакли дўконни топинг - Uzum, Korzinka, Makro ва бошқалар.",
            howStep2Title: "Промокодни нусхаланг",
            howStep2Desc: '"Нусхалаш" тугмасини босинг - код автоматик буферингизга кўчирилади.',
            howStep3Title: "Чегирмани олинг",
            howStep3Desc: "Дўкон сайтида харид қилаётганда промокодни киритинг ва чегирмадан баҳраманд бўлинг!",
            contactTitle: "Боғланиш",
            contactDescription: "Саволларингиз борми? Биз билан Telegram орқали боғланинг!",
            workingHours: "Иш вақти: 09:00 - 21:00 (Душанба - Шанба)",
            faqTitle: "Кўп сўраладиган саволлар",
            faqQ1: "Промокодлар бепулми?",
            faqA1: "Ҳа, бизнинг барча промокодларимиз мутлақо бепул! Сиз ҳеч қандай тўлов қилмасдан чегирмалардан фойдаланишингиз мумкин.",
            faqQ2: "Промокод ишламаса нима қиламан?",
            faqA2: "Баъзи промокодларнинг муддати тугаган бўлиши мумкин. Бундай ҳолда бошқа кодларни синаб кўринг ёки биз билан боғланинг - тезда янгилаб қўямиз.",
            faqQ3: "Бир промокодни неча марта ишлатиш мумкин?",
            faqA3: "Бу ҳар бир промокодга боғлиқ. Баъзилари фақат бир марта, баъзилари эса чексиз ишлатилиши мумкин. Промокод тавсифида кўрсатилган.",
            faqQ4: "Янги промокодлар қачон қўшилади?",
            faqA4: "Биз ҳар куни янги промокодларни қидириб топамиз ва сайтга қўшамиз. Энг сўнгги чегирмалардан хабардор бўлиш учун сайтимизга тез-тез ташриф буюринг!",
            faqQ5: "Ўз дўконимни қандай қўшаман?",
            faqA5: "Агар сиз дўкон эгаси бўлсангиз ва промокодларингизни жойлаштирмоқчи бўлсангиз, Telegram орқали @MURODOV_AKMAL га мурожаат қилинг.",
            addStoreTitle: "Дўкон қўшиш",
            affiliateTitle: "Affiliate дастури",
            addStoreMessage: "Дўкон қўшмоқчи бўлсангиз телеграмдан боғланинг",
            advertisingTitle: "Реклама",
            advertisingMessage: "Реклама бериш учун телеграмдан боғланинг",
            loading: "Юкланмоқда...",
            noResults: "Ҳеч нарса топилмади",
            noResultsDescription: "Бошқа калит сўз билан қидириб кўринг",
            error: "Хатолик юз берди",
            back: "Орқага",
            login: "Кириш",
            logout: "Чиқиш",
            homePage: "Бош саҳифа"
        }
    },
    ko = p.createContext(void 0),
    lf = ({
        children: t
    }) => {
        const [e, r] = p.useState(() => {
            const a = localStorage.getItem("language");
            return a && ["uz", "ru", "uz-cyrl"].includes(a) ? a : "uz"
        }), s = a => {
            r(a), localStorage.setItem("language", a)
        }, n = a => Bn[e][a] || Bn.uz[a] || a;
        return p.useEffect(() => {
            document.documentElement.lang = e === "uz-cyrl" ? "uz" : e
        }, [e]), o.jsx(ko.Provider, {
            value: {
                language: e,
                setLanguage: s,
                t: n
            },
            children: t
        })
    },
    Le = () => {
        const t = p.useContext(ko);
        if (!t) throw new Error("useLanguage must be used within a LanguageProvider");
        return t
    },
    jo = p.createContext(void 0),
    Wr = () => typeof window < "u" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    cf = ({
        children: t
    }) => {
        const [e, r] = p.useState(() => {
            const i = localStorage.getItem("theme");
            return i === "light" || i === "dark" || i === "system" ? i : "system"
        }), [s, n] = p.useState(() => e === "system" ? Wr() : e);
        p.useEffect(() => {
            (() => {
                n(e === "system" ? Wr() : e)
            })();
            const l = window.matchMedia("(prefers-color-scheme: dark)"),
                c = () => {
                    e === "system" && n(Wr())
                };
            return l.addEventListener("change", c), () => l.removeEventListener("change", c)
        }, [e]), p.useEffect(() => {
            const i = document.documentElement;
            s === "dark" ? i.classList.add("dark") : i.classList.remove("dark")
        }, [s]);
        const a = i => {
            r(i), localStorage.setItem("theme", i)
        };
        return o.jsx(jo.Provider, {
            value: {
                theme: e,
                resolvedTheme: s,
                setTheme: a
            },
            children: t
        })
    },
    df = () => {
        const t = p.useContext(jo);
        if (!t) throw new Error("useTheme must be used within a ThemeProvider");
        return t
    },
    uf = Ts("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98]",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline: "border border-border bg-transparent text-foreground hover:bg-secondary",
                secondary: "bg-secondary text-secondary-foreground hover:bg-muted",
                ghost: "hover:bg-secondary hover:text-foreground",
                link: "text-primary underline-offset-4 hover:underline",
                hero: "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] text-base",
                accent: "bg-accent text-accent-foreground hover:bg-accent/90 active:scale-[0.98]",
                copy: "bg-secondary text-foreground border border-border hover:bg-muted font-mono"
            },
            size: {
                default: "h-11 px-6 py-2",
                sm: "h-9 rounded-lg px-4",
                lg: "h-12 rounded-xl px-8 text-base",
                icon: "h-10 w-10"
            }
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        }
    }),
    de = p.forwardRef(({
        className: t,
        variant: e,
        size: r,
        asChild: s = !1,
        ...n
    }, a) => {
        const i = s ? wi : "button";
        return o.jsx(i, {
            className: D(uf({
                variant: e,
                size: r,
                className: t
            })),
            ref: a,
            ...n
        })
    });
de.displayName = "Button";
const Xe = "/assets/telegram-logo-CXSzjVWY.png",
    hf = () => {
        const [t, e] = p.useState(!1), [r, s] = p.useState(!1);
        p.useEffect(() => {
            if (localStorage.getItem("telegram_promo_seen")) {
                s(!0);
                return
            }
            const l = setTimeout(() => {
                e(!0), localStorage.setItem("telegram_promo_seen", "true")
            }, 1e4);
            return () => clearTimeout(l)
        }, []);
        const n = () => {
                e(!1), s(!0), localStorage.setItem("telegram_promo_dismissed", new Date().toDateString())
            },
            a = () => {
                e(!0)
            };
        return r && !t ? o.jsx("button", {
            onClick: a,
            className: "fixed bottom-6 right-4 md:bottom-6 md:right-6 z-50 w-12 h-12 md:w-14 md:h-14 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110",
            "aria-label": "Telegram bot",
            children: o.jsx("img", {
                src: Xe,
                alt: "Telegram",
                className: "w-6 h-6 md:w-7 md:h-7"
            })
        }) : o.jsxs(o.Fragment, {
            children: [o.jsx("div", {
                className: `fixed z-50 transition-transform duration-500 ease-out
          md:top-1/2 md:-translate-y-1/2 md:right-0 md:bottom-auto md:left-auto
          bottom-0 left-0 right-0
          ${t?"translate-y-0 md:translate-x-0":"translate-y-full md:translate-y-0 md:translate-x-full"}`,
                children: o.jsxs("div", {
                    className: "bg-gradient-to-br from-[#0088cc] to-[#0066aa] text-white p-4 md:p-6 rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none shadow-2xl w-full md:w-72 relative max-h-[80vh] md:max-h-none overflow-y-auto",
                    children: [o.jsx("button", {
                        onClick: n,
                        className: "absolute top-3 right-3 w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors",
                        "aria-label": "Yopish",
                        children: o.jsx(br, {
                            className: "w-4 h-4"
                        })
                    }), o.jsx("div", {
                        className: "md:hidden w-12 h-1 bg-white/40 rounded-full mx-auto mb-3"
                    }), o.jsx("div", {
                        className: "w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 p-2",
                        children: o.jsx("img", {
                            src: Xe,
                            alt: "Telegram",
                            className: "w-full h-full object-contain"
                        })
                    }), o.jsx("h3", {
                        className: "text-lg md:text-xl font-bold text-center mb-2",
                        children: "Telegram Botimiz"
                    }), o.jsx("p", {
                        className: "text-xs md:text-sm text-white/90 text-center mb-3 md:mb-4 leading-relaxed",
                        children: "Eng yangi promokodlarni birinchi bo'lib oling! Botimizga obuna bo'ling."
                    }), o.jsxs("ul", {
                        className: "text-xs md:text-sm flex flex-wrap justify-center gap-2 md:flex-col md:gap-0 md:space-y-2 mb-4 md:mb-5",
                        children: [o.jsxs("li", {
                            className: "flex items-center gap-1 md:gap-2 bg-white/10 md:bg-transparent px-2 py-1 md:px-0 md:py-0 rounded-full",
                            children: [o.jsx(nr, {
                                className: "w-3 h-3 md:w-4 md:h-4 flex-shrink-0"
                            }), o.jsx("span", {
                                children: "Tezkor xabarlar"
                            })]
                        }), o.jsxs("li", {
                            className: "flex items-center gap-1 md:gap-2 bg-white/10 md:bg-transparent px-2 py-1 md:px-0 md:py-0 rounded-full",
                            children: [o.jsx(nr, {
                                className: "w-3 h-3 md:w-4 md:h-4 flex-shrink-0"
                            }), o.jsx("span", {
                                children: "Eksklyuziv promokodlar"
                            })]
                        }), o.jsxs("li", {
                            className: "flex items-center gap-1 md:gap-2 bg-white/10 md:bg-transparent px-2 py-1 md:px-0 md:py-0 rounded-full",
                            children: [o.jsx(nr, {
                                className: "w-3 h-3 md:w-4 md:h-4 flex-shrink-0"
                            }), o.jsx("span", {
                                children: "Bepul obuna"
                            })]
                        })]
                    }), o.jsx(de, {
                        asChild: !0,
                        className: "w-full bg-white text-[#0088cc] hover:bg-white/90 font-semibold h-10 md:h-11",
                        children: o.jsxs("a", {
                            href: "https://t.me/Promokodchi_bot",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            children: [o.jsx("img", {
                                src: Xe,
                                alt: "Telegram",
                                className: "w-4 h-4 mr-2"
                            }), "Botga o'tish"]
                        })
                    })]
                })
            }), !t && !r && o.jsx("button", {
                onClick: () => e(!0),
                className: "hidden md:flex fixed top-1/2 -translate-y-1/2 right-0 z-50 bg-[#0088cc] hover:bg-[#0077b5] text-white px-2 py-4 rounded-l-lg shadow-lg transition-colors items-center justify-center",
                "aria-label": "Telegram bot",
                children: o.jsx("img", {
                    src: Xe,
                    alt: "Telegram",
                    className: "w-5 h-5"
                })
            }), !t && !r && o.jsx("button", {
                onClick: () => e(!0),
                className: "md:hidden fixed bottom-6 right-4 z-50 w-12 h-12 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded-full shadow-lg flex items-center justify-center animate-pulse",
                "aria-label": "Telegram bot",
                children: o.jsx("img", {
                    src: Xe,
                    alt: "Telegram",
                    className: "w-6 h-6"
                })
            })]
        })
    };

function ff(t, e = 300) {
    const [r, s] = p.useState(t);
    return p.useEffect(() => {
        const n = setTimeout(() => {
            s(t)
        }, e);
        return () => {
            clearTimeout(n)
        }
    }, [t, e]), r
}
const mf = Jn,
    pf = Yn,
    gf = Qn,
    To = p.forwardRef(({
        className: t,
        ...e
    }, r) => o.jsx(fr, {
        className: D("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", t),
        ...e,
        ref: r
    }));
To.displayName = fr.displayName;
const yf = Ts("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500", {
        variants: {
            side: {
                top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
                bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
                left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
                right: "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
            }
        },
        defaultVariants: {
            side: "right"
        }
    }),
    So = p.forwardRef(({
        side: t = "right",
        className: e,
        children: r,
        ...s
    }, n) => o.jsxs(gf, {
        children: [o.jsx(To, {}), o.jsxs(mr, {
            ref: n,
            className: D(yf({
                side: t
            }), e),
            ...s,
            children: [r, o.jsxs(Gn, {
                className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-secondary hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none",
                children: [o.jsx(br, {
                    className: "h-4 w-4"
                }), o.jsx("span", {
                    className: "sr-only",
                    children: "Close"
                })]
            })]
        })]
    }));
So.displayName = mr.displayName;
const vf = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(pr, {
    ref: r,
    className: D("text-lg font-semibold text-foreground", t),
    ...e
}));
vf.displayName = pr.displayName;
const bf = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(gr, {
    ref: r,
    className: D("text-sm text-muted-foreground", t),
    ...e
}));
bf.displayName = gr.displayName;
const Eo = _i,
    Co = ki,
    wf = p.forwardRef(({
        className: t,
        inset: e,
        children: r,
        ...s
    }, n) => o.jsxs(Xn, {
        ref: n,
        className: D("flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[state=open]:bg-accent focus:bg-accent", e && "pl-8", t),
        ...s,
        children: [r, o.jsx(Es, {
            className: "ml-auto h-4 w-4"
        })]
    }));
wf.displayName = Xn.displayName;
const xf = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(Zn, {
    ref: r,
    className: D("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", t),
    ...e
}));
xf.displayName = Zn.displayName;
const Is = p.forwardRef(({
    className: t,
    sideOffset: e = 4,
    ...r
}, s) => o.jsx(xi, {
    children: o.jsx(ea, {
        ref: s,
        sideOffset: e,
        className: D("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", t),
        ...r
    })
}));
Is.displayName = ea.displayName;
const Lt = p.forwardRef(({
    className: t,
    inset: e,
    ...r
}, s) => o.jsx(ta, {
    ref: s,
    className: D("relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground", e && "pl-8", t),
    ...r
}));
Lt.displayName = ta.displayName;
const _f = p.forwardRef(({
    className: t,
    children: e,
    checked: r,
    ...s
}, n) => o.jsxs(ra, {
    ref: n,
    className: D("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground", t),
    checked: r,
    ...s,
    children: [o.jsx("span", {
        className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
        children: o.jsx(sa, {
            children: o.jsx(Ss, {
                className: "h-4 w-4"
            })
        })
    }), e]
}));
_f.displayName = ra.displayName;
const kf = p.forwardRef(({
    className: t,
    children: e,
    ...r
}, s) => o.jsxs(na, {
    ref: s,
    className: D("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground", t),
    ...r,
    children: [o.jsx("span", {
        className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
        children: o.jsx(sa, {
            children: o.jsx(Kl, {
                className: "h-2 w-2 fill-current"
            })
        })
    }), e]
}));
kf.displayName = na.displayName;
const jf = p.forwardRef(({
    className: t,
    inset: e,
    ...r
}, s) => o.jsx(aa, {
    ref: s,
    className: D("px-2 py-1.5 text-sm font-semibold", e && "pl-8", t),
    ...r
}));
jf.displayName = aa.displayName;
const Tf = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(oa, {
    ref: r,
    className: D("-mx-1 my-1 h-px bg-muted", t),
    ...e
}));
Tf.displayName = oa.displayName;
const Gr = [{
        code: "uz",
        name: "O'zbekcha",
        flag: "🇺🇿"
    }, {
        code: "ru",
        name: "Русский",
        flag: "🇷🇺"
    }, {
        code: "uz-cyrl",
        name: "Ўзбекча",
        flag: "🇺🇿"
    }],
    gs = () => {
        const {
            language: t,
            setLanguage: e
        } = Le(), r = Gr.find(s => s.code === t) || Gr[0];
        return o.jsxs(Eo, {
            children: [o.jsx(Co, {
                asChild: !0,
                children: o.jsxs(de, {
                    variant: "outline",
                    size: "sm",
                    className: "gap-2 bg-background/50 backdrop-blur-sm border-border/50 hover:bg-background/80",
                    children: [o.jsx("span", {
                        className: "text-lg",
                        children: r.flag
                    }), o.jsx("span", {
                        className: "hidden sm:inline text-sm font-medium",
                        children: r.name
                    }), o.jsx(vr, {
                        className: "h-3 w-3 opacity-50"
                    })]
                })
            }), o.jsx(Is, {
                align: "end",
                className: "min-w-[140px]",
                children: Gr.map(s => o.jsxs(Lt, {
                    onClick: () => e(s.code),
                    className: `gap-3 cursor-pointer ${t===s.code?"bg-primary/10 text-primary":""}`,
                    children: [o.jsx("span", {
                        className: "text-lg",
                        children: s.flag
                    }), o.jsx("span", {
                        className: "font-medium",
                        children: s.name
                    })]
                }, s.code))
            })]
        })
    },
    qn = () => {
        const {
            theme: t,
            resolvedTheme: e,
            setTheme: r
        } = df();
        return o.jsxs(Eo, {
            children: [o.jsx(Co, {
                asChild: !0,
                children: o.jsxs(de, {
                    variant: "ghost",
                    size: "icon",
                    className: "relative overflow-hidden",
                    children: [o.jsx(hn, {
                        className: `h-5 w-5 transition-all duration-300 ${e==="dark"?"rotate-90 scale-0":"rotate-0 scale-100"}`
                    }), o.jsx(dn, {
                        className: `absolute h-5 w-5 transition-all duration-300 ${e==="dark"?"rotate-0 scale-100":"-rotate-90 scale-0"}`
                    }), o.jsx("span", {
                        className: "sr-only",
                        children: "Rejimni o'zgartirish"
                    })]
                })
            }), o.jsxs(Is, {
                align: "end",
                children: [o.jsxs(Lt, {
                    onClick: () => r("light"),
                    className: "gap-2",
                    children: [o.jsx(hn, {
                        className: "h-4 w-4"
                    }), o.jsx("span", {
                        children: "Yorug'"
                    }), t === "light" && o.jsx("span", {
                        className: "ml-auto text-primary",
                        children: "✓"
                    })]
                }), o.jsxs(Lt, {
                    onClick: () => r("dark"),
                    className: "gap-2",
                    children: [o.jsx(dn, {
                        className: "h-4 w-4"
                    }), o.jsx("span", {
                        children: "Tungi"
                    }), t === "dark" && o.jsx("span", {
                        className: "ml-auto text-primary",
                        children: "✓"
                    })]
                }), o.jsxs(Lt, {
                    onClick: () => r("system"),
                    className: "gap-2",
                    children: [o.jsx(rc, {
                        className: "h-4 w-4"
                    }), o.jsx("span", {
                        children: "Tizim"
                    }), t === "system" && o.jsx("span", {
                        className: "ml-auto text-primary",
                        children: "✓"
                    })]
                })]
            })]
        })
    },
    Ao = "/assets/logo-BwNlzo80.png",
    Sf = () => {
        const {
            user: t,
            isAdmin: e,
            signOut: r
        } = of (), [s, n] = p.useState(!1), {
            t: a
        } = Le(), {
            data: i,
            isLoading: l
        } = kr(), c = l || !i;
        return o.jsx("header", {
            className: "sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border",
            children: o.jsx("div", {
                className: "container",
                children: o.jsxs("div", {
                    className: "flex items-center justify-between h-14 md:h-16",
                    children: [o.jsx(W, {
                        to: "/",
                        className: "flex items-center gap-1 group shrink-0",
                        children: c ? o.jsxs(o.Fragment, {
                            children: [o.jsx("div", {
                                className: "h-7 sm:h-8 lg:h-10 w-7 sm:w-8 lg:w-10 bg-muted animate-pulse rounded"
                            }), o.jsx("div", {
                                className: "h-5 sm:h-6 w-32 sm:w-40 bg-muted animate-pulse rounded"
                            })]
                        }) : o.jsxs(o.Fragment, {
                            children: [o.jsx("img", {
                                src: i ? .site_logo || Ao,
                                alt: i ? .site_name || "Promokod Uzbekistan",
                                className: "h-7 sm:h-8 lg:h-10 w-auto object-contain"
                            }), o.jsx("span", {
                                className: "text-base sm:text-lg lg:text-xl font-bold text-foreground whitespace-nowrap",
                                children: i ? .site_name ? o.jsx("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: i.site_name
                                    }
                                }) : o.jsxs(o.Fragment, {
                                    children: [o.jsx("span", {
                                        className: "hidden xs:inline",
                                        children: "Promokod "
                                    }), o.jsx("span", {
                                        className: "xs:hidden",
                                        children: "P"
                                    }), o.jsx("span", {
                                        className: "text-primary",
                                        children: "Uzbekistan"
                                    })]
                                })
                            })]
                        })
                    }), o.jsxs("nav", {
                        className: "hidden lg:flex items-center gap-4 xl:gap-8",
                        children: [o.jsx(W, {
                            to: "/",
                            className: "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                            children: a("home")
                        }), o.jsx(W, {
                            to: "/kategoriyalar",
                            className: "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                            children: a("categories")
                        }), o.jsx(W, {
                            to: "/dokonlar",
                            className: "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                            children: a("stores")
                        }), o.jsx(W, {
                            to: "/products",
                            className: "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                            children: "Mahsulotlar"
                        }), o.jsx(W, {
                            to: "/blog",
                            className: "text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                            children: a("blog")
                        }), e && o.jsxs(W, {
                            to: "/admin",
                            className: "text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1",
                            children: [o.jsx(un, {
                                className: "w-4 h-4"
                            }), "Admin"]
                        })]
                    }), o.jsxs("div", {
                        className: "flex items-center gap-1 md:gap-2",
                        children: [o.jsxs("div", {
                            className: "hidden md:flex items-center gap-1",
                            children: [i ? .telegram_url && o.jsx("a", {
                                href: i.telegram_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-[#0088cc]/10 hover:bg-[#0088cc]/20 transition-colors",
                                children: o.jsx("img", {
                                    src: Xe,
                                    alt: "Telegram",
                                    className: "w-4 h-4"
                                })
                            }), i ? .instagram_url && o.jsx("a", {
                                href: i.instagram_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-[#E4405F]/10 hover:bg-[#E4405F]/20 transition-colors",
                                children: o.jsx(cn, {
                                    className: "w-4 h-4 text-[#E4405F]"
                                })
                            }), i ? .facebook_url && o.jsx("a", {
                                href: i.facebook_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-[#1877F2]/10 hover:bg-[#1877F2]/20 transition-colors",
                                children: o.jsx("svg", {
                                    className: "w-4 h-4 text-[#1877F2]",
                                    fill: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: o.jsx("path", {
                                        d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                                    })
                                })
                            }), i ? .threads_url && o.jsx("a", {
                                href: i.threads_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors",
                                children: o.jsx("svg", {
                                    className: "w-4 h-4",
                                    fill: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: o.jsx("path", {
                                        d: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.33-3.022.88-.73 2.107-1.168 3.656-1.3l.672-.034c.51-.024.96-.039 1.37-.039.527 0 .97.019 1.366.058-.025-.18-.066-.37-.127-.573-.5-1.652-1.891-2.64-3.72-2.64-.05 0-.1 0-.15.002-1.17.032-2.125.389-2.844 1.065-.636.598-1.038 1.409-1.196 2.414l-2.015-.345c.228-1.47.844-2.686 1.833-3.616 1.088-1.024 2.538-1.557 4.19-1.539h.018c2.611.025 4.538 1.456 5.274 3.918.164.55.267 1.115.305 1.687 1.177.684 2.118 1.58 2.733 2.615.828 1.395 1.03 3.212.555 4.984-.631 2.357-2.193 4.203-4.533 5.352-1.82.894-3.97 1.298-6.406 1.2zm1.282-6.5c1.086-.058 1.882-.448 2.364-1.158.507-.746.767-1.772.775-3.05-.398-.023-.838-.035-1.324-.035-.337 0-.716.012-1.138.035l-.633.032c-2.233.19-3.312 1.05-3.253 2.124.035.615.397 1.14.99 1.525.67.436 1.462.57 2.219.527z"
                                    })
                                })
                            }), i ? .tiktok_url && o.jsx("a", {
                                href: i.tiktok_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-foreground/10 hover:bg-foreground/20 transition-colors",
                                children: o.jsx("svg", {
                                    className: "w-4 h-4",
                                    fill: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: o.jsx("path", {
                                        d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
                                    })
                                })
                            }), i ? .pinterest_url && o.jsx("a", {
                                href: i.pinterest_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-[#E60023]/10 hover:bg-[#E60023]/20 transition-colors",
                                children: o.jsx("svg", {
                                    className: "w-4 h-4 text-[#E60023]",
                                    fill: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: o.jsx("path", {
                                        d: "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"
                                    })
                                })
                            }), i ? .phone_number && o.jsx("a", {
                                href: `tel:${i.phone_number}`,
                                className: "flex items-center justify-center w-8 h-8 rounded-full bg-green-500/10 hover:bg-green-500/20 transition-colors",
                                children: o.jsx(sc, {
                                    className: "w-4 h-4 text-green-500"
                                })
                            })]
                        }), o.jsxs("div", {
                            className: "hidden sm:flex items-center gap-1 md:gap-2",
                            children: [o.jsx(qn, {}), o.jsx(gs, {})]
                        }), o.jsx("div", {
                            className: "flex sm:hidden items-center",
                            children: o.jsx(gs, {})
                        }), t ? o.jsx(de, {
                            variant: "outline",
                            size: "sm",
                            onClick: () => r(),
                            className: "hidden lg:inline-flex",
                            children: a("logout")
                        }) : o.jsx(W, {
                            to: "/auth",
                            className: "hidden lg:inline-flex",
                            children: o.jsx(de, {
                                variant: "default",
                                size: "sm",
                                className: "px-4 font-semibold",
                                children: a("login")
                            })
                        }), o.jsxs(mf, {
                            open: s,
                            onOpenChange: n,
                            children: [o.jsx(pf, {
                                asChild: !0,
                                children: o.jsx(de, {
                                    variant: "ghost",
                                    size: "icon",
                                    className: "lg:hidden",
                                    children: o.jsx(tc, {
                                        className: "w-5 h-5"
                                    })
                                })
                            }), o.jsx(So, {
                                side: "right",
                                className: "w-72",
                                children: o.jsxs("nav", {
                                    className: "flex flex-col gap-4 mt-8",
                                    children: [o.jsx(W, {
                                        to: "/",
                                        onClick: () => n(!1),
                                        className: "text-lg font-medium text-foreground hover:text-primary transition-colors py-2",
                                        children: a("home")
                                    }), o.jsx(W, {
                                        to: "/kategoriyalar",
                                        onClick: () => n(!1),
                                        className: "text-lg font-medium text-foreground hover:text-primary transition-colors py-2",
                                        children: a("categories")
                                    }), o.jsx(W, {
                                        to: "/dokonlar",
                                        onClick: () => n(!1),
                                        className: "text-lg font-medium text-foreground hover:text-primary transition-colors py-2",
                                        children: a("stores")
                                    }), o.jsx(W, {
                                        to: "/products",
                                        onClick: () => n(!1),
                                        className: "text-lg font-medium text-foreground hover:text-primary transition-colors py-2",
                                        children: "Mahsulotlar"
                                    }), o.jsx(W, {
                                        to: "/blog",
                                        onClick: () => n(!1),
                                        className: "text-lg font-medium text-foreground hover:text-primary transition-colors py-2",
                                        children: a("blog")
                                    }), e && o.jsxs(W, {
                                        to: "/admin",
                                        onClick: () => n(!1),
                                        className: "text-lg font-medium text-primary hover:text-primary/80 transition-colors py-2 flex items-center gap-2",
                                        children: [o.jsx(un, {
                                            className: "w-5 h-5"
                                        }), "Admin panel"]
                                    }), (i ? .telegram_url || i ? .instagram_url || i ? .facebook_url) && o.jsxs("div", {
                                        className: "flex items-center gap-3 py-2",
                                        children: [i ? .telegram_url && o.jsx("a", {
                                            href: i.telegram_url,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "flex items-center justify-center w-10 h-10 rounded-full bg-[#0088cc]/10 hover:bg-[#0088cc]/20 transition-colors",
                                            children: o.jsx("img", {
                                                src: Xe,
                                                alt: "Telegram",
                                                className: "w-5 h-5"
                                            })
                                        }), i ? .instagram_url && o.jsx("a", {
                                            href: i.instagram_url,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "flex items-center justify-center w-10 h-10 rounded-full bg-[#E4405F]/10 hover:bg-[#E4405F]/20 transition-colors",
                                            children: o.jsx(cn, {
                                                className: "w-5 h-5 text-[#E4405F]"
                                            })
                                        }), i ? .facebook_url && o.jsx("a", {
                                            href: i.facebook_url,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: "flex items-center justify-center w-10 h-10 rounded-full bg-[#1877F2]/10 hover:bg-[#1877F2]/20 transition-colors",
                                            children: o.jsx("svg", {
                                                className: "w-5 h-5 text-[#1877F2]",
                                                fill: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: o.jsx("path", {
                                                    d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                                                })
                                            })
                                        })]
                                    }), o.jsx("div", {
                                        className: "sm:hidden py-2",
                                        children: o.jsx(qn, {})
                                    }), o.jsx("div", {
                                        className: "border-t border-border pt-4 mt-4",
                                        children: t ? o.jsx(de, {
                                            variant: "outline",
                                            className: "w-full",
                                            onClick: () => {
                                                r(), n(!1)
                                            },
                                            children: a("logout")
                                        }) : o.jsx(W, {
                                            to: "/auth",
                                            onClick: () => n(!1),
                                            children: o.jsx(de, {
                                                variant: "default",
                                                className: "w-full",
                                                children: a("login")
                                            })
                                        })
                                    })]
                                })
                            })]
                        })]
                    })]
                })
            })
        })
    },
    Ef = ({
        searchQuery: t,
        onSearchChange: e
    }) => {
        const [r, s] = p.useState(0), [n, a] = p.useState([]), [i, l] = p.useState(!0), c = p.useRef(0), d = p.useRef(null);
        Le(), p.useEffect(() => {
            const f = async () => {
                const {
                    data: x
                } = await Q.from("banners").select("image_url, link_url").eq("is_active", !0).order("display_order", {
                    ascending: !0
                });
                x && x.length > 0 && a(x), l(!1)
            };
            f();
            const v = Q.channel("banners-updates").on("postgres_changes", {
                event: "*",
                schema: "public",
                table: "banners"
            }, () => f()).subscribe();
            return () => {
                Q.removeChannel(v)
            }
        }, []), p.useEffect(() => {
            if (n.length === 0) return;
            const f = setInterval(() => {
                s(v => (v + 1) % n.length)
            }, 5e3);
            return () => clearInterval(f)
        }, [n.length]);
        const h = f => {
                c.current = f.touches[0].clientX
            },
            m = f => {
                const v = f.changedTouches[0].clientX,
                    x = c.current - v;
                Math.abs(x) > 50 && (x > 0 ? s(b => (b + 1) % n.length) : s(b => (b - 1 + n.length) % n.length))
            },
            g = f => {
                f.link_url && window.open(f.link_url, "_blank", "noopener,noreferrer")
            },
            u = () => {
                s(f => (f - 1 + n.length) % n.length)
            },
            y = () => {
                s(f => (f + 1) % n.length)
            };
        return o.jsx("section", {
            className: "relative overflow-hidden pt-4 pb-4 md:pt-6 md:pb-6",
            children: o.jsx("div", {
                className: "container mx-auto px-0 md:px-4",
                children: o.jsx("div", {
                    className: "w-full",
                    children: o.jsxs("div", {
                        ref: d,
                        className: "relative rounded-none md:rounded-2xl overflow-hidden bg-muted",
                        onTouchStart: h,
                        onTouchEnd: m,
                        children: [i && o.jsx("div", {
                            className: "aspect-[16/6] md:aspect-[16/5] flex items-center justify-center",
                            children: o.jsx("div", {
                                className: "animate-spin w-8 h-8 border-3 border-primary border-t-transparent rounded-full"
                            })
                        }), !i && n.length > 0 && o.jsxs("div", {
                            className: "relative aspect-[16/6] md:aspect-[16/5]",
                            children: [n.map((f, v) => o.jsx("div", {
                                onClick: () => g(f),
                                className: `absolute inset-0 transition-opacity duration-500 ease-out ${v===r?"opacity-100 z-10":"opacity-0 z-0"} ${f.link_url?"cursor-pointer":""}`,
                                children: o.jsx("img", {
                                    src: f.image_url,
                                    alt: `Banner ${v+1}`,
                                    className: "w-full h-full object-cover",
                                    draggable: !1
                                })
                            }, v)), n.length > 1 && o.jsxs(o.Fragment, {
                                children: [o.jsx("button", {
                                    onClick: u,
                                    className: "absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-background/80 hover:bg-background flex items-center justify-center transition-colors shadow-md",
                                    "aria-label": "Previous",
                                    children: o.jsx(Wa, {
                                        className: "w-4 h-4 md:w-5 md:h-5 text-foreground"
                                    })
                                }), o.jsx("button", {
                                    onClick: y,
                                    className: "absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-background/80 hover:bg-background flex items-center justify-center transition-colors shadow-md",
                                    "aria-label": "Next",
                                    children: o.jsx(Es, {
                                        className: "w-4 h-4 md:w-5 md:h-5 text-foreground"
                                    })
                                })]
                            }), n.length > 1 && o.jsx("div", {
                                className: "absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2",
                                children: n.map((f, v) => o.jsx("button", {
                                    onClick: () => s(v),
                                    className: `w-2 h-2 rounded-full transition-all duration-200 ${v===r?"bg-primary w-6":"bg-background/60 hover:bg-background/80"}`,
                                    "aria-label": `Go to slide ${v+1}`
                                }, v))
                            })]
                        })]
                    })
                })
            })
        })
    },
    Cf = ({
        categories: t,
        activeCategory: e,
        onCategoryChange: r
    }) => o.jsx("div", {
        className: "flex items-center gap-6 overflow-x-auto pb-2 scrollbar-hide",
        children: t.map((s, n) => {
            const a = e === s.name;
            return o.jsxs("button", {
                onClick: () => r(s.name),
                className: `relative flex items-center gap-1.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${a?"text-foreground":"text-muted-foreground hover:text-foreground"}`,
                style: {
                    animationDelay: `${n*50}ms`
                },
                children: [o.jsx("span", {
                    children: s.icon
                }), o.jsx("span", {
                    children: s.name
                }), a && o.jsx("span", {
                    className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                })]
            }, s.name)
        })
    }),
    No = Jn,
    Km = Yn,
    Af = Qn,
    Ro = p.forwardRef(({
        className: t,
        ...e
    }, r) => o.jsx(fr, {
        ref: r,
        className: D("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", t),
        ...e
    }));
Ro.displayName = fr.displayName;
const $s = p.forwardRef(({
    className: t,
    children: e,
    ...r
}, s) => o.jsxs(Af, {
    children: [o.jsx(Ro, {}), o.jsxs(mr, {
        ref: s,
        className: D("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg", t),
        ...r,
        children: [e, o.jsxs(Gn, {
            className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-accent data-[state=open]:text-muted-foreground hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none",
            children: [o.jsx(br, {
                className: "h-4 w-4"
            }), o.jsx("span", {
                className: "sr-only",
                children: "Close"
            })]
        })]
    })]
}));
$s.displayName = mr.displayName;
const Ze = ({
    className: t,
    ...e
}) => o.jsx("div", {
    className: D("flex flex-col space-y-1.5 text-center sm:text-left", t),
    ...e
});
Ze.displayName = "DialogHeader";
const Nf = ({
    className: t,
    ...e
}) => o.jsx("div", {
    className: D("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", t),
    ...e
});
Nf.displayName = "DialogFooter";
const et = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(pr, {
    ref: r,
    className: D("text-lg font-semibold leading-none tracking-tight", t),
    ...e
}));
et.displayName = pr.displayName;
const Rf = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(gr, {
    ref: r,
    className: D("text-sm text-muted-foreground", t),
    ...e
}));
Rf.displayName = gr.displayName;
const Of = ({
        id: t,
        slug: e,
        brandSlug: r,
        store: s,
        logo: n,
        discount: a,
        code: i,
        description: l,
        descriptionRu: c,
        descriptionUzCyrl: d,
        expiryDate: h,
        category: m,
        isHot: g = !1,
        isActive: u = !0,
        createdAt: y,
        youtubeUrl: f,
        websiteUrl: v,
        promoType: x = "code",
        buttonText: b,
        buttonTextRu: w,
        buttonTextUzCyrl: k,
        badgeText: C,
        badgeEmoji: j,
        badgeColor: O,
        coverageArea: V,
        coverageAreaRu: H,
        coverageAreaUzCyrl: fe
    }) => {
        const [ne, I] = p.useState(!1), [ve, A] = p.useState(!1), {
            t: M,
            language: B
        } = Le(), re = () => B === "ru" && c ? c : B === "uz-cyrl" && d ? d : l, ue = () => B === "ru" && w ? w : B === "uz-cyrl" && k ? k : b || "Chegirmani olish", N = () => B === "ru" && H ? H : B === "uz-cyrl" && fe ? fe : V, ie = !u || (() => {
            if (!h) return !1;
            const R = new Date;
            return R.setHours(0, 0, 0, 0), new Date(h) < R
        })(), L = R => {
            switch (R) {
                case "green":
                    return "bg-gradient-to-r from-green-500 to-green-600";
                case "blue":
                    return "bg-gradient-to-r from-blue-500 to-blue-600";
                case "purple":
                    return "bg-gradient-to-r from-purple-500 to-purple-600";
                case "red":
                    return "bg-gradient-to-r from-red-500 to-red-600";
                case "gray":
                    return "bg-gradient-to-r from-gray-500 to-gray-600";
                default:
                    return "gradient-hero"
            }
        }, U = C || j, q = () => i.length <= 4 ? "****" : i.substring(0, 2) + "****" + i.substring(i.length - 2), he = async () => {
            await navigator.clipboard.writeText(i), I(!0), ld.success(M("codeCopied"), {
                description: `${i} ${M("copiedToClipboard")}`
            }), t && await Q.rpc("increment_copy_count", {
                promo_id: t
            }), setTimeout(() => I(!1), 2e3)
        }, Oe = async R => {
            if (R.preventDefault(), R.stopPropagation(), A(!0), t) try {
                await Q.from("promo_code_clicks").insert({
                    promo_code_id: t,
                    action_type: "view"
                })
            } catch {}
        }, G = () => {
            v && window.open(v, "_blank", "noopener,noreferrer"), t && (async () => {
                try {
                    await Q.rpc("increment_copy_count", {
                        promo_id: t
                    })
                } catch {}
            })()
        }, Tt = o.jsxs(o.Fragment, {
            children: [ie ? o.jsxs("div", {
                className: "absolute -top-1 -right-1 gradient-inactive text-white text-xs font-bold px-3 py-1 rounded-full shadow-md",
                children: ["⏸️ ", M("inactive")]
            }) : U ? o.jsxs("div", {
                className: `absolute -top-1 -right-1 ${L(O)} text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`,
                children: [j, " ", C]
            }) : g ? o.jsxs("div", {
                className: "absolute -top-1 -right-1 gradient-hero text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-glow animate-pulse-glow",
                children: ["🔥 ", M("hotDeal")]
            }) : null, o.jsxs("div", {
                className: "flex items-start gap-4 mb-4",
                children: [r ? o.jsx(W, {
                    to: `/store/${r}`,
                    className: "w-14 h-14 rounded-xl bg-secondary flex items-center justify-center overflow-hidden shrink-0 border border-border hover:border-primary hover:shadow-md transition-all duration-200",
                    onClick: R => R.stopPropagation(),
                    children: o.jsx("img", {
                        src: n,
                        alt: `${s} logo`,
                        className: "w-full h-full object-cover",
                        onError: R => {
                            R.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s)}&background=random&size=80`
                        }
                    })
                }) : o.jsx("div", {
                    className: "w-14 h-14 rounded-xl bg-secondary flex items-center justify-center overflow-hidden shrink-0 border border-border",
                    children: o.jsx("img", {
                        src: n,
                        alt: `${s} logo`,
                        className: "w-full h-full object-cover",
                        onError: R => {
                            R.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s)}&background=random&size=80`
                        }
                    })
                }), o.jsxs("div", {
                    className: "flex-1 min-w-0",
                    children: [o.jsxs("span", {
                        className: "inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full mb-1.5",
                        children: [o.jsx(nc, {
                            className: "w-3 h-3"
                        }), m]
                    }), o.jsx("h3", {
                        className: "text-lg font-bold text-foreground truncate",
                        children: s
                    })]
                })]
            }), o.jsx("p", {
                className: "text-muted-foreground text-sm mb-3 line-clamp-3",
                children: re()
            }), o.jsxs("div", {
                className: "flex items-center gap-2 text-xs text-muted-foreground mb-2",
                children: [o.jsx(ec, {
                    className: "w-3.5 h-3.5 text-primary"
                }), o.jsxs("span", {
                    className: "line-clamp-1",
                    children: [M("coverageArea"), ": ", N() || M("allUzbekistan")]
                })]
            }), o.jsxs("div", {
                className: "flex items-center gap-2 text-xs text-muted-foreground mb-4",
                children: [o.jsx(Wl, {
                    className: "w-3.5 h-3.5"
                }), o.jsxs("span", {
                    children: [M("validUntil"), " ", h]
                })]
            }), x === "code" ? o.jsxs("div", {
                className: "flex items-center gap-3 mb-4",
                children: [o.jsx("div", {
                    className: "flex-1 bg-secondary rounded-xl px-4 py-3 font-mono text-base font-bold text-muted-foreground tracking-wider border-2 border-dashed border-primary/20",
                    children: q()
                }), o.jsxs(de, {
                    className: "h-12 px-4 shrink-0 gap-2 bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground font-semibold touch-manipulation transition-colors duration-200",
                    onClick: Oe,
                    onTouchEnd: Oe,
                    children: [o.jsx(Jl, {
                        className: "w-4 h-4"
                    }), M("showCode")]
                })]
            }) : o.jsx("div", {
                className: "mb-4",
                children: o.jsxs(de, {
                    className: "w-full h-12 text-base font-bold gap-2 touch-manipulation bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200",
                    onClick: R => {
                        R.preventDefault(), R.stopPropagation(), G()
                    },
                    onTouchEnd: R => {
                        R.preventDefault(), R.stopPropagation(), G()
                    },
                    children: [o.jsx(Ql, {
                        className: "w-5 h-5"
                    }), ue()]
                })
            }), o.jsxs("div", {
                className: "flex items-center gap-2",
                children: [f && o.jsxs(de, {
                    variant: "secondary",
                    size: "sm",
                    className: "flex-1 gap-2 touch-manipulation",
                    onClick: R => {
                        R.preventDefault(), R.stopPropagation(), window.open(f, "_blank")
                    },
                    onTouchEnd: R => {
                        R.preventDefault(), R.stopPropagation(), window.open(f, "_blank")
                    },
                    children: [o.jsx(ac, {
                        className: "w-4 h-4 text-red-500"
                    }), o.jsx("span", {
                        className: "text-xs",
                        children: M("tutorial")
                    })]
                }), x === "code" && o.jsxs(de, {
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 gap-2 touch-manipulation",
                    onClick: R => {
                        R.preventDefault(), R.stopPropagation(), window.open(v, "_blank")
                    },
                    onTouchEnd: R => {
                        R.preventDefault(), R.stopPropagation(), window.open(v, "_blank")
                    },
                    children: [o.jsx(ln, {
                        className: "w-4 h-4"
                    }), o.jsx("span", {
                        className: "text-xs",
                        children: M("goToSite")
                    })]
                })]
            }), o.jsx(No, {
                open: ve,
                onOpenChange: A,
                children: o.jsxs($s, {
                    className: "sm:max-w-md",
                    onClick: R => R.stopPropagation(),
                    children: [o.jsx(Ze, {
                        children: o.jsxs(et, {
                            className: "flex items-center gap-3",
                            children: [o.jsx("img", {
                                src: n,
                                alt: s,
                                className: "w-10 h-10 rounded-lg object-cover",
                                onError: R => {
                                    R.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(s)}&background=random&size=80`
                                }
                            }), o.jsxs("div", {
                                children: [o.jsx("div", {
                                    className: "text-lg font-bold",
                                    children: s
                                }), o.jsx("div", {
                                    className: "text-sm font-normal text-muted-foreground",
                                    children: a
                                })]
                            })]
                        })
                    }), o.jsxs("div", {
                        className: "space-y-4 py-4",
                        children: [o.jsx("p", {
                            className: "text-sm text-muted-foreground",
                            children: re()
                        }), o.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [o.jsx("div", {
                                className: "flex-1 bg-secondary rounded-xl px-4 py-4 font-mono text-xl font-bold text-foreground tracking-wider border-2 border-dashed border-primary/30 text-center",
                                children: i
                            }), o.jsx(de, {
                                variant: ne ? "accent" : "default",
                                size: "icon",
                                className: "h-14 w-14 shrink-0",
                                onClick: R => {
                                    R.stopPropagation(), he()
                                },
                                children: ne ? o.jsx(Ss, {
                                    className: "w-6 h-6"
                                }) : o.jsx(Gl, {
                                    className: "w-6 h-6"
                                })
                            })]
                        }), o.jsxs(de, {
                            className: "w-full gap-2",
                            onClick: R => {
                                R.stopPropagation(), window.open(v, "_blank")
                            },
                            children: [o.jsx(ln, {
                                className: "w-4 h-4"
                            }), M("goToSite")]
                        }), o.jsxs("p", {
                            className: "text-xs text-muted-foreground text-center",
                            children: [M("validUntil"), " ", h]
                        })]
                    })]
                })
            })]
        });
        return o.jsx("div", {
            className: `promo-card group ${ie?"opacity-70":""}`,
            children: Tt
        })
    },
    Pf = () => {
        const [t, e] = p.useState([]), [r, s] = p.useState(!0);
        if (p.useEffect(() => {
                (async () => {
                    const {
                        data: i
                    } = await Q.from("brands").select("id, name, slug, logo_url, display_order").order("display_order", {
                        ascending: !0
                    });
                    i && e(i), s(!1)
                })()
            }, []), r) return o.jsx("section", {
            id: "brendlar",
            className: "py-12 bg-secondary/30",
            children: o.jsxs("div", {
                className: "container",
                children: [o.jsx("h2", {
                    className: "text-2xl font-bold text-foreground mb-8 text-center",
                    children: "Hamkorlar"
                }), o.jsx("div", {
                    className: "flex justify-center",
                    children: o.jsx("div", {
                        className: "animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"
                    })
                })]
            })
        });
        if (t.length === 0) return o.jsx("section", {
            id: "brendlar",
            className: "py-12 bg-secondary/30",
            children: o.jsxs("div", {
                className: "container",
                children: [o.jsx("h2", {
                    className: "text-2xl font-bold text-foreground mb-6 text-center",
                    children: "Hamkorlar"
                }), o.jsx("p", {
                    className: "text-muted-foreground text-center",
                    children: "Brendlar logolari tez orada qo'shiladi..."
                })]
            })
        });
        const n = [...t, ...t];
        return o.jsxs("section", {
            id: "brendlar",
            className: "py-12 bg-secondary/30 overflow-hidden",
            children: [o.jsx("div", {
                className: "container",
                children: o.jsx("h2", {
                    className: "text-2xl font-bold text-foreground mb-8 text-center",
                    children: "Hamkorlar"
                })
            }), o.jsx("div", {
                className: "relative",
                children: o.jsx("div", {
                    className: "flex gap-6 animate-marquee",
                    style: {
                        width: `${n.length*140}px`
                    },
                    children: n.map((a, i) => o.jsxs(W, {
                        to: `/store/${a.slug||a.name.toLowerCase().replace(/\s+/g,"-")}`,
                        className: "bg-card rounded-xl p-4 flex flex-col items-center justify-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group shrink-0 w-[120px]",
                        children: [o.jsx("div", {
                            className: "w-14 h-14 mb-2 flex items-center justify-center overflow-hidden",
                            children: a.logo_url ? o.jsx("img", {
                                src: a.logo_url,
                                alt: a.name,
                                className: "w-full h-full object-cover rounded-lg"
                            }) : o.jsx("div", {
                                className: "w-full h-full bg-secondary rounded-lg flex items-center justify-center text-xl font-bold text-muted-foreground",
                                children: a.name.charAt(0)
                            })
                        }), o.jsx("span", {
                            className: "text-xs font-medium text-foreground text-center truncate w-full group-hover:text-primary transition-colors",
                            children: a.name
                        })]
                    }, `${a.id}-${i}`))
                })
            })]
        })
    },
    If = () => {
        const [t, e] = p.useState([]), [r, s] = p.useState([]), [n, a] = p.useState("all"), [i, l] = p.useState(!0), c = p.useRef(null);
        Le(), p.useEffect(() => {
            (async () => {
                const {
                    data: y
                } = await Q.from("product_categories").select("id, name, icon").order("display_order", {
                    ascending: !0
                });
                y && s(y);
                const {
                    data: f
                } = await Q.from("products").select(`
          id,
          name,
          image_url,
          original_price,
          sale_price,
          discount_percent,
          link_url,
          product_category:product_categories(id, name, icon)
        `).eq("is_active", !0).order("display_order", {
                    ascending: !0
                });
                f && e(f), l(!1)
            })()
        }, []);
        const d = n === "all" ? t : t.filter(u => u.product_category ? .id === n),
            h = u => {
                c.current && c.current.scrollBy({
                    left: u === "left" ? -300 : 300,
                    behavior: "smooth"
                })
            },
            m = u => {
                u.link_url && window.open(u.link_url, "_blank", "noopener,noreferrer")
            },
            g = u => new Intl.NumberFormat("uz-UZ").format(u) + " so'm";
        return i ? o.jsx("section", {
            className: "py-8 md:py-12",
            children: o.jsx("div", {
                className: "container mx-auto px-4",
                children: o.jsxs("div", {
                    className: "animate-pulse",
                    children: [o.jsx("div", {
                        className: "h-8 bg-muted rounded w-48 mb-6"
                    }), o.jsx("div", {
                        className: "flex gap-4 overflow-hidden",
                        children: [1, 2, 3, 4, 5].map(u => o.jsx("div", {
                            className: "min-w-[180px] h-64 bg-muted rounded-xl"
                        }, u))
                    })]
                })
            })
        }) : t.length === 0 ? null : o.jsx("section", {
            className: "py-8 md:py-12",
            children: o.jsxs("div", {
                className: "container mx-auto px-4",
                children: [o.jsxs("div", {
                    className: "flex items-center justify-between mb-6",
                    children: [o.jsx("h2", {
                        className: "text-2xl md:text-3xl font-bold text-foreground",
                        children: "Mahsulotlar"
                    }), o.jsxs(W, {
                        to: "/products",
                        className: "flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group",
                        children: ["Barchasini ko'rish", o.jsx(Bl, {
                            className: "w-4 h-4 transition-transform group-hover:translate-x-1"
                        })]
                    })]
                }), o.jsxs("div", {
                    className: "flex items-center gap-6 overflow-x-auto pb-4 scrollbar-hide mb-4",
                    children: [o.jsxs("button", {
                        onClick: () => a("all"),
                        className: `relative flex items-center gap-1.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${n==="all"?"text-foreground":"text-muted-foreground hover:text-foreground"}`,
                        children: [o.jsx("span", {
                            children: "🛒"
                        }), o.jsx("span", {
                            children: "Barchasi"
                        }), n === "all" && o.jsx("span", {
                            className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                        })]
                    }), r.map(u => {
                        const y = n === u.id;
                        return o.jsxs("button", {
                            onClick: () => a(u.id),
                            className: `relative flex items-center gap-1.5 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${y?"text-foreground":"text-muted-foreground hover:text-foreground"}`,
                            children: [o.jsx("span", {
                                children: u.icon || "📦"
                            }), o.jsx("span", {
                                children: u.name
                            }), y && o.jsx("span", {
                                className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                            })]
                        }, u.id)
                    })]
                }), o.jsxs("div", {
                    className: "relative group",
                    children: [o.jsx("button", {
                        onClick: () => h("left"),
                        className: "absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/90 shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-background hover:scale-110 -translate-x-1/2",
                        children: o.jsx(Wa, {
                            className: "w-5 h-5"
                        })
                    }), o.jsx("button", {
                        onClick: () => h("right"),
                        className: "absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/90 shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-background hover:scale-110 translate-x-1/2",
                        children: o.jsx(Es, {
                            className: "w-5 h-5"
                        })
                    }), o.jsx("div", {
                        ref: c,
                        className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4",
                        children: d.slice(0, 10).map((u, y) => o.jsxs("div", {
                            onClick: () => m(u),
                            className: `bg-card rounded-xl border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] animate-fade-in ${u.link_url?"cursor-pointer":""}`,
                            style: {
                                animationDelay: `${y*100}ms`
                            },
                            children: [o.jsxs("div", {
                                className: "relative aspect-square bg-secondary/30 p-3 m-2 rounded-lg border border-border overflow-hidden group/image",
                                children: [u.image_url ? o.jsx("img", {
                                    src: u.image_url,
                                    alt: u.name,
                                    className: "w-full h-full object-contain transition-transform duration-500 group-hover/image:scale-110"
                                }) : o.jsx("div", {
                                    className: "w-full h-full flex items-center justify-center text-4xl",
                                    children: "📦"
                                }), u.discount_percent && u.discount_percent > 0 && o.jsxs("span", {
                                    className: "absolute top-1 right-1 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded animate-pulse",
                                    children: ["-", u.discount_percent, "%"]
                                })]
                            }), o.jsxs("div", {
                                className: "p-3",
                                children: [o.jsx("h3", {
                                    className: "text-sm font-medium text-foreground line-clamp-2 mb-2 transition-colors duration-200 group-hover:text-primary",
                                    children: u.name
                                }), o.jsxs("div", {
                                    className: "space-y-1",
                                    children: [u.sale_price && o.jsx("p", {
                                        className: "text-sm font-bold text-foreground",
                                        children: g(u.sale_price)
                                    }), u.original_price && u.sale_price && u.original_price > u.sale_price && o.jsx("p", {
                                        className: "text-xs text-muted-foreground line-through",
                                        children: g(u.original_price)
                                    }), u.original_price && u.sale_price && u.original_price > u.sale_price && o.jsxs("p", {
                                        className: "text-xs text-primary font-medium",
                                        children: ["Tejash: ", g(u.original_price - u.sale_price)]
                                    })]
                                })]
                            })]
                        }, u.id))
                    })]
                }), d.length === 0 && o.jsx("div", {
                    className: "text-center py-12 text-muted-foreground",
                    children: "Bu kategoriyada mahsulotlar topilmadi"
                })]
            })
        })
    },
    $f = () => {
        const {
            t
        } = Le(), {
            data: e,
            isLoading: r
        } = ws({
            queryKey: ["categories-grid"],
            queryFn: async () => {
                const {
                    data: s,
                    error: n
                } = await Q.from("categories").select("*").order("display_order", {
                    ascending: !0
                }).limit(12);
                if (n) throw n;
                return s
            }
        });
        return r ? o.jsxs("section", {
            className: "container py-8",
            children: [o.jsxs("div", {
                className: "flex items-center justify-between mb-6",
                children: [o.jsx("div", {
                    className: "h-7 bg-muted rounded w-48 animate-pulse"
                }), o.jsx("div", {
                    className: "h-5 bg-muted rounded w-32 animate-pulse"
                })]
            }), o.jsx("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",
                children: [1, 2, 3, 4, 5, 6, 7, 8].map(s => o.jsx("div", {
                    className: "bg-card rounded-xl p-4 animate-pulse h-24"
                }, s))
            })]
        }) : o.jsxs("section", {
            className: "container py-8",
            children: [o.jsxs("div", {
                className: "flex items-center justify-between mb-6",
                children: [o.jsx("h2", {
                    className: "text-xl md:text-2xl font-bold text-foreground",
                    children: t("categories")
                }), o.jsxs(W, {
                    to: "/kategoriyalar",
                    className: "text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1",
                    children: [t("viewAll"), o.jsx("span", {
                        className: "text-lg",
                        children: "›"
                    })]
                })]
            }), o.jsx("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",
                children: e ? .map((s, n) => o.jsxs(W, {
                    to: `/kategoriya/${s.slug||s.id}`,
                    className: "group bg-card rounded-xl p-4 border-2 border-dashed border-muted-foreground/40 hover:border-primary/60 card-hover flex flex-col items-center justify-center text-center min-h-[90px] opacity-0 animate-fade-in transition-colors",
                    style: {
                        animationDelay: `${n*50}ms`
                    },
                    children: [o.jsx("div", {
                        className: "text-2xl md:text-3xl mb-2 group-hover:scale-110 transition-transform",
                        children: s.icon || "🏷️"
                    }), o.jsx("span", {
                        className: "text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2",
                        children: s.name
                    })]
                }, s.id))
            })]
        })
    },
    Df = () => {
        const {
            t
        } = Le(), {
            data: e,
            isLoading: r
        } = ws({
            queryKey: ["brands-grid"],
            queryFn: async () => {
                const {
                    data: s,
                    error: n
                } = await Q.from("brands").select("*").eq("is_featured", !0).order("featured_order", {
                    ascending: !0
                }).limit(16);
                if (n) throw n;
                return s
            }
        });
        return r ? o.jsxs("section", {
            className: "container py-8",
            children: [o.jsxs("div", {
                className: "flex items-center justify-between mb-6",
                children: [o.jsx("div", {
                    className: "h-7 bg-muted rounded w-56 animate-pulse"
                }), o.jsx("div", {
                    className: "h-5 bg-muted rounded w-32 animate-pulse"
                })]
            }), o.jsx("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",
                children: [1, 2, 3, 4, 5, 6, 7, 8].map(s => o.jsx("div", {
                    className: "bg-card rounded-xl p-4 animate-pulse h-28"
                }, s))
            })]
        }) : !e || e.length === 0 ? null : o.jsxs("section", {
            className: "container py-8",
            children: [o.jsxs("div", {
                className: "flex items-center justify-between mb-6",
                children: [o.jsx("h2", {
                    className: "text-xl md:text-2xl font-bold text-foreground",
                    children: t("featuredBrands")
                }), o.jsxs(W, {
                    to: "/brendlar",
                    className: "text-sm font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1",
                    children: [t("viewAll"), o.jsx("span", {
                        className: "text-lg",
                        children: "›"
                    })]
                })]
            }), o.jsx("div", {
                className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",
                children: e ? .map((s, n) => o.jsxs(W, {
                    to: `/store/${s.slug}`,
                    className: "group bg-card rounded-xl p-4 border border-border card-hover flex flex-col items-center justify-center text-center min-h-[100px] opacity-0 animate-fade-in",
                    style: {
                        animationDelay: `${n*50}ms`
                    },
                    children: [s.featured_logo_url || s.logo_url ? o.jsx("div", {
                        className: "w-full h-12 flex items-center justify-center mb-2",
                        children: o.jsx("img", {
                            src: s.featured_logo_url || s.logo_url || "",
                            alt: s.name,
                            className: "max-h-12 max-w-[120px] object-contain group-hover:scale-105 transition-transform"
                        })
                    }) : o.jsx("div", {
                        className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform",
                        children: o.jsx("span", {
                            className: "text-lg font-bold text-primary",
                            children: s.name.substring(0, 2).toUpperCase()
                        })
                    }), o.jsx("span", {
                        className: "text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors line-clamp-1",
                        children: s.name
                    })]
                }, s.id))
            })]
        })
    };
var jr = "Collapsible",
    [Lf, Oo] = vs(jr),
    [Uf, Ds] = Lf(jr),
    Po = p.forwardRef((t, e) => {
        const {
            __scopeCollapsible: r,
            open: s,
            defaultOpen: n,
            disabled: a,
            onOpenChange: i,
            ...l
        } = t, [c, d] = hr({
            prop: s,
            defaultProp: n ? ? !1,
            onChange: i,
            caller: jr
        });
        return o.jsx(Uf, {
            scope: r,
            disabled: a,
            contentId: ia(),
            open: c,
            onOpenToggle: p.useCallback(() => d(h => !h), [d]),
            children: o.jsx(Ne.div, {
                "data-state": Us(c),
                "data-disabled": a ? "" : void 0,
                ...l,
                ref: e
            })
        })
    });
Po.displayName = jr;
var Io = "CollapsibleTrigger",
    $o = p.forwardRef((t, e) => {
        const {
            __scopeCollapsible: r,
            ...s
        } = t, n = Ds(Io, r);
        return o.jsx(Ne.button, {
            type: "button",
            "aria-controls": n.contentId,
            "aria-expanded": n.open || !1,
            "data-state": Us(n.open),
            "data-disabled": n.disabled ? "" : void 0,
            disabled: n.disabled,
            ...s,
            ref: e,
            onClick: xe(t.onClick, n.onOpenToggle)
        })
    });
$o.displayName = Io;
var Ls = "CollapsibleContent",
    Do = p.forwardRef((t, e) => {
        const {
            forceMount: r,
            ...s
        } = t, n = Ds(Ls, t.__scopeCollapsible);
        return o.jsx(Hn, {
            present: r || n.open,
            children: ({
                present: a
            }) => o.jsx(zf, { ...s,
                ref: e,
                present: a
            })
        })
    });
Do.displayName = Ls;
var zf = p.forwardRef((t, e) => {
    const {
        __scopeCollapsible: r,
        present: s,
        children: n,
        ...a
    } = t, i = Ds(Ls, r), [l, c] = p.useState(s), d = p.useRef(null), h = ur(e, d), m = p.useRef(0), g = m.current, u = p.useRef(0), y = u.current, f = i.open || l, v = p.useRef(f), x = p.useRef(void 0);
    return p.useEffect(() => {
        const b = requestAnimationFrame(() => v.current = !1);
        return () => cancelAnimationFrame(b)
    }, []), Kn(() => {
        const b = d.current;
        if (b) {
            x.current = x.current || {
                transitionDuration: b.style.transitionDuration,
                animationName: b.style.animationName
            }, b.style.transitionDuration = "0s", b.style.animationName = "none";
            const w = b.getBoundingClientRect();
            m.current = w.height, u.current = w.width, v.current || (b.style.transitionDuration = x.current.transitionDuration, b.style.animationName = x.current.animationName), c(s)
        }
    }, [i.open, s]), o.jsx(Ne.div, {
        "data-state": Us(i.open),
        "data-disabled": i.disabled ? "" : void 0,
        id: i.contentId,
        hidden: !f,
        ...a,
        ref: h,
        style: {
            "--radix-collapsible-content-height": g ? `${g}px` : void 0,
            "--radix-collapsible-content-width": y ? `${y}px` : void 0,
            ...t.style
        },
        children: f && n
    })
});

function Us(t) {
    return t ? "open" : "closed"
}
var Mf = Po,
    Bf = $o,
    qf = Do,
    Re = "Accordion",
    Ff = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"],
    [zs, Vf, Hf] = Fn(Re),
    [Tr, Wm] = vs(Re, [Hf, Oo]),
    Ms = Oo(),
    Lo = _.forwardRef((t, e) => {
        const {
            type: r,
            ...s
        } = t, n = s, a = s;
        return o.jsx(zs.Provider, {
            scope: t.__scopeAccordion,
            children: r === "multiple" ? o.jsx(Jf, { ...a,
                ref: e
            }) : o.jsx(Gf, { ...n,
                ref: e
            })
        })
    });
Lo.displayName = Re;
var [Uo, Kf] = Tr(Re), [zo, Wf] = Tr(Re, {
    collapsible: !1
}), Gf = _.forwardRef((t, e) => {
    const {
        value: r,
        defaultValue: s,
        onValueChange: n = () => {},
        collapsible: a = !1,
        ...i
    } = t, [l, c] = hr({
        prop: r,
        defaultProp: s ? ? "",
        onChange: n,
        caller: Re
    });
    return o.jsx(Uo, {
        scope: t.__scopeAccordion,
        value: _.useMemo(() => l ? [l] : [], [l]),
        onItemOpen: c,
        onItemClose: _.useCallback(() => a && c(""), [a, c]),
        children: o.jsx(zo, {
            scope: t.__scopeAccordion,
            collapsible: a,
            children: o.jsx(Mo, { ...i,
                ref: e
            })
        })
    })
}), Jf = _.forwardRef((t, e) => {
    const {
        value: r,
        defaultValue: s,
        onValueChange: n = () => {},
        ...a
    } = t, [i, l] = hr({
        prop: r,
        defaultProp: s ? ? [],
        onChange: n,
        caller: Re
    }), c = _.useCallback(h => l((m = []) => [...m, h]), [l]), d = _.useCallback(h => l((m = []) => m.filter(g => g !== h)), [l]);
    return o.jsx(Uo, {
        scope: t.__scopeAccordion,
        value: i,
        onItemOpen: c,
        onItemClose: d,
        children: o.jsx(zo, {
            scope: t.__scopeAccordion,
            collapsible: !0,
            children: o.jsx(Mo, { ...a,
                ref: e
            })
        })
    })
}), [Yf, Sr] = Tr(Re), Mo = _.forwardRef((t, e) => {
    const {
        __scopeAccordion: r,
        disabled: s,
        dir: n,
        orientation: a = "vertical",
        ...i
    } = t, l = _.useRef(null), c = ur(l, e), d = Vf(r), m = ji(n) === "ltr", g = xe(t.onKeyDown, u => {
        if (!Ff.includes(u.key)) return;
        const y = u.target,
            f = d().filter(V => !V.ref.current ? .disabled),
            v = f.findIndex(V => V.ref.current === y),
            x = f.length;
        if (v === -1) return;
        u.preventDefault();
        let b = v;
        const w = 0,
            k = x - 1,
            C = () => {
                b = v + 1, b > k && (b = w)
            },
            j = () => {
                b = v - 1, b < w && (b = k)
            };
        switch (u.key) {
            case "Home":
                b = w;
                break;
            case "End":
                b = k;
                break;
            case "ArrowRight":
                a === "horizontal" && (m ? C() : j());
                break;
            case "ArrowDown":
                a === "vertical" && C();
                break;
            case "ArrowLeft":
                a === "horizontal" && (m ? j() : C());
                break;
            case "ArrowUp":
                a === "vertical" && j();
                break
        }
        const O = b % x;
        f[O].ref.current ? .focus()
    });
    return o.jsx(Yf, {
        scope: r,
        disabled: s,
        direction: n,
        orientation: a,
        children: o.jsx(zs.Slot, {
            scope: r,
            children: o.jsx(Ne.div, { ...i,
                "data-orientation": a,
                ref: c,
                onKeyDown: s ? void 0 : g
            })
        })
    })
}), dr = "AccordionItem", [Qf, Bs] = Tr(dr), Bo = _.forwardRef((t, e) => {
    const {
        __scopeAccordion: r,
        value: s,
        ...n
    } = t, a = Sr(dr, r), i = Kf(dr, r), l = Ms(r), c = ia(), d = s && i.value.includes(s) || !1, h = a.disabled || t.disabled;
    return o.jsx(Qf, {
        scope: r,
        open: d,
        disabled: h,
        triggerId: c,
        children: o.jsx(Mf, {
            "data-orientation": a.orientation,
            "data-state": Wo(d),
            ...l,
            ...n,
            ref: e,
            disabled: h,
            open: d,
            onOpenChange: m => {
                m ? i.onItemOpen(s) : i.onItemClose(s)
            }
        })
    })
});
Bo.displayName = dr;
var qo = "AccordionHeader",
    Fo = _.forwardRef((t, e) => {
        const {
            __scopeAccordion: r,
            ...s
        } = t, n = Sr(Re, r), a = Bs(qo, r);
        return o.jsx(Ne.h3, {
            "data-orientation": n.orientation,
            "data-state": Wo(a.open),
            "data-disabled": a.disabled ? "" : void 0,
            ...s,
            ref: e
        })
    });
Fo.displayName = qo;
var ys = "AccordionTrigger",
    Vo = _.forwardRef((t, e) => {
        const {
            __scopeAccordion: r,
            ...s
        } = t, n = Sr(Re, r), a = Bs(ys, r), i = Wf(ys, r), l = Ms(r);
        return o.jsx(zs.ItemSlot, {
            scope: r,
            children: o.jsx(Bf, {
                "aria-disabled": a.open && !i.collapsible || void 0,
                "data-orientation": n.orientation,
                id: a.triggerId,
                ...l,
                ...s,
                ref: e
            })
        })
    });
Vo.displayName = ys;
var Ho = "AccordionContent",
    Ko = _.forwardRef((t, e) => {
        const {
            __scopeAccordion: r,
            ...s
        } = t, n = Sr(Re, r), a = Bs(Ho, r), i = Ms(r);
        return o.jsx(qf, {
            role: "region",
            "aria-labelledby": a.triggerId,
            "data-orientation": n.orientation,
            ...i,
            ...s,
            ref: e,
            style: {
                "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
                "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
                ...t.style
            }
        })
    });
Ko.displayName = Ho;

function Wo(t) {
    return t ? "open" : "closed"
}
var Xf = Lo,
    Zf = Bo,
    em = Fo,
    Go = Vo,
    Jo = Ko;
const tm = Xf,
    gt = p.forwardRef(({
        className: t,
        ...e
    }, r) => o.jsx(Zf, {
        ref: r,
        className: D("border-b", t),
        ...e
    }));
gt.displayName = "AccordionItem";
const yt = p.forwardRef(({
    className: t,
    children: e,
    ...r
}, s) => o.jsx(em, {
    className: "flex",
    children: o.jsxs(Go, {
        ref: s,
        className: D("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", t),
        ...r,
        children: [e, o.jsx(vr, {
            className: "h-4 w-4 shrink-0 transition-transform duration-200"
        })]
    })
}));
yt.displayName = Go.displayName;
const vt = p.forwardRef(({
    className: t,
    children: e,
    ...r
}, s) => o.jsx(Jo, {
    ref: s,
    className: "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    ...r,
    children: o.jsx("div", {
        className: D("pb-4 pt-0", t),
        children: e
    })
}));
vt.displayName = Jo.displayName;
const rm = () => {
        const [t, e] = p.useState(!1), [r, s] = p.useState(null), [n, a] = p.useState([]), [i, l] = p.useState([]), {
            t: c
        } = Le(), {
            data: d
        } = kr();
        p.useEffect(() => {
            const u = async () => {
                    const {
                        data: f
                    } = await Q.from("categories").select("id, name, slug").order("display_order", {
                        ascending: !0
                    }).limit(4);
                    f && a(f)
                },
                y = async () => {
                    const {
                        data: f
                    } = await Q.from("brands").select("id, name, slug").order("name", {
                        ascending: !0
                    }).limit(6);
                    f && l(f)
                };
            u(), y()
        }, []);
        const h = u => {
                s(u), e(!0)
            },
            m = () => r === "store" || r === "affiliate" ? {
                title: c(r === "store" ? "addStoreTitle" : "affiliateTitle"),
                message: c("addStoreMessage"),
                telegram: "@MURODOV_AKMAL"
            } : {
                title: c("advertisingTitle"),
                message: c("advertisingMessage"),
                telegram: "@AKMAL_SUPPORT"
            },
            g = () => {
                switch (r) {
                    case "about":
                        return o.jsxs("div", {
                            className: "py-4",
                            children: [o.jsx(Ze, {
                                children: o.jsxs(et, {
                                    className: "text-center text-2xl mb-4 flex items-center justify-center gap-2",
                                    children: [o.jsx(Zl, {
                                        className: "w-6 h-6 text-primary"
                                    }), c("aboutTitle")]
                                })
                            }), o.jsxs("div", {
                                className: "space-y-4 text-muted-foreground",
                                children: [o.jsx("p", {
                                    className: "text-center text-lg font-medium text-foreground",
                                    children: c("aboutPlatformTitle")
                                }), o.jsx("p", {
                                    children: c("aboutDescription1")
                                }), o.jsx("p", {
                                    children: c("aboutDescription2")
                                }), o.jsx("div", {
                                    className: "bg-primary/10 rounded-xl p-4 mt-4",
                                    children: o.jsx("p", {
                                        className: "text-center text-foreground font-medium whitespace-pre-line",
                                        children: c("aboutFeatures")
                                    })
                                })]
                            })]
                        });
                    case "how":
                        return o.jsxs("div", {
                            className: "py-4",
                            children: [o.jsx(Ze, {
                                children: o.jsxs(et, {
                                    className: "text-center text-2xl mb-4 flex items-center justify-center gap-2",
                                    children: [o.jsx(oc, {
                                        className: "w-6 h-6 text-primary"
                                    }), c("howItWorksTitle")]
                                })
                            }), o.jsxs("div", {
                                className: "space-y-6",
                                children: [o.jsxs("div", {
                                    className: "flex items-start gap-4",
                                    children: [o.jsx("div", {
                                        className: "w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0",
                                        children: "1"
                                    }), o.jsxs("div", {
                                        children: [o.jsx("h4", {
                                            className: "font-semibold text-foreground",
                                            children: c("howStep1Title")
                                        }), o.jsx("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: c("howStep1Desc")
                                        })]
                                    })]
                                }), o.jsxs("div", {
                                    className: "flex items-start gap-4",
                                    children: [o.jsx("div", {
                                        className: "w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0",
                                        children: "2"
                                    }), o.jsxs("div", {
                                        children: [o.jsx("h4", {
                                            className: "font-semibold text-foreground",
                                            children: c("howStep2Title")
                                        }), o.jsx("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: c("howStep2Desc")
                                        })]
                                    })]
                                }), o.jsxs("div", {
                                    className: "flex items-start gap-4",
                                    children: [o.jsx("div", {
                                        className: "w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0",
                                        children: "3"
                                    }), o.jsxs("div", {
                                        children: [o.jsx("h4", {
                                            className: "font-semibold text-foreground",
                                            children: c("howStep3Title")
                                        }), o.jsx("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: c("howStep3Desc")
                                        })]
                                    })]
                                })]
                            })]
                        });
                    case "contact":
                        return o.jsxs("div", {
                            className: "py-4",
                            children: [o.jsx(Ze, {
                                children: o.jsxs(et, {
                                    className: "text-center text-2xl mb-4 flex items-center justify-center gap-2",
                                    children: [o.jsx(nr, {
                                        className: "w-6 h-6 text-primary"
                                    }), c("contactTitle")]
                                })
                            }), o.jsxs("div", {
                                className: "text-center space-y-4",
                                children: [o.jsx("p", {
                                    className: "text-muted-foreground",
                                    children: c("contactDescription")
                                }), o.jsx("a", {
                                    href: "https://t.me/AKMAL_SUPPORT",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: o.jsxs(de, {
                                        variant: "default",
                                        size: "lg",
                                        className: "gap-2",
                                        children: [o.jsx("svg", {
                                            className: "w-5 h-5",
                                            viewBox: "0 0 24 24",
                                            fill: "currentColor",
                                            children: o.jsx("path", {
                                                d: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.833.94z"
                                            })
                                        }), "@AKMAL_SUPPORT"]
                                    })
                                }), o.jsx("p", {
                                    className: "text-xs text-muted-foreground mt-4",
                                    children: c("workingHours")
                                })]
                            })]
                        });
                    case "faq":
                        return o.jsxs("div", {
                            className: "py-4",
                            children: [o.jsx(Ze, {
                                children: o.jsxs(et, {
                                    className: "text-center text-2xl mb-4 flex items-center justify-center gap-2",
                                    children: [o.jsx(Hl, {
                                        className: "w-6 h-6 text-primary"
                                    }), c("faqTitle")]
                                })
                            }), o.jsxs(tm, {
                                type: "single",
                                collapsible: !0,
                                className: "w-full",
                                children: [o.jsxs(gt, {
                                    value: "item-1",
                                    children: [o.jsx(yt, {
                                        children: c("faqQ1")
                                    }), o.jsx(vt, {
                                        children: c("faqA1")
                                    })]
                                }), o.jsxs(gt, {
                                    value: "item-2",
                                    children: [o.jsx(yt, {
                                        children: c("faqQ2")
                                    }), o.jsx(vt, {
                                        children: c("faqA2")
                                    })]
                                }), o.jsxs(gt, {
                                    value: "item-3",
                                    children: [o.jsx(yt, {
                                        children: c("faqQ3")
                                    }), o.jsx(vt, {
                                        children: c("faqA3")
                                    })]
                                }), o.jsxs(gt, {
                                    value: "item-4",
                                    children: [o.jsx(yt, {
                                        children: c("faqQ4")
                                    }), o.jsx(vt, {
                                        children: c("faqA4")
                                    })]
                                }), o.jsxs(gt, {
                                    value: "item-5",
                                    children: [o.jsx(yt, {
                                        children: c("faqQ5")
                                    }), o.jsx(vt, {
                                        children: c("faqA5")
                                    })]
                                })]
                            })]
                        });
                    case "store":
                    case "ad":
                    case "affiliate":
                        const u = m();
                        return o.jsxs("div", {
                            className: "py-4",
                            children: [o.jsx(Ze, {
                                children: o.jsx(et, {
                                    className: "text-center text-xl",
                                    children: u.title
                                })
                            }), o.jsxs("div", {
                                className: "text-center py-6",
                                children: [o.jsx("p", {
                                    className: "text-muted-foreground mb-4",
                                    children: u.message
                                }), o.jsx("a", {
                                    href: `https://t.me/${u.telegram.replace("@","")}`,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    children: o.jsxs(de, {
                                        variant: "default",
                                        size: "lg",
                                        className: "gap-2",
                                        children: [o.jsx("svg", {
                                            className: "w-5 h-5",
                                            viewBox: "0 0 24 24",
                                            fill: "currentColor",
                                            children: o.jsx("path", {
                                                d: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.833.94z"
                                            })
                                        }), u.telegram]
                                    })
                                })]
                            })]
                        });
                    default:
                        return null
                }
            };
        return o.jsxs(o.Fragment, {
            children: [o.jsx("footer", {
                className: "bg-card border-t border-border mt-20",
                children: o.jsxs("div", {
                    className: "container py-12",
                    children: [o.jsxs("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8",
                        children: [o.jsxs("div", {
                            className: "md:col-span-1",
                            children: [o.jsxs("a", {
                                href: "/",
                                className: "flex items-center gap-2.5 mb-4",
                                children: [o.jsx("div", {
                                    className: "w-10 h-10 rounded-xl overflow-hidden",
                                    children: o.jsx("img", {
                                        src: d ? .site_logo || Ao,
                                        alt: d ? .site_name || "PromoKod",
                                        className: "w-full h-full object-cover"
                                    })
                                }), o.jsx("span", {
                                    className: "text-xl font-bold text-foreground",
                                    children: d ? .site_name ? o.jsx("span", {
                                        dangerouslySetInnerHTML: {
                                            __html: d.site_name
                                        }
                                    }) : o.jsxs(o.Fragment, {
                                        children: ["Promo", o.jsx("span", {
                                            className: "text-gradient",
                                            children: "Kod"
                                        })]
                                    })
                                })]
                            }), o.jsx("p", {
                                className: "text-sm text-muted-foreground",
                                children: c("platformDescription")
                            })]
                        }), o.jsxs("div", {
                            children: [o.jsx(W, {
                                to: "/kategoriyalar",
                                className: "font-semibold text-foreground mb-4 block hover:text-primary transition-colors",
                                children: c("categories")
                            }), o.jsx("ul", {
                                className: "space-y-2",
                                children: n.map(u => o.jsx("li", {
                                    children: o.jsx(W, {
                                        to: `/kategoriya/${u.slug||u.id}`,
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: u.name
                                    })
                                }, u.id))
                            })]
                        }), o.jsxs("div", {
                            children: [o.jsx(W, {
                                to: "/brendlar",
                                className: "font-semibold text-foreground mb-4 block hover:text-primary transition-colors",
                                children: c("stores")
                            }), o.jsx("ul", {
                                className: "space-y-2",
                                children: i.map(u => o.jsx("li", {
                                    children: o.jsx(W, {
                                        to: `/store/${u.slug}`,
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: u.name
                                    })
                                }, u.id))
                            })]
                        }), o.jsxs("div", {
                            children: [o.jsx("h4", {
                                className: "font-semibold text-foreground mb-4",
                                children: c("information")
                            }), o.jsxs("ul", {
                                className: "space-y-2",
                                children: [o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("about"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("aboutUs")
                                    })
                                }), o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("how"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("howItWorks")
                                    })
                                }), o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("contact"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("contact")
                                    })
                                }), o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("faq"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("faq")
                                    })
                                })]
                            })]
                        }), o.jsxs("div", {
                            children: [o.jsx("h4", {
                                className: "font-semibold text-foreground mb-4",
                                children: c("partnership")
                            }), o.jsxs("ul", {
                                className: "space-y-2",
                                children: [o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("store"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("addStore")
                                    })
                                }), o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("ad"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("advertising")
                                    })
                                }), o.jsx("li", {
                                    children: o.jsx("button", {
                                        onClick: () => h("affiliate"),
                                        className: "text-sm text-muted-foreground hover:text-primary transition-colors",
                                        children: c("affiliate")
                                    })
                                })]
                            })]
                        })]
                    }), o.jsxs("div", {
                        className: "border-t border-border mt-10 pt-6 flex flex-col lg:flex-row items-center justify-between gap-4",
                        children: [o.jsxs("p", {
                            className: "text-sm text-muted-foreground text-center lg:text-left",
                            children: [d ? .copyright_text || "© 2024 PromoKod", ". ", c("allRightsReserved"), "."]
                        }), o.jsxs("div", {
                            className: "flex flex-wrap items-center justify-center gap-3 sm:gap-4",
                            children: [d ? .telegram_url && o.jsx("a", {
                                href: d.telegram_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-muted-foreground hover:text-primary transition-colors",
                                "aria-label": "Telegram",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.833.94z"
                                    })
                                })
                            }), d ? .instagram_url && o.jsx("a", {
                                href: d.instagram_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-muted-foreground hover:text-primary transition-colors",
                                "aria-label": "Instagram",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                                    })
                                })
                            }), d ? .facebook_url && o.jsx("a", {
                                href: d.facebook_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-muted-foreground hover:text-primary transition-colors",
                                "aria-label": "Facebook",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                                    })
                                })
                            }), d ? .threads_url && o.jsx("a", {
                                href: d.threads_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-muted-foreground hover:text-primary transition-colors",
                                "aria-label": "Threads",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.33-3.022.88-.73 2.107-1.168 3.656-1.3l.672-.034c.51-.024.96-.039 1.37-.039.527 0 .97.019 1.366.058-.025-.18-.066-.37-.127-.573-.5-1.652-1.891-2.64-3.72-2.64-.05 0-.1 0-.15.002-1.17.032-2.125.389-2.844 1.065-.636.598-1.038 1.409-1.196 2.414l-2.015-.345c.228-1.47.844-2.686 1.833-3.616 1.088-1.024 2.538-1.557 4.19-1.539h.018c2.611.025 4.538 1.456 5.274 3.918.164.55.267 1.115.305 1.687 1.177.684 2.118 1.58 2.733 2.615.828 1.395 1.03 3.212.555 4.984-.631 2.357-2.193 4.203-4.533 5.352-1.82.894-3.97 1.298-6.406 1.2zm1.282-6.5c1.086-.058 1.882-.448 2.364-1.158.507-.746.767-1.772.775-3.05-.398-.023-.838-.035-1.324-.035-.337 0-.716.012-1.138.035l-.633.032c-2.233.19-3.312 1.05-3.253 2.124.035.615.397 1.14.99 1.525.67.436 1.462.57 2.219.527z"
                                    })
                                })
                            }), d ? .tiktok_url && o.jsx("a", {
                                href: d.tiktok_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-muted-foreground hover:text-primary transition-colors",
                                "aria-label": "TikTok",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
                                    })
                                })
                            }), d ? .pinterest_url && o.jsx("a", {
                                href: d.pinterest_url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "text-muted-foreground hover:text-primary transition-colors",
                                "aria-label": "Pinterest",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"
                                    })
                                })
                            }), d ? .phone_number && o.jsx("a", {
                                href: `tel:${d.phone_number}`,
                                className: "text-muted-foreground hover:text-green-500 transition-colors",
                                "aria-label": "Qo'ng'iroq qilish",
                                children: o.jsx("svg", {
                                    className: "w-5 h-5",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    children: o.jsx("path", {
                                        d: "M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"
                                    })
                                })
                            }), o.jsx("div", {
                                className: "border-l border-border pl-3 sm:pl-4",
                                children: o.jsx(gs, {})
                            })]
                        }), o.jsxs("p", {
                            className: "text-sm text-muted-foreground flex items-center gap-1",
                            children: [o.jsx(Xl, {
                                className: "w-4 h-4 text-primary fill-primary"
                            }), " ", c("madeWith")]
                        })]
                    })]
                })
            }), o.jsx(No, {
                open: t,
                onOpenChange: e,
                children: o.jsx($s, {
                    className: "sm:max-w-lg max-h-[80vh] overflow-y-auto",
                    children: g()
                })
            })]
        })
    },
    sm = ({
        promoCodes: t = [],
        pageTitle: e,
        pageDescription: r,
        pageUrl: s,
        pageKeywords: n
    }) => {
        const {
            data: a
        } = kr(), i = e || a ? .meta_title || "Promakod Uzbekistan - Chegirmalar va Kuponlar 2025", l = r || a ? .meta_description || "O'zbekistondagi eng yaxshi promokodlar, kuponlar va chegirmalar. Uzum, Yandex Market, Bellisimo va boshqa do'konlar uchun aktiv kodlar. Kunlik yangilanadigan chegirmalar.", c = n || a ? .meta_keywords || "promokod, chegirma, kupon, aksiya, skidka, uzbekistan, uzum, yandex market, yandex eats, bellisimo, oqtepa lavash, uklon, chegirma kodi, promo kod, promakod uz", d = {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Promakod Uzbekistan",
            url: "https://promakod.uz",
            logo: "https://promakod.uz/logo.png",
            description: "O'zbekistondagi eng yaxshi promokodlar, kuponlar va chegirmalar platformasi",
            address: {
                "@type": "PostalAddress",
                addressCountry: "UZ",
                addressLocality: "Toshkent"
            },
            sameAs: ["https://t.me/promakod_uz"]
        }, h = {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Promakod Uzbekistan",
            url: "https://promakod.uz",
            description: "O'zbekistondagi eng yaxshi promokodlar va chegirmalar",
            inLanguage: ["uz", "ru"],
            potentialAction: {
                "@type": "SearchAction",
                target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://promakod.uz/?search={search_term_string}"
                },
                "query-input": "required name=search_term_string"
            }
        }, m = {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Promokodlar ro'yxati",
            description: "O'zbekistondagi aktiv promokodlar va chegirmalar",
            numberOfItems: t.length,
            itemListElement: t.slice(0, 20).map((y, f) => ({
                "@type": "ListItem",
                position: f + 1,
                item: {
                    "@type": "Offer",
                    "@id": `https://promakod.uz/promo/${y.id}`,
                    name: `${y.brand?.name||"Do'kon"} - ${y.discount} chegirma`,
                    description: y.description || `${y.brand?.name} uchun ${y.discount} chegirma kodi`,
                    category: "Promokod",
                    priceCurrency: "UZS",
                    price: "0",
                    availability: "https://schema.org/InStock",
                    validThrough: y.expiry_date ? `${y.expiry_date}T23:59:59` : void 0,
                    seller: {
                        "@type": "Organization",
                        name: y.brand ? .name || "Do'kon",
                        logo: y.brand ? .logo_url || void 0
                    },
                    offeredBy: {
                        "@type": "Organization",
                        name: "Promakod Uzbekistan"
                    }
                }
            }))
        }, g = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [{
                "@type": "ListItem",
                position: 1,
                name: "Bosh sahifa",
                item: "https://promakod.uz"
            }, {
                "@type": "ListItem",
                position: 2,
                name: "Promokodlar",
                item: "https://promakod.uz/#kategoriyalar"
            }]
        }, u = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [{
                "@type": "Question",
                name: "Promokod nima?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Promokod - bu onlayn xaridlarda chegirma olish uchun ishlatiladigan maxsus kod. Promokodni to'lov vaqtida kiritib, chegirma olishingiz mumkin."
                }
            }, {
                "@type": "Question",
                name: "Promokodlarni qanday ishlataman?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "1. Kerakli promokodni tanlang. 2. 'Nusxalash' tugmasini bosing. 3. Do'kon saytiga o'ting. 4. Xarid qilish vaqtida promokodni kiriting."
                }
            }, {
                "@type": "Question",
                name: "Promokodlar bepulmi?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Ha, bizning saytdagi barcha promokodlar mutlaqo bepul. Siz hech qanday to'lov qilmasdan chegirma kodlarini olishingiz mumkin."
                }
            }, {
                "@type": "Question",
                name: "Qaysi do'konlar uchun promokodlar mavjud?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Bizda Uzum Market, Yandex Market, Yandex Eats, Yandex Lavka, Bellisimo Pizza, Oqtepa Lavash, Uklon Taxi va boshqa ko'plab do'konlar uchun promokodlar mavjud."
                }
            }]
        };
        return o.jsxs(Sa, {
            children: [a ? .site_favicon && o.jsx("link", {
                rel: "icon",
                href: a.site_favicon
            }), o.jsx("title", {
                children: i
            }), o.jsx("meta", {
                name: "title",
                content: i
            }), o.jsx("meta", {
                name: "description",
                content: l
            }), o.jsx("meta", {
                name: "keywords",
                content: c
            }), a ? .google_site_verification && o.jsx("meta", {
                name: "google-site-verification",
                content: a.google_site_verification
            }), a ? .yandex_site_verification && o.jsx("meta", {
                name: "yandex-verification",
                content: a.yandex_site_verification
            }), o.jsx("meta", {
                httpEquiv: "content-language",
                content: "uz"
            }), o.jsx("link", {
                rel: "alternate",
                hrefLang: "uz",
                href: "https://promakod.uz"
            }), o.jsx("link", {
                rel: "alternate",
                hrefLang: "ru",
                href: "https://promakod.uz"
            }), o.jsx("link", {
                rel: "canonical",
                href: s || "https://promakod.uz"
            }), o.jsx("meta", {
                property: "og:type",
                content: "website"
            }), o.jsx("meta", {
                property: "og:url",
                content: s || "https://promakod.uz"
            }), o.jsx("meta", {
                property: "og:title",
                content: i
            }), o.jsx("meta", {
                property: "og:description",
                content: l
            }), o.jsx("meta", {
                property: "og:image",
                content: "https://promakod.uz/og-image.png"
            }), o.jsx("meta", {
                property: "og:locale",
                content: "uz_UZ"
            }), o.jsx("meta", {
                property: "og:site_name",
                content: "Promakod Uzbekistan"
            }), o.jsx("meta", {
                property: "twitter:card",
                content: "summary_large_image"
            }), o.jsx("meta", {
                property: "twitter:url",
                content: s || "https://promakod.uz"
            }), o.jsx("meta", {
                property: "twitter:title",
                content: i
            }), o.jsx("meta", {
                property: "twitter:description",
                content: l
            }), o.jsx("meta", {
                property: "twitter:image",
                content: "https://promakod.uz/og-image.png"
            }), o.jsx("script", {
                type: "application/ld+json",
                children: JSON.stringify(d)
            }), o.jsx("script", {
                type: "application/ld+json",
                children: JSON.stringify(h)
            }), o.jsx("script", {
                type: "application/ld+json",
                children: JSON.stringify(g)
            }), o.jsx("script", {
                type: "application/ld+json",
                children: JSON.stringify(u)
            }), t.length > 0 && o.jsx("script", {
                type: "application/ld+json",
                children: JSON.stringify(m)
            })]
        })
    },
    nm = "https://promakod.uz",
    am = () => {
        const e = ga().pathname,
            r = `${nm}${e}`;
        return o.jsxs(Sa, {
            children: [o.jsx("link", {
                rel: "alternate",
                hrefLang: "uz",
                href: r
            }), o.jsx("link", {
                rel: "alternate",
                hrefLang: "ru",
                href: r
            }), o.jsx("link", {
                rel: "alternate",
                hrefLang: "x-default",
                href: r
            })]
        })
    },
    om = Ni,
    im = Ri,
    Yo = p.forwardRef(({
        className: t,
        children: e,
        ...r
    }, s) => o.jsxs(la, {
        ref: s,
        className: D("flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", t),
        ...r,
        children: [e, o.jsx(Ti, {
            asChild: !0,
            children: o.jsx(vr, {
                className: "h-4 w-4 opacity-50"
            })
        })]
    }));
Yo.displayName = la.displayName;
const Qo = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(ca, {
    ref: r,
    className: D("flex cursor-default items-center justify-center py-1", t),
    ...e,
    children: o.jsx(Vl, {
        className: "h-4 w-4"
    })
}));
Qo.displayName = ca.displayName;
const Xo = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(da, {
    ref: r,
    className: D("flex cursor-default items-center justify-center py-1", t),
    ...e,
    children: o.jsx(vr, {
        className: "h-4 w-4"
    })
}));
Xo.displayName = da.displayName;
const Zo = p.forwardRef(({
    className: t,
    children: e,
    position: r = "popper",
    ...s
}, n) => o.jsx(Si, {
    children: o.jsxs(ua, {
        ref: n,
        className: D("relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", r === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", t),
        position: r,
        ...s,
        children: [o.jsx(Qo, {}), o.jsx(Ei, {
            className: D("p-1", r === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
            children: e
        }), o.jsx(Xo, {})]
    })
}));
Zo.displayName = ua.displayName;
const lm = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(ha, {
    ref: r,
    className: D("py-1.5 pl-8 pr-2 text-sm font-semibold", t),
    ...e
}));
lm.displayName = ha.displayName;
const ar = p.forwardRef(({
    className: t,
    children: e,
    ...r
}, s) => o.jsxs(fa, {
    ref: s,
    className: D("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 focus:bg-accent focus:text-accent-foreground", t),
    ...r,
    children: [o.jsx("span", {
        className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
        children: o.jsx(Ci, {
            children: o.jsx(Ss, {
                className: "h-4 w-4"
            })
        })
    }), o.jsx(Ai, {
        children: e
    })]
}));
ar.displayName = fa.displayName;
const cm = p.forwardRef(({
    className: t,
    ...e
}, r) => o.jsx(ma, {
    ref: r,
    className: D("-mx-1 my-1 h-px bg-muted", t),
    ...e
}));
cm.displayName = ma.displayName;
const dm = () => {
        const [t, e] = p.useState(""), r = ff(t, 300), [s, n] = p.useState("all"), [a, i] = p.useState([]), [l, c] = p.useState([]), [d, h] = p.useState(!0), [m, g] = p.useState("date"), {
            t: u
        } = Le(), y = async () => {
            h(!0);
            const {
                data: b
            } = await Q.from("promo_codes").select(`
        id,
        code,
        discount,
        description,
        description_ru,
        description_uz_cyrl,
        expiry_date,
        is_hot,
        youtube_url,
        website_url,
        promo_type,
        button_text,
        button_text_ru,
        button_text_uz_cyrl,
        created_at,
        badge_text,
        badge_emoji,
        badge_color,
        slug,
        coverage_area,
        coverage_area_ru,
        coverage_area_uz_cyrl,
        brand:brands(name, logo_url, slug),
        category:categories(name)
      `).eq("is_active", !0).order("display_order", {
                ascending: !0
            });
            b && i(b);
            const {
                data: w
            } = await Q.from("categories").select("id, name, icon, display_order").order("display_order", {
                ascending: !0
            });
            w && c(w), h(!1)
        };
        p.useEffect(() => {
            y(), (async () => {
                const k = localStorage.getItem("visitor_id") || crypto.randomUUID();
                localStorage.setItem("visitor_id", k), await Q.from("site_visits").insert({
                    page: window.location.pathname,
                    visitor_id: k,
                    user_agent: navigator.userAgent,
                    referrer: document.referrer || null
                })
            })();
            const w = Q.channel("dashboard-updates").on("postgres_changes", {
                event: "*",
                schema: "public",
                table: "promo_codes"
            }, () => y()).on("postgres_changes", {
                event: "*",
                schema: "public",
                table: "categories"
            }, () => y()).on("postgres_changes", {
                event: "*",
                schema: "public",
                table: "brands"
            }, () => y()).subscribe();
            return () => {
                Q.removeChannel(w)
            }
        }, []);
        const f = p.useMemo(() => [{
                name: u("all"),
                icon: "🏷️"
            }, ...l.map(b => ({
                name: b.name,
                icon: b.icon || "📦"
            }))], [l, u]),
            v = p.useMemo(() => {
                let b = a.filter(w => {
                    const k = w.brand ? .name || "",
                        C = w.category ? .name || "";
                    return (k.toLowerCase().includes(r.toLowerCase()) || w.code.toLowerCase().includes(r.toLowerCase()) || (w.description || "").toLowerCase().includes(r.toLowerCase())) && (s === "all" || C === s)
                });
                switch (m) {
                    case "name":
                        b.sort((w, k) => (w.brand ? .name || "").localeCompare(k.brand ? .name || ""));
                        break;
                    case "popularity":
                        b.sort((w, k) => (k.is_hot ? 1 : 0) - (w.is_hot ? 1 : 0));
                        break
                }
                return b
            }, [a, r, s, m]),
            x = b => {
                b === u("all") ? n("all") : n(b)
            };
        return o.jsxs("div", {
            className: "min-h-screen bg-background",
            children: [o.jsx(sm, {
                promoCodes: a
            }), o.jsx(am, {}), o.jsx(Sf, {}), o.jsxs("main", {
                children: [o.jsx(Ef, {
                    searchQuery: t,
                    onSearchChange: e
                }), o.jsxs("section", {
                    id: "kategoriyalar",
                    className: "container pt-4 pb-12 md:pt-6",
                    children: [o.jsx("div", {
                        className: "mb-10",
                        children: o.jsx(Cf, {
                            categories: f,
                            activeCategory: s === "all" ? u("all") : s,
                            onCategoryChange: x
                        })
                    }), o.jsxs("div", {
                        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8",
                        children: [o.jsx("h2", {
                            className: "text-2xl md:text-3xl font-bold text-foreground",
                            children: s === "all" ? u("allPromoCodes") : s
                        }), o.jsxs(om, {
                            value: m,
                            onValueChange: b => g(b),
                            children: [o.jsx(Yo, {
                                className: "w-[140px]",
                                children: o.jsx(im, {
                                    placeholder: u("sortBy")
                                })
                            }), o.jsxs(Zo, {
                                children: [o.jsx(ar, {
                                    value: "date",
                                    children: o.jsxs("div", {
                                        className: "flex items-center gap-2",
                                        children: [o.jsx(Fl, {
                                            className: "h-4 w-4"
                                        }), u("sortByDate")]
                                    })
                                }), o.jsx(ar, {
                                    value: "name",
                                    children: o.jsxs("div", {
                                        className: "flex items-center gap-2",
                                        children: [o.jsx(ql, {
                                            className: "h-4 w-4"
                                        }), u("sortByName")]
                                    })
                                }), o.jsx(ar, {
                                    value: "popularity",
                                    children: o.jsxs("div", {
                                        className: "flex items-center gap-2",
                                        children: [o.jsx(Yl, {
                                            className: "h-4 w-4"
                                        }), u("sortByPopularity")]
                                    })
                                })]
                            })]
                        })]
                    }), v.length > 0 ? o.jsx("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                        children: v.map((b, w) => o.jsx("div", {
                            className: "animate-fade-in",
                            style: {
                                animationDelay: `${w*50}ms`
                            },
                            children: o.jsx(Of, {
                                id: b.id,
                                slug: b.slug,
                                brandSlug: b.brand ? .slug,
                                store: b.brand ? .name || u("unknown"),
                                logo: b.brand ? .logo_url || "",
                                discount: b.discount,
                                code: b.code,
                                description: b.description || "",
                                descriptionRu: b.description_ru,
                                descriptionUzCyrl: b.description_uz_cyrl,
                                expiryDate: b.expiry_date || "",
                                category: b.category ? .name || "",
                                youtubeUrl: b.youtube_url,
                                websiteUrl: b.website_url,
                                isHot: b.is_hot || !1,
                                createdAt: b.created_at,
                                promoType: b.promo_type,
                                buttonText: b.button_text,
                                buttonTextRu: b.button_text_ru,
                                buttonTextUzCyrl: b.button_text_uz_cyrl,
                                badgeText: b.badge_text,
                                badgeEmoji: b.badge_emoji,
                                badgeColor: b.badge_color,
                                coverageArea: b.coverage_area,
                                coverageAreaRu: b.coverage_area_ru,
                                coverageAreaUzCyrl: b.coverage_area_uz_cyrl
                            })
                        }, b.id))
                    }) : o.jsxs("div", {
                        className: "text-center py-16",
                        children: [o.jsx("div", {
                            className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4",
                            children: o.jsx("span", {
                                className: "text-4xl",
                                children: "🔍"
                            })
                        }), o.jsx("h3", {
                            className: "text-xl font-semibold text-foreground mb-2",
                            children: u("noResults")
                        }), o.jsx("p", {
                            className: "text-muted-foreground",
                            children: u("noResultsDescription")
                        })]
                    })]
                }), o.jsx($f, {}), o.jsx(Df, {}), o.jsx(If, {}), o.jsx(Pf, {})]
            }), o.jsx(rm, {})]
        })
    },
    um = p.lazy(() => Z(() =>
        import ("./StorePage-MXV5h2uf.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]))),
    hm = p.lazy(() => Z(() =>
        import ("./Categories-BAdDwCJr.js"), __vite__mapDeps([7, 1, 2, 6, 3, 5]))),
    fm = p.lazy(() => Z(() =>
        import ("./CategoryPage-tqgFcFS1.js"), __vite__mapDeps([8, 1, 2, 6, 3, 9, 10, 5]))),
    mm = p.lazy(() => Z(() =>
        import ("./Stores-D_EvOh34.js"), __vite__mapDeps([11, 1, 2, 6, 3, 5]))),
    pm = p.lazy(() => Z(() =>
        import ("./Blog-BkzvpmrV.js"), __vite__mapDeps([12, 1, 2, 6, 10, 5]))),
    gm = p.lazy(() => Z(() =>
        import ("./BlogPost-Bmr0s2SC.js"), __vite__mapDeps([13, 1, 2, 6, 14, 4, 10, 5]))),
    ym = p.lazy(() => Z(() =>
        import ("./PromoPage-Cow_hF-G.js"), __vite__mapDeps([15, 1, 2, 4, 5, 6]))),
    vm = p.lazy(() => Z(() =>
        import ("./Products-C1tvdA2K.js"), __vite__mapDeps([16, 1, 2, 5, 6]))),
    bm = p.lazy(() => Z(() =>
        import ("./Auth-5-SfsK-J.js"), __vite__mapDeps([17, 1, 2, 18, 19, 20, 5, 6]))),
    wm = p.lazy(() => Z(() =>
        import ("./NotFound-BV9On4Qy.js"), __vite__mapDeps([21, 1, 2]))),
    xm = p.lazy(() => Z(() =>
        import ("./ExportPdf-D0ubbVq0.js").then(t => t.E), __vite__mapDeps([22, 1, 2]))),
    _m = p.lazy(() => Z(() =>
        import ("./AdminLayout-D2HxDmd-.js"), __vite__mapDeps([23, 1, 2, 18, 19, 24, 25, 26, 27, 28, 5, 6]))),
    km = p.lazy(() => Z(() =>
        import ("./AdminDashboard-DYF2wyD_.js"), __vite__mapDeps([29, 1, 2, 30, 10, 31, 9, 19, 27, 5, 26, 32, 6]))),
    jm = p.lazy(() => Z(() =>
        import ("./AdminBanners-BsY3BtkJ.js"), __vite__mapDeps([33, 1, 2, 18, 34, 35, 36, 37, 38, 39, 24, 40, 41, 42, 5, 6]))),
    Tm = p.lazy(() => Z(() =>
        import ("./AdminCategories-DlHuLM0u.js"), __vite__mapDeps([43, 1, 2, 18, 36, 37, 38, 44, 45, 42, 5, 6]))),
    Sm = p.lazy(() => Z(() =>
        import ("./AdminBrands-CZRZ_erk.js"), __vite__mapDeps([46, 1, 2, 18, 36, 34, 37, 38, 39, 40, 44, 45, 42, 5, 6]))),
    Em = p.lazy(() => Z(() =>
        import ("./AdminPartners-26H7U7Dm.js"), __vite__mapDeps([47, 1, 2, 18, 36, 37, 38, 40, 42, 5, 6]))),
    Cm = p.lazy(() => Z(() =>
        import ("./AdminPromoCodes-C4slduSV.js"), __vite__mapDeps([48, 1, 2, 18, 49, 35, 50, 36, 37, 51, 42, 38, 39, 45, 44, 5, 6]))),
    Am = p.lazy(() => Z(() =>
        import ("./AdminUsers-DEgG8vR2.js"), __vite__mapDeps([52, 1, 2, 36, 27, 20, 10, 5, 6]))),
    Nm = p.lazy(() => Z(() =>
        import ("./AdminBlog-BiXfiQ6h.js"), __vite__mapDeps([53, 1, 2, 6, 18, 49, 35, 39, 24, 36, 38, 41, 42, 44, 45, 10, 5]))),
    Rm = p.lazy(() => Z(() =>
        import ("./AdminCronJobs-DtyzyCBe.js"), __vite__mapDeps([54, 1, 2, 6, 55, 36, 30, 32, 42, 5]))),
    Om = p.lazy(() => Z(() =>
        import ("./AdminProducts-QNRT9s3q.js"), __vite__mapDeps([56, 1, 2, 18, 35, 36, 34, 25, 38, 42, 5, 6]))),
    Pm = p.lazy(() => Z(() =>
        import ("./AdminSettings-DqgMF2yn.js"), __vite__mapDeps([57, 1, 2, 6, 55, 18, 49, 30, 34, 44, 51, 31, 58, 24, 40, 5]))),
    Im = p.lazy(() => Z(() =>
        import ("./AdminFeaturedBrands-BLgZ3iS1.js"), __vite__mapDeps([59, 1, 2, 6, 55, 50, 18, 37, 58, 28, 24, 39, 40, 5]))),
    $m = new Di,
    Dm = () => o.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-background",
        children: o.jsx("div", {
            className: "w-8 h-8 border-[3px] border-primary border-t-transparent rounded-full animate-spin"
        })
    });

function Lm() {
    const t = ga(),
        e = $i();
    return p.useEffect(() => {
        const s = new URLSearchParams(t.search).get("redirect");
        if (s) try {
            const n = decodeURIComponent(s);
            e(n, {
                replace: !0
            })
        } catch {}
    }, [t.search, e]), null
}

function Um() {
    return nf(), null
}
const zm = () => o.jsx(Li, {
    client: $m,
    children: o.jsx(cf, {
        children: o.jsx(lf, {
            children: o.jsx(af, {
                children: o.jsxs(_d, {
                    children: [o.jsx(Um, {}), o.jsx(qc, {}), o.jsx(xd, {}), o.jsx(hf, {}), o.jsxs(Pi, {
                        children: [o.jsx(Lm, {}), o.jsx(p.Suspense, {
                            fallback: o.jsx(Dm, {}),
                            children: o.jsxs(Ii, {
                                children: [o.jsx(J, {
                                    path: "/",
                                    element: o.jsx(dm, {})
                                }), o.jsx(J, {
                                    path: "/kategoriyalar",
                                    element: o.jsx(hm, {})
                                }), o.jsx(J, {
                                    path: "/kategoriya/:categorySlug",
                                    element: o.jsx(fm, {})
                                }), o.jsx(J, {
                                    path: "/dokonlar",
                                    element: o.jsx(mm, {})
                                }), o.jsx(J, {
                                    path: "/store/:storeSlug",
                                    element: o.jsx(um, {})
                                }), o.jsx(J, {
                                    path: "/blog",
                                    element: o.jsx(pm, {})
                                }), o.jsx(J, {
                                    path: "/blog/:slug",
                                    element: o.jsx(gm, {})
                                }), o.jsx(J, {
                                    path: "/promo/:slug",
                                    element: o.jsx(ym, {})
                                }), o.jsx(J, {
                                    path: "/products",
                                    element: o.jsx(vm, {})
                                }), o.jsx(J, {
                                    path: "/export-pdf",
                                    element: o.jsx(xm, {})
                                }), o.jsx(J, {
                                    path: "/auth",
                                    element: o.jsx(bm, {})
                                }), o.jsxs(J, {
                                    path: "/admin",
                                    element: o.jsx(_m, {}),
                                    children: [o.jsx(J, {
                                        index: !0,
                                        element: o.jsx(km, {})
                                    }), o.jsx(J, {
                                        path: "banners",
                                        element: o.jsx(jm, {})
                                    }), o.jsx(J, {
                                        path: "categories",
                                        element: o.jsx(Tm, {})
                                    }), o.jsx(J, {
                                        path: "brands",
                                        element: o.jsx(Sm, {})
                                    }), o.jsx(J, {
                                        path: "partners",
                                        element: o.jsx(Em, {})
                                    }), o.jsx(J, {
                                        path: "promo-codes",
                                        element: o.jsx(Cm, {})
                                    }), o.jsx(J, {
                                        path: "users",
                                        element: o.jsx(Am, {})
                                    }), o.jsx(J, {
                                        path: "blog",
                                        element: o.jsx(Nm, {})
                                    }), o.jsx(J, {
                                        path: "products",
                                        element: o.jsx(Om, {})
                                    }), o.jsx(J, {
                                        path: "cron-jobs",
                                        element: o.jsx(Rm, {})
                                    }), o.jsx(J, {
                                        path: "settings",
                                        element: o.jsx(Pm, {})
                                    }), o.jsx(J, {
                                        path: "featured-brands",
                                        element: o.jsx(Im, {})
                                    })]
                                }), o.jsx(J, {
                                    path: "*",
                                    element: o.jsx(wm, {})
                                })]
                            })
                        })]
                    })]
                })
            })
        })
    })
});
va(document.getElementById("root")).render(o.jsx(Ta, {
    children: o.jsx(zm, {})
}));
export {
    ql as A, de as B, Fl as C, Eo as D, ln as E, rm as F, Ql as G, Sf as H, So as I, Wl as J, un as K, om as L, ec as M, Yo as N, im as O, Zo as P, ar as Q, D as R, sm as S, nc as T, Ts as U, uf as V, br as X, ac as Y, Z as _, Sa as a, Gl as b, ld as c, Co as d, Is as e, Lt as f, Ss as g, z as h, Es as i, Bl as j, am as k, Yl as l, Jl as m, No as n, $s as o, Ze as p, et as q, of as r, Q as s, Km as t, Le as u, Rf as v, Nf as w, mf as x, pf as y, tc as z
};