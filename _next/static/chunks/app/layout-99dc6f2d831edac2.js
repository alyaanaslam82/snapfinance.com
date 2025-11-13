! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            n = Error().stack;
        n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "7a7fce26-f7ba-4b9d-90d9-eebfdc7cbc5a", e._sentryDebugIdIdentifier = "sentry-dbid-7a7fce26-f7ba-4b9d-90d9-eebfdc7cbc5a")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3185], {
        51639: function(e, n, t) {
            Promise.resolve().then(t.t.bind(t, 84080, 23)), Promise.resolve().then(t.t.bind(t, 47856, 23)), Promise.resolve().then(t.bind(t, 76792))
        },
        76792: function(e, n, t) {
            "use strict";
            t.d(n, {
                default: function() {
                    return i
                }
            });
            var a = t(57437),
                s = t(2265),
                r = t(84080),
                c = t.n(r);

            function i(e) {
                let {
                    nonce: n,
                    isProduction: t
                } = e, [r, i] = (0, s.useState)(!1);
                return ((0, s.useEffect)(() => {
                    let e;
                    let n = !1,
                        t = () => {
                            n || (n = !0, i(!0))
                        };
                    if (!("requestIdleCallback" in window)) return e = setTimeout(t, 1e4), () => {
                        clearTimeout(e)
                    }; {
                        let n = window.requestIdleCallback(() => {
                            e = setTimeout(t, 5e3)
                        }, {
                            timeout: 1e4
                        });
                        return () => {
                            clearTimeout(e), window.cancelIdleCallback(n)
                        }
                    }
                }, []), r) ? (0, a.jsx)(c(), {
                    id: "chat",
                    strategy: "afterInteractive",
                    nonce: n,
                    type: "text/javascript",
                    dangerouslySetInnerHTML: {
                        __html: "(function (i, s, o, r, g, v, a, m) {\n              g = v ? g + '?v=' + v : g; \n              i['BrandEmbassy'] = r;\n              i[r] = i[r] || function () { (i[r].q = i[r].q || []).push(arguments) }; \n              i[r].l = +new Date();\n              a = s.createElement(o); \n              m = s.getElementsByTagName(o)[0]; \n              a.async = 1;\n              a.src = g + '?' + Math.round(Date.now() / 1000 / 3600); \n              m.parentNode.insertBefore(a, m)\n            }) \n            (window, document, 'script', 'brandembassy', 'https://livechat-static-de-na1.niceincontact.com/4/chat.js');\n            brandembassy('init', 3928, '".concat(t ? "chat_f9d97dbc-c5ad-4e4d-89b8-d61ec40eb6b1" : "chat_acbaceda-7eb8-471d-8762-86b26a28f4bc", "');\n            brandembassy('setCaseCustomField', 'widgetflag', 'true');\n            brandembassy('sendFirstMessageAutomatically', 'Hello');")
                    }
                }) : null
            }
        },
        47856: function(e) {
            e.exports = {
                style: {
                    fontFamily: "'__Inter_f367f3', '__Inter_Fallback_f367f3'",
                    fontStyle: "normal"
                },
                className: "__className_f367f3",
                variable: "__variable_f367f3"
            }
        }
    },
    function(e) {
        e.O(0, [1601, 2971, 7245, 1744], function() {
            return e(e.s = 51639)
        }), _N_E = e.O()
    }
]);