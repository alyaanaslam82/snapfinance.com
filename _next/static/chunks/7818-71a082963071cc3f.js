! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = Error().stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "389bdd95-8833-4c67-94c2-793d6805e015", e._sentryDebugIdIdentifier = "sentry-dbid-389bdd95-8833-4c67-94c2-793d6805e015")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7818, 2222, 1096, 6809, 6009, 8213, 61, 5136, 5618, 389, 7783, 2511], {
        35984: function(e, t, l) {
            var a = {
                "./en-US.json": 89366,
                "./es-US.json": 38688
            };

            function n(e) {
                return l(i(e))
            }

            function i(e) {
                if (!l.o(a, e)) {
                    var t = Error("Cannot find module '" + e + "'");
                    throw t.code = "MODULE_NOT_FOUND", t
                }
                return a[e]
            }
            n.keys = function() {
                return Object.keys(a)
            }, n.resolve = i, e.exports = n, n.id = 35984
        },
        50507: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                CCPARequestForm: function() {
                    return s
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(2669);

            function s(e) {
                var t;
                let {
                    page: l
                } = e, {
                    header_title: s,
                    custom_html: r
                } = l;
                return (0, a.jsxs)("div", {
                    className: "snap-container w- full md:w-[885px] mx-auto py-12",
                    children: [(0, a.jsx)(i.RenderIf, {
                        condition: s,
                        children: (0, a.jsx)(n.g1, {
                            field: s,
                            type: "legal-content"
                        })
                    }), (0, a.jsx)("div", {
                        className: "mt-10",
                        children: (0, a.jsx)("div", {
                            dangerouslySetInnerHTML: {
                                __html: (null == r ? void 0 : null === (t = r[0]) || void 0 === t ? void 0 : t.text) || n.W1.asText(r)
                            }
                        })
                    })]
                })
            }
        },
        62414: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                BlogArticleTemplate: function() {
                    return B
                }
            });
            var a = l(57437),
                n = l(2265),
                i = l(98191),
                s = l(27308),
                r = l(18087),
                d = l(77183),
                o = l(85085),
                c = l(91368),
                m = l(9772),
                x = l.n(m),
                u = l(60335),
                p = l(37147),
                h = l(74573);

            function g(e) {
                var t, l;
                let {
                    iconColor: n,
                    bgColor: i,
                    className: s,
                    size: r
                } = e;
                return (0, a.jsxs)("svg", {
                    width: null !== (t = p.E[r]) && void 0 !== t ? t : "40",
                    height: null !== (l = p.E[r]) && void 0 !== l ? l : "40",
                    fill: "none",
                    viewBox: "0 0 40 40",
                    className: s,
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, a.jsx)("circle", {
                        cx: "20",
                        cy: "20",
                        r: "20",
                        fill: null != i ? i : h.colors.SnapNeutral100
                    }), (0, a.jsx)("path", {
                        d: "M18.1492 29.0151V21.0815H15.4794V17.9896H18.1492V15.7094C18.1492 13.0633 19.7654 11.6224 22.1259 11.6224C23.2566 11.6224 24.2284 11.7066 24.5116 11.7442V14.5096L22.8745 14.5103C21.5907 14.5103 21.3421 15.1203 21.3421 16.0155V17.9896H24.4038L24.0052 21.0815H21.3421V29.0151H18.1492Z",
                        fill: null != n ? n : h.colors.SnapNeutral500
                    })]
                })
            }

            function f(e) {
                var t, l;
                let {
                    iconColor: n,
                    bgColor: i,
                    className: s,
                    size: r
                } = e;
                return (0, a.jsxs)("svg", {
                    width: null !== (t = p.E[r]) && void 0 !== t ? t : "40",
                    height: null !== (l = p.E[r]) && void 0 !== l ? l : "40",
                    fill: "none",
                    className: s,
                    viewBox: "0 0 40 40",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, a.jsx)("circle", {
                        cx: "20",
                        cy: "20",
                        r: "20",
                        fill: null != i ? i : h.colors.SnapNeutral100
                    }), (0, a.jsx)("g", {
                        clipPath: "url(#clip0_2001_15)",
                        children: (0, a.jsx)("path", {
                            d: "M25.5906 11.3224H28.6496L21.9681 19.0102L29.8571 29.435H23.6586L18.8285 23.1157L13.274 29.435H10.215L17.3795 21.2239L9.8125 11.3224H16.172L20.5593 17.1184L25.5906 11.3224ZM24.5038 27.5835H26.1943L15.2463 13.0531H13.3948L24.5038 27.5835Z",
                            fill: null != n ? n : h.colors.SnapNeutral500
                        })
                    }), (0, a.jsx)("defs", {
                        children: (0, a.jsx)("clipPath", {
                            id: "clip0_2001_15",
                            children: (0, a.jsx)("rect", {
                                width: "20.0446",
                                height: "18.1126",
                                fill: "white",
                                transform: "translate(10.5664 11.3194)"
                            })
                        })
                    })]
                })
            }

            function b(e) {
                var t, l;
                let {
                    iconColor: n,
                    bgColor: i,
                    className: s,
                    size: r
                } = e;
                return (0, a.jsxs)("svg", {
                    width: null !== (t = p.E[r]) && void 0 !== t ? t : "40",
                    height: null !== (l = p.E[r]) && void 0 !== l ? l : "40",
                    className: s,
                    viewBox: "0 0 40 40",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, a.jsx)("rect", {
                        width: "40",
                        height: "40",
                        rx: "20",
                        fill: null != i ? i : h.colors.SnapNeutral100
                    }), (0, a.jsx)("path", {
                        d: "M24.5938 17.9688L27.3496 20.7246C27.7968 21.1658 28.1523 21.6912 28.3956 22.2704C28.6389 22.8496 28.7653 23.4712 28.7674 24.0994C28.7695 24.7276 28.6473 25.35 28.4079 25.9308C28.1684 26.5117 27.8165 27.0394 27.3722 27.4836C26.928 27.9278 26.4003 28.2798 25.8195 28.5192C25.2387 28.7586 24.6163 28.8808 23.988 28.8787C23.3598 28.8766 22.7382 28.7503 22.159 28.5069C21.5798 28.2636 21.0545 27.9081 20.6133 27.4609L19.6952 26.5429C19.5711 26.4231 19.4721 26.2798 19.4039 26.1214C19.3357 25.9629 19.2998 25.7924 19.2982 25.6199C19.2967 25.4475 19.3295 25.2764 19.3947 25.1167C19.4599 24.957 19.5563 24.8119 19.6783 24.6899C19.8002 24.5678 19.9452 24.4713 20.1048 24.4059C20.2644 24.3405 20.4355 24.3076 20.608 24.309C20.7805 24.3104 20.951 24.3462 21.1095 24.4142C21.268 24.4822 21.4114 24.5811 21.5313 24.7051L22.4511 25.624C22.8578 26.0271 23.4076 26.2526 23.9802 26.2513C24.5528 26.2499 25.1016 26.0218 25.5064 25.6169C25.9112 25.2119 26.1392 24.6631 26.1404 24.0905C26.1415 23.5179 25.9158 22.9682 25.5127 22.5616L22.7568 19.8057C22.4589 19.5077 22.0806 19.3031 21.6682 19.2169C21.2557 19.1308 20.8271 19.1669 20.4349 19.3207C20.2951 19.3761 20.1641 19.4327 20.0417 19.4905L19.6398 19.6784C19.1028 19.9209 18.6897 20.0248 18.164 19.5C17.4088 18.7448 17.6045 18.0476 18.5252 17.4127C19.4423 16.7817 20.5514 16.4918 21.66 16.5933C22.7686 16.6949 23.8066 17.1816 24.5938 17.9688ZM19.3886 12.7637L20.3067 13.6817C20.5434 13.9266 20.6745 14.2547 20.6717 14.5953C20.6689 14.9359 20.5325 15.2618 20.2917 15.5028C20.051 15.7438 19.7252 15.8806 19.3846 15.8837C19.044 15.8868 18.7157 15.756 18.4706 15.5195L17.5517 14.6015C17.352 14.3946 17.1132 14.2296 16.849 14.116C16.5849 14.0025 16.3008 13.9427 16.0133 13.9401C15.7258 13.9375 15.4407 13.9922 15.1746 14.101C14.9084 14.2098 14.6666 14.3705 14.4633 14.5738C14.2599 14.777 14.0991 15.0187 13.9902 15.2848C13.8812 15.5508 13.8264 15.8359 13.8288 16.1234C13.8312 16.4109 13.8908 16.695 14.0042 16.9592C14.1176 17.2234 14.2825 17.4624 14.4893 17.6622L17.2451 20.418C17.543 20.716 17.9213 20.9206 18.3338 21.0068C18.7462 21.0929 19.1748 21.0569 19.5671 20.903C19.7068 20.8476 19.8378 20.791 19.9603 20.7333L20.3621 20.5453C20.8991 20.3028 21.3131 20.1989 21.8379 20.7237C22.5931 21.479 22.3974 22.1762 21.4767 22.811C20.5597 23.442 19.4505 23.732 18.3419 23.6304C17.2333 23.5288 16.1953 23.0422 15.4082 22.255L12.6523 19.4991C12.2051 19.0579 11.8496 18.5325 11.6063 17.9534C11.363 17.3742 11.2366 16.7526 11.2345 16.1243C11.2324 15.4961 11.3546 14.8737 11.594 14.2929C11.8335 13.7121 12.1854 13.1844 12.6297 12.7401C13.0739 12.2959 13.6016 11.944 14.1824 11.7045C14.7632 11.4651 15.3856 11.3429 16.0139 11.345C16.6421 11.3471 17.2637 11.4735 17.8429 11.7168C18.4221 11.9601 18.9474 12.3165 19.3886 12.7637Z",
                        fill: null != n ? n : h.colors.SnapNeutral500
                    })]
                })
            }

            function v(e) {
                var t, l;
                let {
                    iconColor: n,
                    bgColor: i,
                    className: s,
                    size: r
                } = e;
                return (0, a.jsxs)("svg", {
                    width: null !== (t = p.E[r]) && void 0 !== t ? t : "40",
                    height: null !== (l = p.E[r]) && void 0 !== l ? l : "40",
                    fill: "none",
                    viewBox: "0 0 40 40",
                    className: s,
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, a.jsx)("circle", {
                        cx: "20",
                        cy: "20",
                        r: "20",
                        fill: null != i ? i : h.colors.SnapNeutral100
                    }), (0, a.jsx)("path", {
                        d: "M27 12H13C12.2044 12 11.4413 12.3161 10.8787 12.8787C10.3161 13.4413 10 14.2044 10 15V25C10 25.7956 10.3161 26.5587 10.8787 27.1213C11.4413 27.6839 12.2044 28 13 28H27C27.7956 28 28.5587 27.6839 29.1213 27.1213C29.6839 26.5587 30 25.7956 30 25V15C30 14.2044 29.6839 13.4413 29.1213 12.8787C28.5587 12.3161 27.7956 12 27 12ZM27 14L20.5 18.47C20.348 18.5578 20.1755 18.604 20 18.604C19.8245 18.604 19.652 18.5578 19.5 18.47L13 14H27Z",
                        fill: null != n ? n : h.colors.SnapNeutral500
                    })]
                })
            }

            function j(e) {
                var t, l;
                let {
                    iconColor: n,
                    bgColor: i,
                    className: s,
                    size: r
                } = e;
                return (0, a.jsxs)("svg", {
                    width: null !== (t = p.E[r]) && void 0 !== t ? t : "40",
                    height: null !== (l = p.E[r]) && void 0 !== l ? l : "40",
                    fill: "none",
                    className: s,
                    viewBox: "0 0 40 40",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, a.jsx)("circle", {
                        cx: "20",
                        cy: "20",
                        r: "20",
                        fill: null != i ? i : h.colors.SnapNeutral100
                    }), (0, a.jsx)("path", {
                        d: "M15.8929 10C15.2772 10 14.6867 10.2446 14.2514 10.6799C13.816 11.1153 13.5714 11.7057 13.5714 12.3214V27.6786C13.5714 28.2943 13.816 28.8847 14.2514 29.3201C14.6867 29.7554 15.2772 30 15.8929 30H24.1071C24.7228 30 25.3133 29.7554 25.7486 29.3201C26.184 28.8847 26.4286 28.2943 26.4286 27.6786V12.3214C26.4286 11.7057 26.184 11.1153 25.7486 10.6799C25.3133 10.2446 24.7228 10 24.1071 10H15.8929ZM18.5714 25.7143H21.4286C21.618 25.7143 21.7997 25.7895 21.9336 25.9235C22.0676 26.0574 22.1429 26.2391 22.1429 26.4286C22.1429 26.618 22.0676 26.7997 21.9336 26.9336C21.7997 27.0676 21.618 27.1429 21.4286 27.1429H18.5714C18.382 27.1429 18.2003 27.0676 18.0664 26.9336C17.9324 26.7997 17.8571 26.618 17.8571 26.4286C17.8571 26.2391 17.9324 26.0574 18.0664 25.9235C18.2003 25.7895 18.382 25.7143 18.5714 25.7143Z",
                        fill: null != n ? n : h.colors.SnapNeutral500
                    })]
                })
            }

            function y(e) {
                var t, l;
                let {
                    iconColor: n,
                    bgColor: i,
                    className: s,
                    size: r
                } = e;
                return (0, a.jsxs)("svg", {
                    width: null !== (t = p.E[r]) && void 0 !== t ? t : "40",
                    height: null !== (l = p.E[r]) && void 0 !== l ? l : "40",
                    fill: "none",
                    className: s,
                    viewBox: "0 0 40 40",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: [(0, a.jsx)("circle", {
                        cx: "20",
                        cy: "20",
                        r: "20",
                        fill: null != i ? i : h.colors.SnapNeutral100
                    }), (0, a.jsx)("g", {
                        clipPath: "url(#clip0_2001_29)",
                        children: (0, a.jsx)("path", {
                            d: "M10.9082 12.2291C10.9082 11.615 11.1232 11.1083 11.5531 10.7091C11.983 10.3099 12.5418 10.1104 13.2297 10.1104C13.9052 10.1104 14.4518 10.3069 14.8694 10.6999C15.2993 11.1053 15.5143 11.6334 15.5143 12.2844C15.5143 12.874 15.3055 13.3653 14.8878 13.7584C14.4579 14.1637 13.8929 14.3664 13.1928 14.3664H13.1744C12.4988 14.3664 11.9522 14.1637 11.5346 13.7584C11.117 13.353 10.9082 12.8433 10.9082 12.2291ZM11.1477 28.3504V16.043H15.2379V28.3504H11.1477ZM17.5041 28.3504H21.5943V21.4781C21.5943 21.0482 21.6434 20.7166 21.7417 20.4832C21.9136 20.0656 22.1746 19.7125 22.5247 19.4238C22.8747 19.1352 23.3139 18.9908 23.842 18.9908C25.2177 18.9908 25.9055 19.9182 25.9055 21.7729V28.3504H29.9957V21.2939C29.9957 19.476 29.5658 18.0973 28.706 17.1576C27.8462 16.218 26.7101 15.7482 25.2975 15.7482C23.7131 15.7482 22.4786 16.4299 21.5943 17.7933V17.8301H21.5758L21.5943 17.7933V16.043H17.5041C17.5286 16.436 17.5409 17.6581 17.5409 19.7094C17.5409 21.7606 17.5286 24.6409 17.5041 28.3504Z",
                            fill: null != n ? n : h.colors.SnapNeutral500
                        })
                    }), (0, a.jsx)("defs", {
                        children: (0, a.jsx)("clipPath", {
                            id: "clip0_2001_29",
                            children: (0, a.jsx)("rect", {
                                width: "19",
                                height: "18.4242",
                                fill: "white",
                                transform: "translate(11 10)"
                            })
                        })
                    })]
                })
            }

            function w(e) {
                let {
                    emailBody: t,
                    emailSubject: l,
                    header: i
                } = e, s = (0, d.jD)(), [r, o] = (0, n.useState)("");
                (0, n.useEffect)(() => {
                    o(window.location.href)
                }, [s]);
                let c = e => window.open(encodeURI(e), "_blank"),
                    m = "mr-2 bg-SnapNeutral100 p-1 transition-shadow hover:[box-shadow:0_0_4px_#818181]";
                return (0, a.jsxs)("div", {
                    "data-testid": "socialMediaIcons",
                    children: [(0, a.jsx)(u.Z, {
                        className: m,
                        onClick: () => navigator.clipboard.writeText(r),
                        "data-testid": "copyLink",
                        children: (0, a.jsx)(b, {})
                    }), (0, a.jsx)(u.Z, {
                        className: m,
                        href: "mailto:?subject=".concat(l, "&body=").concat(t, " ").concat(r, " ").concat(i),
                        children: (0, a.jsx)(v, {})
                    }), (0, a.jsx)(u.Z, {
                        className: m,
                        "data-testid": "twitterIcon",
                        onClick: () => c("https://www.twitter.com/share?url=".concat(r)),
                        children: (0, a.jsx)(f, {})
                    }), (0, a.jsx)(u.Z, {
                        className: m,
                        "data-testid": "faceBookIcon",
                        onClick: () => c("https://www.facebook.com/sharer/sharer.php?u=".concat(r)),
                        children: (0, a.jsx)(g, {})
                    }), (0, a.jsx)(u.Z, {
                        className: m,
                        href: "sms:&body=".concat(r),
                        children: (0, a.jsx)(j, {})
                    }), (0, a.jsx)(u.Z, {
                        className: x()(m, "p-0"),
                        "data-testid": "LinkedInIcon",
                        onClick: () => c("https://www.linkedin.com/shareArticle?url=".concat(r)),
                        children: (0, a.jsx)(y, {})
                    })]
                })
            }
            var C = l(24938),
                N = l(97352),
                _ = l(52933),
                k = l(2669),
                S = l(15224);
            let B = (0, n.memo)(function(e) {
                let {
                    page: t
                } = e, l = (0, r.useTranslations)(), n = (0, d.tv)(), m = null == t ? void 0 : t.blog_type, u = (0, d.jD)(), {
                    title: p,
                    content_type: h,
                    summary: g,
                    time_to_read: f,
                    hero_image: b,
                    topic: v,
                    content: j,
                    release_date: y,
                    slices: B
                } = t;
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("div", {
                        className: x()("newsroom" === m ? "bg-SnapNeutral50 lg:rounded-[40px]" : ""),
                        children: (0, a.jsx)("div", {
                            className: "snap-container",
                            children: (0, a.jsxs)("div", {
                                className: x()("grid grid-cols-1 gap-0 lg:gap-4", "newsroom" === m ? "lg:grid-cols-2" : "lg:grid-cols-3"),
                                children: [(0, a.jsx)("div", {
                                    className: x()("pt-[30px] lg:pt-[60px]", "newsroom" === m ? "col-span-2 xl:col-span-1 lg:pt-[108px]" : "col-span-3 xl:col-span-2"),
                                    children: (0, a.jsxs)("div", {
                                        "data-testid": "title-section",
                                        children: [(0, a.jsxs)("div", {
                                            className: "inline-flex items-center gap-2 cursor-pointer",
                                            onClick: () => n.push("/" + (0, S.V)(u)),
                                            "data-testid": "blog-detail-back-button",
                                            children: [(0, a.jsx)(o.Z, {
                                                fontSize: "small",
                                                className: "text-SnapNeutral500"
                                            }), (0, a.jsx)("div", {
                                                className: "text-SnapNeutral500",
                                                children: l("newsroom" === m ? "shared.newBlog.backToNewsroom" : "shared.newBlog.backToBlog")
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            className: "flex gap-2 items-start pt-8",
                                            children: [(0, a.jsx)(c.Sl, {
                                                backgroundColor: "blue",
                                                text: v,
                                                textColor: "white",
                                                fontClass: "caption_mktg",
                                                isNewBlogTag: !0
                                            }), (0, a.jsx)(c.Sl, {
                                                backgroundColor: "neutral-100",
                                                text: h,
                                                textColor: "neutral",
                                                fontClass: "caption_mktg",
                                                isNewBlogTag: !0
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            className: x()("text-SnapDarkBlue"),
                                            children: [(0, a.jsx)("div", {
                                                className: "mt-4 mb-6 smallHeadlineRegularH2_mktg lg:largeHeadlineMediumH2_mktg",
                                                children: p
                                            }), (0, a.jsx)("div", {
                                                className: "mb-6 smallHeadlineRegularH6_mktg text-SnapNeutral800",
                                                children: g
                                            }), (0, a.jsxs)("div", {
                                                className: "flex items-center gap-[14px] pb-2",
                                                children: [(0, a.jsx)("div", {
                                                    className: "smallBodyMediumM_mktg text-SnapNeutral800",
                                                    "data-testid": "recent-blog-card-release-date",
                                                    children: (0, i.p6)(y)
                                                }), (0, a.jsxs)(k.RenderIf, {
                                                    condition: f,
                                                    children: [(0, a.jsx)(C.Z, {
                                                        className: "text-SnapNeutral200",
                                                        sx: {
                                                            fontSize: 8
                                                        }
                                                    }), (0, a.jsx)("div", {
                                                        className: "smallBodyMediumM_mktg text-SnapNeutral800",
                                                        "data-testid": "recent-blog-card-time-to-read",
                                                        children: "".concat(f, " ").concat(l("shared.newBlog.mins_to_read"))
                                                    })]
                                                })]
                                            })]
                                        })]
                                    })
                                }), (0, a.jsx)("div", {
                                    className: x()("justify-center w-full", "newsroom" === m ? " pt-[30px] lg:py-[108px] col-span-2 xl:col-span-1" : "col-span-3"),
                                    children: (0, a.jsxs)("div", {
                                        className: "w-full",
                                        children: [(0, a.jsx)(_.C, {
                                            className: "hidden lg:flex items-center rounded-[20px] max-w-full w-full h-auto",
                                            image: b,
                                            width: 1400,
                                            height: 933,
                                            "data-testid": "featured-blog-image",
                                            shouldSetHeightToAuto: !1,
                                            shouldSetFullWidth: !1
                                        }), (0, a.jsx)(_.C, {
                                            className: "flex lg:hidden items-center rounded-[20px] max-w-full w-full h-auto",
                                            image: b,
                                            groupImage: b,
                                            group: "mobile",
                                            width: 600,
                                            height: 368,
                                            "data-testid": "featured-blog-image-mobile"
                                        })]
                                    })
                                })]
                            })
                        })
                    }), (0, a.jsxs)("div", {
                        className: "snap-container",
                        children: [(0, a.jsxs)("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-4",
                            children: [(0, a.jsx)("div", {
                                "data-testid": "slices-area",
                                className: "col-span-3 xl:col-span-2 my-[40px] lg:my-[60px]",
                                children: (0, a.jsx)(s.g1, {
                                    field: j,
                                    type: "multi-media"
                                })
                            }), (0, a.jsx)("div", {
                                "data-testid": "right-side-content",
                                className: "col-span-3 xl:col-span-1 my-[40px] lg:my-[60px]",
                                children: (0, a.jsx)(w, {
                                    emailBody: l("blog-topic.email_body"),
                                    emailSubject: l("blog-topic.email_subject"),
                                    header: v
                                })
                            })]
                        }), (0, a.jsx)("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-4"
                        })]
                    }), (0, a.jsx)(N.SnapComponentRenderer, {
                        components: B
                    })]
                })
            })
        },
        38922: function(e, t, l) {
            "use strict";
            l.d(t, {
                D: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(2265),
                i = l(36270),
                s = l(70830),
                r = l(93939),
                d = l(18087),
                o = l(60091),
                c = l(9772),
                m = l.n(c);

            function x(e) {
                let {
                    blog_type: t,
                    topics: l = [],
                    pageSize: c = 6,
                    content_type: x,
                    locale: u
                } = e, p = (0, d.useTranslations)(), [h, g] = (0, n.useState)([]), [f, b] = (0, n.useState)(!1), [v, j] = (0, n.useState)(!1), [y, w] = (0, n.useState)(!0), [C, N] = (0, n.useState)(1), {
                    getBlogPosts: _,
                    getDynamicBlogPosts: k
                } = (0, i.G)(), S = (0, n.useRef)(""), B = (0, n.useRef)();
                (0, n.useEffect)(() => {
                    let e = JSON.stringify(l),
                        a = B.current !== x;
                    (S.current !== e || a) && (S.current = e, B.current = x, N(1), w(!0), g([]), (async () => {
                        b(!0);
                        try {
                            let e = "external_newsroom" === t ? await k({
                                documentType: t,
                                pageSize: c,
                                page: 1,
                                locale: u
                            }) : await _({
                                blog_type: t,
                                topics: l,
                                content_type: x,
                                pageSize: c,
                                page: 1,
                                locale: u
                            });
                            g(e), e.length < c && w(!1)
                        } catch (e) {
                            console.error("Error loading blog posts:", e)
                        } finally {
                            b(!1)
                        }
                    })())
                }, [l, x, t, c, u, _]);
                let I = async () => {
                    j(!0);
                    try {
                        if (y) {
                            let e = "external_newsroom" === t ? await k({
                                documentType: t,
                                pageSize: c,
                                page: C + 1,
                                locale: u
                            }) : await _({
                                blog_type: t,
                                topics: l,
                                content_type: x,
                                pageSize: c,
                                page: C + 1,
                                locale: u
                            });
                            g(t => [...t, ...e]), N(e => e + 1), e.length < c && w(!1)
                        }
                    } catch (e) {
                        console.error("Error loading more posts:", e)
                    } finally {
                        j(!1)
                    }
                };
                return f ? (0, a.jsx)("div", {
                    className: "row md:flex-wrap pt-4 md:pt-10",
                    children: (0, a.jsx)(r.B8, {
                        count: c
                    })
                }) : h.length ? (0, a.jsxs)("div", {
                    children: [(0, a.jsx)("div", {
                        className: m()("pt-4 md:pt-10", "external_newsroom" === t ? "grid grid-cols-1 md:grid-cols-3 gap-6" : "row md:flex-wrap"),
                        children: h.map((e, l) => (0, a.jsx)(s.G, {
                            blog_type: t,
                            blogData: { ...e.data,
                                slug: e.slug || e.uid || e.id
                            }
                        }, e.id || e.uid || l))
                    }), v ? (0, a.jsx)(r.B8, {
                        count: c
                    }) : y && (0, a.jsx)("div", {
                        className: m()("flex justify-center", {
                            "mt-[24px] md:mt-[54px]": "external_newsroom" === t
                        }),
                        children: (0, a.jsx)(o.Z, {
                            sx: {
                                textTransform: "none"
                            },
                            className: m()("smallButtonMediumM_mktg", "bg-SnapWhite text-SnapDarkBlue hover:text-SnapWhite hover:bg-SnapDarkBlue", "border-2 border-solid rounded-lg", "py-3 px-6 w-full lg:w-auto lg:mx-auto"),
                            "data-testid": "load-more-cta",
                            onClick: I,
                            children: p("shared.newBlog.loadMore")
                        })
                    })]
                }) : (0, a.jsx)("p", {
                    className: "smallBodyMediumM_mktg text-SnapNeutral500 my-16 text-center",
                    children: p("shared.newBlog.noArticlesavailable")
                })
            }
        },
        66712: function(e, t, l) {
            "use strict";
            l.d(t, {
                NewBlog: function() {
                    return D
                }
            });
            var a = l(57437),
                n = l(36270),
                i = l(91368),
                s = l(24938),
                r = l(2265),
                d = l(50360),
                o = l(18087),
                c = l(77183),
                m = l(52933),
                x = l(15224);
            let u = e => {
                    let {
                        blogData: t
                    } = e, l = (0, o.useTranslations)(), n = (0, c.jD)(), {
                        recent_card_image: r,
                        title: u,
                        topic: p,
                        hero_image: h,
                        summary: g,
                        content_type: f,
                        release_date: b,
                        time_to_read: v,
                        slug: j
                    } = t, y = "/" + (0, x.V)(n);
                    return (0, a.jsxs)("div", {
                        className: "flex flex-col lg:flex-row gap-6",
                        "data-testid": "recent-blog-card",
                        children: [(0, a.jsxs)(c.rU, {
                            href: "".concat(y, "/").concat(j),
                            children: [(0, a.jsx)(m.C, {
                                className: "hidden lg:flex items-center gap-[10px] rounded-[20px] object-cover",
                                image: r,
                                width: 208,
                                height: 208,
                                "data-testid": "recent-blog-card-image",
                                shouldSetHeightToAuto: !1,
                                shouldSetFullWidth: !1
                            }), (0, a.jsx)(m.C, {
                                className: "flex lg:hidden items-center gap-[10px] rounded-[20px] object-cover",
                                image: h,
                                group: "mobile",
                                groupImage: h,
                                width: 600,
                                height: 368,
                                "data-testid": "recent-blog-card-mobile-image"
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "flex flex-col gap-5 justify-between",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-start gap-2",
                                children: [(0, a.jsx)(i.Sl, {
                                    backgroundColor: "blue",
                                    text: p,
                                    textColor: "white",
                                    fontClass: "caption_mktg",
                                    isNewBlogTag: !0,
                                    "data-testid": "recent-blog-card-topic-tag"
                                }), (0, a.jsx)(i.Sl, {
                                    backgroundColor: "neutral-100",
                                    text: f,
                                    textColor: "neutral",
                                    fontClass: "caption_mktg",
                                    isNewBlogTag: !0,
                                    "data-testid": "recent-blog-card-content-type-tag"
                                })]
                            }), (0, a.jsx)(c.rU, {
                                href: "".concat(y, "/").concat(j),
                                children: (0, a.jsx)("div", {
                                    className: "headingSRegular_mktg text-SnapDarkBlue items-center",
                                    "data-testid": "recent-blog-card-title",
                                    children: u
                                })
                            }), (0, a.jsx)("div", {
                                className: "smallBodyRegularM_mktg lg:hidden text-SnapDarkBlue line-clamp-2",
                                "data-testid": "summary",
                                children: g
                            }), (0, a.jsxs)("div", {
                                className: "flex items-center gap-[14px] pb-2",
                                children: [(0, a.jsx)("div", {
                                    className: "smallBodyRegularS_mktg text-SnapNeutral500",
                                    "data-testid": "recent-blog-card-release-date",
                                    children: (0, d.p6)(b.toString())
                                }), (0, a.jsx)(s.Z, {
                                    className: "text-SnapNeutral200",
                                    sx: {
                                        fontSize: 6
                                    }
                                }), (0, a.jsx)("div", {
                                    className: "smallBodyRegularS_mktg text-SnapNeutral500",
                                    "data-testid": "recent-blog-card-time-to-read",
                                    children: "".concat(v, " ").concat(l("shared.newBlog.mins_to_read"))
                                })]
                            })]
                        })]
                    })
                },
                p = e => {
                    let {
                        n: t,
                        blog_type: l
                    } = e, {
                        getNRecentBlogs: i
                    } = (0, n.G)(), [s, d] = (0, r.useState)([]), c = (0, o.useTranslations)();
                    return (0, r.useEffect)(() => {
                        (async () => {
                            d((await i({
                                n: t,
                                blog_type: l
                            })).map(e => ({ ...e.data,
                                slug: e.slug
                            })))
                        })()
                    }, []), (0, a.jsxs)("div", {
                        "data-testid": "recent-blogs",
                        className: "w-full lg:w-1/2",
                        children: [(0, a.jsx)("div", {
                            className: "headingXXSMedium_mktg mb-4",
                            children: c("shared.newBlog.mostRecent")
                        }), (0, a.jsx)("div", {
                            className: "hidden lg:flex flex-col items-start gap-8",
                            "data-testid": "recent-blogs-desktop",
                            children: s.map((e, t) => (0, a.jsx)(u, {
                                blogData: e
                            }, t))
                        }), (0, a.jsx)("div", {
                            className: "flex lg:hidden flex-col items-start gap-8",
                            "data-testid": "recent-blogs-mobile",
                            children: s.slice(0, 2).map((e, t) => (0, a.jsx)(u, {
                                blogData: e
                            }, t))
                        })]
                    })
                };
            var h = l(96610),
                g = l(83345);

            function f(e) {
                let {
                    topicsList: t,
                    topics: l = [],
                    setTopics: n
                } = e, i = (0, o.useTranslations)(), s = (0, r.useRef)(null), [d, c] = (0, r.useState)([]), [m, x] = (0, r.useState)([]), [u, p] = (0, r.useState)(!1), f = (0, r.useCallback)(() => {
                    let e = s.current;
                    if (!e) return;
                    let l = e.offsetWidth,
                        a = document.createElement("div");
                    Object.assign(a.style, {
                        position: "absolute",
                        visibility: "hidden",
                        whiteSpace: "nowrap",
                        fontSize: "14px",
                        fontWeight: "500",
                        padding: "0",
                        margin: "0",
                        zIndex: "-99"
                    }), a.className = "px-3 py-2 font-medium rounded-md", document.body.appendChild(a);
                    let n = 0,
                        i = [],
                        r = [];
                    for (let e = 0; e < t.length; e++) {
                        let s = t[e];
                        a.textContent = s;
                        let d = a.offsetWidth + 8;
                        n + d <= l - 138 ? (i.push(s), n += d) : r.push(s)
                    }
                    document.body.removeChild(a), c(i), x(r)
                }, [t]);
                (0, r.useEffect)(() => (f(), window.addEventListener("resize", f), () => window.removeEventListener("resize", f)), [f]);
                let b = e => {
                        let t = Array.isArray(l) ? l : [];
                        n(t.includes(e) ? t.filter(t => t !== e) : [...t, e]), u && p(!1)
                    },
                    v = e => !!l && l.includes(e);
                return (0, a.jsx)("div", {
                    className: "flex flex-wrap w-full gap-1 items-center mr-1 smallBodyMediumM_mktg",
                    children: (0, a.jsxs)("div", {
                        ref: s,
                        className: "flex flex-nowrap w-full gap-1 mx-1 items-center py-1 border border-SnapGrey300 rounded-lg",
                        children: [(0, a.jsx)("button", {
                            onClick: () => {
                                n([])
                            },
                            className: "mx-1 px-3 py-2 text-[14px] whitespace-nowrap font-medium rounded-md transition-colors ".concat(null != l && l.length ? "text-SnapGrey400 hover:bg-SnapGrey100" : "bg-SnapBlue text-SnapWhite"),
                            children: i("shared.newBlog.allTopicsLabel")
                        }), d.map(e => (0, a.jsx)("button", {
                            onClick: () => b(e),
                            className: "px-3 py-2 text-[14px] whitespace-nowrap font-medium rounded-md transition-colors ".concat(v(e) ? "bg-SnapBlue text-SnapWhite" : "text-SnapNeutral500 hover:bg-SnapGrey100"),
                            children: e
                        }, e)), m.length > 0 && (0, a.jsxs)("div", {
                            className: "relative",
                            children: [(0, a.jsxs)("button", {
                                onClick: () => p(e => !e),
                                className: "px-3 py-2 text-[14px] whitespace-nowrap font-medium rounded-md hover:bg-SnapGrey100 flex items-center text-SnapGrey400",
                                children: [i("shared.newBlog.moreLabel"), u ? (0, a.jsx)(h.Z, {
                                    className: "ml-1",
                                    fontSize: "small"
                                }) : (0, a.jsx)(g.Z, {
                                    className: "ml-1",
                                    fontSize: "small"
                                })]
                            }), u && (0, a.jsx)("div", {
                                className: "absolute right-0 mt-2 w-44 bg-SnapWhite text-[14px] font-medium border rounded-md shadow-md z-50",
                                children: m.map(e => (0, a.jsx)("button", {
                                    onClick: () => b(e),
                                    className: "block w-full py-2 border border-SnapWhite hover:bg-SnapGrey100 hover:text-SnapNeutral500 text-SnapNeutral500 ".concat(v(e) ? "bg-SnapBlue font-medium text-SnapWhite" : ""),
                                    children: e
                                }, e))
                            })]
                        })]
                    })
                })
            }
            var b = l(38922),
                v = l(60091);

            function j(e) {
                let {
                    topicsList: t,
                    topics: l,
                    setTopics: n
                } = e, i = (0, o.useTranslations)(), [s, d] = (0, r.useState)(!1), c = e => {
                    n([e])
                }, m = e => null != l && l.includes(e), x = null !== l && l.length > 0 ? "".concat(l[0]) : i("shared.newBlog.allTopicsLabel");
                return (0, a.jsxs)("div", {
                    className: "relative w-full mt-6",
                    children: [(0, a.jsxs)("button", {
                        onClick: () => d(!s),
                        className: "w-full flex justify-between items-center px-3 py-2 border border-SnapNeutral200 rounded-md  bg-SnapWhite smallBodyRegularL_mktg text-SnapNeutral500",
                        children: [x, s ? (0, a.jsx)(h.Z, {
                            fontSize: "small"
                        }) : (0, a.jsx)(g.Z, {
                            fontSize: "small"
                        })]
                    }), s && (0, a.jsxs)("div", {
                        className: "absolute top-full mt-2 left-0 w-full bg-SnapWhite border rounded-md shadow-lg z-50 max-h-64 overflow-auto",
                        children: [(0, a.jsx)("button", {
                            onClick: () => {
                                n([]), d(!1)
                            },
                            className: "w-full text-left px-4 py-2 border border-SnapWhite smallBodyRegularL_mktg text-SnapNeutral500 hover:bg-SnapNeutral50 ".concat(0 === l.length ? "bg-SnapBlue text-SnapWhite font-medium" : ""),
                            children: i("shared.newBlog.allTopicsLabel")
                        }), t.map(e => (0, a.jsx)("button", {
                            onClick: () => {
                                c(e), d(!1)
                            },
                            className: "w-full text-left border border-SnapWhite px-4 py-2 smallBodyRegularL_mktg text-SnapNeutral500 ".concat(m(e) ? "bg-SnapBlue text-SnapWhite font-medium" : "text-SnapNeutral500"),
                            children: e
                        }, e))]
                    })]
                })
            }
            var y = l(26910),
                w = l(55888),
                C = l(48024),
                N = l(12885),
                _ = l(46849),
                k = l(16557),
                S = l(74573);
            let B = (0, C.ZP)(N.ZP)(e => {
                    let {
                        theme: t
                    } = e;
                    return {
                        "& .MuiInputBase-input, & .MuiInputBase-input:focus": {
                            borderRadius: "10px",
                            backgroundColor: S.colors.SnapWhite,
                            border: "1px solid ".concat(S.colors.SnapNeutral200),
                            paddingTop: "11px !important",
                            paddingBottom: "11px !important",
                            paddingLeft: "11px !important",
                            paddingRight: "33px !important",
                            color: S.colors.SnapNeutral500
                        }
                    }
                }),
                I = e => {
                    let {
                        contentType: t,
                        setContentType: l
                    } = e, n = (0, o.useTranslations)();
                    return (0, a.jsx)("div", {
                        "data-testid": "content-type-filter",
                        children: (0, a.jsxs)(_.Z, {
                            value: t,
                            onChange: e => {
                                l(e.target.value)
                            },
                            label: n("shared.newBlog.allResources"),
                            input: (0, a.jsx)(B, {}),
                            variant: "outlined",
                            className: "bg-SnapWhite rounded-[10px]",
                            sx: {
                                width: "100%"
                            },
                            MenuProps: {
                                disableScrollLock: !0
                            },
                            IconComponent: g.Z,
                            children: [(0, a.jsx)(k.Z, {
                                value: "all",
                                "data-testid": "content-type-filter-option-all",
                                children: n("shared.newBlog.allResources")
                            }), (0, a.jsx)(k.Z, {
                                value: "article",
                                "data-testid": "content-type-filter-option-article",
                                children: n("shared.newBlog.article")
                            }), (0, a.jsx)(k.Z, {
                                value: "video",
                                "data-testid": "content-type-filter-option-video",
                                children: n("shared.newBlog.video")
                            })]
                        })
                    })
                };
            var T = l(5857),
                W = l(73741);
            let M = e => {
                let {
                    content: {
                        hero_image: t,
                        title: l,
                        topic: n,
                        summary: r,
                        content_type: u,
                        release_date: p,
                        time_to_read: h
                    },
                    slug: g
                } = e, f = (0, o.useTranslations)(), b = (0, c.jD)();
                if (!t || !l || !g) return null;
                let v = (0, x.V)(b);
                return (0, a.jsx)("div", {
                    "data-testid": "featured-post",
                    className: "w-full lg:w-1/2",
                    children: (0, a.jsxs)("div", {
                        className: "flex flex-col items-start gap-11",
                        children: [(0, a.jsxs)(c.rU, {
                            href: "".concat(v, "/").concat(g),
                            children: [(0, a.jsx)(m.C, {
                                className: "hidden lg:flex items-center gap-[10px] rounded-[20px]",
                                image: t,
                                fallbackImage: "/assets/cms/temp_placeholder.jpg",
                                fallbackAlt: "blog_image",
                                width: 1400,
                                height: 933,
                                "data-testid": "featured-post-image",
                                shouldSetHeightToAuto: !0,
                                shouldSetFullWidth: !0
                            }), (0, a.jsx)(m.C, {
                                image: t,
                                group: "mobile",
                                groupImage: t,
                                className: "flex lg:hidden items-center gap-[10px] rounded-[20px]",
                                width: 600,
                                height: 368,
                                "data-testid": "featured-post-image-mobile"
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "flex flex-col gap-5 justify-between items-start",
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-start content-start flex-wrap gap-2",
                                children: [(0, a.jsx)(i.Sl, {
                                    backgroundColor: "yellow",
                                    text: f("shared.newBlog.featuredPost"),
                                    textColor: "dark-blue",
                                    fontClass: "caption_mktg",
                                    isNewBlogTag: !0
                                }), (0, a.jsx)(i.Sl, {
                                    backgroundColor: "blue",
                                    text: n,
                                    textColor: "white",
                                    fontClass: "caption_mktg",
                                    isNewBlogTag: !0,
                                    "data-testid": "featured-post-topic-tag"
                                }), (0, a.jsx)(i.Sl, {
                                    backgroundColor: "neutral-100",
                                    text: u,
                                    textColor: "neutral",
                                    fontClass: "caption_mktg",
                                    isNewBlogTag: !0,
                                    "data-testid": "featured-post-content-type-tag"
                                })]
                            }), (0, a.jsx)(c.rU, {
                                href: "".concat(v, "/").concat(g),
                                children: (0, a.jsx)("div", {
                                    className: "smallHeadlineRegularH2_mktg lg:largeHeadlineRegularH3_mktg text-SnapDarkBlue items-center",
                                    "data-testid": "featured-post-title",
                                    children: l
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex flex-col items-start gap-6",
                                children: [(0, a.jsx)("div", {
                                    className: "smallSubtitleMediumL_mktg lg:largeSubtitleMediumL_mktg text-SnapDarkBlue",
                                    "data-testid": "featured-post-summary",
                                    children: r
                                }), (0, a.jsxs)("div", {
                                    className: "flex items-center gap-[14px]",
                                    children: [(0, a.jsx)("div", {
                                        className: "smallBodyRegularM_mktg lg:smallBodyMediumM_mktg text-SnapNeutral500",
                                        "data-testid": "featured-post-release-date",
                                        children: (0, d.p6)(p)
                                    }), (0, a.jsx)(s.Z, {
                                        className: "text-SnapNeutral200",
                                        sx: {
                                            fontSize: 6
                                        }
                                    }), (0, a.jsx)("div", {
                                        className: "smallBodyRegularM_mktg lg:smallBodyMediumM_mktg text-SnapNeutral500",
                                        "data-testid": "featured-post-time-to-read",
                                        children: "".concat(h, " ").concat(f("shared.newBlog.mins_to_read"))
                                    })]
                                })]
                            })]
                        })]
                    })
                })
            };
            var L = l(97352);

            function D(e) {
                let {
                    blog_type: t,
                    featured_post: l,
                    components: i,
                    locale: s
                } = e, m = (0, o.useTranslations)(), u = (0, c.tv)(), h = (0, c.jD)(), [g, C] = (0, W.v1)("topics", (0, W.S$)(W.Oi).withDefault([])), {
                    getTopicList: N
                } = (0, n.G)(), [_, k] = (0, W.v1)("content_type", W.Oi.withDefault("all")), {
                    openDialog: S
                } = (0, T.R)(), [B, D] = (0, r.useState)([]);
                (0, r.useEffect)(() => {
                    if (1 === g.length) {
                        let e = (0, x.V)(h),
                            t = (0, d.Xn)(g.toLocaleString()),
                            l = "".concat(e, "?topics=").concat(encodeURIComponent(t));
                        t !== g[0] && u.push(l)
                    }
                }, [t, u, g]), (0, r.useEffect)(() => {
                    (async () => {
                        let e = await N(t, s);
                        await D(() => e)
                    })()
                }, [t, s]);
                let {
                    title: H,
                    description: F
                } = "b2c" === t ? {
                    title: m("shared.newBlog.blogCustomerHeader.title"),
                    description: m("shared.newBlog.blogCustomerHeader.description")
                } : {
                    title: m("shared.newBlog.blogBusinessHeader.title"),
                    description: m("shared.newBlog.blogBusinessHeader.description")
                };
                return (0, a.jsxs)("div", {
                    className: "snap-container",
                    children: [(0, a.jsxs)("div", {
                        "data-testid": "blog-header",
                        className: "text-center md:text-left mt-12 mb-10",
                        children: [(0, a.jsx)("h1", {
                            className: "smallHeadlineMedium md:largeHeadlineRegular mb-5 md:mb-8",
                            "data-testid": "blog-title",
                            children: H.split(" ").map((e, t) => (0, a.jsxs)("span", {
                                className: "Snap" === e ? "" : "text-SnapGreen",
                                children: [e, t < H.split(" ").length - 1 && " "]
                            }, t))
                        }), (0, a.jsx)("p", {
                            className: "smallBodyRegularM_mktg font-medium md:smallButtonMediumM_mktg mb-0",
                            children: F
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "flex flex-col lg:flex-row gap-16 lg:gap-28 lg:py-[108px]",
                        children: [(0, a.jsx)(M, { ...l.story
                        }), (0, a.jsx)(p, {
                            n: 3,
                            blog_type: t
                        })]
                    }), (0, a.jsx)("div", {
                        className: "hidden lg:block",
                        children: (0, a.jsxs)("div", {
                            className: "flex justify-between gap-3",
                            children: [(0, a.jsx)("div", {
                                className: "flex-start w-[70%]",
                                children: (0, a.jsx)(f, {
                                    topicsList: B,
                                    blogType: t,
                                    topics: g,
                                    setTopics: C
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex justify-between gap-3 w-[30%]",
                                children: [(0, a.jsx)("div", {
                                    className: "w-1/2",
                                    children: (0, a.jsx)(I, {
                                        setContentType: k,
                                        contentType: _
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "w-1/2",
                                    children: (0, a.jsx)(y._, {
                                        blog_type: t
                                    })
                                })]
                            })]
                        })
                    }), (0, a.jsxs)("div", {
                        className: "lg:hidden block",
                        children: [(0, a.jsx)(j, {
                            topicsList: B,
                            topics: g,
                            setTopics: C
                        }), (0, a.jsxs)("div", {
                            className: "flex items-center gap-3 mt-3",
                            children: [(0, a.jsx)("div", {
                                className: "w-2/3",
                                children: (0, a.jsx)(I, {
                                    setContentType: k,
                                    contentType: _
                                })
                            }), (0, a.jsx)("div", {
                                className: "w-1/3",
                                children: (0, a.jsxs)(v.Z, {
                                    "data-testid": "search-icon",
                                    className: "w-full h-[48px] rounded-[8px] border-1 border-solid border-SnapNeutral200 active:bg-SnapNeutral200 focus:bg-SnapNeutral200 transition-all",
                                    onClick: () => S("blog-search-dialog"),
                                    children: [(0, a.jsx)(w.ol, {
                                        className: "text-SnapNeutral400 h-[46px] mr-2 flex-start"
                                    }), (0, a.jsx)("span", {
                                        className: "text-SnapNeutral400 capitalize",
                                        children: m("shared.newBlog.search")
                                    })]
                                })
                            })]
                        })]
                    }), (0, a.jsx)(b.D, {
                        blog_type: t,
                        topics: g,
                        content_type: _,
                        pageSize: 6,
                        locale: s
                    }), (0, a.jsx)(L.SnapComponentRenderer, {
                        components: i
                    })]
                })
            }
        },
        1001: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                NewsRoom: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(38922),
                i = l(18087),
                s = l(97352),
                r = l(77183),
                d = l(50360),
                o = l(52933),
                c = l(91368),
                m = l(2669);
            let x = e => {
                let {
                    content: {
                        hero_image: t,
                        title: l,
                        topic: n,
                        release_date: s
                    },
                    slug: x
                } = e, u = (0, i.useTranslations)();
                return t && l && x ? (0, a.jsx)("div", {
                    "data-testid": "featured-post",
                    className: "w-full max-w-[1300px] bg-SnapDarkBlue lg:rounded-[32px] mx-auto px-[20px] lg:px-0 ",
                    children: (0, a.jsxs)("div", {
                        className: "  flex flex-col lg:flex-row lg:gap-[24px] lg:p-[8px]",
                        children: [(0, a.jsx)("div", {
                            className: "mx-auto pt-[20px] lg:pt-0 lg:mx-0 w-full lg:w-1/2",
                            children: (0, a.jsx)(r.rU, {
                                href: "/news/".concat(x),
                                children: (0, a.jsx)(o.C, {
                                    className: "w-full object-cover rounded-[24px]",
                                    image: t,
                                    fallbackImage: "/assets/cms/temp_placeholder.jpg",
                                    fallbackAlt: "blog_image",
                                    width: 600,
                                    height: 526,
                                    group: "mobile",
                                    groupImage: t,
                                    "data-testid": "featured-post-image",
                                    shouldSetHeightToAuto: !0,
                                    shouldSetFullWidth: !0
                                })
                            })
                        }), (0, a.jsxs)("div", {
                            className: "lg:w-[50%]  lg:px-[56px] py-[32px] flex flex-col justify-between",
                            children: [(0, a.jsxs)("div", {
                                className: "flex flex-col gap-4",
                                children: [(0, a.jsx)(c.Sl, {
                                    backgroundColor: "neutral-100",
                                    text: n,
                                    textColor: "neutral",
                                    fontClass: "caption_mktg",
                                    isNewBlogTag: !0,
                                    "data-testid": "featured-post-topic-tag"
                                }), (0, a.jsx)(r.rU, {
                                    href: "/news/".concat(x),
                                    children: (0, a.jsx)("h2", {
                                        className: "text-white smallHeadlineRegularH4_mktg lg:smallHeadlineMediumH2_mktg",
                                        "data-testid": "featured-post-title",
                                        children: l
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "text-SnapNeutral200 largeBodyRegularS_mktg lg:smallBodyMediumM_mktg",
                                    "data-testid": "featured-post-release-date",
                                    children: (0, d.p6)(s)
                                })]
                            }), (0, a.jsx)(r.rU, {
                                href: "/news/".concat(x),
                                className: "mt-[40px] lg:mt-6",
                                children: (0, a.jsx)(m.Button, {
                                    variant: "secondary",
                                    inverseMode: !0,
                                    className: "w-full lg:w-fit",
                                    "data-testid": "read-more-button",
                                    children: u("shared.read_more")
                                })
                            })]
                        })]
                    })
                }) : null
            };

            function u(e) {
                let {
                    featured_post: t,
                    components: l,
                    locale: r
                } = e, d = (0, i.useTranslations)(), o = d("shared.newBlog.newsroomHeader.title"), c = d("shared.newBlog.newsroomHeader.description");
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("div", {
                        className: "snap-container",
                        children: (0, a.jsxs)("div", {
                            "data-testid": "blog-header",
                            className: "text-left mt-12 mb-[48px] lg:mb-[60px]",
                            children: [(0, a.jsx)("h1", {
                                className: "smallHeadlineMedium md:largeHeadlineRegular mb-5 md:mb-8",
                                "data-testid": "blog-title",
                                children: o.split(" ").map((e, t) => (0, a.jsxs)("span", {
                                    className: "Snap" === e ? "text-SnapDarkBlue" : "text-SnapGreen",
                                    children: [e, t < o.split(" ").length - 1 && " "]
                                }, t))
                            }), (0, a.jsx)("p", {
                                className: "smallBodyRegularM_mktg md:smallButtonMediumM_mktg mb-0 text-SnapDarkBlue",
                                children: c
                            })]
                        })
                    }), (0, a.jsx)(m.RenderIf, {
                        condition: null == t ? void 0 : t.story,
                        children: (0, a.jsx)("div", {
                            className: "pb-[64px] lg:pb-[128px]",
                            "data-testid": "newsroom-featured-post",
                            children: (0, a.jsx)(x, { ...null == t ? void 0 : t.story
                            })
                        })
                    }), (0, a.jsxs)("div", {
                        className: "snap-container pb-[64px] lg:pb-[128px]",
                        "data-testid": "press-release",
                        children: [(0, a.jsx)("div", {
                            className: "smallHeadlineRegularH2_mktg md:largeHeadlineRegularH2_mktg text-SnapDarkBlue pb-4 md:pb-5",
                            children: d("shared.newBlog.newsroomHeader.news_blog_title")
                        }), (0, a.jsx)(n.D, {
                            blog_type: "newsroom",
                            topics: [],
                            content_type: "all",
                            pageSize: 6,
                            locale: r
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "snap-container pb-[64px] lg:pb-[128px]",
                        "data-testid": "snap-press-coverage-section",
                        children: [(0, a.jsx)("div", {
                            className: "smallHeadlineRegularH2_mktg md:largeHeadlineRegularH2_mktg text-SnapDarkBlue pb-4 md:pb-5",
                            children: d("shared.newBlog.newsroomHeader.press_coverage_title")
                        }), (0, a.jsx)(n.D, {
                            blog_type: "external_newsroom",
                            pageSize: 3,
                            locale: r
                        })]
                    }), (0, a.jsx)(s.SnapComponentRenderer, {
                        components: l
                    })]
                })
            }
        },
        12667: function(e, t, l) {
            "use strict";
            l.d(t, {
                AppPromoBannerInternal: function() {
                    return v
                }
            });
            var a = l(57437),
                n = l(93939),
                i = l(52933),
                s = l(7999),
                r = l(2669),
                d = l(27308),
                o = l(9772),
                c = l.n(o),
                m = l(70541);
            let x = (e, t) => {
                    let l = u(t);
                    return l[e] || l.default
                },
                u = e => {
                    let {
                        slice_bg_color: t,
                        heading_text_color: l,
                        promotion_card_background_color: a,
                        promotion_card_border_color: n,
                        hide_store_icons_desktop: i
                    } = e;
                    return {
                        default: {
                            main: "",
                            bgContainer: "md:rounded-[40px] ".concat((0, m.dF)(t).backgroundColorClass, " overflow-hidden"),
                            wrapper: "snap-container my-0 py-[100px] rounded-[4px]",
                            container: "lg:flex",
                            imageWrapper: "flex flex-col py-3 px-0 md:px-6 lg:w-1/2",
                            title: "".concat((0, m.uu)(l).textColorClass, " text-center lg:text-left [&>*]:smallHeadlineRegularH2_mktg [&>*]:md:largeHeadlineRegularH2_mktg  mb-10 block"),
                            ctaButton: "lg:mr-5 mb-3 lg:mb-0",
                            qrLeftContent: "pb-14 md:py-18",
                            qrMain: "rounded-[4px] overflow-hidden",
                            qrSection: "md:flex justify-self-center sm:m-auto md:m-0 lg:justify-self-start justify-center p-0 md:p-8 \n      rounded md:".concat((0, m.dF)(a).backgroundColorClass, " w-full md:w-fit md:rounded-[20px] \n      border-none md:border-4 md:border-solid ").concat((0, m.r0)(n).borderColorClass),
                            qrImgContainer: "order-1",
                            storeIcons: "flex flex-wrap justify-evenly md:flex-col md:h-full",
                            desktopIcon: "inline cursor-pointer m-1 md:m-0",
                            mobileIcon: "hidden h-auto cursor-pointer",
                            qaLogoImg: "hidden md:block ".concat(i ? "" : "mr-2 lg:mr-8"),
                            mobileScanText: "text-center tagSmallFont mt-1 text-SnapDarkBlue",
                            ctaImgContainer: "min-h-[45vh] md:min-h-[75vh] lg:min-h-[25vh] xxl:min-h-auto lg:w-1/2 sm:w-full lg:order-last px-0 flex relative",
                            ctaImg: "block w-full",
                            leftMobileImg: "absolute top-[85px] left-[0] w-[62%]",
                            rightMobileImg: "absolute left-[34%] w-[65%]"
                        }
                    }
                };
            var p = l(49582),
                h = l(66098),
                g = l(2265),
                f = l(4967),
                b = l(71141);

            function v(e) {
                let {
                    index: t,
                    heading: l,
                    animated_image_1: o,
                    animated_image_2: u,
                    slice_bg_color: v,
                    top_background_color: j,
                    bottom_background_color: y,
                    heading_text_color: w,
                    promotion_card_border_color: C,
                    qr_logo: N,
                    apple_store_logo: _,
                    apple_store_link: k,
                    google_store_logo: S,
                    google_store_link: B,
                    promotion_card_background_color: I,
                    hide_store_icons_desktop: T,
                    items: W,
                    variation: M
                } = e, L = x(M, {
                    slice_bg_color: v,
                    heading_text_color: w,
                    promotion_card_background_color: I,
                    promotion_card_border_color: C,
                    hide_store_icons_desktop: T
                }), D = (0, r.useHandHeld)(), H = (0, g.useRef)();
                p.ZP.registerPlugin(h.ScrollTrigger), (0, g.useEffect)(() => {
                    p.ZP.fromTo("#leftMobileContainer", {}, {
                        y: D ? -150 : -200,
                        x: -10,
                        duration: 2,
                        ease: "power2.inOut",
                        scrollTrigger: {
                            trigger: ".app-promo-banner",
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1
                        }
                    }), setTimeout(() => {
                        h.ScrollTrigger.refresh()
                    }, 2e3)
                }, [D]);
                let F = (0, m.bu)(j) || f.colors.SnapWhite,
                    R = (0, m.bu)(y) || f.colors.SnapWhite,
                    {
                        tracking: P
                    } = (0, b.E)();
                return (0, a.jsx)("div", {
                    "data-testid": "app-promo-banner",
                    "data-variation": M,
                    "data-slice-index": t,
                    className: c()(L.main, "app-promo-banner"),
                    ref: H,
                    style: {
                        background: "linear-gradient(to bottom, ".concat(F, " 50%, ").concat(R, " 50%)")
                    },
                    children: (0, a.jsx)("div", {
                        className: L.bgContainer,
                        children: (0, a.jsx)(n.eT, {
                            className: L.wrapper,
                            children: (0, a.jsxs)(s.Z, {
                                className: L.container,
                                children: [(0, a.jsx)(s.Z, {
                                    className: L.imageWrapper,
                                    children: (0, a.jsxs)("div", {
                                        className: L.qrLeftContent,
                                        children: [(0, a.jsx)(s.Z, {
                                            className: c()("mb-2 mt-4"),
                                            children: (0, a.jsx)("span", {
                                                "data-testid": "app-promo-banner-title",
                                                className: L.title,
                                                children: (0, a.jsx)(d.g1, {
                                                    field: l,
                                                    type: "heading1-variant"
                                                })
                                            })
                                        }), (0, a.jsxs)("div", {
                                            className: L.qrSection,
                                            "data-testid": "qr-code-download-section",
                                            children: [(0, a.jsx)("div", {
                                                className: L.qrImgContainer,
                                                children: (0, a.jsxs)("div", {
                                                    className: c()(L.storeIcons, {
                                                        "lg:hidden": T
                                                    }),
                                                    children: [(0, a.jsx)("span", {
                                                        role: "button",
                                                        tabIndex: 0,
                                                        onClick: () => {
                                                            window.open(d.W1.asLink(k), k.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "app store"
                                                            })
                                                        },
                                                        onKeyDown: e => {
                                                            ("Enter" === e.key || " " === e.key) && (window.open(d.W1.asLink(k), k.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "app store"
                                                            }))
                                                        },
                                                        children: (0, a.jsx)(i.C, {
                                                            className: L.desktopIcon,
                                                            image: _,
                                                            width: 162,
                                                            height: 48,
                                                            "data-testid": "qr-code-download-section-button"
                                                        })
                                                    }), (0, a.jsx)("span", {
                                                        role: "button",
                                                        tabIndex: 0,
                                                        onClick: () => {
                                                            window.open(d.W1.asLink(B), B.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "google play"
                                                            })
                                                        },
                                                        onKeyDown: e => {
                                                            ("Enter" === e.key || " " === e.key) && (window.open(d.W1.asLink(B), B.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "google play"
                                                            }))
                                                        },
                                                        children: (0, a.jsx)(i.C, {
                                                            className: L.desktopIcon,
                                                            image: S,
                                                            width: 162,
                                                            height: 48,
                                                            "data-testid": "qr-code-download-section-button"
                                                        })
                                                    }), (0, a.jsx)("span", {
                                                        role: "button",
                                                        tabIndex: 0,
                                                        onClick: () => {
                                                            window.open(d.W1.asLink(k), k.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "app store"
                                                            })
                                                        },
                                                        onKeyDown: e => {
                                                            ("Enter" === e.key || " " === e.key) && (window.open(d.W1.asLink(k), k.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "app store"
                                                            }))
                                                        },
                                                        children: (0, a.jsx)(i.C, {
                                                            className: L.mobileIcon,
                                                            image: _,
                                                            group: "mobile",
                                                            groupImage: _,
                                                            width: 162,
                                                            height: 48
                                                        })
                                                    }), (0, a.jsx)("span", {
                                                        role: "button",
                                                        tabIndex: 0,
                                                        onClick: () => {
                                                            window.open(d.W1.asLink(B), B.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "google play"
                                                            })
                                                        },
                                                        onKeyDown: e => {
                                                            ("Enter" === e.key || " " === e.key) && (window.open(d.W1.asLink(B), B.target || "_blank"), P.logClickEvent({
                                                                click_type: "button",
                                                                placement: "body",
                                                                click_value: "google play"
                                                            }))
                                                        },
                                                        children: (0, a.jsx)(i.C, {
                                                            className: L.mobileIcon,
                                                            image: S,
                                                            group: "mobile",
                                                            groupImage: S,
                                                            width: 162,
                                                            height: 48
                                                        })
                                                    })]
                                                })
                                            }), (0, a.jsx)("div", {
                                                className: L.qaLogoImg,
                                                children: (0, a.jsx)(i.C, {
                                                    image: N,
                                                    width: 158,
                                                    height: 158,
                                                    "data-testid": "qr-code-picture"
                                                })
                                            })]
                                        })]
                                    })
                                }), (0, a.jsxs)(s.Z, {
                                    className: L.ctaImgContainer,
                                    children: [o && (0, a.jsx)("div", {
                                        id: "leftMobileContainer",
                                        "data-speed": "1",
                                        className: L.leftMobileImg,
                                        children: (0, a.jsx)(i.C, {
                                            className: c()(L.ctaImg),
                                            image: o,
                                            width: 655,
                                            height: 899
                                        })
                                    }), u && (0, a.jsx)("div", {
                                        id: "rightMobileContainer",
                                        className: L.rightMobileImg,
                                        children: (0, a.jsx)(i.C, {
                                            className: c()(L.ctaImg),
                                            image: u,
                                            width: 727,
                                            height: 976
                                        })
                                    })]
                                })]
                            })
                        })
                    })
                })
            }
        },
        56402: function(e, t, l) {
            "use strict";
            l.d(t, {
                BlogPostCarouselInternal: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(7999),
                i = l(9772),
                s = l.n(i),
                r = l(18087),
                d = l(2265),
                o = l(93939),
                c = l(27308),
                m = l(77183);
            let x = {
                    b2c: "blogs",
                    b2b: "business-blogs",
                    newsroom: "newsroom"
                },
                u = e => {
                    let {
                        index: t,
                        title: l,
                        sub_title: i,
                        items: u
                    } = e, p = (0, r.useTranslations)(), h = (0, d.useMemo)(() => null == u ? void 0 : u.map(e => {
                        var t;
                        return null !== (t = e.blog_post.slug) && void 0 !== t ? t : ""
                    }), [u]), [g, f] = (0, d.useState)(!1), [b, v] = (0, d.useState)([]);
                    return (0, d.useEffect)(() => {
                        let e = async () => {
                            let e = (0, c.eI)();
                            v((await e.getByUIDs("new_blog_post", h)).map(e => ({
                                image: e.data.hero_image,
                                title: e.data.title,
                                description: e.data.description,
                                link: "/".concat(x[e.data.blog_type], "/").concat(e.slug)
                            })))
                        };
                        0 === b.length && (f(!0), e(), f(!1))
                    }, [b]), g ? null : (0, a.jsxs)(o.eT, {
                        "data-testid": "blogPostCarousel",
                        "data-slice-index": t,
                        className: "snap-container w-full !px-0 md:!px-[64px]",
                        children: [(0, a.jsxs)(n.Z, {
                            className: "sm:text-left md:text-center px-4 md:px-0",
                            children: [c.W1.isFilled.richText(l) ? (0, a.jsx)("div", {
                                className: "headingL md:headingXL text-SnapDarkBlue",
                                "data-testid": "blog-post-carousel-title",
                                children: (0, a.jsx)(c.g1, {
                                    field: l,
                                    type: "generic"
                                })
                            }) : null, c.W1.isFilled.richText(i) ? (0, a.jsx)("div", {
                                className: "bodyFont md:headingM text-SnapGrey500",
                                "data-testid": "blog-post-carousel-sub-title",
                                children: (0, a.jsx)(c.g1, {
                                    field: i,
                                    type: "generic"
                                })
                            }) : null]
                        }), b && (null == b ? void 0 : b.length) > 0 ? (0, a.jsx)(o.am, {
                            className: "!pt-[32px] md:!pt-[64px] !flex !justify-center",
                            children: b.map((e, t) => {
                                var l, i;
                                return (0, a.jsxs)(o.d$, {
                                    index: t,
                                    className: s()("min-w-[291px] md:max-w-[416px]"),
                                    children: [(0, a.jsx)(n.Z, {
                                        className: "overflow-hidden relative w-full",
                                        children: (0, a.jsx)(c.Cx, {
                                            "data-testid": "image",
                                            image: e.image,
                                            width: (null === (l = e.image.dimensions) || void 0 === l ? void 0 : l.width) || 400,
                                            height: (null === (i = e.image.dimensions) || void 0 === i ? void 0 : i.height) || 260,
                                            fallbackImage: "/assets/cms/temp_placeholder.jpg",
                                            fallbackAlt: "blog_image",
                                            className: "md:w-[400px] md:h-[260px]"
                                        })
                                    }), (0, a.jsxs)(n.Z, {
                                        className: "mt-[32px]",
                                        children: [c.W1.isFilled.keyText(e.title) && (0, a.jsx)("div", {
                                            className: "headingMHeavy SnapGrey500",
                                            children: (0, a.jsx)("span", {
                                                children: e.title
                                            })
                                        }), c.W1.isFilled.keyText(e.description) && (0, a.jsx)("div", {
                                            className: "mt-[10px] secondaryFont SnapGrey500",
                                            children: (0, a.jsx)("span", {
                                                children: e.description
                                            })
                                        }), e.link && (0, a.jsx)(m.rU, {
                                            href: e.link,
                                            className: "mt-[16px] secondaryFont",
                                            children: p("shared.more_label")
                                        })]
                                    })]
                                }, t)
                            })
                        }) : null]
                    })
                }
        },
        71026: function(e, t, l) {
            "use strict";
            l.d(t, {
                CallToActionInternal: function() {
                    return h
                }
            });
            var a = l(57437),
                n = l(71141),
                i = l(93939),
                s = l(52933),
                r = l(27308),
                d = l(7999),
                o = l(70541),
                c = l(9772),
                m = l.n(c);
            let x = (e, t) => {
                    let l = u(t);
                    return l[e] || l["default-slice"]
                },
                u = e => {
                    let {
                        isCtaShowImage: t,
                        display_qr_on_left: l,
                        bg_color: a,
                        header_text_color: n
                    } = e;
                    return {
                        "default-slice": {
                            main: "overflow-hidden",
                            wrapper: "snap-container-no-pad rounded-[4px] overflow-hidden ".concat((0, o.dF)(a).backgroundColorClass),
                            container: "lg:flex items-center snap-row",
                            imageWrapper: t ? "flex flex-col py-3 pl-4 pr-4 md:pl-10 md:pr-6 lg:w-1/2 justify-center ".concat((0, o.dF)(a).backgroundColorClass) : "lg:w-full text-center items-center flex flex-col justify-center pl-12 pr-12 py-10",
                            title: "".concat((0, o.uu)(n).textColorClass, " [&>*]:headingL"),
                            ctaButtonContainer: "flex flex-col md:flex-row md:mt-3",
                            ctaButton: "mb-3 lg:mb-0",
                            ctaImgContainer: "lg:w-1/2 sm:w-full lg:order-last px-0",
                            ctaImg: "block w-full h-auto"
                        },
                        callToActionWithRoundImg: {
                            main: "overflow-hidden",
                            wrapper: "snap-container-no-pad rounded-[4px] overflow-hidden ".concat((0, o.dF)(a).backgroundColorClass, " md:bg-transparent"),
                            container: "lg:flex lg:relative lg:h-[398px] lg:items-end sm:grid",
                            imageWrapper: t ? "flex flex-col py-3 pl-4 pr-4 md:pl-10 md:pr-6 lg:w-1/2 ".concat((0, o.dF)(a).backgroundColorClass, " \n        ").concat(l ? "lg:w-3/5 py-7 lg:flex-row items-center justify-start" : "lg:w-full py-7") : "lg:w-full text-center items-center flex flex-col justify-center pl-12 pr-12 py-10",
                            qrLeftImageWrapper: "hidden mr-5 md:inline [&>img]:rounded-lg",
                            qrLeftContent: "lg:w-3/5",
                            title: "".concat((0, o.uu)(n).textColorClass, " [&>*]:headingL"),
                            ctaButton: "lg:mr-5 mb-3 lg:mb-0",
                            ctaImgContainer: "lg:w-1/2 lg:w-2/5 lg:absolute lg:bottom-0 lg:right-0 sm:text-center sm:w-full lg:order-last px-0",
                            ctaImg: "block w-full h-auto"
                        },
                        newHomepageDesign: {
                            main: "overflow-hidden md:rounded-b-[40px] ".concat((0, o.dF)(a).backgroundColorClass),
                            wrapper: "snap-container-no-pad rounded-[4px] overflow-hidden",
                            container: "lg:flex",
                            imageWrapper: t ? "flex flex-col py-3 pl-4 pr-4 md:pl-10 md:pr-6 lg:w-1/2 ".concat((0, o.dF)(a).backgroundColorClass) : "lg:w-full text-center items-center flex flex-col justify-center pl-12 pr-12 py-10",
                            title: "".concat((0, o.uu)(n).textColorClass, " text-center lg:text-left [&>*]:smallHeadlineRegularH2_mktg [&>*]:md:largeHeadlineRegularH2_mktg  mb-10 block"),
                            ctaButton: "lg:mr-5 mb-3 lg:mb-0",
                            ctaImgContainer: "lg:w-1/2 sm:w-full lg:order-last px-0",
                            ctaImg: "block w-full h-auto"
                        }
                    }
                };
            var p = l(2669);

            function h(e) {
                let {
                    index: t,
                    variation: l,
                    text: c,
                    cta_image: u,
                    cta_image_thumbnail_mobile: h,
                    cta_show_image: g,
                    bg_color: f,
                    header_text_color: b,
                    subheader_text: v,
                    subheader_text_color: j,
                    promote_mobile_app: y,
                    promote_mobile_title: w,
                    qr_logo: C,
                    display_qr_on_left: N,
                    apple_store_logo: _,
                    apple_store_logo_thumbnail_mobile: k,
                    apple_store_link: S,
                    google_store_logo: B,
                    google_store_logo_thumbnail_mobile: I,
                    google_store_link: T,
                    promotion_card_background_color: W,
                    text_and_cta_alignment: M,
                    items: L
                } = e, D = !1 != g, {
                    tracking: H
                } = (0, n.E)(), F = x(l, {
                    isCtaShowImage: D,
                    display_qr_on_left: N,
                    bg_color: f,
                    header_text_color: b
                }), R = "center" === M ? "text-center justify-center" : "right" === M ? "text-right md:justify-end" : "text-left md:items-start";
                return (0, a.jsx)("div", {
                    "data-testid": "call-to-action",
                    "data-variation": l,
                    "data-slice-index": t,
                    className: F.main,
                    children: (0, a.jsx)(i.eT, {
                        className: F.wrapper,
                        children: (0, a.jsxs)(d.Z, {
                            className: F.container,
                            children: [(0, a.jsxs)(d.Z, {
                                className: m()(F.imageWrapper),
                                children: ["callToActionWithRoundImg" === l && N && (0, a.jsx)("div", {
                                    className: F.qrLeftImageWrapper,
                                    "data-testid": "qr-code-picture-left",
                                    children: (0, a.jsx)(s.C, {
                                        image: C,
                                        width: 158,
                                        height: 158
                                    })
                                }), (0, a.jsxs)("div", {
                                    className: F.qrLeftContent,
                                    children: [(0, a.jsxs)(d.Z, {
                                        className: m()("mb-2 mt-4"),
                                        children: [(0, a.jsx)("span", {
                                            "data-testid": "call-to-action-title",
                                            className: m()(F.title, R),
                                            children: (0, a.jsx)(r.g1, {
                                                field: c,
                                                type: "heading1-variant"
                                            })
                                        }), v && (0, a.jsx)("span", {
                                            "data-testid": "call-to-action-sub-title",
                                            className: m()("".concat((0, o.uu)(j).textColorClass), "xl:headingM"),
                                            children: v
                                        })]
                                    }), "default-slice" === l && (0, a.jsx)(d.Z, {
                                        className: m()(F.ctaButtonContainer, R),
                                        children: L && L.map((e, t) => (0, a.jsx)(d.Z, {
                                            "data-testid": "call-to-action-button",
                                            children: (0, a.jsx)(r.wz, {
                                                label: e.button_label,
                                                link: e.button_link,
                                                inverseMode: e.button_inverted_variant,
                                                variant: e.button_variant,
                                                actionType: e.action,
                                                showButton: e.show_button,
                                                fullWidth: !0,
                                                onClick: () => {
                                                    H.logClickEvent({
                                                        click_type: "cta",
                                                        placement: "body",
                                                        click_value: e.button_label
                                                    })
                                                }
                                            })
                                        }, t))
                                    }), (y || "callToActionWithRoundImg" === l) && (0, a.jsx)(i.DR, {
                                        variation: l,
                                        promotion_card_background_color: (0, o.dF)(W).backgroundColorClass,
                                        promote_mobile_title: w,
                                        qr_logo: C,
                                        display_qr_on_left: N,
                                        apple_store_logo: _,
                                        apple_store_logo_thumbnail_mobile: k,
                                        apple_store_link: null == S ? void 0 : S.url,
                                        google_store_logo: B,
                                        google_store_logo_thumbnail_mobile: I,
                                        google_store_link: null == T ? void 0 : T.url,
                                        classes: "forCallToAction"
                                    })]
                                })]
                            }), (0, a.jsx)(d.Z, {
                                className: F.ctaImgContainer,
                                children: (0, a.jsxs)(p.RenderIf, {
                                    condition: D,
                                    children: [(0, a.jsx)(s.C, {
                                        className: m()("md:hidden", F.ctaImg),
                                        image: u,
                                        group: "mobile",
                                        groupImage: h,
                                        width: 640,
                                        height: 288
                                    }), (0, a.jsx)(s.C, {
                                        className: m()("hidden md:block", F.ctaImg),
                                        image: u,
                                        width: 640,
                                        height: 288
                                    })]
                                })
                            })]
                        })
                    })
                })
            }
        },
        44234: function(e, t, l) {
            "use strict";
            l.d(t, {
                CallToActionWithInputInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(53738),
                i = l(2669),
                s = l(27308),
                r = l(9772),
                d = l.n(r),
                o = l(77183),
                c = l(52933),
                m = l(63941),
                x = l(54950),
                u = l.n(x);

            function p(e) {
                let {
                    index: t,
                    header: l,
                    image: r,
                    image_thumbnail_mobile: x,
                    subheader: p,
                    show_submit_button: h,
                    submit_button_text: g
                } = e, {
                    industry: f
                } = (0, n.h7)(), b = (0, o.tv)();
                return (0, a.jsx)("section", {
                    "data-testid": "call-to-action-with-input",
                    "data-slice-index": t,
                    className: "my-14",
                    children: (0, a.jsx)("div", {
                        className: "snap-container-no-pad bg-SnapSand",
                        children: (0, a.jsxs)("div", {
                            className: "snap-row",
                            children: [(0, a.jsx)("div", {
                                className: d()(u().cardText, "w-full", "lg:w-1/2", "text-SnapDarkBlue", "flex", "px-2"),
                                children: (0, a.jsxs)("div", {
                                    className: "self-center py-6 px-2 md:pl-5 md:ml-5 ".concat(h ? "w-full" : ""),
                                    "data-testid": "location-input-container",
                                    children: [p && (0, a.jsx)("span", {
                                        className: "block uppercase mb-3",
                                        children: p
                                    }), (0, a.jsx)("div", {
                                        className: "mb-8",
                                        children: (0, a.jsx)(s.g1, {
                                            field: l
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: d()(u().locationInput, "md:mr-10"),
                                        children: (0, a.jsx)(m.D6, {
                                            variant: "invert",
                                            onSelected: e => {
                                                e && (null == e ? void 0 : e.zipCode) && (null == e ? void 0 : e.city) && (null == e ? void 0 : e.state) && f && (null == b || b.push("/find-stores?zipCode=".concat(e.zipCode, "&city=").concat(encodeURIComponent(e.city), "&state=").concat(encodeURIComponent(e.state), "&industry=").concat(f)))
                                            },
                                            buttonProps: {
                                                showButton: h,
                                                buttonText: g
                                            }
                                        })
                                    })]
                                })
                            }), (0, a.jsxs)("div", {
                                className: d()("lg:w-1/2", "order-first", "lg:order-last", "p-0"),
                                children: [(0, a.jsx)(i.RenderIf, {
                                    condition: r || x,
                                    children: (0, a.jsx)(c.C, {
                                        "data-testid": "image-thumbnail-mobile",
                                        className: "md:hidden",
                                        image: r,
                                        group: "mobile",
                                        groupImage: x,
                                        width: 750,
                                        height: 550
                                    })
                                }), (0, a.jsx)(i.RenderIf, {
                                    condition: r,
                                    children: (0, a.jsx)(c.C, {
                                        "data-testid": "image-desktop",
                                        image: r,
                                        width: 1934,
                                        height: 1072,
                                        className: "hidden md:block"
                                    })
                                })]
                            })]
                        })
                    })
                })
            }
        },
        31403: function(e, t, l) {
            "use strict";
            l.d(t, {
                CategoryListInternal: function() {
                    return h
                }
            });
            var a = l(57437),
                n = l(50360),
                i = l(70541);
            let s = (e, t) => {
                    let l = r(t);
                    return l[e] || l.default
                },
                r = e => {
                    var t, l, a, n, s, r, d, o, c, m;
                    let {
                        heading_text_color: x,
                        sub_heading_color: u,
                        category_section_heading_color: p,
                        category_background_color: h,
                        category_label_color: g
                    } = e;
                    return {
                        default: {
                            imageWrapper: "text-center",
                            categoryListContent: "flex flex-col justify-center items-center mx-auto gap-12 mt-8 w-11/12 lg:w-7/12",
                            headingDiv: "".concat(null !== (t = (0, i.uu)(x).textColorClass) && void 0 !== t ? t : "text-SnapDarkBlue", " smallHeadlineMediumH1_mktg md:largeHeadlineRegularH2_mktg text-center"),
                            subHeadingDiv: "".concat(null !== (l = (0, i.uu)(u).textColorClass) && void 0 !== l ? l : "text-SnapDarkBlue", " smallBodyRegularL_mktg [&>*]:md:largeBodyRegularM_mktg text-center"),
                            categorySectionHeading: "".concat(null !== (a = (0, i.uu)(p).textColorClass) && void 0 !== a ? a : "text-SnapNeutral950", " smallHeadlineMediumH6_mktg text-left mb-6"),
                            categoryListParentDiv: "flex",
                            categoryListInnerDiv: "flex gap-3 self-stretch flex-wrap place-self-center place-items-start mx-auto md:justify-center md:items-center md:content-center",
                            categoryListCard: "".concat(null !== (n = (0, i.dF)(h).backgroundColorClass) && void 0 !== n ? n : "bg-SnapNeutral200", " ").concat(null !== (s = (0, i.uu)(g).textColorClass) && void 0 !== s ? s : "text-SnapNeutral950", " inline-flex rounded-full gap-3 px-4 sm:px-5 md:px-7 align-items-center align-middle"),
                            categoryLabel: "smallHeadlineRegularH6_mktg md:largeHeadlineRegularH6_mktg flex justify-center items-center align-middle content-center pt-4"
                        },
                        powerYourBusinessWithSnap: {
                            categoryListSliceContainer: "md:rounded-[40px] px-0 md:px-5 py-[3rem] lg:py-[6.75rem]",
                            categoryListContent: "flex flex-col justify-center items-center mx-auto gap-12 w-11/12 lg:w-[61rem] mt-0",
                            titleAndDescriptionSection: "flex flex-col items-center",
                            headingDiv: "".concat(null !== (r = (0, i.uu)(x).textColorClass) && void 0 !== r ? r : "text-SnapDarkBlue", " smallHeadlineMediumH1_mktg md:largeHeadlineRegularH2_mktg lg:w-7/12 [&>*]:text-left [&>*]:md:text-center [&>*]:pr-10 md:[&>*]:pr-0"),
                            subHeadingDiv: "".concat(null !== (d = (0, i.uu)(u).textColorClass) && void 0 !== d ? d : "text-SnapDarkBlue", " smallBodyRegularM_mktg [&>*]:md:largeBodyRegularM_mktg lg:w-8/12  [&>*]:text-left [&>*]:md:text-center"),
                            categoryListParentDiv: "flex flex-row lg:flex-wrap gap-x-4 gap-y-14",
                            categoryListCard: "".concat(null !== (o = (0, i.uu)(g).textColorClass) && void 0 !== o ? o : "text-SnapNeutral950", " ").concat(null !== (c = (0, i.dF)(h).backgroundColorClass) && void 0 !== c ? c : "bg-SnapNeutral200", " flex flex-col inline-flex rounded-[20px] border-4 border-").concat(null !== (m = (0, i.dF)(h).backgroundColorClass) && void 0 !== m ? m : "bg-SnapNeutral200", " align-items-center align-middle"),
                            imageWrapper: "relative w-[174px] h-[132px] bg-SnapWhite rounded-[20px]",
                            imageClass: "absolute bottom-[10%] left-1/2 transform -translate-x-1/2 inset-auto",
                            categoryLabel: "smallHeadlineRegularH6_mktg md:largeHeadlineRegularH6_mktg flex justify-center items-center align-middle content-center [&>*]:m-0 [&>*]:py-4"
                        }
                    }
                };
            var d = l(9772),
                o = l.n(d),
                c = l(4967),
                m = l(27308),
                x = l(52933),
                u = l(93939),
                p = l(89097);

            function h(e) {
                var t, l, i;
                let {
                    heading: r,
                    heading_text_color: d,
                    sub_heading: h,
                    sub_heading_mobile: g,
                    sub_heading_color: f,
                    background_color: b,
                    top_background_color: v,
                    bottom_background_color: j,
                    categories_image: y,
                    categories_image_thumbnail_mobile: w,
                    category_section_heading: C,
                    category_section_heading_color: N,
                    categories: _,
                    category_background_color: k,
                    category_label_color: S,
                    variation: B,
                    index: I
                } = e, T = s(B, {
                    heading_text_color: d,
                    sub_heading_color: f,
                    category_section_heading_color: N,
                    category_background_color: k,
                    category_label_color: S
                }), W = null !== (t = (0, n.bu)(v)) && void 0 !== t ? t : c.colors.SnapWhite, M = null !== (l = (0, n.bu)(j)) && void 0 !== l ? l : c.colors.SnapWhite;
                return (0, a.jsx)("div", {
                    "data-testid": "category-list-slice-container",
                    "data-slice-index": I,
                    style: "powerYourBusinessWithSnap" === B ? {
                        background: "linear-gradient(to bottom, ".concat(W, " 50%, ").concat(M, " 50%)")
                    } : void 0,
                    children: (0, a.jsx)(u.eT, {
                        "data-testid": "category-list-slice",
                        "data-slice-index": I,
                        className: o()("powerYourBusinessWithSnap" === B && T.categoryListSliceContainer, null !== (i = (0, n.dF)(b).backgroundColorClass) && void 0 !== i ? i : "bg-SnapWhite"),
                        children: (0, a.jsxs)("div", {
                            children: ["default" == B && (0, a.jsx)("div", {
                                className: o()(T.imageWrapper, "hidden md:block"),
                                children: (0, a.jsx)(x.C, {
                                    image: y,
                                    width: 418,
                                    height: 84,
                                    "data-testid": "categories-image"
                                })
                            }), (0, a.jsxs)("div", {
                                className: T.categoryListContent,
                                children: [(0, a.jsxs)("div", {
                                    className: T.titleAndDescriptionSection,
                                    children: [(0, a.jsx)("div", {
                                        className: T.headingDiv,
                                        "data-testid": "categories-slice-heading",
                                        children: (0, a.jsx)(m.g1, {
                                            field: r
                                        })
                                    }), (0, a.jsxs)("div", {
                                        className: T.subHeadingDiv,
                                        "data-testid": "categories-slice-sub-heading",
                                        children: ["default" === B && (0, a.jsxs)(a.Fragment, {
                                            children: [(0, a.jsx)("div", {
                                                className: "block md:hidden",
                                                children: (0, a.jsx)(m.g1, {
                                                    field: g
                                                })
                                            }), (0, a.jsx)("div", {
                                                className: "hidden md:block",
                                                children: (0, a.jsx)(m.g1, {
                                                    field: h
                                                })
                                            })]
                                        }), "powerYourBusinessWithSnap" === B && (0, a.jsx)(m.g1, {
                                            field: h
                                        })]
                                    })]
                                }), "powerYourBusinessWithSnap" !== B && (0, a.jsx)("div", {
                                    className: "block md:hidden",
                                    children: (0, a.jsx)(x.C, {
                                        image: y,
                                        group: "mobile",
                                        groupImage: w,
                                        width: 450,
                                        height: 144,
                                        "data-testid": "categories-image-mobile"
                                    })
                                }), "powerYourBusinessWithSnap" !== B && (0, a.jsxs)("div", {
                                    children: [(0, a.jsx)("div", {
                                        className: o()(T.categorySectionHeading, "block md:hidden"),
                                        "data-testid": "category-section-heading-mobile",
                                        children: (0, a.jsx)(m.g1, {
                                            field: C
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: T.categoryListParentDiv,
                                        children: (0, a.jsx)("div", {
                                            className: T.categoryListInnerDiv,
                                            children: _.map((e, t) => (0, a.jsx)(p.M, {
                                                link: null == e ? void 0 : e.category_link,
                                                "data-testid": "category-card-".concat(t),
                                                children: (0, a.jsxs)("div", {
                                                    className: T.categoryListCard,
                                                    children: [(0, a.jsx)(x.C, {
                                                        image: null == e ? void 0 : e.category_icon,
                                                        width: 20,
                                                        height: 20,
                                                        "data-testid": "category-card-icon-".concat(t),
                                                        useIntrinsicSize: !0
                                                    }), (0, a.jsx)("div", {
                                                        "data-testid": "category-card-label-".concat(t),
                                                        children: (0, a.jsx)(m.g1, {
                                                            field: null == e ? void 0 : e.category_label,
                                                            options: {
                                                                className: T.categoryLabel
                                                            }
                                                        })
                                                    })]
                                                })
                                            }, t))
                                        })
                                    })]
                                }), "powerYourBusinessWithSnap" === B && (0, a.jsx)("div", {
                                    className: T.categoryListParentDiv,
                                    children: _.map((e, t) => {
                                        let l = m.W1.isFilled.link(null == e ? void 0 : e.category_link),
                                            n = (0, a.jsxs)("div", {
                                                className: o()(T.categoryListCard, l ? "cursor-pointer" : "cursor-default"),
                                                children: [(0, a.jsx)("div", {
                                                    className: T.imageWrapper,
                                                    children: (0, a.jsx)(x.C, {
                                                        image: null == e ? void 0 : e.category_icon,
                                                        width: 20,
                                                        height: 20,
                                                        "data-testid": "category-card-icon-".concat(t),
                                                        useIntrinsicSize: !0,
                                                        className: o()(T.imageClass)
                                                    })
                                                }), (0, a.jsx)("div", {
                                                    className: T.categoryLabel,
                                                    "data-testid": "category-card-label-".concat(t),
                                                    children: (0, a.jsx)(m.g1, {
                                                        field: null == e ? void 0 : e.category_label
                                                    })
                                                })]
                                            }, t);
                                        return l ? (0, a.jsx)(p.M, {
                                            link: e.category_link,
                                            "data-testid": "category-card-".concat(t),
                                            children: n
                                        }, t) : (0, a.jsx)("div", {
                                            "data-testid": "category-card-".concat(t),
                                            children: n
                                        }, t)
                                    })
                                })]
                            })]
                        })
                    })
                })
            }
        },
        7618: function(e, t, l) {
            "use strict";
            l.d(t, {
                CategoryTagsCardListInternal: function() {
                    return g
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(49582),
                s = l(2265),
                r = l(66098),
                d = l(2669),
                o = l(9772),
                c = l.n(o),
                m = l(70541);
            let x = function(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        l = u(t);
                    return l[e] || l.default
                },
                u = function() {
                    var e;
                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        {
                            background_color: l
                        } = t;
                    return {
                        default: {
                            mainSliceContainer: "py-4 md:py-1 md:rounded-[25px] ".concat(null !== (e = (0, m.dF)(l).backgroundColorClass) && void 0 !== e ? e : "bg-SnapNeutral50"),
                            innerSliceContainer: "snap-container my-10 md:my-20",
                            categoryTagsCardOuterHeadingDiv: "flex flex-col w-full md:w-[750px] text-SnapDarkBlue [&>*]:pb-4 [&>*]:smallHeadlineMediumH1_mktg [&>*]:md:largeHeadlineRegularH2_mktg",
                            categoryTagsCardOuterSubheadingDiv: "mb-0 py-6 px-8 md:px-0 w-full md:w-[690px] rounded-2xl md:rounded-none bg-SnapWhite md:bg-transparent largeBodyMediumM_mktg",
                            categoryTagCardSectionMobile: "block md:hidden flex items-stretch grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] md:gap-6 pt-6 pb-20",
                            categoryTagCardSectionDesktop: "hidden md:block hidden md:flex items-stretch grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] md:gap-6 pt-10 pb-10",
                            categoryTagsImageContainer: "flex flex-col justify-between overflow-hidden w-auto object-contain",
                            categoryTagsSection: "flex flex-wrap gap-1 md:pt-4 p-[0.5rem] md:p-[1.4rem] h-fit md:h-auto",
                            categoryTagsGrayCard: "px-[16px] py-[4px] bg-SnapNeutral100 rounded-full largeHeadlineRegularH6_mktg",
                            categoryTagsCardsItemContainer: "border-4 border-SnapNeutral100 md:w-full h-[204px] md:h-auto rounded-2xl flex flex-row-reverse md:flex-col text-left items-left shrink",
                            categoryTagsCardStickyItemContainer: "card-slice-item sticky top-[5rem] lg:top-[8rem]"
                        }
                    }
                };
            var p = l(52933);
            let h = e => {
                let {
                    index: t,
                    cards: l
                } = e, {
                    image_desktop: n,
                    image_mobile: i,
                    tags: s = ""
                } = l || {}, r = x("default"), o = null == s ? void 0 : s.split(",");
                return (0, a.jsxs)("div", {
                    "data-testid": "categoryCardsItem",
                    className: c()(r.categoryTagsCardsItemContainer, "bg-SnapWhite"),
                    children: [(0, a.jsxs)("div", {
                        className: r.categoryTagsImageContainer,
                        children: [(0, a.jsx)(d.RenderIf, {
                            condition: n,
                            children: (0, a.jsx)(p.C, {
                                image: n,
                                width: 560,
                                height: 440,
                                fallbackAlt: "Categoty tags card image",
                                className: c()("hidden md:inline h-full md:w-full object-contain")
                            })
                        }), (0, a.jsx)(d.RenderIf, {
                            condition: i,
                            children: (0, a.jsx)(p.C, {
                                image: i,
                                width: 340,
                                height: 380,
                                fallbackAlt: "Categoty-tags card image",
                                className: c()("inline md:hidden h-full md:w-full object-contain")
                            })
                        })]
                    }), (0, a.jsx)(d.RenderIf, {
                        condition: o && o.length > 0,
                        children: (0, a.jsx)("div", {
                            className: r.categoryTagsSection,
                            children: o.map(e => (0, a.jsx)("span", {
                                className: r.categoryTagsGrayCard,
                                children: e
                            }, e))
                        })
                    })]
                })
            };

            function g(e) {
                let {
                    title: t,
                    cards: l,
                    description: o,
                    background_color: m,
                    variation: u
                } = e, p = x(u, {
                    background_color: m
                });
                i.ZP.registerPlugin(r.ScrollTrigger);
                let g = (0, s.useRef)(null);
                return (0, s.useLayoutEffect)(() => {
                    var e;
                    let t = Array.from((null === (e = g.current) || void 0 === e ? void 0 : e.querySelectorAll(".card-slice-item")) || []);
                    t.length && t.forEach((e, t) => {
                        let l = 20 * t;
                        i.ZP.fromTo(e, {
                            scale: 1,
                            y: l
                        }, {
                            scale: .9 + .03 * t,
                            y: l - 10,
                            duration: 1,
                            ease: "power2.inOut",
                            scrollTrigger: {
                                trigger: e,
                                start: "top center",
                                end: "bottom top",
                                scrub: .5
                            }
                        })
                    })
                }, []), (0, a.jsx)("div", {
                    "data-testid": "categoty-tags-cards-slice",
                    className: p.mainSliceContainer,
                    ref: g,
                    children: (0, a.jsxs)("div", {
                        className: p.innerSliceContainer,
                        children: [(0, a.jsx)(d.RenderIf, {
                            condition: n.W1.isFilled.richText(t),
                            children: (0, a.jsx)("div", {
                                className: p.categoryTagsCardOuterHeadingDiv,
                                "data-testid": "categoty-tags-card-heading",
                                children: (0, a.jsx)(n.g1, {
                                    field: t,
                                    type: "rich-text"
                                })
                            })
                        }), (0, a.jsx)(d.RenderIf, {
                            condition: (null == l ? void 0 : l.length) > 0,
                            children: (0, a.jsx)("section", {
                                className: c()(p.categoryTagCardSectionMobile),
                                children: l.map((e, t) => (0, a.jsx)("div", {
                                    className: c()(p.categoryTagsCardStickyItemContainer, "card-index-".concat(t + 1)),
                                    children: (0, a.jsx)(h, {
                                        index: t,
                                        cards: e
                                    }, t)
                                }, t))
                            })
                        }), (0, a.jsx)(d.RenderIf, {
                            condition: (null == l ? void 0 : l.length) > 0,
                            children: (0, a.jsx)("section", {
                                className: c()(p.categoryTagCardSectionDesktop),
                                children: l.map((e, t) => (0, a.jsx)(h, {
                                    index: t,
                                    cards: e
                                }, t))
                            })
                        }), (0, a.jsx)(d.RenderIf, {
                            condition: o,
                            children: (0, a.jsx)("p", {
                                className: p.categoryTagsCardOuterSubheadingDiv,
                                "data-testid": "feature-card-subheading",
                                children: o
                            })
                        })]
                    })
                })
            }
        },
        77783: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                CenteredCta: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(93939),
                s = l(53738),
                r = l(28549),
                d = l(16557),
                o = l(2669),
                c = l(9772),
                m = l.n(c),
                x = l(2265);

            function u(e) {
                var t;
                let {
                    index: l,
                    slice: {
                        primary: c
                    }
                } = e, {
                    states: u
                } = (0, s.gz)(), [p, h] = (0, x.useState)(null == c ? void 0 : c.select_state), g = null == c ? void 0 : null === (t = c.loan_states) || void 0 === t ? void 0 : t.split(";"), [f, b] = (0, x.useState)(null == c ? void 0 : c.button_link), v = e => {
                    b(g ? -1 !== g.indexOf(e) ? null == c ? void 0 : c.button_link : null == c ? void 0 : c.button_secondary_link : null == c ? void 0 : c.button_link)
                };
                return (0, a.jsx)(i.eT, {
                    "data-testid": "centered-cta-slice-wrapper",
                    "data-slice-index": l,
                    children: (0, a.jsx)("div", {
                        "data-testid": "centered-cta-wrapper",
                        className: "row text-center bg-SnapLightBlue my-0 mx-auto",
                        children: (0, a.jsxs)("div", {
                            className: "col",
                            children: [(0, a.jsx)("h2", {
                                className: "mb-6",
                                children: n.W1.asText(null == c ? void 0 : c.title)
                            }), (0, a.jsx)("h4", {
                                className: "mb-6",
                                children: n.W1.asText(null == c ? void 0 : c.description)
                            }), (null == c ? void 0 : c.show_states) && (0, a.jsx)("div", {
                                className: m()("mb-6", "state-select"),
                                children: (0, a.jsx)(r.Z, {
                                    className: m()("w-full", "w-25"),
                                    children: (0, a.jsx)(o.Select, {
                                        "data-testid": "centered-cta-select",
                                        value: p,
                                        renderValue: e => "" === e ? null == c ? void 0 : c.select_state : e,
                                        noLabel: !0,
                                        MenuProps: {
                                            PaperProps: {
                                                sx: {
                                                    maxHeight: "45%"
                                                }
                                            }
                                        },
                                        options: u.map(e => ({
                                            value: e.name,
                                            title: e.name
                                        })),
                                        sx: {
                                            "& .MuiInputBase-input": {
                                                padding: "16px !important"
                                            }
                                        },
                                        children: u.map((e, t) => (0, a.jsx)(d.Z, {
                                            onClick: () => {
                                                h(e.name), v(e.name)
                                            },
                                            children: e.name
                                        }, t))
                                    })
                                })
                            }), (0, a.jsx)(n.wz, {
                                label: null == c ? void 0 : c.button_label,
                                "data-testid": "state-button",
                                link: f,
                                className: "flex md:inline-block flex-col",
                                showButton: !0
                            })]
                        })
                    })
                })
            }
            t.default = u
        },
        81749: function(e, t, l) {
            "use strict";
            l.d(t, {
                ChannelsBlockInternal: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(29637),
                i = l(93541),
                s = l(4967),
                r = l(9772),
                d = l.n(r),
                o = l(27308),
                c = l(93939),
                m = l(52933);
            let x = e => {
                let {
                    items: t,
                    items_per_row_desktop: l,
                    items_per_row_mobile: r,
                    icon_alignment: x,
                    bg_color: u,
                    header_title: p,
                    variation: h
                } = e, g = l || 2, f = r || 1;
                return (0, a.jsx)("div", {
                    "data-variation": h,
                    className: d()("py-4", "md:py-1", "mt-0 md:mt-auto", (0, n.Lq)(u).backgroundColorClass),
                    children: (0, a.jsxs)(c.eT, {
                        "data-testid": "channelsBlockContainer",
                        className: d()("snap-container", "lg:my-8"),
                        children: [i.W1.isFilled.richText(p) && (0, a.jsx)("div", {
                            className: d()("flex justify-center items-center pb-8 md:pb-16 text-SnapDarkBlue gap-7 flex-col"),
                            "data-testid": "channelsBlockContainer-title",
                            children: (0, a.jsx)(o.g1, {
                                field: p,
                                options: {
                                    className: "headingL md:headingXL"
                                }
                            })
                        }), (0, a.jsx)("section", {
                            className: "row md:flex-wrap",
                            "data-itemsperrowmobile": f,
                            "data-itemsperrowdesktop": g,
                            children: null == t ? void 0 : t.map((e, t) => {
                                let l = e.add_padding ? "p-10 md:pt-0" : "pt-8 md:pt-0";
                                return (0, a.jsxs)("div", {
                                    "data-testid": "channelsBlockItem",
                                    className: d()(l, "".concat(1 == f ? "w-full" : "w-1/2"), "md:w-1/".concat(g), null != x && "flex flex-col text-".concat(x, " items-").concat(x), "shrink"),
                                    children: [(null == e ? void 0 : e.icon) && (0, a.jsx)("div", {
                                        className: "pb-4",
                                        children: (0, a.jsx)(m.C, {
                                            image: null == e ? void 0 : e.icon,
                                            width: 64,
                                            height: 64,
                                            className: "w-[64px]"
                                        })
                                    }), (0, a.jsx)("div", {
                                        "data-testid": "channelsBlock-title",
                                        className: "text-SnapDarkBlue pb-1",
                                        children: (0, a.jsx)(o.g1, {
                                            field: null == e ? void 0 : e.title,
                                            type: "rich-text",
                                            options: {
                                                useHeadingIds: !0
                                            }
                                        })
                                    }), (0, a.jsx)("div", {
                                        "data-testid": "channelsBlock-desc",
                                        children: i.W1.isFilled.richText(null == e ? void 0 : e.disclaimer_text) ? (0, a.jsx)(c.so, {
                                            mainContent: null == e ? void 0 : e.description,
                                            mainContentRichTextType: "rich-text",
                                            popperContent: null == e ? void 0 : e.disclaimer_text,
                                            mainContentColor: "text-SnapGrey500",
                                            iconTooltipColor: s.colors.SnapDarkBlue,
                                            toolTipFilled: !0
                                        }) : (0, a.jsx)(o.g1, {
                                            field: null == e ? void 0 : e.description,
                                            type: "rich-text",
                                            options: {
                                                useHeadingIds: !0
                                            }
                                        })
                                    }), (0, a.jsx)("div", {
                                        children: (null == e ? void 0 : e.button_label) && (null == e ? void 0 : e.button_link) && (0, a.jsx)(o.wz, {
                                            size: "compact",
                                            "data-testid": "channelsBlock-button",
                                            link: null == e ? void 0 : e.button_link,
                                            variant: null == e ? void 0 : e.button_variant,
                                            inverseMode: null == e ? void 0 : e.button_inverted_variant,
                                            label: null == e ? void 0 : e.button_label,
                                            showButton: !0
                                        })
                                    })]
                                }, t)
                            })
                        })]
                    })
                })
            }
        },
        636: function(e, t, l) {
            "use strict";
            l.d(t, {
                ComplianceDisclaimerInternal: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(93939),
                i = l(52933),
                s = l(27308),
                r = l(10414),
                d = l(29637),
                o = l(9772),
                c = l.n(o),
                m = l(2669);

            function x(e) {
                let {
                    index: t,
                    text_aligment: l,
                    text_color: o,
                    disclaimer_body: x,
                    disclaimer_image: u,
                    header: p,
                    phone_number: h,
                    email_address: g,
                    header_color: f,
                    hide_for_non_prequal: b
                } = e, {
                    isPrequal: v
                } = (0, r.i$)();
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("div", {
                        id: "compliance-disclaimer",
                        className: c()("mt-[-12px] lg:mt-[-8px]", "mb-[68px] lg:mb-[120px]", {
                            hidden: b && !v
                        })
                    }), (0, a.jsx)(n.eT, {
                        "data-testid": "compliance-disclaimer-wrapper",
                        "data-slice-index": t,
                        className: c()("snap-container", "center" === l ? "md:text-center" : "right" === l ? "md:text-right" : "md:text-left", (0, d.Lq)(o).textColorClass, {
                            hidden: b && !v
                        }),
                        children: (0, a.jsxs)("div", {
                            className: s.W1.asText(h) ? "px-0 md:px-12" : "",
                            children: [s.W1.isFilled.image(u) ? (0, a.jsx)(i.C, {
                                image: u,
                                width: 2e3,
                                height: 1e3,
                                className: "mb-3 md:mb-6 w-full",
                                "data-testid": "disclaimer-image"
                            }) : null, (0, a.jsx)(m.RenderIf, {
                                condition: s.W1.isFilled.richText(p),
                                children: (0, a.jsx)("div", {
                                    children: (0, a.jsx)(s.g1, {
                                        field: p,
                                        type: "rich-text",
                                        options: {
                                            className: "smallHeadlineRegularH6_mktg lg:largeSubtitleRegularL_mktg my-[12px] ".concat((0, d.Lq)(f).textColorClass)
                                        }
                                    })
                                })
                            }), (0, a.jsx)(m.RenderIf, {
                                condition: s.W1.asText(h),
                                children: (0, a.jsx)("div", {
                                    className: "pt-2",
                                    children: (0, a.jsx)(s.g1, {
                                        field: h,
                                        type: "rich-text"
                                    })
                                })
                            }), (0, a.jsx)(m.RenderIf, {
                                condition: s.W1.asText(g),
                                children: (0, a.jsx)("div", {
                                    className: "mb-7",
                                    style: {
                                        marginTop: "-10px"
                                    },
                                    children: (0, a.jsx)(s.g1, {
                                        field: g,
                                        type: "rich-text"
                                    })
                                })
                            }), (0, a.jsx)(m.RenderIf, {
                                condition: s.W1.isFilled.richText(x),
                                children: (0, a.jsx)("div", {
                                    children: (0, a.jsx)(s.g1, {
                                        field: x,
                                        type: "rich-text",
                                        options: {
                                            className: "smallBodyRegularS_mktg lg:largeBodyRegularS_mktg"
                                        }
                                    })
                                })
                            })]
                        })
                    })]
                })
            }
        },
        56076: function(e, t, l) {
            "use strict";
            l.d(t, {
                ContactCtaHeroInternal: function() {
                    return o
                }
            });
            var a = l(57437);
            l(2265);
            var n = l(2669),
                i = l(70541);
            let s = (e, t) => {
                    let l = r(t);
                    return l[e] || l["default-slice"]
                },
                r = e => {
                    let {
                        background_color: t,
                        heading_text_color: l,
                        sub_heading_text_color: a,
                        cta_background_color: n,
                        cta_label_color: s
                    } = e;
                    return {
                        "default-slice": {
                            outerWrapper: "md:rounded-[40px] py-[60px] md:py-[48px] mt-12 ".concat((0, i.dF)(t).backgroundColorClass),
                            innerWrapper: "snap-container flex flex-col-reverse md:flex-row md:items-center justify-between gap-10",
                            leftSection: "max-w-md",
                            headingText: "smallHeadlineMediumH2_richText md:largeHeadlineRegularH2_richText ".concat((0, i.uu)(l).textColorClass),
                            subHeadingText: "pt-4 [&>*]:mb-0 smallBodyRegularM_richText md:largeBodyRegularM_richText ".concat((0, i.uu)(a).textColorClass),
                            contactCTAButton: "smallButtonMediumM_mktg mt-8 md:mt-12 w-full md:w-auto cursor-pointer ".concat((0, i.dF)(n).backgroundColorClass, " ").concat((0, i.uu)(s).textColorClass),
                            ctaImgContainer: "w-full md:w-1/2 flex justify-center md:justify-end"
                        }
                    }
                };
            var d = l(27308);

            function o(e) {
                let {
                    image: t,
                    image_thumbnail_mobile: l,
                    background_color: i,
                    heading_text: r,
                    heading_text_color: o,
                    sub_heading_text: c,
                    sub_heading_text_color: m,
                    cta_label: x,
                    cta_label_color: u,
                    cta_background_color: p,
                    variation: h,
                    index: g
                } = e, f = s(h, {
                    background_color: i,
                    heading_text_color: o,
                    sub_heading_text_color: m,
                    cta_background_color: p,
                    cta_label_color: u
                });
                return (0, a.jsx)("div", {
                    className: f.outerWrapper,
                    children: (0, a.jsxs)("div", {
                        className: f.innerWrapper,
                        children: [(0, a.jsxs)("section", {
                            className: f.leftSection,
                            children: [(0, a.jsx)(n.RenderIf, {
                                condition: r,
                                children: (0, a.jsx)("div", {
                                    className: f.headingText,
                                    children: (0, a.jsx)(d.g1, {
                                        field: r
                                    })
                                })
                            }), (0, a.jsx)(n.RenderIf, {
                                condition: c,
                                children: (0, a.jsx)("div", {
                                    className: f.subHeadingText,
                                    children: (0, a.jsx)(d.g1, {
                                        field: c
                                    })
                                })
                            }), (0, a.jsx)(n.Button, {
                                type: "submit",
                                variant: "primary",
                                className: f.contactCTAButton,
                                onClick: () => {
                                    window.brandembassy && window.brandembassy("openChatWindow")
                                },
                                "data-testid": "contact-cta-button",
                                children: x
                            })]
                        }), (0, a.jsxs)("section", {
                            className: f.ctaImgContainer,
                            children: [(0, a.jsx)(n.RenderIf, {
                                condition: t,
                                children: (0, a.jsx)(d.Cx, {
                                    "data-testid": "contact-cta-image",
                                    image: t,
                                    width: 496,
                                    height: 400,
                                    className: "hidden md:block"
                                })
                            }), (0, a.jsx)(n.RenderIf, {
                                condition: t || l,
                                children: (0, a.jsx)(d.Cx, {
                                    "data-testid": "contact-cta-image-mobile",
                                    className: "md:hidden w-full",
                                    image: t,
                                    group: "mobile",
                                    groupImage: l,
                                    width: 335,
                                    height: 298
                                })
                            })]
                        })]
                    })
                })
            }
        },
        54129: function(e, t, l) {
            "use strict";
            l.d(t, {
                EmbeddedContentInternal: function() {
                    return s
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(93939);

            function s(e) {
                let {
                    title: t,
                    title_background: l,
                    html_code: s,
                    variation: r
                } = e;
                return (0, a.jsxs)(a.Fragment, {
                    children: [n.W1.isFilled.richText(t) ? (0, a.jsx)(i.Dx, {
                        text: t,
                        bgColor: l || "white"
                    }) : null, (0, a.jsx)("div", {
                        className: "snap-container mt-10",
                        children: n.W1.isFilled.richText(s) ? (0, a.jsx)("div", {
                            dangerouslySetInnerHTML: {
                                __html: n.W1.asText(s)
                            },
                            "data-testid": "embeddedCode"
                        }) : null
                    })]
                })
            }
        },
        78985: function(e, t, l) {
            "use strict";
            l.d(t, {
                FaqInternal: function() {
                    return v
                }
            });
            var a = l(57437),
                n = l(81222),
                i = l(27308),
                s = l(9772),
                r = l.n(s),
                d = l(85473),
                o = l(93939),
                c = l(2669);
            let m = e => {
                let {
                    className: t,
                    button_label: l,
                    button_link: n,
                    button_inverted_variant: s,
                    button_variant: d,
                    add_outlined: o,
                    "data-testid": m
                } = e;
                return (0, a.jsx)(i.MI, {
                    link: n,
                    children: (0, a.jsx)(c.Button, {
                        className: r()("mt-5", o && "border", t),
                        variant: d,
                        inverseMode: s,
                        "data-testid": m,
                        children: l
                    })
                })
            };
            var x = l(79617),
                u = l(33578),
                p = l(48024);
            let h = (0, p.ZP)(x.Z)(e => {
                    let {
                        theme: t
                    } = e;
                    return {
                        marginBottom: "1px",
                        boxShadow: "0px 2px 1px -1px rgb(0 0 0 / 20%), 0px 0px 0px 0px rgb(0 0 0 / 14%), 0px 0px 0px 0px rgb(0 0 0 / 12%)",
                        "& .MuiCollapse-container.MuiCollapse-hidden": {
                            height: 0,
                            overflow: "hidden",
                            transition: "height 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms"
                        },
                        "& .MuiButtonBase-root": {
                            padding: "12px 0px"
                        },
                        "&:before": {
                            position: "relative"
                        }
                    }
                }),
                g = (0, p.ZP)(u.Z)(e => {
                    let {
                        theme: t
                    } = e;
                    return {
                        padding: "0 0 ".concat(t.spacing(2), "px"),
                        "& li": {
                            marginBottom: 14
                        }
                    }
                }),
                f = (0, p.ZP)(c.AccordionSummaryDropdown)(e => {
                    let {
                        theme: t
                    } = e;
                    return {
                        padding: "".concat(t.spacing(1.5), "px 0 !important"),
                        [t.breakpoints.down("sm")]: {
                            padding: 0
                        }
                    }
                }),
                b = e => {
                    let {
                        items: t,
                        scriptId: l
                    } = e, n = t && t.length ? t.map(e => ({
                        questionName: null == e ? void 0 : e.question,
                        acceptedAnswerText: null == e ? void 0 : e.answer
                    })) : [];
                    return (0, a.jsx)(d.Mg, {
                        useAppDir: !0,
                        mainEntity: n,
                        scriptId: l
                    })
                },
                v = e => {
                    let {
                        button_label: t,
                        button_link: l,
                        button_inverted_variant: s,
                        button_variant: d,
                        add_outlined: c,
                        show_button: x,
                        title: u,
                        items: p,
                        index: v
                    } = e;
                    return (0, a.jsxs)(o.eT, {
                        className: r()("snap-container"),
                        "data-testid": "faq-slice",
                        "data-slice-index": v,
                        children: [(0, a.jsx)(b, {
                            items: p,
                            scriptId: "faq-seo"
                        }), (0, a.jsxs)("div", {
                            "data-testid": "faqSection",
                            className: "flex md:flex-row flex-col justify-center",
                            children: [(0, a.jsxs)("div", {
                                className: "md:w-1/2 md:pr-3 lg:p-0 sm:p-0",
                                children: [(0, a.jsx)("div", {
                                    className: "text-SnapDarkBlue",
                                    children: (0, a.jsx)(i.g1, {
                                        field: u
                                    })
                                }), x && (0, a.jsx)(m, {
                                    className: "hidden md:block",
                                    button_label: t,
                                    button_link: l,
                                    button_inverted_variant: s,
                                    button_variant: d,
                                    add_outlined: c,
                                    "data-testid": "desktopFaqButton"
                                })]
                            }), (0, a.jsx)("div", {
                                className: "mr-6 mb-6 md:w-1/2 p-0",
                                children: null == p ? void 0 : p.map((e, t) => (0, a.jsxs)(h, {
                                    "data-testid": "faqAccordion",
                                    elevation: 0,
                                    children: [(0, a.jsx)(f, {
                                        className: r()(0 === t && "pt-0"),
                                        expandIcon: (0, a.jsx)(n.Z, {}),
                                        children: (0, a.jsx)(i.g1, {
                                            field: null == e ? void 0 : e.question
                                        })
                                    }), (0, a.jsx)(g, {
                                        className: r()("flex", "text-start", "flex-col", "text-SnapGrey500"),
                                        children: (0, a.jsx)(i.g1, {
                                            field: null == e ? void 0 : e.answer
                                        })
                                    })]
                                }, "question-".concat(t)))
                            }), x && (0, a.jsx)(m, {
                                className: "md:hidden block",
                                button_label: t,
                                button_link: l,
                                button_inverted_variant: s,
                                button_variant: d,
                                add_outlined: c,
                                "data-testid": "mobileFaqButton"
                            })]
                        })]
                    })
                }
        },
        21523: function(e, t, l) {
            "use strict";
            l.d(t, {
                FeatureCardsInternal: function() {
                    return h
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(93939),
                s = l(50360),
                r = l(2669),
                d = l(4967),
                o = l(9772),
                c = l.n(o);
            let m = e => {
                    let t = x();
                    return t[e] || t.default
                },
                x = () => ({
                    default: {
                        mainSliceContainer: "py-4 md:py-1",
                        featureCardOuterHeadingDiv: "flex flex-col text-SnapDarkBlue [&>*]:pb-4 [&>*]:font-medium md:[&>*]:font-normal [&>*]:text-[38px] md:[&>*]:text-[60px] [&>*]:leading-[50px] md:[&>*]:leading-[70px]",
                        featureCardOuterSubheadingDiv: "pr-4 sm:mb-0 md:pr-0",
                        featureCardSection: "grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6",
                        featureCardsItemContainer: "rounded-[20px] [&>div::nth-last-child()]:mr-0 flex flex-col text-left items-left shrink",
                        featureCardsHeadingInnerDiv: "mb-4 text-SnapDarkBlue smallHeadlineRegularH4_mktg",
                        featureCardsSubheadingInnerDiv: "smallBodyRegularM_mktg md:smallBodyRegularL_mktg",
                        featureImageWrapperDiv: "pb-2 mt-auto text-center"
                    }
                });
            var u = l(52933);
            let p = e => {
                let {
                    index: t,
                    card: l,
                    card_background_color: i,
                    heading_text_color: o,
                    sub_heading_text_color: x,
                    card_heading_bottom_on_mobile: p,
                    show_card_border: h,
                    is_small_cards: g,
                    no_of_cards: f
                } = e, b = (0, r.useHandHeld)(), {
                    heading: v,
                    sub_heading: j,
                    image: y
                } = l || {}, w = m("default"), C = (0, s.dF)(i).backgroundColorClass || d.colors.SnapWhite, N = "".concat(null != o ? o : (0, s.uu)(o).textColorClass, " ").concat(g ? "[&>*]:text-[24px]" : "", " ").concat(!b && g ? "px-3" : "", " ").concat(g ? "" : "[&>*]:text-[28px]", " ").concat(w.featureCardsHeadingInnerDiv), _ = "".concat(null != x ? x : (0, s.uu)(x).textColorClass, " ").concat(!b && g ? "px-3" : "", " ").concat(w.featureCardsSubheadingInnerDiv), k = n.W1.isFilled.image(y) && (0, a.jsx)("div", {
                    className: c()("mt-auto text-center overflow-hidden", {
                        "pt-4": b && p,
                        "mx-2 w-auto h-[150px] object-contain": g,
                        "h-auto": !g
                    }),
                    children: (0, a.jsx)(u.C, {
                        image: y,
                        width: g ? 300 : 545,
                        height: g ? 339 : 562,
                        fallbackAlt: "Feature card image",
                        className: c()("h-full object-contain", {
                            "w-full": !b,
                            "w-[80%] lg:w-full !h-[150px]": g
                        })
                    })
                }), S = v && (0, a.jsx)("div", {
                    "data-testid": "featureCards-title",
                    className: c()("pl-6 pt-6", {
                        "[&>*]:text-[28px] md:[&>*]:text-[24px]": 4 === f && !g,
                        "[&>*]:text-[28px] md:[&>*]:text-[34px] md:[&>*]:leading-10": 3 === f,
                        "[&>*]:text-[24px] md:pr-3": g
                    }),
                    children: (0, a.jsx)(n.g1, {
                        field: v,
                        options: {
                            className: N
                        }
                    })
                }), B = j && (0, a.jsx)("div", {
                    "data-testid": "featureCards-subheading",
                    className: "pl-6 pr-2",
                    children: (0, a.jsx)(n.g1, {
                        field: j,
                        options: {
                            className: _
                        }
                    })
                });
                return (0, a.jsx)("div", {
                    "data-testid": "featureCardsItem",
                    className: c()(w.featureCardsItemContainer, C, {
                        "border-4 border-SnapNeutral100": h,
                        "md:h-auto flex-1": !g,
                        "md:h-full md:justify-between": g,
                        "w-full": b,
                        "sm:col-span-1 md:col-span-2 lg:col-span-1": f % 2 == 1 && t === f - 1
                    }),
                    children: b && p ? (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(r.RenderIf, {
                            condition: n.W1.isFilled.image(y),
                            children: k
                        }), (0, a.jsx)(r.RenderIf, {
                            condition: v,
                            children: S
                        }), (0, a.jsx)(r.RenderIf, {
                            condition: j,
                            children: B
                        })]
                    }) : (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(r.RenderIf, {
                            condition: v,
                            children: S
                        }), (0, a.jsx)(r.RenderIf, {
                            condition: j,
                            children: B
                        }), (0, a.jsx)(r.RenderIf, {
                            condition: n.W1.isFilled.image(y),
                            children: k
                        })]
                    })
                })
            };

            function h(e) {
                let {
                    heading: t,
                    heading_text_color: l,
                    sub_heading: o,
                    sub_heading_text_color: x,
                    feature_card: u,
                    top_background_color: h,
                    bottom_background_color: g,
                    main_background_color: f,
                    show_card_border: b,
                    card_background_color: v,
                    card_heading_text_color: j,
                    card_sub_heading_text_color: y,
                    card_heading_bottom_on_mobile: w,
                    is_small_cards: C
                } = e, N = m("default"), _ = (0, s.bu)(h) || d.colors.SnapWhite, k = (0, s.bu)(g) || d.colors.SnapWhite;
                return (0, a.jsx)("div", {
                    className: "mt-0",
                    style: {
                        background: "linear-gradient(to bottom, ".concat(_, " 50%, ").concat(k, " 50%)")
                    },
                    children: (0, a.jsx)("div", {
                        className: c()(N.mainSliceContainer, "md:rounded-[25px]", f ? (0, s.dF)(f).backgroundColorClass : "bg-SnapNeutral50"),
                        children: (0, a.jsxs)(i.eT, {
                            "data-testid": "feature-cards-slice",
                            className: c()("snap-container mt-20 mb-16"),
                            children: [(0, a.jsx)(r.RenderIf, {
                                condition: n.W1.isFilled.richText(t),
                                children: (0, a.jsx)("div", {
                                    className: c()(N.featureCardOuterHeadingDiv, {
                                        [(0, s.uu)(l).textColorClass]: l
                                    }),
                                    "data-testid": "feature-card-heading",
                                    children: (0, a.jsx)(n.g1, {
                                        field: t,
                                        type: "rich-text"
                                    })
                                })
                            }), (0, a.jsx)(r.RenderIf, {
                                condition: o,
                                children: (0, a.jsx)("p", {
                                    className: c()(N.featureCardOuterSubheadingDiv, {
                                        [(0, s.uu)(x).textColorClass]: x
                                    }),
                                    "data-testid": "feature-card-subheading",
                                    children: o
                                })
                            }), (0, a.jsx)(r.RenderIf, {
                                condition: (null == u ? void 0 : u.length) > 0,
                                children: (0, a.jsx)("section", {
                                    className: c()(N.featureCardSection, (null == u ? void 0 : u.length) === 3 ? "pt-0 md:pt-10" : "pt-10"),
                                    children: u.map((e, t) => (0, a.jsx)(p, {
                                        index: t,
                                        card: e,
                                        card_background_color: v,
                                        heading_text_color: j,
                                        sub_heading_text_color: y,
                                        card_heading_bottom_on_mobile: w,
                                        show_card_border: b,
                                        is_small_cards: C,
                                        no_of_cards: null == u ? void 0 : u.length
                                    }, t))
                                })
                            })]
                        })
                    })
                })
            }
        },
        72222: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                FindStoresInStates: function() {
                    return v
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(53738),
                s = l(28549),
                r = l(16557),
                d = l(2669),
                o = l(9772),
                c = l.n(o),
                m = l(18087),
                x = l(77183),
                u = l(2265),
                p = l(93939),
                h = l(52933),
                g = l(39627),
                f = l.n(g);

            function b(e) {
                let {
                    header_title: t,
                    map_image: l,
                    map_image_thumbnail_mobile: o,
                    index: g
                } = e, b = (0, m.useTranslations)(), {
                    states: v
                } = (0, i.gz)(), [j, y] = (0, u.useState)(""), w = e => (0, a.jsx)(d.Button, {
                    href: "/states/".concat(e.abbreviation.toLowerCase()),
                    variant: "link",
                    className: c()("row", "p-0 mb-3"),
                    "data-testid": "state",
                    children: e.name
                }, e.id);
                return (0, a.jsxs)(p.eT, {
                    "data-testid": "find-stores-wrapper",
                    "data-slice-index": g,
                    children: [(0, a.jsx)("div", {
                        className: c()("mb-6", "md:mb-10", "snap-container", "md:text-center", "text-SnapDarkBlue"),
                        children: (0, a.jsx)(n.g1, {
                            field: t,
                            type: "heading1-variant"
                        })
                    }), (0, a.jsx)(h.C, {
                        className: "hidden md:block w-full h-auto",
                        image: l,
                        width: 2584,
                        height: 1376
                    }), (0, a.jsx)(h.C, {
                        className: "block md:hidden w-full h-auto",
                        image: l,
                        group: "mobile",
                        groupImage: o,
                        width: 1500,
                        height: 1376
                    }), (0, a.jsx)(s.Z, {
                        variant: "outlined",
                        className: "".concat(f().states_dropdown, " block md:hidden mx-4"),
                        children: (0, a.jsx)(d.Select, {
                            displayEmpty: !0,
                            value: j,
                            renderValue: e => "" === e ? b("shared.mobile_state_selector_placeholder") : e,
                            noLabel: !0,
                            options: v.map(e => ({
                                title: e.name,
                                value: e.name
                            })),
                            sx: {
                                "& .MuiInputBase-input": {
                                    padding: "16px !important"
                                }
                            },
                            children: v.map(e => (0, a.jsx)(x.rU, {
                                href: "/states/".concat(e.abbreviation.toLowerCase()),
                                onClick: () => {
                                    y(e.name)
                                },
                                className: f().menuItemAnchor,
                                children: (0, a.jsx)(r.Z, {
                                    className: f().menuItem,
                                    children: e.name
                                })
                            }, e.id))
                        })
                    }), (0, a.jsx)("div", {
                        className: "snap-container hidden md:block",
                        children: (0, a.jsxs)("div", {
                            className: c()("snap-row", "secondaryHeavyFont", f().states),
                            "data-testid": "states-container",
                            children: [(0, a.jsx)("div", {
                                className: "w-1/6",
                                children: v.slice(0, 9).map(e => w(e))
                            }), (0, a.jsx)("div", {
                                className: "w-1/6",
                                children: v.slice(9, 18).map(e => w(e))
                            }), (0, a.jsx)("div", {
                                className: "w-1/6",
                                children: v.slice(18, 27).map(e => w(e))
                            }), (0, a.jsx)("div", {
                                className: "w-1/6",
                                children: v.slice(27, 36).map(e => w(e))
                            }), (0, a.jsx)("div", {
                                className: "w-1/6",
                                children: v.slice(36, 45).map(e => w(e))
                            }), (0, a.jsx)("div", {
                                className: "w-1/6",
                                children: v.slice(45, 50).map(e => w(e))
                            })]
                        })
                    })]
                })
            }

            function v(e) {
                let t = (0, n.C$)(e);
                return (0, a.jsx)(b, { ...t
                })
            }
        },
        85436: function(e, t, l) {
            "use strict";
            l.d(t, {
                FullBgBlockStatisticsInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(52933),
                s = l(50360),
                r = l(2669),
                d = l(4967),
                o = l(9772),
                c = l.n(o),
                m = l(2265);
            let x = (e, t) => {
                    let l = u(t);
                    return l[e] || l["default-slice"]
                },
                u = e => {
                    let {
                        main_slice_background_color: t,
                        heading_text_color: l,
                        description_text_color: a,
                        main_stats_text_color: n,
                        supporting_stats_card_background: i,
                        supporting_stats_title_color: r,
                        supporting_stats_description_color: d
                    } = e, o = t ? (0, s.dF)(t).backgroundColorClass : "bg-SnapDarkBlue", c = l ? (0, s.uu)(l).textColorClass : "text-SnapLightBlue", m = a ? (0, s.uu)(a).textColorClass : "text-SnapLightBlue", x = n ? (0, s.uu)(n).textColorClass : "text-SnapWhite";
                    return {
                        "default-slice": {
                            mainSliceContainer: "bg-SnapDarkBlue",
                            headingContainer: "snap-container md:pt-12 sm:pt-9",
                            headingTextColor: "w-full text-center text-SnapLightBlue",
                            descriptionTextColor: m,
                            mainStatsTextColor: "",
                            supportingStatsContainer: "md:snap-container py-14 md:py-20",
                            supportingStats: "row text-center",
                            supportingStatsElement: "xs:w-full sm:w-full md:w-1/3",
                            supportingStatsTitle: "text-SnapYellow mb-2 md:[&>h2]:mb-1",
                            supportingStatsDescription: "text-SnapWhite mb-8 md:mb-2"
                        },
                        statsPanel: {
                            mainSliceContainer: o + " md:rounded-3xl md:p-[108px] pt-12 px-1",
                            headingContainer: "snap-container md:mb-9",
                            headingTextColor: c,
                            descriptionTextColor: m + " [&>p]:mb-0",
                            mainStatsTextColor: x,
                            supportingStatsContainer: "flex flex-wrap gap-px",
                            supportingStats: "contents text-center",
                            supportingStatsElement: (i ? (0, s.dF)(i).backgroundColorClass : "") + " flex flex-col justify-center items-center",
                            supportingStatsTitle: r ? (0, s.uu)(r).textColorClass : "text-SnapYellow",
                            supportingStatsDescription: (d ? (0, s.uu)(d).textColorClass : "text-SnapWhite") + " [&>p]:mb-0"
                        }
                    }
                };

            function p(e) {
                let t, {
                    index: l,
                    main_heading: o,
                    section_heading_alignment: u,
                    heading_text_color: p,
                    description: h,
                    description_text_color: g,
                    main_stats_image: f,
                    main_stats_text: b,
                    main_stats_text_color: v,
                    main_stats_description: j,
                    supporting_stats_card_background: y,
                    supporting_stats_title_color: w,
                    supporting_stats_description_color: C,
                    main_slice_background_color: N,
                    top_slice_background: _,
                    bottom_slice_background: k,
                    items: S,
                    variation: B
                } = e;
                null !== u && (t = "text-" + u);
                let I = x(B, {
                        main_slice_background_color: N,
                        heading_text_color: p,
                        description_text_color: g,
                        main_stats_text_color: v,
                        supporting_stats_card_background: y,
                        supporting_stats_title_color: w,
                        supporting_stats_description_color: C
                    }),
                    T = (0, s.bu)(_) || d.colors.SnapWhite,
                    W = (0, s.bu)(k) || d.colors.SnapWhite,
                    M = (0, m.useMemo)(() => (0, a.jsx)(r.RenderIf, {
                        condition: "statsPanel" === B,
                        children: (0, a.jsx)("div", {
                            className: c()("rounded-[20px] border-SnapNeutral800 border-solid border-4", "my-8 md:my-0 md:w-[30%] md:mr-5"),
                            children: (0, a.jsxs)("div", {
                                className: "w-full items-center flex flex-col justify-center text-center p-6",
                                children: [(0, a.jsx)(r.RenderIf, {
                                    condition: f,
                                    children: (0, a.jsx)("div", {
                                        "data-testid": "cardImageContent",
                                        children: (0, a.jsx)(i.C, {
                                            image: f,
                                            width: 40,
                                            height: 41
                                        })
                                    })
                                }), (0, a.jsx)("div", {
                                    className: I.mainStatsTextColor,
                                    "data-testid": "full-bg-block-statistics-title",
                                    children: (0, a.jsx)(n.g1, {
                                        field: b,
                                        type: "styled-heading"
                                    })
                                }), (0, a.jsx)("div", {
                                    "data-testid": "full-bg-block-statistics-description",
                                    children: (0, a.jsx)(n.g1, {
                                        field: j,
                                        type: "generic",
                                        options: {
                                            className: I.descriptionTextColor
                                        }
                                    })
                                })]
                            })
                        })
                    }), [j, f, b, I.descriptionTextColor, I.mainStatsTextColor, B]),
                    L = (0, m.useMemo)(() => (0, a.jsx)(r.RenderIf, {
                        condition: h,
                        children: (0, a.jsx)("div", {
                            className: c()("mb-6 md:mb-0", I.descriptionTextColor),
                            "data-testid": "full-bg-block-description",
                            children: (0, a.jsx)(n.g1, {
                                field: h,
                                type: "super-script"
                            })
                        })
                    }), [h, I.descriptionTextColor]);
                return (0, a.jsx)("div", {
                    className: "mt-0",
                    style: {
                        background: "linear-gradient(to bottom, ".concat(T, " 50%, ").concat(W, " 50%)")
                    },
                    children: (0, a.jsxs)("div", {
                        "data-testid": "full-bg-block-statistics",
                        "data-slice-index": l,
                        "data-variation": B,
                        className: c()(I.mainSliceContainer),
                        children: [n.W1.isFilled.richText(o) && (0, a.jsx)("div", {
                            className: c()(I.headingContainer),
                            children: (0, a.jsxs)("div", {
                                className: c()(t),
                                children: [(0, a.jsx)("div", {
                                    className: I.headingTextColor,
                                    "data-testid": "full-bg-block-heading",
                                    children: (0, a.jsx)(n.g1, {
                                        field: o,
                                        type: "styled-heading"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "contents md:hidden",
                                    children: M
                                }), (0, a.jsx)("div", {
                                    className: "hidden md:block",
                                    children: L
                                })]
                            })
                        }), (0, a.jsxs)("div", {
                            className: "flex flex-col md:flex-row snap-container",
                            children: [(0, a.jsx)("div", {
                                className: "block md:hidden",
                                children: L
                            }), (0, a.jsx)("div", {
                                className: "hidden md:contents",
                                children: M
                            }), (0, a.jsx)("div", {
                                className: c()(I.supportingStatsContainer, {
                                    "w-full mb-4 md:w-[70%] md:mb-0": "statsPanel" === B
                                }),
                                children: (0, a.jsx)("div", {
                                    className: I.supportingStats,
                                    "data-testid": "full-bg-block-statistics-supporting-stats",
                                    children: null == S ? void 0 : S.map((e, t) => (0, a.jsxs)("div", {
                                        className: c()(I.supportingStatsElement, "min-w-full md:min-w-[33%]", {
                                            "rounded-tl-2xl rounded-tr-2xl pt-2 md:pt-0 md:rounded-tr-none md:rounded-bl-2xl": 0 === t && "statsPanel" === B,
                                            "rounded-bl-2xl rounded-br-2xl pb-2 md:pb-0 md:rounded-bl-none md:rounded-tr-2xl": t === S.length - 1 && "statsPanel" === B
                                        }),
                                        "data-testid": "full-bg-block-statistics-supporting-stats-item",
                                        children: [(0, a.jsx)("div", {
                                            className: c()(I.supportingStatsTitle, {
                                                "mt-6 md:mt-0": "statsPanel" === B
                                            }),
                                            "data-testid": "full-bg-block-statistics-title",
                                            children: (0, a.jsx)(n.g1, {
                                                field: e.title,
                                                type: "styled-heading"
                                            })
                                        }), (0, a.jsx)("div", {
                                            className: c()(I.supportingStatsDescription, {
                                                "mb-6 md:mb-0": "statsPanel" === B
                                            }),
                                            "data-testid": "full-bg-block-statistics-description",
                                            children: (0, a.jsx)(n.g1, {
                                                field: e.description,
                                                type: "rich-text"
                                            })
                                        })]
                                    }, t))
                                })
                            })]
                        })]
                    })
                })
            }
        },
        66119: function(e, t, l) {
            "use strict";
            l.d(t, {
                FullBgBlocksInternal: function() {
                    return s
                }
            });
            var a = l(57437),
                n = l(93939),
                i = l(27308);

            function s(e) {
                let {
                    title: t,
                    items: l,
                    index: s
                } = e;
                return (0, a.jsx)("div", {
                    "data-testid": "full-bg-blocks",
                    "data-slice-index": s,
                    className: "py-10 bg-SnapDarkBlue",
                    children: (0, a.jsx)("div", {
                        className: "snap-container",
                        children: (0, a.jsxs)("div", {
                            className: "snap-row items-center",
                            children: [(0, a.jsx)("div", {
                                className: "sm:w-full mb-2 p-0 text-SnapLightBlue md:text-center",
                                children: (0, a.jsx)(i.g1, {
                                    field: t,
                                    type: "rich-text"
                                })
                            }), null == l ? void 0 : l.map((e, t) => (0, a.jsx)("div", {
                                "data-testid": "text-block",
                                className: "sm:w-full md:w-1/3 lg:w-1/3 p-0",
                                children: (0, a.jsx)(n.Tp, {
                                    bulletNumber: t + 1,
                                    bulletBgColor: "lavender",
                                    textColor: "white",
                                    text: e.block_description
                                })
                            }, t))]
                        })
                    })
                })
            }
        },
        71096: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                FullWidthBlock: function() {
                    return c
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(27308),
                s = l(9772),
                r = l.n(s),
                d = l(93939),
                o = l(52933);

            function c(e) {
                let {
                    index: t,
                    slice: {
                        primary: l,
                        items: s
                    }
                } = e, c = (0, n.useHandHeld)();
                return (0, a.jsx)(d.eT, {
                    "data-testid": "full-width-block",
                    "data-slice-index": t,
                    className: r()("sm:flex-col my-0", "bg-".concat(l.bg_color), "py-9 md:py-10"),
                    children: (0, a.jsxs)("div", {
                        className: "snap-container",
                        children: [(0, a.jsx)("div", {
                            className: r()("md:text-center sm:text-start text-SnapDarkBlue", {
                                "mb-6": i.W1.isFilled.richText(null == l ? void 0 : l.main_title)
                            }),
                            children: (0, a.jsx)(i.g1, {
                                field: null == l ? void 0 : l.main_title,
                                type: "blocks"
                            })
                        }), (0, a.jsx)("div", {
                            className: "lg:flex justify-between",
                            children: null == s ? void 0 : s.map((e, t) => (0, a.jsxs)("div", {
                                "data-testid": "text-block",
                                className: r()("w-full sm:mx-0 md:mx-2", {
                                    "my-4 pb-0": !e.is_image_enabled,
                                    "mt-6 mb-12 pb-2": c && e.is_image_enabled && t !== s.length - 1,
                                    "mb-6": c && e.is_image_enabled && t === s.length - 1,
                                    "my-6": !c && e.is_image_enabled
                                }),
                                children: [e.is_image_enabled && (0, a.jsx)("div", {
                                    className: "text-center mb-5",
                                    children: (0, a.jsx)(o.C, {
                                        image: e.block_image,
                                        width: c ? 96 : 128,
                                        height: c ? 96 : 128,
                                        fallbackAlt: "In Store icon"
                                    })
                                }), (0, a.jsxs)("div", {
                                    className: r()({
                                        "p-5": i.W1.isFilled.richText(null == l ? void 0 : l.main_title),
                                        "bg-SnapWhite rounded-[4px]": !e.is_image_enabled
                                    }),
                                    children: [e.block_header_text && (0, a.jsx)("div", {
                                        className: r()("text-SnapDarkBlue", "text-".concat("center" === l.title_alignment ? l.title_alignment : "left" === l.title_alignment ? "start" : "end")),
                                        children: (0, a.jsx)(i.g1, {
                                            field: e.block_header_text,
                                            type: "blocks"
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: r()("mt-2", "text-".concat("center" === l.title_alignment ? l.title_alignment : "left" === l.title_alignment ? "start" : "end")),
                                        children: (0, a.jsx)(i.g1, {
                                            field: e.block_body_text,
                                            type: "blocks"
                                        })
                                    })]
                                })]
                            }, t))
                        })]
                    })
                })
            }
        },
        72194: function(e, t, l) {
            "use strict";
            l.d(t, {
                GridImagesInternal: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(52933),
                s = l(93939),
                r = l(29637),
                d = l(9772),
                o = l.n(d),
                c = l(61207),
                m = l.n(c);

            function x(e) {
                let {
                    title1: t,
                    items: l,
                    index: d
                } = e;
                return (0, a.jsx)(s.eT, {
                    "data-testid": "gridImages",
                    "data-slice-index": d,
                    children: (0, a.jsxs)("div", {
                        className: "snap-container-no-pad",
                        children: [(0, a.jsx)("div", {
                            className: "text-SnapDarkBlue text-center mb-6 md:mb-9 px-4",
                            "data-testid": "gridImages-title",
                            children: (0, a.jsx)(n.g1, {
                                field: t,
                                type: "rich-text"
                            })
                        }), (0, a.jsx)("div", {
                            className: "row mx-0",
                            children: null == l ? void 0 : l.map((e, t) => {
                                let l = o()("xs:w-full", "p-0", "my-0", {
                                        "md:w-5/12": 0 === t || 3 === t,
                                        "md:w-7/12": 1 === t || 2 === t
                                    }, {
                                        "md:mt-8": 2 === t || 3 === t
                                    }),
                                    s = o()("pt-8", "md:pt-10", "h-full", (0, r.Lq)(null == e ? void 0 : e.background_color).backgroundColorClass, {
                                        [m().borderTopRight]: 1 === t || 3 === t,
                                        [m().borderTopLeft]: 0 === t || 2 === t,
                                        "pb-8": 3 !== t,
                                        "md:pb-10": 3 !== t,
                                        "md:mr-[2rem]": 0 === t || 2 === t
                                    }),
                                    d = o()("flex", "items-center", "justify-center", "sm:px-4", "md:px-6");
                                return (0, a.jsx)("div", {
                                    className: l,
                                    "data-testid": "gridImageItem",
                                    children: (0, a.jsxs)("div", {
                                        className: s,
                                        children: [(0, a.jsxs)("div", {
                                            className: "sm:px-4 md:px-6",
                                            children: [(0, a.jsx)("div", {
                                                "data-testid": "gridImageItem-title",
                                                className: "text-SnapDarkBlue pb-2",
                                                children: (0, a.jsx)(n.g1, {
                                                    field: null == e ? void 0 : e.header_title,
                                                    type: "rich-text"
                                                })
                                            }), (0, a.jsx)("div", {
                                                "data-testid": "gridImageItem-description",
                                                className: "pb-0 md:pb-6 text-SnapGrey500",
                                                children: (0, a.jsx)(n.g1, {
                                                    field: null == e ? void 0 : e.description1,
                                                    type: "rich-text"
                                                })
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            className: d,
                                            children: [(0, a.jsx)(i.C, {
                                                className: o()(m().minWidth, "block md:hidden"),
                                                image: null == e ? void 0 : e.image_mobile,
                                                width: 530,
                                                height: 590
                                            }), (0, a.jsx)(i.C, {
                                                className: o()(m().minWidth, "hidden md:block"),
                                                image: null == e ? void 0 : e.image,
                                                width: 530,
                                                height: 590
                                            })]
                                        })]
                                    })
                                }, t)
                            })
                        })]
                    })
                })
            }
        },
        41319: function(e, t, l) {
            "use strict";
            l.d(t, {
                HeroInternal: function() {
                    return k
                }
            });
            var a = l(57437),
                n = l(22419),
                i = l(29637),
                s = l(2669),
                r = l(9772),
                d = l.n(r),
                o = l(18087),
                c = l(2265),
                m = l(94889),
                x = l.n(m),
                u = l(10414),
                p = l(71141),
                h = l(93939),
                g = l(52933),
                f = l(27308);
            l(75921);
            let b = function() {
                let {
                    size: e,
                    className: t
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
                    size: "normal"
                };
                return "small" === e ? (0, a.jsx)("svg", {
                    width: "155",
                    height: "273",
                    viewBox: "0 0 155 273",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: (0, a.jsx)("rect", {
                        x: "154",
                        y: "1",
                        width: "271",
                        height: "153",
                        rx: "76.5",
                        transform: "rotate(90 154 1)",
                        stroke: "#95D0E1",
                        strokeWidth: "2"
                    })
                }) : (0, a.jsxs)("svg", {
                    width: "512",
                    height: "544",
                    viewBox: "0 0 512 544",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    className: t,
                    children: [(0, a.jsx)("g", {
                        clipPath: "url(#clip0_19826_152232)",
                        children: (0, a.jsx)("rect", {
                            x: "510",
                            y: "18",
                            width: "1019",
                            height: "508",
                            rx: "254",
                            transform: "rotate(90 510 18)",
                            stroke: "#95D0E1",
                            strokeWidth: "4"
                        })
                    }), (0, a.jsx)("defs", {
                        children: (0, a.jsx)("clipPath", {
                            id: "clip0_19826_152232",
                            children: (0, a.jsx)("rect", {
                                width: "512",
                                height: "544",
                                fill: "white"
                            })
                        })
                    })]
                })
            };
            var v = l(85565),
                j = l.n(v);
            let y = (e, t) => {
                    let l = w(t);
                    return l[e] || l["default-slice"]
                },
                w = e => {
                    let {
                        is_center_image: t,
                        isPrequal: l,
                        button_fixed_position_on_mobile: a
                    } = e;
                    return {
                        "default-slice": {
                            heroStaticImageParent: "right-0",
                            heroImage: "hidden md:inline-block max-w-full h-auto",
                            heroMobileImage: "inline-block md:hidden"
                        },
                        heroStaticImage: {
                            heroStaticImageParent: "absolute right-0 bottom-0 xl:bottom-[5rem] max-w-[35%] xs:max-w-[45%] sm:max-w-[40%] md:max-w-[35%] lg:max-w-[50%] xl:max-w-[580px]",
                            heroImage: "hidden xl:inline-block",
                            heroMobileImage: "w-full xl:hidden"
                        },
                        heroPrequal: {
                            heroStaticImageParent: l ? "" : "absolute right-0 xl:bottom-[5rem] max-w-[35%] xs:max-w-[45%] sm:max-w-[40%] md:max-w-[35%] lg:max-w-[50%] xl:max-w-[580px] \n        ".concat(a ? "bottom-0" : "bottom-20"),
                            heroImage: l ? "absolute right-0 bottom-0 hidden lg:inline-block !max-w-[550px]" : "hidden xl:inline-block",
                            heroMobileImage: l ? "w-full lg:hidden" : "w-full xl:hidden"
                        },
                        heroStackVariant: {
                            heroStaticImageParent: "right-0 xs:max-w-[100%] lg:max-w-[50%] text-center xs:static ".concat(t ? "bottom-[2.5rem] xs:pb-4 lg:pb-0" : "bottom-0 md:bottom-0"),
                            heroImage: "hidden xl:inline-block",
                            heroMobileImage: "w-full xl:hidden"
                        }
                    }
                };
            var C = e => {
                let {
                    variation: t,
                    items: l,
                    industryIndex: n,
                    isPrequal: i,
                    is_center_image: s,
                    hero_image: r,
                    hero_image_thumbnail_mobile: o,
                    button_fixed_position_on_mobile: c
                } = e, m = i && "heroPrequal" === t, x = y(t, {
                    is_center_image: s,
                    isPrequal: i,
                    button_fixed_position_on_mobile: c
                });
                return "default-slice" === t ? l.map((e, t) => (0, a.jsxs)("div", {
                    className: d()(j().heroImageWrapper, j().animatedHeroImage, {
                        [j().animatedHeroImageActive]: t === n
                    }),
                    children: [(0, a.jsx)(g.C, {
                        className: x.heroImage,
                        image: e.hero_image,
                        width: 1160,
                        height: 1136,
                        "data-testid": t === n ? "imageActive" : "image"
                    }), (0, a.jsx)(g.C, {
                        className: x.heroMobileImage,
                        image: e.hero_image,
                        group: "mobile",
                        groupImage: e.hero_image_thumbnail_mobile,
                        width: 220,
                        height: 296,
                        "data-testid": t === n ? "mobileImageActive" : "mobileImage"
                    })]
                }, e.industry)) : (0, a.jsxs)("div", {
                    className: x.heroStaticImageParent,
                    children: [(0, a.jsx)(g.C, {
                        className: x.heroImage,
                        image: r,
                        width: 654,
                        height: 544,
                        "data-testid": "heroStaticImage",
                        shouldSetFullWidth: !m
                    }), m ? null : (0, a.jsx)(g.C, {
                        className: x.heroMobileImage,
                        image: r,
                        group: "mobile",
                        groupImage: o,
                        width: 340,
                        height: 227,
                        "data-testid": "heroStaticImageMobile"
                    })]
                })
            };
            let N = (e, t) => {
                    let l = _(t);
                    return l[e] || l["default-slice"]
                },
                _ = e => {
                    let {
                        button_fixed_position_on_mobile: t,
                        isPrequal: l
                    } = e;
                    return {
                        "default-slice": {
                            heroContentParent: "relative snap-container m-auto",
                            heroContent: "relative py-[2.5rem] lg:py-[6rem] z-10  max-w-[786px]",
                            heroTitle: "flex row mb-4 headingXL md:displayFont",
                            heroBodyContent: "max-w-[464px]",
                            buttonParent: "flex md:flex-row mt-6",
                            applyButton: "md:mr-4 hidden md:flex",
                            applyButtonMobileParent: "flex flex-col block md:hidden px-4 py-3",
                            capsuleGraphic: "hidden md:inline-block",
                            capsuleGraphicMobile: "inline-block md:hidden"
                        },
                        heroStaticImage: {
                            heroContentParent: "relative w-full snap-container lg:!pl-[16px] xl:!pl-[0]",
                            heroContent: "relative py-[2.5rem] lg:py-[6rem] z-10  max-w-[786px]",
                            heroTitle: "flex row mb-4 headingXL md:displayFont",
                            heroBodyContent: "max-w-[180px] md:max-w-[464px] xxl:max-w-[658px]",
                            buttonParent: "flex md:flex-row mt-6",
                            applyButton: "md:mr-4 hidden md:flex",
                            applyButtonMobileParent: "flex flex-col block md:hidden px-4 py-3"
                        },
                        heroPrequal: {
                            heroContentParent: "relative snap-container m-auto",
                            heroContent: "relative py-[2.5rem] lg:py-[6rem] z-10 max-w-full lg:max-w-[35%] xl:max-w-[786px]",
                            heroTitle: "flex row mb-4 headingXL md:displayFont",
                            heroBodyContent: l ? "max-w-max xl:max-w-[504px]" : "max-w-[180px] md:max-w-[464px] xxl:max-w-[658px]",
                            buttonParent: "flex md:flex-row mt-6",
                            applyButton: t ? "md:mr-4 hidden lg:flex" : "md:mr-4 block ".concat(l ? "" : "mb-4"),
                            applyButtonMobileParent: t ? "flex flex-col block lg:hidden px-4 py-3" : "hidden",
                            prequalBulletParent: "flex flex-row",
                            prequalImageParent: "flex justify-center"
                        },
                        heroStackVariant: {
                            heroContentParent: "relative snap-container m-auto",
                            heroContent: "relative py-[2.5rem] lg:py-[6rem] z-10 xs:max-w-[100%] lg:max-w-[50%]",
                            heroTitle: "flex row mb-4 headingL md:headingXL",
                            heroBodyContent: "",
                            buttonParent: "flex md:flex-row mt-6",
                            applyButton: t ? "md:mr-4 hidden md:flex xs:justify-center" : "md:mr-4 flex xs:justify-center",
                            applyButtonMobileParent: t ? "flex flex-col block md:hidden px-4 py-3" : "hidden",
                            textBelowActionButtons: t ? "bodySmallFont block mt-2 xs:text-center md:text-left [&>p]:mb-0" : "bodySmallFont block mt-2 xs:text-center md:text-left"
                        }
                    }
                };

            function k(e) {
                let {
                    index: t,
                    hero_title: l,
                    prequal_hero_title: r,
                    hero_subtitle: m,
                    prequal_hero_subtitle: v,
                    hero_title_color: y,
                    hero_subtitle_color: w,
                    show_body_disclaimer: _,
                    prequal_show_body_disclaimer: k,
                    body_text: S,
                    prequal_body_text: B,
                    body_disclaimer_text: I,
                    prequal_body_disclaimer_text: T,
                    apply_button_label: W,
                    store_locator_button_label: M,
                    reviews_rate: L,
                    reviews_label: D,
                    reviews_logo: H,
                    hero_image: F,
                    hero_image_thumbnail_mobile: R,
                    text_below_action_buttons: P,
                    slice_background_color: q,
                    is_center_image: A,
                    prequal_hero_image: Z,
                    prequal_hero_image_thumbnail_mobile: E,
                    prequal_bullet_text_1: G,
                    prequal_bullet_text_2: z,
                    prequal_bullet_text_3: O,
                    prequal_bullet_disclaimer_text_1: U,
                    prequal_bullet_disclaimer_text_2: V,
                    prequal_bullet_disclaimer_text_3: Q,
                    button_fixed_position_on_mobile: X,
                    items: Y,
                    variation: J
                } = e, $ = (0, o.useTranslations)(), {
                    setModernNavBarEnabled: K
                } = (0, i.rb)(), {
                    tracking: ee
                } = (0, p.E)(), [et, el] = (0, c.useState)(0), ea = (null == Y ? void 0 : Y.length) > 0 ? Y[et].industry : null, {
                    isPrequal: en
                } = (0, u.i$)(), ei = N(J, {
                    button_fixed_position_on_mobile: X,
                    isPrequal: en
                }), es = (0, s.useTablet)(), er = en && "heroPrequal" === J, ed = {
                    allowedAttributes: {
                        td: ["rowspan", "colspan"],
                        "*": ["class"]
                    }
                };
                return (0, c.useEffect)(() => (K(!0), document.body.classList.add("has-mobile-hero-btn"), () => {
                    K(!1), document.body.classList.remove("has-mobile-hero-btn")
                }), [K]), (0, c.useEffect)(() => {
                    let e = null;
                    return (null == Y ? void 0 : Y.length) > 1 && (e = window.setInterval(() => {
                        if (et < Y.length - 1) return el(et + 1);
                        el(0)
                    }, 5e3)), () => {
                        window.clearInterval(e)
                    }
                }, [Y, et, el]), (0, a.jsx)("div", {
                    "data-testid": "hero",
                    "data-variant": J,
                    "data-slice-index": t,
                    className: d()("relative", j().slice, q ? "".concat((0, i.Lq)(q).backgroundColorClass) : null),
                    children: (0, a.jsxs)("div", {
                        className: ei.heroContentParent,
                        children: [er && (0, a.jsx)("div", {
                            className: ei.prequalImageParent,
                            children: (0, a.jsx)(g.C, {
                                className: d()("lg:hidden w-full"),
                                image: Z,
                                group: "mobile",
                                groupImage: E,
                                width: 340,
                                height: 227,
                                "data-testid": "heroStaticImageMobile"
                            })
                        }), (0, a.jsxs)("div", {
                            "data-testid": "hero-content",
                            className: ei.heroContent,
                            children: ["default-slice" === J ? (0, a.jsxs)("h1", {
                                className: "mb-4 headingXL md:displayFont text-SnapDarkBlue",
                                "data-testid": "heroTitle",
                                children: [$.rich("shared.hero_header", {
                                    block: e => (0, a.jsx)("span", {
                                        className: "block md:inline-block",
                                        children: e
                                    }),
                                    industry: () => (0, a.jsx)("span", {
                                        className: d()("text-SnapGreen px-4 md:inline-block", j().industry),
                                        children: ea && $("pillar.industries.".concat(ea))
                                    })
                                }), (0, a.jsx)("span", {
                                    className: "block",
                                    children: $("shared.hero_header_sub_line")
                                })]
                            }) : (0, a.jsxs)("h1", {
                                className: ei.heroTitle,
                                "data-testid": "heroTitleStaticImageVariation",
                                children: [(0, a.jsx)("div", {
                                    className: d()(y ? (0, i.Lq)(y).textColorClass : "text-SnapDarkBlue"),
                                    dangerouslySetInnerHTML: {
                                        __html: x()("".concat(f.W1.asText(er ? r : l)), ed)
                                    }
                                }), (0, a.jsx)("div", {
                                    className: d()("px-3", w ? (0, i.Lq)(w).textColorClass : "text-SnapGreen"),
                                    dangerouslySetInnerHTML: {
                                        __html: x()("".concat(f.W1.asText(er ? v : m)), ed)
                                    }
                                })]
                            }), (0, a.jsx)("div", {
                                "data-testid": "hero-body-content",
                                className: ei.heroBodyContent,
                                children: _ || er && k ? (0, a.jsx)(h.so, {
                                    mainContent: er ? B : S,
                                    mainContentRichTextType: "rich-text",
                                    popperContent: er ? T : I,
                                    mainContentColor: "text-SnapGrey500"
                                }) : (0, a.jsx)("div", {
                                    "data-testid": "content-block-body-without-popper",
                                    className: "text-SnapGrey500",
                                    children: (0, a.jsx)(f.g1, {
                                        field: er ? B : S,
                                        type: "rich-text"
                                    })
                                })
                            }), er && (0, a.jsxs)("div", {
                                className: d()("mt-8"),
                                children: [f.W1.isFilled.richText(G) ? (0, a.jsxs)("div", {
                                    className: d()(j().container, ei.prequalBulletParent),
                                    "data-testid": "prequal-bullet-text-1",
                                    children: [(0, a.jsx)(n.Z, {
                                        color: "primary",
                                        className: d()("mx-2")
                                    }), (0, a.jsx)(h.so, {
                                        mainContent: G,
                                        mainContentRichTextType: "rich-text",
                                        popperContent: U,
                                        mainContentColor: "text-SnapGrey500"
                                    })]
                                }) : null, f.W1.isFilled.richText(z) ? (0, a.jsxs)("div", {
                                    className: d()(j().container, ei.prequalBulletParent),
                                    "data-testid": "prequal-bullet-text-2",
                                    children: [(0, a.jsx)(n.Z, {
                                        color: "primary",
                                        className: d()("mx-2")
                                    }), (0, a.jsx)(h.so, {
                                        mainContent: z,
                                        mainContentRichTextType: "rich-text",
                                        popperContent: V,
                                        mainContentColor: "text-SnapGrey500"
                                    })]
                                }) : null, f.W1.isFilled.richText(O) ? (0, a.jsxs)("div", {
                                    className: d()(j().container, ei.prequalBulletParent),
                                    "data-testid": "prequal-bullet-text-3",
                                    children: [(0, a.jsx)(n.Z, {
                                        color: "primary",
                                        className: d()("mx-2")
                                    }), (0, a.jsx)(h.so, {
                                        mainContent: O,
                                        mainContentRichTextType: "rich-text",
                                        popperContent: Q,
                                        mainContentColor: "text-SnapGrey500"
                                    })]
                                }) : null]
                            }), !("heroPrequal" === J && !en && es) && (0, a.jsxs)("div", {
                                className: ei.buttonParent,
                                children: [W ? (0, a.jsx)(h.VD, {
                                    onClick: () => {
                                        ee.logClickEvent({
                                            click_type: "cta",
                                            placement: "hero",
                                            click_value: "get started"
                                        })
                                    },
                                    className: ei.applyButton,
                                    "data-testid": "applyButton",
                                    children: W
                                }) : null, M ? (0, a.jsx)(s.Button, {
                                    href: "/find-stores?industry=".concat(ea),
                                    variant: "secondary",
                                    children: M
                                }) : null]
                            }), P && !X ? (0, a.jsx)("div", {
                                className: ei.textBelowActionButtons,
                                "data-testid": "text_below_action_buttons",
                                children: (0, a.jsx)(f.g1, {
                                    field: P,
                                    type: "generic"
                                })
                            }) : null, (0, a.jsxs)("div", {
                                className: d()(W ? ei.applyButtonMobileParent : "", j().applyButtonMobileContainer, q ? "".concat((0, i.Lq)(q).backgroundColorClass) : "bg-SnapSand"),
                                children: [W ? (0, a.jsx)(h.VD, {
                                    onClick: () => {
                                        ee.logClickEvent({
                                            click_type: "cta",
                                            placement: "bottom anchor",
                                            click_value: "get started"
                                        })
                                    },
                                    "data-testid": "applyMobileButton",
                                    children: W
                                }) : null, P && "heroStackVariant" === J && X ? (0, a.jsx)("div", {
                                    className: ei.textBelowActionButtons,
                                    "data-testid": "text_below_action_buttons",
                                    children: (0, a.jsx)(f.g1, {
                                        field: P,
                                        type: "generic"
                                    })
                                }) : null]
                            })]
                        }), (0, a.jsx)(C, {
                            variation: J,
                            items: Y,
                            industryIndex: et,
                            isPrequal: er,
                            is_center_image: A,
                            hero_image: er ? Z : F,
                            hero_image_thumbnail_mobile: er ? E : R,
                            button_fixed_position_on_mobile: X
                        }), "heroPrequal" === J && !en && es && (0, a.jsxs)("div", {
                            className: ei.buttonParent,
                            children: [W ? (0, a.jsx)(h.VD, {
                                onClick: () => {
                                    ee.logClickEvent({
                                        click_type: "cta",
                                        placement: "hero",
                                        click_value: "get started"
                                    })
                                },
                                className: ei.applyButton,
                                "data-testid": "applyButton",
                                children: W
                            }) : null, M ? (0, a.jsx)(s.Button, {
                                href: "/find-stores?industry=".concat(ea),
                                variant: "secondary",
                                children: M
                            }) : null]
                        }), "default-slice" === J ? (0, a.jsxs)(a.Fragment, {
                            children: [(0, a.jsx)(b, {
                                size: "normal",
                                className: d()(ei.capsuleGraphic, j().heroImageGraphic),
                                "data-testid": "graphic"
                            }), (0, a.jsx)(b, {
                                size: "small",
                                className: d()(ei.capsuleGraphicMobile, j().heroImageGraphic),
                                "data-testid": "graphic mobile"
                            })]
                        }) : null]
                    })
                })
            }
        },
        43551: function(e, t, l) {
            "use strict";
            l.d(t, {
                HeroFormInternal: function() {
                    return _
                }
            });
            var a = l(57437),
                n = l(2265),
                i = l(50360),
                s = l(67198),
                r = l(16632);
            let d = r.Ry().shape({
                firstName: r.Z_().required(s.S_).clearParams(),
                lastName: r.Z_().required(s.S_).clearParams(),
                email: r.Z_().required(s.S_).email(s.xK),
                businessName: r.Z_().required(s.S_).clearParams(),
                phoneNumber: r.Z_().required(s.S_).digitsOnly().length(10, s.yH),
                zipCode: r.Z_().required(s.S_).digitsOnly().length(5, s.zA).clearParams()
            });
            var o = l(53738),
                c = l(67753),
                m = l(45223),
                x = l(2669),
                u = l(9772),
                p = l.n(u),
                h = l(18087),
                g = l(39343),
                f = l(93939),
                b = l(45037),
                v = l.n(b);
            let j = e => {
                let {
                    formWidthType: t,
                    bgColor: l,
                    formData: i,
                    onValid: s,
                    onInvalid: r
                } = e, [u, b] = (0, n.useState)(!1), j = (0, h.useTranslations)("forms_merchant_lead_form"), y = "default" === t ? "1/2" : "heroFormCompact" === t ? "1/4" : "1/2", w = "w-full md:w-" + y, {
                    handleSubmit: C,
                    control: N,
                    getValues: _,
                    formState: {
                        isValid: k
                    },
                    reset: S
                } = (0, g.cI)({
                    defaultValues: i || {
                        firstName: "",
                        lastName: "",
                        email: "",
                        businessName: "",
                        phoneNumber: "",
                        zipCode: ""
                    },
                    mode: "all",
                    resolver: (0, c.X)(d)
                }), [B, I] = (0, n.useState)(!1);
                (0, n.useEffect)(() => {
                    k && s && s(_()), !k && r && r(_())
                }, [k, s, r, _]);
                let {
                    createMerchantLead: T,
                    createMerchantLeadLoading: W
                } = (0, o.xd)(j, () => {
                    b(!0), I(!1), S()
                }, () => {
                    I(!0), S()
                }), M = async e => {
                    T({
                        formName: "SLICE_FORM",
                        data: e
                    })
                }, L = () => {
                    S(), b(!1)
                };
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsxs)("form", {
                        className: p()(v().merchantLeadFormContainer, l),
                        "data-testid": "t-merchant-lead-form",
                        onSubmit: C(M),
                        children: [B && (0, a.jsx)("div", {
                            className: "row flex justify-center",
                            children: (0, a.jsx)("div", {
                                className: "py-5 md:w-".concat("1/2" === y ? "10/12" : "1/2", " "),
                                children: (0, a.jsx)(x.InlineStatusMessage, {
                                    type: "error",
                                    text: j("formSubmissionFailed"),
                                    visible: B,
                                    title: j("formSubmissionFailedTitle")
                                })
                            })
                        }), (0, a.jsxs)("div", {
                            className: "row flex justify-center",
                            children: [(0, a.jsx)("div", {
                                className: w,
                                children: (0, a.jsx)(m.JO, {
                                    name: "firstName",
                                    control: N,
                                    className: "w-full",
                                    render: (e, t) => (0, a.jsx)(x.TextField, { ...e,
                                        fullWidth: !0,
                                        label: j("firstName"),
                                        error: t,
                                        "data-testid": "t_firstName",
                                        inputProps: {
                                            maxLength: 100
                                        }
                                    })
                                })
                            }), (0, a.jsx)("div", {
                                className: w,
                                children: (0, a.jsx)(m.JO, {
                                    name: "lastName",
                                    control: N,
                                    className: "w-full",
                                    render: (e, t) => (0, a.jsx)(x.TextField, { ...e,
                                        fullWidth: !0,
                                        label: j("lastName"),
                                        error: t,
                                        "data-testid": "t_lastName",
                                        inputProps: {
                                            maxLength: 100
                                        }
                                    })
                                })
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "row flex justify-center",
                            children: [(0, a.jsx)("div", {
                                className: w,
                                children: (0, a.jsx)(m.JO, {
                                    name: "email",
                                    control: N,
                                    className: "w-full",
                                    render: (e, t) => (0, a.jsx)(x.TextField, { ...e,
                                        fullWidth: !0,
                                        label: j("email"),
                                        error: t,
                                        "data-testid": "t_email",
                                        inputProps: {
                                            maxLength: 50
                                        }
                                    })
                                })
                            }), (0, a.jsx)("div", {
                                className: w,
                                children: (0, a.jsx)(m.JO, {
                                    name: "businessName",
                                    control: N,
                                    className: "w-full",
                                    render: (e, t) => (0, a.jsx)(x.TextField, { ...e,
                                        fullWidth: !0,
                                        label: j("companyName"),
                                        error: t,
                                        "data-testid": "t_companyName",
                                        inputProps: {
                                            maxLength: 100
                                        }
                                    })
                                })
                            })]
                        }), (0, a.jsxs)("div", {
                            className: "row flex justify-center",
                            children: [(0, a.jsx)("div", {
                                className: w,
                                children: (0, a.jsx)(m.JO, {
                                    name: "phoneNumber",
                                    control: N,
                                    className: "w-full",
                                    render: (e, t) => (0, a.jsx)(x.FormattedTextField, { ...e,
                                        fullWidth: !0,
                                        label: j("phoneNo"),
                                        error: t,
                                        "data-testid": "t_phoneNo",
                                        mask: "000-000-0000",
                                        isPassword: !1,
                                        maskedValue: !1,
                                        inputProps: {
                                            maxLength: 10
                                        }
                                    })
                                })
                            }), (0, a.jsx)("div", {
                                className: w,
                                children: (0, a.jsx)(m.JO, {
                                    name: "zipCode",
                                    control: N,
                                    className: "w-full",
                                    render: (e, t) => (0, a.jsx)(x.TextField, { ...e,
                                        fullWidth: !0,
                                        label: j("zipCode"),
                                        error: t,
                                        "data-testid": "t_zipCode",
                                        inputProps: {
                                            maxLength: 5
                                        }
                                    })
                                })
                            })]
                        }), (0, a.jsx)("div", {
                            className: "row flex justify-center mt-4",
                            children: (0, a.jsx)("div", {
                                className: p()("partnerLeadForm" !== t && "md:w-1/6 sm:w-full", "partnerLeadForm" === t && "w-full mt-3 md:mt-8"),
                                children: (0, a.jsx)(x.Button, {
                                    className: p()("partnerLeadForm" !== t && "w-full md:w-auto", "partnerLeadForm" === t && "w-full"),
                                    variant: "primary",
                                    disabled: !k || W,
                                    "data-testid": "t_submitButton",
                                    type: "submit",
                                    children: j("submitButton")
                                })
                            })
                        })]
                    }), u && (0, a.jsx)(x.SnapDialog, {
                        title: "",
                        id: "lead-form-success-dialog",
                        "data-testid": "leadFormSuccessDialog",
                        open: u,
                        hideCloseButton: !0,
                        maxWidth: "md",
                        fullScreenOnMobile: !1,
                        centered: !0,
                        onClose: () => L(),
                        className: p()("text-left"),
                        PaperProps: {
                            style: {
                                background: "linear-gradient(0deg, #FFF 70%, #1B844A 0%)"
                            }
                        },
                        children: (0, a.jsx)(f.bA, {
                            onClose: L
                        })
                    })]
                })
            };
            (0, i.zc)("forms_merchant_lead_form", e => l(35984)("./".concat(e, ".json")));
            var y = l(27308),
                w = l(29637);
            let C = (e, t) => {
                    let l = N(t);
                    return l[e] || l.default
                },
                N = e => {
                    let {
                        background_color: t
                    } = e, l = t ? (0, w.Lq)(t).backgroundColorClass : "bg-SnapDarkBlue", a = "white" === t ? "border-SnapDarkBlue border" : "", n = "dark-blue" === t ? "text-SnapLightBlue" : "text-SnapDarkBlue", i = "dark-blue" === t ? "text-SnapWhite" : "text-SnapDarkBlue", s = "dark-blue" === t ? "text-SnapWhite" : "text-SnapGrey500";
                    return {
                        default: {
                            mainWrapper: "sm:my-0 py-9 md:py-10 sm:px-4 md:text-center " + l,
                            innerWrapper: "snap-container",
                            contentSection: "w-full",
                            titleDiv: "mb-2 md:mb-4 headingMHeavy md:headingXL " + n,
                            descriptionDiv: "bodyFont md:headingM md:mb-6 " + s,
                            formWrapper: "w-full"
                        },
                        heroFormCompact: {
                            mainWrapper: "sm:my-0 py-9 md:py-10 sm:px-4 md:text-center " + l,
                            innerWrapper: "snap-container",
                            contentSection: "w-full",
                            titleDiv: "mb-2 md:mb-4 headingMHeavy md:headingXL " + n,
                            descriptionDiv: "bodyFont md:headingM md:mb-6 " + s,
                            formWrapper: "w-full"
                        },
                        partnerLeadForm: {
                            mainWrapper: "my-0 md:my-6 sm:pt-12 py-9 md:py-20 md:text-center md:rounded-[40px] " + l,
                            innerWrapper: "snap-container flex flex-col md:flex-row w-full gap-5 m-auto items-center",
                            contentSection: "md:w-1/2 text-left",
                            titleDiv: "smallHeadlineMediumH1_mktg md:largeHeadlineRegularH2_mktg mb-6 md:mb-12 " + i,
                            descriptionDiv: "largeBodyRegularS_mktg md:largeBodyMediumM_mktg mb-6 " + s,
                            footNoteDiv: "largeBodyRegularS_mktg md:largeBodyMediumM_mktg md:mb-6 " + s,
                            formWrapper: "md:w-1/2 bg-SnapWhite rounded-[20px] p-6 text-left [&>form]:pb-0 " + a
                        }
                    }
                };

            function _(e) {
                let {
                    variation: t,
                    index: l,
                    title: n,
                    description: i,
                    background_color: s,
                    foot_note: r
                } = e, d = (0, h.useTranslations)("forms_merchant_lead_form"), o = C(t, {
                    background_color: s
                });
                return (0, a.jsx)(f.eT, {
                    "data-testid": "hero-form",
                    "data-slice-index": l,
                    className: o.mainWrapper,
                    children: (0, a.jsxs)("div", {
                        className: o.innerWrapper,
                        children: [(0, a.jsxs)("div", {
                            className: o.contentSection,
                            children: [(0, a.jsx)("h1", {
                                className: o.titleDiv,
                                children: y.W1.asText(n)
                            }), (0, a.jsx)("h4", {
                                className: o.descriptionDiv,
                                children: y.W1.asText(i)
                            }), "partnerLeadForm" === t && r && (0, a.jsx)("h4", {
                                className: o.footNoteDiv,
                                children: y.W1.asText(r)
                            })]
                        }), (0, a.jsxs)("div", {
                            className: o.formWrapper,
                            children: ["partnerLeadForm" === t && (0, a.jsx)("h3", {
                                className: "largeHeadlineMediumH6_mktg md:headingM",
                                children: d("formHelperText")
                            }), (0, a.jsx)(j, {
                                formWidthType: t,
                                bgColor: s
                            })]
                        })]
                    })
                })
            }
        },
        78766: function(e, t, l) {
            "use strict";
            l.d(t, {
                HorizontalStorytellingCarouselInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(27308),
                s = l(9772),
                r = l.n(s),
                d = l(9318),
                o = l(2265),
                c = l(93939),
                m = l(52933),
                x = l(26037),
                u = l.n(x);

            function p(e) {
                let {
                    index: t,
                    title: l,
                    items: n
                } = e;
                return (0, a.jsxs)(c.eT, {
                    "data-testid": "horizontal-storytelling-carousel-wrapper",
                    "data-slice-index": t,
                    className: r()(u().horizontalStorytellingCarouselRoot),
                    children: [(0, a.jsx)("div", {
                        className: "mb-12 flex md:justify-center sm:justify-start text-SnapDarkBlue snap-container",
                        children: (0, a.jsx)(i.g1, {
                            field: l,
                            type: "story"
                        })
                    }), (0, a.jsx)(g, {
                        items: n
                    })]
                })
            }
            let h = e => {
                    let {
                        selected: t,
                        onClick: l
                    } = e;
                    return (0, a.jsx)("button", {
                        "aria-label": "carousel button",
                        className: r()(u().embla__dot, t ? u().isSelected : ""),
                        type: "button",
                        onClick: l
                    })
                },
                g = e => {
                    let {
                        items: t
                    } = e, [l, s] = (0, d.Z)({
                        skipSnaps: !1
                    }), [c, x] = (0, o.useState)(0), [p, g] = (0, o.useState)([]), f = (0, o.useCallback)(e => null == s ? void 0 : s.scrollTo(e), [s]), b = (0, o.useCallback)(() => {
                        s && x(s.selectedScrollSnap())
                    }, [s]);
                    return (0, o.useEffect)(() => {
                        if (s) return b(), g(s.scrollSnapList()), s.on("select", b),
                            function() {
                                s.off("select", b)
                            }
                    }, [s, b]), (0, a.jsxs)("div", {
                        className: "snap-container sm:w-full",
                        children: [(0, a.jsx)("div", {
                            ref: l,
                            children: (0, a.jsx)("div", {
                                className: u().embla__container,
                                children: null == t ? void 0 : t.map((e, l) => (0, a.jsx)("div", {
                                    "data-testid": "slide",
                                    className: r()(u().embla__slide, l === t.length - 1 ? "pr-0" : "pr-5", "md:pr-0"),
                                    children: (0, a.jsxs)("div", {
                                        className: r()("row", "items-center", "md:justify-center"),
                                        children: [(0, a.jsx)("div", {
                                            className: "md:w-5/12 md:ml-[8.33333333%]",
                                            children: (0, a.jsxs)("div", {
                                                className: "md:px-4 lg:px-6",
                                                children: [(0, a.jsx)(n.ColoredTag, {
                                                    className: "lg:mb-5 sm:mb-4",
                                                    backgroundColor: null == e ? void 0 : e.tag_color,
                                                    text: null == e ? void 0 : e.tag_name
                                                }), (0, a.jsx)("div", {
                                                    className: "text-SnapDarkBlue pb-2",
                                                    children: (0, a.jsx)(i.g1, {
                                                        field: null == e ? void 0 : e.header_title,
                                                        type: "story"
                                                    })
                                                }), (0, a.jsx)(i.g1, {
                                                    field: null == e ? void 0 : e.header_description,
                                                    type: "story"
                                                })]
                                            })
                                        }), (0, a.jsx)("div", {
                                            className: r()("md:block md:w-1/2", "hidden"),
                                            children: (0, a.jsx)("div", {
                                                className: "md:px-3 lg:px-4",
                                                children: (0, a.jsx)(m.C, {
                                                    image: null == e ? void 0 : e.image,
                                                    width: 686,
                                                    height: 880
                                                })
                                            })
                                        })]
                                    })
                                }, l))
                            })
                        }), (0, a.jsx)("div", {
                            className: r()(u().embla__dots, "pt-3", "pb-3"),
                            "data-testid": "embla_dots",
                            children: p.map((e, t) => (0, a.jsx)("div", {
                                className: "bar-btn",
                                "data-testid": "bar-btn",
                                children: (0, a.jsx)(h, {
                                    selected: t === c,
                                    onClick: () => f(t)
                                })
                            }, t))
                        })]
                    })
                }
        },
        76809: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                JobOpenings: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(29637),
                i = l(2669),
                s = l(9772),
                r = l.n(s),
                d = l(2265),
                o = l(31059),
                c = l(27308),
                m = l(93939);

            function x(e) {
                let {
                    index: t,
                    slice: {
                        primary: l
                    }
                } = e, [s, x] = (0, d.useState)(!1), {
                    jo_header: u,
                    jo_header_color: p,
                    jo_sub_header: h,
                    jo_sub_header_bg_color: g,
                    jo_description: f,
                    jo_description_color: b
                } = l;
                return (0, d.useEffect)(() => {
                    let e = document.getElementById("job-openings");
                    if (!e) {
                        let e = document.createElement("script");
                        e.type = "text/javascript", e.src = "https://boards.greenhouse.io/embed/job_board/js?for=".concat(o.appConfig.jobOpeningsEndpoint), e.id = "job-openings", e.onload = () => {
                            x(!0)
                        }, document.body.appendChild(e)
                    }
                    if (e && s && window.Grnhse) {
                        window.Grnhse.Iframe.load();
                        return
                    }
                    e && !s && x(!0)
                }, [s]), (0, a.jsx)(m.eT, {
                    className: "snap-container",
                    "data-testid": "job-openings-slice",
                    "data-slice-index": t,
                    children: (0, a.jsxs)("div", {
                        className: r()("row"),
                        children: [(0, a.jsxs)("div", {
                            className: r()("md:w-1/2", "mb-6", "md:mb-0", "self-start"),
                            children: [h && (0, a.jsx)(i.ColoredTag, {
                                className: "mb-5",
                                backgroundColor: g,
                                text: h
                            }), (0, a.jsx)("span", {
                                className: (0, n.Lq)(p).textColorClass,
                                children: (0, a.jsx)(c.g1, {
                                    field: u,
                                    type: "rich-text"
                                })
                            }), (0, a.jsx)("span", {
                                className: (0, n.Lq)(b).textColorClass,
                                children: (0, a.jsx)(c.g1, {
                                    field: f,
                                    type: "rich-text"
                                })
                            })]
                        }), s && (0, a.jsx)("div", {
                            className: "md:w-1/2",
                            children: (0, a.jsx)("div", {
                                id: "grnhse_app"
                            })
                        })]
                    })
                })
            }
        },
        28465: function(e, t, l) {
            "use strict";
            l.d(t, {
                LeaseAndLoanCardsInternal: function() {
                    return c
                }
            });
            var a = l(57437),
                n = l(29637),
                i = l(9772),
                s = l.n(i),
                r = l(27308),
                d = l(93939),
                o = l(52933);

            function c(e) {
                let {
                    index: t,
                    title: l,
                    show_header_disclaimer: i,
                    header_disclaimer_text: c,
                    body: m,
                    show_body_disclaimer: x,
                    body_disclaimer_text: u,
                    items: p
                } = e;
                return (0, a.jsx)(d.eT, {
                    "data-testid": "lease-and-loan-cards-slice",
                    "data-slice-index": t,
                    className: "snap-container",
                    children: (0, a.jsx)("div", {
                        "data-testid": "lease-and-loan-cards-container",
                        className: "snap-row flex-col sm:flex-row",
                        children: (0, a.jsxs)("div", {
                            "data-testid": "content-section",
                            className: s()("w-full lg:px-4 md:px-3 sm:px-4 text-center"),
                            children: [(0, a.jsxs)("div", {
                                className: "md:w-3/5 lg:w-3/5 mx-auto",
                                "data-testid": "header",
                                children: [(0, a.jsx)("div", {
                                    className: "headingL md:headingXL text-SnapDarkBlue",
                                    "data-testid": "slice-title",
                                    children: i && r.W1.isFilled.richText(c) && r.W1.isFilled.richText(l) ? (0, a.jsx)(d.so, {
                                        mainContent: l,
                                        mainContentRichTextType: "story",
                                        popperContent: c,
                                        mainContentColor: "text-SnapDarkBlue"
                                    }) : (0, a.jsx)("div", {
                                        "data-testid": "title-without-popper",
                                        className: "headingL md:headingXL text-SnapDarkBlue",
                                        children: r.W1.isFilled.richText(l) ? (0, a.jsx)(r.g1, {
                                            field: l,
                                            type: "story"
                                        }) : null
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "bodyFont md:headingM text-SnapGrey500",
                                    "data-testid": "sub-title",
                                    children: x && r.W1.isFilled.richText(u) && r.W1.isFilled.richText(m) ? (0, a.jsx)(d.so, {
                                        mainContent: m,
                                        mainContentRichTextType: "story",
                                        popperContent: u
                                    }) : r.W1.isFilled.richText(m) ? (0, a.jsx)("div", {
                                        className: "bodyFont md:headingM text-SnapGrey500",
                                        "data-testid": "sub-title",
                                        children: (0, a.jsx)(r.g1, {
                                            field: m,
                                            type: "story"
                                        })
                                    }) : null
                                })]
                            }), (0, a.jsx)("div", {
                                "data-testid": "cardsContainer",
                                className: "grid xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 justify-between",
                                children: p && (null == p ? void 0 : p.length) > 0 && (null == p ? void 0 : p.map((e, t) => {
                                    var l;
                                    let {
                                        card_image: i,
                                        card_description: d,
                                        card_background_color: c
                                    } = e;
                                    return r.W1.isFilled.richText(d) ? (0, a.jsxs)("div", {
                                        "data-testid": "repeatable-card",
                                        className: s()(c ? null === n.Lq || void 0 === n.Lq ? void 0 : null === (l = (0, n.Lq)(c)) || void 0 === l ? void 0 : l.backgroundColorClass : "", "mt-5 p-8 text-center rounded-[16px]"),
                                        children: [r.W1.isFilled.image(i) ? (0, a.jsx)("div", {
                                            className: "image-container text-center mb-4",
                                            children: (0, a.jsx)(o.C, {
                                                className: "d-block m-auto",
                                                image: i,
                                                width: 149,
                                                height: 74
                                            })
                                        }) : null, r.W1.isFilled.richText(null == e ? void 0 : e.card_description) ? (0, a.jsx)("div", {
                                            children: (0, a.jsx)(r.g1, {
                                                field: null == e ? void 0 : e.card_description,
                                                type: "story"
                                            })
                                        }) : null]
                                    }, t) : null
                                }))
                            })]
                        })
                    })
                })
            }
        },
        96009: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                LogosSlice: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(2669),
                s = l(93939),
                r = l(52933),
                d = l(4967),
                o = l(9772),
                c = l.n(o),
                m = l(9318),
                x = l(2265);

            function u(e) {
                let {
                    index: t,
                    slice: {
                        primary: l,
                        items: o,
                        variation: u
                    }
                } = e, {
                    background_color: p,
                    header_title: h,
                    header_title_color: g,
                    sub_header: f,
                    sub_header_color: b,
                    button_label: v,
                    button_link: j,
                    button_variant: y,
                    is_horizontal_scroll: w,
                    logo_desktop_height: C,
                    logo_desktop_width: N,
                    logo_mobile_height: _,
                    logo_mobile_width: k
                } = l, S = (0, i.useHandHeld)(), [B] = (0, m.Z)({
                    align: "start",
                    startIndex: 0
                }), I = (0, x.useCallback)((e, t) => {
                    let l = S ? null != k ? k : 270 : null != N ? N : 270,
                        i = S ? null != _ ? _ : 43 : null != C ? C : 58,
                        s = S ? (0, a.jsx)(r.C, {
                            image: null == e ? void 0 : e.logo,
                            group: "mobile",
                            groupImage: null == e ? void 0 : e.logo,
                            width: l,
                            height: i,
                            shouldSetHeightToAuto: !1,
                            shouldSetFullWidth: !1
                        }) : (0, a.jsx)(r.C, {
                            image: null == e ? void 0 : e.logo,
                            width: l,
                            height: i,
                            shouldSetHeightToAuto: !1,
                            shouldSetFullWidth: !1
                        });
                    return (0, a.jsx)("span", {
                        "data-testid": "logo-item",
                        className: "md:mb-0 md:mr-4",
                        children: n.W1.isFilled.link(null == e ? void 0 : e.logo_link) ? (0, a.jsx)(n.MI, {
                            link: null == e ? void 0 : e.logo_link,
                            children: s
                        }) : s
                    }, t)
                }, [S, C, N, _, k]);
                return (0, a.jsx)(s.eT, {
                    "data-testid": "logos-slice",
                    "data-slice-index": t,
                    children: (0, a.jsxs)("div", {
                        className: "snap-container p-4 md:p-8",
                        style: {
                            backgroundColor: null != p ? p : d.colors.SnapSand
                        },
                        children: [n.W1.isFilled.richText(h) && !S ? (0, a.jsx)("div", {
                            className: c()("text-left md:text-center", "withCta" === u ? "sm:mx-2 mb-3 md:mb-5" : "sm:mx-4 mb-6 md:mb-10"),
                            style: {
                                color: null != g ? g : d.colors.SnapDarkBlue
                            },
                            children: (0, a.jsx)(n.g1, {
                                field: h,
                                type: "heading1-variant"
                            })
                        }) : null, n.W1.isFilled.richText(f) && !S ? (0, a.jsx)("div", {
                            className: "md:text-center sm:mx-2 sm:mb-8 [&>p]:headingS md:[&>p]:headingM",
                            style: {
                                color: null != b ? b : d.colors.SnapDarkBlue
                            },
                            children: (0, a.jsx)(n.g1, {
                                field: f,
                                type: "rich-text"
                            })
                        }) : null, (0, a.jsx)("div", {
                            children: (0, a.jsx)("div", {
                                children: o && o.length ? (0, a.jsx)("div", {
                                    className: c()("py-0 md:py-10 overflow-hidden"),
                                    ref: w ? B : null,
                                    children: (0, a.jsx)("div", {
                                        "data-testid": "logos-wrapper",
                                        className: c()(w ? "flex flex-row w-[90vw]" : "grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-20 text-center", {
                                            "mb-8": "withCta" === u
                                        }),
                                        children: o.map((e, t) => I(e, t))
                                    })
                                }) : null
                            })
                        }), "withCta" === u && n.W1.isFilled.link(j) && v && y ? (0, a.jsx)("div", {
                            className: "md:flex md:justify-center",
                            children: (0, a.jsx)(n.wz, {
                                label: v,
                                "data-testid": "store-redirect-button",
                                link: j,
                                className: "flex md:inline-block flex-col",
                                showButton: !0,
                                variant: y
                            })
                        }) : null]
                    })
                })
            }
        },
        88213: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                MarketplaceProductCategoriesGrid: function() {
                    return j
                }
            });
            var a = l(57437),
                n = l(93939),
                i = l(27308),
                s = l(50360),
                r = l(2669),
                d = l(4967),
                o = l(9772),
                c = l.n(o),
                m = l(16463),
                x = l(77183),
                u = l(2265);
            let p = e => {
                    let t = h();
                    return t[e] || t["default-slice"]
                },
                h = () => ({
                    "default-slice": {
                        mainSliceContainer: "py-4 md:py-1 md:rounded-[25px]",
                        innerSliceContainer: "snap-container my-8 md:mt-20 md:mb-16",
                        marketplaceProductCategoriesGridDiv: "md:flex md:flex-row justify-between items-center text-SnapDarkBlue [&>*:not(div)]:font-medium md:[&>*:not(div)]:font-normal [&>*:not(div)]:text-[38px] md:[&>*:not(div)]:text-[60px] [&>*:not(div)]:leading-[44px] md:[&>*:not(div)]:leading-[72px]",
                        tabContainer: "flex w-full md:w-[334px] rounded-xl p-1 [&>button>div>span]:pl-0",
                        marketplaceProductCategoriesGridSection: "row md:flex-wrap pt-10 px-3 md:px-0 justify-center grid grid-cols-1 grid-cols-2 md:grid-cols-4 gap-4",
                        ProductCategoriesGridContainer: "rounded-xl bg-white w-full h-[220px] m-auto md:w-full md:h-[201px] [&>div::nth-last-child()]:mr-0 border-4 border-[#F5F5F5] flex flex-col text-left items-left shrink",
                        ProductCategoriessInnerDiv: "text-center text-[18px] leading-[24px] pb-4 text-SnapNeutral950",
                        segmentedControlComponent: "w-[48.8%] rounded-lg m-0.5 [&>*]:text-[14px] [&>*]:font-medium border-none hover:bg-transparent text-[#4B5563]  [&.segmentedControlActiveButton]:text-SnapWhite [&.segmentedControlActiveButton]:bg-SnapBlue",
                        imageContainer: "m-auto text-center"
                    }
                });
            var g = l(52933);
            let f = e => {
                let {
                    card: t
                } = e;
                if (!t) return null;
                let {
                    image: l,
                    image_label: n,
                    link: s
                } = t, d = p("default-slice");
                return (0, a.jsx)(r.RenderIf, {
                    condition: i.W1.isFilled.link(s),
                    children: (0, a.jsxs)(x.rU, {
                        href: i.W1.asLink(s),
                        className: d.ProductCategoriesGridContainer,
                        "data-testid": "MarketplaceProductCategoriesItem",
                        children: [(0, a.jsx)(r.RenderIf, {
                            condition: i.W1.isFilled.image(l),
                            children: (0, a.jsx)("div", {
                                className: d.imageContainer,
                                children: (0, a.jsx)(g.C, {
                                    image: l,
                                    width: 144,
                                    height: 132,
                                    fallbackAlt: "Product categories image"
                                })
                            })
                        }), (0, a.jsx)(r.RenderIf, {
                            condition: n,
                            children: (0, a.jsx)("div", {
                                "data-testid": "product-categories-grid-subheading",
                                className: d.ProductCategoriessInnerDiv,
                                children: n
                            })
                        })]
                    })
                })
            };
            var b = l(83526);
            let v = e => {
                    let {
                        activeIndex: t,
                        className: l,
                        activeSegment: n,
                        setActiveSegment: i
                    } = e, s = (0, b.useTranslations)(), d = s("shared.BybrandsLabel"), o = s("shared.ByCategoryLabel"), c = p("default-slice");
                    return (0, a.jsx)(r.SegmentedControl, {
                        items: [{
                            label: d
                        }, {
                            label: o
                        }],
                        onSelect: e => i(0 === e ? "brands" : "category"),
                        activeItemIndex: t,
                        size: "normal",
                        className: c.segmentedControlComponent,
                        wrapperClassName: c.tabContainer
                    })
                },
                j = e => {
                    var t, l, o;
                    let {
                        slice: h
                    } = e, {
                        primary: g
                    } = h || {}, b = p("default-slice"), j = (0, s.bu)(null == g ? void 0 : g.top_background_color) || d.colors.SnapWhite, y = (0, s.bu)(null == g ? void 0 : g.bottom_background_color) || d.colors.SnapWhite, w = (0, m.useSearchParams)(), C = (0, x.tv)(), N = (0, x.jD)(), _ = w.get("segment") || "brands", [k, S] = (0, u.useState)(_), B = e => {
                        S(e), C.push("".concat(N, "?segment=").concat(e), {
                            scroll: !1
                        })
                    };
                    return (0, u.useEffect)(() => {
                        S(_)
                    }, [_]), (0, a.jsx)("div", {
                        "data-testid": "product-categories-grid-slice",
                        style: {
                            background: "linear-gradient(to bottom, ".concat(j, " 50%, ").concat(y, " 50%)")
                        },
                        children: (0, a.jsx)("div", {
                            className: c()(b.mainSliceContainer, (null == g ? void 0 : g.background_color) ? (0, s.dF)(null == g ? void 0 : g.background_color).backgroundColorClass : "bg-SnapYellow"),
                            children: (0, a.jsxs)(n.eT, {
                                className: b.innerSliceContainer,
                                children: [(0, a.jsx)(r.RenderIf, {
                                    condition: (null == g ? void 0 : null === (t = g.heading) || void 0 === t ? void 0 : t.length) > 0,
                                    children: (0, a.jsxs)("div", {
                                        className: b.marketplaceProductCategoriesGridDiv,
                                        "data-testid": "product-categories-grid-heading",
                                        children: [(0, a.jsx)(i.g1, {
                                            field: null == g ? void 0 : g.heading
                                        }), (0, a.jsx)(v, {
                                            activeIndex: "brands" === k ? 0 : 1,
                                            activeSegment: k,
                                            setActiveSegment: e => B(e)
                                        })]
                                    })
                                }), (0, a.jsx)(r.RenderIf, {
                                    condition: "brands" === k && (null == g ? void 0 : null === (l = g.brand_cards) || void 0 === l ? void 0 : l.length) > 0,
                                    children: (0, a.jsx)("section", {
                                        className: b.marketplaceProductCategoriesGridSection,
                                        children: g.brand_cards.map((e, t) => (0, a.jsx)(f, {
                                            card: e
                                        }, t))
                                    })
                                }), (0, a.jsx)(r.RenderIf, {
                                    condition: "category" === k && (null == g ? void 0 : null === (o = g.category_cards) || void 0 === o ? void 0 : o.length) > 0,
                                    children: (0, a.jsx)("section", {
                                        className: b.marketplaceProductCategoriesGridSection,
                                        children: g.category_cards.map((e, t) => (0, a.jsx)(f, {
                                            card: e
                                        }, t))
                                    })
                                })]
                            })
                        })
                    })
                }
        },
        18575: function(e, t, l) {
            "use strict";
            l.d(t, {
                MultiRowsFeaturedCardsInternal: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(9772),
                s = l.n(i),
                r = l(50360);
            let d = (e, t) => {
                    let l = o(t);
                    return l[e] || l["default-slice"]
                },
                o = e => {
                    let {
                        background_color: t,
                        heading_text_color: l,
                        sub_heading_text_color: a
                    } = e || {}, n = t ? (0, r.dF)(t).backgroundColorClass : "bg-SnapBlue", i = l ? (0, r.uu)(l).textColorClass : "text-white", s = a ? (0, r.uu)(a).textColorClass : "text-white";
                    return {
                        "default-slice": {
                            mainSliceContainer: "py-[48px] md:px-[30px] lg:p-[108px] md:rounded-[40px] ".concat(n),
                            headingContainer: "text-left mb-6 md:mb-8 lg:mb-12 [&>*]:smallHeadlineMediumH1_mktg md:[&>*]:largeHeadlineRegularH2_mktg",
                            headingTextColor: i,
                            subHeadingContainer: "text-left mb-8 md:mb-12 lg:mb-16 text-base md:text-lg lg:text-xl opacity-90",
                            subHeadingTextColor: s,
                            cardsContainer: "grid grid-cols-1 lg:grid-cols-2 gap-[20px] md:gap-[52px]",
                            cardContainer: "bg-white rounded-xl shadow-lg flex flex-col h-full",
                            cardContent: "flex flex-col h-full",
                            cardHeader: "flex m-3 mb-4 lg:m-[16px] lg:mb-[32px] bg-SnapNeutral50 rounded-lg md:rounded-xl lg:rounded-[24px] border border-SnapNeutral200",
                            cardText: "flex flex-col flex-grow mx-4 md:mx-6 lg:mx-[40px]",
                            cardTitle: "headingSRegular_mktg md:headingMRegular_mktg text-SnapDarkBlue",
                            cardDescription: "smallBodyRegularM_mktg md:smallBodyRegularL_mktg text-SnapDarkBlue"
                        }
                    }
                };
            var c = l(4967),
                m = l(27308);
            let x = e => {
                    let {
                        card: t,
                        card_background_color: l,
                        card_heading_text_color: n,
                        card_description_text_color: i,
                        icon_size: o,
                        icon_position: x,
                        cardIndex: u,
                        totalCards: p
                    } = e, {
                        icon: h,
                        image: g,
                        title: f,
                        description: b
                    } = t || {}, v = d("default-slice"), j = (0, r.dF)(l).backgroundColorClass || c.colors.SnapWhite, y = m.W1.isFilled.image(h) && (0, a.jsx)("div", {
                        className: "w-[25%] sm:w-[30%] flex flex-shrink-0 items-center justify-center p-2 sm:p-3 md:p-4",
                        children: (0, a.jsx)("div", {
                            className: "small" === o ? "w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24" : "medium" === o ? "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28" : "large" === o ? "w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32" : "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28",
                            children: (0, a.jsx)(m.Cx, {
                                fallbackAlt: "Card icon",
                                image: h,
                                height: 54,
                                width: 88,
                                className: "w-full h-full object-contain"
                            })
                        })
                    }), w = m.W1.isFilled.image(g) && (0, a.jsx)("div", {
                        className: "flex-1",
                        children: (0, a.jsx)(m.Cx, {
                            fallbackAlt: "Card image",
                            image: g,
                            height: 304,
                            width: 376,
                            className: "w-full h-full object-cover rounded-lg sm:rounded-xl md:rounded-[24px]"
                        })
                    }), C = m.W1.isFilled.richText(f) && (0, a.jsx)("div", {
                        "data-testid": "featured-card-title",
                        className: s()(v.cardTitle, n && (0, r.uu)(n).textColorClass),
                        children: (0, a.jsx)(m.g1, {
                            field: f,
                            type: "rich-text"
                        })
                    }), N = m.W1.isFilled.richText(b) && (0, a.jsx)("div", {
                        "data-testid": "featured-card-description",
                        className: s()(v.cardDescription, i && (0, r.uu)(i).textColorClass),
                        children: (0, a.jsx)(m.g1, {
                            field: b,
                            type: "styled-heading"
                        })
                    });
                    return (0, a.jsx)("div", {
                        "data-testid": "featured-card-item",
                        className: s()(v.cardContainer, j),
                        children: (0, a.jsxs)("div", {
                            className: v.cardContent,
                            children: [(0, a.jsx)("div", {
                                className: v.cardHeader,
                                "data-testid": "card-header",
                                children: "left" == ("left" === x ? "left" : "right" === x ? "right" : u % 2 == 0 ? "left" : "right") ? (0, a.jsxs)(a.Fragment, {
                                    children: [y, w]
                                }) : (0, a.jsxs)(a.Fragment, {
                                    children: [w, y]
                                })
                            }), (0, a.jsxs)("div", {
                                className: v.cardText,
                                children: [C, N]
                            })]
                        })
                    })
                },
                u = e => {
                    let {
                        index: t,
                        heading: l,
                        heading_text_color: i,
                        sub_heading: r,
                        sub_heading_text_color: o,
                        featured_card: c,
                        background_color: u,
                        card_background_color: p,
                        card_heading_text_color: h,
                        card_description_text_color: g,
                        icon_size: f,
                        icon_position: b
                    } = e;
                    (0, n.useHandHeld)();
                    let v = d("default-slice", {
                        background_color: u,
                        heading_text_color: i,
                        sub_heading_text_color: o
                    });
                    return (0, a.jsx)("div", {
                        "data-testid": "multi-rows-featured-cards-slice",
                        className: s()(v.mainSliceContainer),
                        children: (0, a.jsxs)("div", {
                            className: s()("snap-container"),
                            children: [(0, a.jsx)(n.RenderIf, {
                                condition: m.W1.isFilled.richText(l),
                                children: (0, a.jsx)("div", {
                                    className: s()(v.headingContainer, v.headingTextColor),
                                    "data-testid": "multi-rows-featured-cards-heading",
                                    children: (0, a.jsx)(m.g1, {
                                        field: l,
                                        type: "rich-text"
                                    })
                                })
                            }), (0, a.jsx)(n.RenderIf, {
                                condition: m.W1.isFilled.richText(r),
                                children: (0, a.jsx)("div", {
                                    className: s()(v.subHeadingContainer, v.subHeadingTextColor),
                                    "data-testid": "multi-rows-featured-cards-subheading",
                                    children: (0, a.jsx)(m.g1, {
                                        field: r,
                                        type: "rich-text"
                                    })
                                })
                            }), (0, a.jsx)(n.RenderIf, {
                                condition: (null == c ? void 0 : c.length) > 0,
                                children: (0, a.jsx)("div", {
                                    className: v.cardsContainer,
                                    children: null == c ? void 0 : c.map((e, t) => (0, a.jsx)(x, {
                                        card: e,
                                        card_background_color: p,
                                        card_heading_text_color: h,
                                        card_description_text_color: g,
                                        icon_size: f,
                                        icon_position: b,
                                        cardIndex: t,
                                        totalCards: null == c ? void 0 : c.length
                                    }, t))
                                })
                            })]
                        })
                    })
                }
        },
        79165: function(e, t, l) {
            "use strict";
            l.d(t, {
                NewHeroSliceInternal: function() {
                    return j
                }
            });
            var a = l(57437),
                n = l(71141),
                i = l(50360),
                s = l(60019),
                r = l(29637),
                d = l(2669),
                o = l(9772),
                c = l.n(o),
                m = l(49582),
                x = l(66098),
                u = l(18087),
                p = l(2265);
            l(75921);
            var h = l(99017),
                g = l.n(h);
            let f = (e, t) => {
                    let l = b(t);
                    return l[e] || l.default
                },
                b = e => {
                    let {
                        button_fixed_position_on_mobile: t,
                        secondary_button_label_color: l,
                        secondary_button_background_color: a
                    } = e;
                    return {
                        default: {
                            heroContentParent: "flex flex-col-reverse md:flex-row w-full snap-container m-auto",
                            heroContent: "px-4 my-6 mt-0 w-full md:mt-[20px] md:w-1/2",
                            heroTitle: "flex row [&>*]:headingXL [&>*]:md:displayFont [&>*]:font-medium [&>*]:md:font-normal [&>*]:text-[44px] [&>*]:leading-[48px] [&>*]:text-center [&>*]:md:text-[66px] [&>*]:md:leading-[66px] [&>*]:lg:text-[96px] [&>*]:lg:leading-[96px] [&>*]:md:text-left",
                            heroSubtitle: "md:mb-8 mb-0 [&>*]:headingXL [&>*]:md:displayFont [&>*]:font-medium [&>*]:md:font-normal [&>*]:text-[44px] [&>*]:leading-[48px] [&>*]:text-center [&>*]:md:text-[66px] [&>*]:md:leading-[66px] [&>*]:lg:text-[96px] [&>*]:lg:leading-[96px] [&>*]:md:text-left",
                            heroMobileTitle: "hidden",
                            topBlueTitle: "text-SnapDarkBlue",
                            heroBodyContent: "[&>*]:text-[16px] [&>*]:px-12 md:[&>*]:px-0 md:[&>*]:pr-6",
                            buttonParent: "flex flex-col md:flex-row mt-6",
                            applyButton: t ? "md:hidden lg:flex width justify-center" : "md:block",
                            secondaryButton: (l ? (0, r.Lq)(l).textColorClass : "text-SnapDarkBlue") + " mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue border-1 " + (a ? (0, r.Lq)(a).backgroundColorClass : "bg-SnapWhite"),
                            applyButtonMobileParent: t ? "flex flex-col block lg:hidden px-4 py-3 bg-SnapSand" : "hidden",
                            textContentBelowActionButton: "text-SnapGrey500 mt-4 [&>p]:text-[12px] leading-[16px] text-center md:text-left",
                            box: "w-full md:w-[386px] mt-7 md:mt-16",
                            boxContent: "flex flex-col md:flex-row",
                            newHeroGreyBox: "[&>p]:inter-400 [&>p]:mb-0 px-10 md:p-4",
                            imageContainer: "images-block w-full md:w-1/2"
                        }
                    }
                };
            var v = l(27308);

            function j(e) {
                var t;
                let {
                    hero_title: l,
                    hero_title_color: o,
                    mobile_hero_title: h,
                    mobile_hero_title_color: b,
                    hero_subtitle: j,
                    hero_subtitle_color: y,
                    body_text: w,
                    body_text_color: C,
                    apply_button_label: N,
                    button_url_link: _,
                    apply_button_label_color: k,
                    apply_button_background_color: S,
                    action: B,
                    secondary_button_label: I,
                    secondary_button_url: T,
                    secondary_button_label_color: W,
                    secondary_button_background_color: M,
                    text_below_action_buttons: L,
                    text_inside_bottom_box: D,
                    bottom_box_color: H,
                    button_fixed_position_on_mobile: F,
                    show_secondary_button: R,
                    hero_image: P,
                    hero_image_thumbnail_mobile: q,
                    animate_machine_image: A,
                    animate_machine_image_thumbnail_mobile: Z,
                    animate_laptop_image: E,
                    animate_laptop_image_thumbnail_mobile: G,
                    animate_tire_image: z,
                    animate_tire_image_thumbnail_mobile: O,
                    animate_chair_image: U,
                    animate_chair_image_thumbnail_mobile: V,
                    hide_the_section_below_the_button: Q,
                    variation: X = "default",
                    index: Y
                } = e;
                (0, u.useTranslations)();
                let {
                    setModernNavBarEnabled: J
                } = (0, r.rb)(), {
                    tracking: $
                } = (0, n.E)(), K = f(X, {
                    button_fixed_position_on_mobile: F,
                    secondary_button_label_color: W,
                    secondary_button_background_color: M
                });
                (0, p.useEffect)(() => (J(!0), document.body.classList.add("has-mobile-hero-btn"), () => {
                    J(!1), document.body.classList.remove("has-mobile-hero-btn")
                }), [J]);
                let ee = (e, t) => {
                        let {
                            image: l,
                            mobileImage: n,
                            parentClasses: i = "",
                            id: s = ""
                        } = e;
                        return (0, a.jsxs)("div", {
                            id: s,
                            className: i ? "absolute ".concat(i) : "",
                            "data-speed": "0.2",
                            children: [(0, a.jsx)(v.Cx, {
                                image: l,
                                width: 600,
                                height: 600,
                                className: "hidden md:block"
                            }, "".concat(t, "-desktop")), (0, a.jsx)(v.Cx, {
                                image: l,
                                group: "mobile",
                                groupImage: n,
                                width: 375,
                                height: 548,
                                className: "md:hidden block"
                            }, "".concat(t, "-mobile"))]
                        })
                    },
                    et = (0, p.useRef)();
                m.ZP.registerPlugin(x.ScrollTrigger), (0, s.V)(() => {
                    m.ZP.fromTo("#tire", {
                        opacity: 1
                    }, {
                        y: 150,
                        x: 150,
                        rotation: 1e3,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: ".animationContainer",
                            start: "top top",
                            end: "60% 100%",
                            scrub: 2
                        }
                    }), m.ZP.fromTo("#coffeemaker", {
                        opacity: 1
                    }, {
                        y: 150,
                        x: -250,
                        rotation: 50,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: ".animationContainer",
                            start: "top top",
                            end: "60% 100%",
                            scrub: 2
                        }
                    }), m.ZP.fromTo("#chair", {
                        opacity: 1
                    }, {
                        y: 50,
                        x: 80,
                        rotation: 50,
                        ease: "power4.out",
                        scrollTrigger: {
                            trigger: ".animationContainer",
                            start: "top top",
                            end: "60% 100%",
                            scrub: 1.5
                        }
                    }), m.ZP.fromTo("#laptop", {
                        opacity: 1
                    }, {
                        y: -250,
                        x: -150,
                        rotation: -50,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: ".animationContainer",
                            start: "top top",
                            end: "60% 100%",
                            scrub: 1.5
                        }
                    })
                }, {
                    scope: et
                });
                let el = "".concat(K.topBlueTitle, " ").concat(o ? (0, i.uu)(o).textColorClass : "text-SnapDarkBlue"),
                    ea = "px-3 ".concat(K.heroSubtitle, " ").concat(y ? (0, i.uu)(y).textColorClass : "text-SnapGreen"),
                    en = "".concat(K.heroMobileTitle, " ").concat(b ? (0, i.uu)(b).textColorClass : "text-SnapDarkBlue"),
                    ei = "text-center ".concat(K.textContentBelowActionButton);
                return (0, a.jsx)("div", {
                    "data-testid": "new-hero-slice",
                    "data-variant": X,
                    "data-slice-index": Y,
                    className: c()("relative overflow-hidden md:overflow-visible", g().slice),
                    children: (0, a.jsxs)("div", {
                        className: K.heroContentParent,
                        children: [(0, a.jsx)("div", {
                            "data-testid": "hero-content",
                            className: K.heroContent,
                            children: (0, a.jsxs)("div", {
                                "data-testid": "content-block-body-without-popper",
                                className: "text-SnapGrey500 leading-[24px] text-center md:text-left pt-6 md:pt-0",
                                children: [(0, a.jsxs)("h1", {
                                    className: K.heroTitle,
                                    "data-testid": "NewHeroTitle",
                                    children: [(0, a.jsx)("div", {
                                        children: (0, a.jsx)(v.g1, {
                                            field: l,
                                            type: "generic",
                                            options: {
                                                className: el
                                            }
                                        })
                                    }), (0, a.jsx)("div", {
                                        children: (0, a.jsx)(v.g1, {
                                            field: j,
                                            type: "generic",
                                            options: {
                                                className: ea
                                            }
                                        })
                                    }), (0, a.jsx)("div", {
                                        children: (0, a.jsx)(v.g1, {
                                            field: h,
                                            type: "generic",
                                            options: {
                                                className: en
                                            }
                                        })
                                    })]
                                }), (0, a.jsx)("div", {
                                    className: c()(null !== (t = (0, i.uu)(C).textColorClass) && void 0 !== t ? t : "text-SnapDarkBlue", K.heroBodyContent),
                                    children: (0, a.jsx)(v.g1, {
                                        field: w,
                                        type: "generic"
                                    })
                                }), !Q && L && (0, a.jsx)("div", {
                                    className: c()(K.textContentBelowActionButton, "text-center", "md:hidden block"),
                                    "data-testid": "text-below-action-button",
                                    children: (0, a.jsx)(v.g1, {
                                        field: L,
                                        type: "generic",
                                        options: {
                                            className: ei
                                        }
                                    })
                                }), (0, a.jsx)("div", {
                                    className: (K.buttonParent, "hidden md:block"),
                                    children: (0, a.jsxs)("div", {
                                        children: [N && (0, a.jsx)(v.wz, {
                                            "data-testid": "applyButtonDesktop",
                                            className: c()(K.applyButton, "w-64", S ? (0, r.Lq)(S).backgroundColorClass : "bg-SnapGreen", k ? (0, r.Lq)(k).textColorClass : "text-SnapWhite"),
                                            link: _,
                                            variant: "primary",
                                            onClick: () => {
                                                $.logClickEvent({
                                                    click_type: "cta",
                                                    placement: "hero",
                                                    click_value: N
                                                })
                                            },
                                            label: N,
                                            actionType: "none" !== B && B ? B : v.W1.isFilled.link(_) ? null : "findStores",
                                            showButton: !0
                                        }), (0, a.jsx)(d.RenderIf, {
                                            condition: R && v.W1.isFilled.link(T),
                                            children: (0, a.jsx)(v.MI, {
                                                link: T,
                                                children: (0, a.jsx)(d.Button, {
                                                    "data-testid": "shopMarketplaceButton",
                                                    className: c()(K.applyButton, "w-64 mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue", M ? (0, r.Lq)(M).backgroundColorClass : "bg-SnapWhite", W ? (0, r.Lq)(W).textColorClass : "text-SnapDarkBlue"),
                                                    children: I
                                                })
                                            })
                                        })]
                                    })
                                }), (0, a.jsxs)("div", {
                                    className: c()(K.applyButtonMobileParent, g().applyButtonMobileContainer),
                                    children: [N && (0, a.jsx)(v.wz, {
                                        "data-testid": "applyMobileButton",
                                        className: c()(S ? (0, r.Lq)(S).backgroundColorClass : "bg-SnapGreen", k ? (0, r.Lq)(k).textColorClass : "text-SnapWhite"),
                                        link: _,
                                        variant: "primary",
                                        onClick: () => {
                                            $.logClickEvent({
                                                click_type: "cta",
                                                placement: "hero",
                                                click_value: N
                                            })
                                        },
                                        label: N,
                                        actionType: "none" !== B && B ? B : v.W1.isFilled.link(_) ? null : "findStores",
                                        showButton: !0
                                    }), (0, a.jsx)(d.RenderIf, {
                                        condition: R && v.W1.isFilled.link(T),
                                        children: (0, a.jsx)(v.MI, {
                                            link: T,
                                            children: (0, a.jsx)(d.Button, {
                                                "data-testid": "shopMarketplaceMobileButton",
                                                className: c()("w-full mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue", M ? (0, r.Lq)(M).backgroundColorClass : "bg-SnapWhite", W ? (0, r.Lq)(W).textColorClass : "text-SnapDarkBlue"),
                                                children: I
                                            })
                                        })
                                    })]
                                }), !F && (0, a.jsxs)("div", {
                                    className: (K.buttonParent, "md:hidden block"),
                                    children: [N && (0, a.jsx)(v.wz, {
                                        "data-testid": "applyButtonMobile",
                                        className: c()(K.applyButton, S ? (0, r.Lq)(S).backgroundColorClass : "bg-SnapGreen", k ? (0, r.Lq)(k).textColorClass : "text-SnapWhite"),
                                        link: _,
                                        variant: "primary",
                                        onClick: () => {
                                            $.logClickEvent({
                                                click_type: "cta",
                                                placement: "hero",
                                                click_value: N
                                            })
                                        },
                                        label: N,
                                        actionType: "none" !== B && B ? B : v.W1.isFilled.link(_) ? null : "findStores",
                                        showButton: !0
                                    }), (0, a.jsx)(d.RenderIf, {
                                        condition: R && v.W1.isFilled.link(T),
                                        children: (0, a.jsx)(v.MI, {
                                            link: T,
                                            children: (0, a.jsx)(d.Button, {
                                                "data-testid": "shopMarketplaceButton",
                                                className: c()(K.applyButton, "w-full mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue", M ? (0, r.Lq)(M).backgroundColorClass : "bg-SnapWhite", W ? (0, r.Lq)(W).textColorClass : "text-SnapDarkBlue"),
                                                children: I
                                            })
                                        })
                                    })]
                                }), !Q && L && (0, a.jsx)("div", {
                                    className: (K.textContentBelowActionButton, "hidden md:block"),
                                    "data-testid": "hero-secondary-bottom-text",
                                    children: (0, a.jsx)(v.g1, {
                                        field: L,
                                        type: "generic",
                                        options: {
                                            className: K.textContentBelowActionButton
                                        }
                                    })
                                }), !Q && D && (0, a.jsx)("div", {
                                    "data-testid": "new-hero-grey-box",
                                    className: c()(K.box),
                                    children: (0, a.jsx)(d.SolidCard, {
                                        className: c()(K.newHeroGreyBox, S ? (0, r.Lq)(H).backgroundColorClass : "bg-SnapGrey400"),
                                        children: (0, a.jsx)(v.g1, {
                                            field: D,
                                            type: "generic"
                                        })
                                    })
                                })]
                            })
                        }), (0, a.jsx)("div", {
                            className: K.imageContainer,
                            ref: et,
                            children: (0, a.jsxs)("div", {
                                className: "relative text-center",
                                children: [ee({
                                    image: P,
                                    mobileImage: q
                                }, 0), (0, a.jsxs)(a.Fragment, {
                                    children: [ee({
                                        image: A,
                                        mobileImage: Z,
                                        parentClasses: "left-4 top-10 w-[19%]",
                                        id: "coffeemaker"
                                    }, 1), ee({
                                        image: z,
                                        mobileImage: O,
                                        parentClasses: "right-10 top-2 w-[18.5%]",
                                        id: "tire"
                                    }, 2), ee({
                                        image: E,
                                        mobileImage: G,
                                        parentClasses: "left-0 bottom-5 w-[24%]",
                                        id: "laptop"
                                    }, 3), ee({
                                        image: U,
                                        mobileImage: V,
                                        parentClasses: "right-0 bottom-5 w-[24%]",
                                        id: "chair"
                                    }, 4)]
                                })]
                            })
                        })]
                    })
                })
            }
            m.ZP.config({
                nullTargetWarn: !1
            })
        },
        24944: function(e, t, l) {
            "use strict";
            l.d(t, {
                NewHeroSliceWithoutAnimationInternal: function() {
                    return f
                }
            });
            var a = l(57437),
                n = l(81451),
                i = l(71141),
                s = l(50360),
                r = l(29637),
                d = l(2669),
                o = l(9772),
                c = l.n(o),
                m = l(2265),
                x = l(33633),
                u = l.n(x);
            let p = (e, t) => {
                    let l = h(t);
                    return l[e] || l.default
                },
                h = e => {
                    let {
                        button_fixed_position_on_mobile: t,
                        secondary_button_label_color: l,
                        secondary_button_background_color: a,
                        register_button_background_color: n,
                        register_button_label_color: i
                    } = e, s = l ? (0, r.Lq)(l).textColorClass : "text-SnapDarkBlue", d = a ? (0, r.Lq)(a).backgroundColorClass : "bg-SnapWhite", o = n ? (0, r.Lq)(n).backgroundColorClass : "bg-SnapGreen", c = i ? (0, r.Lq)(i).textColorClass : "text-SnapWhite";
                    return {
                        default: {
                            heroContentParent: "flex flex-col-reverse md:flex-row w-full snap-container m-auto items-center",
                            heroContent: "lg:px-4 my-6 mt-0 w-full md:mt-[20px] md:w-1/2",
                            heroTitle: "flex row [&>span]:block [&>*]:smallHeadlineMedium [&>*]:lg:text-left [&>*]:lg:largeHeadlineRegularH1_mktg",
                            heroSubtitle: "[&>*]:smallHeadlineMedium [&>*]:lg:text-left [&>*]:lg:largeHeadlineRegularH1_mktg",
                            heroMobileTitle: "hidden",
                            topBlueTitle: "text-SnapDarkBlue md:pr-20 [&>*]:mb-0",
                            heroBodyContent: "[&>*]:mt-6 px-3 md:px-0 md:[&>*]:pr-6 [&>*]:lg:largeBodyMediumM_mktg [&>*]:smallBodyMediumM_mktg",
                            buttonParent: "flex flex-col md:flex-row mt-6",
                            applyButton: t ? "md:hidden lg:flex width justify-center" : "md:block",
                            secondaryButton: s + " mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue border-1 " + d,
                            applyButtonMobileParent: t ? "flex flex-col block lg:hidden px-4 py-3 bg-SnapSand" : "hidden",
                            textContentBelowActionButton: "text-SnapGrey500 mt-4 [&>p]:text-[12px] leading-[16px] text-center md:text-left",
                            imageContainer: "images-block w-full md:w-1/2"
                        },
                        newHeroSliceForFindStores: {
                            heroContentParent: "flex flex-col-reverse md:flex-row w-full snap-container m-auto pt-14",
                            heroContent: "px-2 lg:px-4 my-6 mt-0 w-full lg:mt-16 md:w-7/12 lg:w-1/2",
                            heroTitle: "flex row text-left",
                            heroSubtitle: "largeHeadlineRegularH1_mktg hidden md:block md:mb-8 mb-0",
                            heroMobileTitle: "smallHeadlineMediumH4_mktg block md:hidden text-left",
                            topBlueTitle: "largeHeadlineRegularH1_mktg [&>*]:mb-0 hidden md:block",
                            heroBodyContent: "smallSubtitleRegularL_mktg md:largeBodyMediumM_mktg md:w-10/12 lg:w-7/12 text-left md:mb-6 mb-5",
                            buttonParent: "hidden",
                            applyButton: "hidden",
                            applyButtonMobileParent: "hidden",
                            textContentBelowActionButton: "hidden",
                            newHeroGreyBox: "hidden",
                            imageContainer: "w-full md:w-5/12 lg:w-1/2"
                        },
                        newHeroSliceWithEventDetails: {
                            heroContentParent: "flex flex-col-reverse md:flex-row w-full snap-container m-auto items-center",
                            heroContent: "lg:px-4 my-6 mt-0 w-full md:mt-[20px] md:w-1/2",
                            heroTitle: "flex row [&>span]:block [&>*]:p-0 [&>*]:smallHeadlineMedium [&>*]:text-center [&>*]:lg:text-left [&>*]:lg:largeHeadlineRegularH1_mktg",
                            heroSubtitle: "[&>*]:smallHeadlineMedium [&>*]:text-center [&>*]:lg:text-left [&>*]:lg:largeHeadlineRegularH1_mktg",
                            topBlueTitle: "text-SnapDarkBlue px-10 md:px-0 lg:pr-20 [&>*]:mb-0",
                            heroBodyContent: "[&>*]:mt-6 px-3 md:px-0 lg:pr-80 [&>*]:lg:largeBodyMediumM_mktg [&>*]:smallBodyMediumM_mktg",
                            imageContainer: "images-block w-full md:w-1/2",
                            eventDetailsDiv: "rounded-[20px] border-4 border-SnapNeutral100 p-4 md:p-8 w-full lg:w-4/5 mt-6",
                            eventDetailsRow: "flex items-start space-x-2 pb-3",
                            registerButton: "".concat(o, " ").concat(c)
                        }
                    }
                };
            var g = l(27308);

            function f(e) {
                var t, l, o, x;
                let {
                    index: h,
                    event_date: f,
                    event_location: b,
                    event_address_primary: v,
                    event_address_secondary: j,
                    register_button_label: y,
                    register_button_url: w,
                    register_button_label_color: C,
                    register_button_background_color: N,
                    hero_title: _,
                    hero_title_color: k,
                    mobile_hero_title: S,
                    mobile_hero_title_color: B,
                    hero_subtitle: I,
                    hero_subtitle_color: T,
                    body_text: W,
                    body_text_color: M,
                    apply_button_label: L,
                    button_url_link: D,
                    apply_button_label_color: H,
                    apply_button_background_color: F,
                    action: R,
                    secondary_button_label: P,
                    secondary_button_url: q,
                    secondary_button_label_color: A,
                    secondary_button_background_color: Z,
                    text_below_action_buttons: E,
                    text_inside_bottom_box: G,
                    bottom_box_color: z,
                    button_fixed_position_on_mobile: O,
                    show_secondary_button: U,
                    hero_image: V,
                    hero_image_thumbnail_mobile: Q,
                    hide_the_section_below_the_button: X,
                    show_location_input: Y,
                    variation: J
                } = e, $ = p(J, {
                    button_fixed_position_on_mobile: O,
                    secondary_button_label_color: A,
                    secondary_button_background_color: Z
                }), {
                    tracking: K
                } = (0, i.E)(), {
                    setModernNavBarEnabled: ee
                } = (0, r.rb)();
                return (0, m.useEffect)(() => (ee(!0), document.body.classList.add("has-mobile-hero-btn"), () => {
                    ee(!1), document.body.classList.remove("has-mobile-hero-btn")
                }), [ee]), (0, a.jsx)("div", {
                    "data-testid": "new-hero-slice-without-animation",
                    "data-variant": J,
                    "data-slice-index": h,
                    className: c()("relative overflow-hidden md:overflow-visible", u().slice),
                    children: (0, a.jsxs)("div", {
                        className: $.heroContentParent,
                        children: [(0, a.jsxs)("div", {
                            "data-testid": "hero-content",
                            className: $.heroContent,
                            children: [(0, a.jsxs)("div", {
                                "data-testid": "content-block-body-without-popper",
                                className: "text-SnapGrey500 leading-[24px] text-center md:text-left pt-6 md:pt-0",
                                children: [(0, a.jsx)("div", {
                                    "data-testid": "NewHeroTitle",
                                    className: c()($.topBlueTitle, $.heroTitle),
                                    children: (0, a.jsx)(g.g1, {
                                        field: _,
                                        type: "text-highlight",
                                        options: {
                                            className: null !== (t = (0, s.uu)(k).textColorClass) && void 0 !== t ? t : "text-SnapDarkBlue"
                                        }
                                    })
                                }), (0, a.jsx)("div", {
                                    className: c()(null !== (l = (0, s.uu)(T).textColorClass) && void 0 !== l ? l : "text-SnapGreen", $.heroSubtitle),
                                    children: (0, a.jsx)(g.g1, {
                                        field: I,
                                        type: "super-script"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: c()(null !== (o = (0, s.uu)(B).textColorClass) && void 0 !== o ? o : "text-SnapDarkBlue", $.heroMobileTitle),
                                    children: (0, a.jsx)(g.g1, {
                                        field: S,
                                        type: "super-script"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: c()(null !== (x = (0, s.uu)(M).textColorClass) && void 0 !== x ? x : "text-SnapDarkBlue", $.heroBodyContent),
                                    children: (0, a.jsx)(g.g1, {
                                        field: W,
                                        type: "newHeroSliceForFindStores" === J ? "super-script" : "rich-text"
                                    })
                                }), !X && E && (0, a.jsx)("div", {
                                    className: c()($.textContentBelowActionButton, "text-center", "md:hidden block"),
                                    "data-testid": "text-below-action-button",
                                    children: (0, a.jsx)(g.g1, {
                                        field: E,
                                        type: "super-script"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: c()($.buttonParent, "hidden md:block"),
                                    children: (0, a.jsxs)("div", {
                                        children: [L && (0, a.jsx)(g.wz, {
                                            "data-testid": "applyButton",
                                            className: c()($.applyButton, "w-64", F ? (0, r.Lq)(F).backgroundColorClass : "bg-SnapGreen", H ? (0, r.Lq)(H).textColorClass : "text-SnapWhite"),
                                            link: D,
                                            variant: "primary",
                                            onClick: () => {
                                                K.logClickEvent({
                                                    click_type: "cta",
                                                    placement: "hero",
                                                    click_value: L
                                                })
                                            },
                                            label: L,
                                            actionType: R,
                                            showButton: !0
                                        }), (0, a.jsx)(d.RenderIf, {
                                            condition: U && (null == q ? void 0 : q.url),
                                            children: (0, a.jsx)(g.MI, {
                                                link: q,
                                                children: (0, a.jsx)(d.Button, {
                                                    "data-testid": "shopMarketplaceButton",
                                                    className: c()($.applyButton, "w-64 mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue", Z ? (0, r.Lq)(Z).backgroundColorClass : "bg-SnapWhite", A ? (0, r.Lq)(A).textColorClass : "text-SnapDarkBlue"),
                                                    children: P
                                                })
                                            })
                                        })]
                                    })
                                }), (0, a.jsxs)("div", {
                                    className: c()($.applyButtonMobileParent, u().applyButtonMobileContainer),
                                    children: [L && (0, a.jsx)(g.wz, {
                                        "data-testid": "applyMobileButton",
                                        className: c()(F ? (0, r.Lq)(F).backgroundColorClass : "bg-SnapGreen", H ? (0, r.Lq)(H).textColorClass : "text-SnapWhite"),
                                        link: D,
                                        variant: "primary",
                                        onClick: () => {
                                            K.logClickEvent({
                                                click_type: "cta",
                                                placement: "hero",
                                                click_value: L
                                            })
                                        },
                                        label: L,
                                        actionType: R,
                                        showButton: !0
                                    }), (0, a.jsx)(d.RenderIf, {
                                        condition: U && (null == q ? void 0 : q.url),
                                        children: (0, a.jsx)(g.MI, {
                                            link: q,
                                            children: (0, a.jsx)(d.Button, {
                                                "data-testid": "shopMarketplaceMobileButton",
                                                className: c()("w-full mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue", Z ? (0, r.Lq)(Z).backgroundColorClass : "bg-SnapWhite", A ? (0, r.Lq)(A).textColorClass : "text-SnapDarkBlue"),
                                                children: P
                                            })
                                        })
                                    })]
                                }), !O && (0, a.jsxs)("div", {
                                    className: c()($.buttonParent, "md:hidden block"),
                                    children: [L && (0, a.jsx)(g.wz, {
                                        "data-testid": "applyButton",
                                        className: c()($.applyButton, F ? (0, r.Lq)(F).backgroundColorClass : "bg-SnapGreen", H ? (0, r.Lq)(H).textColorClass : "text-SnapWhite"),
                                        link: D,
                                        variant: "primary",
                                        onClick: () => {
                                            K.logClickEvent({
                                                click_type: "cta",
                                                placement: "hero",
                                                click_value: L
                                            })
                                        },
                                        label: L,
                                        actionType: R,
                                        showButton: !0
                                    }), (0, a.jsx)(d.RenderIf, {
                                        condition: U && (null == q ? void 0 : q.url),
                                        children: (0, a.jsx)(g.MI, {
                                            link: q,
                                            children: (0, a.jsx)(d.Button, {
                                                "data-testid": "shopMarketplaceButton",
                                                className: c()($.applyButton, "w-full mt-[10px] smallButtonMediumM_mktg border-SnapDarkBlue", Z ? (0, r.Lq)(Z).backgroundColorClass : "bg-SnapWhite", A ? (0, r.Lq)(A).textColorClass : "text-SnapDarkBlue"),
                                                children: P
                                            })
                                        })
                                    })]
                                }), !X && E && (0, a.jsx)("div", {
                                    className: c()($.textContentBelowActionButton, "hidden md:block"),
                                    "data-testid": "hero-secondary-bottom-text",
                                    children: (0, a.jsx)(g.g1, {
                                        field: E,
                                        type: "super-script"
                                    })
                                }), !X && G && (0, a.jsx)("div", {
                                    "data-testid": "new-hero-grey-box",
                                    className: c()($.box),
                                    children: (0, a.jsx)(d.SolidCard, {
                                        className: c()($.newHeroGreyBox, F ? (0, r.Lq)(z).backgroundColorClass : "bg-SnapGrey400"),
                                        children: (0, a.jsx)(g.g1, {
                                            field: G,
                                            type: "super-script"
                                        })
                                    })
                                })]
                            }), "newHeroSliceForFindStores" === J && Y && (0, a.jsx)(n.D, {
                                className: c()("w-full md:w-3/4 lg:w-1/2")
                            }), "newHeroSliceWithEventDetails" === J && (0, a.jsxs)(a.Fragment, {
                                children: [(0, a.jsxs)("div", {
                                    className: $.eventDetailsDiv,
                                    children: [(0, a.jsxs)("div", {
                                        className: $.eventDetailsRow,
                                        children: [(0, a.jsx)(g.Cx, {
                                            image: null,
                                            fallbackImage: "/assets/icons/tradeshow/calendar_icon.svg",
                                            fallbackAlt: "Calendar Icon",
                                            width: 20,
                                            height: 20
                                        }), (0, a.jsx)("span", {
                                            children: f
                                        })]
                                    }), (0, a.jsxs)("div", {
                                        className: $.eventDetailsRow,
                                        children: [(0, a.jsx)(g.Cx, {
                                            image: null,
                                            fallbackImage: "/assets/icons/tradeshow/location_icon.svg",
                                            fallbackAlt: "Location Icon",
                                            width: 20,
                                            height: 20
                                        }), (0, a.jsx)("span", {
                                            children: b
                                        })]
                                    }), (0, a.jsxs)("div", {
                                        className: "".concat($.eventDetailsRow, ", pb-0 md:pb-3"),
                                        children: [(0, a.jsx)(g.Cx, {
                                            image: null,
                                            fallbackImage: "/assets/icons/tradeshow/address_icon.svg",
                                            fallbackAlt: "Address Icon",
                                            width: 20,
                                            height: 20,
                                            className: "mb-2"
                                        }), (0, a.jsxs)("div", {
                                            className: "flex flex-col",
                                            children: [(0, a.jsx)("span", {
                                                className: "pb-0 md:pb-2",
                                                children: v
                                            }), (0, a.jsx)("span", {
                                                children: j
                                            })]
                                        })]
                                    }), y && (0, a.jsx)(g.wz, {
                                        "data-testid": "registerButton",
                                        className: c()($.registerButton, "w-56 hidden md:block"),
                                        link: w,
                                        variant: "primary",
                                        label: y,
                                        showButton: !0
                                    })]
                                }), y && (0, a.jsx)(g.wz, {
                                    "data-testid": "registerButton",
                                    className: c()($.registerButton, "w-full mt-6 block md:hidden"),
                                    link: w,
                                    variant: "primary",
                                    label: y,
                                    showButton: !0
                                })]
                            })]
                        }), (0, a.jsx)("div", {
                            className: $.imageContainer,
                            children: (0, a.jsx)("div", {
                                className: "relative text-center",
                                children: ((e, t) => {
                                    var l, n, i, s;
                                    let {
                                        image: r,
                                        mobileImage: o,
                                        parentClasses: c = "",
                                        id: m = ""
                                    } = e;
                                    return (0, a.jsxs)("div", {
                                        id: m,
                                        className: c ? "absolute ".concat(c) : "",
                                        "data-speed": "0.2",
                                        children: [(0, a.jsx)(d.RenderIf, {
                                            condition: g.W1.isFilled.image(r),
                                            children: (0, a.jsx)(g.Cx, {
                                                image: r,
                                                width: (null == r ? void 0 : null === (l = r.dimensions) || void 0 === l ? void 0 : l.width) || 600,
                                                height: (null == r ? void 0 : null === (n = r.dimensions) || void 0 === n ? void 0 : n.height) || 600,
                                                className: "hidden md:block"
                                            })
                                        }), (0, a.jsx)(d.RenderIf, {
                                            condition: g.W1.isFilled.image(o) || g.W1.isFilled.image(null == r ? void 0 : r.mobile),
                                            children: (0, a.jsx)(g.Cx, {
                                                image: r,
                                                width: (null == o ? void 0 : null === (i = o.dimensions) || void 0 === i ? void 0 : i.width) || 375,
                                                height: (null == o ? void 0 : null === (s = o.dimensions) || void 0 === s ? void 0 : s.height) || 548,
                                                group: "mobile",
                                                groupImage: o,
                                                className: "md:hidden block"
                                            })
                                        })]
                                    }, t)
                                })({
                                    image: V,
                                    mobileImage: Q
                                }, 0)
                            })
                        })]
                    })
                })
            }
        },
        84307: function(e, t, l) {
            "use strict";
            l.d(t, {
                NewSplitCtaBlockInternal: function() {
                    return y
                }
            });
            var a = l(57437),
                n = l(91174),
                i = l(53738),
                s = l(28549),
                r = l(16557),
                d = l(9772),
                o = l.n(d),
                c = l(23026),
                m = l.n(c),
                x = l(18087),
                u = l(2265);
            let p = e => {
                    let t = h();
                    return t[e] || t.default
                },
                h = () => ({
                    default: {
                        mainSliceContainer: "md:rounded-t-[40px] px-5 py-[48px] lg:py-[108px]",
                        innerContainer: "snap-container-no-pad mx-auto flex sm:flex-col lg:flex-row gap-8 justify-center text-center",
                        leftCardDiv: "w-full lg:w-1/2 sm:w-full rounded-2xl p-10 md:p-12",
                        leftCardTitle: "text-left [&>*]:smallHeadlineMediumH4_mktg md:[&>*]:smallHeadlineMediumH2_mktg pt-10 pb-6",
                        newMerchantLeftSection: "flex flex-wrap justify-center sm:justify-start text-left [&>div>div>div>*]:text-SnapNeutral400",
                        existingMerchantsRightSection: "lg:w-1/2 sm:w-full rounded-2xl p-10 md:p-12",
                        rightCardTitle: "text-left [&>*]:smallHeadlineMediumH4_mktg md:[&>*]:smallHeadlineMediumH2_mktg [&>*]:text-left pt-10 pb-6",
                        existingMerchantsCtaDiv: "flex w-full md:w-auto [&>a>span.buttonOutline]:shadow-none [&>a>span.buttonOutline]:border-transparent",
                        newgMerchantsCtaDiv: "flex w-full md:w-auto justify-end [&>a>span.buttonOutline]:border-transparent [&>a>span.buttonOutline]:shadow-none [&>a>span.buttonOutline]:border-transparent"
                    }
                });
            var g = l(50360),
                f = l(2669),
                b = l(74573),
                v = l(27308),
                j = l(64559);

            function y(e) {
                var t;
                let {
                    index: l,
                    main_background_color: d,
                    left_card_background_color: c,
                    right_card_background_color: h,
                    left_image: y,
                    left_image_thumbnail_mobile: w,
                    right_image: C,
                    right_image_thumbnail_mobile: N,
                    left_title: _,
                    left_title_color: k,
                    select_state: S,
                    loan_states: B,
                    show_category: I,
                    left_button_label: T,
                    left_button_primary_link: W,
                    left_button_secondary_link: M,
                    right_title: L,
                    right_title_color: D,
                    right_button_label: H,
                    right_button_link: F,
                    category_list: R
                } = e, P = (0, x.useTranslations)(), q = p("default"), {
                    states: A
                } = (0, i.gz)(), [Z, E] = (0, u.useState)(S), [G, z] = (0, u.useState)(P("shared.select_industry_label")), O = null == B ? void 0 : B.split(";"), [U, V] = (0, u.useState)(W), Q = e => {
                    V(O ? -1 !== O.indexOf(e) ? W : M : W)
                }, X = Z === P("shared.select_state_label") || I && (Z === P("shared.select_state_label") || G === P("shared.select_industry_label"));
                return (0, a.jsx)("div", {
                    className: o()(q.mainSliceContainer, (0, g.dF)(d).backgroundColorClass),
                    "data-testid": "new-split-cta-block",
                    "data-slice-index": l,
                    children: (0, a.jsxs)("div", {
                        className: q.innerContainer,
                        children: [(0, a.jsxs)("div", {
                            className: o()(q.leftCardDiv, (0, g.dF)(c).backgroundColorClass),
                            children: [(0, a.jsx)(v.Cx, {
                                image: y,
                                height: 194,
                                width: 497,
                                className: "m-auto hidden md:inline-block"
                            }), (0, a.jsx)(v.Cx, {
                                image: y,
                                group: "mobile",
                                groupImage: w,
                                width: 279,
                                height: 133,
                                className: "m-auto inline-block md:hidden"
                            }), (0, a.jsx)("div", {
                                className: o()(q.leftCardTitle, (0, g.uu)(k).textColorClass),
                                children: (0, a.jsx)(v.g1, {
                                    field: _,
                                    type: "rich-text"
                                })
                            }), (0, a.jsxs)("div", {
                                className: o()(q.newMerchantLeftSection, !I && "gap-4"),
                                children: [I ? null : (0, a.jsx)("div", {
                                    className: o()("w-full md:w-1/2"),
                                    children: (0, a.jsx)(s.Z, {
                                        className: "w-full",
                                        children: (0, a.jsx)(f.Select, {
                                            "data-testid": "split-cta-block-select",
                                            value: Z,
                                            renderValue: e => "" === e ? S : e,
                                            noLabel: !0,
                                            MenuProps: {
                                                PaperProps: {
                                                    sx: {
                                                        maxHeight: "45%"
                                                    }
                                                }
                                            },
                                            options: A.map(e => ({
                                                value: e.name,
                                                title: e.name
                                            })),
                                            disableUnderline: !0,
                                            sx: {
                                                outline: "none",
                                                backgroundColor: "white",
                                                borderRadius: "8px",
                                                border: "1px solid ".concat(b.colors.SnapNeutral200),
                                                fontSize: "16px",
                                                width: "185px",
                                                "& .MuiInputBase-input": {
                                                    padding: "16px"
                                                },
                                                "& fieldset": {
                                                    borderColor: "transparent"
                                                },
                                                "&:hover fieldset": {
                                                    borderColor: "#D1D5DB"
                                                },
                                                "&.Mui-focused fieldset": {
                                                    borderColor: "#3B82F6"
                                                }
                                            },
                                            children: A.map((e, t) => (0, a.jsx)(r.Z, {
                                                value: e.name,
                                                onClick: () => {
                                                    E(e.name), Q(e.name)
                                                },
                                                children: e.name
                                            }, t))
                                        })
                                    })
                                }), I ? (0, a.jsxs)("div", {
                                    className: "flex w-full flex-col md:flex-row md:mb-5",
                                    children: [(0, a.jsx)("div", {
                                        className: o()("w-full md:w-1/2"),
                                        children: (0, a.jsx)(s.Z, {
                                            className: o()("w-full"),
                                            children: (0, a.jsx)(f.Select, {
                                                "data-testid": "split-cta-block-select-state-for-industry",
                                                value: Z,
                                                onChange: e => {
                                                    z(P("shared.select_industry_label"))
                                                },
                                                renderValue: e => "" === e ? S : e,
                                                noLabel: !0,
                                                MenuProps: {
                                                    PaperProps: {
                                                        sx: {
                                                            maxHeight: "45%"
                                                        }
                                                    }
                                                },
                                                options: O.map(e => ({
                                                    value: e,
                                                    title: e
                                                })),
                                                disableUnderline: !0,
                                                sx: {
                                                    outline: "none",
                                                    backgroundColor: "white",
                                                    borderRadius: "8px",
                                                    border: "1px solid ".concat(b.colors.SnapNeutral200),
                                                    fontSize: "16px",
                                                    width: "185px",
                                                    "& .MuiInputBase-input": {
                                                        padding: "16px"
                                                    },
                                                    "& fieldset": {
                                                        borderColor: "transparent"
                                                    },
                                                    "&:hover fieldset": {
                                                        borderColor: "#D1D5DB"
                                                    },
                                                    "&.Mui-focused fieldset": {
                                                        borderColor: "#3B82F6"
                                                    }
                                                },
                                                children: O.map((e, t) => (0, a.jsx)(r.Z, {
                                                    value: e,
                                                    onClick: () => {
                                                        E(e)
                                                    },
                                                    children: e
                                                }, t))
                                            })
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: "flex w-full md:w-1/2 justify-end md:py-0 sm:py-6",
                                        children: (0, a.jsx)(s.Z, {
                                            className: "w-full md:w-[90%]",
                                            children: (0, a.jsx)(f.Select, {
                                                "data-testid": "split-cta-block-select-industry",
                                                value: G,
                                                renderValue: e => e || P("shared.select_industry_label"),
                                                noLabel: !0,
                                                MenuProps: {
                                                    PaperProps: {
                                                        sx: {
                                                            maxHeight: "45%"
                                                        }
                                                    }
                                                },
                                                options: R.map(e => ({
                                                    value: e.industry_label,
                                                    title: e.industry_label
                                                })),
                                                disableUnderline: !0,
                                                sx: {
                                                    outline: "none",
                                                    backgroundColor: "white",
                                                    borderRadius: "8px",
                                                    border: "1px solid ".concat(b.colors.SnapNeutral200),
                                                    fontSize: "16px",
                                                    width: "185px",
                                                    "& .MuiInputBase-input": {
                                                        padding: "16px"
                                                    },
                                                    "& fieldset": {
                                                        borderColor: "transparent"
                                                    },
                                                    "&:hover fieldset": {
                                                        borderColor: "#D1D5DB"
                                                    },
                                                    "&.Mui-focused fieldset": {
                                                        borderColor: "#3B82F6"
                                                    }
                                                },
                                                disabled: Z === P("shared.select_state_label") || Z === P("shared.select_state_label"),
                                                children: R.map(e => {
                                                    var t;
                                                    return (0, a.jsxs)(r.Z, {
                                                        value: e.industry_label,
                                                        onClick: () => z(e.industry_label),
                                                        className: m().menuItem,
                                                        children: [(0, a.jsx)(n.I1, {
                                                            industry: null === (t = e.industry_label) || void 0 === t ? void 0 : t.toUpperCase().replace(/ AND /g, "_").replace(/ /g, "_"),
                                                            className: "mr-2 text-black hidden md:block"
                                                        }), e.industry_label]
                                                    }, e.industry_label)
                                                })
                                            })
                                        })
                                    })]
                                }) : null, (0, a.jsx)("div", {
                                    className: q.newgMerchantsCtaDiv,
                                    children: (0, a.jsx)(j.SnapCMSButton, {
                                        label: T,
                                        "data-testid": "state-button",
                                        link: X ? {
                                            link_type: "Web",
                                            url: ""
                                        } : I ? G === P("shared.select_industry_label") ? {
                                            link_type: "Web",
                                            url: ""
                                        } : null == R ? void 0 : null === (t = R.find(e => e.industry_label === G)) || void 0 === t ? void 0 : t.industry_link : U,
                                        className: o()("flex items-center justify-center largeBodyMediumM_mktg w-full md:w-[185px] h-[56px] outline-none px-6 rounded-lg", !X && "bg-SnapWhite text-SnapDarkBlue  border border-SnapDarkBlue"),
                                        showButton: !0,
                                        disabled: X
                                    })
                                })]
                            })]
                        }), (0, a.jsxs)("div", {
                            className: o()(q.existingMerchantsRightSection, (0, g.dF)(h).backgroundColorClass),
                            children: [(0, a.jsx)(v.Cx, {
                                image: C,
                                height: 194,
                                width: 497,
                                className: "hidden md:inline-block"
                            }), (0, a.jsx)(v.Cx, {
                                image: C,
                                group: "mobile",
                                groupImage: N,
                                height: 279,
                                width: 233,
                                className: "inline-block md:hidden"
                            }), (0, a.jsx)("div", {
                                className: o()(q.rightCardTitle, (0, g.uu)(D).textColorClass),
                                children: (0, a.jsx)(v.g1, {
                                    field: L,
                                    type: "rich-text"
                                })
                            }), (0, a.jsx)("div", {
                                className: q.existingMerchantsCtaDiv,
                                children: (0, a.jsx)(j.SnapCMSButton, {
                                    label: H,
                                    "data-testid": "button-block",
                                    link: F,
                                    className: "flex items-center justify-center largeBodyMediumM_mktg w-full md:w-[185px] h-[56px] outline-none px-6 bg-SnapWhite text-SnapDarkBlue rounded-lg border border-SnapDarkBlue",
                                    showButton: !0
                                })
                            })]
                        })]
                    })
                })
            }
        },
        38635: function(e, t, l) {
            "use strict";
            l.d(t, {
                PhoneNumbersInternal: function() {
                    return o
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(93939),
                s = l(50360),
                r = l(9772),
                d = l.n(r);

            function o(e) {
                let {
                    phone_numbers: t,
                    add_top_margin: l,
                    add_bottom_margin: r,
                    variation: o
                } = e, c = e => {
                    var t;
                    let l = ((null == e ? void 0 : null === (t = e[0]) || void 0 === t ? void 0 : t.text) || "").replace(/\D/g, "");
                    l && (window.location.href = "tel:".concat(l))
                }, m = function(e, t) {
                    let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                        i = e.header_text_color ? (0, s.uu)(e.header_text_color).textColorClass : "text-SnapDarkBlue",
                        r = e.phone_number_color ? (0, s.uu)(e.phone_number_color).textColorClass : "text-SnapGreen";
                    return (0, a.jsxs)("div", {
                        children: [(0, a.jsxs)("div", {
                            className: "flex flex-col space-y-3 text-center",
                            children: [e.header && (0, a.jsx)("div", {
                                "data-testid": "phone-number-header-".concat(t),
                                className: d()("largeBodyMediumM_mktg", i),
                                children: (0, a.jsx)(n.g1, {
                                    field: e.header
                                })
                            }), e.phone_number && (0, a.jsx)("div", {
                                "data-testid": "phone-number-".concat(t),
                                className: d()(r, "smallHeadlineMediumH4Alt_mktg cursor-pointer hover:opacity-80 transition-opacity"),
                                onClick: () => c(e.phone_number),
                                role: "button",
                                tabIndex: 0,
                                children: (0, a.jsx)(n.g1, {
                                    field: e.phone_number,
                                    options: {
                                        className: r
                                    }
                                })
                            })]
                        }), l && (0, a.jsx)("div", {
                            className: "border-t border-gray-300 my-4"
                        })]
                    }, t)
                }, x = (e, t) => {
                    let l = e.background_color ? (0, s.dF)(e.background_color).backgroundColorClass : "bg-SnapWhite";
                    return (0, a.jsx)("div", {
                        "data-testid": "phone-number-card-".concat(t),
                        className: d()("rounded-lg p-6 shadow-sm", l),
                        children: m(e, t)
                    }, t)
                };
                return (null == t ? void 0 : t.length) ? (0, a.jsxs)(i.eT, {
                    "data-testid": "phone-numbers-slice",
                    className: d()("snap-container", {
                        "mt-0": !l,
                        "mb-8": !r
                    }),
                    children: [(0, a.jsx)("div", {
                        className: "block md:hidden",
                        children: (e => {
                            var t;
                            let l = (null === (t = e[0]) || void 0 === t ? void 0 : t.background_color) ? (0, s.dF)(e[0].background_color).backgroundColorClass : "bg-SnapWhite";
                            return (0, a.jsx)("div", {
                                className: d()("rounded-lg p-6 shadow-sm", l),
                                children: e.map((t, l) => m(t, l, l < e.length - 1))
                            })
                        })(t)
                    }), (0, a.jsx)("div", {
                        className: "hidden md:grid md:grid-cols-2 gap-6",
                        children: t.map((e, t) => x(e, t))
                    })]
                }) : null
            }
        },
        38150: function(e, t, l) {
            "use strict";
            l.d(t, {
                ProductCardsWithToggleInternal: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(2265),
                i = l(2669),
                s = l(52933),
                r = l(27308),
                d = l(50360),
                o = l(9772),
                c = l.n(o);
            let m = e => {
                    let {
                        heading: t,
                        heading_color: l,
                        description: n,
                        description_color: o,
                        image: m,
                        background_color: x
                    } = e;
                    return (0, a.jsxs)("div", {
                        className: c()("grid grid-cols-2 gap-4 rounded-[32px] border-4 border-SnapNeutral100", (0, d.dF)(x || "White").backgroundColorClass),
                        "data-testid": "product-card",
                        children: [(0, a.jsxs)("div", {
                            id: "text-content",
                            className: "flex flex-col xxl:justify-between my-[20px] ml-[52px]",
                            children: [(0, a.jsx)("div", {
                                "data-testid": "heading",
                                className: c()("smallHeadlineRegularH1_mktg w-[80%] mb-2 xxl:mb-0", (0, d.uu)(l || "DarkBlue").textColorClass),
                                children: t
                            }), (0, a.jsx)("div", {
                                "data-testid": "description",
                                className: c()("w-[90%] inter-400 line-clamp-none sm:line-clamp-6 xxl:line-clamp-none", (0, d.uu)((0, d.uu)(o || "DarkBlue").textColorClass)),
                                children: (0, a.jsx)(r.g1, {
                                    field: n
                                })
                            })]
                        }), (0, a.jsxs)("div", {
                            "data-testid": "image",
                            className: "!h-auto",
                            children: [(0, a.jsx)(i.RenderIf, {
                                condition: r.W1.isFilled.image(m),
                                children: (0, a.jsx)(s.C, {
                                    className: "!h-auto w-full rounded-[15px] hidden md:block",
                                    image: m,
                                    width: 594,
                                    height: 420
                                })
                            }), (0, a.jsx)(i.RenderIf, {
                                condition: r.W1.isFilled.image(null == m ? void 0 : m.mobile),
                                children: (0, a.jsx)(s.C, {
                                    className: "!h-auto w-full rounded-[15px] block md:hidden",
                                    group: "mobile",
                                    groupImage: m,
                                    image: null == m ? void 0 : m.mobile,
                                    width: 594,
                                    height: 420
                                })
                            })]
                        })]
                    })
                },
                x = e => {
                    var t, l, o, x;
                    let {
                        heading: u,
                        heading_color: p,
                        sub_heading: h,
                        sub_heading_color: g,
                        cards: f,
                        background_color: b,
                        variation: v,
                        index: j
                    } = e, [y, w] = (0, n.useState)(0);
                    return (0, a.jsx)("section", {
                        "data-slice-variation": v,
                        "data-testid": "product_cards_with_toggle",
                        "data-slice-index": j,
                        children: (0, a.jsx)(i.RenderIf, {
                            condition: (null == u ? void 0 : u.length) > 0 && (null == h ? void 0 : h.length) > 0 && (null == f ? void 0 : f.length) > 0,
                            children: (0, a.jsxs)("div", {
                                "data-testid": "product-cards-with-toggle",
                                className: c()("snap-container pt-8 my-[108px]", (0, d.dF)(b || "White").backgroundColorClass),
                                children: [(0, a.jsx)("div", {
                                    className: c()("smallHeadlineRegularH1_mktg\n             w-[80%] lg:w-full lg:largeHeadlineRegularH2_mktg mb-[20px]", (0, d.uu)(p || "DarkBlue").textColorClass),
                                    children: u
                                }), (0, a.jsx)("div", {
                                    className: c()("w-[95%] lg:w-full mb-[32px] lg:mb-[52px] inter-400", (0, d.uu)(g || "DarkBlue").textColorClass),
                                    children: h
                                }), f && f.length > 0 && (0, a.jsxs)("div", {
                                    className: c()("grid grid-cols-1 gap-4 rounded-[32px] border-4 border-SnapNeutral100 md:hidden", (0, d.dF)(b || "White").backgroundColorClass),
                                    "data-testid": "product-card",
                                    children: [(0, a.jsx)("div", {
                                        "data-testid": "image",
                                        className: "!h-auto",
                                        children: (0, a.jsx)(i.RenderIf, {
                                            condition: r.W1.isFilled.image(null === (t = f[y]) || void 0 === t ? void 0 : t.image),
                                            children: (0, a.jsx)(s.C, {
                                                className: "!h-auto w/full rounded-[15px]",
                                                image: null === (l = f[y]) || void 0 === l ? void 0 : l.image,
                                                width: 335,
                                                height: 335
                                            })
                                        })
                                    }), (0, a.jsx)("div", {
                                        "data-testid": "tab-container",
                                        className: "flex justify-center items-center px-2",
                                        children: (0, a.jsx)("div", {
                                            className: c()("rounded-[12px] bg-SnapNeutral100 p-1  text-SnapNeutral500"),
                                            children: f.slice(0, 3).map((e, t) => (0, a.jsx)("button", {
                                                onClick: () => w(t),
                                                type: "button",
                                                className: c()("px-3 py-1 smallBodyMediumM_mktg", {
                                                    "bg-SnapWhite text-SnapDarkBlue border-2 rounded-[8px]": y === t
                                                }),
                                                "data-testid": "tab-".concat(t),
                                                children: e.heading
                                            }, t))
                                        })
                                    }), (0, a.jsx)("div", {
                                        "data-testid": "description",
                                        className: c()("px-[24px] pb-[24px] smallBodyRegularM_mktg", (0, d.uu)(null === (o = f[y]) || void 0 === o ? void 0 : o.description_color).textColorClass),
                                        children: (0, a.jsx)(r.g1, {
                                            field: null === (x = f[y]) || void 0 === x ? void 0 : x.description
                                        })
                                    })]
                                }), f && f.length > 0 && (0, a.jsx)("div", {
                                    className: c()("flex-col gap-[16px] hidden md:flex"),
                                    children: f.slice(0, 3).map((e, t) => (0, n.createElement)(m, { ...e,
                                        key: t
                                    }))
                                })]
                            })
                        })
                    })
                }
        },
        69112: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                Profiles: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(24037),
                i = l(94696),
                s = l(80511),
                r = l(2669),
                d = l(9772),
                o = l.n(d),
                c = l(27308),
                m = l(52933),
                x = l(34394),
                u = l.n(x);

            function p(e) {
                let {
                    index: t,
                    slice: {
                        items: l,
                        primary: d
                    }
                } = e, {
                    section_title: x,
                    profile_head_image: p,
                    profile_head_label: h,
                    profile_head_description: g,
                    profile_head_social_media_link: f
                } = d, b = (0, r.useTablet)();
                return (0, a.jsxs)("section", {
                    className: "snap-container my-9",
                    "data-testid": "profiles",
                    "data-slice-index": t,
                    children: [(0, a.jsx)("span", {
                        className: "text-SnapDarkBlue",
                        "data-testid": "profiles-title",
                        children: (0, a.jsx)(c.g1, {
                            field: x,
                            type: "rich-text"
                        })
                    }), (0, a.jsxs)("div", {
                        className: o()(u().grid, "mt-4"),
                        children: [(0, a.jsxs)("div", {
                            className: o()(u().mainProfileCard, "position-relative"),
                            children: [p && (0, a.jsx)(n.Z, {
                                className: o()(u().cardImg),
                                children: (0, a.jsx)(m.C, {
                                    image: p,
                                    width: 296,
                                    height: 370
                                })
                            }), (0, a.jsxs)(i.Z, {
                                className: o()(u().cardContent, "flex p-4 lg:px-5 lg:py-4 xl:px-6 xl:py-5 justify-between", "bg-SnapBlue"),
                                "data-testid": "profiles-card-content",
                                children: [(0, a.jsxs)("div", {
                                    children: [(0, a.jsx)(s.Z, {
                                        className: "headingSHeavy text-SnapWhite",
                                        "data-testid": "profiles-card-name",
                                        children: h
                                    }), (0, a.jsx)(s.Z, {
                                        className: "text-SnapGrey100",
                                        "data-testid": "profiles-card-designation",
                                        children: g
                                    })]
                                }), (0, a.jsx)(c.MI, {
                                    link: f,
                                    className: "card-link self-end pb-1",
                                    children: (0, a.jsx)(r.IconLinkedIn, {
                                        size: "xs"
                                    })
                                })]
                            })]
                        }), l && l.map((e, t) => (0, a.jsxs)("div", {
                            "data-testid": "profiles-card-item",
                            className: "relative flex flex-col",
                            children: [e.profile_image && (0, a.jsx)(n.Z, {
                                className: o()(u().cardImg),
                                children: (0, a.jsx)(m.C, {
                                    image: e.profile_image,
                                    width: 296,
                                    height: 370
                                })
                            }), (0, a.jsxs)(i.Z, {
                                className: o()(u().cardContent, "p-3", "lg:px-5", "lg:py-4", "xl:px-6", "xl:py-5", "md:flex", "md:justify-between", "bg-SnapBlue", "flex-grow-1"),
                                children: [(0, a.jsxs)("span", {
                                    className: "self-end",
                                    children: [(0, a.jsx)(s.Z, {
                                        className: "headingSHeavy text-SnapWhite",
                                        "data-testid": "profiles-card-name",
                                        children: e.profile_label
                                    }), (0, a.jsx)(s.Z, {
                                        className: "".concat(b ? "secondaryFont" : "bodyFont", " text-SnapGrey100 lg:pr-3"),
                                        "data-testid": "profiles-card-designation",
                                        children: e.profile_description
                                    })]
                                }), e.profile_social_media_link && (0, a.jsx)(c.MI, {
                                    link: e.profile_social_media_link,
                                    className: o()(u().icon, "card-link", "self-end p-3 md:p-0"),
                                    children: (0, a.jsx)(r.IconLinkedIn, {})
                                })]
                            })]
                        }, t))]
                    })]
                })
            }
        },
        18840: function(e, t, l) {
            "use strict";
            l.d(t, {
                QnaAccordionInternal: function() {
                    return w
                }
            });
            var a = l(57437),
                n = l(9772),
                i = l.n(n),
                s = l(18087),
                r = l(2265),
                d = l(27308),
                o = l(14595),
                c = l(33578),
                m = l(60091),
                x = l(95878),
                u = l(41363),
                p = l(93939),
                h = l(50360),
                g = l(79617),
                f = l(51847),
                b = l(48024);
            let v = (0, b.ZP)(g.Z)(() => ({
                    boxShadow: "none"
                })),
                j = (0, b.ZP)(f.Z)(() => ({
                    marginLeft: "0px",
                    paddingLeft: "0px"
                }));
            var y = l(2669);

            function w(e) {
                var t, l, n, g, f, b;
                let {
                    index: w,
                    background_color: C,
                    heading_text: N,
                    heading_text_color: _,
                    question_answer_list: k,
                    question_text_color: S,
                    answer_text_color: B,
                    cta_button_text: I,
                    cta_button_text_color: T,
                    cta_button_link: W,
                    cta_button_background_color: M,
                    variation: L,
                    items: D
                } = e, H = (0, s.useTranslations)(), [F, R] = (0, r.useState)(!1), P = e => (t, l) => {
                    R(!!l && e)
                };
                return (0, a.jsx)(p.eT, {
                    "data-testid": "qna-accordion-slice",
                    "data-slice-index": w,
                    className: i()(null !== (t = (0, h.dF)(C).backgroundColorClass) && void 0 !== t ? t : "bg-SnapWhite", "snap-container", "py-8"),
                    children: (0, a.jsxs)("div", {
                        children: [(0, a.jsx)("div", {
                            className: i()(null !== (l = (0, h.uu)(_).textColorClass) && void 0 !== l ? l : "text-SnapDarkBlue", "mb-6 md:mb-12 text-center md:text-left"),
                            "data-testid": "qna-accordion-header",
                            children: (0, a.jsx)(d.g1, {
                                field: N,
                                options: {
                                    className: "!smallHeadlineMediumH1_mktg md:!largeHeadlineRegularH2_mktg"
                                }
                            })
                        }), k.map((e, t) => {
                            var l, n;
                            let s = "panel".concat(t);
                            return (0, a.jsxs)("div", {
                                "data-testid": "qna-accordion-qna-list",
                                children: [(0, a.jsx)(o.Z, {
                                    className: i()("my-2 md:my-4 h-1 text-SnapGrey400")
                                }), (0, a.jsxs)(v, {
                                    expanded: F === s,
                                    onChange: P(s),
                                    disableGutters: !0,
                                    children: [(0, a.jsx)(j, {
                                        expandIcon: F === s ? (0, a.jsx)(x.Z, {
                                            className: i()("text-SnapGreen")
                                        }) : (0, a.jsx)(u.Z, {
                                            className: i()("text-SnapGreen")
                                        }),
                                        children: (0, a.jsx)("div", {
                                            className: i()(null !== (l = (0, h.uu)(S).textColorClass) && void 0 !== l ? l : "text-SnapDarkBlue", "[&>p]:mb-0"),
                                            "data-testid": "qna-accordion-question-".concat(t),
                                            children: (0, a.jsx)(d.g1, {
                                                field: e.question_text,
                                                options: {
                                                    className: "!smallHeadlineMediumH6_mktg md:!largeHeadlineMediumH6_mktg"
                                                }
                                            })
                                        })
                                    }), (0, a.jsx)(c.Z, {
                                        children: (0, a.jsx)("div", {
                                            className: i()(null !== (n = (0, h.uu)(B).textColorClass) && void 0 !== n ? n : "text-SnapDarkBlue", "[&>p]:mb-0 !smallBodyRegularM_mktg"),
                                            "data-testid": "qna-accordion-answer-".concat(t),
                                            children: (0, a.jsx)(d.g1, {
                                                field: e.answer_text
                                            })
                                        })
                                    })]
                                })]
                            }, t)
                        }), (0, a.jsx)(o.Z, {
                            className: i()("my-2 h-1 text-SnapGrey400")
                        }), (0, a.jsx)(y.RenderIf, {
                            condition: d.W1.isFilled.link(W),
                            children: (0, a.jsx)("div", {
                                className: "flex justify-center mt-8 md:mt-12",
                                children: (0, a.jsx)(d.MI, {
                                    link: W,
                                    className: i()("w-full md:w-auto"),
                                    children: (0, a.jsx)(m.Z, {
                                        sx: {
                                            textTransform: "none"
                                        },
                                        className: i()("smallButtonMediumM_mktg", null !== (n = (0, h.dF)(M).backgroundColorClass) && void 0 !== n ? n : "bg-SnapWhite", null !== (g = (0, h.uu)(T).textColorClass) && void 0 !== g ? g : "text-SnapDarkBlue", null !== (f = (0, h.pV)(M).hoverTextColorClass) && void 0 !== f ? f : "hover:text-SnapWhite", null !== (b = (0, h.Wf)(T).hoverBackgroundColorClass) && void 0 !== b ? b : "hover:bg-SnapDarkBlue", "border-2 border-solid rounded-lg", "py-3 px-6 w-full"),
                                        "data-testid": "qna-accordion-cta",
                                        children: I ? d.W1.asText(I) : H("shared.get_more_answers")
                                    })
                                })
                            })
                        })]
                    })
                })
            }
        },
        32988: function(e, t, l) {
            "use strict";
            l.d(t, {
                QrCodeSliceInternal: function() {
                    return T
                }
            });
            var a = l(57437),
                n = l(9772),
                i = l.n(n),
                s = l(18087),
                r = l(27308),
                d = l(52933);
            let o = e => {
                    let t = c();
                    return t[e] || t.default
                },
                c = () => ({
                    default: {
                        mainSliceContainer: "block md:flex md:flex-row md:snap-container",
                        mainSliceInnerContainer: "flex flex-col px-6 py-12 w-full md:max-w-[50%]",
                        mainTitleDiv: "[&>*]:headingMHeavy pb-2",
                        descriptionDiv: "pb-2",
                        imageLabelDiv: "[&>*]:headingSHeavy [&>*]:text-[14px] [&>*]:leading-[20px] [&>*]:pb-2",
                        imageWrapperDiv: "pb-2 mt-auto",
                        merchnatIdNotAvailableDiv: "text-center pt-1",
                        merchnatIdNotAvailableLabel: "bodyFont mb-2",
                        searchByStoreNameOrLocationDiv: "smallBodyRegularM_mktg font-bold",
                        searchByStoreNameOrLocationLabel: "text-SnapNeutral",
                        merchantIdContainer: "flex flex-col py-8 px-6 w-full",
                        merchantIdMainDiv: "block text-lg mb-4",
                        merhcnatIdFormDiv: "flex flex-col w-full max-w-[400px] mx-auto",
                        errorMessageDiv: "block text-SnapError text-[14px] leading-[20px] ml-4",
                        ctaButtonDiv: "flex flex-row px-0 w-full ",
                        ctaButtonField: "w-full p-3 mx-1",
                        merchantCard: "h-full bg-white border-2 border-SnapLightGray w-full p-3 mb-4",
                        merchantCardTitleDiv: "flex items-center justify-between",
                        merchantCardTitle: "text-SnapDarkBlue bodyHeavyFont",
                        merchantCardAddress: "text-SnapGrey400 bodyFont"
                    }
                });
            var m = l(50360),
                x = l(2669),
                u = l(2265),
                p = l(53738),
                h = l(29637),
                g = l(45223),
                f = l(39343),
                b = l(16632),
                v = l(67753),
                j = l(63941),
                y = l(31059),
                w = l(44589),
                C = l(99027),
                N = l(53387);
            let _ = b.Ry().shape({
                    merchantId: b.Z_().required("shared.somethingWrongPleaseTryAgain")
                }),
                k = y.appConfig.applyEndpoint;
            var S = function() {
                    var e;
                    let {
                        variation: t = "default"
                    } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, l = (0, s.useTranslations)(), n = o(t), {
                        fetchMerchantDetailsByMerchantId: i
                    } = (0, p.RL)(), [r, d] = (0, u.useState)(!1), c = (0, u.useRef)(null), [m, b] = (0, u.useState)(null), y = (0, w.v)(), S = (0, C.qf)(), B = (0, s.useLocale)(), {
                        isEnabled: I
                    } = (0, N._)(j.Co.Oslo), {
                        isEnabled: T
                    } = (0, N._)(j.Co.Osal), {
                        isEnabled: W
                    } = (0, N._)(j.Co.Osric), [M, L] = (0, u.useState)(!1), {
                        handleSubmit: D,
                        control: H,
                        setError: F,
                        clearErrors: R,
                        formState: {
                            isValid: P
                        },
                        trigger: q
                    } = (0, f.cI)({
                        defaultValues: {
                            merchantId: ""
                        },
                        mode: "all",
                        resolver: (0, v.X)(_)
                    }), A = (0, f.qo)({
                        control: H,
                        name: "merchantId",
                        defaultValue: void 0
                    }), Z = (0, h.Nr)(A, 200);
                    (0, u.useEffect)(() => {
                        var e, t;
                        null === (t = c.current) || void 0 === t || null === (e = t.querySelector("input")) || void 0 === e || e.setAttribute("inputmode", "numeric")
                    }, [c]);
                    let E = e => "INSTALLMENT" === e.productType ? "RIC" : "LOAN" === e.productType ? "BP1" : "LTO" === e.productType ? "LTO" : void 0,
                        G = e => {
                            var t, l, a;
                            L(!0);
                            let n = "",
                                i = E(e),
                                s = null == e ? void 0 : null === (t = e.productType) || void 0 === t ? void 0 : t.toLowerCase();
                            if ("loan" === s && I || "installment" === s && W || "lease" === s && T) {
                                let t = S({
                                    entryPoint: "merchant-qrcode",
                                    targetApp: s,
                                    merchant: {
                                        merchantId: (null == e ? void 0 : null === (l = e.id) || void 0 === l ? void 0 : l.toString()) || "",
                                        agreementType: i
                                    },
                                    locale: B
                                });
                                t.success && t.url ? n = t.url : console.error("Launch failed:", t.error)
                            } else {
                                let t = new URLSearchParams({
                                    merchantId: (null == e ? void 0 : null === (a = e.id) || void 0 === a ? void 0 : a.toString()) || "",
                                    source: "QR_CODE",
                                    paramId: null,
                                    ...y
                                });
                                n = "loan" === s || "installment" === s ? "".concat(k, "/snap-loan/landing?").concat(t.toString()) : "".concat(k, "/snap-com?").concat(t.toString())
                            }
                            window.location.href = n
                        },
                        z = e => {
                            b(e), R(), q()
                        },
                        O = async e => {
                            if (e > 0) {
                                d(!0);
                                let t = await i(e);
                                null === t ? F("merchantId", {
                                    message: "shared.somethingWrongPleaseTryAgain"
                                }) : z(t), d(!1)
                            }
                        },
                        U = async () => {
                            m ? G(m) : O(Number.parseInt(Z))
                        };
                    return (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(x.RenderIf, {
                            condition: M,
                            children: (0, a.jsx)(x.AppSpinner, {})
                        }), (0, a.jsx)(x.RenderIf, {
                            condition: !M,
                            children: (0, a.jsx)("div", {
                                children: (0, a.jsx)("div", {
                                    className: n.merchantIdMainDiv,
                                    children: (0, a.jsx)("form", {
                                        "data-testid": "merchantIdForm",
                                        onSubmit: D(U),
                                        children: (0, a.jsxs)("div", {
                                            className: n.merhcnatIdFormDiv,
                                            children: [m ? (0, a.jsxs)(x.SolidCard, {
                                                "data-testid": "merchantDetailsCard",
                                                className: n.merchantCard,
                                                children: [(0, a.jsxs)("div", {
                                                    className: n.merchantCardTitleDiv,
                                                    children: [(0, a.jsx)("h2", {
                                                        "data-testid": "merchantDetailsDBAName",
                                                        className: n.merchantCardTitle,
                                                        children: null === (e = m.dbaName) || void 0 === e ? void 0 : e.toUpperCase()
                                                    }), (0, a.jsx)(j.r_, {
                                                        merchant: m
                                                    })]
                                                }), (0, a.jsx)("h5", {
                                                    className: n.merchantCardAddress,
                                                    "data-testid": "streetAddress",
                                                    children: m.streetAddress
                                                }), (0, a.jsxs)("h5", {
                                                    className: n.merchantCardAddress,
                                                    "data-testid": "address",
                                                    children: [m.city, ", ", m.state, " ", m.zipCode]
                                                })]
                                            }) : (0, a.jsx)(g.JO, {
                                                name: "merchantId",
                                                control: H,
                                                render: (e, t) => (0, a.jsx)(x.FormattedTextField, { ...e,
                                                    fullWidth: !0,
                                                    label: l("shared.merchantIdLabel"),
                                                    error: t,
                                                    "data-testid": "merchantIdTextField",
                                                    mask: "000000000",
                                                    maskedValue: !1,
                                                    inputMode: "numeric",
                                                    autoComplete: "off",
                                                    InputProps: {
                                                        ref: c
                                                    }
                                                })
                                            }), (0, a.jsxs)("div", {
                                                className: n.ctaButtonDiv,
                                                children: [m && (0, a.jsx)(x.Button, {
                                                    "data-testid": "backButton",
                                                    type: "button",
                                                    variant: "secondary",
                                                    className: n.ctaButtonField,
                                                    onClick: () => b(null),
                                                    children: l("shared.back")
                                                }), (0, a.jsx)(x.Button, {
                                                    "data-testid": "submitButton",
                                                    type: "submit",
                                                    variant: "primary",
                                                    loading: r,
                                                    disabled: !P || r,
                                                    className: n.ctaButtonField,
                                                    children: m ? l("shared.apply_now") : l("shared.continueButtonLabel")
                                                })]
                                            })]
                                        })
                                    })
                                })
                            })
                        })]
                    })
                },
                B = l(77183),
                I = l(71141);

            function T(e) {
                let {
                    index: t,
                    title: l,
                    description: n,
                    image_label: c,
                    image: p,
                    background_color: h,
                    variation: g
                } = e, f = (0, s.useTranslations)(), b = o(g), {
                    tracking: v
                } = (0, I.E)();
                return (0, u.useEffect)(() => {
                    null == v || v.logContentViewedEvent({
                        content_name: "scanned to apply",
                        content_value: "verify your preferred store"
                    })
                }, [v]), (0, a.jsxs)("div", {
                    "data-testid": "qr-card-slice",
                    "data-slice-index": t,
                    className: b.mainSliceContainer,
                    children: [(0, a.jsxs)("div", {
                        className: i()(b.mainSliceInnerContainer, h ? (0, m.dF)(h).backgroundColorClass : "bg-SnapLightBlue"),
                        children: [(0, a.jsx)(x.RenderIf, {
                            condition: l,
                            children: (0, a.jsx)("div", {
                                "data-testid": "qr-code-title",
                                className: b.mainTitleDiv,
                                children: (0, a.jsx)(r.g1, {
                                    field: l,
                                    type: "rich-text"
                                })
                            })
                        }), (0, a.jsx)(x.RenderIf, {
                            condition: n,
                            children: (0, a.jsx)("p", {
                                "data-testid": "qr-code-desc",
                                className: b.descriptionDiv,
                                children: n
                            })
                        }), (0, a.jsx)(x.RenderIf, {
                            condition: c,
                            children: (0, a.jsx)("div", {
                                "data-testid": "qr-image-label",
                                className: b.imageLabelDiv,
                                children: (0, a.jsx)(r.g1, {
                                    field: c,
                                    type: "rich-text"
                                })
                            })
                        }), (0, a.jsx)(x.RenderIf, {
                            condition: r.W1.isFilled.image(p),
                            children: (0, a.jsx)("div", {
                                className: b.imageWrapperDiv,
                                children: (0, a.jsx)(d.C, {
                                    "data-testid": "qr-code-image",
                                    image: p,
                                    width: 548,
                                    height: 162,
                                    fallbackAlt: "QR code image"
                                })
                            })
                        })]
                    }), (0, a.jsxs)("div", {
                        className: b.merchantIdContainer,
                        children: [(0, a.jsx)(S, {}), (0, a.jsxs)("div", {
                            className: b.merchnatIdNotAvailableDiv,
                            children: [(0, a.jsx)("p", {
                                className: b.merchnatIdNotAvailableLabel,
                                children: f("shared.merchnatIdNotAvailable")
                            }), (0, a.jsx)("p", {
                                className: b.searchByStoreNameOrLocationDiv,
                                children: (0, a.jsx)(B.rU, {
                                    href: "/find-stores",
                                    "data-testid": "continueButton",
                                    className: "text-SnapNeutral",
                                    children: f("shared.searchByStoreNameOrLocation")
                                })
                            })]
                        })]
                    })]
                })
            }
        },
        68096: function(e, t, l) {
            "use strict";
            l.d(t, {
                RatingAndReviewsInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(50360),
                i = l(29637),
                s = l(4967),
                r = l(9772),
                d = l.n(r),
                o = l(14595),
                c = l(57818),
                m = l(27308);
            l(2265);
            var x = l(2669);
            let u = (0, c.default)(() => l.e(1991).then(l.bind(l, 91991)), {
                loadableGenerated: {
                    webpack: () => [91991]
                },
                ssr: !1
            });

            function p(e) {
                var t, l;
                let {
                    index: r,
                    variation: c,
                    image: p,
                    image_thumbnail_mobile: h,
                    heading: g,
                    worry_free_icon: f,
                    worry_free_title: b,
                    worry_free_description: v,
                    customer_rating: j,
                    rating_title: y,
                    rating_description: w,
                    google_icon: C,
                    cta_label: N,
                    cta_url: _,
                    position_of_the_icon: k,
                    main_background_color: S,
                    top_background_color: B,
                    bottom_background_color: I,
                    text_color: T,
                    primary_heading: W,
                    secondary_heading: M,
                    phone_number: L,
                    phone_icon: D,
                    email: H,
                    email_icon: F
                } = e, R = "left" === k ? "order-0 mr-[2px]" : "order-1 ml-[2px]", P = null !== (t = (0, n.bu)(B)) && void 0 !== t ? t : s.colors.SnapWhite, q = null !== (l = (0, n.bu)(I)) && void 0 !== l ? l : s.colors.SnapWhite;
                return (0, a.jsx)("div", {
                    "data-testid": "rating-and-review-slice",
                    "data-slice-index": r,
                    style: {
                        background: "linear-gradient(to bottom, ".concat(P, " 50%, ").concat(q, " 50%)")
                    },
                    children: (0, a.jsx)("div", {
                        className: d()("md:rounded-[40px] px-5 xxl:px-80 py-[48px] lg:py-[108px]", T ? (0, i.Lq)(S).backgroundColorClass : "bg-SnapNeutral"),
                        children: (0, a.jsxs)("div", {
                            className: "snap-container-no-pad",
                            children: [(0, a.jsxs)("div", {
                                className: "snap-row justify-center pb-6",
                                children: [(0, a.jsx)(x.RenderIf, {
                                    condition: p || h,
                                    children: (0, a.jsx)(m.Cx, {
                                        className: "md:hidden",
                                        image: p,
                                        group: "mobile",
                                        groupImage: h,
                                        width: 176,
                                        height: 40
                                    })
                                }), (0, a.jsx)(x.RenderIf, {
                                    condition: p,
                                    children: (0, a.jsx)(m.Cx, {
                                        className: "hidden md:block",
                                        image: p,
                                        width: 205,
                                        height: 52
                                    })
                                })]
                            }), (0, a.jsx)("div", {
                                className: "flex justify-center",
                                children: (0, a.jsx)("div", {
                                    className: d()("snap-row w-full", "default" === c && "md:w-[615px]", "snapSupportContact" === c && "md:w-[628px]"),
                                    children: (0, a.jsxs)("div", {
                                        className: d()("w-full text-center", "[&>*]:text-[32px] md:[&>*]:text-[60px] [&>*]:font-medium md:[&>*]:font-normal [&>*]:leading-[40px] md:[&>*]:leading-[72px]", T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                        "data-testid": "rating-and-review-heading",
                                        children: [(0, a.jsx)(x.RenderIf, {
                                            condition: g,
                                            children: (0, a.jsx)(m.g1, {
                                                field: g,
                                                type: "styled-heading"
                                            })
                                        }), (0, a.jsx)(x.RenderIf, {
                                            condition: W || M,
                                            children: (0, a.jsxs)("div", {
                                                className: "[&>*]:smallHeadlineMediumH2_mktg md:[&>*]:largeHeadlineRegularH2_mktg [&>*]:m-0 sm:[&>*]:inline md:[&>*]:inline-block",
                                                children: [(0, a.jsx)(x.RenderIf, {
                                                    condition: W,
                                                    children: (0, a.jsx)(m.g1, {
                                                        field: W,
                                                        type: "styled-heading"
                                                    })
                                                }), (0, a.jsx)(x.RenderIf, {
                                                    condition: M,
                                                    children: (0, a.jsx)(m.g1, {
                                                        field: M,
                                                        type: "styled-heading"
                                                    })
                                                })]
                                            })
                                        })]
                                    })
                                })
                            }), (0, a.jsx)("div", {
                                className: "md:snap-row md:px-0 pt-12",
                                children: (0, a.jsxs)("section", {
                                    className: d()("default" === c && "row", "snapSupportContact" === c && "flex flex-col md:flex-row", "justify-center text-center space-y-6 md:space-y-0 md:space-x-11 px-4"),
                                    children: [(0, a.jsxs)("div", {
                                        className: d()("w-full md:px-0", "default" === c && "md:w-2/5 px-14", "snapSupportContact" === c && "md:w-1/2"),
                                        children: [(0, a.jsxs)("div", {
                                            className: d()("[&>p]:mt-2 [&>p]:mb-0 [&>p]:font-medium", T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                            "data-testid": "worry-free-title",
                                            children: [f && (0, a.jsx)(m.Cx, {
                                                image: f,
                                                width: 24,
                                                height: 24
                                            }), D && (0, a.jsx)(m.Cx, {
                                                image: D,
                                                fallbackAlt: "Phone Icon",
                                                width: 24,
                                                height: 24,
                                                className: "pb-2"
                                            }), (0, a.jsx)(x.RenderIf, {
                                                condition: b,
                                                children: (0, a.jsx)(m.g1, {
                                                    field: b
                                                })
                                            }), (0, a.jsx)(x.RenderIf, {
                                                condition: L,
                                                children: (0, a.jsx)("a", {
                                                    href: "tel:".concat(m.W1.asText(L)),
                                                    className: d()(T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                                    children: (0, a.jsx)(m.g1, {
                                                        field: L
                                                    })
                                                })
                                            })]
                                        }), (0, a.jsx)(x.RenderIf, {
                                            condition: v,
                                            children: (0, a.jsx)("div", {
                                                className: d()("[&>p]:mb-0 md:mb-2", T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                                "data-testid": "worry-free-description",
                                                children: (0, a.jsx)(m.g1, {
                                                    field: v
                                                })
                                            })
                                        })]
                                    }), (0, a.jsx)(o.Z, {
                                        className: "h-[1px] md:w-[1px] md:h-auto px-0 bg-SnapWhite opacity-30",
                                        orientation: "vertical",
                                        flexItem: !0
                                    }), (0, a.jsxs)("div", {
                                        className: d()("w-full md:px-0", "default" === c && "md:w-2/5 px-14", "snapSupportContact" === c && "md:w-1/2"),
                                        children: [(0, a.jsxs)("div", {
                                            className: d()("[&>p]:mt-2 [&>p]:mb-0 [&>p]:font-medium", T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                            "data-testid": "rating-title",
                                            children: [(0, a.jsx)(x.RenderIf, {
                                                condition: j,
                                                children: (0, a.jsx)(u, {
                                                    rating: Number(j) || 0,
                                                    starRatedColor: s.colors.SnapYellow,
                                                    starEmptyColor: "rgba(255, 255, 255, 0.3)",
                                                    starSpacing: "0",
                                                    starDimension: "20px",
                                                    numberOfStars: 5
                                                })
                                            }), (0, a.jsx)(x.RenderIf, {
                                                condition: y,
                                                children: (0, a.jsx)(m.g1, {
                                                    field: y,
                                                    type: "rich-text"
                                                })
                                            }), F && (0, a.jsx)(m.Cx, {
                                                image: F,
                                                fallbackAlt: "Email Icon",
                                                width: 24,
                                                height: 24,
                                                className: "pb-2"
                                            }), (0, a.jsx)(x.RenderIf, {
                                                condition: H,
                                                children: (0, a.jsx)("a", {
                                                    href: "mailto:".concat(m.W1.asText(H)),
                                                    className: d()(T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                                    children: (0, a.jsx)(m.fQ, {
                                                        field: H
                                                    })
                                                })
                                            })]
                                        }), (0, a.jsx)("div", {
                                            className: d()("mb-8 md:mb-2", T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                            "data-testid": "rating-description",
                                            children: (0, a.jsx)(m.g1, {
                                                field: w,
                                                type: "rich-text"
                                            })
                                        })]
                                    })]
                                })
                            }), m.W1.isFilled.link(_) && (0, a.jsx)("div", {
                                className: "snap-row pt-4 md:pt-10",
                                children: (0, a.jsx)("div", {
                                    className: "w-full md:w-auto flex justify-center flex-row items-center",
                                    children: (0, a.jsx)(m.MI, {
                                        className: "no-underline border-1 border-white rounded-lg w-full",
                                        link: _,
                                        children: (0, a.jsxs)("div", {
                                            className: d()("relative flex justify-center flex-row items-center pt-4 px-12 [&>p]:font-medium [&>p]:pl-1", T ? (0, i.Lq)(T).textColorClass : "text-SnapWhite"),
                                            children: [(0, a.jsx)(m.Cx, {
                                                image: null,
                                                fallbackImage: "/assets/icons/system/google-logo.svg",
                                                fallbackAlt: "Google Reviews | See all",
                                                height: 24,
                                                width: 24,
                                                className: d()("self-start ".concat(R))
                                            }), (0, a.jsx)("span", {
                                                className: d()("[&>p]:".concat(!R)),
                                                children: (0, a.jsx)(m.g1, {
                                                    field: N,
                                                    type: "styled-heading"
                                                })
                                            })]
                                        })
                                    })
                                })
                            })]
                        })
                    })
                })
            }
        },
        39131: function(e, t, l) {
            "use strict";
            l.d(t, {
                RectangleChannelsBlockInternal: function() {
                    return c
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(93541),
                s = l(93939),
                r = l(29637),
                d = l(9772),
                o = l.n(d);

            function c(e) {
                let {
                    header_title: t,
                    header_title_color: l,
                    rectangle_items_per_row: d,
                    full_bg_color: c,
                    card_bg_color: m,
                    card_title_color: x,
                    items: u,
                    index: p
                } = e, h = String(d) || "2";
                return (0, a.jsx)("div", {
                    "data-testid": "RectangleChannelsBlock",
                    "data-slice-index": p,
                    className: o()("py-1 md:py-12 mt-0", (0, r.Lq)(c).backgroundColorClass),
                    children: (0, a.jsxs)(s.eT, {
                        "data-testid": "RectangleChannelsBlockContainer",
                        className: o()("snap-container", "lg:my-8"),
                        children: [i.W1.isFilled.richText(t) && (0, a.jsx)("div", {
                            className: o()("flex justify-center md:text-center pb-12 md:pb-6 pb-md-10 px-4 md:px-24 [&>h2]headingMHeavy [&>h2]md:headingL", (0, r.Lq)(l).textColorClass),
                            "data-testid": "RectangleChannelsBlock-title",
                            children: (0, a.jsx)(n.g1, {
                                field: t,
                                type: "heading1-variant"
                            })
                        }), (0, a.jsx)("section", {
                            className: o()("row justify-center md:flex-wrap grid grid-cols-1 ", "2" === h ? "md:grid-cols-2" : "3" === h ? "md:grid-cols-3" : "4" === h ? "md:grid-cols-4" : "", " gap-3 w-fit mx-auto"),
                            children: null == u ? void 0 : u.map((e, t) => (0, a.jsx)("div", {
                                "data-testid": "RectangleChannelsBlockItem",
                                className: o()("flex items-center m-auto md:m-1.5 pl-6 py-10 h-32 w-72 md:h-44 relative"),
                                style: {
                                    background: "linear-gradient(to top left, ".concat(m, " 0%, ").concat(m, " 88%, #67B25E 20%, #67B25E 100%)")
                                },
                                children: i.W1.isFilled.image(null == e ? void 0 : e.icon) && (0, a.jsxs)(a.Fragment, {
                                    children: [(0, a.jsx)("div", {
                                        className: "absolute top-0 left-3 w-[10px] h-[20px] origin-center rotate-[55deg] border-b-4 text-SnapWhite border-r-4"
                                    }), (0, a.jsx)("div", {
                                        className: "pr-3 min-w-[27%]",
                                        children: (0, a.jsx)(n.Cx, {
                                            image: null == e ? void 0 : e.icon,
                                            width: 150,
                                            height: 150,
                                            className: "max-w-10",
                                            "data-testid": "RectangleChannelsBlock-icon"
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: "check"
                                    }), (0, a.jsx)("div", {
                                        "data-testid": "RectangleChannelsBlock-title",
                                        className: o()((0, r.Lq)(x).textColorClass, "[&>p]bodyHeavyFont", "[&>p]m-0"),
                                        children: (0, a.jsx)(n.g1, {
                                            field: null == e ? void 0 : e.tile_title,
                                            type: "heading1-variant"
                                        })
                                    })]
                                })
                            }, t))
                        })]
                    })
                })
            }
        },
        92974: function(e, t, l) {
            "use strict";
            l.d(t, {
                Redirect301Internal: function() {
                    return r
                }
            });
            var a = l(57437),
                n = l(77183),
                i = l(2265),
                s = l(27308);

            function r(e) {
                let {
                    index: t,
                    redirect_link_301: l
                } = e, {
                    push: r
                } = (0, n.tv)();
                return (0, i.useLayoutEffect)(() => {
                    r && s.W1.isFilled.link(l) && r(s.W1.asLink(l))
                }, [l, r]), (0, a.jsx)("div", {
                    "data-testid": "redirect301Container",
                    "data-slice-index": t
                })
            }
        },
        78272: function(e, t, l) {
            "use strict";
            l.d(t, {
                ResourcesSliceInternal: function() {
                    return v
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(9772),
                s = l.n(i),
                r = l(18087),
                d = l(2265),
                o = l(27308),
                c = l(93939),
                m = l(52933);
            let x = e => {
                    let t = u();
                    return t[e] || t["default-slice"]
                },
                u = () => ({
                    "default-slice": {
                        mainSliceContainer: "py-4 md:py-1",
                        resourcesSliceHeadingDiv: "flex flex-row justify-between items-center",
                        resourcesSliceHeading: "text-SnapDarkBlue [&>*]:mr-auto [&>*]:font-medium md:[&>*]:font-normal [&>*]:text-[38px] md:[&>*]:text-[60px] [&>*]:leading-[50px]",
                        resourcesBlogSection: "row md:flex-wrap pt-4 md:pt-10",
                        resourcesBlogContainer: "bg-white w-full md:w-[33%] mb-4 pt-2 flex flex-col text-left items-left shrink",
                        resourcesSliceTitleDiv: "text-SnapDarkBlue pb-4 pt-3 border-b-1 border-SnapNeutral200 md:border-none",
                        resourcesCtaButtonMobile: "w-[93%] md:w-auto h-[42px] mt-2 md:mt-0 cursor-pointer text-center font-medium text-[16px] leading-[24px] text-SnapDarkBlue border-1 border-SnapDarkBlue rounded-lg py-[9px] mx-3",
                        resourcesCtaButtonDesktop: "h-[42px] cursor-pointer font-medium text-[16px] leading-[24px] text-SnapDarkBlue hover:text-SnapGreen border-1 border-SnapDarkBlue rounded-lg py-[9px] px-[30px]"
                    }
                });
            var p = l(77183),
                h = l(50360),
                g = l(36270);
            let f = {
                    blog: "b2c",
                    "business-blog": "b2b",
                    newsroom: "newsroom"
                },
                b = {
                    blog: "blogs",
                    "business-blog": "business-blogs",
                    newsroom: "newsroom"
                },
                v = e => {
                    let {
                        title: t,
                        blog_type: l,
                        cta_link: i,
                        cta_text: u,
                        blog_title_color: v,
                        variation: j
                    } = e, y = (0, n.useHandHeld)(), w = (0, r.useTranslations)(), C = x(j), {
                        getNRecentBlogs: N
                    } = (0, g.G)(), [_, k] = (0, d.useState)([]), [S, B] = (0, d.useState)(3), [I, T] = (0, d.useState)(!0), W = (0, r.useLocale)(), M = (0, d.useMemo)(() => l || "blog", [l]);
                    (0, d.useEffect)(() => {
                        let e = () => {
                            window.matchMedia("(max-width: 767px)").matches ? B(2) : B(3)
                        };
                        e(), window.addEventListener("resize", e)
                    }, [M, I, W, S]), (0, d.useEffect)(() => {
                        (async () => {
                            k((await N({
                                n: S,
                                blog_type: f[M] || "b2c",
                                locale: W
                            })).map(e => ({ ...e.data,
                                slug: e.slug
                            })))
                        })()
                    }, [S, M, W]);
                    let L = (0, a.jsx)(p.rU, {
                        href: (null == i ? void 0 : i.url) || l || "/blog",
                        "data-testid": "resourcesButton",
                        className: s()(y ? C.resourcesCtaButtonMobile : C.resourcesCtaButtonDesktop),
                        children: o.W1.isFilled.richText(u) ? (0, a.jsx)(o.g1, {
                            field: u,
                            type: "rich-text"
                        }) : w("shared.seeAllResources")
                    });
                    return (0, a.jsx)(n.RenderIf, {
                        condition: _ && (null == _ ? void 0 : _.length) > 0,
                        children: (0, a.jsx)("div", {
                            className: s()(C.mainSliceContainer),
                            children: (0, a.jsxs)(c.eT, {
                                "data-testid": "resources-slice",
                                className: s()("snap-container"),
                                children: [(0, a.jsx)(n.RenderIf, {
                                    condition: t,
                                    children: (0, a.jsxs)("div", {
                                        className: C.resourcesSliceHeadingDiv,
                                        "data-testid": "resources-slice-heading",
                                        children: [(0, a.jsx)("div", {
                                            className: C.resourcesSliceHeading,
                                            children: (0, a.jsx)(o.g1, {
                                                field: t,
                                                type: "rich-text"
                                            })
                                        }), !y && L]
                                    })
                                }), (0, a.jsx)(n.RenderIf, {
                                    condition: _ && (null == _ ? void 0 : _.length) > 0,
                                    children: (0, a.jsxs)("section", {
                                        className: C.resourcesBlogSection,
                                        children: [null == _ ? void 0 : _.map((e, t) => {
                                            var i;
                                            let r = "/".concat(b[l], "/").concat(null == e ? void 0 : e.slug);
                                            return (0, a.jsxs)("div", {
                                                "data-testid": "resourcesBlogItem",
                                                className: C.resourcesBlogContainer,
                                                children: [(0, a.jsx)(n.RenderIf, {
                                                    condition: o.W1.isFilled.image(null == e ? void 0 : e.hero_image),
                                                    children: (0, a.jsx)(p.rU, {
                                                        href: r,
                                                        children: (0, a.jsx)("div", {
                                                            className: "pb-2 text-center",
                                                            children: (0, a.jsx)(m.C, {
                                                                "data-testid": "image",
                                                                image: e.hero_image,
                                                                fallbackImage: "/assets/cms/temp_placeholder.jpg",
                                                                fallbackAlt: w("shared.blog_image_alt"),
                                                                width: 684,
                                                                height: 446,
                                                                className: "rounded-2xl",
                                                                enableVendorOptimization: !0
                                                            })
                                                        })
                                                    })
                                                }), (0, a.jsx)(n.RenderIf, {
                                                    condition: null == e ? void 0 : e.title,
                                                    children: (0, a.jsx)(p.rU, {
                                                        href: r,
                                                        children: (0, a.jsx)("div", {
                                                            "data-testid": "resourcesSlice-title",
                                                            className: C.resourcesSliceTitleDiv,
                                                            children: (0, a.jsx)("span", {
                                                                className: s()("smallHeadlineMediumH6_mktg md:largeHeadlineMediumH6_mktg [&>p]:mb-0", null !== (i = (0, h.uu)(v).textColorClass) && void 0 !== i ? i : "text-SnapDarkBlue"),
                                                                children: null == e ? void 0 : e.title
                                                            })
                                                        })
                                                    })
                                                })]
                                            }, t)
                                        }), y && L]
                                    })
                                })]
                            })
                        })
                    })
                }
        },
        8686: function(e, t, l) {
            "use strict";
            l.d(t, {
                ReviewsInternal: function() {
                    return C
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(9318),
                s = l(2265),
                r = l(50360),
                d = l(27308),
                o = l(14595),
                c = l(29637);
            let m = (e, t) => {
                    let l = x(t);
                    return l[e] || l["default-slice"]
                },
                x = e => {
                    let {
                        background_color: t,
                        heading_text_color: l,
                        heading_text_font: a,
                        style_reviews_box: n
                    } = e;
                    return {
                        "default-slice": {
                            reviewSection: "bg-SnapDarkBlue text-center py-14 md:py-16",
                            title: "text-SnapLightBlue text-left headingL md:headingXL md:text-center",
                            reviewSectionContainerParent: "overflow-hidden",
                            reviewSectionContainer: "flex md:my-16 md:pt-2 sm:my-8 sm:pt-2",
                            button: "m-0 w-full",
                            footnote: "text-SnapWhite bodyHeavyFont mb-0 pt-[1px]"
                        },
                        newHomePageUi: {
                            reviewSection: (0, c.Lq)(t).backgroundColorClass + " text-center py-14 md:py-16",
                            title: (0, c.Lq)(l).textColorClass + " text-left ml-2 md:text-center md:ml-none " + ("headingL_mktg" === a ? "headingMHeavy_mktg md:headingL_mktg" : "headingMHeavy_mktg md:headingXL_mktg"),
                            reviewSectionContainerParent: n ? "overflow-hidden md:overflow-visible " : "",
                            reviewSectionContainer: n ? "flex md:my-8 md:my-16 md:pt-2 md:justify-between" : "flex flex-col md:flex-row md:mt-8 md:mt-16 md:pt-2 md:justify-between",
                            button: "mx-4 w-[calc(100%-32px)] md:mx-0 md:w-auto",
                            footnote: (0, c.Lq)(l).textColorClass + " bodyHeavyFont mb-0 pt-[1px]"
                        }
                    }
                };
            var u = l(4967),
                p = l(9772),
                h = l.n(p),
                g = l(57818);
            let f = e => {
                let t = new Date(e.replace(/-/g, "/")).toDateString().split(" ");
                return t.splice(0, 1), t.join().replace(",", " ")
            };
            var b = l(56586),
                v = l.n(b);
            let j = (0, g.default)(() => l.e(1991).then(l.bind(l, 91991)), {
                    loadableGenerated: {
                        webpack: () => [91991]
                    },
                    ssr: !1
                }),
                y = e => {
                    let {
                        item: t,
                        index: l,
                        updateActiveIndex: i,
                        active: s
                    } = e, {
                        customer_name: r,
                        customer_profile: o,
                        customer_rating: c,
                        date_of_review: m,
                        external_link: x,
                        external_link_label: p,
                        review_description: g,
                        review_title: b
                    } = t, y = m ? f(m) : "";
                    return (0, a.jsxs)("div", {
                        "data-testid": "review-card" + l,
                        className: h()("p-6 md:p-6", v().reviewCardContainer, v().slide, {
                            "bg-SnapWhite": s,
                            [v().selectedReview]: s
                        }),
                        onMouseOver: () => i(l),
                        onClick: () => i(l),
                        children: [(0, a.jsxs)("div", {
                            className: "flex mb-2",
                            children: [(0, a.jsx)("div", {
                                className: "block",
                                children: (0, a.jsx)(n.Avatar, {
                                    url: o ? d.W1.asImageUrl(o) : "",
                                    displayText: (null == o ? void 0 : o.alt) ? null == o ? void 0 : o.alt : d.W1.asText(r),
                                    size: 48
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex flex-col justify-end ml-4",
                                children: [(0, a.jsx)("h4", {
                                    className: h()(s ? "text-SnapGrey500" : "text-SnapWhite", "headingM", "text-start", v().reviewerName),
                                    children: (0, a.jsx)(d.fQ, {
                                        field: r
                                    })
                                }), (0, a.jsxs)("div", {
                                    className: h()("text-start", v().starContainer),
                                    children: [(0, a.jsx)(j, {
                                        rating: null == c ? 0 : Number(c),
                                        starRatedColor: s ? u.colors.SnapMediumBlue : u.colors.SnapLightBlue,
                                        starEmptyColor: s ? "rgba(54, 107, 221, 0.3)" : "rgba(255, 255, 255, 0.3)",
                                        starSpacing: "0",
                                        starDimension: "20px",
                                        numberOfStars: 5
                                    }), (0, a.jsx)("span", {
                                        className: h()("text-SnapLightBlue", "inline-block", "ml-2", "secondaryFont", {
                                            "text-SnapGrey100": s
                                        }),
                                        children: y
                                    })]
                                })]
                            })]
                        }), (0, a.jsx)("h5", {
                            className: h()(s ? "text-SnapGrey500" : "text-SnapWhite", "text-start", "bodyHeavyFont", "mb-0"),
                            children: (0, a.jsx)(d.fQ, {
                                field: b
                            })
                        }), (0, a.jsx)("p", {
                            className: h()(s ? "text-SnapGrey500" : "text-SnapWhite", "text-start", "bodyFont", "mb-0", v().reviewDescription),
                            children: (0, a.jsx)(d.fQ, {
                                field: g
                            })
                        }), (0, a.jsx)(n.RenderIf, {
                            condition: d.W1.isFilled.link(x) && p,
                            children: (0, a.jsx)("div", {
                                className: h()("text-start", v().linkContainer),
                                children: (0, a.jsx)(d.wz, {
                                    link: x,
                                    variant: "link",
                                    buttonClassName: h()("".concat(s ? "" : "text-SnapLightBlue")),
                                    label: p,
                                    showButton: !0
                                })
                            })
                        })]
                    })
                },
                w = e => {
                    let {
                        item: t,
                        index: l,
                        updateActiveIndex: n,
                        active: i,
                        starColor: s,
                        reviewsTextColor: r,
                        reviewsBackgroundColor: o,
                        styleReviewsBox: m,
                        customerNamePosition: x
                    } = e, {
                        customer_name: p,
                        customer_profile: g,
                        customer_rating: f,
                        date_of_review: b,
                        external_link: v,
                        external_link_label: y,
                        review_description: w,
                        review_title: C
                    } = t;
                    return (0, a.jsxs)("div", {
                        "data-testid": "review-card" + l,
                        className: h()((0, c.Lq)(o).backgroundColorClass, "p-6 md:p-6", m && "rounded-lg shadow-[-3px_2px_20px_0_rgba(0,0,0,0.06),2px_2px_6px_0_rgba(0,0,0,0.10)]", m ? "w-full md:w-[49%] lg:w-[32%] h-auto my-8 mx-4 md:my-0 md:mx-0" : "w-full md:w-[49%] lg:w-[32%] h-auto"),
                        onMouseOver: () => n(l),
                        onClick: () => n(l),
                        children: [(0, a.jsxs)("div", {
                            className: h()("flex justify-between"),
                            children: [(0, a.jsx)(j, {
                                rating: null == f ? 0 : Number(f),
                                starRatedColor: u.colors["Snap".concat(s[0].toUpperCase() + s.slice(1))],
                                starEmptyColor: "rgba(255, 255, 255, 0.3)",
                                starSpacing: "0",
                                starDimension: "20px",
                                numberOfStars: 5
                            }), (0, a.jsx)("div", {
                                "data-testid": "dateOfReview" + l,
                                children: b ? d.W1.asDate(b).toLocaleDateString("en-US", {
                                    timeZone: "UTC",
                                    month: "short",
                                    day: "2-digit",
                                    year: "numeric"
                                }) : ""
                            })]
                        }), "top" === x && (0, a.jsx)("h4", {
                            className: h()((0, c.Lq)(r).textColorClass, "bodyHeavyFont", "text-start", "mt-5"),
                            children: (0, a.jsx)(d.fQ, {
                                field: p
                            })
                        }), (0, a.jsx)("p", {
                            className: h()((0, c.Lq)(r).textColorClass, "text-start", "bodyFont", "mb-0", "mt-5"),
                            children: (0, a.jsx)(d.fQ, {
                                field: w
                            })
                        }), "top" !== x && (0, a.jsx)("h4", {
                            className: h()((0, c.Lq)(r).textColorClass, "bodyHeavyFont", "text-start", "mt-5"),
                            children: (0, a.jsx)(d.fQ, {
                                field: p
                            })
                        })]
                    })
                };
            l(75921);
            let C = e => {
                let {
                    index: t,
                    title: l,
                    heading_text_color: c,
                    heading_text_font: x,
                    subtitle: u,
                    button_link: p,
                    button_label: h,
                    footnote: g,
                    footnote_image: f,
                    show_divider: b,
                    customer_name_position: v,
                    background_color: j,
                    star_color: C,
                    reviews_text_color: N,
                    reviews_background_color: _,
                    style_reviews_box: k,
                    items: S,
                    variation: B
                } = e, I = m(B, {
                    background_color: j || "",
                    heading_text_color: c || "",
                    heading_text_font: x || "",
                    style_reviews_box: k || !1
                }), [T, W] = (0, s.useState)(0), [M, L] = (0, i.Z)({
                    dragFree: !1,
                    containScroll: "trimSnaps",
                    align: "center"
                }), D = (0, s.useCallback)(() => {
                    L && window.innerWidth < 768 && W(L.selectedScrollSnap())
                }, [L, W]), H = S.map((e, t) => (0, a.jsx)("div", {
                    children: (0, a.jsx)(y, {
                        item: e,
                        index: t,
                        active: T === t,
                        updateActiveIndex: () => W(t)
                    })
                }, t)), F = S.map((e, t) => (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)(w, {
                        item: e,
                        index: t,
                        active: T === t,
                        updateActiveIndex: () => W(t),
                        starColor: C,
                        reviewsTextColor: N,
                        reviewsBackgroundColor: _,
                        styleReviewsBox: k,
                        customerNamePosition: v
                    }, t), b && t < S.length - 1 && (0, a.jsxs)("div", {
                        "data-testid": "divider-" + t,
                        children: [(0, a.jsx)(o.Z, {
                            className: "mx-6 w-auto bg-SnapGreen block md:hidden",
                            flexItem: !0
                        }), (0, a.jsx)(o.Z, {
                            className: "mt-6 w-[1px] h-52 bg-SnapGreen hidden md:block",
                            orientation: "vertical",
                            flexItem: !0
                        })]
                    })]
                }));
                return (0, s.useEffect)(() => {
                    L && (D(), L.on("select", D))
                }, [L, D]), (0, a.jsxs)("section", {
                    "data-testid": "reviewSection",
                    "data-slice-index": t,
                    className: I.reviewSection,
                    children: [(0, a.jsxs)("div", {
                        className: "snap-container",
                        children: [(0, a.jsx)("h2", {
                            id: (0, r.W$)(d.W1.asText(l) || ""),
                            "data-testid": "reviewsSectionTitle",
                            className: I.title,
                            children: (0, a.jsx)(d.fQ, {
                                field: l
                            })
                        }), d.W1.isFilled.richText(u) && (0, a.jsx)("h3", {
                            id: (0, r.W$)(d.W1.asText(u) || ""),
                            className: "text-SnapWhite mt-2 mb-0 text-left bodyFont md:headingM md:text-center",
                            children: (0, a.jsx)(d.fQ, {
                                field: u
                            })
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "snap-container-no-pad",
                        children: [(0, a.jsx)("div", {
                            className: (I.reviewSectionContainerParent, "block md:hidden"),
                            ref: "default-slice" === B || "newHomePageUi" === B && k ? M : null,
                            children: (0, a.jsx)("div", {
                                className: I.reviewSectionContainer,
                                children: "newHomePageUi" === B ? F : H
                            })
                        }), (0, a.jsx)("div", {
                            className: (I.reviewSectionContainerParent, "hidden md:block"),
                            ref: null,
                            children: (0, a.jsx)("div", {
                                className: I.reviewSectionContainer,
                                children: "newHomePageUi" === B ? F : H
                            })
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "snap-container",
                        children: [(0, a.jsx)("div", {
                            className: "flex justify-center flex-col md:flex-row",
                            children: d.W1.isFilled.link(p) && (0, a.jsx)(d.MI, {
                                className: "no-underline",
                                link: p,
                                children: (0, a.jsx)(n.Button, {
                                    className: I.button,
                                    inverseMode: "default-slice" === B,
                                    variant: "newHomePageUi" === B ? "secondary" : "primary",
                                    "data-testid": "moreReviewsCta",
                                    children: h
                                })
                            })
                        }), (0, a.jsxs)("div", {
                            className: "flex justify-center mt-5",
                            children: [(0, a.jsx)("p", {
                                className: I.footnote,
                                children: (0, a.jsx)(d.fQ, {
                                    field: g
                                })
                            }), (0, a.jsx)(d.Cx, {
                                className: "ml-2",
                                image: f,
                                width: 88,
                                height: 22,
                                shouldSetHeightToAuto: !1
                            })]
                        })]
                    })]
                })
            }
        },
        70574: function(e, t, l) {
            "use strict";
            l.d(t, {
                RichTextSliceInternal: function() {
                    return d
                }
            });
            var a = l(57437),
                n = l(9772),
                i = l.n(n),
                s = l(93939),
                r = l(27308);
            let d = e => {
                let {
                    index: t,
                    text: l,
                    text_size: n,
                    text_alignment: d,
                    body_with_multi_media: o
                } = e, c = String(n);
                return (0, a.jsx)(s.eT, {
                    "data-testid": "RichtextContainer",
                    "data-slice-index": t,
                    className: "snap-container",
                    children: (0, a.jsxs)("div", {
                        children: [(0, a.jsx)("span", {
                            className: i()("title", d ? "text-" + d : "", {
                                8: "[&_*]:text-[8px]",
                                9: "[&_*]:text-[9px]",
                                10: "[&_*]:text-[10px]",
                                11: "[&_*]:text-[11px]"
                            }[c] || ""),
                            children: r.W1.isFilled.richText(l) ? (0, a.jsx)(r.g1, {
                                field: l,
                                type: "legal"
                            }) : null
                        }), (0, a.jsx)(r.g1, {
                            field: o,
                            type: "multi-media"
                        })]
                    })
                })
            }
        },
        24609: function(e, t, l) {
            "use strict";
            l.d(t, {
                ShoppingCategoriesInternal: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(7999),
                i = l(29637),
                s = l(9772),
                r = l.n(s),
                d = l(9318),
                o = l(77183),
                c = l(27308),
                m = l(93939),
                x = l(52933);
            let u = e => {
                let {
                    index: t,
                    items: l,
                    header_title: s,
                    button_inverted_variant: u,
                    button_label: p,
                    button_variant: h,
                    subheader_title: g
                } = e, f = (0, o.tv)(), b = (e, t) => {
                    t && f.push("/find-stores?industry=".concat(e))
                }, [v, j] = (0, d.Z)({
                    dragFree: !0,
                    containScroll: "trimSnaps"
                });
                return (0, a.jsxs)(m.eT, {
                    "data-testid": "shoppingCategories",
                    "data-slice-index": t,
                    children: [(0, a.jsxs)(n.Z, {
                        className: "snap-container",
                        children: [(0, a.jsx)(n.Z, {
                            className: "md:text-center text-start text-SnapDarkBlue",
                            "data-testid": "shoppingCategoriesTitle",
                            children: (0, a.jsx)(c.g1, {
                                field: s,
                                type: "rich-text"
                            })
                        }), (0, a.jsx)("div", {
                            className: "md:text-center text-start bodyFont md:headingM",
                            children: (0, a.jsx)(c.g1, {
                                field: g,
                                type: "generic"
                            })
                        })]
                    }), (0, a.jsx)("div", {
                        className: "w-full md:w-[calc(100%-4rem)] overflow-hidden md:ml-10 pt-6",
                        ref: v,
                        children: (0, a.jsx)("div", {
                            className: "flex sm:ml-4 cursor-grabbing",
                            children: null == l ? void 0 : l.map((e, t) => (0, a.jsx)("div", {
                                className: "relative min-w-[40%] pl-0 pr-4 md:min-w-[19.5%] md:pl-4 md:pr-0",
                                children: (0, a.jsxs)("div", {
                                    className: r()("flex flex-col justify-center items-center p-5 md:p-6 rounded-[4px] cursor-pointer", (0, i.Lq)(null == e ? void 0 : e.category_backgroundcolor).backgroundColorClass),
                                    onClick: () => {
                                        b(null == e ? void 0 : e.industry, j.clickAllowed())
                                    },
                                    "data-testid": "shoppingCategoryList",
                                    children: [(0, a.jsx)(x.C, {
                                        image: null == e ? void 0 : e.icon_image,
                                        width: 480,
                                        height: 480,
                                        className: "w-[64px] md:w-[160px]",
                                        "data-testid": "shoppingCategoryIcon"
                                    }), (0, a.jsx)("div", {
                                        className: "mt-4 text-center text-SnapDarkBlue tagSmallFont md:headingMHeavy [&>p]:mb-0",
                                        children: (0, a.jsx)(c.g1, {
                                            field: null == e ? void 0 : e.category_name,
                                            type: "generic"
                                        })
                                    })]
                                })
                            }, t))
                        })
                    }), (0, a.jsx)("div", {
                        className: "mt-8 text-center snap-container",
                        children: (0, a.jsx)(c.wz, {
                            label: p,
                            link: {
                                url: "/find-stores?industry=ALL",
                                type: "Web"
                            },
                            inverseMode: u,
                            variant: h,
                            showButton: !0,
                            "data-testid": "shoppingCategoryListButton",
                            className: "w-full md:w-auto"
                        })
                    })]
                })
            }
        },
        82986: function(e, t, l) {
            "use strict";
            l.d(t, {
                SmoothCarouselCardInternal: function() {
                    return h
                }
            });
            var a = l(57437),
                n = l(9772),
                i = l.n(n),
                s = l(9318),
                r = l(27308),
                d = l(93939),
                o = l(52933),
                c = l(8574),
                m = l.n(c);
            let x = e => {
                let {
                    title: t,
                    description: l,
                    image: n,
                    mobileImage: s
                } = e;
                return (0, a.jsxs)("div", {
                    className: i()(m().container, "flex flex-col sm:mb-5 w-full"),
                    children: [(0, a.jsxs)("div", {
                        "data-testid": "cardImageContent",
                        children: [(0, a.jsx)(o.C, {
                            className: i()(m().image, "hidden md:block w-full h-auto"),
                            image: n,
                            width: 1632,
                            height: 840
                        }), (0, a.jsx)(o.C, {
                            className: i()(m().image, "block md:hidden w-full h-auto"),
                            image: n,
                            group: "mobile",
                            groupImage: s,
                            width: 1632,
                            height: 840
                        })]
                    }), (0, a.jsxs)("div", {
                        "data-testid": "cardWrittenContent",
                        className: "p-5 text-SnapGrey500",
                        children: [(0, a.jsx)(r.g1, {
                            field: t
                        }), (0, a.jsx)(r.g1, {
                            field: l,
                            type: "rich-text"
                        })]
                    })]
                })
            };
            var u = l(35351),
                p = l.n(u);
            let h = e => {
                let {
                    index: t,
                    items: l,
                    header_title: n
                } = e, [o] = (0, s.Z)({
                    dragFree: !0,
                    containScroll: "trimSnaps",
                    loop: !0,
                    align: "start"
                }), c = (null == l ? void 0 : l.map((e, t) => (0, a.jsx)("div", {
                    className: "flex w-full px-3",
                    children: (0, a.jsx)(x, {
                        image: e.card_image,
                        mobileImage: e.card_image_thumbnail_mobile,
                        title: e.card_title,
                        description: e.card_description
                    })
                }, t))) || [];
                return (0, a.jsxs)(d.eT, {
                    "data-testid": "smoothCarouselCard",
                    "data-slice-index": t,
                    className: i()("snap-container", p().smoothCarousel),
                    children: [(0, a.jsx)("div", {
                        className: i()(p().title, "md:text-center sm:text-left md:mx-8", "text-SnapDarkBlue"),
                        "data-testid": "smoothCarouselCardTitle",
                        children: (0, a.jsx)(r.g1, {
                            field: n,
                            type: "heading1-variant"
                        })
                    }), (0, a.jsx)("div", {
                        className: "flex flex-col items-center mt-6 block md:hidden",
                        children: c
                    }), (0, a.jsx)("div", {
                        "data-testid": "carouselContent",
                        className: i()("mt-5 hidden md:block", p().embla),
                        children: (0, a.jsx)("div", {
                            className: "overflow-hidden",
                            ref: c.length > 2 ? o : null,
                            children: (0, a.jsx)("div", {
                                className: i()(p().embla__container, "flex flex-col lg:flex-row select-none"),
                                children: c
                            })
                        })
                    })]
                })
            }
        },
        34622: function(e, t, l) {
            "use strict";
            l.d(t, {
                SplitActionPanelInternal: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(9772),
                i = l.n(n);
            l(2265);
            var s = l(2669),
                r = l(70541);
            let d = (e, t) => {
                    let l = o(t);
                    return l[e] || l["default-slice"]
                },
                o = e => {
                    var t, l, a, n, i;
                    let {
                        background_color: s,
                        text_color: d,
                        cta_label_color: o,
                        cta_background_color: c,
                        card_background_color: m
                    } = e, x = null !== (t = (0, r.uu)(d).textColorClass) && void 0 !== t ? t : "text-SnapWhite";
                    return {
                        "default-slice": {
                            mainSliceContainer: "md:rounded-[40px] px-5 py-[32px] lg:py-[108px] ".concat(null !== (l = (0, r.dF)(s).backgroundColorClass) && void 0 !== l ? l : "bg-SnapNeutral50"),
                            cardContainer: "snap-container-no-pad grid lg:grid-cols-2 gap-[24px] w-full",
                            cardDiv: "flex flex-wrap justify-between rounded-[20px] p-[20px] md:p-[40px]",
                            subtitleDiv: "w-full [&>*]:smallBodyMediumM_mktg [&>*]:md:largeButtonMediumM_mktg  [&>*]:mb-2 ".concat(x),
                            titleDiv: "w-full [&>*]:smallHeadlineMediumH2_mktg [&>*]:md:smallHeadlineMedium [&>*]:mb-0 ".concat(x),
                            ctaDiv: "w-full lg:w-auto mt-9 md:mt-11",
                            prismicButton: "flex items-center justify-center w-full lg:w-auto [&>*]:largeBodyMediumM_mktg h-[48px] outline-none px-6 rounded-lg border-none",
                            cardBackground: null !== (a = (0, r.dF)(m).backgroundColorClass) && void 0 !== a ? a : "",
                            ctaBackgroundColor: null !== (n = (0, r.dF)(c).backgroundColorClass) && void 0 !== n ? n : "bg-SnapWhite",
                            ctaLabelColor: null !== (i = (0, r.uu)(o).textColorClass) && void 0 !== i ? i : "text-SnapDarkBlue"
                        }
                    }
                };
            var c = l(27308),
                m = l(77183);

            function x(e) {
                let {
                    index: t,
                    background_color: l,
                    text_color: n,
                    action_cards: r,
                    variation: o
                } = e, x = d(o, {
                    background_color: l,
                    text_color: n
                }), u = e => {
                    if (!e) return;
                    let t = "string" == typeof e ? e : e.url;
                    if (t) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) ? "mailto:".concat(t) : t
                };
                return (0, a.jsx)("div", {
                    className: i()(x.mainSliceContainer),
                    "data-testid": "split-action-panel",
                    "data-slice-index": t,
                    children: (0, a.jsx)(s.RenderIf, {
                        condition: (null == r ? void 0 : r.length) > 0,
                        children: (0, a.jsx)("div", {
                            className: x.cardContainer,
                            children: null == r ? void 0 : r.map((e, t) => {
                                var r;
                                let p = d(o, {
                                    card_background_color: null == e ? void 0 : e.card_background_color,
                                    cta_background_color: null == e ? void 0 : e.cta_background_color,
                                    cta_label_color: null == e ? void 0 : e.cta_label_color,
                                    text_color: n,
                                    background_color: l
                                });
                                return (0, a.jsxs)("div", {
                                    className: i()(x.cardDiv, p.cardBackground),
                                    children: [(0, a.jsx)(s.RenderIf, {
                                        condition: c.W1.isFilled.richText(null == e ? void 0 : e.subtitle),
                                        children: (0, a.jsx)("div", {
                                            className: x.subtitleDiv,
                                            children: (0, a.jsx)(c.g1, {
                                                field: null == e ? void 0 : e.subtitle,
                                                type: "generic"
                                            })
                                        })
                                    }), (0, a.jsx)(s.RenderIf, {
                                        condition: c.W1.isFilled.richText(null == e ? void 0 : e.title),
                                        children: (0, a.jsx)("div", {
                                            className: x.titleDiv,
                                            children: (0, a.jsx)(c.g1, {
                                                field: null == e ? void 0 : e.title,
                                                type: "generic"
                                            })
                                        })
                                    }), (0, a.jsx)(s.RenderIf, {
                                        condition: c.W1.isFilled.link(null == e ? void 0 : e.cta_url),
                                        children: (0, a.jsx)("div", {
                                            className: i()(x.ctaDiv),
                                            children: (0, a.jsx)(m.rU, {
                                                href: null !== (r = u(null == e ? void 0 : e.cta_url)) && void 0 !== r ? r : "#",
                                                passHref: !0,
                                                target: "_blank",
                                                children: (0, a.jsx)(s.Button, {
                                                    variant: "secondary",
                                                    inverseMode: !0,
                                                    className: i()(x.prismicButton, p.ctaBackgroundColor, p.ctaLabelColor),
                                                    "data-testid": "button-block",
                                                    children: null == e ? void 0 : e.cta_label
                                                })
                                            })
                                        })
                                    })]
                                }, t)
                            })
                        })
                    })
                })
            }
        },
        64975: function(e, t, l) {
            "use strict";
            l.d(t, {
                SplitCtaBlockInternal: function() {
                    return v
                }
            });
            var a = l(57437),
                n = l(91174),
                i = l(27308),
                s = l(53738),
                r = l(19627),
                d = l(28549),
                o = l(16557),
                c = l(2669),
                m = l(31136),
                x = l(9772),
                u = l.n(x),
                p = l(18087),
                h = l(2265),
                g = l(44794),
                f = l.n(g),
                b = l(52933);

            function v(e) {
                var t;
                let {
                    index: l,
                    button_label: x,
                    button_link: g,
                    description: v,
                    list_title: j,
                    title: y,
                    right_button_label: w,
                    right_button_link: C,
                    show_states: N,
                    select_state: _,
                    button_secondary_link: k,
                    loan_states: S,
                    loan_states_store_information: B,
                    items: I,
                    variation: T
                } = e, W = (0, p.useTranslations)(), {
                    states: M
                } = (0, s.gz)(), L = (0, c.useTablet)(), [D, H] = (0, h.useState)(_), [F, R] = (0, h.useState)(W("shared.select_industry_label")), P = null == S ? void 0 : S.split(";"), q = null == B ? void 0 : B.split(";"), [A, Z] = (0, h.useState)(g), E = e => {
                    Z(P ? -1 !== P.indexOf(e) ? g : k : g)
                };
                return (0, a.jsx)("div", {
                    "data-testid": "split-cta-block-slice",
                    "data-slice-index": l,
                    className: "bg-blue-gradient-b lg:bg-blue-gradient-r",
                    children: (0, a.jsxs)("div", {
                        "data-testid": "split-cta-block-wrapper",
                        className: "flex flex-wrap mx-auto my-0 snap-container-no-pad ",
                        children: [(0, a.jsxs)("div", {
                            className: u()(N ? "px-[16px] py-[56px] md:px-[64px] md:py-[80px]" : "px-[16px] py-[120px] md:px-[64px] md:py-[120px]", "lg:w-1/2 sm:w-full"),
                            children: [(0, a.jsx)("div", {
                                className: "text-SnapDarkBlue mb-2 mt-2",
                                children: (0, a.jsx)(i.g1, {
                                    field: y,
                                    type: "blocks"
                                })
                            }), (0, a.jsx)("div", {
                                className: "text-SnapGrey500 mb-6",
                                children: (0, a.jsx)(i.g1, {
                                    field: v,
                                    type: "split-blocks"
                                })
                            }), N ? (0, a.jsx)("div", {
                                children: (0, a.jsx)(d.Z, {
                                    className: u()("w-full md:w-1/2 mb-5"),
                                    children: (0, a.jsx)(c.Select, {
                                        "data-testid": "split-cta-block-select",
                                        value: D,
                                        renderValue: e => "" === e ? _ : e,
                                        noLabel: !0,
                                        MenuProps: {
                                            PaperProps: {
                                                sx: {
                                                    maxHeight: "45%"
                                                }
                                            }
                                        },
                                        options: M.map(e => ({
                                            value: e.name,
                                            title: e.name
                                        })),
                                        sx: {
                                            "& .MuiInputBase-input": {
                                                padding: "16px !important"
                                            }
                                        },
                                        children: M.map((e, t) => (0, a.jsx)(o.Z, {
                                            value: e.name,
                                            onClick: () => {
                                                H(e.name), E(e.name)
                                            },
                                            children: e.name
                                        }, t))
                                    })
                                })
                            }) : null, "stateAndCategoryDropdown" === T ? (0, a.jsxs)("div", {
                                className: "md:flex",
                                children: [(0, a.jsx)(d.Z, {
                                    className: u()("w-full md:w-1/2 mb-5"),
                                    children: (0, a.jsx)(c.Select, {
                                        "data-testid": "split-cta-block-select-state-for-industry",
                                        value: D,
                                        onChange: e => {
                                            R(W("shared.select_industry_label"))
                                        },
                                        renderValue: e => "" === e ? _ : e,
                                        noLabel: !0,
                                        MenuProps: {
                                            PaperProps: {
                                                sx: {
                                                    maxHeight: "45%"
                                                }
                                            }
                                        },
                                        options: q.map(e => ({
                                            value: e,
                                            title: e
                                        })),
                                        sx: {
                                            "& .MuiInputBase-input": {
                                                padding: "16px !important"
                                            }
                                        },
                                        children: q.map((e, t) => (0, a.jsx)(o.Z, {
                                            value: e,
                                            onClick: () => {
                                                H(e)
                                            },
                                            children: e
                                        }, t))
                                    })
                                }), (0, a.jsx)(d.Z, {
                                    className: u()("w-full md:w-1/2 mb-5 md:ml-4"),
                                    children: (0, a.jsx)(c.Select, {
                                        "data-testid": "split-cta-block-select-industry",
                                        value: F,
                                        renderValue: e => "" === e ? _ : e,
                                        noLabel: !0,
                                        MenuProps: {
                                            PaperProps: {
                                                sx: {
                                                    maxHeight: "45%"
                                                }
                                            }
                                        },
                                        options: I.map(e => ({
                                            value: e.industry_label,
                                            title: e.industry_label
                                        })),
                                        sx: {
                                            "& .MuiInputBase-input": {
                                                padding: "16px !important"
                                            }
                                        },
                                        disabled: !D || D === W("shared.select_state_label"),
                                        children: I.map(e => {
                                            var t, l, i;
                                            return (0, a.jsxs)(o.Z, {
                                                value: e.industry_label,
                                                onClick: () => {
                                                    R(e.industry_label)
                                                },
                                                className: u()(f().menuItem),
                                                children: [!L && (0, a.jsx)(n.I1, {
                                                    industry: null === (i = e.industry_label) || void 0 === i ? void 0 : null === (l = i.toUpperCase()) || void 0 === l ? void 0 : null === (t = l.replace(/ AND /g, "_")) || void 0 === t ? void 0 : t.replace(/ /g, "_"),
                                                    className: "mr-2 text-black"
                                                }), e.industry_label]
                                            }, e.industry_label)
                                        })
                                    })
                                })]
                            }) : null, (0, a.jsx)(i.wz, {
                                label: x,
                                "data-testid": "state-button",
                                link: "stateAndCategoryDropdown" === T ? F === W("shared.select_industry_label") ? {
                                    link_type: "Web",
                                    url: ""
                                } : null === (t = I.find(e => e.industry_label === F)) || void 0 === t ? void 0 : t.industry_link : A,
                                className: "flex md:inline-block flex-col w-full md:w-auto",
                                showButton: !0,
                                disabled: "stateAndCategoryDropdown" === T && (!D || F === W("shared.select_industry_label"))
                            })]
                        }), (0, a.jsxs)("div", {
                            className: u()("lg:w-1/2 sm:w-full items-center px-[16px] py-[146px] md:px-[64px]", "stateAndCategoryDropdown" === T ? "md:py-[120px]" : "md:py-[80px]"),
                            children: [(0, a.jsxs)("div", {
                                className: "headingL text-SnapLightBlue",
                                children: [(0, a.jsx)(i.g1, {
                                    field: j,
                                    type: "blocks"
                                }), (0, a.jsx)(i.wz, {
                                    label: w,
                                    "data-testid": "button-block",
                                    link: C,
                                    className: "flex md:inline-block flex-col mt-5",
                                    showButton: !0
                                })]
                            }), "stateAndCategoryDropdown" !== T ? (0, a.jsx)("div", {
                                children: null == I ? void 0 : I.map((e, t) => {
                                    var l;
                                    return (0, a.jsx)("div", {
                                        "data-testid": "nav-block",
                                        className: "py-6 border-b border-SnapGrey300 text-SnapWhite",
                                        children: (0, a.jsxs)(i.MI, {
                                            link: null == e ? void 0 : e.link,
                                            className: "flex justify-between items-center no-underline text-SnapLightGreen",
                                            children: [(0, a.jsx)("div", {
                                                title: (0, m.sh)(null == e ? void 0 : e.link),
                                                children: (0, a.jsx)(i.g1, {
                                                    field: null == e ? void 0 : e.link_title,
                                                    type: "rich-text"
                                                })
                                            }), (null == e ? void 0 : null === (l = e.link) || void 0 === l ? void 0 : l.target) ? (0, a.jsx)(r.Z, {
                                                fontSize: "small"
                                            }) : (0, a.jsx)(b.C, {
                                                image: null,
                                                fallbackImage: "/assets/icons/system/chevron_right.svg",
                                                fallbackAlt: "chevron pointing to the right",
                                                height: 24,
                                                width: 24,
                                                className: "self-start"
                                            })]
                                        })
                                    }, t)
                                })
                            }) : null]
                        })]
                    })
                })
            }
        },
        10389: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                StoreSearch: function() {
                    return f
                }
            });
            var a = l(57437),
                n = l(91174),
                i = l(93939),
                s = l(52933),
                r = l(16557),
                d = l(29637),
                o = l(2669),
                c = l(27308),
                m = l(4967),
                x = l(9772),
                u = l.n(x),
                p = l(18087),
                h = l(2265);
            let g = ["TIRES_RIMS", "FURNITURE", "AUTO_SERVICE", "ELECTRONICS", "APPLIANCES", "CAR_AUDIO", "MATTRESSES", "MUSICAL_INSTRUMENTS"];

            function f(e) {
                let {
                    background: t,
                    image: l,
                    title: x,
                    subtitle: f,
                    submitButtonText: b,
                    textBoxLabel: v,
                    zipCodeTextBoxErrorMessage: j
                } = e.slice.primary, y = (0, p.useTranslations)(), [w, C] = (0, h.useState)(g[0]), [N, _] = (0, h.useState)(""), [k, S] = (0, h.useState)(!0), [B, I] = (0, h.useState)(!1), T = (0, o.useTablet)(), W = e => {
                    _(e), /^-?\d+$/.test(e) && 5 === e.length ? (S(!1), I(!1)) : (S(!0), I(!0))
                };
                return (0, a.jsx)(i.eT, {
                    "data-testid": "store-search-slice",
                    "data-slice-index": e.index,
                    className: u()((0, d.Lq)(t).backgroundColorClass, "flex justify-center my-auto py-4"),
                    children: (0, a.jsx)("div", {
                        className: u()("snap-container"),
                        children: (0, a.jsxs)("div", {
                            className: u()("snap-row", "items-center", !T && "gap-8"),
                            children: [(0, a.jsx)("div", {
                                className: "lg:w-2/3 text-center",
                                children: (0, a.jsx)(s.C, {
                                    className: "w-full",
                                    image: l,
                                    width: 640,
                                    height: 288
                                })
                            }), (0, a.jsxs)("div", {
                                className: "relative lg:flex-grow lg:flex-1 my-auto mx-auto",
                                children: [(0, a.jsx)(c.g1, {
                                    field: x,
                                    type: "generic"
                                }), (0, a.jsx)(o.Select, {
                                    "data-testid": "industry-select",
                                    value: w,
                                    onChange: e => C(e.target.value),
                                    noLabel: !0,
                                    children: g.map((e, t) => (0, a.jsxs)(r.Z, {
                                        value: e,
                                        "data-testid": "industry-select-".concat(t),
                                        children: [(0, a.jsx)(n.I1, {
                                            industry: e,
                                            className: "mr-2",
                                            iconColor: m.colors.SnapGrey400
                                        }), y("shared.industries.".concat(e))]
                                    }, t))
                                }), (0, a.jsxs)("div", {
                                    className: "flex flex-col md:flex-row mt-4",
                                    children: [(0, a.jsx)(c.g1, {
                                        field: f,
                                        type: "generic"
                                    }), (0, a.jsx)(o.TextField, {
                                        "data-testid": "zipcode-field",
                                        fullWidth: !0,
                                        label: v,
                                        value: N,
                                        onChange: e => W(e.target.value),
                                        className: "md:ml-6",
                                        error: B,
                                        helperText: B ? j : "",
                                        inputProps: {
                                            maxLength: 5
                                        }
                                    })]
                                }), (0, a.jsx)(o.Button, {
                                    "data-testid": "go-button",
                                    className: T ? "my-12" : "w-1/2",
                                    fullWidth: T,
                                    href: "find-stores?industry=".concat(w, "&zipCode=").concat(N),
                                    disabled: k,
                                    children: b
                                })]
                            })]
                        })
                    })
                })
            }
            t.default = f
        },
        73540: function(e, t, l) {
            "use strict";
            l.d(t, {
                StoryInternal: function() {
                    return v
                }
            });
            var a, n, i = l(57437),
                s = l(37255),
                r = l(93939),
                d = l(52933),
                o = l(27308),
                c = l(10414),
                m = l(29637),
                x = l(2669),
                u = l(9772),
                p = l.n(u),
                h = l(77183);
            let g = (0, l(57818).default)(() => Promise.all([l.e(4705), l.e(2305)]).then(l.bind(l, 12305)), {
                    loadableGenerated: {
                        webpack: () => [12305]
                    },
                    ssr: !1,
                    loading: () => (0, i.jsx)("div", {})
                }),
                f = (e, t) => {
                    let l = b(t);
                    return l[e] || l.default
                },
                b = e => ({
                    default: {
                        mainDiv: "",
                        mainContent: "snap-container-no-pad",
                        storyContainer: "mx-0 flex flex-col sm:flex-row flex-wrap\n            ".concat(e.isWider ? "justify-between lg:flex-nowrap" : "justify-center"),
                        storySection: "flex flex-col justify-center w-full md:mt-0 sm:mt-6 lg:px-4 md:px-3 sm:px-4 order-1\n                ".concat(e.isImgLeft ? "md:order-1" : "offset-lg-1 md:order-none", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        tags: "".concat(null !== e.tag ? "mr-6 mb-6" : ""),
                        stat: "mt-5",
                        statHeading: "headingMHeavy leading-[48px]",
                        statDescription: "headingM inline",
                        title: "",
                        titleWithoutPopper: "text-SnapDarkBlue mb-2",
                        descriptionWithoutPopper: "",
                        storyIconButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6 lg:px-4 sm:px-4" : ""),
                        storyButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6" : ""),
                        storyButtonOne: "",
                        storyButtonTwo: "block lg:inline lg:ml-12 mt-6 lg:mt-0",
                        bulletPointSection: "flex mt-5",
                        bulletPoint: "[&>*]:headingM [&>*]:inline",
                        bulletNumber: "headingMHeavy text-SnapBlue mr-2",
                        imageSection: "w-full flex flex-col justify-start lg:px-4 md:px-3 sm:px-0 order-none \n                ".concat(e.isImgLeft ? "offset-lg-1 md:order-0" : "md:order-1", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        storyImageDesktop: "md:block hidden ".concat(e.isWider ? "text-right" : ""),
                        storyImageMobile: "block md:hidden",
                        customerCommentParent: "divider mt-8 md:mt-10 mb-6",
                        customerComment: "secondaryFont text-SnapGrey400",
                        customerCommentText: "secondaryFont text-SnapGrey500",
                        customerImageParent: "flex flex-row",
                        customerImageWrapper: "inline-block mr-2",
                        customerName: "bodyHeavyFont",
                        industryList: "grid-cols-3 text-center sm:px-4 lg:w-4/5 pt-6 md:pt-0 grid grid-rows-2 gap-4",
                        industryItem: "grid-rows-1 justify-center p-4 m-auto",
                        industryIconParent: "h-16 w-[85px]",
                        industryIcon: "",
                        industryName: "pt-4 font-bold"
                    },
                    storyWithStats: {
                        mainDiv: "",
                        mainContent: "snap-container-no-pad",
                        storyContainer: "mx-0 flex flex-col sm:flex-row flex-wrap\n            ".concat(e.isWider ? "justify-between lg:flex-nowrap" : "justify-center"),
                        storySection: "flex flex-col justify-center w-full md:mt-0 sm:mt-6 lg:px-4 md:px-3 sm:px-4 order-1\n                ".concat(e.isImgLeft ? "md:order-1" : "offset-lg-1 md:order-none", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        tags: "".concat(null !== e.tag ? "mr-6 mb-6" : ""),
                        stat: "mt-5",
                        statHeading: "headingMHeavy leading-[48px]",
                        statDescription: "headingM inline",
                        title: "",
                        titleWithoutPopper: "text-SnapDarkBlue mb-2",
                        descriptionWithoutPopper: "",
                        storyIconButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6 lg:px-4 sm:px-4" : ""),
                        storyButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6" : ""),
                        storyButtonOne: "",
                        storyButtonTwo: "block lg:inline lg:ml-12 mt-6 lg:mt-0",
                        bulletPointSection: "flex mt-5",
                        bulletPoint: "[&>*]:headingM [&>*]:inline",
                        bulletNumber: "headingMHeavy text-SnapBlue mr-2",
                        imageSection: "w-full flex flex-col justify-start lg:px-4 md:px-3 sm:px-0 order-none \n                ".concat(e.isImgLeft ? "offset-lg-1 md:order-0" : "md:order-1", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        storyImageDesktop: "md:block hidden ".concat(e.isWider ? "text-right" : ""),
                        storyImageMobile: "block md:hidden",
                        customerCommentParent: "divider mt-8 md:mt-10 mb-6",
                        customerComment: "secondaryFont text-SnapGrey400",
                        customerCommentText: "secondaryFont text-SnapGrey500",
                        customerImageParent: "flex flex-row",
                        customerImageWrapper: "inline-block mr-2",
                        customerName: "bodyHeavyFont",
                        industryList: "grid-cols-3 text-center sm:px-4 lg:w-4/5 pt-6 md:pt-0 grid grid-rows-2 gap-4",
                        industryItem: "grid-rows-1 justify-center p-4 m-auto",
                        industryIconParent: "h-16 w-[85px]",
                        industryIcon: "",
                        industryName: "pt-4 font-bold"
                    },
                    prequalFlow: {
                        mainDiv: "",
                        mainContent: "snap-container-no-pad",
                        storyContainer: "mx-0 flex flex-col sm:flex-row flex-wrap\n            ".concat(e.isWider ? "justify-between lg:flex-nowrap" : "justify-center"),
                        storySection: "flex flex-col justify-center w-full md:mt-0 sm:mt-6 lg:px-4 md:px-3 sm:px-4 order-1\n                ".concat(e.isImgLeft ? "md:order-1" : "offset-lg-1 md:order-none", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        tags: "".concat(null !== e.tag ? "mr-6 mb-6" : ""),
                        stat: "mt-5",
                        statHeading: "headingMHeavy leading-[48px]",
                        statDescription: "headingM inline",
                        title: "",
                        titleWithoutPopper: "text-SnapDarkBlue mb-2",
                        descriptionWithoutPopper: "",
                        storyIconButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6 lg:px-4 sm:px-4" : ""),
                        storyButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6" : ""),
                        storyButtonOne: "",
                        storyButtonTwo: "block lg:inline lg:ml-12 mt-6 lg:mt-0",
                        bulletPointSection: "flex mt-5",
                        bulletPoint: "[&>*]:headingM [&>*]:inline",
                        bulletNumber: "headingMHeavy text-SnapBlue mr-2",
                        imageSection: "w-full flex flex-col justify-start lg:px-4 md:px-3 sm:px-0 order-none \n                ".concat(e.isImgLeft ? "offset-lg-1 md:order-0" : "md:order-1", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        storyImageDesktop: "md:block hidden ".concat(e.isWider ? "text-right" : ""),
                        storyImageMobile: "block md:hidden",
                        customerCommentParent: "divider mt-8 md:mt-10 mb-6",
                        customerComment: "secondaryFont text-SnapGrey400",
                        customerCommentText: "secondaryFont text-SnapGrey500",
                        customerImageParent: "flex flex-row",
                        customerImageWrapper: "inline-block mr-2",
                        customerName: "bodyHeavyFont",
                        industryList: "grid-cols-3 text-center sm:px-4 lg:w-4/5 pt-6 md:pt-0 grid grid-rows-2 gap-4",
                        industryItem: "grid-rows-1 justify-center p-4 m-auto",
                        industryIconParent: "h-16 w-[85px]",
                        industryIcon: "",
                        industryName: "pt-4 font-bold"
                    },
                    storyTextWithImageLink: {
                        mainDiv: "",
                        mainContent: "snap-container-no-pad ".concat(e.background_color ? "pb-8 md:py-12" : ""),
                        storyContainer: "mx-0 flex flex-col sm:flex-row flex-wrap\n                ".concat(e.is_clickable_icons_variant && e.isImgLeft ? "justify-evenly lg:flex-nowrap" : e.isWider || e.is_clickable_icons_variant ? "justify-between lg:flex-nowrap" : "justify-center"),
                        storySection: "flex flex-col justify-center w-full md:mt-0 sm:mt-6 lg:px-4 md:px-3 sm:px-4 order-1\n                ".concat(e.is_clickable_icons_variant && !e.isImgLeft ? "xs:order-2 md:order-none lg:pl-0" : "", "\n                ").concat(e.isImgLeft ? "md:order-1" : "offset-lg-1 md:order-none", "\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        tags: "".concat(null !== e.tag ? "mr-6 mb-6" : ""),
                        stat: "mt-5",
                        statHeading: "headingMHeavy leading-[48px]",
                        statDescription: "headingM inline",
                        title: "",
                        titleWithoutPopper: "text-SnapDarkBlue mb-2",
                        descriptionWithoutPopper: "",
                        storyIconButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6 lg:px-4 sm:px-4" : ""),
                        storyButtonParent: "".concat(null !== e.hasButtonOne ? "mt-6" : "", " ").concat(e.is_clickable_icons_variant ? "mt-6 m-auto" : ""),
                        storyButtonOne: "",
                        storyButtonTwo: "block lg:inline lg:ml-12 mt-6 lg:mt-0",
                        bulletPointSection: "flex mt-5",
                        bulletPoint: "[&>*]:headingM [&>*]:inline",
                        bulletNumber: "headingMHeavy text-SnapBlue mr-2",
                        imageSection: "".concat(e.is_clickable_icons_variant ? "xs:pt-4 md:pt-0 xs:w-[2/5] \n                ".concat(e.isImgLeft ? "" : "m-auto sm:w-auto xs:order-1 md:order-none") : "w-full order-2 md:order-none", " flex flex-col justify-start lg:px-4 md:px-3 sm:px-0'\n                ").concat(e.isWider ? "" : "md:w-1/2 lg:w-2/5"),
                        storyImageDesktop: "".concat(e.is_clickable_icons_variant ? "p-4" : "", "\n                ").concat(e.isWider ? "text-right" : "", " md:block hidden"),
                        storyImageMobile: "block md:hidden",
                        customerCommentParent: "divider mt-8 md:mt-10 mb-6",
                        customerComment: "secondaryFont text-SnapGrey400",
                        customerCommentText: "secondaryFont text-SnapGrey500",
                        customerImageParent: "flex flex-row",
                        customerImageWrapper: "inline-block mr-2",
                        customerName: "bodyHeavyFont",
                        industryList: "".concat(e.is_clickable_icons_variant ? "grid-cols-2 justify-start pt-6" : "grid-cols-3 text-center sm:px-4 lg:w-4/5 pt-6 md:pt-0", " grid grid-rows-2 gap-4"),
                        industryItem: "".concat(e.is_clickable_icons_variant ? "group flex justify-start items-center py-1 px-2 rounded-full border-2 border-SnapGreen hover:bg-SnapGreen hover:text-white" : "justify-center p-4 m-auto", " grid-rows-1"),
                        industryIconParent: "".concat(e.is_clickable_icons_variant ? "mr-1" : "h-16 w-[85px]"),
                        industryIcon: "".concat(e.is_clickable_icons_variant ? "group-hover:brightness-0 group-hover:invert" : ""),
                        industryName: "".concat(e.is_clickable_icons_variant ? "bodyHeavyFont" : "pt-4", " 'font-bold'}")
                    },
                    storyUpdatedDesign: {
                        mainDiv: "max-md:px-5 mb-0 mt-0",
                        mainContent: "snap-container-no-pad",
                        titleWithoutPopper: "mb-2 w-11/12",
                        storyContainer: "flex flex-col md:flex-row justify-between",
                        storySection: "flex flex-col md:w-5/12 justify-center",
                        imageSection: "max-md:w-full max-md:flex max-md:flex-col max-md:justify-start md:w-6/12 md:flex md:justify-end md:items-center",
                        storyImageDesktop: "md:block hidden",
                        storyImageMobile: "block md:hidden"
                    }
                });

            function v(e) {
                let {
                    index: t,
                    variation: l,
                    story: a,
                    prequal_story: n,
                    body_text: u,
                    story_image: b,
                    story_image_thumbnail_mobile: v,
                    prequal_story_image: j,
                    prequal_story_image_thumbnail_mobile: y,
                    tag: w,
                    tag_background_color: C,
                    title: N,
                    prequal_title: _,
                    image_side: k,
                    customer_comment_text: S,
                    customer_comment_name: B,
                    customer_comment_merchant: I,
                    customer_comment_portrait: T,
                    button_one_inverted_variant: W,
                    button_one_label: M,
                    button_one_link: L,
                    button_one_variant: D,
                    button_two_inverted_variant: H,
                    button_two_label: F,
                    button_two_link: R,
                    button_two_variant: P,
                    animation: q,
                    animation_mobile: A,
                    show_header_disclaimer: Z,
                    header_disclaimer_text: E,
                    prequal_show_header_disclaimer: G,
                    prequal_header_disclaimer_text: z,
                    show_body_disclaimer: O,
                    body_disclaimer_text: U,
                    prequal_show_body_disclaimer: V,
                    prequal_body_disclaimer_text: Q,
                    stats_heading_color: X,
                    width: Y,
                    background_color: J,
                    is_clickable_icons_variant: $,
                    items: K
                } = e, ee = (0, h.tv)(), et = (0, x.useTablet)(), el = M && L, ea = F && R, {
                    isPrequal: en
                } = (0, c.i$)(), {
                    tracking: ei
                } = (0, s.E)(), es = e => {
                    let {
                        items: t,
                        isCompactDesign: l
                    } = e;
                    return (0, i.jsx)("div", {
                        "data-testid": "industry-list",
                        className: ed.industryList,
                        children: null == t ? void 0 : t.map((e, t) => (0, i.jsxs)("div", {
                            onClick: () => o.W1.isFilled.link(null == e ? void 0 : e.industry_link) ? ee.push(o.W1.asLink(null == e ? void 0 : e.industry_link)) : null,
                            className: p()(ed.industryItem, (0, m.Lq)("green").textColorClass, o.W1.isFilled.link(null == e ? void 0 : e.industry_link) ? "cursor-pointer hover:cursor-pointer" : null),
                            "data-testid": "industry-list-item-" + (t + 1),
                            children: [(0, i.jsx)("div", {
                                className: ed.industryIconParent,
                                children: (0, i.jsx)(d.C, {
                                    image: null == e ? void 0 : e.industry_icon,
                                    width: l ? 24 : 64,
                                    height: l ? 24 : 64,
                                    fallbackAlt: null == e ? void 0 : e.industry_name,
                                    className: p()(ed.industryIcon, l ? "w-[24px]" : "w-[64px]")
                                })
                            }), (0, i.jsx)("div", {
                                className: ed.industryName,
                                children: null == e ? void 0 : e.industry_name
                            })]
                        }, t))
                    })
                }, er = e => e <= 9 ? "0".concat(e) : e, ed = f(l, {
                    isImgLeft: "left" === k,
                    isMobile: et,
                    is_clickable_icons_variant: $,
                    isWider: !!Y && "wider" === Y,
                    variation: l,
                    background_color: J,
                    hasButtonOne: el,
                    hasButtonTwo: ea,
                    tag: w
                });
                return (0, i.jsx)("div", {
                    "data-testid": "story-slice",
                    "data-slice-variation": l,
                    "data-slice-index": t,
                    className: p()(J && (0, m.Lq)(J).backgroundColorClass, ed.mainDiv),
                    children: (0, i.jsx)(r.eT, {
                        className: ed.mainContent,
                        children: (0, i.jsxs)("div", {
                            "data-testid": "storyContainer",
                            className: ed.storyContainer,
                            children: [(0, i.jsxs)("div", {
                                "data-testid": "storySection",
                                className: ed.storySection,
                                children: [(0, i.jsx)(x.ColoredTag, {
                                    className: ed.tags,
                                    backgroundColor: C,
                                    text: w
                                }), !en && Z ? (0, i.jsx)(r.so, {
                                    mainContent: N,
                                    mainContentRichTextType: "story",
                                    popperContent: E
                                }) : en && "prequalFlow" === l && G ? (0, i.jsx)(r.so, {
                                    mainContent: _,
                                    mainContentRichTextType: "story",
                                    popperContent: z
                                }) : (0, i.jsx)("div", {
                                    "data-testid": "story-field-title-without-popper",
                                    className: ed.titleWithoutPopper,
                                    children: (0, i.jsx)(o.g1, {
                                        field: en && "prequalFlow" === l ? _ : N,
                                        type: "storyUpdatedDesign" === l ? null : "story",
                                        options: {
                                            className: p()("storyUpdatedDesign" === l ? "smallHeadlineMediumH1_mktg lg:largeHeadlineRegularH2_mktg text-SnapDarkBlue" : "")
                                        }
                                    })
                                }), !en && O ? (0, i.jsx)(r.so, {
                                    mainContent: a,
                                    mainContentRichTextType: "story",
                                    popperContent: U,
                                    iconTooltipColor: "SnapGreen",
                                    mainContentColor: "text-SnapGrey500"
                                }) : en && "prequalFlow" === l && V ? (0, i.jsx)(r.so, {
                                    mainContent: n,
                                    mainContentRichTextType: "story",
                                    popperContent: Q
                                }) : a ? (0, i.jsx)(o.g1, {
                                    field: en && "prequalFlow" === l ? n : a,
                                    type: "story"
                                }) : null, "storyUpdatedDesign" === l && u ? (0, i.jsx)(o.g1, {
                                    field: u,
                                    options: {
                                        className: p()("largeBodyRegularS_mktg lg:smallBodyRegularL_mktg text-SnapDarkBlue")
                                    }
                                }) : null, "storyWithStats" === l ? null == K ? void 0 : K.map((e, t) => (0, i.jsxs)("div", {
                                    className: ed.stat,
                                    children: [o.W1.isFilled.richText(null == e ? void 0 : e.stat_heading) && (0, i.jsx)("span", {
                                        className: p()((0, m.Lq)(X).textColorClass, ed.statHeading),
                                        children: (0, i.jsx)(o.g1, {
                                            field: null == e ? void 0 : e.stat_heading,
                                            type: "story"
                                        })
                                    }), o.W1.isFilled.richText(null == e ? void 0 : e.stat_description) && (0, i.jsx)("span", {
                                        className: ed.statDescription,
                                        children: (0, i.jsx)(o.g1, {
                                            field: null == e ? void 0 : e.stat_description,
                                            type: "heading1-variant"
                                        })
                                    })]
                                }, t)) : null == K ? void 0 : K.map((e, t) => {
                                    var l;
                                    return (null == e ? void 0 : null === (l = e.bullet) || void 0 === l ? void 0 : l.length) > 0 ? (0, i.jsxs)("div", {
                                        className: ed.bulletPointSection,
                                        children: [(0, i.jsx)("span", {
                                            className: ed.bulletNumber,
                                            children: er(t + 1)
                                        }), (0, i.jsx)("span", {
                                            className: ed.bulletPoint,
                                            children: (0, i.jsx)(o.g1, {
                                                field: null == e ? void 0 : e.bullet,
                                                type: "story"
                                            })
                                        })]
                                    }, t) : null
                                }), "storyTextWithImageLink" === l && $ && (0, i.jsx)(es, {
                                    items: K,
                                    isCompactDesign: !0
                                }), ("storyTextWithImageLink" !== l || "storyTextWithImageLink" === l && !et) && (0, i.jsxs)("div", {
                                    className: ed.storyButtonParent,
                                    children: [el && (0, i.jsx)(o.wz, {
                                        variant: D,
                                        inverseMode: W,
                                        link: L,
                                        showButton: !0,
                                        fullWidth: et,
                                        label: M,
                                        "data-testid": "storyButton",
                                        onClick: () => {
                                            ei.logClickEvent({
                                                click_type: "cta",
                                                placement: "body",
                                                click_value: M
                                            })
                                        }
                                    }), ea && (0, i.jsx)(o.wz, {
                                        link: R,
                                        className: ed.storyButtonTwo,
                                        variant: P,
                                        inverseMode: H,
                                        fullWidth: et,
                                        showButton: !0,
                                        label: F,
                                        "data-testid": "storyButton"
                                    })]
                                }), S && (0, i.jsxs)(i.Fragment, {
                                    children: [(0, i.jsx)("div", {
                                        className: ed.customerCommentParent
                                    }), (0, i.jsx)("p", {
                                        className: ed.customerCommentText,
                                        children: S
                                    }), (0, i.jsxs)("div", {
                                        className: ed.customerImageParent,
                                        children: [(0, i.jsx)("div", {
                                            className: ed.customerImageWrapper,
                                            children: (0, i.jsx)(d.C, {
                                                image: T,
                                                width: 100,
                                                height: 100
                                            })
                                        }), (0, i.jsxs)("div", {
                                            children: [(0, i.jsx)("div", {
                                                className: ed.customerName,
                                                children: B
                                            }), (0, i.jsx)("div", {
                                                className: ed.customerComment,
                                                children: I
                                            })]
                                        })]
                                    })]
                                })]
                            }), (0, i.jsxs)("div", {
                                "data-testid": "imageSection",
                                className: ed.imageSection,
                                children: [(0, i.jsx)("div", {
                                    className: ed.storyImageDesktop,
                                    children: q ? (0, i.jsx)(g, {
                                        loop: !0,
                                        path: q,
                                        play: !0,
                                        "data-testid": "lottieWeb",
                                        style: {}
                                    }) : (0, i.jsx)(d.C, {
                                        image: en && "prequalFlow" === l ? j : b,
                                        width: 528,
                                        height: 560
                                    })
                                }), (0, i.jsx)("div", {
                                    className: ed.storyImageMobile,
                                    children: A ? (0, i.jsx)(g, {
                                        loop: !0,
                                        path: A,
                                        play: !0,
                                        "data-testid": "lottieMobile",
                                        style: {}
                                    }) : (0, i.jsx)(d.C, {
                                        image: en && "prequalFlow" === l ? j : b,
                                        group: "mobile",
                                        groupImage: en && "prequalFlow" === l ? y : v,
                                        width: 428,
                                        height: 329
                                    })
                                }), "storyTextWithImageLink" === l && (0, i.jsxs)(i.Fragment, {
                                    children: [!$ && (0, i.jsx)(es, {
                                        items: K,
                                        isCompactDesign: !1
                                    }), et && (0, i.jsx)("div", {
                                        className: ed.storyIconButtonParent,
                                        children: el && (0, i.jsx)(o.wz, {
                                            variant: D,
                                            inverseMode: W,
                                            link: L,
                                            showButton: !0,
                                            fullWidth: et,
                                            label: M,
                                            "data-testid": "storyButton"
                                        })
                                    })]
                                })]
                            })]
                        })
                    })
                })
            }(a = n || (n = {})).std = "standard", a.full = "wider"
        },
        24217: function(e, t, l) {
            "use strict";
            l.d(t, {
                default: function() {
                    return h
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(9772),
                s = l.n(i),
                r = l(27308),
                d = l(50360),
                o = l(52933),
                c = function(e) {
                    var t;
                    let {
                        card: l,
                        className: i,
                        showMobileCardImage: c,
                        mobileStoryImagePlacement: m
                    } = e, {
                        background_color: x,
                        header_text: u,
                        header_text_color: p,
                        sub_header_text: h,
                        sub_header_text_color: g,
                        desktop_story_image: f,
                        desktop_card_image: b,
                        mobile_card_image: v,
                        mobile_story_image: j,
                        card_image_width: y,
                        card_image_height: w
                    } = l, C = "smallHeadlineRegularH3_mktg md:smallHeadlineRegularH2_mktg mt-7 md:mt-12 ".concat(p ? (0, d.uu)(p).textColorClass : "text-SnapDarkBlue"), N = "smallBodyRegularM_mktg md:largeBodyRegularM_mktg mt-4 md:mt-2 ".concat(g ? (0, d.uu)(g).textColorClass : "text-SnapDarkBlue");
                    return (0, a.jsxs)("div", {
                        className: s()(i, "w-auto h-auto", null !== (t = (0, d.dF)(x).backgroundColorClass) && void 0 !== t ? t : "bg-SnapWhite", "rounded-3xl border-4 border-SnapNeutral100"),
                        "data-testid": "story-card",
                        children: [(0, a.jsxs)("div", {
                            className: s()("flex flex-col md:flex-row justify-between", "top" === m ? "flex-col-reverse" : "flex-col"),
                            children: [(0, a.jsxs)("div", {
                                className: s()("flex flex-col justify-between md:basis-[50%]", "ml-5 px-2 md:ml-4 lg:ml-10 md:px-0"),
                                children: [(0, a.jsxs)("div", {
                                    className: s()("lg:w-11/12"),
                                    children: [(0, a.jsx)("div", {
                                        "data-testid": "story-card-header",
                                        children: (0, a.jsx)(r.g1, {
                                            field: u,
                                            type: "generic",
                                            options: {
                                                className: C
                                            }
                                        })
                                    }), (0, a.jsx)("div", {
                                        "data-testid": "story-card-subheader",
                                        children: (0, a.jsx)(r.g1, {
                                            field: h,
                                            type: "generic",
                                            options: {
                                                className: N
                                            }
                                        })
                                    })]
                                }), (0, a.jsxs)("div", {
                                    className: "flex items-start",
                                    children: [(0, a.jsx)(o.C, {
                                        image: b,
                                        width: y || 444,
                                        height: w || 140,
                                        shouldSetHeightToAuto: !1,
                                        shouldSetFullWidth: !1,
                                        "data-testid": "story-card-cardimage",
                                        className: s()("mb-3 mt-2 md:scale-[80%] md:origin-top-left hidden lg:block"),
                                        useIntrinsicSize: !0
                                    }), (0, a.jsx)(o.C, {
                                        image: b,
                                        width: y || 444,
                                        height: w || 140,
                                        "data-testid": "story-card-cardimage",
                                        className: s()("md:scale-[80%] md:origin-top-left hidden md:block lg:hidden"),
                                        useIntrinsicSize: !0
                                    })]
                                })]
                            }), (0, a.jsxs)("div", {
                                className: s()("md:basis-[50%] lg:basis-[45%] rounded-3xl overflow-hidden"),
                                children: [(0, a.jsx)(o.C, {
                                    image: f,
                                    width: 1188,
                                    height: 840,
                                    shouldSetHeightToAuto: !1,
                                    shouldSetFullWidth: !1,
                                    "data-testid": "story-card-storyimage-desktop",
                                    className: s()("hidden md:block h-full w-full object-cover")
                                }), (0, a.jsx)(o.C, {
                                    image: j,
                                    width: 327,
                                    height: 348,
                                    "data-testid": "story-card-storyimage-mobile",
                                    className: s()("md:hidden h-auto w-full object-cover")
                                })]
                            })]
                        }), (0, a.jsx)(n.RenderIf, {
                            condition: c,
                            children: (0, a.jsx)("div", {
                                className: "flex items-start md:hidden",
                                children: (0, a.jsx)(o.C, {
                                    image: v,
                                    width: 327,
                                    height: 196,
                                    "data-testid": "story-card-cardimage",
                                    className: s()("w-full block md:hidden lg:block object-cover mt-4")
                                })
                            })
                        })]
                    })
                },
                m = l(49582),
                x = l(2265),
                u = l(66098),
                p = l(53738),
                h = e => {
                    let {
                        heading: t,
                        heading_text_color: l,
                        sub_heading: i,
                        sub_heading_text_color: s,
                        cards: o,
                        show_mobile_card_image: h,
                        placement_mobile_story_image: g
                    } = e, f = (0, p.DU)();
                    m.ZP.registerPlugin(u.ScrollTrigger);
                    let b = (0, x.useRef)(null);
                    (0, x.useLayoutEffect)(() => {
                        var e;
                        let t = Array.from((null === (e = b.current) || void 0 === e ? void 0 : e.querySelectorAll(".card-slice-item")) || []);
                        t.length && t.forEach((e, t) => {
                            let l = 30 * t;
                            m.ZP.fromTo(e, {
                                scale: 1,
                                y: l
                            }, {
                                scale: .9 + .05 * t,
                                y: l - (f ? 20 : 50),
                                duration: 1,
                                ease: "power2.inOut",
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top center",
                                    end: "bottom top",
                                    scrub: .5
                                }
                            })
                        })
                    }, [f]);
                    let v = "smallHeadlineMediumH1_mktg md:largeHeadlineRegularH2_mktg mb-10 md:mb-12 ".concat(l ? (0, d.uu)(l).textColorClass : "text-SnapDarkBlue"),
                        j = "".concat(f ? "[&>p]:bodyFont " : "[&>p]:bodyFont w-1/2 ", " ").concat(s ? (0, d.uu)(s).textColorClass : "text-SnapDarkBlue");
                    return (0, a.jsxs)("div", {
                        className: "snap-container my-[60px] !text-SnapDarkBlue",
                        "data-testid": "story-card-slice",
                        id: "story-card-slice",
                        ref: b,
                        children: [(0, a.jsx)(n.RenderIf, {
                            condition: t,
                            children: (0, a.jsx)("div", {
                                "data-testid": "story-card-heading",
                                children: (0, a.jsx)(r.g1, {
                                    field: t,
                                    type: "generic",
                                    options: {
                                        className: v
                                    }
                                })
                            })
                        }), (0, a.jsx)(n.RenderIf, {
                            condition: i,
                            children: (0, a.jsx)("div", {
                                "data-testid": "story-card-subheading",
                                children: (0, a.jsx)(r.g1, {
                                    field: i,
                                    type: "generic",
                                    options: {
                                        className: j
                                    }
                                })
                            })
                        }), (0, a.jsx)("div", {
                            id: "story-card-slice-mobile-parent",
                            children: (0, a.jsx)(n.RenderIf, {
                                condition: (null == o ? void 0 : o.length) > 0,
                                children: null == o ? void 0 : o.map((e, t) => (0, a.jsx)("div", {
                                    className: "card-slice-item sticky top-[5rem] lg:top-[8rem] card-index-".concat(t + 1),
                                    children: (0, a.jsx)(c, {
                                        card: e,
                                        showMobileCardImage: h,
                                        mobileStoryImagePlacement: g
                                    })
                                }, t))
                            })
                        }), (0, a.jsx)("div", {
                            className: "h-[50px] spacer"
                        })]
                    })
                }
        },
        87827: function(e, t, l) {
            "use strict";
            l.d(t, {
                StoryWithStatsInternal: function() {
                    return x
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(9772),
                s = l.n(i),
                r = l(50360);
            let d = (e, t) => {
                    let l = o(t);
                    return l[e] || l.default
                },
                o = e => {
                    let {
                        main_slice_background_color: t,
                        heading_text_primary_color: l,
                        heading_text_secondary_color: a,
                        stats_heading_text_color: n,
                        stats_description_primary_color: i,
                        stats_description_secondary_color: s
                    } = e, d = t ? (0, r.dF)(t).backgroundColorClass : "bg-SnapDarkBlue", o = l ? (0, r.uu)(l).textColorClass : "text-SnapLightBlue", c = a ? (0, r.uu)(a).textColorClass : "text-SnapGreen", m = n ? (0, r.uu)(n).textColorClass : "text-SnapDarkBlue", x = i ? (0, r.uu)(i).textColorClass : "text-SnapDarkBlue";
                    return s && (0, r.uu)(s).textColorClass, {
                        default: {
                            mainSliceContainer: d,
                            headingTextPrimaryColor: o + " lg:w-[65%] md:[&>h2]:font-normal [&>h2]:font-medium md:[&>h2]:text-[60px] [&>h2]:text-[32px] md:[&>h2]:leading-[72px] [&>h2]:leading-[40px] [&>h2>a>sup]:text-[55%] [&>h2>a>sup]:top-[-0.8em]",
                            headingTextSecondaryColor: c + " lg:w-[65%] md:[&>h2]:font-normal [&>h2]:font-medium md:[&>h2]:text-[60px] [&>h2]:text-[32px] md:[&>h2]:leading-[72px] [&>h2]:leading-[40px] [&>h2>a>sup]:text-[55%] [&>h2>a>sup]:top-[-0.8em]",
                            statsHeadingTextColor: m + " [&>p]:mb-0 md:font-normal font-medium md:text-[96px] text-[52px] md:leading-[96px] leading-[56px]",
                            symbolText: m + " [&>p]:mb-0 font-medium md:text-[52px] text-[28px] md:leading-[56px] leading-[32px] md:pb-[3px] pb-5",
                            statsDescriptionPrimaryTextColor: x + " [&>p]:mb-0 smallBodyRegularL_mktg md:pb-2 pb-1 md:ml-4 ml-5",
                            statsDescriptionSecondaryTextColor: " font-medium"
                        }
                    }
                };
            var c = l(2265);
            let m = e => {
                let {
                    value: t,
                    color: l,
                    sign: n
                } = e, i = (0, c.useRef)(null), s = (0, c.useRef)(null), r = t / 100;
                (0, c.useEffect)(() => {
                    function e(e) {
                        if (e.current && "function" == typeof e.current.getTotalLength) {
                            let t = e.current.getTotalLength();
                            e.current.style.strokeDasharray = t, e.current.style.strokeDashoffset = t, e.current.style.transition = "stroke-dashoffset 1s ease-in-out", e.current.style.strokeDashoffset = -(t * (1 - r) * 1)
                        }
                    }
                    i.current && e(i), s.current && e(s)
                }, [r]);
                let d = e => {
                    let {
                        progressRef: t
                    } = e;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("path", {
                            opacity: "0.1",
                            d: "M142.79 173.691C157.61 165.134 169.022 148.528 175.383 132.641C181.744 116.754 182.582 99.1903 177.762 82.7701C172.942 66.35 162.744 52.0258 148.806 42.0976C134.867 32.1695 117.996 27.2132 100.903 28.0247C83.809 28.8362 67.4839 35.3683 54.5485 46.5723C41.6131 57.7762 32.8179 73.002 29.5752 89.8049C26.3324 106.608 28.8302 124.013 36.6675 139.226C44.5047 154.439 57.2268 166.577 72.791 173.691",
                            stroke: l,
                            strokeWidth: "16.2108",
                            strokeLinecap: "round"
                        }), (0, a.jsx)("path", {
                            ref: t,
                            d: "M142.79 173.691C157.61 165.134 169.022 148.528 175.383 132.641C181.744 116.754 182.582 99.1903 177.762 82.7701C172.942 66.35 162.744 52.0258 148.806 42.0976C134.867 32.1695 117.996 27.2132 100.903 28.0247C83.809 28.8362 67.4839 35.3683 54.5485 46.5723C41.6131 57.7762 32.8179 73.002 29.5752 89.8049C26.3324 106.608 28.8302 124.013 36.6675 139.226C44.5047 154.439 57.2268 166.577 72.791 173.691",
                            stroke: l,
                            strokeWidth: "16.2108",
                            strokeLinecap: "round"
                        }), (0, a.jsx)("g", {
                            filter: "url(#filter0_d_16777_3694)",
                            className: "hidden",
                            children: (0, a.jsx)("circle", {
                                cx: "177.613",
                                cy: "83.1382",
                                r: "1.62108",
                                fill: "white"
                            })
                        }), (0, a.jsx)("defs", {
                            children: (0, a.jsxs)("filter", {
                                id: "filter0_d_16777_3694",
                                x: "175.529",
                                y: "81.0539",
                                width: "4.16846",
                                height: "4.16852",
                                filterUnits: "userSpaceOnUse",
                                "color-interpolation-filters": "sRGB",
                                children: [(0, a.jsx)("feFlood", {
                                    "flood-opacity": "0",
                                    result: "BackgroundImageFix"
                                }), (0, a.jsx)("feColorMatrix", { in: "SourceAlpha",
                                    type: "matrix",
                                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
                                    result: "hardAlpha"
                                }), (0, a.jsx)("feOffset", {}), (0, a.jsx)("feGaussianBlur", {
                                    stdDeviation: "0.231582"
                                }), (0, a.jsx)("feColorMatrix", {
                                    type: "matrix",
                                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"
                                }), (0, a.jsx)("feBlend", {
                                    mode: "normal",
                                    in2: "BackgroundImageFix",
                                    result: "effect1_dropShadow_16777_3694"
                                }), (0, a.jsx)("feBlend", {
                                    mode: "normal",
                                    in: "SourceGraphic",
                                    in2: "effect1_dropShadow_16777_3694",
                                    result: "shape"
                                })]
                            })
                        })]
                    })
                };
                return (0, a.jsxs)("div", {
                    className: "",
                    children: [(0, a.jsxs)("div", {
                        className: "items-center justify-center relative hidden xl:flex",
                        children: [(0, a.jsx)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "212",
                            height: "212",
                            viewBox: "0 0 212 212",
                            fill: "none",
                            children: (0, a.jsx)(d, {
                                progressRef: i
                            })
                        }), (0, a.jsxs)("div", {
                            className: "absolute flex items-center justify-center largeHeadlineMediumH3_mktg",
                            style: {
                                width: "100%",
                                height: "100%"
                            },
                            children: [t, n]
                        })]
                    }), (0, a.jsxs)("div", {
                        className: "flex items-center justify-center relative xl:hidden",
                        children: [(0, a.jsx)("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            width: "160",
                            height: "160",
                            viewBox: "0 0 210 210",
                            fill: "none",
                            children: (0, a.jsx)(d, {
                                progressRef: s
                            })
                        }), (0, a.jsxs)("div", {
                            className: "absolute flex items-center justify-center smallHeadlineMediumH1_mktg",
                            style: {
                                width: "100%",
                                height: "100%"
                            },
                            children: [t, n]
                        })]
                    })]
                })
            };

            function x(e) {
                let t, {
                    heading: l,
                    heading_text_primary_color: i,
                    heading_text_secondary_color: o,
                    heading_alignment: c,
                    stats_heading_text_color: x,
                    stats_description_primary_color: u,
                    stats_description_secondary_color: p,
                    main_slice_background_color: h,
                    items: g,
                    variation: f,
                    index: b
                } = e;
                null !== c && (t = "text-" + c);
                let v = d(f, {
                    main_slice_background_color: h,
                    heading_text_primary_color: i,
                    heading_text_secondary_color: o,
                    stats_heading_text_color: x,
                    stats_description_primary_color: u,
                    stats_description_secondary_color: p
                });
                return (0, a.jsxs)("div", {
                    "data-testid": "story-with-stats",
                    "data-slice-index": b,
                    className: v.mainSliceContainer,
                    children: [n.W1.isFilled.richText(l) && (0, a.jsx)("div", {
                        className: "snap-container pt-12 sm:pb-2",
                        children: (0, a.jsx)("div", {
                            className: s()(v.headingTextPrimaryColor, t),
                            "data-testid": "story-with-stats-heading",
                            children: (0, a.jsx)(n.g1, {
                                field: l,
                                type: "text-highlight",
                                options: {
                                    className: v.headingTextSecondaryColor
                                }
                            })
                        })
                    }), (0, a.jsx)("div", {
                        className: "snap-container ".concat("roundedProgressBarDesign" === f ? "md:pb-14 sm:pb-9" : "md:py-14 sm:pb-9"),
                        "data-testid": "story-with-stats-" + f,
                        children: (0, a.jsx)("div", {
                            className: s()("md:row", t),
                            children: null == g ? void 0 : g.map((e, t) => (0, a.jsxs)("div", {
                                className: "flex lg:max-w-[33%] w-full items-center \n              ".concat("roundedProgressBarDesign" !== f ? "flex-row md:pt-0 sm:pt-9" : ""),
                                children: ["roundedProgressBarDesign" === f ? (0, a.jsx)(m, {
                                    value: n.W1.asText(e.title),
                                    color: e.round_progress_bar_background_color ? (0, r.bu)(e.round_progress_bar_background_color) : (0, r.bu)("neutral"),
                                    sign: n.W1.asText(e.stats_symbol)
                                }) : (0, a.jsxs)(a.Fragment, {
                                    children: [(0, a.jsx)("div", {
                                        className: v.statsHeadingTextColor,
                                        "data-testid": "story-with-stats-statistics-title",
                                        children: (0, a.jsx)(n.g1, {
                                            field: e.title,
                                            type: "styled-heading"
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: v.symbolText,
                                        "data-testid": "story-with-stats-statistics-symbol",
                                        children: (0, a.jsx)(n.g1, {
                                            field: e.stats_symbol,
                                            type: "styled-heading"
                                        })
                                    })]
                                }), (0, a.jsx)("div", {
                                    className: "".concat(v.statsDescriptionPrimaryTextColor, " \n                ").concat("roundedProgressBarDesign" === f ? "w-[50%]" : ""),
                                    "data-testid": "story-with-stats-statistics-description",
                                    children: (0, a.jsx)(n.g1, {
                                        field: e.description,
                                        type: "text-highlight",
                                        options: {
                                            className: s()(v.statsDescriptionSecondaryTextColor, "".concat("roundedProgressBarDesign" === f ? "".concat((0, r.uu)(null == e ? void 0 : e.round_progress_bar_background_color).textColorClass) : (0, r.uu)(u).textColorClass))
                                        }
                                    })
                                })]
                            }, t))
                        })
                    })]
                })
            }
        },
        99262: function(e, t, l) {
            "use strict";
            l.d(t, {
                StoryWithoutImageInternal: function() {
                    return m
                }
            });
            var a = l(57437),
                n = l(29637),
                i = l(4967),
                s = l(9772),
                r = l.n(s),
                d = l(27308),
                o = l(93939),
                c = l(2669);

            function m(e) {
                let {
                    title: t,
                    background_color: l,
                    title_text_color: s,
                    percentage_color: m,
                    items: x
                } = e;
                return (0, a.jsx)("div", {
                    className: r()(l ? (0, n.Lq)(l).backgroundColorClass : ""),
                    children: (0, a.jsx)(o.eT, {
                        "data-testid": "storyWithoutImage-slice",
                        className: r()("snap-container sm:flex-col my-0", "py-12"),
                        children: (0, a.jsxs)("div", {
                            "data-testid": "storyContainer",
                            className: "sm:text-left md:text-center text-center px-4",
                            children: [(0, a.jsx)(c.RenderIf, {
                                condition: d.W1.isFilled.richText(t),
                                children: (0, a.jsx)("div", {
                                    "data-testid": "story-title",
                                    children: (0, a.jsx)(d.g1, {
                                        field: t,
                                        type: "generic",
                                        options: {
                                            className: r()("!headingL md:!headingXL", "mb-4", s ? (0, n.Lq)(s).textColorClass : "text-SnapGreen")
                                        }
                                    })
                                })
                            }), x && x.length > 0 && (null == x ? void 0 : x.map((e, t) => {
                                let {
                                    percentage_number: l,
                                    description: s,
                                    description_text_color: x,
                                    show_disclaimer: u,
                                    disclaimer_text: p
                                } = e;
                                return (0, a.jsx)("div", {
                                    "data-testid": "repeatable-item",
                                    children: (0, a.jsx)("div", {
                                        className: "flex sm:justify-start md:justify-center justify-center",
                                        children: (0, a.jsxs)("div", {
                                            "data-testid": "story-title",
                                            className: r()("bodyFont md:headingM text-SnapGrey500", "flex [&_*]:headingMHeavy", x ? (0, n.Lq)(x).textColorClass : "text-SnapGreen"),
                                            children: [(0, a.jsx)(c.RenderIf, {
                                                condition: l,
                                                children: (0, a.jsx)("span", {
                                                    className: r()("mr-2", m ? (0, n.Lq)(m).textColorClass : "text-SnapGreen"),
                                                    children: l
                                                })
                                            }), (0, a.jsx)(c.RenderIf, {
                                                condition: u && d.W1.isFilled.richText(s),
                                                children: (0, a.jsx)("span", {
                                                    className: "[&_p]:headingMHeavy [&_p]:xs-text-xs [&_p]:sm-text-xs",
                                                    children: (0, a.jsx)(o.so, {
                                                        mainContent: s,
                                                        mainContentRichTextType: "generic",
                                                        popperContent: p,
                                                        mainContentColor: x ? (0, n.Lq)(x).textColorClass : "text-SnapGrey500",
                                                        iconTooltipColor: i.colors.SnapDarkBlue,
                                                        mainContentClassName: "bodyFont"
                                                    })
                                                })
                                            }), (0, a.jsx)(c.RenderIf, {
                                                condition: !u && d.W1.isFilled.richText(s),
                                                children: (0, a.jsx)(d.g1, {
                                                    field: s,
                                                    type: "generic",
                                                    options: {
                                                        className: "md:headingMHeavy"
                                                    }
                                                })
                                            })]
                                        })
                                    })
                                }, t)
                            }))]
                        })
                    })
                })
            }
        },
        50061: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                StorytellingTemplateSideBySideText: function() {
                    return r
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(27308),
                s = l(93939);

            function r(e) {
                var t;
                let {
                    index: l,
                    slice: {
                        primary: r,
                        items: d
                    }
                } = e;
                return (0, a.jsx)(s.eT, {
                    "data-testid": "storytelling-side-by-side-wrapper",
                    "data-slice-index": l,
                    className: "snap-container",
                    children: (0, a.jsxs)("div", {
                        className: "snap-row xxl:pl-[112px] xxl:pr-[112px]",
                        children: [(0, a.jsxs)("div", {
                            className: "lg:w-1/2 sm:w-full self-center mb-5 md:px-2 sm:px-0",
                            children: [(0, a.jsx)(n.ColoredTag, {
                                text: null === (t = i.W1.asText(null == r ? void 0 : r.square_box_label)) || void 0 === t ? void 0 : t.toUpperCase(),
                                backgroundColor: n.TagBackgroundColor[null == r ? void 0 : r.square_box_background],
                                className: i.W1.isFilled.richText(null == r ? void 0 : r.square_box_label) ? "mb-4" : ""
                            }), (0, a.jsx)("div", {
                                className: "text-SnapDarkBlue",
                                children: (0, a.jsx)(i.g1, {
                                    field: null == r ? void 0 : r.title,
                                    type: "story"
                                })
                            }), (0, a.jsx)(i.g1, {
                                field: null == r ? void 0 : r.sub_title,
                                type: "story"
                            })]
                        }), (0, a.jsx)("div", {
                            className: "lg:w-1/2 sm:w-full mt-2",
                            children: d.map((e, t) => (0, a.jsxs)("div", {
                                className: "mb-5",
                                "data-testid": "text-block",
                                children: [(0, a.jsx)("div", {
                                    className: "text-SnapBlue mb-2 headingSHeavy",
                                    children: (0, a.jsx)(i.g1, {
                                        field: e.title
                                    })
                                }), (0, a.jsx)(i.g1, {
                                    field: e.description,
                                    type: "story"
                                })]
                            }, t))
                        })]
                    })
                })
            }
        },
        35136: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                SummaryText: function() {
                    return c
                }
            });
            var a = l(57437),
                n = l(27308),
                i = l(9772),
                s = l.n(i),
                r = l(52933),
                d = l(89294),
                o = l.n(d);

            function c(e) {
                let {
                    index: t,
                    slice: {
                        items: l
                    }
                } = e;
                return (0, a.jsx)("section", {
                    "data-testid": "summary-text-slice",
                    "data-slice-index": t,
                    className: "my-9 bg-SnapDarkBlue",
                    children: (0, a.jsx)("div", {
                        className: "snap-container md:py-10 sm:py-9",
                        children: (0, a.jsx)("div", {
                            className: "snap-row",
                            children: l.map((e, t) => (0, a.jsxs)("div", {
                                className: s()(o().blockCard, "md:w-1/3 relative flex items-center justify-center px-0", "text-SnapLavender", {
                                    "md:pr-6": t !== l.length - 1
                                }),
                                children: [n.W1.isFilled.image(null == e ? void 0 : e.st_background_image) && (0, a.jsx)("div", {
                                    className: s()(o().blockImage),
                                    children: (0, a.jsx)(r.C, {
                                        image: null == e ? void 0 : e.st_background_image,
                                        width: 480,
                                        height: 480
                                    })
                                }), (0, a.jsxs)("div", {
                                    className: "text-center",
                                    children: [(0, a.jsx)(n.g1, {
                                        field: e.st_header,
                                        type: "generic"
                                    }), (0, a.jsx)("span", {
                                        className: "text-SnapWhite",
                                        children: e.st_description
                                    })]
                                })]
                            }, t))
                        })
                    })
                })
            }
        },
        7006: function(e, t, l) {
            "use strict";
            l.d(t, {
                SummaryTextCarouselInternal: function() {
                    return u
                }
            });
            var a = l(57437),
                n = l(9772),
                i = l.n(n),
                s = l(9318),
                r = l(2265),
                d = l(27308),
                o = l(75576),
                c = l.n(o);
            let m = e => {
                    let {
                        selected: t,
                        onClick: l
                    } = e;
                    return (0, a.jsx)("button", {
                        className: i()(c().embla__dot, t ? c().isSelected : ""),
                        type: "button",
                        onClick: l
                    })
                },
                x = e => {
                    let {
                        items: t
                    } = e, [l, n] = (0, s.Z)({
                        skipSnaps: !1
                    }), [o, x] = (0, r.useState)(0), [u, p] = (0, r.useState)([]), h = (0, r.useCallback)(e => null == n ? void 0 : n.scrollTo(e), [n]), g = (0, r.useCallback)(() => {
                        n && x(n.selectedScrollSnap())
                    }, [n, x]);
                    return (0, r.useEffect)(() => {
                        if (n) return g(), p(n.scrollSnapList()), n.on("select", g),
                            function() {
                                n.off("select", g)
                            }
                    }, [n, p, g]), (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: c().embla,
                            ref: l,
                            children: (0, a.jsx)("div", {
                                className: c().embla__container,
                                children: t.map((e, t) => (0, a.jsxs)("div", {
                                    className: i()(c().embla__slide, "mr-8"),
                                    children: [(0, a.jsx)("div", {
                                        className: i()("text-SnapYellow mb-2", c().noLastItemBottomMargin),
                                        children: (0, a.jsx)(d.g1, {
                                            field: e.section_heading,
                                            type: "styled-heading"
                                        })
                                    }), (0, a.jsx)("div", {
                                        className: i()("text-SnapWhite", c().noBottomMarginOnLastItem),
                                        children: (0, a.jsx)(d.g1, {
                                            field: e.section_body,
                                            type: "rich-text"
                                        })
                                    })]
                                }, t))
                            })
                        }), (0, a.jsx)("div", {
                            className: i()(c().embla__dots, "pt-8 pb-14"),
                            "data-testid": "embla_dots",
                            children: u.map((e, t) => (0, a.jsx)(m, {
                                selected: t === o,
                                onClick: () => h(t)
                            }, t))
                        })]
                    })
                };

            function u(e) {
                let {
                    index: t,
                    main_heading: l,
                    section_columns_per_row: n,
                    items: s
                } = e, r = "4" === n ? "1/4" : "1/3";
                return (0, a.jsxs)("div", {
                    "data-testid": "summary-text-carousel-slice",
                    "data-slice-index": t,
                    className: "bg-SnapDarkBlue md:my-10 sm:my-14",
                    children: [(0, a.jsx)("div", {
                        className: "snap-container md:pt-20 sm:pt-14",
                        children: (0, a.jsx)("div", {
                            className: "snap-row sm:px-2",
                            children: (0, a.jsx)("div", {
                                className: i()("w-full md:text-center", "text-SnapLightBlue", c().noBottomMarginOnLastItem),
                                children: (0, a.jsx)(d.g1, {
                                    field: l,
                                    type: "styled-heading"
                                })
                            })
                        })
                    }), (0, a.jsxs)("div", {
                        className: "snap-container sm:pr-0",
                        "data-testid": "sections_desktop_view",
                        children: [(0, a.jsx)("div", {
                            id: "sections",
                            className: i()("snap-row", "hidden md:flex pb-20"),
                            children: s.map((e, t) => (0, a.jsxs)("section", {
                                className: i()("w-full pt-6 md:pt-12 px-4", "md:w-".concat(r)),
                                children: [(0, a.jsx)("div", {
                                    className: i()("text-SnapYellow mb-2", c().noLastItemBottomMargin),
                                    children: (0, a.jsx)(d.g1, {
                                        field: e.section_heading,
                                        type: "styled-heading"
                                    })
                                }), (0, a.jsx)("div", {
                                    className: i()("text-SnapWhite", c().noBottomMarginOnLastItem),
                                    children: (0, a.jsx)(d.g1, {
                                        field: e.section_body,
                                        type: "rich-text"
                                    })
                                })]
                            }, t))
                        }), (0, a.jsx)("div", {
                            className: i()("snap-row", "md:hidden"),
                            "data-testid": "sections_mobile_view",
                            children: (0, a.jsx)("div", {
                                className: "w-full pt-8 px-2",
                                children: (0, a.jsx)(x, {
                                    items: s
                                })
                            })
                        })]
                    })]
                })
            }
        },
        15417: function(e, t, l) {
            "use strict";
            l.d(t, {
                TwoColumnCardsDesignInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(2265),
                i = l(27308),
                s = l(9772),
                r = l.n(s),
                d = l(2669),
                o = l(70541),
                c = l(52933);
            let m = {
                    "top-left": "text-start mb-[20px]",
                    "bottom-left": "text-start",
                    "top-right": "text-end mb-[20px]",
                    "bottom-right": "text-end"
                },
                x = {
                    "top-left": "flex-col-reverse",
                    "top-right": "flex-col-reverse",
                    "bottom-left": "flex-col gap-[12px]",
                    "bottom-right": "flex-col gap-[12px]"
                };
            var u = e => {
                let {
                    text: t,
                    text_color: l,
                    text_position: n,
                    background_color: s,
                    image: u,
                    image_thumbnail_mobile: p
                } = e;
                return (0, a.jsx)(d.RenderIf, {
                    condition: t.length && i.W1.isFilled.image(u),
                    children: (0, a.jsxs)("div", {
                        className: r()("relative flex justify-between rounded-[20px] lg:rounded-[32px] p-[20px] md:p-[50px]", x[null != n ? n : "bottom-left"], (0, o.dF)(s || "Blue").backgroundColorClass),
                        children: [(0, a.jsxs)("div", {
                            className: "flex justify-center",
                            children: [(0, a.jsx)(c.C, {
                                image: u,
                                group: "mobile",
                                groupImage: u,
                                width: 335,
                                height: 270,
                                "data-testid": "two-column-card-image",
                                className: "hidden md:block"
                            }), (0, a.jsx)(c.C, {
                                image: u,
                                group: "mobile",
                                groupImage: p,
                                width: 363,
                                height: 274,
                                "data-testid": "two-column-card-image",
                                className: "block md:hidden"
                            })]
                        }), (0, a.jsx)("div", {
                            className: r()("headingS lg:headingM ".concat(m[null != n ? n : "bottom-left"]), (0, o.uu)(l || "White").textColorClass),
                            children: t
                        })]
                    })
                })
            };

            function p(e) {
                let {
                    heading: t,
                    heading_text_color: l,
                    sub_heading: s,
                    sub_heading_text_color: c,
                    cards: m,
                    variation: x
                } = e;
                return (0, a.jsxs)("section", {
                    "data-testid": "two-column-cards-design-slice",
                    "data-slice-variation": x,
                    className: "snap-container my-[108px]",
                    children: [(0, a.jsx)(d.RenderIf, {
                        condition: (null == t ? void 0 : t.length) > 0,
                        children: (0, a.jsx)("div", {
                            className: r()("text-[38px] leading-[44px]\n             w-[80%] lg:w-full lg:text-[60px] lg:leading-[72px] mb-[20px]", (0, o.uu)(l || "DarkBlue").textColorClass),
                            children: t
                        })
                    }), (0, a.jsx)(d.RenderIf, {
                        condition: i.W1.isFilled.richText(s),
                        children: (0, a.jsx)("div", {
                            children: (0, a.jsx)(i.g1, {
                                field: s,
                                type: "generic",
                                options: {
                                    className: "w-full lg:w-[50%] mb-[32px] lg:mb-[52px] inter-400 ".concat(c ? (0, o.uu)(c).textColorClass : "text-SnapDarkBlue")
                                }
                            })
                        })
                    }), (0, a.jsx)(d.RenderIf, {
                        condition: (null == m ? void 0 : m.length) > 0,
                        children: (0, a.jsx)("div", {
                            className: r()("grid lg:grid-cols-2 gap-[55px] lg:gap-[16px] w-full"),
                            children: m.map((e, t) => (0, n.createElement)(u, { ...e,
                                key: t
                            }))
                        })
                    })]
                })
            }
        },
        25618: function(e, t, l) {
            "use strict";
            l.r(t), l.d(t, {
                StoryItems: function() {
                    return h
                },
                VerticalStorytellingCarousel: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(2669),
                i = l(9772),
                s = l.n(i),
                r = l(9318),
                d = l(2265),
                o = l(93939),
                c = l(52933),
                m = l(86776),
                x = l.n(m),
                u = l(27308);

            function p(e) {
                let {
                    index: t,
                    slice: {
                        items: l
                    }
                } = e, [n, i] = (0, r.Z)({});
                return (0, a.jsxs)(o.eT, {
                    "data-testid": "vertical-story-telling",
                    "data-slice-index": t,
                    children: [(0, a.jsx)("div", {
                        "data-testid": "carousel-stories",
                        className: s()(x().embla, "hidden md:block"),
                        ref: n,
                        children: (0, a.jsx)("div", {
                            className: s()(x().embla__container),
                            children: (0, a.jsx)(h, {
                                items: l,
                                embla: i
                            })
                        })
                    }), (0, a.jsx)("div", {
                        "data-testid": "stack-stories",
                        className: s()(x().embla, "block md:hidden"),
                        children: (0, a.jsx)(h, {
                            items: l
                        })
                    })]
                })
            }

            function h(e) {
                let {
                    items: t,
                    embla: l
                } = e, [n, i] = (0, d.useState)(0);
                (0, d.useEffect)(() => {
                    if (!l) return;
                    let e = () => {
                        i(l.selectedScrollSnap())
                    };
                    return l.on("select", e), () => {
                        l.off("select", e)
                    }
                }, [l, n]);
                let r = (0, d.useCallback)(e => null == l ? void 0 : l.scrollTo(e), [l]);
                return (0, a.jsx)(a.Fragment, {
                    children: t.map((e, i) => (0, a.jsx)("div", {
                        className: s()(x().embla__slide),
                        "data-testid": l ? "slide" : "stack-story",
                        children: (0, a.jsx)(g, { ...e,
                            activeIndex: n,
                            onDotClick: e => r(e),
                            items: t
                        })
                    }, i))
                })
            }

            function g(e) {
                let {
                    tag: t,
                    title: l,
                    story: i,
                    tag_background_color: r,
                    story_image: d,
                    items: o,
                    activeIndex: m,
                    onDotClick: p
                } = e;
                return (0, a.jsx)("div", {
                    "data-testid": "story",
                    className: "snap-container",
                    children: (0, a.jsxs)("div", {
                        className: s()("snap-row", "flex-col sm:flex-row"),
                        children: [(0, a.jsxs)("div", {
                            "data-testid": "storySection",
                            className: "flex flex-col justify-center w-full md:w-2/5 md:mx-1/6 mt-3 md:mt-0 lg:px-6 md:px-4 sm:px-0 order-1 md:order-0",
                            children: [(0, a.jsx)(n.ColoredTag, {
                                className: s()({
                                    "mr-6": t
                                }, {
                                    "mb-6": t
                                }),
                                backgroundColor: r,
                                text: t
                            }), (0, a.jsx)("div", {
                                className: "text-SnapDarkBlue pb-2",
                                children: (0, a.jsx)(u.g1, {
                                    field: l,
                                    type: "story"
                                })
                            }), (0, a.jsx)("div", {
                                className: "text-SnapGrey500",
                                children: (0, a.jsx)(u.g1, {
                                    field: i,
                                    type: "story"
                                })
                            }), (0, a.jsx)("ul", {
                                "data-testid": "bullets",
                                className: s()(x().bullets, "hidden md:block pl-0 list-none p-0 m-0 mt-10"),
                                children: o.map((e, t) => (0, a.jsx)("li", {
                                    className: s()(x().bullet, {
                                        [x().bulletActive]: t === m
                                    }, "pl-5 mb-4", t === m ? "headingMHeavy" : "headingM"),
                                    onClick: () => p(t),
                                    children: (0, a.jsx)(u.fQ, {
                                        field: e.title
                                    })
                                }, t))
                            })]
                        }), (0, a.jsxs)("div", {
                            "data-testid": "imageSection",
                            className: "flex flex-col justify-start w-full md:w-1/2 lg:px-6 md:px-4 sm:px-0 order-0 md:order-1",
                            children: [(0, a.jsx)("div", {
                                className: "md:block hidden",
                                children: (0, a.jsx)(c.C, {
                                    image: d,
                                    width: 686,
                                    height: 880
                                })
                            }), (0, a.jsx)("div", {
                                className: "block md:hidden",
                                children: (0, a.jsx)(c.C, {
                                    image: d,
                                    group: "mobile",
                                    groupImage: d,
                                    width: 686,
                                    height: 880
                                })
                            })]
                        })]
                    })
                })
            }
        },
        73019: function(e, t, l) {
            "use strict";
            l.d(t, {
                VideoListActionBannerInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(7999),
                i = l(9772),
                s = l.n(i),
                r = l(57818),
                d = l(31059),
                o = l(27308),
                c = l(93939),
                m = l(45165),
                x = l.n(m);
            let u = (0, r.default)(() => l.e(8492).then(l.bind(l, 88492)), {
                    loadableGenerated: {
                        webpack: () => [88492]
                    },
                    ssr: !1
                }),
                p = e => {
                    let {
                        index: t,
                        title: l,
                        cta_button_link: i,
                        cta_button_label: r,
                        show_cta_button: m,
                        video: p,
                        items: h
                    } = e;
                    return (0, a.jsx)(c.eT, {
                        "data-testid": "video-list-action-banner",
                        "data-slice-index": t,
                        className: "bg-SnapDarkBlue md:px-8 w-full flex flex-col items-center",
                        children: (0, a.jsxs)(n.Z, {
                            className: s()("flex flex-col lg:flex-row items-center mt-10 lg:mt-0", "snap-container"),
                            children: [(0, a.jsx)("div", {
                                className: s()(x().video),
                                children: (0, a.jsx)(u, {
                                    "data-testid": "video-player",
                                    url: (null == p ? void 0 : p.embed_url) || (null == p ? void 0 : p.url),
                                    config: {
                                        youtube: {
                                            playerVars: {
                                                widget_referrer: d.appConfig.siteUrl
                                            }
                                        }
                                    },
                                    controls: !0,
                                    height: "100%",
                                    width: "100%"
                                })
                            }), (0, a.jsxs)(n.Z, {
                                className: "flex flex-col my-10 container md:pl-[64px] md:w-[75%]",
                                children: [(0, a.jsx)("div", {
                                    className: "text-SnapLightBlue [&>*]:headingL",
                                    children: (0, a.jsx)(o.g1, {
                                        field: l,
                                        type: "rich-text"
                                    })
                                }), null == h ? void 0 : h.map((e, t) => (0, a.jsxs)("div", {
                                    "data-testid": "step-container",
                                    className: s()("flex items-center", "".concat(t !== (null == h ? void 0 : h.length) - 1 && "mb-4")),
                                    children: [(0, a.jsx)("div", {
                                        className: s()(x().stepItemNumber),
                                        children: t + 1
                                    }), (0, a.jsx)("div", {
                                        className: "text-SnapWhite [&>p]:headingM",
                                        children: (0, a.jsx)(o.g1, {
                                            field: null == e ? void 0 : e.step,
                                            type: "rich-text"
                                        })
                                    })]
                                }, "step-".concat(t))), m && (0, a.jsx)("div", {
                                    className: "flex flex-col md:flex-row mt-6",
                                    children: (0, a.jsx)(o.wz, {
                                        className: "flex justify-center flex-col md:flex-row",
                                        label: r,
                                        link: i,
                                        showButton: m
                                    })
                                })]
                            })]
                        })
                    })
                }
        },
        47858: function(e, t, l) {
            "use strict";
            l.d(t, {
                VideoReviewsInternal: function() {
                    return T
                }
            });
            var a = l(57437),
                n = l(14595),
                i = l(61096),
                s = l(2669),
                r = l(33578),
                d = l(51847),
                o = l(28125),
                c = l(27308),
                m = l(52933),
                x = l(9772),
                u = l.n(x),
                p = l(18087),
                h = l(57818),
                g = l(2265),
                f = l(31059),
                b = l(93939),
                v = l(60320),
                j = e => (0, a.jsxs)(v.Z, { ...e,
                    width: 48,
                    height: 48,
                    viewBox: "0 0 48 48",
                    fill: "none",
                    color: "primary",
                    children: [(0, a.jsx)("path", {
                        d: "M0 24C0 10.7452 10.7452 0 24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24Z",
                        fill: "white"
                    }), (0, a.jsx)("path", {
                        fillRule: "evenodd",
                        clipRule: "evenodd",
                        d: "M31 18.41L29.59 17L24 22.59L18.41 17L17 18.41L22.59 24L17 29.59L18.41 31L24 25.41L29.59 31L31 29.59L25.41 24L31 18.41Z"
                    })]
                });
            let y = (e, t) => {
                    let l = w(t);
                    return l[e] || l["default-slice"]
                },
                w = e => {
                    let {
                        title_alignment: t
                    } = e;
                    return {
                        "default-slice": {
                            wrapper: "flex flex-col items-center w-full max-w-[1440px] self-center max-[767px]:px-0 snap-container",
                            header_align: "sm:text-left md:text-center sm:px-6",
                            title: "text-SnapDarkBlue"
                        },
                        testimonialsAccordion: {
                            wrapper: "px-[20px] py-[48px] m-0 md:p-[108px] bg-SnapBlue text-SnapWhite",
                            header_align: "".concat(t ? "text-".concat(t) : "text-left", " md:text-left"),
                            title: u()({
                                "mx-auto md:mx-0 w-[88%]": "center" === t
                            }, "mb-[40px] md:mb-[52px] lg:w-[750px] [&>*]:smallHeadlineMediumH2_mktg lg:[&>*]:largeHeadlineRegularH2_mktg"),
                            authorNameDesktop: "text-SnapNeutral950 smallHeadlineMediumH6_mktg mb-2",
                            authorLocationDesktop: "text-SnapNeutral600 smallBodyRegularM_mktg mb-4",
                            quoteDesktop: "mt-8 text-SnapDarkBlue [&>p]:largeBodyRegularM_mktg",
                            accordian: "rounded-[20px] [&>div>div]:block pt-[24px]",
                            accordianSummary: "px-[24px] !mb-[24px] h-[44px]",
                            brandLogo: "px-[24px] pt-[8px] pb-[32px]",
                            quote: "px-[24px] pb-[40px]"
                        }
                    }
                };
            var C = l(34392);
            let N = e => {
                let {
                    url: t,
                    label: l
                } = e;
                return (0, a.jsx)(s.RenderIf, {
                    condition: C.p4(t) && l,
                    children: (0, a.jsx)("div", {
                        className: "snap-row mt-[32px] md:mt-[44px]",
                        children: (0, a.jsx)(c.MI, {
                            className: "no-underline border-1 border-white rounded-lg w-full lg:w-[335px]",
                            link: t,
                            children: (0, a.jsxs)("div", {
                                className: u()("relative flex justify-center flex-row items-center py-[12px] px-[24px]", "text-SnapWhite"),
                                children: [(0, a.jsx)(c.Cx, {
                                    image: null,
                                    fallbackImage: "/assets/icons/system/google-logo.svg",
                                    fallbackAlt: "Google Reviews | See all",
                                    height: 24,
                                    width: 24
                                }), (0, a.jsx)("span", {
                                    className: "smallButtonMediumM_mktg",
                                    children: l
                                })]
                            })
                        })
                    })
                })
            };
            var _ = l(4967);
            let k = (0, h.default)(() => l.e(1991).then(l.bind(l, 91991)), {
                    loadableGenerated: {
                        webpack: () => [91991]
                    },
                    ssr: !1
                }),
                S = e => {
                    let {
                        customer_rating: t,
                        rating_title: l,
                        rating_description: n
                    } = e;
                    return (0, a.jsx)(s.RenderIf, {
                        condition: t && l && n,
                        children: (0, a.jsxs)("div", {
                            className: "grid gap-2 mt-[40px] md:mt-[44px] text-center",
                            children: [(0, a.jsx)("div", {
                                className: u()("text-SnapWhite"),
                                "data-testid": "rating",
                                children: (0, a.jsx)(k, {
                                    rating: Number(t) || 0,
                                    starRatedColor: _.colors.SnapYellow,
                                    starEmptyColor: "rgba(255, 255, 255, 0.3)",
                                    starSpacing: "0",
                                    starDimension: "20px",
                                    numberOfStars: 5
                                })
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)("div", {
                                    "data-testid": "rating-title",
                                    className: "smallHeadlineMediumH6_mktg",
                                    children: l
                                }), (0, a.jsx)("div", {
                                    className: u()("smallBodyRegularL_mktg", "text-SnapWhite"),
                                    "data-testid": "rating-description",
                                    children: n
                                })]
                            })]
                        })
                    })
                },
                B = e => {
                    let {
                        items: t,
                        selectedDesktopCard: l,
                        setSelectedDesktopCard: n,
                        setSelectedVideo: i,
                        styles: s
                    } = e, r = (0, p.useTranslations)();
                    return (0, a.jsx)("div", {
                        className: "hidden lg:flex gap-[16px] w-full",
                        children: null == t ? void 0 : t.map((e, t) => {
                            let d = () => {
                                i((null == e ? void 0 : e.video_url.embed_url) || (null == e ? void 0 : e.video_url.url))
                            };
                            return l === t ? (0, a.jsxs)("div", {
                                className: "flex-[5] h-[462px] flex bg-white rounded-[20px]",
                                children: [(0, a.jsxs)("div", {
                                    className: "w-1/2 h-full p-6 flex flex-col justify-between",
                                    children: [(0, a.jsxs)("div", {
                                        children: [(0, a.jsx)("h3", {
                                            className: null == s ? void 0 : s.authorNameDesktop,
                                            children: e.author_name
                                        }), (0, a.jsx)("p", {
                                            className: null == s ? void 0 : s.authorLocationDesktop,
                                            children: e.author_location
                                        }), c.W1.isFilled.image(e.brand_logo) && (0, a.jsx)("div", {
                                            className: "mb-6",
                                            children: (0, a.jsx)(m.C, {
                                                image: e.brand_logo,
                                                width: 200,
                                                height: 40
                                            })
                                        })]
                                    }), (0, a.jsx)("div", {
                                        className: null == s ? void 0 : s.quoteDesktop,
                                        children: (0, a.jsx)(c.g1, {
                                            field: null == e ? void 0 : e.quote,
                                            type: "heading1-variant"
                                        })
                                    })]
                                }), (0, a.jsx)("div", {
                                    className: "w-1/2 h-full",
                                    children: (0, a.jsxs)("div", {
                                        className: "w-full h-full overflow-hidden rounded-[20px] border-[4px] border-SnapWhite relative",
                                        children: [(0, a.jsx)(m.C, {
                                            image: e.thumbnail_desktop,
                                            width: 300,
                                            height: 200,
                                            className: "!w-full !h-full !object-cover cursor-pointer",
                                            shouldSetHeightToAuto: !1,
                                            onClick: d
                                        }), (0, a.jsx)(m.C, {
                                            "data-testid": "button-play-desktop-expanded",
                                            className: "cursor-pointer absolute bottom-5 left-5 opacity-100 z-10",
                                            image: null,
                                            fallbackImage: "/assets/icons/system/transparent-play-icon.svg",
                                            fallbackAlt: "".concat(r("shared.snap_play_icon")),
                                            width: 40,
                                            height: 40,
                                            onClick: d
                                        })]
                                    })
                                })]
                            }, t) : (0, a.jsxs)("div", {
                                className: "flex-[1] h-[462px] rounded-[20px] border-[4px] border-SnapWhite relative overflow-hidden",
                                children: [(0, a.jsx)("div", {
                                    className: "w-full h-full",
                                    children: (0, a.jsx)(m.C, {
                                        image: e.thumbnail_desktop,
                                        shouldSetHeightToAuto: !1,
                                        width: 300,
                                        height: 200,
                                        className: "!w-full !h-full !object-cover cursor-pointer blur-sm hover:blur-none transition-all duration-300",
                                        onClick: () => n(t)
                                    })
                                }), (0, a.jsx)(m.C, {
                                    "data-testid": "button-play-desktop-collapsed",
                                    className: "cursor-pointer absolute bottom-5 left-5 opacity-100 z-10",
                                    image: null,
                                    fallbackImage: "/assets/icons/system/transparent-play-icon.svg",
                                    fallbackAlt: "".concat(r("shared.snap_play_icon")),
                                    width: 40,
                                    height: 40,
                                    onClick: () => n(t)
                                })]
                            }, t)
                        })
                    })
                },
                I = (0, h.default)(() => l.e(8492).then(l.bind(l, 88492)), {
                    loadableGenerated: {
                        webpack: () => [88492]
                    },
                    ssr: !1
                }),
                T = e => {
                    let {
                        index: t,
                        variation: l,
                        title: x,
                        title_alignment: h,
                        sub_title: v,
                        customer_rating: w,
                        rating_title: C,
                        rating_description: _,
                        cta_url: k,
                        cta_label: T,
                        footer_note: W,
                        items: M
                    } = e, L = (0, p.useTranslations)(), [D, H] = (0, g.useState)(void 0), F = () => {
                        H("")
                    }, R = y(l, {
                        title_alignment: h
                    }), [P, q] = (0, g.useState)(0), [A, Z] = (0, g.useState)(0), E = null == M ? void 0 : M.map((e, t) => {
                        let l = null == e ? void 0 : e.thumbnail,
                            i = null == e ? void 0 : e.thumbnail_thumbnail_mobile,
                            s = () => {
                                H((null == e ? void 0 : e.video_url.embed_url) || (null == e ? void 0 : e.video_url.url))
                            };
                        return (0, a.jsxs)(b.d$, {
                            index: t,
                            style: {
                                minWidth: "280px"
                            },
                            children: [(0, a.jsxs)("div", {
                                className: "relative overflow-hidden h-[180px] md:h-[234px]",
                                children: [(0, a.jsx)(m.C, {
                                    image: l,
                                    className: "cursor-pointer block md:hidden absolute top-1/2 left-1/2 max-w-none -translate-x-1/2  -translate-y-1/2 [&:hover+img]:opacity-100 h-[164px] w-[291px]",
                                    group: "mobile",
                                    groupImage: i,
                                    width: 291,
                                    height: 164,
                                    onClick: s
                                }), (0, a.jsx)(m.C, {
                                    "data-testid": "image-play",
                                    className: "cursor-pointer hidden md:block absolute top-1/2 left-1/2 max-w-none -translate-x-1/2  -translate-y-1/2 [&:hover+img]:opacity-100 h-[234px] w-[416px]",
                                    image: l,
                                    width: 416,
                                    height: 234,
                                    onClick: s
                                }), (0, a.jsx)(m.C, {
                                    "data-testid": "button-play",
                                    className: "cursor-pointer block  absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2  opacity-70 hover:opacity-100 max-[400px]:h-[44px] max-[400px]:w-[44px]",
                                    image: null,
                                    fallbackImage: "/assets/icons/system/play_icon.svg",
                                    fallbackAlt: "".concat(L("shared.snap_play_icon")),
                                    width: 64,
                                    height: 64,
                                    onClick: s
                                })]
                            }), (0, a.jsx)(n.Z, {
                                className: "mx-0 my-8"
                            }), (0, a.jsxs)("div", {
                                children: [(0, a.jsx)(c.g1, {
                                    field: null == e ? void 0 : e.quote,
                                    type: "heading1-variant"
                                }), (0, a.jsx)("div", {
                                    className: "bodyHeavyFont",
                                    children: null == e ? void 0 : e.author_name
                                }), (0, a.jsx)("div", {
                                    className: "secondaryFont text-SnapGrey400",
                                    children: null == e ? void 0 : e.author_location
                                })]
                            })]
                        }, t)
                    }), G = e => {
                        P !== e ? q(e) : q(null)
                    }, z = null == M ? void 0 : M.map((e, t) => {
                        let l = () => {
                            H(null == e ? void 0 : e.video_url.url)
                        };
                        return (0, a.jsx)("div", {
                            className: "rounded-[20px]",
                            children: (0, a.jsxs)(s.AccordionDropdown, {
                                elevation: 0,
                                expanded: P === t,
                                className: null == R ? void 0 : R.accordian,
                                children: [(0, a.jsxs)(d.Z, {
                                    expandIcon: (0, a.jsx)(o.Z, {
                                        onClick: () => G(t)
                                    }),
                                    "aria-controls": "author",
                                    "data-testid": "author",
                                    className: null == R ? void 0 : R.accordianSummary,
                                    children: [(0, a.jsx)("h4", {
                                        className: "text-SnapNeutral950",
                                        children: e.author_name
                                    }), (0, a.jsx)("p", {
                                        className: "m-0 text-SnapNeutral600 font-inter font-normal text-[14px] leading-[20px]",
                                        children: e.author_location
                                    })]
                                }), (0, a.jsxs)(r.Z, {
                                    "data-testid": "desc",
                                    className: "p-0",
                                    children: [c.W1.isFilled.image(e.brand_logo) && (0, a.jsxs)("div", {
                                        className: null == R ? void 0 : R.brandLogo,
                                        children: [(0, a.jsx)(m.C, {
                                            image: e.brand_logo,
                                            className: "block md:hidden",
                                            group: "mobile",
                                            groupImage: e.brand_logo,
                                            width: 270,
                                            height: 43
                                        }), (0, a.jsx)(m.C, {
                                            image: e.brand_logo,
                                            width: 270,
                                            height: 58,
                                            className: "hidden md:block"
                                        })]
                                    }), (0, a.jsx)("div", {
                                        className: u()(null == R ? void 0 : R.quote, {
                                            "pt-[8px]": !c.W1.isFilled.image(e.brand_logo)
                                        }),
                                        children: (0, a.jsx)(c.g1, {
                                            field: null == e ? void 0 : e.quote,
                                            type: "heading1-variant"
                                        })
                                    }), (0, a.jsx)("div", {
                                        children: e.desc
                                    }), (0, a.jsxs)("div", {
                                        className: "relative",
                                        children: [(0, a.jsx)(m.C, {
                                            image: e.thumbnail,
                                            width: 416,
                                            height: 234,
                                            className: "w-full h-full object-cover border-[4px] rounded-[20px] border-SnapWhite cursor-pointer",
                                            "data-testid": "image-thumbnail",
                                            onClick: l
                                        }), (0, a.jsx)(m.C, {
                                            "data-testid": "button-play-mobile-accordion",
                                            className: "cursor-pointer absolute bottom-5 left-5 opacity-100 z-10",
                                            image: null,
                                            fallbackImage: "/assets/icons/system/transparent-play-icon.svg",
                                            fallbackAlt: "".concat(L("shared.snap_play_icon")),
                                            width: 40,
                                            height: 40,
                                            onClick: l
                                        })]
                                    })]
                                })]
                            })
                        }, t)
                    });
                    return (0, a.jsxs)(b.eT, {
                        "data-testid": "video-reviews-".concat(l),
                        "data-slice-index": t,
                        className: null == R ? void 0 : R.wrapper,
                        children: [(0, a.jsxs)("div", {
                            className: "w-full snap-container",
                            children: [(0, a.jsxs)("div", {
                                className: null == R ? void 0 : R.header_align,
                                children: [(0, a.jsx)("div", {
                                    className: null == R ? void 0 : R.title,
                                    children: (0, a.jsx)(c.g1, {
                                        field: x,
                                        type: "heading1-variant",
                                        options: {
                                            className: "luigi test"
                                        }
                                    })
                                }), (0, a.jsx)(s.RenderIf, {
                                    condition: v,
                                    children: (0, a.jsx)("div", {
                                        className: "text-SnapGrey500",
                                        children: (0, a.jsx)(c.g1, {
                                            field: v,
                                            type: "blocks"
                                        })
                                    })
                                })]
                            }), (0, a.jsx)(s.RenderIf, {
                                condition: "default-slice" === l,
                                children: (0, a.jsx)(b.am, {
                                    children: E
                                })
                            }), (0, a.jsxs)(s.RenderIf, {
                                condition: "testimonialsAccordion" === l && (null == M ? void 0 : M.length),
                                children: [(0, a.jsxs)("div", {
                                    className: "lg:hidden grid gap-3",
                                    children: [" ", z]
                                }), (0, a.jsx)(B, {
                                    items: M,
                                    selectedDesktopCard: A,
                                    setSelectedDesktopCard: Z,
                                    setSelectedVideo: H,
                                    styles: R
                                })]
                            })]
                        }), (0, a.jsx)(i.Z, {
                            onClose: F,
                            open: !!D,
                            classes: {
                                paper: "overflow-visible max-h-none max-w-none"
                            },
                            children: (0, a.jsxs)("div", {
                                className: "h-auto w-auto md:h-[486px] md:w-[864px]",
                                children: [(0, a.jsx)(I, {
                                    url: D,
                                    config: {
                                        youtube: {
                                            playerVars: {
                                                widget_referrer: f.appConfig.siteUrl
                                            }
                                        }
                                    },
                                    controls: !0,
                                    height: "100%",
                                    width: "100%"
                                }), (0, a.jsx)(j, {
                                    "data-testid": "close",
                                    className: "cursor-pointer absolute block -top-6 -right-6 max-w-none h-11 w-11 text-SnapGreen",
                                    onClick: F
                                })]
                            })
                        }), (0, a.jsx)(s.RenderIf, {
                            condition: "testimonialsAccordion" === l,
                            children: (0, a.jsxs)("div", {
                                className: "snap-container",
                                children: [(0, a.jsx)(S, {
                                    customer_rating: w,
                                    rating_title: C,
                                    rating_description: _
                                }), (0, a.jsx)(N, {
                                    url: k,
                                    label: T
                                }), (0, a.jsx)(s.RenderIf, {
                                    condition: W,
                                    children: (0, a.jsx)("div", {
                                        className: "mt-[16px] flex justify-center",
                                        children: (0, a.jsx)("div", {
                                            className: "w-[237px] text-center [&>*]:largeBodyRegularS_mktg [&>*]:smallBodyRegularM_mktg",
                                            children: (0, a.jsx)(c.g1, {
                                                field: W,
                                                type: "heading1-variant"
                                            })
                                        })
                                    })
                                })]
                            })
                        })]
                    })
                }
        },
        99451: function(e, t, l) {
            "use strict";
            l.d(t, {
                YouTubeFullWidthVideoInternal: function() {
                    return p
                }
            });
            var a = l(57437),
                n = l(93939),
                i = l(31059),
                s = l(27308),
                r = l(4967),
                d = l(9772),
                o = l.n(d),
                c = l(57818),
                m = l(1257),
                x = l.n(m);
            let u = (0, c.default)(() => l.e(8492).then(l.bind(l, 88492)), {
                    loadableGenerated: {
                        webpack: () => [88492]
                    },
                    ssr: !1
                }),
                p = e => {
                    let {
                        index: t,
                        title: l,
                        video: d,
                        topColor: c,
                        bottomColor: m,
                        videoHeightInPercentage: p,
                        videoWidthInPercentage: h,
                        items: g
                    } = e, f = null != c ? c : r.colors.SnapWhite, b = null != m ? m : r.colors.SnapGrey500;
                    return (0, a.jsx)(n.eT, {
                        className: o()("md:px-0", "mt-12 -mb-12"),
                        "data-testid": "youtube-full-with-video-section",
                        "data-slice-index": t,
                        children: (0, a.jsxs)("div", {
                            className: o()("items-center", "w-full", "flex", "flex-col"),
                            children: [s.W1.isFilled.richText(l) ? (0, a.jsx)("div", {
                                className: "text-SnapDarkBlue",
                                children: (0, a.jsx)(s.g1, {
                                    field: l,
                                    type: "rich-text"
                                })
                            }) : null, s.W1.isFilled.link(d) ? (0, a.jsx)("div", {
                                className: o()(x().video, "my-8 aspect-video border-t-1 border-white sm:h-[50vh]", "flex items-center justify-center md:py-2 md:px-8 sm:px-4 w-full"),
                                style: {
                                    background: "linear-gradient(180deg, ".concat(f, " 50%, ").concat(b, " 50%)")
                                },
                                children: (0, a.jsx)(u, {
                                    "data-testid": "youtube-full-width-video",
                                    url: s.W1.asLink(d),
                                    config: {
                                        youtube: {
                                            playerVars: {
                                                widget_referrer: i.appConfig.siteUrl
                                            }
                                        }
                                    },
                                    controls: !0,
                                    height: p ? "".concat(p, "%") : "100%",
                                    width: h ? "".concat(h, "%") : "100%",
                                    style: {
                                        overflow: "hidden",
                                        borderWidth: "1px 0 1px 0",
                                        borderColor: r.colors.SnapGrey500,
                                        borderRadius: "10px"
                                    }
                                })
                            }) : null, g.length > 0 && g.map((e, t) => (0, a.jsx)("div", {
                                "data-testid": "step-container",
                                className: "pb-3 text-center",
                                children: (0, a.jsxs)("div", {
                                    className: o()(x().stepItem),
                                    children: [s.W1.isFilled.richText(null == e ? void 0 : e.description) ? (0, a.jsx)(s.g1, {
                                        field: null == e ? void 0 : e.description,
                                        type: "rich-text"
                                    }) : null, (null == e ? void 0 : e.label) && s.W1.isFilled.link(null == e ? void 0 : e.link) ? (0, a.jsx)("div", {
                                        children: (0, a.jsx)(s.MI, {
                                            className: "underline",
                                            link: null == e ? void 0 : e.link,
                                            target: "_blank",
                                            rel: "noreferrer",
                                            children: null == e ? void 0 : e.label
                                        })
                                    }) : null]
                                })
                            }, t))]
                        })
                    })
                }
        },
        92511: function(e, t, l) {
            "use strict";
            l.r(t);
            var a = l(57437),
                n = l(2669),
                i = l(18087),
                s = l(94889),
                r = l.n(s),
                d = l(67786),
                o = l.n(d),
                c = l(66648),
                m = l(27308),
                x = l(74573);
            t.default = function(e) {
                let {
                    page: t
                } = e, l = (0, i.useTranslations)(), s = (0, i.useFormatter)(), d = l("legal.downloadPDF_en"), u = l("legal.lastUpdated_en"), {
                    heading_text: p,
                    content_language: h,
                    last_updated: g,
                    revision_label: f,
                    change_language_link: b,
                    download_preference: v,
                    download_link: j,
                    content: y,
                    sub_disclosures_heading_text: w,
                    sub_disclosure_group: C
                } = t, N = "print" === v, _ = "download" === v && m.W1.isFilled.link(j), k = m.W1.isFilled.link(b), S = !!g, B = e => s.dateTime(m.W1.asDate(e), {
                    month: "numeric",
                    year: "numeric"
                }), I = {
                    allowedAttributes: {
                        td: ["rowspan", "colspan"],
                        th: ["rowspan", "colspan"],
                        "*": ["class", "style"]
                    }
                };
                return (0, a.jsxs)("div", {
                    "data-testid": "legal-content",
                    className: "snap-container w- full md:w-[885px] mx-auto py-12",
                    children: [(0, a.jsx)(n.RenderIf, {
                        condition: p,
                        children: (0, a.jsx)(m.g1, {
                            field: p,
                            type: "legal-content",
                            options: {
                                useHeadingIds: !0
                            }
                        })
                    }), (0, a.jsxs)("div", {
                        className: "flex flex-col gap-3 md:flex-row mt-6 mb-10",
                        children: [(0, a.jsx)(n.RenderIf, {
                            condition: S,
                            children: (0, a.jsx)("div", {
                                id: "Last Updated",
                                className: "font-inter text-SnapNeutral800 text-[14px] leading-[20px] flex-12",
                                "data-testid": "last-updated",
                                children: "".concat(u, ": ").concat(s.dateTime(m.W1.asDate(g), {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric"
                                }))
                            })
                        }), (0, a.jsxs)("div", {
                            className: "flex justify-between items-center md:gap-6 w-full md:w-auto",
                            children: [(0, a.jsx)(n.RenderIf, {
                                condition: _,
                                children: (0, a.jsx)("div", {
                                    className: "flex items-center gap-1 ".concat(S || _ || N ? "md:ml-7" : ""),
                                    "data-testid": "download-link",
                                    children: (0, a.jsx)(m.MI, {
                                        link: j,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: (0, a.jsxs)("div", {
                                            className: "flex",
                                            children: [(0, a.jsx)(c.default, {
                                                src: "/assets/icons/system/download-down-arrow.svg",
                                                alt: "".concat(l("shared.download_arrow")),
                                                width: "24",
                                                height: "24"
                                            }), (0, a.jsx)("span", {
                                                className: "ml-2 font-inter text-SnapNeutral font-medium text-[14px] leading-[20px]",
                                                children: d
                                            })]
                                        })
                                    })
                                })
                            }), (0, a.jsx)(n.RenderIf, {
                                condition: k,
                                children: (0, a.jsx)("div", {
                                    className: "flex items-center gap-1 ".concat(S || _ || N ? "md: ml-7" : ""),
                                    "data-testid": "language-link",
                                    children: (0, a.jsx)(m.MI, {
                                        link: b,
                                        children: (0, a.jsxs)("div", {
                                            className: "flex",
                                            children: [(0, a.jsx)(n.IconMenuLanguage, {
                                                className: "inline",
                                                iconColor: x.colors.SnapNeutral
                                            }), (0, a.jsx)("span", {
                                                className: "ml-2 font-inter text-SnapNeutral font-medium text-[14px] leading-[20px]",
                                                children: "en" === h ? l("shared.spanish") : l("shared.english")
                                            })]
                                        })
                                    })
                                })
                            })]
                        }), (0, a.jsx)(n.RenderIf, {
                            condition: N,
                            children: (0, a.jsx)("div", {
                                className: "flex items-center gap-1 ".concat(S || _ || N ? "md: ml-7" : ""),
                                "data-testid": "print-link",
                                children: (0, a.jsx)(n.Button, {
                                    href: "#",
                                    variant: "link",
                                    onClick: e => {
                                        e.preventDefault(), window.print()
                                    },
                                    children: (0, a.jsxs)("div", {
                                        className: "flex",
                                        children: [(0, a.jsx)(c.default, {
                                            src: "/assets/icons/system/download-down-arrow.svg",
                                            alt: "".concat(l("shared.download_arrow")),
                                            width: "24",
                                            height: "24"
                                        }), (0, a.jsx)("span", {
                                            className: "ml-2 font-inter text-SnapNeutral font-medium text-[14px] leading-[20px]",
                                            children: d
                                        })]
                                    })
                                })
                            })
                        })]
                    }), (0, a.jsx)("div", {
                        id: "contentContainer",
                        className: "flex-col",
                        children: (0, a.jsxs)("div", {
                            id: "content",
                            className: "w-full",
                            children: [(0, a.jsxs)("div", {
                                children: [(0, a.jsx)(m.g1, {
                                    field: y,
                                    type: "legal-content",
                                    options: {
                                        useHeadingIds: !0
                                    }
                                }), (0, a.jsx)(n.RenderIf, {
                                    condition: w,
                                    children: (0, a.jsx)("div", {
                                        className: "mt-20",
                                        children: (0, a.jsx)(m.g1, {
                                            field: w,
                                            type: "legal-content",
                                            options: {
                                                useHeadingIds: !0
                                            }
                                        })
                                    })
                                })]
                            }), (0, a.jsx)(n.RenderIf, {
                                condition: C,
                                children: (0, a.jsx)(a.Fragment, {
                                    children: null == C ? void 0 : C.map((e, t) => (0, a.jsxs)("div", {
                                        className: "mt-8 mb-20 [&>h1]:text-[48px] [&>h1]:leading-[56px] [&>h1]:mb-4",
                                        children: [(0, a.jsx)(m.g1, {
                                            field: e.sub_disclosure_name,
                                            type: "legal-content",
                                            options: {
                                                useHeadingIds: !0
                                            }
                                        }), (0, a.jsx)(n.RenderIf, {
                                            condition: m.W1.isFilled.link(e.sub_disclosure_download_link),
                                            children: (0, a.jsx)("div", {
                                                className: "flex items-center gap-1 mb-3",
                                                "data-testid": "download-link",
                                                children: (0, a.jsx)(m.MI, {
                                                    link: e.sub_disclosure_download_link,
                                                    className: "items-left gap-1",
                                                    children: (0, a.jsxs)("div", {
                                                        className: "flex",
                                                        children: [(0, a.jsx)(c.default, {
                                                            src: "/assets/icons/system/download-down-arrow.svg",
                                                            alt: "".concat(l("shared.download_arrow")),
                                                            width: "24",
                                                            height: "24"
                                                        }), (0, a.jsx)("span", {
                                                            className: "ml-2 font-inter text-SnapNeutral font-medium text-[14px] leading-[20px]",
                                                            children: d
                                                        })]
                                                    })
                                                })
                                            })
                                        }), (0, a.jsx)(n.RenderIf, {
                                            condition: !!e.revision_date,
                                            children: (0, a.jsxs)("p", {
                                                className: "font-inter text-SnapNeutral800 font-medium text-[14px] leading-[20px]",
                                                children: [e.revision_name || "".concat(d, ":"), " ", B(e.revision_date)]
                                            })
                                        }), (0, a.jsx)(n.RenderIf, {
                                            condition: m.W1.isFilled.richText(e.sub_disclosure_content),
                                            children: (0, a.jsx)("div", {
                                                dangerouslySetInnerHTML: {
                                                    __html: r()("".concat(m.W1.asText(e.sub_disclosure_content)), I)
                                                },
                                                className: o().preformattedContent
                                            })
                                        })]
                                    }, t))
                                })
                            })]
                        })
                    })]
                })
            }
        },
        75921: function() {},
        45037: function(e) {
            e.exports = {
                merchantLeadFormContainer: "merchant-lead-form_merchantLeadFormContainer__sCsFS"
            }
        },
        54950: function(e) {
            e.exports = {
                cardText: "call-to-action-with-input_cardText__YnuUw",
                cardImg: "call-to-action-with-input_cardImg__U9pWc",
                locationInput: "call-to-action-with-input_locationInput__2lixY"
            }
        },
        39627: function(e) {
            e.exports = {
                states: "find-stores-in-states_states__hZOvN",
                states_dropdown: "find-stores-in-states_states_dropdown__Q6z2r",
                menuItem: "find-stores-in-states_menuItem__HndY_",
                menuItemAnchor: "find-stores-in-states_menuItemAnchor__isx_K"
            }
        },
        61207: function(e) {
            e.exports = {
                borderTopLeft: "grid-images_borderTopLeft__f5BRM",
                borderTopRight: "grid-images_borderTopRight__8x_y5",
                minWidth: "grid-images_minWidth__rOrsT",
                "mt-md-6": "grid-images_mt-md-6__kAtyh"
            }
        },
        85565: function(e) {
            e.exports = {
                slice: "hero_slice__DeCeI",
                industry: "hero_industry__JPtKS",
                heroImageGraphic: "hero_heroImageGraphic__xe2ic",
                heroImageWrapper: "hero_heroImageWrapper__fLgVk",
                applyButtonMobileContainer: "hero_applyButtonMobileContainer__zLwxk",
                animatedHeroImage: "hero_animatedHeroImage__fZd7J",
                animatedHeroImageActive: "hero_animatedHeroImageActive__Zu5jL",
                heroContentMaxWidth: "hero_heroContentMaxWidth__FrJGM"
            }
        },
        26037: function(e) {
            e.exports = {
                horizontalStorytellingCarouselRoot: "horizontal-storytelling-carousel_horizontalStorytellingCarouselRoot__snZkW",
                embla__container: "horizontal-storytelling-carousel_embla__container__ptO7g",
                embla__slide: "horizontal-storytelling-carousel_embla__slide__h29uH",
                embla__dots: "horizontal-storytelling-carousel_embla__dots__HWW4o",
                embla__dot: "horizontal-storytelling-carousel_embla__dot__l6mOq",
                isSelected: "horizontal-storytelling-carousel_isSelected__4vcSJ"
            }
        },
        99017: function(e) {
            e.exports = {
                slice: "new-hero-slice_slice__Im9Y1",
                applyButtonMobileContainer: "new-hero-slice_applyButtonMobileContainer__dX_g7"
            }
        },
        33633: function(e) {
            e.exports = {
                slice: "new-hero-slice-without-animation_slice__emM0S",
                applyButtonMobileContainer: "new-hero-slice-without-animation_applyButtonMobileContainer__u4XRj"
            }
        },
        23026: function(e) {
            e.exports = {
                menuItem: "new-split-cta-block_menuItem__P5g5Z"
            }
        },
        34394: function(e) {
            e.exports = {
                grid: "profiles_grid__98xGE",
                cardImg: "profiles_cardImg__dq15A",
                cardContent: "profiles_cardContent__mEtcD",
                mainProfileCard: "profiles_mainProfileCard__ybo0b",
                icon: "profiles_icon__iBQFH"
            }
        },
        56586: function(e) {
            e.exports = {
                reviewCardContainer: "review-card_reviewCardContainer__C8dYx",
                selectedReview: "review-card_selectedReview__YfQ1W",
                reviewDescription: "review-card_reviewDescription__KKx9B",
                linkContainer: "review-card_linkContainer__ZrkCV",
                reviewerName: "review-card_reviewerName__WVrS0",
                slide: "review-card_slide__Qt1_J"
            }
        },
        8574: function(e) {
            e.exports = {
                container: "card_container__TiZyV",
                image: "card_image__K1bsJ"
            }
        },
        35351: function(e) {
            e.exports = {
                title: "smooth-carousel-card_title__ufRuQ",
                smoothCarousel: "smooth-carousel-card_smoothCarousel__guL3I",
                embla: "smooth-carousel-card_embla__bLMNZ",
                embla__container: "smooth-carousel-card_embla__container__hLpwS"
            }
        },
        44794: function(e) {
            e.exports = {
                menuItem: "split-cta-block_menuItem__BWJRt"
            }
        },
        89294: function(e) {
            e.exports = {
                blockCard: "summary-text_blockCard__zL_9V",
                blockImage: "summary-text_blockImage__U6v0t"
            }
        },
        75576: function(e) {
            e.exports = {
                embla: "summary-text-carousel_embla__JkaVT",
                embla__container: "summary-text-carousel_embla__container__QFyud",
                embla__slide: "summary-text-carousel_embla__slide__gZ4N5",
                embla__dots: "summary-text-carousel_embla__dots__dvVIT",
                embla__dot: "summary-text-carousel_embla__dot__MiosQ",
                isSelected: "summary-text-carousel_isSelected__n2OAw",
                noBottomMarginOnLastItem: "summary-text-carousel_noBottomMarginOnLastItem__SFwJP"
            }
        },
        86776: function(e) {
            e.exports = {
                embla: "vertical-storytelling-carousel_embla___60ij",
                embla__container: "vertical-storytelling-carousel_embla__container__ZBlB8",
                embla__slide: "vertical-storytelling-carousel_embla__slide__mzYuq",
                bullets: "vertical-storytelling-carousel_bullets__wkA0S",
                bullet: "vertical-storytelling-carousel_bullet___IvZ_",
                bulletActive: "vertical-storytelling-carousel_bulletActive__5RDCW"
            }
        },
        45165: function(e) {
            e.exports = {
                stepItem: "video-list-action-banner_stepItem__FZUbQ",
                stepItemContainer: "video-list-action-banner_stepItemContainer__2_TtL",
                stepItemNumber: "video-list-action-banner_stepItemNumber__TYTCR",
                video: "video-list-action-banner_video__8tBaF"
            }
        },
        1257: function(e) {
            e.exports = {
                video: "you-tube-full-width-video_video___GUHC",
                stepItem: "you-tube-full-width-video_stepItem__y5gay"
            }
        },
        67786: function(e) {
            e.exports = {
                preformattedContent: "legal_preformattedContent__6Q56A",
                anchorLink: "legal_anchorLink___irAq"
            }
        },
        89366: function(e) {
            "use strict";
            e.exports = JSON.parse('{"firstName":"First Name *","lastName":"Last Name *","email":"Email *","companyName":"Company Name *","phoneNo":"Phone Number *","zipCode":"Zip Code *","submitButton":"Submit","formSubmissionFailedTitle":"Application Submission Failed","formSubmissionFailed":"Please review your application and re-submit.","merchant_lead_source":{"SLICE_FORM":"com partner page slice form"},"merchant_lead_error":{"SLICE_FORM":"partner slice form submission error"},"formHelperText":"Fill out the quick form below and a Snap representative will contact you."}')
        },
        38688: function(e) {
            "use strict";
            e.exports = JSON.parse('{"firstName":"Nombre *","lastName":"Apellido *","email":"Correo electr\xf3nico *","companyName":"Nombre de la empresa *","phoneNo":"N\xfamero de tel\xe9fono *","zipCode":"C\xf3digo postal *","submitButton":"Enviar","formSubmissionFailedTitle":"Fallo en el env\xedo de la solicitud","formSubmissionFailed":"Por favor, revise su solicitud y env\xedela nuevamente.","merchant_lead_source":{"SLICE_FORM":"com partner page slice form"},"merchant_lead_error":{"SLICE_FORM":"partner slice form submission error"},"formHelperText":"Fill out the quick form below and a Snap representative will contact you."}')
        }
    }
]);