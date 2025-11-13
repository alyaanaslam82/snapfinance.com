! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = Error().stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "66a19559-1e8f-47ca-b062-265036fb03b5", e._sentryDebugIdIdentifier = "sentry-dbid-66a19559-1e8f-47ca-b062-265036fb03b5")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8014], {
        44049: function(e, t, n) {
            "use strict";
            n.d(t, {
                ErrorBoundary: function() {
                    return s
                }
            });
            var a = n(57437),
                r = n(31059),
                l = n(2265);
            class s extends l.Component {
                static getDerivedStateFromError(e) {
                    return {
                        hasError: !0
                    }
                }
                componentDidCatch(e, t) {
                    console.error("Uncaught error:", e, t)
                }
                render() {
                    return this.state.hasError ? this.props.fallback && !r.appConfig.isProduction ? (0, a.jsx)("pre", {
                        children: this.props.fallback
                    }) : null : this.props.children
                }
                constructor(...e) {
                    super(...e), this.state = {
                        hasError: !1
                    }
                }
            }
        },
        97352: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                SnapComponentRenderer: function() {
                    return h
                },
                SnapRendererFactory: function() {
                    return u
                }
            });
            var a = n(57437);
            n(2265);
            var r = n(12535),
                l = n(3321);
            let s = e => {
                let {
                    components: t
                } = e;
                return (0, a.jsx)(r.p, {
                    slices: t,
                    components: l.wx
                })
            };
            var i = n(35084),
                o = n(44049);
            let d = e => {
                let {
                    components: t
                } = e;
                return Array.isArray(t) ? (0, a.jsx)(a.Fragment, {
                    children: t.map((e, t) => (0, a.jsx)(o.ErrorBoundary, {
                        fallback: "Error rendering component: ".concat(null == e ? void 0 : e.component),
                        children: (0, a.jsx)(i.Xj, {
                            blok: e
                        }, (null == e ? void 0 : e._uid) || t)
                    }, (null == e ? void 0 : e._uid) || t))
                }) : t && "object" == typeof t ? (0, a.jsx)(o.ErrorBoundary, {
                    fallback: "Error rendering components object",
                    children: (0, a.jsx)(i.Xj, {
                        blok: t
                    })
                }) : null
            };
            var c = n(93541);
            let u = () => "storyblok" === (0, c.NZ)() ? d : s,
                h = e => {
                    let t = u();
                    return (0, a.jsx)(t, { ...e
                    })
                }
        },
        82080: function(e, t, n) {
            "use strict";
            n.d(t, {
                Faq: function() {
                    return T
                }
            });
            var a = n(57437),
                r = n(31354),
                l = n(9772),
                s = n.n(l),
                i = n(77183),
                o = n(18087),
                d = n(27308),
                c = n(2265),
                u = n(29637),
                h = n(71479),
                p = n(34990),
                m = n(78498),
                x = n(9569),
                g = n.n(x),
                f = n(48024),
                v = n(41728),
                b = n(23983),
                j = n(74573);
            let y = (0, f.ZP)(v.Z)(e => {
                    let {
                        theme: t
                    } = e;
                    return {
                        "& .MuiFormLabel-root": {
                            top: "0px !important",
                            backgroundColor: j.colors.SnapWhite
                        },
                        "& .MuiOutlinedInput-notchedOutline, & .MuiOutlinedInput-notchedOutline:hover": {
                            borderColor: j.colors.SnapNeutral200,
                            borderRadius: "8px !important",
                            borderStyle: "solid",
                            borderWidth: "1px !important"
                        },
                        "& .MuiInputBase-root, & .MuiInputBase-root:hover": {
                            backgroundColor: j.colors.SnapWhite
                        },
                        "& .MuiListItem-root": {
                            flexWrap: "wrap"
                        },
                        "& .MuiAutocomplete-option.Mui-focused": {
                            backgroundColor: j.colors.SnapWhite
                        }
                    }
                }),
                _ = (0, f.ZP)(b.Z)(e => {
                    let {
                        theme: t
                    } = e;
                    return {
                        "& .MuiInputBase-root": {
                            backgroundColor: j.colors.SnapWhite
                        },
                        "& .MuiInputBase-input, & .MuiInputBase-input:hover": {
                            backgroundColor: j.colors.SnapWhite
                        },
                        "& .MuiInputBase-input.MuiOutlinedInput-input": {
                            padding: "16px !important",
                            height: "auto !important"
                        },
                        "& .MuiOutlinedInput-notchedOutline": {
                            top: "0px !important"
                        },
                        "& .MuiInputLabel-outlined": {
                            transition: t.transitions.create(["color", "transform", "opacity", "left"], {
                                duration: t.transitions.duration.shorter,
                                easing: t.transitions.easing.easeOut
                            })
                        },
                        "& .MuiInputLabel-root": {
                            color: j.colors.SnapNeutral500
                        }
                    }
                });
            var w = n(52326),
                S = n(60335),
                C = n(77699),
                N = n(17406),
                k = n(86972),
                q = n(93541),
                I = n(73741);
            let D = e => (0, a.jsx)(p.Z, { ...e,
                className: "max-h-60 overflow-y-auto"
            });

            function M(e) {
                let {
                    className: t,
                    placeholder: n,
                    faqData: r,
                    setIsSearchEnabled: l
                } = e, i = (0, o.useTranslations)(), d = (0, c.useRef)(null), p = (0, c.useRef)(!1), x = (0, c.useRef)(!1), {
                    suggestions: f,
                    suggestionsLoading: v,
                    setInputValue: b,
                    inputValue: j
                } = function(e, t) {
                    let [n, a] = (0, c.useState)(!1), [r, l] = (0, c.useState)(""), [s, i] = (0, c.useState)(null), o = (0, u.Nr)(r, 800), d = (0, c.useCallback)(async t => {
                        try {
                            var n;
                            let r;
                            return a(!0), (null == e ? void 0 : null === (n = e.faq) || void 0 === n ? void 0 : n.length) > 0 && (r = (0, h._)(e, t)), i(r), a(!1), r
                        } catch (e) {
                            return console.log("error", e), a(!1), null
                        }
                    }, [e]);
                    return (0, c.useEffect)(() => {
                        0 === r.length && i([])
                    }, [r, o]), (0, c.useEffect)(() => {
                        if (null == t ? void 0 : t.current) {
                            t.current = !1;
                            return
                        }
                        let e = async e => {
                            e.includes(",") || await d(e)
                        };
                        o && e(o)
                    }, [o, d]), {
                        suggestions: null != s ? s : [],
                        suggestionsLoading: n,
                        setInputValue: l,
                        inputValue: r
                    }
                }(r, p), M = (0, c.useCallback)(e => {
                    e || d.current.blur()
                }, []), [B, H] = (0, c.useState)(!1), [L, Z] = (0, I.v1)("search", I.Oi), T = (0, c.useMemo)(() => ((null == r ? void 0 : r.faq) || []).filter(e => {
                    var t;
                    return null === (t = q.W1.asLink(null == e ? void 0 : e.faqCategory)) || void 0 === t ? void 0 : t.includes("most-popular")
                }), [r]);
                return (0, c.useEffect)(() => {
                    if (x.current) {
                        x.current = !1;
                        return
                    }
                    H(j.length > 3)
                }, [j]), (0, a.jsx)("div", {
                    children: (0, a.jsx)("form", {
                        className: s()(g().form, t),
                        onSubmit: e => e.preventDefault(),
                        children: (0, a.jsx)(y, {
                            "data-testid": "faq-searchbox",
                            inputValue: j,
                            getOptionLabel: e => q.W1.asText(e.question),
                            isOptionEqualToValue: (e, t) => e.slug === t.slug,
                            options: j.length > 3 && (null == f ? void 0 : f.length) > 0 ? f : T,
                            groupBy: e => j.length > 3 && (null == f ? void 0 : f.length) > 0 ? "" : (null == T ? void 0 : T.length) > 0 ? "Popular Questions" : "",
                            filterOptions: e => e,
                            autoComplete: !0,
                            includeInputInList: !0,
                            open: B,
                            onOpen: () => {
                                H(!0)
                            },
                            onClose: () => H(!1),
                            onKeyDown: e => {
                                13 === e.which && d.current.value.length > 3 && (b(d.current.value), Z(d.current.value), l(!0), d.current && d.current.blur())
                            },
                            onInputChange: (e, t, n) => {
                                t || "input" !== n || (b(""), Z(null), l(!1), H(!1))
                            },
                            PaperComponent: D,
                            ListboxProps: {
                                className: "max-h-none overflow-visible"
                            },
                            className: s()(g().searchInput),
                            freeSolo: v,
                            noOptionsText: j.length > 3 && 0 === f.length && (0, a.jsxs)("div", {
                                className: "text-center p-0 m-0",
                                children: [(0, a.jsx)("b", {
                                    className: "mb-1",
                                    children: i("shared.blog_input_no_results")
                                }), (0, a.jsx)("p", {
                                    children: i("shared.blog_input_no_options_footer")
                                })]
                            }),
                            renderGroup: e => (null == f ? void 0 : f.length) === 0 && T.length > 0 ? (0, a.jsxs)("div", {
                                children: [(0, a.jsx)("div", {
                                    className: "px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50",
                                    children: i("faq.popular_title")
                                }), e.children]
                            }, e.key) : (0, a.jsx)("div", {
                                children: e.children
                            }, e.key),
                            renderOption: (t, n, r) => {
                                var s;
                                let {
                                    index: i
                                } = r, o = n.item || n, u = q.W1.asText(o.question), h = [];
                                if (n.matches) {
                                    let e = n.matches.find(e => "question" === e.key);
                                    e && (h = e.indices)
                                }
                                let g = [{
                                    text: u,
                                    highlight: !1
                                }];
                                if (!(null === (s = n.matches) || void 0 === s ? void 0 : s.length) && j.length > 0)
                                    for (let e of [j.trim(), ...(0, k.Z)(j)].filter((e, t, n) => e && n.indexOf(e) === t)) {
                                        let t = [];
                                        for (let n of g)
                                            if (n.highlight) t.push(n);
                                            else {
                                                let a;
                                                let r = RegExp("(".concat(e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), ")"), "gi"),
                                                    l = 0;
                                                for (; null !== (a = r.exec(n.text));) a.index > l && t.push({
                                                    text: n.text.slice(l, a.index),
                                                    highlight: !1
                                                }), t.push({
                                                    text: a[0],
                                                    highlight: !0
                                                }), l = a.index + a[0].length;
                                                l < n.text.length && t.push({
                                                    text: n.text.slice(l),
                                                    highlight: !1
                                                })
                                            }
                                        g = t
                                    }
                                return (0, c.createElement)(m.ZP, { ...t,
                                    onClick: () => {
                                        let t = q.W1.asText(o.question);
                                        M(t), p.current = !0, x.current = !0, b(t), Z(t), l(!0), H(!1), d.current && d.current.blur(), e.onFaqSelected && e.onFaqSelected(o)
                                    },
                                    key: i,
                                    sx: {
                                        "&": {
                                            backgroundColor: "transparent"
                                        }
                                    },
                                    className: "h-12 min-h-0 flex items-center"
                                }, (0, a.jsx)("span", {
                                    className: "w-full truncate whitespace-nowrap overflow-hidden",
                                    children: h.length > 0 ? function(e, t) {
                                        if (!t || 0 === t.length) return e;
                                        let n = [],
                                            r = 0;
                                        return t.forEach((t, l) => {
                                            let [s, i] = t;
                                            r < s && n.push((0, a.jsx)("span", {
                                                children: e.slice(r, s)
                                            }, l + "-n")), n.push((0, a.jsx)("span", {
                                                className: "bg-SnapLightSuccess text-SnapGrey500",
                                                children: e.slice(s, i + 1)
                                            }, l)), r = i + 1
                                        }), r < e.length && n.push((0, a.jsx)("span", {
                                            children: e.slice(r)
                                        }, "last")), n
                                    }(u, h) : g.map((e, t) => (0, a.jsx)("span", {
                                        className: e.highlight && "bg-SnapLightSuccess text-SnapGrey500",
                                        children: e.text
                                    }, t))
                                }))
                            },
                            renderInput: t => (0, a.jsx)("div", {
                                className: "w-full [&>div]:rounded-lg [&>div]:smallBodyRegularL_mktg",
                                children: (0, a.jsx)(_, { ...t,
                                    placeholder: n,
                                    variant: "outlined",
                                    fullWidth: !0,
                                    inputRef: d,
                                    InputProps: { ...null == t ? void 0 : t.InputProps,
                                        startAdornment: (0, a.jsx)(w.Z, {
                                            position: "start",
                                            children: (0, a.jsx)(S.Z, {
                                                children: (0, a.jsx)(C.Z, {})
                                            })
                                        }),
                                        endAdornment: !!j && (0, a.jsx)(w.Z, {
                                            position: "end",
                                            children: (0, a.jsx)(S.Z, {
                                                "aria-label": "Clear input",
                                                onClick: () => {
                                                    b(""), H(!1), L && (Z(null), l(!1)), e.onClearSelected && e.onClearSelected()
                                                },
                                                children: (0, a.jsx)(N.Z, {})
                                            })
                                        })
                                    },
                                    onChange: e => {
                                        b(e.target.value)
                                    }
                                })
                            })
                        })
                    })
                })
            }

            function B(e) {
                let {
                    items: t,
                    currentPath: n
                } = e, r = (0, i.tv)(), l = e => {
                    e !== n && r.push(e)
                };
                return (0, a.jsx)("div", {
                    className: "mb-8 border border-SnapNeutral200 p-2 rounded-lg",
                    "data-testid": "help-type-toggle",
                    children: t.map((e, t) => (0, a.jsx)("button", {
                        onClick: () => l(e.path),
                        type: "button",
                        className: s()("min-w-[150px] lg:px-4 px-2 py-2 rounded-md smallBodyRegularM_mktg text-SnapNeutral500 w-1/2 lg:w-fit", {
                            "bg-SnapNeutral text-white": n.includes(e.path)
                        }),
                        "data-testid": "help-type-toggle-tab-".concat(t),
                        children: (0, a.jsx)("div", {
                            className: "flex justify-center items-center",
                            children: (0, a.jsx)("span", {
                                children: e.label
                            })
                        })
                    }, t))
                })
            }

            function H(e) {
                let {
                    faqData: t,
                    faqPageType: n,
                    currentPath: r,
                    heroTitle: l,
                    heroSearchPlaceholder: i,
                    heroDescription: c,
                    enableSearchBar: u,
                    setIsSearchEnabled: h,
                    onFaqSelected: p,
                    onClearSelected: m
                } = e, x = (0, o.useTranslations)();
                return (0, a.jsx)("div", {
                    "data-testid": "faq-header",
                    children: (0, a.jsx)("div", {
                        className: s()("snap-container pt-6"),
                        children: (0, a.jsx)("div", {
                            className: "w-full",
                            children: (0, a.jsxs)("div", {
                                "data-testid": "faq-header-title",
                                className: "lg:mb-2 flex flex-col items-center",
                                children: [(0, a.jsx)(B, {
                                    items: [{
                                        label: x("shared.faq.customerHeading"),
                                        path: "/customers-help"
                                    }, {
                                        label: x("shared.faq.merchantPartners"),
                                        path: "/merchants-help"
                                    }],
                                    currentPath: r
                                }), (0, a.jsx)("h1", {
                                    className: "smallHeadlineMediumH1_mktg lg:largeHeadlineRegularH1_mktg text-SnapDarkBlue pb-4 text-center",
                                    children: (0, a.jsx)(d.g1, {
                                        field: l,
                                        type: "text-highlight",
                                        options: {
                                            className: "text-SnapGreen"
                                        }
                                    })
                                }), (0, a.jsx)("div", {
                                    className: "text-center smallBodyRegularM_mktg text-SnapDarkBlue pb-4",
                                    "data-testid": "hero-description",
                                    children: (0, a.jsx)(d.g1, {
                                        field: c,
                                        type: "text-highlight",
                                        options: {
                                            className: "text-SnapGreen"
                                        }
                                    })
                                }), u ? (0, a.jsx)("div", {
                                    className: "mb-3 lg:mb-12 w-full lg:max-w-xl [&>div]:rounded-lg [&>div]:smallBodyRegularL_mktg",
                                    "data-testid": "faq-searchbar",
                                    children: (0, a.jsx)(M, {
                                        placeholder: i,
                                        faqPageType: n,
                                        faqData: t,
                                        setIsSearchEnabled: h,
                                        onFaqSelected: p,
                                        onClearSelected: m
                                    })
                                }) : null]
                            })
                        })
                    })
                })
            }
            var L = n(2669),
                Z = n(16463);

            function T(e) {
                let {
                    data: t,
                    categories: n,
                    categoryWiseData: l
                } = e, [s, i] = (0, c.useState)(null), [o, d] = (0, c.useState)(!1), u = (0, Z.usePathname)(), h = u.includes("customers-help") ? "customers-help" : "merchants-help";
                return (0, a.jsxs)("div", {
                    "data-testid": "detail-container",
                    children: [(0, a.jsx)(H, {
                        faqData: t,
                        faqPageType: h,
                        currentPath: u,
                        heroTitle: null == t ? void 0 : t.heroTitle,
                        heroSearchPlaceholder: null == t ? void 0 : t.heroSearchPlaceholder,
                        heroDescription: null == t ? void 0 : t.hero_description,
                        enableSearchBar: !0,
                        setIsSearchEnabled: d,
                        onFaqSelected: e => {
                            i(e)
                        },
                        onClearSelected: () => i(null)
                    }), !o && (0, a.jsx)("div", {
                        "data-testid": "categories-container",
                        children: (0, a.jsx)(L.RenderIf, {
                            condition: (null == n ? void 0 : n.length) > 0 && (null == l ? void 0 : l.length) > 0,
                            children: (0, a.jsx)(r.WD, {
                                categoryWiseData: l,
                                categories: n
                            })
                        })
                    }), o && (0, a.jsx)(r.sZ, {
                        searchData: t,
                        selectedFaq: s
                    })]
                })
            }
        },
        31354: function(e, t, n) {
            "use strict";
            n.d(t, {
                WD: function() {
                    return b
                },
                M5: function() {
                    return d
                },
                sZ: function() {
                    return _
                }
            });
            var a = n(57437),
                r = n(2669),
                l = n(8941),
                s = n(18087),
                i = n(66648),
                o = n(77183);

            function d() {
                let e = (0, s.useTranslations)(),
                    t = (0, o.tv)(),
                    {
                        show: n,
                        setShow: d
                    } = (0, l.XS)();
                (0, o.jD)();
                let c = () => {
                    d(!1)
                };
                return (0, a.jsx)(r.SnapDialog, {
                    title: "",
                    titleAlignment: "start",
                    dialogContentClasses: "h-[320px]",
                    dialogPaperClasses: "pb-0",
                    hideCloseButton: !1,
                    id: "desktop-help-dialog",
                    "data-testid": "helpDesktopDialog",
                    open: n,
                    centered: !0,
                    onClose: c,
                    PaperProps: {
                        style: {
                            maxWidth: "820px",
                            width: "65%"
                        }
                    },
                    children: (0, a.jsxs)("div", {
                        className: "flex flex-col",
                        children: [(0, a.jsx)("h2", {
                            className: "headingMHeavy md:mt-0 md:mb-6 sm:mt-5 sm:mb-7 text-SnapGrey500",
                            "data-testid": "dialogHeaderText",
                            children: e("shared.faq.headerText")
                        }), (0, a.jsxs)("div", {
                            className: "w-full max-w-4xl flex justify-center",
                            children: [(0, a.jsxs)("div", {
                                "data-testid": "customerHelp",
                                className: "flex-1 bg-white p-4 border border-gray-400 rounded-[8px] text-center cursor-pointer",
                                onClick: () => {
                                    c(), t.push("/customers-help")
                                },
                                children: [(0, a.jsx)("div", {
                                    className: "lg:block self-end mb-4 mt-2 h-[50px]",
                                    children: (0, a.jsx)(i.default, {
                                        src: "/assets/icons/help/snap_customers_icon.svg",
                                        alt: "snap-customers",
                                        width: 56,
                                        height: 40
                                    })
                                }), (0, a.jsx)("h2", {
                                    className: "headingSHeavy mb-3",
                                    children: e("shared.faq.customerHeading")
                                }), (0, a.jsx)("p", {
                                    children: e("shared.faq.customerDesc")
                                })]
                            }), (0, a.jsxs)("div", {
                                "data-testid": "merchantHelp",
                                className: "flex-1 bg-white p-4 border border-gray-400 rounded-[8px] ml-4 text-center cursor-pointer",
                                onClick: () => {
                                    c(), t.push("/merchants-help")
                                },
                                children: [(0, a.jsx)("div", {
                                    className: "lg:block self-end mb-4 h-[50px]",
                                    children: (0, a.jsx)(i.default, {
                                        src: "/assets/icons/help/snap_merchants_icon.svg",
                                        alt: "merchant-partners",
                                        width: 50,
                                        height: 40
                                    })
                                }), (0, a.jsx)("h2", {
                                    className: "headingSHeavy mb-3",
                                    children: e("shared.faq.merchantHeading")
                                }), (0, a.jsx)("p", {
                                    children: e("shared.faq.merchantDesc")
                                })]
                            })]
                        })]
                    })
                })
            }
            var c = n(28125),
                u = n(14595),
                h = n(33578),
                p = n(2265),
                m = n(27308),
                x = n(2409),
                g = n(9772),
                f = n.n(g);
            let v = e => {
                let {
                    categories: t,
                    selectedCategory: n,
                    chooseCategory: r
                } = e, l = (0, s.useTranslations)();
                return (0, a.jsxs)("div", {
                    "data-testid": "categories-container",
                    className: "px-4 md:px-0 my-[48px] md:my-[60px] md:py-[60px] md:text-center md:bg-SnapNeutral50 md:rounded-[40px]",
                    children: [(0, a.jsx)("div", {
                        className: "mb-[24px] md:mb-[52px] smallHeadlineMediumXS_mktg md:largeHeadlineRegularH2_mktg text-SnapDarkBlue",
                        children: l("shared.faq.selectCategory")
                    }), (0, a.jsx)("div", {
                        "data-testid": "categories",
                        className: "md:flex md:justify-center",
                        children: (0, a.jsx)("div", {
                            className: "md:block md:w-[850px] h-auto",
                            children: t.map(e => (0, a.jsxs)("button", {
                                "data-testid": null == e ? void 0 : e.category_name,
                                className: f()("inline-grid grid-cols-[auto_1fr] gap-[10px] md:gap-[12px] rounded-[100px] md:py-[14px] md:px-[28px] sm:py-[12px] sm:px-[20px] mr-[12px] mb-[12px]", n === (null == e ? void 0 : e.category_name) ? "bg-SnapGreen text-SnapWhite" : "bg-SnapNeutral100 text-SnapNeutral950"),
                                onClick: () => r(null == e ? void 0 : e.category_name),
                                children: [n === (null == e ? void 0 : e.category_name) ? (0, a.jsx)(m.Cx, {
                                    image: null == e ? void 0 : e.active_category_icon,
                                    width: 24,
                                    height: 24
                                }) : (0, a.jsx)(m.Cx, {
                                    image: null == e ? void 0 : e.category_icon,
                                    width: 24,
                                    height: 24
                                }), null == e ? void 0 : e.category_name]
                            }, null == e ? void 0 : e.category_name))
                        })
                    })]
                })
            };

            function b(e) {
                var t;
                let {
                    categoryWiseData: n,
                    categories: l
                } = e, [i, o] = (0, p.useState)(null === (t = l[0]) || void 0 === t ? void 0 : t.category_name), [d, g] = (0, p.useState)([]);
                (0, s.useTranslations)();
                let f = (0, p.useRef)({}),
                    b = e => {
                        g([]), i !== e ? (o(e), setTimeout(() => {
                            var t;
                            let n = null === (t = f.current[e]) || void 0 === t ? void 0 : t.current;
                            if (n) {
                                let e = n.getBoundingClientRect().top + window.scrollY;
                                window.scrollTo({
                                    top: e - window.innerHeight / 5,
                                    behavior: "smooth"
                                })
                            }
                        }, 300)) : o("")
                    },
                    j = e => {
                        if (d.includes(e)) {
                            g(d.filter(t => t !== e));
                            return
                        }
                        g([...d, e])
                    },
                    y = (e, t) => d.includes(Object.keys(e)[0] + t),
                    _ = e => l.find(t => (null == t ? void 0 : t.category_name) === e),
                    w = e => {
                        let {
                            categoryData: t,
                            category: n
                        } = e;
                        (0, s.useTranslations)();
                        let l = (0, p.useRef)();
                        return (0, p.useEffect)(() => {
                            (null == n ? void 0 : n.category_name) && (f.current[n.category_name] = l)
                        }, [null == n ? void 0 : n.category_name]), (0, a.jsx)("div", {
                            ref: l,
                            className: "snap-container",
                            children: (0, a.jsxs)(r.AccordionDropdown, {
                                "data-testid": (null == n ? void 0 : n.category_name) + "-accordion",
                                elevation: 0,
                                expanded: i === (null == n ? void 0 : n.category_name),
                                className: "border-b-0 bg-inherit py-4 px-0",
                                children: [(0, a.jsx)(r.AccordionSummaryDropdown, {
                                    onClick: () => b(null == n ? void 0 : n.category_name),
                                    expandIcon: (0, a.jsx)(c.Z, {
                                        className: "text-SnapNeutral950"
                                    }),
                                    children: (0, a.jsxs)("div", {
                                        className: "flex items-center gap-[12px] ",
                                        children: [m.W1.isFilled.image(null == n ? void 0 : n.category_icon) && (0, a.jsx)(m.Cx, {
                                            image: n.category_icon,
                                            width: 32,
                                            height: 32
                                        }), (0, a.jsx)("h3", {
                                            className: "text-SnapDarkBlue !smallHeadlineRegularH3_mktg !md:smallHeadlineRegularH2_mktg",
                                            children: null == n ? void 0 : n.category_name
                                        })]
                                    })
                                }), (0, a.jsx)(h.Z, {
                                    className: "!px-0",
                                    children: Object.values(t).length > 0 && Object.values(t)[0].map((e, l) => (0, a.jsxs)("div", {
                                        className: "bg-",
                                        children: [(0, a.jsx)(u.Z, {
                                            className: "my-2 md:my-4 h-1 text-SnapGrey400"
                                        }), (0, a.jsxs)(r.AccordionDropdown, {
                                            elevation: 0,
                                            expanded: y(t, l),
                                            className: "bg-inherit",
                                            children: [(0, a.jsx)(r.AccordionSummaryDropdown, {
                                                onClick: e => {
                                                    e.stopPropagation(), j((null == n ? void 0 : n.category_name) + l)
                                                },
                                                expandIcon: (0, a.jsx)(x.Z, {
                                                    className: "text-SnapGreen"
                                                }),
                                                "aria-controls": "question-header",
                                                "data-testid": "accordion-question",
                                                children: (0, a.jsx)("h4", {
                                                    className: "text-SnapDarkBlue largeSubtitleMediumL_mktg !md:largeHeadlineMediumH6_mktg mr-[12px]",
                                                    children: e.question
                                                })
                                            }), (0, a.jsx)(h.Z, {
                                                "data-testid": "accordion-answer",
                                                className: "mt-[16px] p-[40px] bg-SnapNeutral50 rounded-[40px]",
                                                children: (0, a.jsx)(m.g1, {
                                                    field: e.answer,
                                                    type: "rich-text"
                                                })
                                            })]
                                        }, (null == n ? void 0 : n.category_name) + l)]
                                    }, l))
                                })]
                            }, null == n ? void 0 : n.category_name)
                        })
                    };
                return (0, a.jsxs)("div", {
                    "data-testid": "category-container",
                    className: "h-fit",
                    children: [(0, a.jsx)(v, {
                        categories: l,
                        selectedCategory: i,
                        chooseCategory: b
                    }), (0, a.jsx)("div", {
                        "data-testid": "categories-accordions",
                        children: n.map((e, t) => (0, a.jsx)("div", {
                            className: "bg-SnapWhite",
                            children: (0, a.jsx)(w, {
                                categoryData: e,
                                category: _(Object.keys(e)[0])
                            })
                        }, t))
                    })]
                })
            }
            var j = n(16463),
                y = n(71479);
            let _ = e => {
                var t;
                let {
                    searchData: n,
                    selectedFaq: l
                } = e, i = (0, s.useTranslations)(), o = !(0, r.useHandHeld)(), [d, c] = (0, p.useState)([]), [g, f] = (0, p.useState)({}), v = (0, j.useSearchParams)(), b = null == v ? void 0 : v.get("search"), _ = (0, p.useMemo)(() => ((null == n ? void 0 : n.faq) || []).filter(e => {
                    var t;
                    return (null == e ? void 0 : null === (t = e.faqCategory) || void 0 === t ? void 0 : t.uid) === "most-popular"
                }), [n]);
                (0, p.useEffect)(() => {
                    if (l) c([l]);
                    else if ((null == b ? void 0 : b.length) > 0) {
                        let e = (0, y._)(n, b);
                        e.length > 0 ? c(e) : c(_)
                    } else c(_)
                }, [n, b, l, _]);
                let w = e => {
                    f(t => ({ ...t,
                        [e]: !g[e]
                    }))
                };
                return (0, p.useLayoutEffect)(() => {
                    d.length > 0 && f(d.reduce((e, t, n) => (e[n] = o, e), {}))
                }, [d, o]), (0, a.jsx)(r.RenderIf, {
                    condition: (null === (t = Object.keys(g)) || void 0 === t ? void 0 : t.length) > 0,
                    children: (0, a.jsxs)("div", {
                        "data-testid": "search-results-section",
                        className: "snap-container mt-[20px] mb-[48px] md:mb-[108px]",
                        children: [(0, a.jsxs)("div", {
                            "data-testid": "serach-results-header",
                            className: "smallBodyMediumM_mktg text-SnapDarkBlue mb-[24px]",
                            children: [i("shared.faq.serach-results-header"), b]
                        }), (0, a.jsxs)("div", {
                            "data-testid": "serach-results",
                            children: [d.length > 0 && d.map((e, t) => (0, a.jsxs)("div", {
                                children: [(0, a.jsx)(u.Z, {
                                    className: "h-1 text-SnapNeutral200"
                                }), (0, a.jsxs)(r.AccordionDropdown, {
                                    elevation: 0,
                                    expanded: g[t],
                                    className: "py-[24px]",
                                    children: [(0, a.jsx)(r.AccordionSummaryDropdown, {
                                        expandIcon: (0, a.jsx)(x.Z, {
                                            className: "text-SnapGreen"
                                        }),
                                        "aria-controls": "question-header",
                                        "data-testid": "accordion-question",
                                        onClick: e => {
                                            e.stopPropagation(), w(t)
                                        },
                                        children: (0, a.jsx)("h4", {
                                            className: "text-SnapDarkBlue largeSubtitleMediumL_mktg md:largeHeadlineMediumH6_mktg mr-[12px]",
                                            children: (0, a.jsx)(m.g1, {
                                                field: e.question || e.item.question
                                            })
                                        })
                                    }), (0, a.jsx)(h.Z, {
                                        "data-testid": "accordion-answer",
                                        className: "mt-[16px] p-[40px] bg-SnapNeutral50 rounded-[40px]",
                                        children: (0, a.jsx)(m.g1, {
                                            field: e.answer || e.item.answer
                                        })
                                    })]
                                })]
                            }, t)), (0, a.jsx)(u.Z, {
                                className: "h-1 text-SnapNeutral200"
                            })]
                        })]
                    })
                })
            }
        },
        71479: function(e, t, n) {
            "use strict";
            n.d(t, {
                _: function() {
                    return s
                }
            });
            var a = n(86578),
                r = n(86972),
                l = n(93541);

            function s(e, t) {
                var n, s, i, o;
                if (!(null == e ? void 0 : null === (n = e.faq) || void 0 === n ? void 0 : n.length) || !t) return [];
                let d = (null == e ? void 0 : null === (s = e.search_keywords) || void 0 === s ? void 0 : s.split(",").map(e => e.trim().toLowerCase())) || [],
                    c = t.trim().toLowerCase(),
                    u = (0, r.Z)(t),
                    h = e.faq,
                    p = [],
                    m = new Set;
                for (let e of h) {
                    let t = (null === (i = l.W1.asText(null == e ? void 0 : e.question)) || void 0 === i ? void 0 : i.toLowerCase()) || "",
                        n = (null === (o = l.W1.asText(null == e ? void 0 : e.answer)) || void 0 === o ? void 0 : o.toLowerCase()) || "",
                        a = 0;
                    (t.includes(c) || n.includes(c)) && (a += 100), (null == d ? void 0 : d.length) > 0 && (null == d ? void 0 : d.includes(c)) && (t.includes(c) || n.includes(c)) && (a += 80), (null == u ? void 0 : u.length) > 0 && (null == u ? void 0 : u.every(e => t.includes(e.toLowerCase()) || n.includes(e.toLowerCase()))) && (a += 50), (null == u ? void 0 : u.length) > 0 && (null == u ? void 0 : u.some(e => t.includes(e.toLowerCase()) || n.includes(e.toLowerCase()))) && (a += 20), a > 0 && !m.has(t) && (p.push({
                        faq: e,
                        score: a
                    }), m.add(t))
                }
                if ((null == p ? void 0 : p.length) === 0 && (null == u ? void 0 : u.length) > 0)
                    for (let e of new a.Z(h, {
                            keys: [{
                                name: "question",
                                getFn: e => l.W1.asText(e.question) || ""
                            }, {
                                name: "answer",
                                getFn: e => l.W1.asText(e.answer) || ""
                            }],
                            threshold: .4,
                            ignoreLocation: !0,
                            minMatchCharLength: 3,
                            includeMatches: !0,
                            useExtendedSearch: !1
                        }).search(c)) {
                        let t = e.item,
                            n = l.W1.asText(t.question) || "";
                        l.W1.asText(t.answer), m.has(n) || (p.push({
                            faq: t,
                            score: 10,
                            matches: e.matches || []
                        }), m.add(n))
                    }
                return null == p || p.sort((e, t) => t.score - e.score), (null == p ? void 0 : p.map(e => ({ ...e.faq,
                    matches: e.matches || []
                }))) || []
            }
        },
        86972: function(e, t, n) {
            "use strict";
            n.d(t, {
                Z: function() {
                    return r
                }
            });
            let a = ["i", "want", "to", "a", "the", "is", "and", "or", "of", "in", "on", "for", "with", "at", "by", "an", "be", "this", "that", "it", "as", "are", "was", "were", "so", "if", "but", "from", "not", "have", "has", "had", "do", "does", "did", "will", "would", "can", "could", "should", "may", "might", "must", "we", "you", "he", "she", "they", "them", "his", "her", "their", "our", "us", "me", "my", "your", "yours", "ours", "him", "who", "whom", "which", "what", "when", "where", "why", "how", "here"];

            function r(e) {
                let t = e.toLowerCase().split(/\W+/).filter(e => (null == e ? void 0 : e.length) >= 3 && !a.includes(e));
                return 0 === t.length && (t = e.toLowerCase().split(/\W+/).filter(e => e.length >= 3)), t
            }
        },
        8941: function(e, t, n) {
            "use strict";
            n.d(t, {
                Fy: function() {
                    return o
                },
                XS: function() {
                    return i
                }
            });
            var a = n(57437),
                r = n(2265);
            let l = (0, r.createContext)([!1, () => {}]),
                s = e => {
                    let {
                        children: t
                    } = e, [n, s] = (0, r.useState)(!1);
                    return (0, a.jsx)(l.Provider, {
                        value: [n, s],
                        children: t
                    })
                },
                i = () => {
                    let [e, t] = (0, r.useContext)(l);
                    return {
                        show: e,
                        setShow: t
                    }
                },
                o = e => {
                    let {
                        children: t
                    } = e;
                    return (0, a.jsx)(s, {
                        children: t
                    })
                }
        },
        9569: function(e) {
            e.exports = {
                form: "faq-search-input_form___8AUd",
                autoCompleteContainer: "faq-search-input_autoCompleteContainer__Hb5kY",
                autoCompleteContainerIsCollapsable: "faq-search-input_autoCompleteContainerIsCollapsable__zQmqF",
                autoCompleteContainerCollapsed: "faq-search-input_autoCompleteContainerCollapsed__b_bKy",
                searchIcon: "faq-search-input_searchIcon__fITtM",
                searchInput: "faq-search-input_searchInput__6YVno",
                triggerButton: "faq-search-input_triggerButton___yX8K",
                expandedIcon: "faq-search-input_expandedIcon__OnoDU",
                adornmentButton: "faq-search-input_adornmentButton__g2brG",
                submitButton: "faq-search-input_submitButton__Q1uG5"
            }
        }
    }
]);