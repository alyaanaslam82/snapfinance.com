! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            l = Error().stack;
        l && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[l] = "29d38b13-20e9-4c24-bcf7-3270a74f98fe", e._sentryDebugIdIdentifier = "sentry-dbid-29d38b13-20e9-4c24-bcf7-3270a74f98fe")
    } catch (e) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4627], {
        58433: function(e, l, a) {
            var t = a(57437),
                n = a(80511),
                r = a(18087),
                s = a(50360),
                o = a(35912);
            l.Z = e => {
                let {
                    data: l,
                    selected: a
                } = e, i = (0, r.useTranslations)();
                return (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)(o.a0, {
                        variant: "body2",
                        children: i("shared.payment_calculator.illustrative_purposes")
                    }), (0, t.jsx)(n.Z, {
                        variant: "body2",
                        "data-testid": "disclaimerText",
                        children: i("shared.payment_calculator.disclaimer_example", {
                            frequency: null == a ? void 0 : a.frequency,
                            frequencyText: i("shared.payment_calculator.frequency.".concat(null == a ? void 0 : a.value)),
                            totalCost: s.oB.format(null == l ? void 0 : l.totalCost),
                            costOfLease: s.oB.format(null == l ? void 0 : l.costOfLease)
                        })
                    })]
                })
            }
        },
        97378: function(e, l, a) {
            a.d(l, {
                wB: function() {
                    return p
                },
                zx: function() {
                    return u
                }
            });
            var t = a(57437),
                n = a(60091),
                r = a(48024),
                s = a(74573),
                o = a(9772),
                i = a.n(o),
                c = a(18918);
            let d = function(e) {
                    let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s.colors.SnapGreen;
                    return {
                        borderColor: t => {
                            var n, r, s, o;
                            return l ? e.palette.getContrastText(null !== (s = null === (n = e.palette[t.color]) || void 0 === n ? void 0 : n.main) && void 0 !== s ? s : a) : null !== (o = null === (r = e.palette[t.color]) || void 0 === r ? void 0 : r.main) && void 0 !== o ? o : a
                        },
                        color: t => {
                            var n, r, s, o;
                            return l ? e.palette.getContrastText(null !== (s = null === (n = e.palette[t.color]) || void 0 === n ? void 0 : n.main) && void 0 !== s ? s : a) : null !== (o = null === (r = e.palette[t.color]) || void 0 === r ? void 0 : r.main) && void 0 !== o ? o : a
                        }
                    }
                },
                u = (0, r.ZP)(n.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        borderRadius: 6,
                        boxShadow: "none",
                        fontSize: 16,
                        height: 48,
                        padding: "10px 22px",
                        fontWeight: 400,
                        textTransform: "inherit",
                        borderColor: s.colors.SnapGrey400,
                        color: s.colors.SnapGrey400,
                        whiteSpace: "nowrap",
                        lineHeight: 1.2,
                        [l.breakpoints.up("xl")]: {
                            width: 175,
                            padding: 0
                        },
                        [l.breakpoints.down("md")]: {
                            padding: 10
                        },
                        [l.breakpoints.down("sm")]: {
                            width: 165,
                            padding: 0
                        },
                        "&:hover": {
                            boxShadow: "none",
                            borderWidth: 2,
                            borderColor: s.colors.SnapGreen,
                            color: s.colors.SnapGreen,
                            backgroundColor: "initial",
                            fontWeight: 700
                        },
                        "&.MuiButton-sizeSmall": {
                            borderRadius: 80,
                            fontSize: 14,
                            padding: "8px 22px",
                            height: 40
                        },
                        "&.MuiButton-containedPrimary:hover": {
                            backgroundColor: s.colors.SnapGreen
                        },
                        "&.MuiButton-containedPrimary": { ...d(l, !0),
                            "&.selected": { ...d(l, !0)
                            }
                        },
                        "&.selected": { ...d(l, !1, s.colors.SnapGreen),
                            borderColor: s.colors.SnapGreen,
                            color: s.colors.SnapGreen,
                            borderWidth: 2,
                            fontWeight: 700
                        }
                    }
                }),
                p = e => {
                    let {
                        label: l,
                        "data-testid": a,
                        selected: n,
                        onClick: r,
                        className: o
                    } = e;
                    return (0, t.jsxs)("div", {
                        className: o,
                        "data-testid": a,
                        onClick: r,
                        children: [(0, t.jsx)(c.Z, {
                            checked: n,
                            sx: {
                                "& .MuiSvgIcon-root": {
                                    color: s.colors.SnapNeutral800
                                },
                                "&.Mui-checked .MuiSvgIcon-root": {
                                    color: s.colors.SnapWhite
                                },
                                "&.Mui-checked .MuiSvgIcon-root path": {
                                    fill: s.colors.SnapWhite
                                }
                            }
                        }), (0, t.jsx)("span", {
                            children: l
                        })]
                    })
                };
            l.ZP = e => {
                let {
                    label: l,
                    "data-testid": a,
                    selected: n,
                    onClick: r,
                    className: s
                } = e;
                return (0, t.jsx)(u, {
                    className: i()(n && "selected", s),
                    variant: "outlined",
                    color: "secondary",
                    "data-testid": a,
                    onClick: r,
                    children: l
                })
            }
        },
        65113: function(e, l, a) {
            a.d(l, {
                PaymentCalculatorDesktop: function() {
                    return M
                }
            });
            var t = a(57437),
                n = a(2265),
                r = a(56779),
                s = a(93939),
                o = a(27308),
                i = a(53738),
                c = a(50360),
                d = a(7999),
                u = a(70270),
                p = a(94696),
                m = a(80511),
                x = a(60091),
                h = a(29637),
                f = a(2669),
                v = a(4967),
                b = a(9772),
                g = a.n(b),
                y = a(18087),
                j = a(66648),
                S = a(29162),
                C = a(58433),
                N = a(97378),
                _ = a(8576),
                k = a(35912);
            let Z = {
                    paymentScheduleAmount: 74.35,
                    totalCost: 2487.5,
                    costOfLease: 2686.5
                },
                w = [150, 1250, 2500, 3750, 5e3].map(e => ({
                    value: e,
                    label: "$".concat(e)
                }));

            function M(e) {
                var l, a, b, M, B, W, H, P, q, L, G, F, T, E, D, R, z, I;
                let {
                    index: O,
                    header: A,
                    header_color: V,
                    subheader: J,
                    subheader_color: Y,
                    bg_color: $,
                    description: K,
                    description_color: Q,
                    disclaimer: X,
                    disclaimer_color: U,
                    top_background_color: ee,
                    background_color: el,
                    bottom_background_color: ea,
                    input_card_text_color: et,
                    radio_button_text_color: en,
                    radio_button_highlight_color: er,
                    slider_background_color: es,
                    slider_highlight_color: eo,
                    output_card_background_color: ei,
                    output_card_label_color: ec,
                    output_card_number_color: ed,
                    output_card_button_color: eu,
                    output_card_button_label: ep,
                    output_card_button_link: em,
                    variation: ex,
                    classname: eh
                } = e, ef = (0, y.useTranslations)(), ev = (0, f.useTablet)(), [eb, eg] = (0, n.useState)(1250), ey = (0, h.Nr)(eb, 800), [ej, eS] = (0, n.useState)(Z), [eC, eN] = (0, n.useState)(S.J[1]), e_ = (0, h.Nr)(eC, 800), {
                    fetchPayment: ek,
                    loading: eZ,
                    ErrorLoading: ew
                } = (0, i.zg)(), eM = (0, n.useCallback)(async () => {
                    let e = await ek(r.D.SM, {
                        items: [{
                            price: 1250,
                            itemId: "ABC"
                        }]
                    });
                    null !== e && eS(e)
                }, [ek, eS]), eB = (0, n.useCallback)(async e => {
                    let l = await ek(e_.value, {
                        items: [{
                            price: e,
                            itemId: "ABC"
                        }]
                    });
                    null !== l && eS(l)
                }, [ek, eS, e_]), eW = (0, n.useCallback)(() => {
                    ey && ey >= 150 && ey <= 5e3 ? eB(ey) : eM()
                }, [ey, eB, eM]);
                (0, n.useEffect)(() => {
                    eM()
                }, [ek, eM]), (0, n.useEffect)(() => {
                    ey && ey >= 150 && ey <= 5e3 && eB(ey)
                }, [ek, e_, ey, eB]);
                let eH = (e, l) => {
                        eg(l)
                    },
                    eP = e => {
                        e.value !== (null == eC ? void 0 : eC.value) && eN(e)
                    },
                    eq = (0, c.bu)(ee) || v.colors.SnapWhite,
                    eL = (0, c.bu)(ea) || v.colors.SnapWhite,
                    eG = (0, t.jsx)(s.eT, {
                        className: g()("md:px-8 bg-SnapDarkBlue w-full h-full md:flex flex-col items-center mt-0 sm:hidden", {
                            "pb-4 pt-0": ew
                        }),
                        "data-testid": "paymentCalculator",
                        "data-slice-index": O,
                        children: (0, t.jsxs)("div", {
                            children: [(0, t.jsxs)(d.Z, {
                                className: "flex flex-col items-center my-[4rem] snap-container-no-pad text-center",
                                children: [(0, t.jsx)(d.Z, {
                                    className: g()("text-SnapLightBlue", (0, h.Lq)(V).textColorClass),
                                    children: (0, t.jsx)(o.g1, {
                                        field: A
                                    })
                                }), (0, t.jsx)(d.Z, {
                                    className: g()("text-SnapWhite [&>h3]:font-normal", (0, h.Lq)(Y).textColorClass),
                                    children: (0, t.jsx)(o.g1, {
                                        field: J
                                    })
                                })]
                            }), ew ? (0, t.jsx)(s.YS, {
                                retryMethod: eW
                            }) : (0, t.jsx)(u.Z, {
                                "data-testid": "PaymentCalculator",
                                className: g()("mb-[4rem]"),
                                children: (0, t.jsxs)(p.Z, {
                                    "data-testid": "PaymentCalculator2",
                                    className: "p-12 flex snap-container lg:flex-row md:flex-col md:px-12",
                                    children: [(0, t.jsxs)(k.My, {
                                        className: g()("lg:pr-12"),
                                        children: [(0, t.jsx)(d.Z, {
                                            children: (0, t.jsx)(m.Z, {
                                                variant: "subtitle2",
                                                className: "font-bold pb-2 uppercase",
                                                children: ef("shared.payment_calculator.select_transaction_amount")
                                            })
                                        }), (0, t.jsx)(d.Z, {
                                            children: (0, t.jsxs)(k.cH, {
                                                children: [(0, t.jsx)(k.kp, {
                                                    children: (0, t.jsx)(k.W0, {
                                                        children: c.oB.format(eb)
                                                    })
                                                }), (0, t.jsx)(k.Kl, {
                                                    "data-testid": "paymentCalculatorSlider",
                                                    value: eb,
                                                    onChange: eH,
                                                    "aria-label": "input-slider",
                                                    step: 25,
                                                    min: 150,
                                                    max: 5e3
                                                }), (0, t.jsx)(k.Eq, {
                                                    children: S.l.map(e => (0, t.jsx)(m.Z, {
                                                        variant: "body2",
                                                        children: e
                                                    }, e))
                                                }), (0, t.jsx)(m.Z, {
                                                    variant: "body2",
                                                    children: ef("shared.payment_calculator.adjust_the_slider")
                                                })]
                                            })
                                        }), (0, t.jsxs)(d.Z, {
                                            children: [(0, t.jsx)(m.Z, {
                                                variant: "subtitle2",
                                                className: "font-bold pb-2 uppercase",
                                                children: ef("shared.payment_calculator.frequency_of_pay")
                                            }), (0, t.jsx)(k.qO, {
                                                className: g()("mb-4"),
                                                children: S.J.map(e => (0, n.createElement)(N.ZP, { ...e,
                                                    key: e.value,
                                                    onClick: () => eP(e),
                                                    selected: (null == eC ? void 0 : eC.value) === (null == e ? void 0 : e.value),
                                                    "data-testid": "paymentCalculatorFrequencyButton".concat(null == e ? void 0 : e.value),
                                                    label: ef("shared.payment_calculator.frequency_buttons.".concat(null == e ? void 0 : e.value))
                                                }))
                                            }), (0, t.jsx)(k.qH, {
                                                children: (0, t.jsx)(C.Z, {
                                                    data: ej,
                                                    selected: eC
                                                })
                                            })]
                                        })]
                                    }), (0, t.jsx)("div", {
                                        children: (0, t.jsx)(_.Z, {
                                            data: ej,
                                            selected: eC,
                                            isTablet: ev
                                        })
                                    })]
                                })
                            })]
                        })
                    }),
                    eF = "largeBodyRegularM_mktg no-underline font-normal font my-5 lg:w-8/12 visited:text-SnapNeutral300 ".concat(U ? (0, c.uu)(U).textColorClass : "text-SnapNeutral400"),
                    eT = (0, t.jsx)("div", {
                        "data-testid": "payment-calculator",
                        style: {
                            background: "linear-gradient(to bottom, ".concat(eq, " 50%, ").concat(eL, " 50%)")
                        },
                        children: (0, t.jsx)(s.eT, {
                            "data-slice-index": O,
                            className: g()(null !== (l = (0, c.dF)(el).backgroundColorClass) && void 0 !== l ? l : "bg-SnapNeutral950", "my-0 rounded-[25px]"),
                            children: (0, t.jsx)("div", {
                                className: "snap-container",
                                children: (0, t.jsxs)("div", {
                                    className: "py-12",
                                    children: [(0, t.jsx)(o.g1, {
                                        field: A,
                                        type: "rich-text",
                                        options: {
                                            className: g()("largeHeadlineRegularH3_mktg", null !== (a = (0, c.uu)(V).textColorClass) && void 0 !== a ? a : "text-SnapWhite", "my-5 lg:w-7/12")
                                        },
                                        "data-testid": "payment-calculator-header"
                                    }), (0, t.jsx)(o.g1, {
                                        field: K,
                                        type: "rich-text",
                                        options: {
                                            className: g()("largeBodyRegularM_mktg", null !== (b = (0, c.uu)(Q).textColorClass) && void 0 !== b ? b : "text-SnapNeutral300", "my-5 lg:w-7/12")
                                        },
                                        "data-testid": "payment-calculator-description"
                                    }), ew ? (0, t.jsx)("div", {
                                        className: g()("lg:w-7/12"),
                                        children: (0, t.jsx)(s.YS, {
                                            retryMethod: eW,
                                            className: g()("bg-transparent flex justify-center")
                                        })
                                    }) : (0, t.jsxs)(d.Z, {
                                        className: g()("flex my-8 h-auto pl-12 pr-0 rounded-[25px] bg-SnapNeutral900", "border-SnapNeutral800 border-solid border-4 "),
                                        "data-testid": "payment-calculator-input-card",
                                        children: [(0, t.jsxs)("div", {
                                            className: g()("basis-[64%]"),
                                            children: [(0, t.jsx)("div", {
                                                className: g()("largeSubtitleMediumL_mktg", null !== (M = (0, c.uu)(et).textColorClass) && void 0 !== M ? M : "text-SnapWhite", "mt-8"),
                                                children: ef("shared.payment_calculator.select_transaction_amount")
                                            }), (0, t.jsx)("div", {
                                                className: g()("largeHeadlineMediumH3_mktg", null !== (B = (0, c.uu)(et).textColorClass) && void 0 !== B ? B : "text-SnapWhite", "mt-7"),
                                                children: c.oB.format(eb)
                                            }), (0, t.jsx)(k.xo, {
                                                "data-testid": "payment-calculator-slider",
                                                value: eb,
                                                onChange: eH,
                                                "aria-label": "input-slider",
                                                step: 25,
                                                min: 150,
                                                max: 5e3,
                                                marks: w,
                                                slider_highlight_color: eo,
                                                slider_background_color: es,
                                                input_card_text_color: et,
                                                className: g()("mt-7", "w-5/6")
                                            }), (0, t.jsx)("div", {
                                                className: g()("largeSubtitleMediumL_mktg", null !== (W = (0, c.uu)(et).textColorClass) && void 0 !== W ? W : "text-SnapWhite", "mt-7"),
                                                children: ef("shared.payment_calculator.frequency_of_pay")
                                            }), (0, t.jsx)(d.Z, {
                                                className: g()("flex flex-wrap gap-2 place-content-between mt-5 mb-8 p-2 w-5/6 rounded-xl", "bg-SnapNeutral800"),
                                                "data-testid": "payment-calculator-frequency-selector",
                                                children: S.J.map(e => {
                                                    var l, a;
                                                    return (0, n.createElement)(N.wB, { ...e,
                                                        key: null == e ? void 0 : e.value,
                                                        onClick: () => eP(e),
                                                        selected: (null == eC ? void 0 : eC.value) === e.value,
                                                        label: ef("shared.payment_calculator.frequency_buttons.".concat(null == e ? void 0 : e.value)),
                                                        className: g()("smallSubtitleMediumS_mktg", "flex items-center pr-1 py-2 w-full lg:w-[156px] rounded-lg cursor-pointer", e.value === (null == eC ? void 0 : eC.value) ? null !== (l = (0, c.dF)(er).backgroundColorClass) && void 0 !== l ? l : "bg-SnapBlue" : "bg-SnapNeutral900", e.value !== (null == eC ? void 0 : eC.value) ? null !== (a = (0, c.uu)(en).textColorClass) && void 0 !== a ? a : "text-SnapNeutral400" : "text-SnapWhite")
                                                    })
                                                })
                                            })]
                                        }), (0, t.jsx)("div", {
                                            className: g()("basis-[36%]"),
                                            "data-testid": "payment-calculator-output-card",
                                            children: (0, t.jsxs)("div", {
                                                className: g()("flex flex-col space-y-[2px] mr-0 h-full"),
                                                children: [(0, t.jsxs)("div", {
                                                    className: g()("flex flex-grow justify-center mt-0 items-center rounded-t-[20px]", null !== (H = (0, c.dF)(ei).backgroundColorClass) && void 0 !== H ? H : "bg-SnapNeutral800"),
                                                    children: [(0, t.jsx)(j.default, {
                                                        src: "/assets/icons/payment-calculator/sparkle.svg",
                                                        alt: "sparkle",
                                                        height: 45,
                                                        width: 40,
                                                        className: g()("-scale-x-100")
                                                    }), (0, t.jsxs)("div", {
                                                        className: g()("flex flex-col gap-3 flex-wrap mt-6 mb-5"),
                                                        children: [(0, t.jsx)("div", {
                                                            className: g()("largeSubtitleMediumL_mktg", null !== (P = (0, c.uu)(ec).textColorClass) && void 0 !== P ? P : "text-SnapWhite", "flex items-center justify-center"),
                                                            children: ef("shared.payment_calculator.payment_plan")
                                                        }), (0, t.jsxs)("div", {
                                                            className: g()("flex flex-col items-center gap-1"),
                                                            children: [(0, t.jsx)("div", {
                                                                className: g()("largeHeadlineMediumH2_mktg", null !== (q = (0, c.uu)(ed).textColorClass) && void 0 !== q ? q : "text-SnapWhite"),
                                                                children: c.oB.format(null == ej ? void 0 : ej.paymentScheduleAmount)
                                                            }), (0, t.jsx)("div", {
                                                                className: g()("largeBodyRegularS_mktg", null !== (L = (0, c.uu)(ec).textColorClass) && void 0 !== L ? L : "text-SnapWhite"),
                                                                children: ef("shared.payment_calculator.frequency_buttons.".concat(null == eC ? void 0 : eC.value))
                                                            })]
                                                        })]
                                                    }), (0, t.jsx)(j.default, {
                                                        src: "/assets/icons/payment-calculator/sparkle.svg",
                                                        alt: "sparkle",
                                                        height: 45,
                                                        width: 40
                                                    })]
                                                }), (0, t.jsxs)("div", {
                                                    className: g()("flex flex-col flex-grow justify-center px-8 mb-0", null !== (G = (0, c.dF)(ei).backgroundColorClass) && void 0 !== G ? G : "bg-SnapNeutral800", "rounded-bl-[20px] rounded-br-[20px]"),
                                                    children: [(0, t.jsxs)("div", {
                                                        className: g()("flex flex-1 flex-row justify-between gap-1 px-2 py-3 rounded-bl-[20px]", null !== (F = (0, c.dF)(ei).backgroundColorClass) && void 0 !== F ? F : "bg-SnapNeutral800"),
                                                        children: [(0, t.jsx)("div", {
                                                            className: g()("largeBodyRegularS_mktg", null !== (T = (0, c.uu)(ec).textColorClass) && void 0 !== T ? T : "text-SnapWhite", "py-auto my-auto text-left"),
                                                            children: ef("shared.payment_calculator.number_of_payments")
                                                        }), (0, t.jsx)("div", {
                                                            className: g()("largeHeadlineMediumH4_mktg", null !== (E = (0, c.uu)(ed).textColorClass) && void 0 !== E ? E : "text-SnapWhite", "py-auto my-auto text-right"),
                                                            "data-testid": "payment-calculator-frequency",
                                                            children: null == eC ? void 0 : eC.frequency
                                                        })]
                                                    }), (0, t.jsxs)("div", {
                                                        className: g()("flex flex-1 flex-row justify-between gap-1 px-2 py-3 rounded-br-[20px]", null !== (D = (0, c.dF)(ei).backgroundColorClass) && void 0 !== D ? D : "bg-SnapNeutral800"),
                                                        children: [(0, t.jsx)("div", {
                                                            className: g()("largeBodyRegularS_mktg", null !== (R = (0, c.uu)(ec).textColorClass) && void 0 !== R ? R : "text-SnapWhite", "py-auto my-auto text-left"),
                                                            children: ef("shared.payment_calculator.total_payments")
                                                        }), (0, t.jsx)("div", {
                                                            className: g()("largeHeadlineMediumH4_mktg", null !== (z = (0, c.uu)(ed).textColorClass) && void 0 !== z ? z : "text-SnapWhite", "py-auto my-auto text-right"),
                                                            "data-testid": "payment-calculator-total-cost",
                                                            children: c.oB.format(null == ej ? void 0 : ej.totalCost)
                                                        })]
                                                    }), (0, t.jsx)(o.MI, {
                                                        link: em,
                                                        children: (0, t.jsx)(x.Z, {
                                                            sx: {
                                                                textTransform: "none"
                                                            },
                                                            className: g()("smallButtonMediumM_mktg", null !== (I = (0, c.dF)(eu).backgroundColorClass) && void 0 !== I ? I : "bg-SnapGreen", "text-SnapWhite mb-8 rounded-lg py-3 px-6 w-full"),
                                                            children: ep ? o.W1.asText(ep) : ef("shared.get_started")
                                                        })
                                                    })]
                                                })]
                                            })
                                        })]
                                    }), (0, t.jsx)("div", {
                                        "data-testid": "payment-calculator-disclaimer",
                                        children: (0, t.jsx)(o.g1, {
                                            field: X,
                                            type: "rich-text",
                                            options: {
                                                className: eF
                                            }
                                        })
                                    })]
                                })
                            })
                        })
                    });
                return (0, t.jsx)("div", {
                    className: eh,
                    children: "newHomepageDesign" === ex ? eT : eG
                })
            }
        },
        47583: function(e, l, a) {
            var t = a(57437),
                n = a(2265),
                r = a(93939),
                s = a(27308),
                o = a(53738),
                i = a(50360),
                c = a(95253),
                d = a(7590),
                u = a(7999),
                p = a(80511),
                m = a(70270),
                x = a(94696),
                h = a(44812),
                f = a(29637),
                v = a(9772),
                b = a.n(v),
                g = a(18087),
                y = a(66648),
                j = a(29162),
                S = a(58433),
                C = a(97378),
                N = a(8576),
                _ = a(35912);
            l.default = function(e) {
                var l, a, v, k, Z, w, M, B, W, H, P, q, L, G, F, T;
                let {
                    index: E,
                    header: D,
                    header_color: R,
                    subheader: z,
                    subheader_color: I,
                    description: O,
                    description_color: A,
                    disclaimer: V,
                    disclaimer_color: J,
                    background_color: Y,
                    input_card_text_color: $,
                    radio_button_text_color: K,
                    radio_button_highlight_color: Q,
                    slider_background_color: X,
                    slider_highlight_color: U,
                    output_card_background_color: ee,
                    output_card_label_color: el,
                    output_card_number_color: ea,
                    variation: et,
                    classname: en
                } = e, er = (0, g.useTranslations)(), es = (0, n.useRef)(null), [eo, ei] = (0, n.useState)(!1), ec = () => {
                    ei(!eo)
                }, {
                    formatTransactionAmount: ed,
                    value: eu,
                    setValue: ep,
                    data: em,
                    selected: ex,
                    callGetPayments: eh,
                    handleClick: ef,
                    handleSubtractClick: ev,
                    handleAddClick: eb,
                    loading: eg,
                    ErrorLoading: ey
                } = (0, o.Ii)(), [ej, eS] = (0, n.useState)(eg), [eC, eN] = (0, n.useState)(ey);
                (0, n.useEffect)(() => {
                    eS(eg), eN(ey)
                }, [eg, ey]);
                let e_ = (0, t.jsx)("div", {
                        children: (0, t.jsxs)(u.Z, {
                            "data-testid": "paymentCalculator",
                            "data-slice-index": E,
                            className: "md:px-8 bg-SnapDarkBlue w-full flex flex-col items-center",
                            children: [(0, t.jsxs)(u.Z, {
                                className: "flex flex-col items-center my-10 px-4",
                                children: [(0, t.jsx)(p.Z, {
                                    className: b()("text-SnapLightBlue", (0, f.Lq)(R).textColorClass, "headingL", "mb-2"),
                                    children: (0, t.jsx)(s.fQ, {
                                        field: D
                                    })
                                }), (0, t.jsx)(p.Z, {
                                    className: b()("text-SnapWhite", "bodyFont", (0, f.Lq)(I).textColorClass, "font-normal"),
                                    children: (0, t.jsx)(s.fQ, {
                                        field: z
                                    })
                                })]
                            }), eC ? (0, t.jsx)(r.YS, {
                                retryMethod: eh
                            }) : (0, t.jsxs)(t.Fragment, {
                                children: [(0, t.jsx)(m.Z, {
                                    "data-testid": "PaymentCalculator",
                                    className: b()("w-full"),
                                    children: (0, t.jsxs)(x.Z, {
                                        "data-testid": "PaymentCalculator2",
                                        className: b()("py-5", "flex", "snap-container", "flex-col"),
                                        children: [(0, t.jsxs)(_.My, {
                                            className: b()("lg:pr-12"),
                                            children: [(0, t.jsx)(u.Z, {
                                                children: (0, t.jsx)(p.Z, {
                                                    variant: "subtitle2",
                                                    className: "font-bold pb-2 uppercase",
                                                    children: er("shared.payment_calculator.select_transaction_amount")
                                                })
                                            }), (0, t.jsxs)(_.P6, {
                                                className: b()("p-2", "flex", "justify-between", "items-center"),
                                                children: [(0, t.jsx)(_.m5, {
                                                    color: "primary",
                                                    onClick: ev,
                                                    "data-testid": "subtractButton",
                                                    children: (0, t.jsx)(d.Z, {})
                                                }), (0, t.jsxs)(C.zx, {
                                                    onClick: () => {
                                                        es.current.focus(), ec()
                                                    },
                                                    disableRipple: !0,
                                                    children: [eo && (0, t.jsx)("span", {
                                                        className: "bodyHeavyFont text-SnapGreen self-center",
                                                        children: "$"
                                                    }), (0, t.jsx)(h.Z, {
                                                        type: "Number",
                                                        ref: es,
                                                        inputProps: {
                                                            min: 0,
                                                            max: 5e3
                                                        },
                                                        className: b()(eo ? "bodyHeavyFont text-SnapGreen self-center" : "absolute opacity-0"),
                                                        value: eu,
                                                        onChange: e => {
                                                            var l;
                                                            ep(ed(null == e ? void 0 : null === (l = e.target) || void 0 === l ? void 0 : l.value))
                                                        }
                                                    }), !eo && (0, t.jsx)(p.Z, {
                                                        className: "bodyHeavyFont text-SnapGreen self-center",
                                                        children: i.oB.format(eu)
                                                    })]
                                                }), (0, t.jsx)(_.m5, {
                                                    color: "primary",
                                                    onClick: eb,
                                                    "data-testid": "addButton",
                                                    children: (0, t.jsx)(c.Z, {})
                                                })]
                                            }), (0, t.jsxs)(p.Z, {
                                                variant: "subtitle2",
                                                className: "mt-2 mb-5 text-center text-SnapGrey400",
                                                children: [(0, t.jsxs)("span", {
                                                    className: b()(eu < 150 && "text-SnapError"),
                                                    children: [er("shared.min"), ". $150"]
                                                }), " ", "/", " ", (0, t.jsxs)("span", {
                                                    className: b()(eu > 5e3 && "text-SnapError"),
                                                    children: [er("shared.max"), ". $5,000"]
                                                })]
                                            }), (0, t.jsxs)(u.Z, {
                                                children: [(0, t.jsx)(p.Z, {
                                                    variant: "subtitle2",
                                                    className: "font-bold pb-2 uppercase",
                                                    children: er("shared.payment_calculator.frequency_of_pay")
                                                }), (0, t.jsx)(_.qO, {
                                                    className: b()("mb-5", "flex-wrap"),
                                                    children: j.J.map(e => (0, n.createElement)(C.ZP, { ...e,
                                                        key: null == e ? void 0 : e.value,
                                                        onClick: () => ef(e),
                                                        selected: (null == ex ? void 0 : ex.value) === e.value,
                                                        label: er("shared.payment_calculator.frequency_buttons.".concat(null == e ? void 0 : e.value))
                                                    }))
                                                })]
                                            })]
                                        }), (0, t.jsx)(N.Z, {
                                            data: em,
                                            selected: ex,
                                            isTablet: !0
                                        })]
                                    })
                                }), (0, t.jsx)(_.DV, {
                                    className: b()("mx-4", "my-8"),
                                    children: (0, t.jsx)(S.Z, {
                                        data: em,
                                        selected: ex
                                    })
                                })]
                            })]
                        })
                    }),
                    ek = "smallBodyMediumM_mktg no-underline font-normal mx-5 [&>sup>a]:mx-0 mt-5 visited:text-SnapNeutral300 ".concat(J ? (0, i.uu)(J).textColorClass : "text-SnapNeutral400"),
                    eZ = (0, t.jsx)("div", {
                        children: (0, t.jsxs)(u.Z, {
                            "data-testid": "payment-calculator-mobile",
                            "data-slice-index": E,
                            className: b()(null !== (l = (0, i.dF)(Y).backgroundColorClass) && void 0 !== l ? l : "bg-SnapNeutral950", "py-12"),
                            children: [(0, t.jsx)(s.g1, {
                                field: D,
                                options: {
                                    className: b()("smallHeadlineMediumH2_mktg", null !== (a = (0, i.uu)(R).textColorClass) && void 0 !== a ? a : "text-SnapWhite", "mx-5 mb-5")
                                },
                                "data-testid": "payment-calculator-header"
                            }), (0, t.jsx)(s.g1, {
                                field: O,
                                options: {
                                    className: b()("smallBodyRegularM_mktg", null !== (v = (0, i.uu)(A).textColorClass) && void 0 !== v ? v : "text-SnapNeutral300", "m-5")
                                },
                                "data-testid": "payment-calculator-description"
                            }), eC ? (0, t.jsx)(r.YS, {
                                retryMethod: eh,
                                className: b()("bg-transparent")
                            }) : (0, t.jsxs)(t.Fragment, {
                                children: [(0, t.jsxs)(u.Z, {
                                    className: b()("mx-5 my-8 h-auto px-5 py-6 bg-SnapNeutral900 rounded-[20px] ", "border-SnapNeutral800 border-solid border-4 "),
                                    "data-testid": "payment-calculator-input-card",
                                    children: [(0, t.jsx)("div", {
                                        className: b()("smallHeadlineMediumH6_mktg", null !== (k = (0, i.uu)($).textColorClass) && void 0 !== k ? k : "text-SnapWhite"),
                                        children: er("shared.payment_calculator.select_transaction_amount")
                                    }), (0, t.jsx)("div", {
                                        className: b()("smallDisplayMediumXL_mktg", null !== (Z = (0, i.uu)($).textColorClass) && void 0 !== Z ? Z : "text-SnapWhite", "mt-7"),
                                        children: i.oB.format(eu)
                                    }), (0, t.jsx)(_.ng, {
                                        "data-testid": "payment-calculator-slider",
                                        value: eu,
                                        onChange: (e, l) => {
                                            ep(l)
                                        },
                                        "aria-label": "input-slider",
                                        step: 25,
                                        min: 150,
                                        max: 5e3,
                                        slider_highlight_color: U,
                                        slider_background_color: X,
                                        className: b()("mt-7")
                                    }), (0, t.jsx)("div", {
                                        className: b()("smallHeadlineMediumH6_mktg", null !== (w = (0, i.uu)($).textColorClass) && void 0 !== w ? w : "text-SnapWhite", "mt-7"),
                                        children: er("shared.payment_calculator.frequency_of_pay")
                                    }), (0, t.jsx)(u.Z, {
                                        className: b()("flex flex-wrap gap-2 place-content-between mt-5 p-2 rounded-xl", "bg-SnapNeutral800"),
                                        children: j.J.map(e => {
                                            var l, a;
                                            return (0, n.createElement)(C.wB, { ...e,
                                                key: null == e ? void 0 : e.value,
                                                onClick: () => ef(e),
                                                selected: (null == ex ? void 0 : ex.value) === e.value,
                                                label: er("shared.payment_calculator.frequency_buttons.".concat(null == e ? void 0 : e.value)),
                                                className: b()("smallSubtitleMediumS_mktg", "flex items-center pr-1 py-2 w-full rounded-lg cursor-pointer", e.value === (null == ex ? void 0 : ex.value) ? null !== (l = (0, i.dF)(Q).backgroundColorClass) && void 0 !== l ? l : "bg-SnapBlue" : "bg-SnapNeutral900", e.value !== (null == ex ? void 0 : ex.value) ? null !== (a = (0, i.uu)(K).textColorClass) && void 0 !== a ? a : "text-SnapNeutral400" : "text-SnapWhite")
                                            })
                                        })
                                    })]
                                }), (0, t.jsxs)("div", {
                                    className: b()("flex flex-col space-y-[2px] mx-5"),
                                    "data-testid": "payment-calculator-output-card",
                                    children: [(0, t.jsxs)("div", {
                                        className: b()("flex flex-1 justify-center", null !== (M = (0, i.dF)(ee).backgroundColorClass) && void 0 !== M ? M : "bg-SnapNeutral800", "rounded-t-[20px]"),
                                        children: [(0, t.jsx)(y.default, {
                                            src: "/assets/icons/payment-calculator/sparkle.svg",
                                            alt: "sparkle",
                                            height: 45,
                                            width: 40,
                                            className: b()("-scale-x-100")
                                        }), (0, t.jsxs)("div", {
                                            className: b()("flex flex-col w-3/5 gap-3 flex-wrap mt-6 mb-5"),
                                            children: [(0, t.jsx)("div", {
                                                className: b()("smallSubtitleMediumM_mktg", null !== (B = (0, i.uu)(el).textColorClass) && void 0 !== B ? B : "text-SnapWhite", "flex items-center justify-center"),
                                                children: er("shared.payment_calculator.payment_plan")
                                            }), (0, t.jsxs)("div", {
                                                className: b()("flex flex-col items-center gap-1"),
                                                children: [(0, t.jsx)("div", {
                                                    className: b()("smallDisplayMediumXL_mktg", null !== (W = (0, i.uu)(ea).textColorClass) && void 0 !== W ? W : "text-SnapWhite"),
                                                    children: i.oB.format(null == em ? void 0 : em.paymentScheduleAmount)
                                                }), (0, t.jsx)("div", {
                                                    className: b()(null !== (H = (0, i.uu)(el).textColorClass) && void 0 !== H ? H : "text-SnapWhite"),
                                                    children: er("shared.payment_calculator.frequency_buttons.".concat(null == ex ? void 0 : ex.value))
                                                })]
                                            })]
                                        }), (0, t.jsx)(y.default, {
                                            src: "/assets/icons/payment-calculator/sparkle.svg",
                                            alt: "sparkle",
                                            height: 45,
                                            width: 40
                                        })]
                                    }), (0, t.jsxs)("div", {
                                        className: b()("flex space-x-[2px]"),
                                        children: [(0, t.jsxs)("div", {
                                            className: b()("flex flex-1 flex-col items-center gap-1 px-2 py-3 rounded-bl-[20px]", null !== (P = (0, i.dF)(ee).backgroundColorClass) && void 0 !== P ? P : "bg-SnapNeutral800"),
                                            children: [(0, t.jsx)("div", {
                                                className: b()("smallSubtitleRegularS_mktg", null !== (q = (0, i.uu)(el).textColorClass) && void 0 !== q ? q : "text-SnapWhite", "text-center"),
                                                children: er("shared.payment_calculator.number_of_payments")
                                            }), (0, t.jsx)("div", {
                                                className: b()("smallHeadlineMediumH4_mktg", null !== (L = (0, i.uu)(ea).textColorClass) && void 0 !== L ? L : "text-SnapWhite", "text-center"),
                                                "data-testid": "payment-calculator-frequency",
                                                children: null == ex ? void 0 : ex.frequency
                                            })]
                                        }), (0, t.jsxs)("div", {
                                            className: b()("flex flex-1 flex-col items-center gap-1 px-2 py-3 rounded-br-[20px]", null !== (G = (0, i.dF)(ee).backgroundColorClass) && void 0 !== G ? G : "bg-SnapNeutral800"),
                                            children: [(0, t.jsx)("div", {
                                                className: b()("smallSubtitleRegularS_mktg", null !== (F = (0, i.uu)(el).textColorClass) && void 0 !== F ? F : "text-SnapWhite", "text-center"),
                                                children: er("shared.payment_calculator.total_payments")
                                            }), (0, t.jsx)("div", {
                                                className: b()("smallHeadlineMediumH4_mktg", null !== (T = (0, i.uu)(ea).textColorClass) && void 0 !== T ? T : "text-SnapWhite", "text-center"),
                                                "data-testid": "payment-calculator-total-cost",
                                                children: i.oB.format(null == em ? void 0 : em.totalCost)
                                            })]
                                        })]
                                    })]
                                })]
                            }), (0, t.jsx)("div", {
                                "data-testid": "payment-calculator-disclaimer",
                                children: (0, t.jsx)(s.g1, {
                                    field: V,
                                    options: {
                                        className: ek
                                    }
                                })
                            })]
                        })
                    });
                return (0, t.jsx)("div", {
                    className: en,
                    children: "newHomepageDesign" === et ? eZ : e_
                })
            }
        },
        8576: function(e, l, a) {
            var t = a(57437),
                n = a(14595),
                r = a(7999),
                s = a(80511),
                o = a(9772),
                i = a.n(o),
                c = a(18087),
                d = a(50360),
                u = a(71141),
                p = a(93939),
                m = a(35912);
            let x = e => {
                let {
                    selected: l,
                    data: a,
                    payments: o,
                    translate: c,
                    isPaymentEstimator: x
                } = e, {
                    tracking: h
                } = (0, u.E)();
                return (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)(n.Z, {}), (0, t.jsxs)(m.uB, {
                        children: [(0, t.jsxs)(r.Z, {
                            className: i()("flex", "justify-between", "items-center", "my-4"),
                            children: [(0, t.jsx)(m.xC, {
                                variant: "subtitle2",
                                className: "font-bold pb-2 uppercase",
                                children: c("shared.payment_calculator.payment_plan")
                            }), (0, t.jsxs)(r.Z, {
                                children: [x ? (0, t.jsx)("div", {
                                    className: "headingL text-SnapBlue text-right",
                                    children: o
                                }) : (0, t.jsx)(m._l, {
                                    children: o
                                }), (0, t.jsx)(m.n, {
                                    variant: "subtitle2",
                                    className: i()("font-bold pb-2 uppercase", {
                                        "tagSmallFont text-right": x
                                    }),
                                    children: c("shared.payment_calculator.frequency_buttons.".concat(null == l ? void 0 : l.value))
                                })]
                            })]
                        }), (0, t.jsx)(n.Z, {}), (0, t.jsxs)(r.Z, {
                            className: i()("flex", "justify-between", "items-center", "my-4"),
                            children: [(0, t.jsx)(s.Z, {
                                variant: "subtitle2",
                                className: "font-bold pb-2 uppercase",
                                children: c("shared.payment_calculator.number_of_payments")
                            }), (0, t.jsx)(m.ZO, {
                                className: i()(x ? "headingMHeavy" : "headingL", "text-SnapBlue"),
                                children: null == l ? void 0 : l.frequency
                            })]
                        }), (0, t.jsx)(n.Z, {}), (0, t.jsxs)(r.Z, {
                            className: i()("flex", "justify-between", "items-center", "my-4"),
                            children: [(0, t.jsx)(s.Z, {
                                variant: "subtitle2",
                                className: "font-bold pb-2 uppercase",
                                children: c("shared.payment_calculator.total_payments")
                            }), (0, t.jsx)(m.ZO, {
                                className: i()(x ? "headingMHeavy" : "headingL", "text-SnapBlue"),
                                children: d.oB.format(null == a ? void 0 : a.totalCost)
                            })]
                        }), x ? null : (0, t.jsx)(p.VD, {
                            "data-testid": "apply-btn",
                            className: i()("w-full", "mt-2"),
                            onClick: () => {
                                h.logClickEvent({
                                    click_type: "cta",
                                    click_value: c("shared.apply_now"),
                                    placement: "calculator"
                                })
                            },
                            children: c("shared.apply_now")
                        })]
                    })]
                })
            };
            l.Z = function(e) {
                let l = (0, c.useTranslations)(),
                    {
                        selected: a,
                        data: n,
                        isTablet: o,
                        isPaymentEstimator: h
                    } = e,
                    f = d.oB.format(null == n ? void 0 : n.paymentScheduleAmount),
                    {
                        tracking: v
                    } = (0, u.E)();
                return o ? (0, t.jsx)(x, {
                    isPaymentEstimator: h,
                    ...e,
                    payments: f,
                    translate: l
                }) : (0, t.jsxs)(m.uB, {
                    children: [(0, t.jsx)(s.Z, {
                        variant: "subtitle2",
                        className: "font-bold pb-2 uppercase leading-4",
                        children: l("shared.payment_calculator.payment_plan")
                    }), (0, t.jsx)(m._l, {
                        children: f
                    }), (0, t.jsx)(m.n, {
                        variant: "subtitle2",
                        className: "font-bold pb-8 uppercase",
                        children: l("shared.payment_calculator.frequency_buttons.".concat(null == a ? void 0 : a.value))
                    }), (0, t.jsxs)(r.Z, {
                        className: i()("flex", "justify-between"),
                        children: [(0, t.jsxs)(r.Z, {
                            className: i()("flex", "flex-col", "justify-between"),
                            children: [(0, t.jsx)(s.Z, {
                                variant: "subtitle2",
                                className: "font-bold pb-2 uppercase",
                                children: l("shared.payment_calculator.number_of_payments")
                            }), (0, t.jsx)(m.ZO, {
                                className: i()("headingL", "text-SnapBlue"),
                                children: null == a ? void 0 : a.frequency
                            })]
                        }), (0, t.jsxs)(r.Z, {
                            className: "flex flex-col justify-between",
                            children: [(0, t.jsx)(s.Z, {
                                variant: "subtitle2",
                                className: "font-bold pb-2 uppercase",
                                children: l("shared.payment_calculator.total_payments")
                            }), (0, t.jsx)(m.ZO, {
                                className: i()("headingL", "text-SnapBlue"),
                                children: d.oB.format(null == n ? void 0 : n.totalCost)
                            })]
                        })]
                    }), (0, t.jsx)(p.VD, {
                        "data-testid": "apply-btn",
                        className: i()("w-full", "mt-8"),
                        onClick: () => {
                            v.logClickEvent({
                                click_type: "cta",
                                click_value: l("shared.apply_now"),
                                placement: "calculator"
                            })
                        },
                        children: l("shared.apply_now")
                    })]
                })
            }
        },
        35912: function(e, l, a) {
            a.d(l, {
                DV: function() {
                    return _
                },
                Eq: function() {
                    return f
                },
                Kl: function() {
                    return y
                },
                My: function() {
                    return C
                },
                P6: function() {
                    return Z
                },
                W0: function() {
                    return x
                },
                ZO: function() {
                    return p
                },
                _l: function() {
                    return d
                },
                a0: function() {
                    return b
                },
                cH: function() {
                    return h
                },
                kp: function() {
                    return m
                },
                m5: function() {
                    return w
                },
                n: function() {
                    return u
                },
                ng: function() {
                    return j
                },
                qH: function() {
                    return g
                },
                qO: function() {
                    return v
                },
                uB: function() {
                    return N
                },
                xC: function() {
                    return k
                },
                xo: function() {
                    return S
                }
            });
            var t = a(7999),
                n = a(80511),
                r = a(45174),
                s = a(60335),
                o = a(48024),
                i = a(74573),
                c = a(50360);
            let d = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        fontWeight: 700,
                        fontSize: l.spacing(9),
                        color: i.colors.SnapBlue,
                        lineHeight: "84px",
                        [l.breakpoints.down("sm")]: {
                            fontSize: l.spacing(4),
                            lineHeight: "40px"
                        }
                    }
                }),
                u = (0, o.ZP)(n.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        lineHeight: "16px",
                        color: i.colors.SnapGrey500,
                        [l.breakpoints.down("sm")]: {
                            color: i.colors.SnapGrey400,
                            fontSize: 10
                        }
                    }
                }),
                p = (0, o.ZP)(n.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        [l.breakpoints.down("sm")]: {
                            fontSize: l.spacing(3),
                            lineHeight: "36px"
                        }
                    }
                }),
                m = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        backgroundColor: i.colors.SnapGrey200,
                        border: "1px solid ".concat(i.colors.SnapGrey300),
                        height: 56,
                        width: "100%",
                        borderRadius: "6px 6px 0px 0px",
                        display: "flex"
                    }
                }),
                x = (0, o.ZP)(n.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        fontSize: 24,
                        fontWeight: 700,
                        color: i.colors.SnapGreen,
                        lineHeight: "40px",
                        alignSelf: "center",
                        marginLeft: l.spacing(2)
                    }
                }),
                h = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        display: "flex",
                        flexDirection: "column",
                        paddingBottom: l.spacing(6)
                    }
                }),
                f = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        display: "flex",
                        width: "100%",
                        justifyContent: "space-between",
                        marginBottom: l.spacing(1)
                    }
                }),
                v = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        display: "flex",
                        justifyContent: "space-between",
                        [l.breakpoints.down("sm")]: {
                            rowGap: 12
                        },
                        [l.breakpoints.down("md")]: {
                            columnGap: 12
                        }
                    }
                }),
                b = (0, o.ZP)(n.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        marginBottom: l.spacing(2)
                    }
                }),
                g = (0, o.ZP)("div")(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        color: i.colors.SnapGrey400
                    }
                }),
                y = (0, o.ZP)(r.ZP)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        "& .Mui-focusVisible": {
                            boxShadow: "none !important"
                        },
                        "& .MuiSlider-thumb": {
                            border: "2px solid ".concat(l.palette.common.white),
                            height: 16,
                            width: 16,
                            marginLeft: -l.spacing(1),
                            "&:hover": {
                                boxShadow: "none"
                            }
                        },
                        "& .MuiSlider-rail": {
                            backgroundColor: i.colors.SnapGrey300,
                            height: 4,
                            opacity: 1
                        },
                        "& .MuiSlider-track": {
                            height: 4
                        },
                        "&": {
                            paddingTop: 0,
                            marginTop: -8
                        }
                    }
                }),
                j = (0, o.ZP)(r.ZP)(e => {
                    var l, a, t, n, r;
                    let {
                        slider_background_color: s,
                        slider_highlight_color: o
                    } = e;
                    return {
                        "& .MuiSlider-root": {
                            color: "transparent",
                            backgroundColor: "transparent",
                            height: "8px"
                        },
                        "& .MuiSlider-rail": {
                            backgroundColor: null !== (l = (0, c.bu)(s)) && void 0 !== l ? l : i.colors.SnapNeutral700,
                            color: null !== (a = (0, c.bu)(s)) && void 0 !== a ? a : i.colors.SnapNeutral700,
                            height: "8px"
                        },
                        "& .MuiSlider-track": {
                            backgroundColor: null !== (t = (0, c.bu)(o)) && void 0 !== t ? t : i.colors.SnapBlue,
                            color: null !== (n = (0, c.bu)(o)) && void 0 !== n ? n : i.colors.SnapBlue,
                            height: "8px"
                        },
                        "& .MuiSlider-thumb": {
                            height: "20px",
                            width: "20px",
                            backgroundColor: null !== (r = (0, c.bu)(o)) && void 0 !== r ? r : i.colors.SnapBlue,
                            borderWidth: "4px",
                            borderStyle: "solid",
                            borderColor: i.colors.SnapWhite,
                            "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
                                boxShadow: "inherit"
                            },
                            "&::before": {
                                display: "none"
                            }
                        }
                    }
                }),
                S = (0, o.ZP)(r.ZP)(e => {
                    var l, a, t, n, r, s, o, d;
                    let {
                        slider_background_color: u,
                        slider_highlight_color: p,
                        input_card_text_color: m
                    } = e;
                    return {
                        "& .MuiSlider-root": {
                            color: "transparent",
                            backgroundColor: "transparent",
                            height: "8px"
                        },
                        "& .MuiSlider-rail": {
                            backgroundColor: null !== (l = (0, c.bu)(u)) && void 0 !== l ? l : i.colors.SnapNeutral700,
                            color: null !== (a = (0, c.bu)(u)) && void 0 !== a ? a : i.colors.SnapNeutral700,
                            height: "8px"
                        },
                        "& .MuiSlider-track": {
                            backgroundColor: null !== (t = (0, c.bu)(p)) && void 0 !== t ? t : i.colors.SnapBlue,
                            color: null !== (n = (0, c.bu)(p)) && void 0 !== n ? n : i.colors.SnapBlue,
                            height: "8px"
                        },
                        "& .MuiSlider-thumb": {
                            height: "20px",
                            width: "20px",
                            backgroundColor: null !== (r = (0, c.bu)(p)) && void 0 !== r ? r : i.colors.SnapBlue,
                            borderWidth: "4px",
                            borderStyle: "solid",
                            borderColor: i.colors.SnapWhite,
                            "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
                                boxShadow: "inherit"
                            },
                            "&::before": {
                                display: "none"
                            }
                        },
                        "& .MuiSlider-mark, & .MuiSlider-markActive": {
                            marginTop: "14px",
                            backgroundColor: null !== (s = (0, c.bu)(u)) && void 0 !== s ? s : i.colors.SnapNeutral700,
                            color: null !== (o = (0, c.bu)(u)) && void 0 !== o ? o : i.colors.SnapNeutral700,
                            height: "16px",
                            width: "1px"
                        },
                        "& .MuiSlider-markLabel, & .MuilSlider-markLabelActive": {
                            marginTop: "6px",
                            color: null !== (d = (0, c.bu)(m)) && void 0 !== d ? d : i.colors.SnapWhite
                        },
                        '& .MuiSlider-markLabel[data-index="0"]': {
                            left: "2.5% !important"
                        },
                        '& .MuiSlider-markLabel[data-index="4"]': {
                            left: "97% !important"
                        }
                    }
                }),
                C = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        flex: 6,
                        [l.breakpoints.down("md")]: {
                            marginBottom: l.spacing(3)
                        }
                    }
                }),
                N = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        flex: 3
                    }
                }),
                _ = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        color: l.palette.common.white
                    }
                }),
                k = (0, o.ZP)(n.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        fontSize: 14
                    }
                }),
                Z = (0, o.ZP)(t.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        backgroundColor: i.colors.SnapGrey100,
                        borderRadius: 6
                    }
                }),
                w = (0, o.ZP)(s.Z)(e => {
                    let {
                        theme: l
                    } = e;
                    return {
                        border: "2px solid",
                        height: l.spacing(4),
                        width: l.spacing(4)
                    }
                })
        }
    }
]);