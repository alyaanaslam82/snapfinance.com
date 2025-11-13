! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            n = Error().stack;
        n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3d8445a1-4861-4a55-afe3-b573aca03503", e._sentryDebugIdIdentifier = "sentry-dbid-3d8445a1-4861-4a55-afe3-b573aca03503")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5455], {
        65455: function(e, n, t) {
            "use strict";
            t.r(n), t.d(n, {
                Shell: function() {
                    return eT
                }
            });
            var a = t(57437),
                s = t(2265),
                i = t(53738),
                l = t(50360),
                o = t(29637),
                r = t(9772),
                c = t.n(r),
                d = t(77183),
                p = t(71141),
                u = t(31059);
            let m = [{
                testId: "how-it-works-nav-option",
                navLinkName: "how_it_works_nav_option",
                path: "/how-it-works",
                newTab: !1,
                isCustomerLink: !0,
                showPopup: !1
            }, {
                testId: "find-a-store-nav-option",
                navLinkName: "find_a_store_nav_option",
                path: "/find-stores",
                newTab: !1,
                isCustomerLink: !0,
                showPopup: !1
            }, {
                testId: "business-nav-option",
                navLinkName: "business_nav_option",
                path: "/partner",
                newTab: !1,
                isCustomerLink: !1,
                showPopup: !1
            }, {
                testId: "help-nav-option",
                navLinkName: "help_nav_option",
                path: u.appConfig.enableNewFaqs ? "/faq" : "".concat(u.appConfig.supportDomainUrl),
                newTab: !1,
                isCustomerLink: !1,
                showPopup: !0,
                subLinks: [{
                    navLinkName: "- Customers",
                    path: "/customers-help"
                }, {
                    navLinkName: "- Merchant Partners",
                    path: "/merchants-help"
                }]
            }];
            var h = t(96610),
                x = t(83345),
                v = t(27316),
                f = t(37040),
                g = t(34990),
                j = t(16557),
                b = t(2669),
                _ = t(18087),
                k = t(48024),
                y = t(42748);
            let N = (0, k.ZP)(y.Z)(e => {
                let {
                    theme: n
                } = e;
                return {
                    outline: "none"
                }
            });

            function w(e) {
                let {
                    className: n
                } = e;
                return (0, a.jsx)("svg", {
                    width: "24",
                    height: "8",
                    viewBox: "0 0 24 8",
                    fill: "none",
                    className: n,
                    xmlns: "http://www.w3.org/2000/svg",
                    "data-testid": "login-arrow-slider",
                    children: (0, a.jsx)("path", {
                        d: "M11.4453 0.369801C11.7812 0.145868 12.2188 0.145868 12.5547 0.369801L24 8L-6.99382e-07 8L11.4453 0.369801Z",
                        fill: "white"
                    })
                })
            }
            var C = t(32679),
                S = t(2363),
                L = t.n(S),
                I = function(e) {
                    let {
                        headingName: n,
                        borderPosition: t
                    } = e, s = (0, _.useTranslations)();
                    return (0, a.jsxs)("div", {
                        className: c()(L().container, "flex", {
                            [L()[t]]: t
                        }),
                        children: [(0, a.jsx)("h4", {
                            className: L().header,
                            children: s("shared.".concat(n))
                        }), (0, a.jsx)("div", {
                            className: L().arrowIcon,
                            children: (0, a.jsx)(C.Z, {})
                        })]
                    })
                },
                E = t(93279),
                B = t.n(E),
                F = function() {
                    let e = (0, _.useTranslations)(),
                        [n, t] = (0, s.useState)(!1),
                        i = (0, s.useRef)(null),
                        {
                            tracking: l
                        } = (0, p.E)(),
                        o = e => {
                            ("Escape" === e.key || "Tab" === e.key) && (e.preventDefault(), t(!1))
                        };
                    return (0, a.jsxs)("div", {
                        "data-testid": "login-nav-div",
                        onMouseOver: () => {
                            t(!0)
                        },
                        onMouseLeave: () => {
                            t(!1)
                        },
                        className: "py-1 px-4",
                        children: [(0, a.jsxs)(b.Button, {
                            "data-testid": "login-button",
                            variant: "secondary",
                            size: "compact",
                            className: c()("flex secondaryHeavyFont border-none ml-[8px] py-1 px-3 text-SnapDarkBlue hover:text-SnapGreen hover:bg-SnapWhite", {
                                "text-SnapGreen": n
                            }),
                            ref: i,
                            "aria-controls": n ? "login" : void 0,
                            "aria-haspopup": "true",
                            onClick: () => t(!n),
                            children: [e("shared.log_in"), (0, a.jsx)("span", {
                                className: "ml-1",
                                children: n ? (0, a.jsx)(h.Z, {
                                    fontSize: "small"
                                }) : (0, a.jsx)(x.Z, {
                                    fontSize: "small"
                                })
                            })]
                        }), n && (0, a.jsx)(w, {
                            className: B().loginArrowSlider
                        }), (0, a.jsx)(v.Z, {
                            open: n,
                            anchorEl: i.current,
                            placement: "bottom-end",
                            className: B().popperContainer,
                            transition: !0,
                            children: e => {
                                let {
                                    TransitionProps: s
                                } = e;
                                return (0, a.jsx)(f.Z, { ...s,
                                    style: {
                                        transformOrigin: "center top"
                                    },
                                    children: (0, a.jsx)(g.Z, {
                                        children: (0, a.jsxs)(N, {
                                            "data-testid": "dropdown-login",
                                            autoFocusItem: n,
                                            id: "login",
                                            onKeyDown: o,
                                            className: "pb-0 pt-0 min-2-[240px]",
                                            autoFocus: !0,
                                            children: [(0, a.jsx)(j.Z, {
                                                "data-testid": "customer-login-option",
                                                onClick: () => {
                                                    t(!1), null == l || l.logClickEvent({
                                                        click_type: "dropdown",
                                                        placement: "top navigation",
                                                        click_value: "customer login"
                                                    }), window.location.href = u.appConfig.customerPortalUrl
                                                },
                                                className: "p-0",
                                                children: (0, a.jsx)(I, {
                                                    headingName: "customer_login_header",
                                                    borderPosition: "bottom"
                                                })
                                            }), (0, a.jsx)(j.Z, {
                                                "data-testid": "business-login-option",
                                                onClick: () => {
                                                    t(!1), null == l || l.logClickEvent({
                                                        click_type: "dropdown",
                                                        placement: "top navigation",
                                                        click_value: "business login"
                                                    }), window.location.href = u.appConfig.merchantPortalUrl
                                                },
                                                className: "p-0",
                                                children: (0, a.jsx)(I, {
                                                    headingName: "business_login_header"
                                                })
                                            })]
                                        })
                                    })
                                })
                            }
                        })]
                    })
                },
                Z = t(35393),
                T = t.n(Z),
                P = function(e) {
                    let {
                        navLinkName: n,
                        path: t,
                        onMouseOver: i,
                        onMouseLeave: l,
                        isActive: r,
                        testId: u,
                        initActivation: m,
                        newTab: h,
                        onClick: x
                    } = e, v = (0, _.useTranslations)(), f = (0, s.useRef)(), {
                        width: g
                    } = (0, o.w_)(), {
                        tracking: j
                    } = (0, p.E)();
                    return (0, s.useEffect)(() => {
                        r && setTimeout(() => {
                            m(f)
                        }, 500)
                    }, [r, f, m]), (0, s.useEffect)(() => {
                        r && m(f)
                    }, [r, f, m, g]), (0, a.jsx)(d.rU, {
                        href: t,
                        prefetch: !1,
                        target: h ? "_blank" : "_self",
                        "data-testid": u,
                        ref: f,
                        onMouseOver: i,
                        onMouseLeave: l,
                        className: c()(T().navLink, T().secondaryHeavyFont, r ? "pointer-events-none" : null, {
                            [T().active]: r
                        }),
                        onClick: e => {
                            null == j || j.logClickEvent({
                                click_type: "link",
                                placement: "top navigation",
                                click_value: v("shared.".concat(n)).toLowerCase()
                            }), x(e)
                        },
                        children: v("shared.".concat(n))
                    })
                },
                z = t(56021),
                D = t.n(z),
                W = t(16463),
                U = t(41665),
                O = t(48421),
                M = e => {
                    let n = (0, _.useLocale)(),
                        t = (0, d.jD)(),
                        s = (0, W.useSearchParams)(),
                        i = (0, _.useTranslations)(),
                        l = "".concat(t).concat(s.toString() ? "?".concat(s.toString()) : "");
                    return (0, a.jsx)("div", {
                        className: e.className,
                        children: (0, a.jsxs)(d.rU, {
                            href: l,
                            locale: "en-US" === n ? "es-US" : "en-US",
                            children: [(0, a.jsx)(O.Z, {
                                fontSize: "small",
                                className: "text-SnapDarkBlue"
                            }), (0, a.jsx)(U.Z, {
                                className: "text-SnapDarkBlue bodyHeavyFont",
                                component: "button",
                                underline: "hover",
                                children: (0, a.jsx)("span", {
                                    className: "ml-1",
                                    "data-testid": "language-option",
                                    children: i("en-US" === n ? "shared.spanish_short" : "shared.english_short")
                                })
                            })]
                        })
                    })
                },
                R = t(8941),
                q = t(72803),
                H = t(66648),
                A = t(7918),
                G = t(25532);
            let V = () => {
                let e = (0, b.useHandHeld)(),
                    {
                        openDialog: n
                    } = (0, G.R)(),
                    {
                        city: t,
                        state: s
                    } = (0, A.x)();
                return (0, a.jsx)(b.RenderIf, {
                    condition: t && s,
                    children: (0, a.jsx)("div", {
                        className: "ml-3 lg:ml-0",
                        children: (0, a.jsxs)("button", {
                            className: c()("inline-flex items-center gap-1 bg-neutral-50", e ? "rounded-lg p-2" : "rounded-xl py-2 pl-2 pr-3"),
                            onClick: () => n("change-location-dialog"),
                            children: [(0, a.jsx)("span", {
                                children: (0, a.jsx)(H.default, {
                                    src: "/assets/icons/store-locator/address-icon.svg",
                                    alt: "address-icon",
                                    width: 24,
                                    height: 24
                                })
                            }), (0, a.jsxs)("span", {
                                className: "flex items-center w-[80px] sm:w-[120px] text-SnapBlue inter-400 font-inter font-medium text-sm text-left",
                                children: [(0, a.jsx)("span", {
                                    className: "truncate",
                                    children: t
                                }), ",", (0, a.jsx)("span", {
                                    className: "pl-1",
                                    children: s
                                })]
                            })]
                        })
                    })
                })
            };
            var X = t(53387),
                $ = t(27308);
            let J = (e, n) => {
                (0, l.g3)("--desktop-nav-underline-x-offset", "".concat(e, "px")), (0, l.g3)("--desktop-nav-underline-width", "".concat(n, "px"))
            };
            var K = function() {
                    let e = (0, d.jD)() || "",
                        {
                            modernNavBarEnabled: n
                        } = (0, o.rb)(),
                        {
                            scrolled: t
                        } = (0, o.Vz)({
                            enabled: n
                        }),
                        [l, r] = (0, s.useState)(!1),
                        [h, x] = (0, s.useState)(void 0),
                        [v, f] = (0, s.useState)(0),
                        [g, j] = (0, s.useState)(0),
                        [_, k] = (0, s.useState)(0),
                        [y, N] = (0, s.useState)(0),
                        w = -1 === e.indexOf("jobs"),
                        {
                            isPartner: C
                        } = (0, i.Ek)(),
                        {
                            pageSEO: S
                        } = (0, o.M7)(),
                        {
                            show_customer_links: L = !0,
                            button_label: I,
                            action: E,
                            button_url: B
                        } = S,
                        Z = "apply" === E,
                        {
                            tracking: T
                        } = (0, p.E)(),
                        {
                            setShow: z
                        } = (0, R.XS)(),
                        {
                            isEnabled: W
                        } = (0, X._)("language_toggle"),
                        U = "Clean navigation" === S.navigation_bar_type,
                        O = "CTA with text banner" === S.navigation_bar_type,
                        H = !S.navigation_bar_type || "Standard navigation" === S.navigation_bar_type,
                        A = (0, s.useCallback)(e => {
                            var n, t, a, s;
                            r(!1), f(null === (n = e.current) || void 0 === n ? void 0 : n.offsetLeft), k(null === (t = e.current) || void 0 === t ? void 0 : t.offsetWidth), j(null === (a = e.current) || void 0 === a ? void 0 : a.offsetLeft), N(null === (s = e.current) || void 0 === s ? void 0 : s.offsetWidth)
                        }, []),
                        G = L ? m : m.filter(e => !e.isCustomerLink),
                        K = H ? G.map(n => {
                            let t = e.includes(n.path) || "/find-stores" === n.path && e.includes("/online-stores") || "/find-stores" === n.path && e.includes("/states") || "/faq" === n.path && e.includes("/merchants-help") || "/faq" === n.path && e.includes("/customers-help");
                            return (0, a.jsx)(P, {
                                testId: n.testId,
                                navLinkName: n.navLinkName,
                                path: n.path,
                                isActive: t,
                                initActivation: A,
                                newTab: n.newTab,
                                onMouseOver: e => {
                                    r(!0), f(e.target.offsetLeft), k(e.target.offsetWidth), J(v, _)
                                },
                                onMouseLeave: () => {
                                    r(!1), h && (f(g), k(y), J(g, y))
                                },
                                onClick: e => Y(e, n)
                            }, n.navLinkName)
                        }) : null,
                        Q = (0, a.jsxs)("div", {
                            className: "flex items-center",
                            children: [(0, a.jsx)("div", {
                                className: "absolute top-[-9px] left-[-185px]",
                                children: (0, a.jsx)(V, {})
                            }), (0, a.jsx)("div", {
                                className: "secondaryHeavyFont",
                                children: K
                            })]
                        });
                    (0, s.useEffect)(() => {
                        x(G.find(n => e.includes(n.path) || "/find-stores" === n.path && e.includes("/online-stores") || "/faq" === n.path && e.includes("/merchants-help") || "/faq" === n.path && e.includes("/customers-help"))), J(v, _)
                    }, [e, v, _, G]);
                    let Y = (e, n) => {
                            u.appConfig.enableNewFaqs && n.showPopup && (e.preventDefault(), z(!0))
                        },
                        {
                            isStoreLocator: ee
                        } = (0, i.Bz)(),
                        {
                            navButtonLabel: en,
                            navButtonTestId: et
                        } = (0, i.tz)({
                            isApply: Z,
                            isPartner: C,
                            action: E,
                            button_label: I
                        });
                    return (0, a.jsx)("div", {
                        "data-nav-type-id": (null == S ? void 0 : S.navigation_bar_type) || "Standard navigation",
                        className: c()("flex w-full py-[20px] px-[64px] transition duration-700 ease-in-out z-10", {
                            "bg-SnapWhite": !n || t,
                            "justify-center": !U
                        }),
                        children: (0, a.jsxs)("div", {
                            className: "snap-container flex justify-between items-center",
                            children: [(0, a.jsx)(q.$, {
                                size: "lg",
                                onClick: () => null == T ? void 0 : T.logClickEvent({
                                    click_type: "link",
                                    placement: "top navigation",
                                    click_value: "home"
                                })
                            }), O && (0, a.jsx)("a", {
                                className: "text-SnapDarkBlue text-xl font-bold",
                                children: S.navigation_text_banner
                            }), w && (0, a.jsxs)("div", {
                                className: "flex items-center",
                                children: [null != K && (0, a.jsxs)("div", {
                                    children: ["/find-stores" === e || "/find-stores/categories" === e ? (0, a.jsx)("div", {
                                        className: "relative",
                                        children: Q
                                    }) : (0, a.jsx)("div", {
                                        className: "relative secondaryHeavyFont",
                                        children: K
                                    }), (0, a.jsx)("span", {
                                        "data-testid": "nav-underline",
                                        className: c()(D().underline, {
                                            block: l || h
                                        })
                                    })]
                                }), (0, a.jsxs)("div", {
                                    className: "flex items-center gap-2",
                                    children: [(0, a.jsx)(b.RenderIf, {
                                        condition: !e.includes("/info") || E && "none" !== E || $.W1.isFilled.link(B),
                                        children: (0, a.jsx)($.wz, {
                                            "data-testid": et,
                                            label: en || "test",
                                            variant: C ? "secondary" : "primary",
                                            link: B,
                                            actionType: "none" !== E && E ? E : $.W1.isFilled.link(B) ? null : "findStores",
                                            showButton: !ee,
                                            onClick: () => {
                                                null == T || T.logClickEvent({
                                                    click_type: "cta",
                                                    placement: "top navigation",
                                                    click_value: en
                                                })
                                            },
                                            size: "compact"
                                        })
                                    }), H && (0, a.jsx)(F, {}), W && (0, a.jsx)(M, {})]
                                })]
                            })]
                        })
                    })
                },
                Q = t(6760),
                Y = t(19337),
                ee = t(60335),
                en = t(58438),
                et = t(7999),
                ea = t(32184),
                es = t(78498),
                ei = t(47905),
                el = t(85128),
                eo = t.n(el),
                er = function(e) {
                    let {
                        navLinkName: n,
                        path: t,
                        closeAll: s,
                        testId: i,
                        newTab: l,
                        subLinks: o
                    } = e, r = (0, _.useTranslations)(), p = (0, d.jD)();
                    return (0, a.jsx)(es.ZP, {
                        "data-testid": i,
                        onClick: () => {
                            "/faq" !== t && s()
                        },
                        className: c()(eo().listItem, "my-2", "/faq" === t ? "bg-SnapWhite" : eo().navOption, {
                            [eo().active]: "/faq" !== t && p === t
                        }),
                        children: (0, a.jsxs)(ei.Z, {
                            primaryTypographyProps: {
                                variant: "h4"
                            },
                            children: [(0, a.jsx)(d.rU, {
                                href: "/faq" === t ? "" : t,
                                target: l ? "_blank" : "_self",
                                className: eo().anchor,
                                children: r("shared.".concat(n))
                            }), u.appConfig.enableNewFaqs && o && (0, a.jsx)(es.ZP, {
                                className: "[&>*:first-child]: flex flex-col items-start justify-start pl-7 pt-0 bg-SnapWhite",
                                children: o.map(e => (0, a.jsx)(ei.Z, {
                                    className: c()("py-2 w-full border-[#E6E6E6] border-b-1", {
                                        [eo().active]: p === e.path
                                    }),
                                    children: (0, a.jsx)(d.rU, {
                                        href: e.path,
                                        onClick: s,
                                        children: e.navLinkName
                                    })
                                }, e.navLinkName))
                            })]
                        })
                    })
                },
                ec = t(35576),
                ed = t.n(ec),
                ep = function() {
                    let e = (0, _.useTranslations)(),
                        {
                            modernNavBarEnabled: n
                        } = (0, o.rb)(),
                        {
                            scrolled: t
                        } = (0, o.Vz)({
                            enabled: n
                        }),
                        [r, h] = (0, s.useState)(!1),
                        [x, v] = (0, s.useState)(!1),
                        {
                            isPartner: f
                        } = (0, i.Ek)(),
                        {
                            isStoreLocator: g
                        } = (0, i.Bz)(),
                        j = (0, d.jD)() || "",
                        {
                            tracking: k
                        } = (0, p.E)(),
                        {
                            pageSEO: y
                        } = (0, o.M7)(),
                        {
                            show_customer_links: N = !0,
                            button_label: w,
                            action: C,
                            button_url: S
                        } = y,
                        L = "apply" === C,
                        {
                            isEnabled: I
                        } = (0, X._)("language_toggle"),
                        {
                            push: E
                        } = (0, d.tv)();
                    (0, s.useEffect)(() => {
                        let e = r ? "calc(".concat(window.innerHeight, "px - ").concat(72, "px)") : "0px";
                        (0, l.g3)("--mobile-nav-menu-height", e), (0, l.g3)("--mobile-nav-container-height", "".concat(72, "px"))
                    }, [r]);
                    let B = () => {
                            v(!1), h(!1), document.body.classList.remove("mobile-menu-expanded")
                        },
                        F = !y.navigation_bar_type || "Standard navigation" === y.navigation_bar_type,
                        Z = N ? m : m.filter(e => !e.isCustomerLink),
                        T = F ? Z.map(e => (0, a.jsx)(er, {
                            newTab: e.newTab,
                            testId: e.testId,
                            navLinkName: e.navLinkName,
                            path: e.path,
                            closeAll: B,
                            subLinks: e.subLinks
                        }, e.navLinkName)) : null,
                        {
                            navButtonLabel: P,
                            navButtonTestId: z
                        } = (0, i.tz)({
                            isApply: L,
                            isPartner: f,
                            action: C,
                            button_label: w
                        });
                    return (0, a.jsxs)("div", {
                        children: [(0, a.jsxs)("div", {
                            className: c()(ed().navContainer, "flex", {
                                "bg-SnapWhite": !n || t
                            }),
                            children: [(0, a.jsxs)("div", {
                                className: "flex items-center",
                                children: [(0, a.jsx)(q.$, {
                                    onClick: () => {
                                        B(), null == k || k.logClickEvent({
                                            click_type: "link",
                                            placement: "top navigation",
                                            click_value: "home"
                                        })
                                    },
                                    size: "sm"
                                }), ("/find-stores" === j || "/find-stores/categories" === j) && (0, a.jsx)(V, {})]
                            }), (0, a.jsxs)("div", {
                                className: c()("flex gap-2 items-center"),
                                children: [I && (0, a.jsx)(M, {}), (0, a.jsx)(b.RenderIf, {
                                    condition: !j.includes("/info") || C && "none" !== C || $.W1.isFilled.link(S),
                                    children: (0, a.jsx)($.wz, {
                                        label: P,
                                        variant: f ? "secondary" : "primary",
                                        link: S,
                                        actionType: "none" !== C && C ? C : $.W1.isFilled.link(S) ? null : "findStores",
                                        showButton: "CTA with text banner" === y.navigation_bar_type && (0, l.gx)(P) && !g,
                                        onClick: () => {
                                            B(), null == k || k.logClickEvent({
                                                click_type: "cta",
                                                placement: "top navigation",
                                                click_value: P
                                            })
                                        },
                                        size: "compact"
                                    })
                                }), -1 === j.indexOf("jobs") && null != T && (0, a.jsx)(ee.Z, {
                                    "data-testid": "menu-button",
                                    "aria-haspopup": "true",
                                    "aria-label": "menu-button",
                                    "aria-expanded": r,
                                    onClick: () => {
                                        document.body.classList.add("mobile-menu-expanded"), h(!r), v(!1)
                                    },
                                    className: "pr-0",
                                    children: (0, a.jsx)(Q.Z, {
                                        className: ed().mobileButtonColor,
                                        fontSize: "large"
                                    })
                                })]
                            })]
                        }), (0, a.jsxs)(en.ZP, {
                            variant: "persistent",
                            open: r,
                            anchor: "top",
                            classes: {
                                paper: "h-full"
                            },
                            children: [(0, a.jsxs)(et.Z, {
                                className: c()(ed().drawerContainer, "flex"),
                                children: [(0, a.jsx)(q.$, {
                                    "data-testid": "drawerLogo",
                                    onClick: () => B(),
                                    size: "sm"
                                }), (0, a.jsx)(ee.Z, {
                                    "data-testid": "close-button",
                                    "aria-haspopup": "true",
                                    "aria-expanded": r,
                                    onClick: () => {
                                        document.body.classList.remove("mobile-menu-expanded"), h(!r), v(!1)
                                    },
                                    className: "pr-0",
                                    children: (0, a.jsx)(Y.Z, {
                                        className: ed().mobileButtonColor,
                                        fontSize: "large"
                                    })
                                })]
                            }), (0, a.jsx)(ea.Z, {
                                className: "h-full",
                                "data-testid": r ? "menu-visible" : "menu-hidden",
                                children: T
                            }), (0, a.jsxs)("div", {
                                className: c()(ed().footer, "flex", {
                                    "bg-SnapSand": !f,
                                    "bg-SnapGrey100": f
                                }),
                                children: [x ? (0, a.jsxs)("div", {
                                    className: c()("flex", ed().loginContainer),
                                    children: [(0, a.jsx)(b.Button, {
                                        variant: "secondary",
                                        className: "mb-3",
                                        onClick: () => {
                                            B(), window.location.href = u.appConfig.customerPortalUrl
                                        },
                                        "data-testid": "customer-login-button",
                                        children: e("shared.customer_log_in")
                                    }), (0, a.jsx)(b.Button, {
                                        variant: "secondary",
                                        className: "mb-3",
                                        onClick: () => {
                                            B(), window.location.href = u.appConfig.merchantPortalUrl
                                        },
                                        "data-testid": "business-login-button",
                                        children: e("shared.business_log_in")
                                    })]
                                }) : (0, a.jsx)(b.Button, {
                                    onClick: () => v(!0),
                                    "data-testid": "login-button",
                                    variant: "secondary",
                                    children: e("shared.log_in")
                                }), (0, a.jsx)(b.RenderIf, {
                                    condition: !j.includes("/info") || C && "none" !== C || $.W1.isFilled.link(S),
                                    children: (0, a.jsx)($.wz, {
                                        label: P,
                                        variant: f ? "secondary" : "primary",
                                        link: S,
                                        className: c()("mt-3"),
                                        actionType: "none" !== C && C ? C : $.W1.isFilled.link(S) ? null : "findStores",
                                        "data-testid": z,
                                        showButton: !g,
                                        onClick: () => {
                                            B(), null == k || k.logClickEvent({
                                                click_type: "cta",
                                                placement: "top navigation",
                                                click_value: P
                                            })
                                        }
                                    })
                                })]
                            })]
                        })]
                    })
                };

            function eu() {
                return (0, a.jsxs)("div", {
                    children: [(0, a.jsx)("div", {
                        className: "hidden lg:block",
                        children: (0, a.jsx)(K, {})
                    }), (0, a.jsx)("div", {
                        className: "block lg:hidden",
                        children: (0, a.jsx)(ep, {})
                    })]
                })
            }
            var em = t(93939),
                eh = t(31136),
                ex = t(14595),
                ev = function(e) {
                    let {
                        footerNav: n
                    } = e, t = (0, d.jD)(), s = (0, _.useTranslations)();
                    return (0, a.jsxs)("div", {
                        className: "snap-row md:justify-around border-b mb-3",
                        children: [(0, a.jsx)("div", {
                            className: "flex self-center",
                            children: (0, a.jsx)(H.default, {
                                src: "/assets/icons/logo.svg",
                                alt: s("shared.snap_fin_logo"),
                                width: 214,
                                height: 95
                            })
                        }), (0, a.jsx)("div", {
                            className: "w-[1px] flex bg-SnapBlue my-9 mx-11"
                        }), n.map((e, n) => {
                            var s;
                            return (0, a.jsxs)("div", {
                                className: "md:w-auto lg:w-1/6 py-8 px-1",
                                children: [(0, a.jsx)("p", {
                                    className: "bodyHeavyFont text-SnapGrey500",
                                    children: e.category
                                }), (0, a.jsx)("ul", {
                                    className: "list-none pl-0 mb-0",
                                    children: null === (s = e.items) || void 0 === s ? void 0 : s.map((e, n) => (0, a.jsx)("li", {
                                        className: "pb-3",
                                        children: (0, a.jsx)($.MI, {
                                            link: e.item_link,
                                            className: c()("secondaryFont hover:font-bold active:font-bold hover:tracking-normal text-SnapBlue", (0, eh.vq)(t, $.W1.asLink(e.item_link)) ? "secondaryHeavyFont" : null),
                                            children: e.item_label
                                        })
                                    }, n))
                                })]
                            }, n)
                        })]
                    })
                },
                ef = t(28125),
                eg = t(79617),
                ej = t(33578),
                eb = t(80511),
                e_ = function(e) {
                    let {
                        footerNav: n,
                        showNewFooter: t
                    } = e, s = (0, d.jD)(), i = (0, _.useTranslations)();
                    return (0, a.jsxs)(a.Fragment, {
                        children: [(t ? n.filter(e => "Browse Stores" === e.category) : n).map((e, n) => {
                            var i;
                            return (0, a.jsxs)(eg.Z, {
                                elevation: 0,
                                className: "static",
                                children: [(0, a.jsx)(b.AccordionSummaryDropdown, {
                                    expandIcon: (0, a.jsx)(ef.Z, {}),
                                    "aria-controls": "panel".concat(n, "content"),
                                    id: "panel".concat(n, "a-header"),
                                    className: c()("min-h-[48px]", {
                                        "[&>div]:flex-grow-0": t
                                    }),
                                    children: (0, a.jsx)(eb.Z, {
                                        className: "bodyHeavyFont",
                                        children: e.category
                                    })
                                }), null === (i = e.items) || void 0 === i ? void 0 : i.map((e, n) => (0, a.jsx)(ej.Z, {
                                    className: "ml-5",
                                    children: (0, a.jsx)($.MI, {
                                        link: e.item_link,
                                        className: c()("secondaryFont text-SnapBlue", (0, eh.vq)(s, $.W1.asLink(e.item_link)) ? "secondaryHeavyFont" : null),
                                        children: e.item_label
                                    })
                                }, n))]
                            }, n)
                        }), (0, a.jsx)(b.RenderIf, {
                            condition: !t,
                            children: (0, a.jsx)("div", {
                                className: "flex justify-center mt-10 mb-3 border-b pb-6",
                                children: (0, a.jsx)(H.default, {
                                    src: "/assets/icons/logo.svg",
                                    alt: i("shared.snap_fin_logo"),
                                    width: 86,
                                    height: 38
                                })
                            })
                        })]
                    })
                },
                ek = t(52933),
                ey = function(e) {
                    let {
                        layout: n
                    } = e, t = (0, b.useTablet)(), s = (0, d.jD)(), i = (0, W.useSearchParams)(), l = t && "/find-stores" === s && !i.has("industry");
                    if (!n) return null;
                    let {
                        legal_pages: o,
                        copyright: r,
                        category_menu_1: p,
                        category_1_items: u,
                        category_menu_2: m,
                        category_2_items: h,
                        category_menu_3: x,
                        category_3_items: v,
                        category_menu_4: f,
                        category_4_items: g,
                        custom_media_links: j,
                        bottom_text: _
                    } = null == n ? void 0 : n.data, k = [{
                        category: p,
                        items: u
                    }, {
                        category: m,
                        items: h
                    }, {
                        category: f,
                        items: g
                    }, {
                        category: x,
                        items: v
                    }];
                    return (0, a.jsxs)("footer", {
                        id: "footer",
                        className: c()("mt-12", "mb-16", "md:pb-0", "sm:pb-10", "snap-container-no-pad"),
                        children: [(0, a.jsxs)("div", {
                            children: [(0, a.jsx)(b.RenderIf, {
                                condition: l,
                                children: (0, a.jsx)(ex.Z, {
                                    className: "mb-2"
                                })
                            }), (0, a.jsx)(b.RenderIf, {
                                condition: !l,
                                children: t ? (0, a.jsx)(e_, {
                                    footerNav: k
                                }) : (0, a.jsx)(ev, {
                                    footerNav: k
                                })
                            }), (0, a.jsxs)("small", {
                                className: "snap-container flex flex-col items-center lg:flex-row lg:justify-between",
                                children: [(0, a.jsx)("span", {
                                    className: "[&>a]:secondaryHeavyFont grid md:grid-flow-col max-md:grid-cols-2 gap-x-3",
                                    children: o && (null == o ? void 0 : o.map((e, n) => "https:///snapfinance.com/cookie" !== $.W1.asLink(null == e ? void 0 : e.legal_page_link) ? (0, a.jsx)($.MI, {
                                        link: null == e ? void 0 : e.legal_page_link,
                                        className: c()("text-SnapGrey400 hover:underline mb-2", (0, eh.vq)(s, $.W1.asLink(null == e ? void 0 : e.legal_page_link)) ? "underline" : null, "".concat(n % 2 == 0 ? "text-left" : "text-right")),
                                        children: null == e ? void 0 : e.legal_page_name
                                    }, null == e ? void 0 : e.legal_page_name) : (0, a.jsx)("a", {
                                        className: c()("footer-item lb-preferences-center-trigger secondaryHeavyFont text-SnapGrey400 hover:underline cursor-pointer", "".concat(n % 2 == 0 ? "text-left" : "text-right")),
                                        children: null == e ? void 0 : e.legal_page_name
                                    }, null == e ? void 0 : e.legal_page_name)))
                                }), (0, a.jsx)("span", {
                                    className: "secondaryFont text-SnapGrey400 lg:absolute lg:mt-16",
                                    children: r
                                }), (0, a.jsx)(b.RenderIf, {
                                    condition: !l,
                                    children: (0, a.jsx)("span", {
                                        className: "inline-flex pt-[8px]",
                                        children: null == j ? void 0 : j.map((e, n) => $.W1.isFilled.link(null == e ? void 0 : e.media_link) && (0, a.jsx)($.MI, {
                                            link: e.media_link,
                                            className: "px-2",
                                            children: (0, a.jsx)(ek.C, {
                                                image: e.custom_media_icon,
                                                width: 18,
                                                height: 18
                                            })
                                        }, n))
                                    })
                                })]
                            }), (0, a.jsx)(b.RenderIf, {
                                condition: l,
                                children: t ? (0, a.jsx)(e_, {
                                    footerNav: k,
                                    showNewFooter: !0
                                }) : (0, a.jsx)(ev, {
                                    footerNav: k
                                })
                            })]
                        }), _ && (0, a.jsx)("div", {
                            className: "snap-container text-SnapGrey400 [&_.bodyFont]:text-xs [&_.bodyFont]:leading-6 pt-6",
                            children: (0, a.jsx)($.g1, {
                                field: _,
                                type: "legal"
                            })
                        })]
                    })
                },
                eN = t(94401),
                ew = t(57818);
            let eC = (0, ew.default)(() => Promise.all([t.e(8971), t.e(3711)]).then(t.bind(t, 33711)), {
                    loadableGenerated: {
                        webpack: () => [33711]
                    },
                    ssr: !1
                }),
                eS = (0, ew.default)(() => Promise.all([t.e(8971), t.e(5876)]).then(t.bind(t, 35876)), {
                    loadableGenerated: {
                        webpack: () => [35876]
                    },
                    ssr: !1
                });
            var eL = function() {
                    let [e, n] = (0, s.useState)(!1), [t, i] = (0, s.useState)(!1);
                    return (0, s.useEffect)(() => {
                        (async () => {
                            var e, t, a;
                            if (null === (t = navigator) || void 0 === t ? void 0 : null === (e = t.userAgent) || void 0 === e ? void 0 : e.includes("Android")) {
                                let e = [];
                                try {
                                    e = await (null === (a = navigator) || void 0 === a ? void 0 : a.getInstalledRelatedApps())
                                } catch (e) {
                                    console.log(e)
                                }
                                e.length > 0 && n(!0), null === JSON.parse(eN.xg.getItem("installOrOpenPromptClosedByUser")) && (document.body.classList.add("has-mobile-app-install-or-open-prompt"), i(!1))
                            }
                        })()
                    }, []), (0, s.useEffect)(() => {
                        "boolean" != typeof t || t || eN.xg.setItem("installOrOpenPromptClosedByUser", "true")
                    }, [t]), (0, a.jsxs)(a.Fragment, {
                        children: [t && e && (0, a.jsx)(eS, {
                            setEnableMobilePrompt: i
                        }), t && !e && (0, a.jsx)(eC, {
                            setEnableMobilePrompt: i
                        })]
                    })
                },
                eI = t(25566);

            function eE() {
                var e;
                let n = null !== (e = (0, o.ej)("buildBranch")) && void 0 !== e ? e : "NA",
                    t = eI.env.NEXT_PUBLIC_VERSION,
                    s = u.appConfig.enableStatusBar;
                return (0, a.jsx)(b.RenderIf, {
                    condition: s,
                    children: (0, a.jsxs)("div", {
                        className: "w-full bg-SnapBlue text-SnapGrey300 py-2 px-3 text-xs text-center",
                        children: [(0, a.jsx)("span", {
                            className: "font-bold",
                            children: "Debug Info (Displayed Only in Lower Environments):"
                        }), (0, a.jsxs)("span", {
                            children: [" Current Environment: ", "production"]
                        }), (0, a.jsxs)("span", {
                            children: [", Build Version: ", t]
                        }), (0, a.jsxs)("span", {
                            children: [", Build Branch: ", n]
                        }), (0, a.jsxs)("span", {
                            children: [", CMS: ", "storyblok"]
                        })]
                    })
                })
            }
            t(82113);
            var eB = t(5857);
            let eF = () => {
                    try {
                        return (0, a.jsx)(eu, {})
                    } catch (e) {
                        console.log("error in navigation:", e.message)
                    }
                    return null
                },
                eZ = e => {
                    let {
                        layout: n
                    } = e;
                    try {
                        return (0, a.jsx)(ey, {
                            layout: n
                        })
                    } catch (e) {
                        console.log("error in footer:", e.message)
                    }
                    return null
                };

            function eT(e) {
                let {
                    children: n,
                    layout: t,
                    banner: l
                } = e, {
                    height: r,
                    setIsReady: d,
                    ref: p
                } = (0, o.Xz)(), u = (0, i.Gd)();
                (0, s.useEffect)(() => {
                    null == u || u.setHeight(r)
                }, [u, r]);
                let m = (0, s.useRef)();
                return (0, a.jsx)(eB.y, {
                    children: (0, a.jsx)(G.T, {
                        children: (0, a.jsxs)("div", {
                            className: "pt-0 ",
                            ref: m,
                            children: [(0, a.jsx)("div", {
                                className: c()({
                                    "pb-[72px] md:pb-[84px]": !r
                                }),
                                style: {
                                    paddingBottom: r
                                }
                            }), (0, a.jsxs)("div", {
                                "data-testid": "top_nav",
                                ref: p,
                                className: "fixed top-0 w-full z-50",
                                children: [(0, a.jsx)(eE, {}), (0, a.jsx)(em.IV, {
                                    bannerUid: null == l ? void 0 : l.uid,
                                    isReady: d
                                }), (0, a.jsx)(eF, {})]
                            }), n, (0, a.jsx)(eZ, {
                                layout: t
                            }), (0, a.jsx)(eL, {})]
                        })
                    })
                })
            }
        },
        72803: function(e, n, t) {
            "use strict";
            t.d(n, {
                $: function() {
                    return o
                }
            });
            var a = t(57437),
                s = t(66648),
                i = t(77183);
            let l = {
                    lg: {
                        height: 48,
                        width: 108
                    },
                    sm: {
                        height: 36,
                        width: 81
                    }
                },
                o = e => {
                    let {
                        onClick: n,
                        "data-testid": t,
                        size: o = "lg",
                        className: r,
                        inverted: c,
                        href: d,
                        locale: p
                    } = e;
                    return (0, a.jsx)(i.rU, {
                        href: d || "/",
                        locale: p,
                        "data-testid": t || "logo",
                        onClick: n,
                        className: r,
                        children: (0, a.jsx)(s.default, {
                            src: c ? "https://ui-cms-s3.snapfinance.com/OneSnap/icons/svg/logo-inverted.svg" : "https://ui-cms-s3.snapfinance.com/OneSnap/icons/svg/logo.svg",
                            alt: "Snap Finance Logo",
                            height: l[o].height,
                            width: l[o].width,
                            priority: !0,
                            unoptimized: !0
                        })
                    })
                }
        },
        35393: function(e) {
            e.exports = {
                navLink: "desktop-menu-item_navLink__MN59P",
                active: "desktop-menu-item_active__grdi_"
            }
        },
        56021: function(e) {
            e.exports = {
                underline: "desktop_underline__cubJ1"
            }
        },
        2363: function(e) {
            e.exports = {
                container: "login-menu-item_container___Z6ok",
                header: "login-menu-item_header__WSvy8",
                bottom: "login-menu-item_bottom__42bIZ",
                arrowIcon: "login-menu-item_arrowIcon__DTBOx"
            }
        },
        93279: function(e) {
            e.exports = {
                loginArrowSlider: "login_loginArrowSlider__oic6Q",
                popperContainer: "login_popperContainer__W4Vdk"
            }
        },
        85128: function(e) {
            e.exports = {
                listItem: "mobile-menu-item_listItem__Br8Em",
                navOption: "mobile-menu-item_navOption__SxPj1",
                active: "mobile-menu-item_active__355SK",
                anchor: "mobile-menu-item_anchor__C69_i"
            }
        },
        35576: function(e) {
            e.exports = {
                navContainer: "mobile_navContainer__gTYEk",
                drawerContainer: "mobile_drawerContainer__XeGUN",
                footer: "mobile_footer__pxvFE",
                loginContainer: "mobile_loginContainer__3FgyU",
                mobileButtonColor: "mobile_mobileButtonColor__ZDxtE"
            }
        }
    }
]);