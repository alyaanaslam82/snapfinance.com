function setCookie(e, t, o) {
    var a = new Date;
    a.setTime(a.getTime() + 24 * o * 60 * 60 * 1e3);
    var s = "expires=".concat(a.toUTCString());
    document.cookie = "".concat(e, "=").concat(t, ";").concat(s, ";path=/")
}
Kameleoon.API.Core.runWhenElementPresent('[data-testid*="logo"]', (() => {
    "/" === window.location.pathname || window.location.pathname.indexOf("home") > -1 ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("homepage") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("homepage"), window.location.pathname.indexOf("/how-it-works") > -1 || window.location.pathname.indexOf("/why-snap") > -1 ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("how-it-work") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("how-it-work"), window.location.pathname.indexOf("/find-stores") > -1 ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("find-stores") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("find-stores"), window.location.pathname.indexOf("/lto") > -1 ? (Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("info"), window.screen.width < 767 && Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("lto-mobile")) : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("info"), "/info/lto" === window.location.pathname ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("lto") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("lto"), "/info/lto-2" === window.location.pathname ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("lto-2") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("lto-2"), window.location.pathname.indexOf("/apply") > -1 ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("bm-apply") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("bm-apply"), window.location.pathname.indexOf("/sms") > -1 ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("bm-sms") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("bm-sms")
}), 200), Kameleoon.API.Core.runWhenElementPresent('header img[src*="/assets/global/logo"]', (() => {
    window.location.pathname.indexOf("/landing") > -1 ? Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("bm-landing") : Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("bm-landing")
}), 200), Kameleoon.API.Core.runWhenElementPresent('[class*="navigation_desktop"] [class*="desktop_navList"]', (() => {
    Kameleoon.API.Utils.addUniversalClickListener(document, (e => {
        const {
            target: t
        } = e;
        if (t.closest('[data-testid="reviewSection"] [class*="button_buttonVariantLink"]') && Kameleoon.API.Goals.processConversion("Read More on TrustPilot text link"), window.location.href.indexOf("/how-it-works") > -1) {
            const e = t.closest('[data-testid="PaymentCalculator2"] [data-testid="paymentCalculatorSlider"]'),
                o = t.closest('[data-testid="PaymentCalculator2"] .MuiButtonBase-root'),
                a = t.closest('[data-testid="PaymentCalculator2"] button[class*="button_button"]');
            (e || o || a) && Kameleoon.API.Goals.processConversion("Engagement with the calculator");
            t.closest('[href="/find-stores?industry=ALL"]') && Kameleoon.API.Goals.processConversion("See All Shopping Categories CTA click");
            t.closest('[data-testid="faqSection"] [href*="solutions"]') && Kameleoon.API.Goals.processConversion("Get Answers CTA click")
        }
        if (window.location.href.indexOf("/partner") > -1) {
            const e = t.closest('[class*="desktop_navList"] [data-testid="partner-button"]'),
                o = t.closest('.MuiPaper-elevation [class*="mobile_footer"] [data-testid="partner-button"]');
            (e || o) && Kameleoon.API.Goals.processConversion("Get Started CTA click (top nav)");
            t.closest('[data-testid="hero-secondary"] [label="Get Started"]') && Kameleoon.API.Goals.processConversion("Get Started CTA click (Hero)");
            t.closest('[data-testid="hero-secondary"] [label="Request Details"]') && Kameleoon.API.Goals.processConversion("Request Details CTA click");
            t.closest('[data-testid="hero-secondary-show-box"] [href*="apply"]') && Kameleoon.API.Goals.processConversion("Apply for Financing text link click");
            t.closest('[data-testid="hero-secondary-show-box"] [href*="login"]') && Kameleoon.API.Goals.processConversion("Go to Customer Portal text link click");
            t.closest('[data-testid="call-to-action"] [label="Partner With Us"]') && Kameleoon.API.Goals.processConversion("Partner With US CTA click (bottom of page)")
        }
    }))
}), 200), Kameleoon.API.Core.runWhenElementPresent('[class*="navigation_desktop"] [class*="desktop_navList"]', (() => {
    Kameleoon.API.Utils.querySelectorAll(".bm-goals-test")[0] || (Kameleoon.API.Utils.querySelectorAll("body")[0].classList.add("bm-goals-test"), window.fcWidget && window.fcWidget.on("widget:opened", (function(e) {
        window.fcWidget.isOpen() && Kameleoon.API.Goals.processConversion("Chatbot link")
    })))
}), 200), Kameleoon.API.Core.runWhenElementPresent("[class*='find-stores_storeLocatorBody']", (() => {
    Kameleoon.API.Utils.addUniversalClickListener(document, (function(e) {
        e.target.closest(".MuiPaper-elevation .MuiMenu-list .MuiButtonBase-root") && setTimeout((function() {
            setCookie("location", window.location.href, 365)
        }), 2e3)
    }))
}), 200), Kameleoon.API.Core.runWhenElementPresent('[data-testid*="logo"]', (() => {
    var e = window.location.pathname;
    if (Kameleoon.API.Utils.querySelectorAll(".bm-show-anti-spiff-banner")[0] && Kameleoon.API.Utils.querySelectorAll(".bm-spuff-banner")[0] && "/" !== e && "/how-it-works" !== e && "/find-stores" !== e) {
        Kameleoon.API.Utils.querySelectorAll(".bm-spuff-banner")[0].remove();
        var t = setInterval((() => {
            Kameleoon.API.Utils.querySelectorAll("body")[0].classList.remove("bm-show-anti-spiff-banner"), console.log("run")
        }), 100);
        setTimeout((() => {
            clearInterval(t)
        }), 2e3)
    }
}), 200), Kameleoon.API.Events.triggered.includes("Prequal Holdout") || Kameleoon.API.Core.runWhenConditionTrue((() => window.sessionStorage ? .getItem("experiment_result_website_visit")), (() => {
    const e = sessionStorage.getItem("experiment_result_website_visit");
    JSON.parse(e).MAEPL_ExperimentName_PreQualSplit && "Holdout" === JSON.parse(e).MAEPL_ExperimentName_PreQualSplit && Kameleoon.API.Events.trigger("Prequal Holdout")
}), 200);
try {
    var kameleoonEventsTracker = [{
            id: 309395,
            selector: "[class*='hero_slice'] button, .bm_slide_wrap .slide-cta .apply-cta"
        }, {
            id: 309396,
            selector: "[class*='hero_slice'] [href=\"/find-stores\"], .bm_slide_wrap .slide-cta .store-cta"
        }, {
            id: 310475,
            selector: '[class*="mobile-menu-item_navOption"] [href="/how-it-works"]'
        }, {
            id: 310475,
            selector: '[class*="desktop_navList"] [href="/how-it-works"]'
        }, {
            id: 310476,
            selector: '[class*="mobile-menu-item_navOption"]  [href="/find-stores"] '
        }, {
            id: 310476,
            selector: '[class*="desktop_navList"] [href="/find-stores"]'
        }, {
            id: 310477,
            selector: '[class*="mobile-menu-item_navOption"]  [href="/partner"]'
        }, {
            id: 310477,
            selector: '[class*="desktop_navList"] [href="/partner"]'
        }, {
            id: 310478,
            selector: '[class*="mobile-menu-item_navOption"]  [href*="/support/home"]'
        }, {
            id: 310478,
            selector: '[class*="desktop_navList"] [href*="/support/home"]'
        }, {
            id: 310479,
            selector: '[class*="slice-wrapper_wrapper"] [href="/how-it-works"]'
        }, {
            id: 310481,
            selector: '[data-testid="prismic-link"][href*="review"] [class*="button_buttonVariantPrimary"]'
        }, {
            id: 313869,
            selector: '[data-testid="applyMobileButton"]'
        }, {
            id: 313870,
            selector: '[data-testid*="call-to-action"] a[data-testid*="prismicButtonWithLink"]'
        }, {
            id: 313871,
            selector: '[data-testid*="faqSection"] [data-testid*="FaqButton"]'
        }, {
            id: 319005,
            selector: ".bm-snow-tire-container .bm-show-tire-button"
        }, {
            id: 319141,
            selector: ".bm-top-Categories-geotargeting .bm-top-cat-container .bm-tire a"
        }, {
            id: 319142,
            selector: ".bm-top-Categories-geotargeting .bm-top-cat-container .bm-jewelry a"
        }, {
            id: 321665,
            selector: ".bm-selectCatogory-banner .bm-go-btn"
        }, {
            id: 323171,
            selector: '[data-testid="hero-secondary"] [label="Apply Now"]'
        }, {
            id: 329348,
            selector: '[data-testid="call-to-action-button"] [data-testid="prismicButtonWithLink"]'
        }, {
            id: 335306,
            selector: '[data-testid="how-it-works-nav-option"][class*="mobile-menu-item"]'
        }, {
            id: 335306,
            selector: '[data-testid="how-it-works-nav-option"][class*="desktop-menu-item_navLink"]'
        }, {
            id: 335490,
            selector: '[data-testid="hero"] [data-testid="applyMobileButton"]'
        }, {
            id: 335490,
            selector: ".bm-hearer-sticky-cta"
        }, {
            id: 335490,
            selector: '[data-testid="hero-secondary"] .snap-background-color-sand [data-testid="apply-mobile-button-hero-secondary"] [data-testid="prismicButtonWithAction"]'
        }, {
            id: 335994,
            selector: '[data-testid="hero"] [data-testid="applyMobileButton"]'
        }, {
            id: 335994,
            selector: ".bm-hero-sticky-cta"
        }, {
            id: 337032,
            selector: '[data-testid*="hero"] [data-testid="applyButton"]'
        }, {
            id: 337032,
            selector: '[data-testid="apply-button"]'
        }, {
            id: 337032,
            selector: '[data-testid*="hero"] [data-testid="applyMobileButton"]   '
        }, {
            id: 337707,
            selector: '.how-it-work [data-testid="apply-button"]'
        }, {
            id: 337707,
            selector: '.how-it-work [label="Get Started"]'
        }, {
            id: 337707,
            selector: '.how-it-work [data-testid="cta-button"]'
        }, {
            id: 339344,
            selector: ".lto-mobile .bm-hero-nav-lto a"
        }, {
            id: 339344,
            selector: '.lto-mobile [data-testid="apply-button-hero-secondary"] [data-testid="prismicButtonWithAction"]'
        }, {
            id: 343384,
            selector: "h3.ng-star-inserted"
        }, {
            id: 343384,
            selector: '[data-testid="continue-button"]'
        }, {
            id: 348913,
            selector: '[class*="mobile_footer"] > button:first-child'
        }, {
            id: 348913,
            selector: "a.bm-login-btn"
        }, {
            id: 350045,
            selector: '[data-testid="merchant-details"] button[data-testid="applyButton"]'
        }, {
            id: 350745,
            selector: '[class*="mobile_navContainer"] [data-testid="apply-button"]'
        }, {
            id: 350745,
            selector: ' [data-testid="hero-secondary"] [data-testid="prismicButtonWithAction"]'
        }, {
            id: 350745,
            selector: ' [data-testid="hero-secondary"] div a[data-testid="apply-button"]'
        }, {
            id: 350745,
            selector: "a.bm-hero-btn"
        }, {
            id: 353232,
            selector: '[data-testid="category-view"] > div > div > div'
        }, {
            id: 353837,
            selector: '[class*="mobile_navContainer"] [data-testid="apply-button"]'
        }, {
            id: 353837,
            selector: ' [data-testid="hero-secondary"] [data-testid="prismicButtonWithAction"]'
        }, {
            id: 354869,
            selector: '[data-testid="hero-content"] [data-testid="applyButton"]'
        }, {
            id: 354869,
            selector: '[data-testid="hero-content"] [data-testid="applyMobileButton"]'
        }, {
            id: 354893,
            selector: '[class*="mobile_navContainer"] [data-testid="apply-button"]'
        }, {
            id: 354893,
            selector: '[data-testid="top_nav"] > div > div:first-child [data-testid="apply-button"]'
        }, {
            id: 354893,
            selector: ' [data-testid="hero-secondary"] [data-testid="prismicButtonWithAction"]'
        }, {
            id: 354893,
            selector: "a.bm-herocta"
        }, {
            id: 354893,
            selector: "a.bm-navelement"
        }, {
            id: 356495,
            selector: '[data-testid="category-view"] [data-testid="list-item"]'
        }, {
            id: 360270,
            selector: '[data-testid="top_nav"] > div > div:first-child [data-testid="apply-button"]'
        }, {
            id: 360270,
            selector: ".bm-navelement-lto2"
        }, {
            id: 360270,
            selector: '[data-testid="apply-mobile-button-hero-secondary"] > a'
        }, {
            id: 360270,
            selector: '[data-testid="hero-secondary"] [data-testid="apply-button-hero-secondary"] a'
        }, {
            id: 360270,
            selector: '[data-testid="top_nav"] [class*="mobile_navContainer"] [data-testid="apply-button"]'
        }, {
            id: 362566,
            selector: "a.bm-herocta"
        }, {
            id: 362566,
            selector: ".bm-navelement-1"
        }, {
            id: 362566,
            selector: "a.bm-navelement"
        }, {
            id: 362566,
            selector: "a.bm-hero-btn"
        }, {
            id: 366874,
            selector: '[data-testid="industry-item"]'
        }, {
            id: 366875,
            selector: '[data-testid="inStoreMerchantResults"] > div a'
        }, {
            id: 370682,
            selector: ".text-with-image .cta.desk .cta-button"
        }, {
            id: 374282,
            selector: '.lto-2 [data-testid="top_nav"] button[data-testid="findStores-button"]'
        }, {
            id: 374282,
            selector: '.lto-2 [data-testid="hero-content"] a.button '
        }, {
            id: 374673,
            selector: '.info [data-testid="hero-content"] a[data-testid="applyButton"]'
        }, {
            id: 374673,
            selector: '.lto [data-testid="hero-secondary"] [href="/find-stores"]'
        }, {
            id: 374673,
            selector: ".lto .bm-hero-btn"
        }, {
            id: 374673,
            selector: '.lto [data-testid="top_nav"] [data-testid="findStores-button"]'
        }, {
            id: 374673,
            selector: '.info [class*="mobile_navContainer"] > div button'
        }, {
            id: 374746,
            selector: '.homepage [data-testid="top_nav"] [data-testid="cta-button"]'
        }, {
            id: 374746,
            selector: '.homepage [data-testid="hero-content"] [data-testid="content-block-body-without-popper"] a[href]'
        }, {
            id: 374746,
            selector: '.homepage [data-testid="sliceWrapper"] button'
        }, {
            id: 383111,
            selector: '[data-testid="merchant-details"] [data-testid="applyButton"]'
        }, {
            id: 383111,
            selector: ""
        }, {
            id: 392613,
            selector: '[data-testid="top_nav"] +[data-testid="hero-secondary"] button[class*="_applyButton"]'
        }],
        createEventTracking = function(e, t) {
            for (var o, a = function(e) {
                    Kameleoon.Internals.runtime.touchMoveEvent || Kameleoon.API.Goals.processConversion(t.id)
                }, s = 0; s < e.length; ++s) o = e[s], Kameleoon.Utils.addEventListener(o, Kameleoon.Internals.runtime.mouseDownEvent, a, !0)
        },
        kameleoonTimeoutId = Kameleoon.Utils.setTimeout((function() {
            Kameleoon.Utils.clearTimeout(kameleoonTimeoutId), kameleoonEventsTracker.forEach((e => {
                Kameleoon.API.Core.runWhenElementPresent(e.selector, (t => {
                    createEventTracking(t, e)
                }), null, Kameleoon.Internals.runtime.singlePageSupport || Kameleoon.Internals.runtime.dynamicRefresh)
            }))
        }), 250)
} catch (e) {
    console.log("An error occurred in your custom JavaScript Kameleoon tracking function, please check your code."), console.log(e, e.message)
}; //# sourceURL=kameleoonGlobalScript.js