! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = Error().stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "ace52288-42ae-40a1-8c98-65333d1516e2", e._sentryDebugIdIdentifier = "sentry-dbid-ace52288-42ae-40a1-8c98-65333d1516e2")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3995], {
        3995: function(e, t, o) {
            "use strict";
            o.d(t, {
                HeroSecondaryInternal: function() {
                    return _
                }
            });
            var l = o(57437),
                n = o(80473),
                i = o(22419),
                a = o(29637),
                r = o(2669),
                d = o(27308),
                s = o(9772),
                m = o.n(s),
                c = o(2265),
                p = o(10414),
                u = o(37255),
                x = o(93939),
                h = o(52933),
                y = o(78524),
                f = o.n(y);
            let b = (e, t) => {
                    let o = v(t);
                    return o[e] || o.default
                },
                v = e => ({
                    default: {
                        parentContainer: "rounded-none md:rounded-[25px]",
                        mainDiv: "flex flex-col-reverse md:flex-row w-full max-w-[1440px] items-center",
                        mainContent: "grid px-4 my-6 mt-0 w-full md:mt-[20px] ".concat(e.hide_desktop_image ? "" : "md:w-1/2"),
                        title: "mt-5",
                        titleWithoutPopper: "mt-6 text-[14px]",
                        descriptionWithoutPopper: "my-2",
                        applyButton: "flex flex-col md:flex-row",
                        applyButtonChild: "mr-0 md:mr-2 mt-2 md:mt-0",
                        secondaryButton: "mr-0 md:mr-2 mt-2 md:mt-0",
                        applyMobileButton: "flex flex-col block md:hidden px-4 py-3",
                        trustPilotImage: "",
                        bottomText: "mt-4",
                        box: "mt-4 w-full md:w-[96%]",
                        boxContent: "flex flex-col md:flex-row",
                        boxPrimaryLink: "mr-6 mb-3 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        boxSecondaryLink: "mr-6 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        bulletPointSection: "mt-4",
                        bulletPoint: "flex flex-row [&_.bodyFont]:mb-0 mt-3",
                        imageBlock: "images-block w-full md:w-1/2"
                    },
                    heroSecondaryImgLeft: {
                        parentContainer: "rounded-none md:rounded-[25px]",
                        mainDiv: "flex w-full flex-col-reverse max-w-[1440px] md:flex-row-reverse items-center",
                        mainContent: "grid px-4 my-6 mt-0 w-full md:mt-[20px] ".concat(e.hide_desktop_image ? "" : "md:w-1/2"),
                        title: "mt-5",
                        titleWithoutPopper: "mt-6",
                        descriptionWithoutPopper: "my-2",
                        applyButton: "flex flex-col md:flex-row",
                        applyButtonChild: "mr-0 md:mr-2 mt-2 md:mt-0",
                        secondaryButton: "mr-0 md:mr-2 mt-2 md:mt-0",
                        applyMobileButton: "flex flex-col block md:hidden px-4 py-3",
                        trustPilotImage: "",
                        bottomText: "mt-4 ",
                        box: "mt-4 w-full md:w-[96%]",
                        boxContent: "flex flex-col md:flex-row",
                        boxPrimaryLink: "mr-6 mb-3 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        boxSecondaryLink: "mr-6 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        bulletPointSection: "mt-4",
                        bulletPoint: "flex flex-row [&_.bodyFont]:mb-0 mt-3",
                        imageBlock: "images-block w-full md:w-1/2"
                    },
                    heroSecondaryImgRight: {
                        parentContainer: "rounded-none md:rounded-[25px]",
                        mainDiv: "flex w-full flex-col-reverse max-w-[1440px] md:flex-row items-center",
                        mainContent: "grid px-4 my-6 w-full mt-0 md:mt-[20px] lg:w-2/3 lg:pr-2 ".concat(e.hide_desktop_image ? "" : "md:w-1/2"),
                        title: "mt-5",
                        titleWithoutPopper: "mt-0",
                        descriptionWithoutPopper: "my-2",
                        applyButton: "flex flex-col md:flex-row mt-5",
                        applyButtonChild: "mr-0 md:mr-2 mt-2 md:mt-0",
                        secondaryButton: "mr-0 md:mr-2 mt-2 md:mt-0",
                        applyMobileButton: "flex flex-col block md:hidden px-4 py-3",
                        trustPilotImage: "md:mt-4 text-center md:text-left",
                        bottomText: "mt-4",
                        box: "mt-4 w-full md:w-[96%]",
                        boxContent: "flex flex-col md:flex-row",
                        boxPrimaryLink: "mr-6 mb-3 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        boxSecondaryLink: "mr-6 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        bulletPointSection: "mt-0 text-sm md:text-base",
                        bulletPoint: "flex flex-row [&_.bodyFont]:mb-0 mt-1",
                        imageBlock: "images-block w-full md:w-3/5 pt-4 md:pt-0"
                    },
                    reducedVariation: {
                        mainDiv: "flex w-full max-w-[1312px] md:flex-row items-start md:items-end justify-between md:pl-0",
                        mainContent: "grid px-4 my-6 w-7/12 lg:w-8/12 xxl:w-[850px] lg:pl-0 ".concat(e.hide_mobile_image ? "w-full lg:pl-0 lg:px-0" : "", " ").concat(e.hide_desktop_image ? "xxl:w-full lg:px-[1rem]" : ""),
                        title: "mt-5",
                        titleWithoutPopper: "sm:w-[calc(100%+3rem)]",
                        descriptionWithoutPopper: "my-2 [&>*]:font-normal",
                        applyButton: "flex flex-col md:flex-row",
                        applyButtonChild: "mr-0 md:mr-2 mt-2 md:mt-0",
                        secondaryButton: "mr-0 md:mr-2 mt-2 md:mt-0",
                        applyMobileButton: "flex flex-col block md:hidden px-4 py-3",
                        trustPilotImage: "",
                        bottomText: "mt-4",
                        box: "mt-4",
                        boxContent: "flex flex-col md:flex-row",
                        boxPrimaryLink: "mr-6 mb-3 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        boxSecondaryLink: "mr-6 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        bulletPointSection: "mt-4",
                        bulletPoint: "flex flex-row [&_.bodyFont]:mb-0 mt-3",
                        imageBlock: "images-block relative md:-mr-[2.7rem] [&>img]:pl-2 w-5/12 lg:w-4/12 xxl:w-[400px] xxl:w-[0]"
                    },
                    prequalFlow: {
                        mainDiv: "flex w-full max-w-[1312px] md:flex-row items-start md:items-end justify-between md:pl-0",
                        mainContent: "grid px-4 my-6 w-7/12 lg:w-8/12 xxl:w-[850px] lg:pl-0 ".concat(e.hide_mobile_image ? "w-full lg:pl-0 lg:px-0" : ""),
                        title: "mt-5",
                        titleWithoutPopper: "sm:w-[calc(100%+3rem)]",
                        descriptionWithoutPopper: "my-2 [&>*]:font-normal",
                        applyButton: "flex flex-col md:flex-row",
                        applyButtonChild: "mr-0 md:mr-2 mt-2 md:mt-0",
                        secondaryButton: "mr-0 md:mr-2 mt-2 md:mt-0",
                        applyMobileButton: "flex flex-col block md:hidden px-4 mt-3",
                        trustPilotImage: "",
                        bottomText: "mt-4",
                        box: "mt-4",
                        boxContent: "flex flex-col md:flex-row",
                        boxPrimaryLink: "mr-6 mb-3 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        boxSecondaryLink: "mr-6 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        bulletPointSection: "mt-4",
                        bulletPoint: "flex flex-row [&_.bodyFont]:mb-0 mt-3",
                        imageBlock: "images-block relative md:-mr-[2.7rem] [&>img]:pl-2 w-5/12 lg:w-4/12 xxl:w-[400px] xxl:w-[0]"
                    },
                    seenMasterCreditCard: {
                        parentContainer: "rounded-none md:rounded-[25px]",
                        mainDiv: "flex w-full flex-col max-w-[1440px] md:flex-row items-center justify-between",
                        mainContent: "grid px-4 my-6 w-full md:mt-[20px] lg:w-2/5 lg:pr-2 ".concat(e.hide_desktop_image ? "" : "md:w-1/2"),
                        seenCreditCardLogo: "text-center md:text-left mt-5",
                        seenMasterCreditCardLogoAndTitle: "flex items-center pr-0 md:pr-8 text-white py-4 [&>div::nth-last-child()]:pt-0 [&>p]:m-0 [&>svg]:mr-3",
                        title: "text-white inline-block float-left md:float-none pr-2 md:pr-0",
                        seenCreditCardFeatureListSection: "mb-3",
                        seenBulletIcon: "width:w-[26px] pr-3",
                        titleWithoutPopper: "mt-0",
                        descriptionWithoutPopper: "",
                        applyButton: "mt-0",
                        applyButtonChild: "mr-0 md:mr-2 mt-2 md:mt-0",
                        secondaryButton: "mr-0 md:mr-2 mt-2 md:mt-0",
                        applyMobileButton: "flex flex-col block md:hidden px-4 py-3",
                        bottomText: "mt-4",
                        trustPilotImage: "",
                        header_disclaimer_text: "mt-4 text-white",
                        box: "mt-4 w-full md:w-[96%]",
                        boxContent: "flex flex-col md:flex-row",
                        boxPrimaryLink: "mr-6 mb-3 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        boxSecondaryLink: "mr-6 text-SnapBlue font-bold see-all-link secondaryHeavyFont hover:underline",
                        bulletPointSection: "mt-0 text-sm md:text-base",
                        bulletPoint: "flex flex-row [&_.bodyFont]:mb-0 mt-1",
                        imageBlock: "images-block w-full md:w-1/2 px-2 md:px-0 pb-8 md:pb-0",
                        disclosureBottomText: "[&>p.bodyFont]:!smallBodyRegularS_mktg text-SnapNeutral400 pb-5 md:pt-8"
                    }
                });
            var g = o(37147);

            function C(e) {
                let {
                    iconColor: t,
                    className: o,
                    size: n = "xxxs"
                } = e;
                return (0, l.jsx)("svg", {
                    width: g.E[n],
                    height: g.E[n],
                    viewBox: "0 0 37 37",
                    xmlns: "http://www.w3.org/2000/svg",
                    children: (0, l.jsx)("path", {
                        d: "M18.5 36.8195C22.159 36.8195 25.7357 35.7398 28.778 33.7169C31.8204 31.694 34.1915 28.8188 35.5918 25.4549C36.992 22.0909 37.3583 18.3893 36.6445 14.8182C35.9307 11.2471 34.1687 7.96675 31.5815 5.3921C28.9942 2.81745 25.6978 1.06409 22.1092 0.353747C18.5205 -0.356598 14.8008 0.00797672 11.4204 1.40137C8.03992 2.79476 5.15062 5.15438 3.11781 8.18185C1.08501 11.2093 0 14.7687 0 18.4098C0 23.2923 1.9491 27.9749 5.41852 31.4274C8.88795 34.8799 13.5935 36.8195 18.5 36.8195ZM8.89682 18.8951C9.21193 18.5834 9.63819 18.4084 10.0825 18.4084C10.5268 18.4084 10.9531 18.5834 11.2682 18.8951L15.1364 22.7444L24.8741 13.0542C25.1958 12.78 25.6097 12.6367 26.0329 12.653C26.4562 12.6693 26.8577 12.8439 27.1573 13.142C27.4568 13.44 27.6322 13.8396 27.6486 14.2608C27.6649 14.682 27.521 15.0938 27.2455 15.414L16.3136 26.2925C15.9985 26.6042 15.5723 26.7792 15.128 26.7792C14.6836 26.7792 14.2574 26.6042 13.9423 26.2925L8.89682 21.2716C8.73918 21.1161 8.61407 20.931 8.52868 20.727C8.4433 20.5231 8.39934 20.3043 8.39934 20.0834C8.39934 19.8624 8.4433 19.6437 8.52868 19.4397C8.61407 19.2358 8.73918 19.0507 8.89682 18.8951Z",
                        fill: t
                    })
                })
            }
            var w = o(50360);
            let _ = e => {
                let {
                    index: t,
                    variation: o,
                    header_title: s,
                    header_title_secondary: y,
                    header_body_color: v,
                    header_body: g,
                    prequal_header_body: _,
                    sub_header: k,
                    tag_background: j,
                    button_label: B,
                    button_color: S = "",
                    background: P,
                    header_color: N,
                    header_secondary_color: L,
                    image: F,
                    image_thumbnail_mobile: M,
                    hide_desktop_image: E,
                    hide_mobile_image: T,
                    apply_button_url_link: I,
                    fixed_position_on_mobile: W,
                    bottom_text: q,
                    action: D,
                    show_button: O,
                    show_header_disclaimer: H,
                    header_disclaimer_text: R,
                    show_body_disclaimer: A,
                    body_disclaimer_text: V,
                    prequal_show_body_disclaimer: z,
                    prequal_body_disclaimer_text: Z,
                    promote_mobile_app: G,
                    promote_mobile_title: U,
                    qr_logo: Q,
                    apple_store_logo: J,
                    apple_store_logo_thumbnail_mobile: $,
                    apple_store_link: K,
                    google_store_logo: Y,
                    google_store_logo_thumbnail_mobile: X,
                    google_store_link: ee,
                    secondary_button_label: et,
                    secondary_button_link: eo,
                    secondary_button_fixed_mobile: el,
                    show_secondary_button: en,
                    secondary_button_action: ei,
                    show_box: ea,
                    box_title: er,
                    box_primary_button_text: ed,
                    box_primary_button_link: es,
                    box_secondary_button_text: em,
                    box_secondary_button_link: ec,
                    trustpilot_icon: ep,
                    seen_logo: eu,
                    bottom_disclaimer_text: ex,
                    items: eh = [{}]
                } = e, {
                    isPrequal: ey
                } = (0, p.i$)();
                (0, c.useEffect)(() => (W && document.body.classList.add("has-mobile-hero-btn"), () => {
                    document.body.classList.remove("has-mobile-hero-btn")
                }), [W]);
                let ef = d.W1.asText(k),
                    {
                        tracking: eb
                    } = (0, u.E)(),
                    ev = b(o, {
                        hide_desktop_image: E,
                        hide_mobile_image: T
                    }),
                    [eg, eC] = (0, c.useState)(""),
                    ew = c.useRef(null),
                    e_ = () => {
                        "seenMasterCreditCard" === o ? null == eb || eb.logClickEvent({
                            click_value: "apply now seen mastercard",
                            click_type: "cta",
                            placement: "seen card promo slice"
                        }) : null == eb || eb.logClickEvent({
                            click_value: B,
                            click_type: "cta",
                            placement: "body"
                        })
                    };
                return (0, c.useEffect)(() => {
                    if (null == ew ? void 0 : ew.current) {
                        let e = window.getComputedStyle(null == ew ? void 0 : ew.current).getPropertyValue("color");
                        eC("rgb(202, 205, 226)" === e ? "rgb(220,195,251)" : e)
                    }
                }, []), (0, l.jsx)("div", {
                    "data-testid": "hero-secondary",
                    "data-slice-index": t,
                    className: m()((0, w.dF)(P).backgroundColorClass, ev.parentContainer),
                    children: (0, l.jsxs)("div", {
                        className: "snap-container px-2",
                        children: [(0, l.jsxs)("div", {
                            className: ev.mainDiv,
                            children: [(0, l.jsxs)("div", {
                                className: ev.mainContent,
                                children: [!!ef && (0, l.jsx)("div", {
                                    className: m()("mb-4", "mt-5"),
                                    "data-testid": "hero-secondary-tag",
                                    children: (0, l.jsx)(r.ColoredTag, {
                                        backgroundColor: j,
                                        text: ef
                                    })
                                }), H ? (0, l.jsx)("div", {
                                    "data-testid": "hero-secondary-title",
                                    className: ev.title,
                                    children: (0, l.jsx)(x.so, {
                                        mainContent: s,
                                        mainContentRichTextType: "reducedVariation" === o || "prequalFlow" === o ? "hero" : "hero-secondary",
                                        mainContentColor: (0, a.Lq)(N).textColorClass,
                                        popperContent: R
                                    })
                                }) : (0, l.jsxs)(l.Fragment, {
                                    children: [(0, l.jsx)("div", {
                                        "data-testid": "hero-secondary-title-without-popper",
                                        className: m()((0, a.Lq)(N).textColorClass, ev.titleWithoutPopper, ev.title),
                                        children: "seenMasterCreditCard" === o ? (0, l.jsxs)(l.Fragment, {
                                            children: [(0, l.jsx)("div", {
                                                className: ev.seenCreditCardLogo,
                                                children: (0, l.jsx)(h.C, {
                                                    image: eu,
                                                    width: 200,
                                                    height: 72,
                                                    className: "md:inline-block mb-10",
                                                    "data-testid": "seen-logo"
                                                })
                                            }), (0, l.jsx)("span", {
                                                className: ev.title,
                                                children: (0, l.jsx)(d.g1, {
                                                    field: s,
                                                    type: "hero-secondary"
                                                })
                                            }), (0, l.jsx)("span", {
                                                "data-testid": "hero-secondary-title-without-popper-sec",
                                                className: m()("lavender" === L ? "text-[#DCC3FB]" : (0, a.Lq)(L).textColorClass),
                                                children: (0, l.jsx)(d.g1, {
                                                    field: y,
                                                    type: "hero-secondary"
                                                })
                                            })]
                                        }) : (0, l.jsx)(d.g1, {
                                            field: s,
                                            type: "reducedVariation" === o || "prequalFlow" === o ? "hero" : "hero-secondary"
                                        })
                                    }), (0, l.jsx)("div", {
                                        className: m()("seenMasterCreditCard" === o ? ev.header_disclaimer_text : (0, a.Lq)(L).textColorClass),
                                        "data-testid": "seenMasterCreditCard" === o ? "hero-secondary-header-disclaimer-text" : "hero-secondary-title-without-popper-sec",
                                        children: (0, l.jsx)(d.g1, {
                                            field: "seenMasterCreditCard" === o ? R : y,
                                            type: "hero-secondary"
                                        })
                                    }), "seenMasterCreditCard" === o && eh.length > 0 && (0, l.jsx)("div", {
                                        className: ev.seenCreditCardFeatureListSection,
                                        children: eh.map((e, t) => (0, l.jsxs)("div", {
                                            className: ev.seenMasterCreditCardLogoAndTitle,
                                            children: [(0, l.jsx)("div", {
                                                className: "".concat(ev.seenBulletIcon, " ").concat((0, a.Lq)(L).textColorClass),
                                                ref: ew,
                                                children: (0, l.jsx)(C, {
                                                    size: "xs",
                                                    iconColor: eg
                                                })
                                            }), (0, l.jsx)(d.g1, {
                                                field: null == e ? void 0 : e.seen_mastercard_feature,
                                                type: "generic"
                                            })]
                                        }, t))
                                    })]
                                }), !ey && A ? (0, l.jsx)("div", {
                                    "data-testid": "hero-secondary-description",
                                    children: (0, l.jsx)(x.so, {
                                        mainContent: g,
                                        mainContentRichTextType: "hero-secondary",
                                        mainContentColor: (0, a.Lq)(v).textColorClass,
                                        popperContent: V
                                    })
                                }) : ey && "prequalFlow" === o && z ? (0, l.jsx)("div", {
                                    "data-testid": "hero-secondary-description-prequal",
                                    children: (0, l.jsx)(x.so, {
                                        mainContent: _,
                                        mainContentRichTextType: "hero-secondary",
                                        mainContentColor: (0, a.Lq)(v).textColorClass,
                                        popperContent: Z
                                    })
                                }) : (0, l.jsx)("div", {
                                    "data-testid": "hero-secondary-description-without-popper",
                                    className: m()((0, a.Lq)(v).textColorClass, ev.descriptionWithoutPopper),
                                    children: (0, l.jsx)(d.g1, {
                                        field: g,
                                        type: "hero-secondary"
                                    })
                                }), (0, l.jsxs)("div", {
                                    className: ev.applyButton,
                                    children: [(0, l.jsx)("div", {
                                        className: ev.applyButtonChild,
                                        "data-testid": "apply-button-hero-secondary",
                                        children: (0, l.jsx)(d.wz, {
                                            label: B,
                                            variant: "primary",
                                            link: I,
                                            className: m()(f().applyButton, W ? "md:mr-4 hidden md:flex" : "w-full", "".concat((0, w.dF)(S).backgroundColorClass), "seenMasterCreditCard" === o && "border-0"),
                                            showButton: O,
                                            actionType: "none" !== D && D ? D : d.W1.isFilled.link(I) ? null : "findStores",
                                            onClick: () => {
                                                e_()
                                            }
                                        })
                                    }), (0, l.jsx)("div", {
                                        className: ev.secondaryButton,
                                        "data-testid": "secondary-button-hero-secondary",
                                        children: (0, l.jsx)(d.wz, {
                                            label: et,
                                            variant: "secondary",
                                            link: eo,
                                            className: m()(f().applyButton, "w-full", "".concat(S || "")),
                                            showButton: en,
                                            actionType: "none" !== ei && ei ? ei : d.W1.isFilled.link(eo) ? null : "findStores",
                                            onClick: () => null == eb ? void 0 : eb.logClickEvent({
                                                click_value: et,
                                                click_type: "cta",
                                                placement: "body"
                                            })
                                        })
                                    })]
                                }), W && (0, l.jsx)("div", {
                                    className: m()(ev.applyMobileButton, f().applyButtonMobileContainer),
                                    "data-testid": "apply-mobile-button-hero-secondary",
                                    children: (0, l.jsx)(d.wz, {
                                        label: B,
                                        link: I,
                                        className: f().applyButton,
                                        showButton: O,
                                        actionType: "none" !== D && D ? D : d.W1.isFilled.link(I) ? null : "findStores",
                                        variant: "primary",
                                        onClick: () => {
                                            null == eb || eb.logClickEvent({
                                                click_value: B,
                                                click_type: "cta",
                                                placement: "bottom anchor"
                                            })
                                        }
                                    })
                                }), (0, l.jsx)("div", {
                                    className: ev.trustPilotImage,
                                    "data-testid": "image-hero-secondary",
                                    children: d.W1.isFilled.image(ep) && (0, l.jsx)("div", {
                                        "data-testid": "hero-picture",
                                        className: m()("overflow-hidden"),
                                        children: (0, l.jsx)(h.C, {
                                            "data-testid": "trustpilot_icon",
                                            image: ep,
                                            width: 1506,
                                            height: 1342,
                                            className: "w-full h-auto"
                                        })
                                    })
                                }), q && (0, l.jsx)("div", {
                                    className: ev.bottomText,
                                    "data-testid": "hero-secondary-bottom-text",
                                    children: (0, l.jsx)(d.g1, {
                                        field: q,
                                        type: "hero-secondary"
                                    })
                                }), "seenMasterCreditCard" === o && (0, l.jsx)("div", {
                                    className: m()(ev.disclosureBottomText, "hidden md:inline-block"),
                                    children: (0, l.jsx)(d.g1, {
                                        field: ex,
                                        type: "legal"
                                    })
                                }), ea && (0, l.jsx)("div", {
                                    "data-testid": "hero-secondary-show-box",
                                    className: m()((0, a.Lq)(v).textColorClass, ev.box),
                                    children: (0, l.jsxs)(x.B9, {
                                        className: f().solidCard,
                                        children: [(0, l.jsx)(d.g1, {
                                            field: er,
                                            type: "hero-secondary"
                                        }), (0, l.jsxs)("div", {
                                            className: ev.boxContent,
                                            children: [d.W1.isFilled.link(es) && (0, l.jsxs)(d.MI, {
                                                "data-testid": "prismic-link-anchor",
                                                link: es,
                                                className: ev.boxPrimaryLink,
                                                onClick: () => null == eb ? void 0 : eb.logClickEvent({
                                                    click_value: ed,
                                                    click_type: "link",
                                                    placement: "body"
                                                }),
                                                children: [(0, l.jsx)(n.Z, {
                                                    fontSize: "inherit",
                                                    className: "mr-1 align-text-bottom"
                                                }), ed]
                                            }), d.W1.isFilled.link(ec) && (0, l.jsxs)(d.MI, {
                                                "data-testid": "prismic-link-anchor",
                                                link: ec,
                                                className: ev.boxSecondaryLink,
                                                onClick: () => null == eb ? void 0 : eb.logClickEvent({
                                                    click_value: em,
                                                    click_type: "link",
                                                    placement: "body"
                                                }),
                                                children: [(0, l.jsx)(n.Z, {
                                                    fontSize: "inherit",
                                                    className: "mr-1 align-text-bottom"
                                                }), em]
                                            })]
                                        })]
                                    })
                                }), G && (0, l.jsx)(x.DR, {
                                    variation: "default-slice",
                                    promote_mobile_title: U,
                                    qr_logo: Q,
                                    apple_store_logo: J,
                                    apple_store_logo_thumbnail_mobile: $,
                                    apple_store_link: d.W1.asLink(K),
                                    google_store_logo: Y,
                                    google_store_logo_thumbnail_mobile: X,
                                    google_store_link: d.W1.asLink(ee),
                                    classes: f().mobilePromotion,
                                    showMobileScanText: !0
                                }), "reducedVariation" !== o && "prequalFlow" !== o && eh.length > 0 ? (0, l.jsx)("div", {
                                    className: ev.bulletPointSection,
                                    "data-testid": "bullet-point-section",
                                    children: eh.length > 0 && (null == eh ? void 0 : eh.map((e, t) => (null == e ? void 0 : e.bullet_point) && d.W1.isFilled.richText(null == e ? void 0 : e.bullet_point) && (0, l.jsxs)("div", {
                                        className: m()(f().container, ev.bulletPoint),
                                        "data-testid": "bullet-point",
                                        children: [(0, l.jsx)(i.Z, {
                                            color: "primary",
                                            className: "heroSecondaryImgRight" === o ? "mr-2" : "mx-2"
                                        }), (0, l.jsx)(x.so, {
                                            mainContent: null == e ? void 0 : e.bullet_point,
                                            mainContentRichTextType: "hero-secondary",
                                            popperContent: null == e ? void 0 : e.bullet_point_tooltip_text,
                                            mainContentColor: "text-SnapDarkBlue",
                                            mainContentBold: "heroSecondaryImgRight" === o ? "font-bold mb-0" : "font-normal"
                                        })]
                                    }, t)))
                                }) : null]
                            }), (0, l.jsxs)("div", {
                                className: ev.imageBlock,
                                children: [E ? null : (0, l.jsx)(h.C, {
                                    image: F,
                                    width: 1280,
                                    height: 854,
                                    className: "hidden md:inline-block w-full",
                                    "data-testid": "hero-picture"
                                }), T ? null : (0, l.jsx)(h.C, {
                                    image: F,
                                    group: "mobile",
                                    groupImage: M,
                                    width: 375,
                                    height: 350,
                                    className: "inline-block md:hidden w-full",
                                    "data-testid": "hero-picture-mobile"
                                })]
                            })]
                        }), "seenMasterCreditCard" === o && (0, l.jsx)("div", {
                            className: ev.disclosureBottomText,
                            children: (0, l.jsx)(d.g1, {
                                field: ex,
                                type: "hero-secondary"
                            })
                        })]
                    })
                })
            }
        },
        10414: function(e, t, o) {
            "use strict";
            o.d(t, {
                i$: function() {
                    return m
                }
            });
            var l = o(56948);
            o(25566);
            var n = o(24898),
                i = o(50353),
                a = o(29637),
                r = o(94401),
                d = o(2265);
            let s = {
                website_visit: "PreQualSplit",
                OSAL: "OSAL"
            };

            function m() {
                var e, t, o;
                let m = (0, d.useMemo)(() => {
                        var e, t, o, l, n, i, a;
                        return (null === (t = window) || void 0 === t ? void 0 : null === (e = t.location) || void 0 === e ? void 0 : e.pathname) ? (null === (l = window) || void 0 === l ? void 0 : null === (o = l.location) || void 0 === o ? void 0 : o.pathname) === "/" ? "home" : null === (a = window) || void 0 === a ? void 0 : null === (i = a.location) || void 0 === i ? void 0 : null === (n = i.pathname) || void 0 === n ? void 0 : n.replace("/", "") : ""
                    }, []),
                    c = [{
                        id: (0, a.ej)("analytics_uuid"),
                        secondary_ids: {},
                        data: {
                            page: m
                        }
                    }],
                    {
                        treatments: p,
                        treatmentLoading: u
                    } = (0, l.U0)({
                        uuid: "bf7845a892d942049b0d6217be074c68",
                        project_id: "115"
                    }, Object.keys(s), c);
                return (0, d.useEffect)(() => {
                    p && !u && Object.keys(s).forEach(e => {
                        let t = p[e];
                        if (t) {
                            let o = {
                                    ["MAEPL_ExperimentName_".concat(s[t.group])]: t.name,
                                    ["MAEPL_ExperimentVersion_".concat(s[t.group])]: t.version_id
                                },
                                l = new n.h2;
                            Object.entries(o).forEach(e => {
                                let [t] = e;
                                l.set(t, o[t])
                            }), i.identify(l), r.xg.setItem("experiment_result_".concat(e), JSON.stringify(o))
                        }
                    })
                }, [p, u]), {
                    isPrequal: (null === (e = p.website_visit) || void 0 === e ? void 0 : e.name) === "On",
                    isOSAL: (null === (t = p.website_visit) || void 0 === t ? void 0 : t.name) === "Holdout" && (null === (o = p.OSAL) || void 0 === o ? void 0 : o.name) === "On",
                    treatmentLoading: u
                }
            }
            o(53387)
        },
        56948: function(e, t, o) {
            "use strict";
            o.d(t, {
                dr: function() {
                    return d
                },
                U0: function() {
                    return s
                }
            });
            var l = o(2265),
                n = o(29637);

            function i(e) {
                let {
                    fetchWithErrorTracking: t
                } = (0, n.nV)(), {
                    call: o,
                    data: l,
                    loading: i,
                    error: a
                } = (0, n.W7)(o => t("".concat("https://traefik.snapanalytics.net/production/maepl/v2", "/get_result"), {
                    method: "PUT",
                    headers: {
                        "api-key": "4c5581e4e67ee06b6f5d586545125f3f",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        uuid: e.uuid,
                        project_id: e.project_id,
                        save: !0,
                        simplify: !0,
                        observations: o
                    }),
                    handleErrorTrackingSeverity: e => e >= 400 && e < 500 ? "info" : "error",
                    signal: AbortSignal.timeout(3e3)
                }), {
                    cacheKey: "maepl/get_result/".concat(e.uuid, "/").concat(e.project_id, "}")
                });
                return {
                    getTreatment: o,
                    treatmentData: l,
                    treatmentError: a,
                    treatmentLoading: i
                }
            }
            var a = o(24898),
                r = o(50353);

            function d(e, t, o, n) {
                let {
                    treatmentData: d,
                    getTreatment: s,
                    treatmentLoading: m,
                    treatmentError: c
                } = i(e), [p, u] = (0, l.useState)(), [x, h] = (0, l.useState)(0);
                return (0, l.useEffect)(() => {
                    (async () => {
                        let e = o.length > 0 && o.every(e => !!(null == e ? void 0 : e.id));
                        if (!d && !m && !c && e) {
                            let e = await s(o);
                            if (e) {
                                var l, n, i, a;
                                let o = (null === (l = e.data) || void 0 === l ? void 0 : l.data) && (null === (n = e.data) || void 0 === n ? void 0 : n.data[0].treatments),
                                    r = null == o ? void 0 : null === (i = o.find(e => e.group === t)) || void 0 === i ? void 0 : i.name,
                                    d = null == o ? void 0 : null === (a = o.find(e => e.group === t)) || void 0 === a ? void 0 : a.version_id;
                                if (d && h(d), r) {
                                    u(r);
                                    return
                                }
                            }
                            u("Control");
                            return
                        }
                    })().catch(e => {
                        u("Control")
                    })
                }, [t, o, s, p, d, m, c]), (0, l.useEffect)(() => {
                    if (p) {
                        let e = new a.h2;
                        e.set("MAEPL_ExperimentName_".concat(n), p), e.set("MAEPL_ExperimentVersion_".concat(n), x), r.identify(e)
                    }
                }, [n, p, x]), {
                    treatment: p,
                    version: x,
                    treatmentLoading: m
                }
            }

            function s(e, t, o) {
                let {
                    treatmentData: n,
                    getTreatment: a,
                    treatmentLoading: r,
                    treatmentError: d
                } = i(e), [s, m] = (0, l.useState)({});
                return (0, l.useEffect)(() => {
                    (async () => {
                        let e = o.length > 0 && o.every(e => !!(null == e ? void 0 : e.id));
                        if (!n && !r && !d && e) {
                            let e = await a(o),
                                n = {};
                            if (e) {
                                var l, i;
                                let o = (null === (l = e.data) || void 0 === l ? void 0 : l.data) && (null === (i = e.data) || void 0 === i ? void 0 : i.data[0].treatments);
                                n = t.reduce((e, t) => ({ ...e,
                                    [t]: (null == o ? void 0 : o.find(e => e.group === t)) || {
                                        name: "Control",
                                        group: t,
                                        treatment_id: null,
                                        additional_treatment: null,
                                        version_id: null
                                    }
                                }), {})
                            }
                            m(n);
                            return
                        }
                    })().catch(e => {
                        m({})
                    })
                }, [t, o, a, s, n, r, d]), {
                    treatments: s,
                    treatmentLoading: r
                }
            }
        },
        78524: function(e) {
            e.exports = {
                slider: "hero-secondary_slider__fBbzI",
                container: "hero-secondary_container__0GGg8",
                containerReduced: "hero-secondary_containerReduced__UoYOv",
                heroImage: "hero-secondary_heroImage__ZSnT_",
                contentBlock: "hero-secondary_contentBlock__1aZ6G",
                contentBlockSingle: "hero-secondary_contentBlockSingle__jpE4R",
                applyButton: "hero-secondary_applyButton__kkFve",
                applyButtonMobileContainer: "hero-secondary_applyButtonMobileContainer__kvivj",
                mobilePromotion: "hero-secondary_mobilePromotion__QuMBQ",
                solidCard: "hero-secondary_solidCard__GO74e",
                titleOverlap: "hero-secondary_titleOverlap__F4elE"
            }
        }
    }
]);