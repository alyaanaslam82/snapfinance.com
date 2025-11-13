! function() {
    try {
        var t = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            e = Error().stack;
        e && (t._sentryDebugIds = t._sentryDebugIds || {}, t._sentryDebugIds[e] = "9074587b-82ed-4f73-adab-1b3bb012efd8", t._sentryDebugIdIdentifier = "sentry-dbid-9074587b-82ed-4f73-adab-1b3bb012efd8")
    } catch (t) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7605], {
        28125: function(t, e, r) {
            var u = r(23963);
            e.Z = void 0;
            var n = u(r(19118)),
                s = r(57437);
            e.Z = (0, n.default)((0, s.jsx)("path", {
                d: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"
            }), "ExpandMore")
        },
        77699: function(t, e, r) {
            var u = r(23963);
            e.Z = void 0;
            var n = u(r(19118)),
                s = r(57437);
            e.Z = (0, n.default)((0, s.jsx)("path", {
                d: "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"
            }), "Search")
        },
        17406: function(t, e, r) {
            var u = r(9528),
                n = r(57437);
            e.Z = (0, u.Z)((0, n.jsx)("path", {
                d: "M18.3 5.71a.9959.9959 0 0 0-1.41 0L12 10.59 7.11 5.7a.9959.9959 0 0 0-1.41 0c-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 13.41l4.89 4.89c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4"
            }), "ClearRounded")
        },
        2409: function(t, e, r) {
            var u = r(9528),
                n = r(57437);
            e.Z = (0, u.Z)((0, n.jsx)("path", {
                d: "M15.08 9.59 12 12.67 8.92 9.59 7.5 11l4.5 4.5 4.5-4.5zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"
            }), "ExpandCircleDownOutlined")
        },
        33578: function(t, e, r) {
            r.d(e, {
                Z: function() {
                    return C
                }
            });
            var u = r(22988),
                n = r(23950),
                s = r(2265),
                i = r(44839),
                c = r(76990),
                o = r(48024),
                h = r(95885),
                l = r(72296),
                a = r(70587);

            function d(t) {
                return (0, a.ZP)("MuiAccordionDetails", t)
            }(0, l.Z)("MuiAccordionDetails", ["root"]);
            var f = r(57437);
            let g = ["className"],
                p = t => {
                    let {
                        classes: e
                    } = t;
                    return (0, c.Z)({
                        root: ["root"]
                    }, d, e)
                },
                A = (0, o.ZP)("div", {
                    name: "MuiAccordionDetails",
                    slot: "Root",
                    overridesResolver: (t, e) => e.root
                })(t => {
                    let {
                        theme: e
                    } = t;
                    return {
                        padding: e.spacing(1, 2, 2)
                    }
                });
            var C = s.forwardRef(function(t, e) {
                let r = (0, h.i)({
                        props: t,
                        name: "MuiAccordionDetails"
                    }),
                    {
                        className: s
                    } = r,
                    c = (0, n.Z)(r, g),
                    o = p(r);
                return (0, f.jsx)(A, (0, u.Z)({
                    className: (0, i.Z)(o.root, s),
                    ref: e,
                    ownerState: r
                }, c))
            })
        },
        12535: function(t, e, r) {
            r.d(e, {
                p: function() {
                    return i
                }
            });
            var u = r(57437);
            let n = t => {
                let e = t.replace(/(?:-|_)(\w)/g, (t, e) => e ? e.toUpperCase() : "");
                return e[0].toUpperCase() + e.slice(1)
            };
            r(25566);
            let s = ({
                slice: t
            }) => null;

            function i({
                slices: t = [],
                components: e = {},
                resolver: r,
                defaultComponent: i,
                context: c = {}
            }) {
                let o = t.map((o, h) => {
                    let l = "slice_type" in o ? o.slice_type : o.type,
                        a = e[l] || i;
                    if (r) {
                        let t = r({
                            slice: o,
                            sliceName: n(l),
                            i: h
                        });
                        t && (a = t)
                    }
                    let d = "id" in o && o.id ? o.id : `${h}-${JSON.stringify(o)}`;
                    if (!a) return (0, u.jsx)(s, {
                        slice: o
                    }, d);
                    if (!o.__mapped) return (0, u.jsx)(a, {
                        slice: o,
                        index: h,
                        slices: t,
                        context: c
                    }, d); {
                        let {
                            __mapped: t,
                            ...e
                        } = o;
                        return (0, u.jsx)(a, { ...e
                        }, d)
                    }
                });
                return (0, u.jsx)(u.Fragment, {
                    children: o
                })
            }
        },
        86578: function(t, e, r) {
            function u(t) {
                return Array.isArray ? Array.isArray(t) : "[object Array]" === l(t)
            }
            r.d(e, {
                Z: function() {
                    return Y
                }
            });
            let n = 1 / 0;

            function s(t) {
                return "string" == typeof t
            }

            function i(t) {
                return "number" == typeof t
            }

            function c(t) {
                return "object" == typeof t
            }

            function o(t) {
                return null != t
            }

            function h(t) {
                return !t.trim().length
            }

            function l(t) {
                return null == t ? void 0 === t ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(t)
            }
            let a = t => `Invalid value for key ${t}`,
                d = t => `Pattern length exceeds max of ${t}.`,
                f = t => `Missing ${t} property in key`,
                g = t => `Property 'weight' in key '${t}' must be a positive integer`,
                p = Object.prototype.hasOwnProperty;
            class A {
                constructor(t) {
                    this._keys = [], this._keyMap = {};
                    let e = 0;
                    t.forEach(t => {
                        let r = C(t);
                        this._keys.push(r), this._keyMap[r.id] = r, e += r.weight
                    }), this._keys.forEach(t => {
                        t.weight /= e
                    })
                }
                get(t) {
                    return this._keyMap[t]
                }
                keys() {
                    return this._keys
                }
                toJSON() {
                    return JSON.stringify(this._keys)
                }
            }

            function C(t) {
                let e = null,
                    r = null,
                    n = null,
                    i = 1,
                    c = null;
                if (s(t) || u(t)) n = t, e = E(t), r = D(t);
                else {
                    if (!p.call(t, "name")) throw Error(f("name"));
                    let u = t.name;
                    if (n = u, p.call(t, "weight") && (i = t.weight) <= 0) throw Error(g(u));
                    e = E(u), r = D(u), c = t.getFn
                }
                return {
                    path: e,
                    id: r,
                    weight: i,
                    src: n,
                    getFn: c
                }
            }

            function E(t) {
                return u(t) ? t : t.split(".")
            }

            function D(t) {
                return u(t) ? t.join(".") : t
            }
            var y = {
                isCaseSensitive: !1,
                ignoreDiacritics: !1,
                includeScore: !1,
                keys: [],
                shouldSort: !0,
                sortFn: (t, e) => t.score === e.score ? t.idx < e.idx ? -1 : 1 : t.score < e.score ? -1 : 1,
                includeMatches: !1,
                findAllMatches: !1,
                minMatchCharLength: 1,
                location: 0,
                threshold: .6,
                distance: 100,
                useExtendedSearch: !1,
                getFn: function(t, e) {
                    let r = [],
                        h = !1,
                        a = (t, e, d) => {
                            if (o(t)) {
                                if (e[d]) {
                                    var f, g;
                                    let p = t[e[d]];
                                    if (o(p)) {
                                        if (d === e.length - 1 && (s(p) || i(p) || !0 === (f = p) || !1 === f || c(g = f) && null !== g && "[object Boolean]" == l(f))) r.push(null == p ? "" : function(t) {
                                            if ("string" == typeof t) return t;
                                            let e = t + "";
                                            return "0" == e && 1 / t == -n ? "-0" : e
                                        }(p));
                                        else if (u(p)) {
                                            h = !0;
                                            for (let t = 0, r = p.length; t < r; t += 1) a(p[t], e, d + 1)
                                        } else e.length && a(p, e, d + 1)
                                    }
                                } else r.push(t)
                            }
                        };
                    return a(t, s(e) ? e.split(".") : e, 0), h ? r : r[0]
                },
                ignoreLocation: !1,
                ignoreFieldNorm: !1,
                fieldNormWeight: 1
            };
            let F = /[^ ]+/g;
            class m {
                constructor({
                    getFn: t = y.getFn,
                    fieldNormWeight: e = y.fieldNormWeight
                } = {}) {
                    this.norm = function(t = 1, e = 3) {
                        let r = new Map,
                            u = Math.pow(10, e);
                        return {
                            get(e) {
                                let n = e.match(F).length;
                                if (r.has(n)) return r.get(n);
                                let s = parseFloat(Math.round(1 / Math.pow(n, .5 * t) * u) / u);
                                return r.set(n, s), s
                            },
                            clear() {
                                r.clear()
                            }
                        }
                    }(e, 3), this.getFn = t, this.isCreated = !1, this.setIndexRecords()
                }
                setSources(t = []) {
                    this.docs = t
                }
                setIndexRecords(t = []) {
                    this.records = t
                }
                setKeys(t = []) {
                    this.keys = t, this._keysMap = {}, t.forEach((t, e) => {
                        this._keysMap[t.id] = e
                    })
                }
                create() {
                    !this.isCreated && this.docs.length && (this.isCreated = !0, s(this.docs[0]) ? this.docs.forEach((t, e) => {
                        this._addString(t, e)
                    }) : this.docs.forEach((t, e) => {
                        this._addObject(t, e)
                    }), this.norm.clear())
                }
                add(t) {
                    let e = this.size();
                    s(t) ? this._addString(t, e) : this._addObject(t, e)
                }
                removeAt(t) {
                    this.records.splice(t, 1);
                    for (let e = t, r = this.size(); e < r; e += 1) this.records[e].i -= 1
                }
                getValueForItemAtKeyId(t, e) {
                    return t[this._keysMap[e]]
                }
                size() {
                    return this.records.length
                }
                _addString(t, e) {
                    if (!o(t) || h(t)) return;
                    let r = {
                        v: t,
                        i: e,
                        n: this.norm.get(t)
                    };
                    this.records.push(r)
                }
                _addObject(t, e) {
                    let r = {
                        i: e,
                        $: {}
                    };
                    this.keys.forEach((e, n) => {
                        let i = e.getFn ? e.getFn(t) : this.getFn(t, e.path);
                        if (o(i)) {
                            if (u(i)) {
                                let t = [],
                                    e = [{
                                        nestedArrIndex: -1,
                                        value: i
                                    }];
                                for (; e.length;) {
                                    let {
                                        nestedArrIndex: r,
                                        value: n
                                    } = e.pop();
                                    if (o(n)) {
                                        if (s(n) && !h(n)) {
                                            let e = {
                                                v: n,
                                                i: r,
                                                n: this.norm.get(n)
                                            };
                                            t.push(e)
                                        } else u(n) && n.forEach((t, r) => {
                                            e.push({
                                                nestedArrIndex: r,
                                                value: t
                                            })
                                        })
                                    }
                                }
                                r.$[n] = t
                            } else if (s(i) && !h(i)) {
                                let t = {
                                    v: i,
                                    n: this.norm.get(i)
                                };
                                r.$[n] = t
                            }
                        }
                    }), this.records.push(r)
                }
                toJSON() {
                    return {
                        keys: this.keys,
                        records: this.records
                    }
                }
            }

            function B(t, e, {
                getFn: r = y.getFn,
                fieldNormWeight: u = y.fieldNormWeight
            } = {}) {
                let n = new m({
                    getFn: r,
                    fieldNormWeight: u
                });
                return n.setKeys(t.map(C)), n.setSources(e), n.create(), n
            }

            function x(t, {
                errors: e = 0,
                currentLocation: r = 0,
                expectedLocation: u = 0,
                distance: n = y.distance,
                ignoreLocation: s = y.ignoreLocation
            } = {}) {
                let i = e / t.length;
                if (s) return i;
                let c = Math.abs(u - r);
                return n ? i + c / n : c ? 1 : i
            }
            let M = String.prototype.normalize ? t => t.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g, "") : t => t;
            class _ {
                constructor(t, {
                    location: e = y.location,
                    threshold: r = y.threshold,
                    distance: u = y.distance,
                    includeMatches: n = y.includeMatches,
                    findAllMatches: s = y.findAllMatches,
                    minMatchCharLength: i = y.minMatchCharLength,
                    isCaseSensitive: c = y.isCaseSensitive,
                    ignoreDiacritics: o = y.ignoreDiacritics,
                    ignoreLocation: h = y.ignoreLocation
                } = {}) {
                    if (this.options = {
                            location: e,
                            threshold: r,
                            distance: u,
                            includeMatches: n,
                            findAllMatches: s,
                            minMatchCharLength: i,
                            isCaseSensitive: c,
                            ignoreDiacritics: o,
                            ignoreLocation: h
                        }, t = c ? t : t.toLowerCase(), t = o ? M(t) : t, this.pattern = t, this.chunks = [], !this.pattern.length) return;
                    let l = (t, e) => {
                            this.chunks.push({
                                pattern: t,
                                alphabet: function(t) {
                                    let e = {};
                                    for (let r = 0, u = t.length; r < u; r += 1) {
                                        let n = t.charAt(r);
                                        e[n] = (e[n] || 0) | 1 << u - r - 1
                                    }
                                    return e
                                }(t),
                                startIndex: e
                            })
                        },
                        a = this.pattern.length;
                    if (a > 32) {
                        let t = 0,
                            e = a % 32,
                            r = a - e;
                        for (; t < r;) l(this.pattern.substr(t, 32), t), t += 32;
                        if (e) {
                            let t = a - 32;
                            l(this.pattern.substr(t), t)
                        }
                    } else l(this.pattern, 0)
                }
                searchIn(t) {
                    let {
                        isCaseSensitive: e,
                        ignoreDiacritics: r,
                        includeMatches: u
                    } = this.options;
                    if (t = e ? t : t.toLowerCase(), t = r ? M(t) : t, this.pattern === t) {
                        let e = {
                            isMatch: !0,
                            score: 0
                        };
                        return u && (e.indices = [
                            [0, t.length - 1]
                        ]), e
                    }
                    let {
                        location: n,
                        distance: s,
                        threshold: i,
                        findAllMatches: c,
                        minMatchCharLength: o,
                        ignoreLocation: h
                    } = this.options, l = [], a = 0, f = !1;
                    this.chunks.forEach(({
                        pattern: e,
                        alphabet: r,
                        startIndex: g
                    }) => {
                        let {
                            isMatch: p,
                            score: A,
                            indices: C
                        } = function(t, e, r, {
                            location: u = y.location,
                            distance: n = y.distance,
                            threshold: s = y.threshold,
                            findAllMatches: i = y.findAllMatches,
                            minMatchCharLength: c = y.minMatchCharLength,
                            includeMatches: o = y.includeMatches,
                            ignoreLocation: h = y.ignoreLocation
                        } = {}) {
                            let l;
                            if (e.length > 32) throw Error(d(32));
                            let a = e.length,
                                f = t.length,
                                g = Math.max(0, Math.min(u, f)),
                                p = s,
                                A = g,
                                C = c > 1 || o,
                                E = C ? Array(f) : [];
                            for (;
                                (l = t.indexOf(e, A)) > -1;)
                                if (p = Math.min(x(e, {
                                        currentLocation: l,
                                        expectedLocation: g,
                                        distance: n,
                                        ignoreLocation: h
                                    }), p), A = l + a, C) {
                                    let t = 0;
                                    for (; t < a;) E[l + t] = 1, t += 1
                                }
                            A = -1;
                            let D = [],
                                F = 1,
                                m = a + f,
                                B = 1 << a - 1;
                            for (let u = 0; u < a; u += 1) {
                                let s = 0,
                                    c = m;
                                for (; s < c;) x(e, {
                                    errors: u,
                                    currentLocation: g + c,
                                    expectedLocation: g,
                                    distance: n,
                                    ignoreLocation: h
                                }) <= p ? s = c : m = c, c = Math.floor((m - s) / 2 + s);
                                m = c;
                                let o = Math.max(1, g - c + 1),
                                    l = i ? f : Math.min(g + c, f) + a,
                                    d = Array(l + 2);
                                d[l + 1] = (1 << u) - 1;
                                for (let s = l; s >= o; s -= 1) {
                                    let i = s - 1,
                                        c = r[t.charAt(i)];
                                    if (C && (E[i] = +!!c), d[s] = (d[s + 1] << 1 | 1) & c, u && (d[s] |= (D[s + 1] | D[s]) << 1 | 1 | D[s + 1]), d[s] & B && (F = x(e, {
                                            errors: u,
                                            currentLocation: i,
                                            expectedLocation: g,
                                            distance: n,
                                            ignoreLocation: h
                                        })) <= p) {
                                        if (p = F, (A = i) <= g) break;
                                        o = Math.max(1, 2 * g - A)
                                    }
                                }
                                if (x(e, {
                                        errors: u + 1,
                                        currentLocation: g,
                                        expectedLocation: g,
                                        distance: n,
                                        ignoreLocation: h
                                    }) > p) break;
                                D = d
                            }
                            let M = {
                                isMatch: A >= 0,
                                score: Math.max(.001, F)
                            };
                            if (C) {
                                let t = function(t = [], e = y.minMatchCharLength) {
                                    let r = [],
                                        u = -1,
                                        n = -1,
                                        s = 0;
                                    for (let i = t.length; s < i; s += 1) {
                                        let i = t[s];
                                        i && -1 === u ? u = s : i || -1 === u || ((n = s - 1) - u + 1 >= e && r.push([u, n]), u = -1)
                                    }
                                    return t[s - 1] && s - u >= e && r.push([u, s - 1]), r
                                }(E, c);
                                t.length ? o && (M.indices = t) : M.isMatch = !1
                            }
                            return M
                        }(t, e, r, {
                            location: n + g,
                            distance: s,
                            threshold: i,
                            findAllMatches: c,
                            minMatchCharLength: o,
                            includeMatches: u,
                            ignoreLocation: h
                        });
                        p && (f = !0), a += A, p && C && (l = [...l, ...C])
                    });
                    let g = {
                        isMatch: f,
                        score: f ? a / this.chunks.length : 1
                    };
                    return f && u && (g.indices = l), g
                }
            }
            class v {
                constructor(t) {
                    this.pattern = t
                }
                static isMultiMatch(t) {
                    return b(t, this.multiRegex)
                }
                static isSingleMatch(t) {
                    return b(t, this.singleRegex)
                }
                search() {}
            }

            function b(t, e) {
                let r = t.match(e);
                return r ? r[1] : null
            }
            class k extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "exact"
                }
                static get multiRegex() {
                    return /^="(.*)"$/
                }
                static get singleRegex() {
                    return /^=(.*)$/
                }
                search(t) {
                    let e = t === this.pattern;
                    return {
                        isMatch: e,
                        score: e ? 0 : 1,
                        indices: [0, this.pattern.length - 1]
                    }
                }
            }
            class w extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "inverse-exact"
                }
                static get multiRegex() {
                    return /^!"(.*)"$/
                }
                static get singleRegex() {
                    return /^!(.*)$/
                }
                search(t) {
                    let e = -1 === t.indexOf(this.pattern);
                    return {
                        isMatch: e,
                        score: e ? 0 : 1,
                        indices: [0, t.length - 1]
                    }
                }
            }
            class I extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "prefix-exact"
                }
                static get multiRegex() {
                    return /^\^"(.*)"$/
                }
                static get singleRegex() {
                    return /^\^(.*)$/
                }
                search(t) {
                    let e = t.startsWith(this.pattern);
                    return {
                        isMatch: e,
                        score: e ? 0 : 1,
                        indices: [0, this.pattern.length - 1]
                    }
                }
            }
            class S extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "inverse-prefix-exact"
                }
                static get multiRegex() {
                    return /^!\^"(.*)"$/
                }
                static get singleRegex() {
                    return /^!\^(.*)$/
                }
                search(t) {
                    let e = !t.startsWith(this.pattern);
                    return {
                        isMatch: e,
                        score: e ? 0 : 1,
                        indices: [0, t.length - 1]
                    }
                }
            }
            class $ extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "suffix-exact"
                }
                static get multiRegex() {
                    return /^"(.*)"\$$/
                }
                static get singleRegex() {
                    return /^(.*)\$$/
                }
                search(t) {
                    let e = t.endsWith(this.pattern);
                    return {
                        isMatch: e,
                        score: e ? 0 : 1,
                        indices: [t.length - this.pattern.length, t.length - 1]
                    }
                }
            }
            class L extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "inverse-suffix-exact"
                }
                static get multiRegex() {
                    return /^!"(.*)"\$$/
                }
                static get singleRegex() {
                    return /^!(.*)\$$/
                }
                search(t) {
                    let e = !t.endsWith(this.pattern);
                    return {
                        isMatch: e,
                        score: e ? 0 : 1,
                        indices: [0, t.length - 1]
                    }
                }
            }
            class R extends v {
                constructor(t, {
                    location: e = y.location,
                    threshold: r = y.threshold,
                    distance: u = y.distance,
                    includeMatches: n = y.includeMatches,
                    findAllMatches: s = y.findAllMatches,
                    minMatchCharLength: i = y.minMatchCharLength,
                    isCaseSensitive: c = y.isCaseSensitive,
                    ignoreDiacritics: o = y.ignoreDiacritics,
                    ignoreLocation: h = y.ignoreLocation
                } = {}) {
                    super(t), this._bitapSearch = new _(t, {
                        location: e,
                        threshold: r,
                        distance: u,
                        includeMatches: n,
                        findAllMatches: s,
                        minMatchCharLength: i,
                        isCaseSensitive: c,
                        ignoreDiacritics: o,
                        ignoreLocation: h
                    })
                }
                static get type() {
                    return "fuzzy"
                }
                static get multiRegex() {
                    return /^"(.*)"$/
                }
                static get singleRegex() {
                    return /^(.*)$/
                }
                search(t) {
                    return this._bitapSearch.searchIn(t)
                }
            }
            class N extends v {
                constructor(t) {
                    super(t)
                }
                static get type() {
                    return "include"
                }
                static get multiRegex() {
                    return /^'"(.*)"$/
                }
                static get singleRegex() {
                    return /^'(.*)$/
                }
                search(t) {
                    let e, r = 0,
                        u = [],
                        n = this.pattern.length;
                    for (;
                        (e = t.indexOf(this.pattern, r)) > -1;) r = e + n, u.push([e, r - 1]);
                    let s = !!u.length;
                    return {
                        isMatch: s,
                        score: s ? 0 : 1,
                        indices: u
                    }
                }
            }
            let j = [k, N, I, S, L, $, w, R],
                O = j.length,
                Z = / +(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/,
                P = new Set([R.type, N.type]);
            class z {
                constructor(t, {
                    isCaseSensitive: e = y.isCaseSensitive,
                    ignoreDiacritics: r = y.ignoreDiacritics,
                    includeMatches: u = y.includeMatches,
                    minMatchCharLength: n = y.minMatchCharLength,
                    ignoreLocation: s = y.ignoreLocation,
                    findAllMatches: i = y.findAllMatches,
                    location: c = y.location,
                    threshold: o = y.threshold,
                    distance: h = y.distance
                } = {}) {
                    this.query = null, this.options = {
                        isCaseSensitive: e,
                        ignoreDiacritics: r,
                        includeMatches: u,
                        minMatchCharLength: n,
                        findAllMatches: i,
                        ignoreLocation: s,
                        location: c,
                        threshold: o,
                        distance: h
                    }, t = e ? t : t.toLowerCase(), t = r ? M(t) : t, this.pattern = t, this.query = function(t, e = {}) {
                        return t.split("|").map(t => {
                            let r = t.trim().split(Z).filter(t => t && !!t.trim()),
                                u = [];
                            for (let t = 0, n = r.length; t < n; t += 1) {
                                let n = r[t],
                                    s = !1,
                                    i = -1;
                                for (; !s && ++i < O;) {
                                    let t = j[i],
                                        r = t.isMultiMatch(n);
                                    r && (u.push(new t(r, e)), s = !0)
                                }
                                if (!s)
                                    for (i = -1; ++i < O;) {
                                        let t = j[i],
                                            r = t.isSingleMatch(n);
                                        if (r) {
                                            u.push(new t(r, e));
                                            break
                                        }
                                    }
                            }
                            return u
                        })
                    }(this.pattern, this.options)
                }
                static condition(t, e) {
                    return e.useExtendedSearch
                }
                searchIn(t) {
                    let e = this.query;
                    if (!e) return {
                        isMatch: !1,
                        score: 1
                    };
                    let {
                        includeMatches: r,
                        isCaseSensitive: u,
                        ignoreDiacritics: n
                    } = this.options;
                    t = u ? t : t.toLowerCase(), t = n ? M(t) : t;
                    let s = 0,
                        i = [],
                        c = 0;
                    for (let u = 0, n = e.length; u < n; u += 1) {
                        let n = e[u];
                        i.length = 0, s = 0;
                        for (let e = 0, u = n.length; e < u; e += 1) {
                            let u = n[e],
                                {
                                    isMatch: o,
                                    indices: h,
                                    score: l
                                } = u.search(t);
                            if (o) {
                                if (s += 1, c += l, r) {
                                    let t = u.constructor.type;
                                    P.has(t) ? i = [...i, ...h] : i.push(h)
                                }
                            } else {
                                c = 0, s = 0, i.length = 0;
                                break
                            }
                        }
                        if (s) {
                            let t = {
                                isMatch: !0,
                                score: c / s
                            };
                            return r && (t.indices = i), t
                        }
                    }
                    return {
                        isMatch: !1,
                        score: 1
                    }
                }
            }
            let W = [];

            function T(t, e) {
                for (let r = 0, u = W.length; r < u; r += 1) {
                    let u = W[r];
                    if (u.condition(t, e)) return new u(t, e)
                }
                return new _(t, e)
            }
            let K = {
                    AND: "$and",
                    OR: "$or"
                },
                J = {
                    PATH: "$path",
                    PATTERN: "$val"
                },
                q = t => !!(t[K.AND] || t[K.OR]),
                H = t => !!t[J.PATH],
                U = t => !u(t) && c(t) && !q(t),
                V = t => ({
                    [K.AND]: Object.keys(t).map(e => ({
                        [e]: t[e]
                    }))
                });

            function Q(t, e, {
                auto: r = !0
            } = {}) {
                let n = t => {
                    let i = Object.keys(t),
                        c = H(t);
                    if (!c && i.length > 1 && !q(t)) return n(V(t));
                    if (U(t)) {
                        let u = c ? t[J.PATH] : i[0],
                            n = c ? t[J.PATTERN] : t[u];
                        if (!s(n)) throw Error(a(u));
                        let o = {
                            keyId: D(u),
                            pattern: n
                        };
                        return r && (o.searcher = T(n, e)), o
                    }
                    let o = {
                        children: [],
                        operator: i[0]
                    };
                    return i.forEach(e => {
                        let r = t[e];
                        u(r) && r.forEach(t => {
                            o.children.push(n(t))
                        })
                    }), o
                };
                return q(t) || (t = V(t)), n(t)
            }

            function G(t, e) {
                let r = t.matches;
                e.matches = [], o(r) && r.forEach(t => {
                    if (!o(t.indices) || !t.indices.length) return;
                    let {
                        indices: r,
                        value: u
                    } = t, n = {
                        indices: r,
                        value: u
                    };
                    t.key && (n.key = t.key.src), t.idx > -1 && (n.refIndex = t.idx), e.matches.push(n)
                })
            }

            function X(t, e) {
                e.score = t.score
            }
            class Y {
                constructor(t, e = {}, r) {
                    this.options = { ...y,
                        ...e
                    }, this.options.useExtendedSearch, this._keyStore = new A(this.options.keys), this.setCollection(t, r)
                }
                setCollection(t, e) {
                    if (this._docs = t, e && !(e instanceof m)) throw Error("Incorrect 'index' type");
                    this._myIndex = e || B(this.options.keys, this._docs, {
                        getFn: this.options.getFn,
                        fieldNormWeight: this.options.fieldNormWeight
                    })
                }
                add(t) {
                    o(t) && (this._docs.push(t), this._myIndex.add(t))
                }
                remove(t = () => !1) {
                    let e = [];
                    for (let r = 0, u = this._docs.length; r < u; r += 1) {
                        let n = this._docs[r];
                        t(n, r) && (this.removeAt(r), r -= 1, u -= 1, e.push(n))
                    }
                    return e
                }
                removeAt(t) {
                    this._docs.splice(t, 1), this._myIndex.removeAt(t)
                }
                getIndex() {
                    return this._myIndex
                }
                search(t, {
                    limit: e = -1
                } = {}) {
                    let {
                        includeMatches: r,
                        includeScore: u,
                        shouldSort: n,
                        sortFn: c,
                        ignoreFieldNorm: o
                    } = this.options, h = s(t) ? s(this._docs[0]) ? this._searchStringList(t) : this._searchObjectList(t) : this._searchLogical(t);
                    return ! function(t, {
                            ignoreFieldNorm: e = y.ignoreFieldNorm
                        }) {
                            t.forEach(t => {
                                let r = 1;
                                t.matches.forEach(({
                                    key: t,
                                    norm: u,
                                    score: n
                                }) => {
                                    let s = t ? t.weight : null;
                                    r *= Math.pow(0 === n && s ? Number.EPSILON : n, (s || 1) * (e ? 1 : u))
                                }), t.score = r
                            })
                        }(h, {
                            ignoreFieldNorm: o
                        }), n && h.sort(c), i(e) && e > -1 && (h = h.slice(0, e)),
                        function(t, e, {
                            includeMatches: r = y.includeMatches,
                            includeScore: u = y.includeScore
                        } = {}) {
                            let n = [];
                            return r && n.push(G), u && n.push(X), t.map(t => {
                                let {
                                    idx: r
                                } = t, u = {
                                    item: e[r],
                                    refIndex: r
                                };
                                return n.length && n.forEach(e => {
                                    e(t, u)
                                }), u
                            })
                        }(h, this._docs, {
                            includeMatches: r,
                            includeScore: u
                        })
                }
                _searchStringList(t) {
                    let e = T(t, this.options),
                        {
                            records: r
                        } = this._myIndex,
                        u = [];
                    return r.forEach(({
                        v: t,
                        i: r,
                        n: n
                    }) => {
                        if (!o(t)) return;
                        let {
                            isMatch: s,
                            score: i,
                            indices: c
                        } = e.searchIn(t);
                        s && u.push({
                            item: t,
                            idx: r,
                            matches: [{
                                score: i,
                                value: t,
                                norm: n,
                                indices: c
                            }]
                        })
                    }), u
                }
                _searchLogical(t) {
                    let e = Q(t, this.options),
                        r = (t, e, u) => {
                            if (!t.children) {
                                let {
                                    keyId: r,
                                    searcher: n
                                } = t, s = this._findMatches({
                                    key: this._keyStore.get(r),
                                    value: this._myIndex.getValueForItemAtKeyId(e, r),
                                    searcher: n
                                });
                                return s && s.length ? [{
                                    idx: u,
                                    item: e,
                                    matches: s
                                }] : []
                            }
                            let n = [];
                            for (let s = 0, i = t.children.length; s < i; s += 1) {
                                let i = r(t.children[s], e, u);
                                if (i.length) n.push(...i);
                                else if (t.operator === K.AND) return []
                            }
                            return n
                        },
                        u = this._myIndex.records,
                        n = {},
                        s = [];
                    return u.forEach(({
                        $: t,
                        i: u
                    }) => {
                        if (o(t)) {
                            let i = r(e, t, u);
                            i.length && (n[u] || (n[u] = {
                                idx: u,
                                item: t,
                                matches: []
                            }, s.push(n[u])), i.forEach(({
                                matches: t
                            }) => {
                                n[u].matches.push(...t)
                            }))
                        }
                    }), s
                }
                _searchObjectList(t) {
                    let e = T(t, this.options),
                        {
                            keys: r,
                            records: u
                        } = this._myIndex,
                        n = [];
                    return u.forEach(({
                        $: t,
                        i: u
                    }) => {
                        if (!o(t)) return;
                        let s = [];
                        r.forEach((r, u) => {
                            s.push(...this._findMatches({
                                key: r,
                                value: t[u],
                                searcher: e
                            }))
                        }), s.length && n.push({
                            idx: u,
                            item: t,
                            matches: s
                        })
                    }), n
                }
                _findMatches({
                    key: t,
                    value: e,
                    searcher: r
                }) {
                    if (!o(e)) return [];
                    let n = [];
                    if (u(e)) e.forEach(({
                        v: e,
                        i: u,
                        n: s
                    }) => {
                        if (!o(e)) return;
                        let {
                            isMatch: i,
                            score: c,
                            indices: h
                        } = r.searchIn(e);
                        i && n.push({
                            score: c,
                            key: t,
                            value: e,
                            idx: u,
                            norm: s,
                            indices: h
                        })
                    });
                    else {
                        let {
                            v: u,
                            n: s
                        } = e, {
                            isMatch: i,
                            score: c,
                            indices: o
                        } = r.searchIn(u);
                        i && n.push({
                            score: c,
                            key: t,
                            value: u,
                            norm: s,
                            indices: o
                        })
                    }
                    return n
                }
            }
            Y.version = "7.1.0", Y.createIndex = B, Y.parseIndex = function(t, {
                    getFn: e = y.getFn,
                    fieldNormWeight: r = y.fieldNormWeight
                } = {}) {
                    let {
                        keys: u,
                        records: n
                    } = t, s = new m({
                        getFn: e,
                        fieldNormWeight: r
                    });
                    return s.setKeys(u), s.setIndexRecords(n), s
                }, Y.config = y, Y.parseQuery = Q,
                function(...t) {
                    W.push(...t)
                }(z)
        }
    }
]);