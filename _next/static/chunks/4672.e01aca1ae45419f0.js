! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            a = Error().stack;
        a && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[a] = "16458a33-f5ef-4f8f-a21e-354767c535a3", e._sentryDebugIdIdentifier = "sentry-dbid-16458a33-f5ef-4f8f-a21e-354767c535a3")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4672], {
        18368: function(e, a, s) {
            var t = {
                "./en-US.json": 96274,
                "./es-US.json": 34343
            };

            function n(e) {
                return s(r(e))
            }

            function r(e) {
                if (!s.o(t, e)) {
                    var a = Error("Cannot find module '" + e + "'");
                    throw a.code = "MODULE_NOT_FOUND", a
                }
                return t[e]
            }
            n.keys = function() {
                return Object.keys(t)
            }, n.resolve = r, e.exports = n, n.id = 18368
        },
        14672: function(e, a, s) {
            "use strict";
            s.r(a), s.d(a, {
                MerchantShortFormDialog: function() {
                    return _
                },
                default: function() {
                    return j
                }
            });
            var t = s(57437),
                n = s(50360),
                r = s(53738),
                i = s(67198),
                o = s(67753),
                l = s(45223),
                m = s(2669),
                d = s(9772),
                u = s.n(d),
                c = s(18087),
                p = s(2265),
                h = s(39343),
                f = s(16632),
                b = s(26852);
            let x = f.Ry().shape({
                firstName: f.Z_().required(i.S_).clearParams(),
                lastName: f.Z_().required(i.S_).clearParams(),
                businessName: f.Z_().required(i.S_).clearParams(),
                email: f.Z_().required(i.S_).email(i.xK),
                phoneNumber: f.Z_().required(i.S_).digitsOnly().length(10, i.yH),
                isSmsMarketingOptIn: f.O7().required(i.S_)
            });

            function g(e) {
                let {
                    onSubmitSuccess: a,
                    onSubmitError: s
                } = e, i = (0, n.tJ)(), d = (0, c.useTranslations)("forms_merchant_short_form"), f = (0, m.useHandHeld)(), {
                    createMerchantLead: g,
                    createMerchantLeadLoading: N
                } = (0, r.xd)(d, () => {
                    a(!0), s(!1)
                }, () => {
                    s(!0)
                }), {
                    setValue: y,
                    handleSubmit: S,
                    control: _,
                    formState: {
                        isValid: j
                    }
                } = (0, h.cI)({
                    defaultValues: {
                        firstName: "",
                        lastName: "",
                        businessName: "",
                        email: "",
                        phoneNumber: "",
                        isSmsMarketingOptIn: !1
                    },
                    mode: "all",
                    resolver: (0, o.X)(x)
                }), v = (0, h.qo)({
                    control: _,
                    name: "isSmsMarketingOptIn",
                    defaultValue: !1
                }), O = async e => {
                    g({
                        formName: "SHORT_FORM",
                        data: e
                    })
                }, k = (0, p.useMemo)(() => j && (0, t.jsx)(b.Q, {
                    marketingOptIn: v,
                    onChange: () => {
                        y("isSmsMarketingOptIn", !v, {
                            shouldValidate: !0,
                            shouldDirty: !0
                        })
                    },
                    phoneNumber: _._formValues.phoneNumber || ""
                }), [_._formValues.phoneNumber, j, v, y]);
                return (0, t.jsxs)("form", {
                    "data-testid": "merchantShortForm",
                    onSubmit: S(O),
                    children: [i && "" !== i ? (0, t.jsx)("input", {
                        type: "hidden",
                        id: "gcl_aw_cookie",
                        value: i
                    }) : null, (0, t.jsxs)("div", {
                        className: "row m-0",
                        children: [(0, t.jsx)("div", {
                            className: "md:w-1/2 md:pr-8 px-0",
                            children: (0, t.jsx)(l.JO, {
                                name: "firstName",
                                control: _,
                                className: "w-full",
                                render: (e, a) => (0, t.jsx)(m.TextField, { ...e,
                                    fullWidth: !0,
                                    label: d("firstName"),
                                    error: a,
                                    "data-testid": "firstNameTextField",
                                    inputProps: {
                                        maxLength: 100
                                    }
                                })
                            })
                        }), (0, t.jsx)("div", {
                            className: "md:w-1/2 md:pr-0 md:mr-0 px-0",
                            children: (0, t.jsx)(l.JO, {
                                name: "lastName",
                                control: _,
                                className: "w-full",
                                render: (e, a) => (0, t.jsx)(m.TextField, { ...e,
                                    fullWidth: !0,
                                    label: d("lastName"),
                                    error: a,
                                    "data-testid": "lastNameTextField",
                                    inputProps: {
                                        maxLength: 100
                                    }
                                })
                            })
                        })]
                    }), (0, t.jsx)("div", {
                        className: "row m-0 lg:p-0",
                        children: (0, t.jsx)("div", {
                            className: "w-full px-0",
                            children: (0, t.jsx)(l.JO, {
                                name: "businessName",
                                control: _,
                                className: "w-full",
                                render: (e, a) => (0, t.jsx)(m.TextField, { ...e,
                                    fullWidth: !0,
                                    label: d("businessName"),
                                    error: a,
                                    "data-testid": "businessNameTextField",
                                    inputProps: {
                                        maxLength: 100
                                    }
                                })
                            })
                        })
                    }), (0, t.jsxs)("div", {
                        className: "row m-0 p-0",
                        children: [(0, t.jsx)("div", {
                            className: "md:w-1/2 md:pr-8 px-0",
                            children: (0, t.jsx)(l.JO, {
                                name: "email",
                                control: _,
                                className: "w-full",
                                render: (e, a) => (0, t.jsx)(m.TextField, { ...e,
                                    fullWidth: !0,
                                    label: d("email"),
                                    error: a,
                                    "data-testid": "emailTextField",
                                    inputProps: {
                                        maxLength: 50
                                    }
                                })
                            })
                        }), (0, t.jsx)("div", {
                            className: "md:w-1/2 md:pr-0 px-0",
                            children: (0, t.jsx)(l.JO, {
                                name: "phoneNumber",
                                control: _,
                                className: "w-full",
                                render: (e, a) => (0, t.jsx)(m.FormattedTextField, { ...e,
                                    fullWidth: !0,
                                    label: d("phoneNumber"),
                                    error: a,
                                    mask: "000-000-0000",
                                    isPassword: !1,
                                    maskedValue: !1,
                                    "data-testid": "phoneNumberTextField",
                                    inputProps: {
                                        maxLength: 10
                                    }
                                })
                            })
                        }), (0, t.jsx)("div", {
                            className: "h-6"
                        }), f && k]
                    }), (0, t.jsxs)("div", {
                        className: "row m-0 absolute bottom-0 w-full left-0 bg-white p-4 md:p-6 z-10",
                        children: [!f && k, (0, t.jsx)("p", {
                            "data-testid": "optInConsentText",
                            className: u()("md:mt-5 mt-3 px-0 text-SnapGrey500 secondaryFont"),
                            children: (0, t.jsx)("span", {
                                children: d.rich("optInConsent", {
                                    submit: e => (0, t.jsx)("span", {
                                        className: "text-SnapGreen500 font-bold",
                                        children: e
                                    })
                                })
                            })
                        }), (0, t.jsx)("div", {
                            className: "flex flex-col md:flex-row px-0",
                            children: (0, t.jsx)(m.Button, {
                                "data-testid": "submitButton",
                                type: "submit",
                                variant: "primary",
                                disabled: !j || N,
                                className: "w-full p-3",
                                children: d("submitButton")
                            })
                        })]
                    })]
                })
            }(0, n.zc)("forms_merchant_short_form", e => s(18368)("./".concat(e, ".json")));
            var N = s(39362),
                y = s(71141),
                S = s(4840);

            function _() {
                let e = (0, m.useHandHeld)(),
                    [a, s] = (0, p.useState)(!1),
                    [n, r] = (0, p.useState)(!1),
                    {
                        tracking: i
                    } = (0, y.E)(),
                    {
                        show: o,
                        setShow: l
                    } = (0, N.VD)(),
                    d = (0, c.useTranslations)("short_form_dialog"),
                    u = (0, p.useCallback)(() => {
                        l(!1), r(!1), s(!1), null == i || i.logClickEvent({
                            click_value: "close",
                            click_type: "button",
                            placement: "request details modal"
                        })
                    }, [l, i]);
                return (0, t.jsxs)(m.SnapDialog, {
                    titleAlignment: "start",
                    dialogPaperClasses: a ? "" : "pb-24",
                    hideCloseButton: !!a,
                    dialogContentClasses: a ? "" : "h-[620px]",
                    title: a ? "" : d("dialogTitle"),
                    id: "merchant-short-form-dialog",
                    "data-testid": "merchantShortFormDialog",
                    open: o,
                    fullScreenOnMobile: !a,
                    centered: !0,
                    onClose: (e, a) => {
                        a && "backdropClick" !== a && u()
                    },
                    maxWidth: "md",
                    PaperProps: a ? {
                        style: {
                            background: "linear-gradient(0deg, #FFF 70%, #1B844A 0%)"
                        }
                    } : {
                        sx: {
                            width: e ? "auto" : "842px",
                            height: e ? "auto" : "756px"
                        }
                    },
                    children: [!a && (0, t.jsxs)("div", {
                        className: "flex flex-col flex-row sm:pb-40 md:pb-0",
                        children: [n && (0, t.jsx)("div", {
                            className: "pt-4",
                            children: (0, t.jsx)(m.InlineStatusMessage, {
                                type: "error",
                                text: d("formSubmissionFailed"),
                                visible: n,
                                title: d("formSubmissionFailedTitle")
                            })
                        }), (0, t.jsx)("h2", {
                            className: "headingM md:mt-0 md:mb-6 sm:mt-5 sm:mb-7 text-SnapGrey500",
                            "data-testid": "dialogHeaderText",
                            children: d("headerText")
                        }), (0, t.jsx)("div", {
                            children: (0, t.jsx)(g, {
                                onSubmitSuccess: s,
                                onSubmitError: r
                            })
                        })]
                    }), a && (0, t.jsx)(S.b, {
                        onClose: u
                    })]
                })
            }
            var j = _
        },
        26852: function(e, a, s) {
            "use strict";
            s.d(a, {
                Q: function() {
                    return l
                }
            });
            var t = s(57437),
                n = s(94401),
                r = s(18694),
                i = s(11929),
                o = s(18087);
            let l = e => {
                let {
                    marketingOptIn: a,
                    onChange: s,
                    phoneNumber: l,
                    className: m = ""
                } = e, d = (0, o.useTranslations)("forms_merchant_short_form");
                return (0, t.jsx)("div", {
                    className: "px-0 ".concat(m),
                    children: (0, t.jsxs)("div", {
                        "data-testid": "smsOptInMessage",
                        className: "rounded-[4px] bg-[#EAF2FF] p-4",
                        children: [(0, t.jsx)("span", {
                            className: "smallHeadlineMediumH6_mktg font-bold text-SnapGrey500",
                            children: d("commOptInLabel")
                        }), (0, t.jsx)(r.Z, {
                            sx: {
                                alignItems: "flex-start"
                            },
                            className: "mr-0 mt-3",
                            control: (0, t.jsx)(i.Z, {
                                className: "py-0 pr-2",
                                name: "isSmsMarketingOptIn",
                                "data-testid": "smsMarketingOptInCheckbox",
                                checked: a,
                                onChange: () => {
                                    s()
                                }
                            }),
                            label: (0, t.jsx)("p", {
                                className: "pl-2 mb-0 text-SnapGrey500 secondaryFont",
                                children: (0, t.jsx)("span", {
                                    children: d.rich("marketingOptInHint", {
                                        mobilePhone: () => (0, t.jsx)("span", {
                                            className: "text-SnapGreen500 font-bold",
                                            children: (0, n.CN)(l, {
                                                useBrackets: !1
                                            })
                                        })
                                    })
                                })
                            })
                        })]
                    })
                })
            }
        },
        96274: function(e) {
            "use strict";
            e.exports = JSON.parse('{"businessName":"Business Name *","firstName":"Business Owner First Name *","lastName":"Business Owner Last Name *","email":"Email *","phoneNumber":"Phone number*","submitButton":"Submit","successTitle":"Details are on the way","successDescription":"We’re sending information to the email address you gave us. One of our team members may also give you a call. Snap Finance is looking forward to partnering with your business.","merchant_lead_source":{"SHORT_FORM":"com partner page short form"},"merchant_lead_error":{"SHORT_FORM":"partner short form submission error"},"formSubmissionFailed":"Please review your application and re-submit.","commOptInLabel":"Communications Opt-In","marketingOptInHint":"I would like to receive text messages and phone calls containing offers and updates about Snap’s financial products at the telephone number provided (<mobilePhone></mobilePhone>). Message frequency will vary. Message and data rates may apply. Reply HELP for help or STOP to cancel. I understand that Snap may use an automated system to send text messages and make marketing calls to the telephone number provided and that I am not required to agree to these terms in order to obtain any services from Snap.","optInConsent":"By clicking <submit>Submit</submit>, you agree to receiving emails from Snap Finance for marketing and operational purposes."}')
        },
        34343: function(e) {
            "use strict";
            e.exports = JSON.parse('{"businessName":"Nombre comercial *","firstName":"Nombre del propietario de la empresa *","lastName":"Apellido del propietario de la empresa *","email":"Correo electr\xf3nico *","phoneNumber":"N\xfamero de tel\xe9fono *","submitButton":"Submit","successTitle":"Details are on the way","successDescription":"We’re sending information to the email address you gave us. One of our team members may also give you a call. Snap Finance is looking forward to partnering with your business.","merchant_lead_source":{"SHORT_FORM":"com partner page short form"},"merchant_lead_error":{"SHORT_FORM":"partner short form submission error"},"formSubmissionFailed":"Please review your application and re-submit.","commOptInLabel":"Communications Opt-In","marketingOptInHint":"I would like to receive text messages and phone calls containing offers and updates about Snap’s financial products at the telephone number provided (<mobilePhone></mobilePhone>). Message frequency will vary. Message and data rates may apply. Reply HELP for help or STOP to cancel. I understand that Snap may use an automated system to send text messages and make marketing calls to the telephone number provided and that I am not required to agree to these terms in order to obtain any services from Snap.","optInConsent":"By clicking <submit>Submit</submit>, you agree to receiving emails from Snap Finance for marketing and operational purposes."}')
        }
    }
]);