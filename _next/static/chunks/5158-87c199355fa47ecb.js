! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = Error().stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "69f8d610-ca4c-4d1c-b657-a8c97ab3e9cc", e._sentryDebugIdIdentifier = "sentry-dbid-69f8d610-ca4c-4d1c-b657-a8c97ab3e9cc")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5158], {
        3882: function(e, t, r) {
            "use strict";
            r.d(t, {
                k: function() {
                    return tB
                }
            });
            var n, i, o, a, s, u, l, c, d, f, p, g, v, h, m, y, b, T, E, S, P = r(25825),
                O = r(86166),
                C = r(25205),
                D = r(531),
                _ = r(86841),
                I = r(50797),
                w = r(41724),
                k = r(519),
                j = "[Amplitude]",
                R = "".concat(j, " Session Replay ID"),
                M = w.J.US,
                V = {
                    enabled: !0
                },
                A = "".concat(j, " Session Replay Debug"),
                x = "amp-mask";
            k.xp, (n = h || (h = {})).GET_SR_PROPS = "get-sr-props", n.DEBUG_INFO = "debug-info", n.FETCH_REQUEST = "fetch-request", n.METADATA = "metadata", n.TARGETING_DECISION = "targeting-decision";
            var N = function() {
                    function e(e) {
                        this.logger = e, this.log = this.getSafeMethod("log"), this.warn = this.getSafeMethod("warn"), this.error = this.getSafeMethod("error"), this.debug = this.getSafeMethod("debug")
                    }
                    return e.prototype.getSafeMethod = function(e) {
                        if (!this.logger) return function() {};
                        var t, r = this.logger[e];
                        return "function" == typeof r ? (null !== (t = r.__rrweb_original__) && void 0 !== t ? t : r).bind(this.logger) : function() {}
                    }, e.prototype.enable = function(e) {
                        this.logger.enable(e)
                    }, e.prototype.disable = function() {
                        this.logger.disable()
                    }, e
                }(),
                U = r(11431),
                K = "medium",
                L = function(e, t, r) {
                    switch (t) {
                        case "light":
                            if ("input" !== e) return !0;
                            var n, i = r ? (n = r.type, r.hasAttribute("data-rr-is-password") ? "password" : n ? n.toLowerCase() : null) : "";
                            if (!i) return !1;
                            if (["password", "hidden", "email", "tel"].includes(i) || r.autocomplete.startsWith("cc-")) return !0;
                            return !1;
                        case "medium":
                        case "conservative":
                            return !0;
                        default:
                            return L(e, K, r)
                    }
                },
                F = function(e, t, r) {
                    var n, i, o;
                    if (void 0 === t && (t = {
                            defaultMaskLevel: K
                        }), r) {
                        if (r.closest("." + x) || (null !== (n = t.maskSelector) && void 0 !== n ? n : []).some(function(e) {
                                return r.closest(e)
                            })) return !0;
                        if (r.closest(".amp-unmask") || (null !== (i = t.unmaskSelector) && void 0 !== i ? i : []).some(function(e) {
                                return r.closest(e)
                            })) return !1
                    }
                    return L(e, null !== (o = t.defaultMaskLevel) && void 0 !== o ? o : K, r)
                },
                G = function(e, t) {
                    return function(r, n) {
                        return F(e, t, n) ? r.replace(/[^\s]/g, "*") : r
                    }
                },
                q = function(e) {
                    var t = 0;
                    if (0 === e.length) return t;
                    for (var r = 0; r < e.length; r++) t = (t << 5) - t + e.charCodeAt(r) | 0;
                    return t
                },
                B = function() {
                    var e = (0, U.l)();
                    return (null == e ? void 0 : e.location) ? e.location.href : ""
                },
                H = function(e, t) {
                    return t || (e === w.J.STAGING ? "https://api-sr.stag2.amplitude.com/sessions/v2/track" : e === w.J.EU ? "https://api-sr.eu.amplitude.com/sessions/v2/track" : "https://api-sr.amplitude.com/sessions/v2/track")
                },
                z = function(e) {
                    var t = e.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".");
                    return new RegExp("^".concat(t, "$"))
                },
                W = function(e) {
                    if (!e.every(function(e) {
                            return "string" == typeof e.selector && "string" == typeof e.replacement
                        })) throw Error("ugcFilterRules must be an array of objects with selector and replacement properties");
                    if (!e.every(function(e) {
                            var t;
                            return "string" == typeof(t = e.selector) && "" !== t.trim() && !!/^\/|^https?:\/\/[^\s]+$/.test(t)
                        })) throw Error("ugcFilterRules must be an array of objects with valid globs")
                },
                X = function(e, t) {
                    var r, n;
                    try {
                        for (var i = (0, P.__values)(t), o = i.next(); !o.done; o = i.next()) {
                            var a = o.value,
                                s = z(a.selector);
                            if (s.test(e)) return e.replace(s, a.replacement)
                        }
                    } catch (e) {
                        r = {
                            error: e
                        }
                    } finally {
                        try {
                            o && !o.done && (n = i.return) && n.call(i)
                        } finally {
                            if (r) throw r.error
                        }
                    }
                    return e
                },
                J = function() {
                    return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                        var e, t, r, n;
                        return (0, P.__generator)(this, function(i) {
                            switch (i.label) {
                                case 0:
                                    if (i.trys.push([0, 3, , 4]), !(e = (0, U.l)())) return [3, 2];
                                    return [4, e.navigator.storage.estimate()];
                                case 1:
                                    return r = (t = i.sent()).usage, n = t.quota, [2, {
                                        totalStorageSize: r ? Math.round(r / 1024) : 0,
                                        percentOfQuota: r && n ? Math.round((r / n + Number.EPSILON) * 1e3) / 1e3 : 0,
                                        usageDetails: JSON.stringify(t.usageDetails)
                                    }];
                                case 2:
                                    return [3, 4];
                                case 3:
                                    return i.sent(), [3, 4];
                                case 4:
                                    return [2, {
                                        totalStorageSize: 0,
                                        percentOfQuota: 0,
                                        usageDetails: ""
                                    }]
                            }
                        })
                    })
                },
                Y = function(e) {
                    var t = (0, P.__assign)({}, e),
                        r = t.apiKey;
                    return t.apiKey = "****".concat(r.substring(r.length - 4)), t
                },
                $ = function() {
                    return {
                        flushMaxRetries: 2,
                        logLevel: C.i.Warn,
                        loggerProvider: new D.Y,
                        transportProvider: new _.V
                    }
                },
                Q = function(e) {
                    function t(t, r) {
                        var n, i, o, a, s, u = this,
                            l = $();
                        return (u = e.call(this, (0, P.__assign)((0, P.__assign)({
                            transportProvider: l.transportProvider,
                            loggerProvider: new N(r.loggerProvider || l.loggerProvider)
                        }, r), {
                            apiKey: t
                        })) || this).flushMaxRetries = void 0 !== r.flushMaxRetries && r.flushMaxRetries <= l.flushMaxRetries ? r.flushMaxRetries : l.flushMaxRetries, u.apiKey = t, u.sampleRate = r.sampleRate || 0, u.serverZone = r.serverZone || M, u.configServerUrl = r.configServerUrl, u.trackServerUrl = r.trackServerUrl, u.shouldInlineStylesheet = r.shouldInlineStylesheet, u.version = r.version, u.performanceConfig = r.performanceConfig || V, u.storeType = null !== (n = r.storeType) && void 0 !== n ? n : "idb", u.applyBackgroundColorToBlockedElements = null !== (i = r.applyBackgroundColorToBlockedElements) && void 0 !== i && i, u.enableUrlChangePolling = null !== (o = r.enableUrlChangePolling) && void 0 !== o && o, u.urlChangePollingInterval = null !== (a = r.urlChangePollingInterval) && void 0 !== a ? a : 1e3, u.captureDocumentTitle = null !== (s = r.captureDocumentTitle) && void 0 !== s && s, r.privacyConfig && (u.privacyConfig = r.privacyConfig), r.interactionConfig && (u.interactionConfig = r.interactionConfig, u.interactionConfig.ugcFilterRules && W(u.interactionConfig.ugcFilterRules)), r.debugMode && (u.debugMode = r.debugMode), r.experimental && (u.experimental = r.experimental), r.omitElementTags && (u.omitElementTags = r.omitElementTags), u
                    }
                    return (0, P.__extends)(t, e), t
                }(I.De),
                Z = r(92034),
                ee = r(91305),
                et = r(65308),
                er = ((i = er || {})[i.DomContentLoaded = 0] = "DomContentLoaded", i[i.Load = 1] = "Load", i[i.FullSnapshot = 2] = "FullSnapshot", i[i.IncrementalSnapshot = 3] = "IncrementalSnapshot", i[i.Meta = 4] = "Meta", i[i.Custom = 5] = "Custom", i[i.Plugin = 6] = "Plugin", i),
                en = ((o = en || {})[o.Mutation = 0] = "Mutation", o[o.MouseMove = 1] = "MouseMove", o[o.MouseInteraction = 2] = "MouseInteraction", o[o.Scroll = 3] = "Scroll", o[o.ViewportResize = 4] = "ViewportResize", o[o.Input = 5] = "Input", o[o.TouchMove = 6] = "TouchMove", o[o.MediaInteraction = 7] = "MediaInteraction", o[o.StyleSheetRule = 8] = "StyleSheetRule", o[o.CanvasMutation = 9] = "CanvasMutation", o[o.Font = 10] = "Font", o[o.Log = 11] = "Log", o[o.Drag = 12] = "Drag", o[o.StyleDeclaration = 13] = "StyleDeclaration", o[o.Selection = 14] = "Selection", o[o.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", o[o.CustomElement = 16] = "CustomElement", o),
                ei = ((a = ei || {})[a.MouseUp = 0] = "MouseUp", a[a.MouseDown = 1] = "MouseDown", a[a.Click = 2] = "Click", a[a.ContextMenu = 3] = "ContextMenu", a[a.DblClick = 4] = "DblClick", a[a.Focus = 5] = "Focus", a[a.Blur = 6] = "Blur", a[a.TouchStart = 7] = "TouchStart", a[a.TouchMove_Departed = 8] = "TouchMove_Departed", a[a.TouchEnd = 9] = "TouchEnd", a[a.TouchCancel = 10] = "TouchCancel", a),
                eo = ((s = eo || {})[s.Mouse = 0] = "Mouse", s[s.Pen = 1] = "Pen", s[s.Touch = 2] = "Touch", s),
                ea = ((u = ea || {})[u["2D"] = 0] = "2D", u[u.WebGL = 1] = "WebGL", u[u.WebGL2 = 2] = "WebGL2", u),
                es = ((l = es || {})[l.Play = 0] = "Play", l[l.Pause = 1] = "Pause", l[l.Seeked = 2] = "Seeked", l[l.VolumeChange = 3] = "VolumeChange", l[l.RateChange = 4] = "RateChange", l),
                eu = ((c = eu || {}).Start = "start", c.Pause = "pause", c.Resume = "resume", c.Resize = "resize", c.Finish = "finish", c.FullsnapshotRebuilded = "fullsnapshot-rebuilded", c.LoadStylesheetStart = "load-stylesheet-start", c.LoadStylesheetEnd = "load-stylesheet-end", c.SkipStart = "skip-start", c.SkipEnd = "skip-end", c.MouseInteraction = "mouse-interaction", c.EventCast = "event-cast", c.CustomEvent = "custom-event", c.Flush = "flush", c.StateChange = "state-change", c.PlayBack = "play-back", c.Destroy = "destroy", c),
                el = ((d = el || {})[d.Document = 0] = "Document", d[d.DocumentType = 1] = "DocumentType", d[d.Element = 2] = "Element", d[d.Text = 3] = "Text", d[d.CDATA = 4] = "CDATA", d[d.Comment = 5] = "Comment", d);
            (f = m || (m = {})).Unknown = "unknown", f.Skipped = "skipped", f.Success = "success", f.RateLimit = "rate_limit", f.PayloadTooLarge = "payload_too_large", f.Invalid = "invalid", f.Failed = "failed", f.Timeout = "Timeout", f.SystemError = "SystemError";
            var ec = function() {
                function e() {}
                return e.prototype.send = function(e, t) {
                    return Promise.resolve(null)
                }, e.prototype.buildResponse = function(e) {
                    if ("object" != typeof e) return null;
                    var t, r, n, i, o, a, s, u, l, c, d, f, p, g, v, h, y, b, T, E, S, P, O = e.code || 0,
                        C = this.buildStatus(O);
                    switch (C) {
                        case m.Success:
                            return {
                                status: C,
                                statusCode: O,
                                body: {
                                    eventsIngested: null !== (t = e.events_ingested) && void 0 !== t ? t : 0,
                                    payloadSizeBytes: null !== (r = e.payload_size_bytes) && void 0 !== r ? r : 0,
                                    serverUploadTime: null !== (n = e.server_upload_time) && void 0 !== n ? n : 0
                                }
                            };
                        case m.Invalid:
                            return {
                                status: C,
                                statusCode: O,
                                body: {
                                    error: null !== (i = e.error) && void 0 !== i ? i : "",
                                    missingField: null !== (o = e.missing_field) && void 0 !== o ? o : "",
                                    eventsWithInvalidFields: null !== (a = e.events_with_invalid_fields) && void 0 !== a ? a : {},
                                    eventsWithMissingFields: null !== (s = e.events_with_missing_fields) && void 0 !== s ? s : {},
                                    eventsWithInvalidIdLengths: null !== (u = e.events_with_invalid_id_lengths) && void 0 !== u ? u : {},
                                    epsThreshold: null !== (l = e.eps_threshold) && void 0 !== l ? l : 0,
                                    exceededDailyQuotaDevices: null !== (c = e.exceeded_daily_quota_devices) && void 0 !== c ? c : {},
                                    silencedDevices: null !== (d = e.silenced_devices) && void 0 !== d ? d : [],
                                    silencedEvents: null !== (f = e.silenced_events) && void 0 !== f ? f : [],
                                    throttledDevices: null !== (p = e.throttled_devices) && void 0 !== p ? p : {},
                                    throttledEvents: null !== (g = e.throttled_events) && void 0 !== g ? g : []
                                }
                            };
                        case m.PayloadTooLarge:
                            return {
                                status: C,
                                statusCode: O,
                                body: {
                                    error: null !== (v = e.error) && void 0 !== v ? v : ""
                                }
                            };
                        case m.RateLimit:
                            return {
                                status: C,
                                statusCode: O,
                                body: {
                                    error: null !== (h = e.error) && void 0 !== h ? h : "",
                                    epsThreshold: null !== (y = e.eps_threshold) && void 0 !== y ? y : 0,
                                    throttledDevices: null !== (b = e.throttled_devices) && void 0 !== b ? b : {},
                                    throttledUsers: null !== (T = e.throttled_users) && void 0 !== T ? T : {},
                                    exceededDailyQuotaDevices: null !== (E = e.exceeded_daily_quota_devices) && void 0 !== E ? E : {},
                                    exceededDailyQuotaUsers: null !== (S = e.exceeded_daily_quota_users) && void 0 !== S ? S : {},
                                    throttledEvents: null !== (P = e.throttled_events) && void 0 !== P ? P : []
                                }
                            };
                        case m.Timeout:
                        default:
                            return {
                                status: C,
                                statusCode: O
                            }
                    }
                }, e.prototype.buildStatus = function(e) {
                    return e >= 200 && e < 300 ? m.Success : 429 === e ? m.RateLimit : 413 === e ? m.PayloadTooLarge : 408 === e ? m.Timeout : e >= 400 && e < 500 ? m.Invalid : e >= 500 ? m.Failed : m.Unknown
                }, e
            }();
            (p = y || (y = {})).US = "US", p.EU = "EU", p.STAGING = "STAGING";
            var ed = "Remote config fetch rejected due to timeout after 5 seconds",
                ef = "Unexpected error occurred",
                ep = function() {
                    function e(e) {
                        var t = e.localConfig,
                            r = e.configKeys,
                            n = this;
                        this.retryTimeout = 1e3, this.attempts = 0, this.sessionTargetingMatch = !1, this.metrics = {}, this.getRemoteNamespaceConfig = function(e, t) {
                            return (0, P.__awaiter)(n, void 0, void 0, function() {
                                var r, n, i;
                                return (0, P.__generator)(this, function(o) {
                                    switch (o.label) {
                                        case 0:
                                            return r = Date.now(), [4, this.fetchWithTimeout(t)];
                                        case 1:
                                            if ((n = o.sent()) && (i = n.configs && n.configs[e])) return this.metrics.fetchTimeAPISuccess = Date.now() - r, [2, i];
                                            return this.metrics.fetchTimeAPIFail = Date.now() - r, [2, void 0]
                                    }
                                })
                            })
                        }, this.getRemoteConfig = function(e, t, r) {
                            return (0, P.__awaiter)(n, void 0, void 0, function() {
                                var n;
                                return (0, P.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            return [4, this.getRemoteNamespaceConfig(e, r)];
                                        case 1:
                                            return [2, null == (n = i.sent()) ? void 0 : n[t]]
                                    }
                                })
                            })
                        }, this.fetchWithTimeout = function(e) {
                            return (0, P.__awaiter)(n, void 0, void 0, function() {
                                var t, r, n;
                                return (0, P.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            return t = new AbortController, r = setTimeout(function() {
                                                return t.abort()
                                            }, 5e3), [4, this.fetchRemoteConfig(t.signal, e)];
                                        case 1:
                                            return n = i.sent(), clearTimeout(r), [2, n]
                                    }
                                })
                            })
                        }, this.fetchRemoteConfig = function(e, t) {
                            return (0, P.__awaiter)(n, void 0, void 0, function() {
                                var r, n, i, o, a, s, u, l, c, d, f;
                                return (0, P.__generator)(this, function(p) {
                                    switch (p.label) {
                                        case 0:
                                            if (t === this.lastFetchedSessionId && this.attempts >= this.localConfig.flushMaxRetries) return [2, this.completeRequest({
                                                err: "Remote config fetch rejected due to exceeded retry count"
                                            })];
                                            if (e.aborted) return [2, this.completeRequest({
                                                err: ed
                                            })];
                                            t !== this.lastFetchedSessionId && (this.lastFetchedSessionId = t, this.attempts = 0), p.label = 1;
                                        case 1:
                                            p.trys.push([1, 3, , 4]), r = new URLSearchParams({
                                                api_key: this.localConfig.apiKey
                                            });
                                            try {
                                                for (i = (n = (0, P.__values)(this.configKeys)).next(); !i.done; i = n.next()) o = i.value, r.append("config_keys", o)
                                            } catch (e) {
                                                c = {
                                                    error: e
                                                }
                                            } finally {
                                                try {
                                                    i && !i.done && (d = n.return) && d.call(n)
                                                } finally {
                                                    if (c) throw c.error
                                                }
                                            }
                                            return t && r.set("session_id", String(t)), a = {
                                                headers: {
                                                    Accept: "*/*"
                                                },
                                                method: "GET"
                                            }, s = "".concat(this.getServerUrl(), "?").concat(r.toString()), this.attempts += 1, [4, fetch(s, (0, P.__assign)((0, P.__assign)({}, a), {
                                                signal: e
                                            }))];
                                        case 2:
                                            if (null === (u = p.sent())) return [2, this.completeRequest({
                                                err: ef
                                            })];
                                            switch (new ec().buildStatus(u.status)) {
                                                case m.Success:
                                                    return this.attempts = 0, [2, this.parseAndStoreConfig(u)];
                                                case m.Failed:
                                                    return [2, this.retryFetch(e, t)];
                                                default:
                                                    return [2, this.completeRequest({
                                                        err: "Network error occurred, remote config fetch failed"
                                                    })]
                                            }
                                            return [3, 4];
                                        case 3:
                                            if (l = p.sent(), e.aborted) return [2, this.completeRequest({
                                                err: ed
                                            })];
                                            return [2, this.completeRequest({
                                                err: null !== (f = l.message) && void 0 !== f ? f : ef
                                            })];
                                        case 4:
                                            return [2]
                                    }
                                })
                            })
                        }, this.retryFetch = function(e, t) {
                            return (0, P.__awaiter)(n, void 0, void 0, function() {
                                var r = this;
                                return (0, P.__generator)(this, function(n) {
                                    switch (n.label) {
                                        case 0:
                                            return [4, new Promise(function(e) {
                                                return setTimeout(e, r.attempts * r.retryTimeout)
                                            })];
                                        case 1:
                                            return n.sent(), [2, this.fetchRemoteConfig(e, t)]
                                    }
                                })
                            })
                        }, this.parseAndStoreConfig = function(e) {
                            return (0, P.__awaiter)(n, void 0, void 0, function() {
                                var t;
                                return (0, P.__generator)(this, function(r) {
                                    switch (r.label) {
                                        case 0:
                                            return [4, e.json()];
                                        case 1:
                                            return t = r.sent(), this.completeRequest({
                                                success: "Remote config successfully fetched"
                                            }), [2, t]
                                    }
                                })
                            })
                        }, this.localConfig = t, this.configKeys = r
                    }
                    return e.prototype.getServerUrl = function() {
                        return this.localConfig.configServerUrl ? this.localConfig.configServerUrl : this.localConfig.serverZone === y.STAGING ? "https://sr-client-cfg.stag2.amplitude.com/config" : this.localConfig.serverZone === y.EU ? "https://sr-client-cfg.eu.amplitude.com/config" : "https://sr-client-cfg.amplitude.com/config"
                    }, e.prototype.completeRequest = function(e) {
                        var t = e.err,
                            r = e.success;
                        if (t) throw Error(t);
                        r && this.localConfig.loggerProvider.log(r)
                    }, e
                }(),
                eg = function(e) {
                    var t = e.localConfig,
                        r = e.configKeys;
                    return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                        return (0, P.__generator)(this, function(e) {
                            return [2, new ep({
                                localConfig: t,
                                configKeys: r
                            })]
                        })
                    })
                },
                ev = function(e, t) {
                    var r = document.createDocumentFragment(),
                        n = function(e) {
                            if (void 0 === e && (e = []), "string" == typeof e && (e = [e]), 0 !== (e = e.filter(function(e) {
                                    try {
                                        r.querySelector(e)
                                    } catch (r) {
                                        return t.warn('[session-replay-browser] omitting selector "'.concat(e, '" because it is invalid')), !1
                                    }
                                    return !0
                                })).length) return e
                        };
                    return e.blockSelector = n(e.blockSelector), e.maskSelector = n(e.maskSelector), e.unmaskSelector = n(e.unmaskSelector), e
                },
                eh = function() {
                    function e(e, t) {
                        this.localConfig = t, this.remoteConfigFetch = e
                    }
                    return e.prototype.generateJoinedConfig = function(e) {
                        var t, r, n, i;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var o, a, s, u, l, c, d, f, p, g, v, h, m, y, b, T, E, S, O, C, D, _;
                            return (0, P.__generator)(this, function(I) {
                                switch (I.label) {
                                    case 0:
                                        (o = (0, P.__assign)({}, this.localConfig)).optOut = this.localConfig.optOut, o.captureEnabled = !0, I.label = 1;
                                    case 1:
                                        return I.trys.push([1, 3, , 4]), [4, this.remoteConfigFetch.getRemoteNamespaceConfig("sessionReplay", e)];
                                    case 2:
                                        return (s = I.sent()) && (u = s.sr_sampling_config, l = s.sr_privacy_config, c = s.sr_targeting_config, d = null === (t = o.interactionConfig) || void 0 === t ? void 0 : t.ugcFilterRules, o.interactionConfig = s.sr_interaction_config, o.interactionConfig && d && (o.interactionConfig.ugcFilterRules = d), o.loggingConfig = s.sr_logging_config, (u || l || c) && (a = {}, u && (a.sr_sampling_config = u), l && (a.sr_privacy_config = l), c && (a.sr_targeting_config = c))), [3, 4];
                                    case 3:
                                        return f = I.sent(), this.localConfig.loggerProvider.warn(f.message), o.captureEnabled = !1, [3, 4];
                                    case 4:
                                        if (!a) return [2, {
                                            localConfig: this.localConfig,
                                            joinedConfig: o,
                                            remoteConfig: a
                                        }];
                                        if (p = a.sr_sampling_config, g = a.sr_privacy_config, v = a.sr_targeting_config, p && Object.keys(p).length > 0 ? (Object.prototype.hasOwnProperty.call(p, "capture_enabled") ? o.captureEnabled = p.capture_enabled : o.captureEnabled = !1, Object.prototype.hasOwnProperty.call(p, "sample_rate") && (o.sampleRate = p.sample_rate)) : (o.captureEnabled = !0, this.localConfig.loggerProvider.debug("Remote config successfully fetched, but no values set for project, Session Replay capture enabled.")), g) {
                                            h = null !== (r = o.privacyConfig) && void 0 !== r ? r : {}, m = {
                                                defaultMaskLevel: null !== (i = null !== (n = g.defaultMaskLevel) && void 0 !== n ? n : h.defaultMaskLevel) && void 0 !== i ? i : "medium",
                                                blockSelector: [],
                                                maskSelector: [],
                                                unmaskSelector: []
                                            }, y = function(e) {
                                                var t, r, n, i, o, a, s, u, l, c = {};
                                                "string" == typeof e.blockSelector && (e.blockSelector = [e.blockSelector]);
                                                try {
                                                    for (var d = (0, P.__values)(null !== (s = e.blockSelector) && void 0 !== s ? s : []), f = d.next(); !f.done; f = d.next()) {
                                                        var p = f.value;
                                                        c[p] = "block"
                                                    }
                                                } catch (e) {
                                                    t = {
                                                        error: e
                                                    }
                                                } finally {
                                                    try {
                                                        f && !f.done && (r = d.return) && r.call(d)
                                                    } finally {
                                                        if (t) throw t.error
                                                    }
                                                }
                                                try {
                                                    for (var g = (0, P.__values)(null !== (u = e.maskSelector) && void 0 !== u ? u : []), v = g.next(); !v.done; v = g.next()) {
                                                        var p = v.value;
                                                        c[p] = "mask"
                                                    }
                                                } catch (e) {
                                                    n = {
                                                        error: e
                                                    }
                                                } finally {
                                                    try {
                                                        v && !v.done && (i = g.return) && i.call(g)
                                                    } finally {
                                                        if (n) throw n.error
                                                    }
                                                }
                                                try {
                                                    for (var h = (0, P.__values)(null !== (l = e.unmaskSelector) && void 0 !== l ? l : []), m = h.next(); !m.done; m = h.next()) {
                                                        var p = m.value;
                                                        c[p] = "unmask"
                                                    }
                                                } catch (e) {
                                                    o = {
                                                        error: e
                                                    }
                                                } finally {
                                                    try {
                                                        m && !m.done && (a = h.return) && a.call(h)
                                                    } finally {
                                                        if (o) throw o.error
                                                    }
                                                }
                                                return c
                                            }, b = (0, P.__assign)((0, P.__assign)({}, y(h)), y(g));
                                            try {
                                                for (E = (T = (0, P.__values)(Object.entries(b))).next(); !E.done; E = T.next()) O = (S = (0, P.__read)(E.value, 2))[0], C = S[1], "mask" === C ? m.maskSelector.push(O) : "block" === C ? m.blockSelector.push(O) : "unmask" === C && m.unmaskSelector.push(O)
                                            } catch (e) {
                                                D = {
                                                    error: e
                                                }
                                            } finally {
                                                try {
                                                    E && !E.done && (_ = T.return) && _.call(T)
                                                } finally {
                                                    if (D) throw D.error
                                                }
                                            }
                                            o.privacyConfig = ev(m, this.localConfig.loggerProvider)
                                        }
                                        return v && Object.keys(v).length > 0 && (o.targetingConfig = v), this.localConfig.loggerProvider.debug(JSON.stringify({
                                            name: "session replay joined config",
                                            config: Y(o)
                                        }, null, 2)), [2, {
                                            localConfig: this.localConfig,
                                            joinedConfig: o,
                                            remoteConfig: a
                                        }]
                                }
                            })
                        })
                    }, e
                }(),
                em = Uint8Array,
                ey = Uint16Array,
                eb = Uint32Array,
                eT = new em([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
                eE = new em([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
                eS = new em([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
                eP = function(e, t) {
                    for (var r = new ey(31), n = 0; n < 31; ++n) r[n] = t += 1 << e[n - 1];
                    for (var i = new eb(r[30]), n = 1; n < 30; ++n)
                        for (var o = r[n]; o < r[n + 1]; ++o) i[o] = o - r[n] << 5 | n;
                    return [r, i]
                },
                eO = eP(eT, 2),
                eC = eO[0],
                eD = eO[1];
            eC[28] = 258, eD[258] = 28;
            for (var e_ = eP(eE, 0), eI = (e_[0], e_[1]), ew = new ey(32768), ek = 0; ek < 32768; ++ek) {
                var ej = (43690 & ek) >>> 1 | (21845 & ek) << 1;
                ej = (61680 & (ej = (52428 & ej) >>> 2 | (13107 & ej) << 2)) >>> 4 | (3855 & ej) << 4, ew[ek] = ((65280 & ej) >>> 8 | (255 & ej) << 8) >>> 1
            }
            for (var eR = function(e, t, r) {
                    for (var n, i = e.length, o = 0, a = new ey(t); o < i; ++o) ++a[e[o] - 1];
                    var s = new ey(t);
                    for (o = 0; o < t; ++o) s[o] = s[o - 1] + a[o - 1] << 1;
                    if (r) {
                        n = new ey(1 << t);
                        var u = 15 - t;
                        for (o = 0; o < i; ++o)
                            if (e[o])
                                for (var l = o << 4 | e[o], c = t - e[o], d = s[e[o] - 1]++ << c, f = d | (1 << c) - 1; d <= f; ++d) n[ew[d] >>> u] = l
                    } else
                        for (o = 0, n = new ey(i); o < i; ++o) n[o] = ew[s[e[o] - 1]++] >>> 15 - e[o];
                    return n
                }, eM = new em(288), ek = 0; ek < 144; ++ek) eM[ek] = 8;
            for (var ek = 144; ek < 256; ++ek) eM[ek] = 9;
            for (var ek = 256; ek < 280; ++ek) eM[ek] = 7;
            for (var ek = 280; ek < 288; ++ek) eM[ek] = 8;
            for (var eV = new em(32), ek = 0; ek < 32; ++ek) eV[ek] = 5;
            var eA = eR(eM, 9, 0),
                ex = eR(eV, 5, 0),
                eN = function(e) {
                    return (e / 8 >> 0) + (7 & e && 1)
                },
                eU = function(e, t, r) {
                    (null == r || r > e.length) && (r = e.length);
                    var n = new(e instanceof ey ? ey : e instanceof eb ? eb : em)(r - t);
                    return n.set(e.subarray(t, r)), n
                },
                eK = function(e, t, r) {
                    r <<= 7 & t;
                    var n = t / 8 >> 0;
                    e[n] |= r, e[n + 1] |= r >>> 8
                },
                eL = function(e, t, r) {
                    r <<= 7 & t;
                    var n = t / 8 >> 0;
                    e[n] |= r, e[n + 1] |= r >>> 8, e[n + 2] |= r >>> 16
                },
                eF = function(e, t) {
                    for (var r = [], n = 0; n < e.length; ++n) e[n] && r.push({
                        s: n,
                        f: e[n]
                    });
                    var i = r.length,
                        o = r.slice();
                    if (!i) return [new em(0), 0];
                    if (1 == i) {
                        var a = new em(r[0].s + 1);
                        return a[r[0].s] = 1, [a, 1]
                    }
                    r.sort(function(e, t) {
                        return e.f - t.f
                    }), r.push({
                        s: -1,
                        f: 25001
                    });
                    var s = r[0],
                        u = r[1],
                        l = 0,
                        c = 1,
                        d = 2;
                    for (r[0] = {
                            s: -1,
                            f: s.f + u.f,
                            l: s,
                            r: u
                        }; c != i - 1;) s = r[r[l].f < r[d].f ? l++ : d++], u = r[l != c && r[l].f < r[d].f ? l++ : d++], r[c++] = {
                        s: -1,
                        f: s.f + u.f,
                        l: s,
                        r: u
                    };
                    for (var f = o[0].s, n = 1; n < i; ++n) o[n].s > f && (f = o[n].s);
                    var p = new ey(f + 1),
                        g = eG(r[c - 1], p, 0);
                    if (g > t) {
                        var n = 0,
                            v = 0,
                            h = g - t,
                            m = 1 << h;
                        for (o.sort(function(e, t) {
                                return p[t.s] - p[e.s] || e.f - t.f
                            }); n < i; ++n) {
                            var y = o[n].s;
                            if (p[y] > t) v += m - (1 << g - p[y]), p[y] = t;
                            else break
                        }
                        for (v >>>= h; v > 0;) {
                            var b = o[n].s;
                            p[b] < t ? v -= 1 << t - p[b]++ - 1 : ++n
                        }
                        for (; n >= 0 && v; --n) {
                            var T = o[n].s;
                            p[T] == t && (--p[T], ++v)
                        }
                        g = t
                    }
                    return [new em(p), g]
                },
                eG = function(e, t, r) {
                    return -1 == e.s ? Math.max(eG(e.l, t, r + 1), eG(e.r, t, r + 1)) : t[e.s] = r
                },
                eq = function(e) {
                    for (var t = e.length; t && !e[--t];);
                    for (var r = new ey(++t), n = 0, i = e[0], o = 1, a = function(e) {
                            r[n++] = e
                        }, s = 1; s <= t; ++s)
                        if (e[s] == i && s != t) ++o;
                        else {
                            if (!i && o > 2) {
                                for (; o > 138; o -= 138) a(32754);
                                o > 2 && (a(o > 10 ? o - 11 << 5 | 28690 : o - 3 << 5 | 12305), o = 0)
                            } else if (o > 3) {
                                for (a(i), --o; o > 6; o -= 6) a(8304);
                                o > 2 && (a(o - 3 << 5 | 8208), o = 0)
                            }
                            for (; o--;) a(i);
                            o = 1, i = e[s]
                        }
                    return [r.subarray(0, n), t]
                },
                eB = function(e, t) {
                    for (var r = 0, n = 0; n < t.length; ++n) r += e[n] * t[n];
                    return r
                },
                eH = function(e, t, r) {
                    var n = r.length,
                        i = eN(t + 2);
                    e[i] = 255 & n, e[i + 1] = n >>> 8, e[i + 2] = 255 ^ e[i], e[i + 3] = 255 ^ e[i + 1];
                    for (var o = 0; o < n; ++o) e[i + o + 4] = r[o];
                    return (i + 4 + n) * 8
                },
                ez = function(e, t, r, n, i, o, a, s, u, l, c) {
                    eK(t, c++, r), ++i[256];
                    for (var d, f, p, g, v = eF(i, 15), h = v[0], m = v[1], y = eF(o, 15), b = y[0], T = y[1], E = eq(h), S = E[0], P = E[1], O = eq(b), C = O[0], D = O[1], _ = new ey(19), I = 0; I < S.length; ++I) _[31 & S[I]]++;
                    for (var I = 0; I < C.length; ++I) _[31 & C[I]]++;
                    for (var w = eF(_, 7), k = w[0], j = w[1], R = 19; R > 4 && !k[eS[R - 1]]; --R);
                    var M = l + 5 << 3,
                        V = eB(i, eM) + eB(o, eV) + a,
                        A = eB(i, h) + eB(o, b) + a + 14 + 3 * R + eB(_, k) + (2 * _[16] + 3 * _[17] + 7 * _[18]);
                    if (M <= V && M <= A) return eH(t, c, e.subarray(u, u + l));
                    if (eK(t, c, 1 + (A < V)), c += 2, A < V) {
                        d = eR(h, m, 0), f = h, p = eR(b, T, 0), g = b;
                        var x = eR(k, j, 0);
                        eK(t, c, P - 257), eK(t, c + 5, D - 1), eK(t, c + 10, R - 4), c += 14;
                        for (var I = 0; I < R; ++I) eK(t, c + 3 * I, k[eS[I]]);
                        c += 3 * R;
                        for (var N = [S, C], U = 0; U < 2; ++U)
                            for (var K = N[U], I = 0; I < K.length; ++I) {
                                var L = 31 & K[I];
                                eK(t, c, x[L]), c += k[L], L > 15 && (eK(t, c, K[I] >>> 5 & 127), c += K[I] >>> 12)
                            }
                    } else d = eA, f = eM, p = ex, g = eV;
                    for (var I = 0; I < s; ++I)
                        if (n[I] > 255) {
                            var L = n[I] >>> 18 & 31;
                            eL(t, c, d[L + 257]), c += f[L + 257], L > 7 && (eK(t, c, n[I] >>> 23 & 31), c += eT[L]);
                            var F = 31 & n[I];
                            eL(t, c, p[F]), c += g[F], F > 3 && (eL(t, c, n[I] >>> 5 & 8191), c += eE[F])
                        } else eL(t, c, d[n[I]]), c += f[n[I]];
                    return eL(t, c, d[256]), c + f[256]
                },
                eW = new eb([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
                eX = function(e, t, r, n, i, o) {
                    var a = e.length,
                        s = new em(n + a + 5 * (1 + Math.floor(a / 7e3)) + i),
                        u = s.subarray(n, s.length - i),
                        l = 0;
                    if (!t || a < 8)
                        for (var c = 0; c <= a; c += 65535) {
                            var d = c + 65535;
                            d < a ? l = eH(u, l, e.subarray(c, d)) : (u[c] = o, l = eH(u, l, e.subarray(c, a)))
                        } else {
                            for (var f = eW[t - 1], p = f >>> 13, g = 8191 & f, v = (1 << r) - 1, h = new ey(32768), m = new ey(v + 1), y = Math.ceil(r / 3), b = 2 * y, T = function(t) {
                                    return (e[t] ^ e[t + 1] << y ^ e[t + 2] << b) & v
                                }, E = new eb(25e3), S = new ey(288), P = new ey(32), O = 0, C = 0, c = 0, D = 0, _ = 0, I = 0; c < a; ++c) {
                                var w = T(c),
                                    k = 32767 & c,
                                    j = m[w];
                                if (h[k] = j, m[w] = k, _ <= c) {
                                    var R = a - c;
                                    if ((O > 7e3 || D > 24576) && R > 423) {
                                        l = ez(e, u, 0, E, S, P, C, D, I, c - I, l), D = O = C = 0, I = c;
                                        for (var M = 0; M < 286; ++M) S[M] = 0;
                                        for (var M = 0; M < 30; ++M) P[M] = 0
                                    }
                                    var V = 2,
                                        A = 0,
                                        x = g,
                                        N = k - j & 32767;
                                    if (R > 2 && w == T(c - N))
                                        for (var U = Math.min(p, R) - 1, K = Math.min(32767, c), L = Math.min(258, R); N <= K && --x && k != j;) {
                                            if (e[c + V] == e[c + V - N]) {
                                                for (var F = 0; F < L && e[c + F] == e[c + F - N]; ++F);
                                                if (F > V) {
                                                    if (V = F, A = N, F > U) break;
                                                    for (var G = Math.min(N, F - 2), q = 0, M = 0; M < G; ++M) {
                                                        var B = c - N + M + 32768 & 32767,
                                                            H = h[B],
                                                            z = B - H + 32768 & 32767;
                                                        z > q && (q = z, j = B)
                                                    }
                                                }
                                            }
                                            j = h[k = j], N += k - j + 32768 & 32767
                                        }
                                    if (A) {
                                        E[D++] = 268435456 | eD[V] << 18 | eI[A];
                                        var W = 31 & eD[V],
                                            X = 31 & eI[A];
                                        C += eT[W] + eE[X], ++S[257 + W], ++P[X], _ = c + V, ++O
                                    } else E[D++] = e[c], ++S[e[c]]
                                }
                            }
                            l = ez(e, u, o, E, S, P, C, D, I, c - I, l)
                        }
                    return eU(s, 0, n + eN(l) + i)
                },
                eJ = function() {
                    var e = 1,
                        t = 0;
                    return {
                        p: function(r) {
                            for (var n = e, i = t, o = r.length, a = 0; a != o;) {
                                for (var s = Math.min(a + 5552, o); a < s; ++a) n += r[a], i += n;
                                n %= 65521, i %= 65521
                            }
                            e = n, t = i
                        },
                        d: function() {
                            return (e >>> 8 << 16 | (255 & t) << 8 | t >>> 8) + ((255 & e) << 23) * 2
                        }
                    }
                },
                eY = function(e, t, r) {
                    for (; r; ++t) e[t] = r, r >>>= 8
                },
                e$ = function(e, t) {
                    var r = t.level,
                        n = 0 == r ? 0 : r < 6 ? 1 : 9 == r ? 3 : 2;
                    e[0] = 120, e[1] = n << 6 | (n ? 32 - 2 * n : 1)
                };
            let eQ = e => {
                var t, r, n, i, o;
                return function(e, t) {
                    var r = "";
                    if (!t && "undefined" != typeof TextDecoder) return new TextDecoder().decode(e);
                    for (var n = 0; n < e.length;) {
                        var i = e[n++];
                        i < 128 || t ? r += String.fromCharCode(i) : i < 224 ? r += String.fromCharCode((31 & i) << 6 | 63 & e[n++]) : i < 240 ? r += String.fromCharCode((15 & i) << 12 | (63 & e[n++]) << 6 | 63 & e[n++]) : r += String.fromCharCode(55296 | (i = ((15 & i) << 18 | (63 & e[n++]) << 12 | (63 & e[n++]) << 6 | 63 & e[n++]) - 65536) >> 10, 56320 | 1023 & i)
                    }
                    return r
                }((t = function(e, t) {
                    var r = e.length;
                    if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(e);
                    for (var n = new em(e.length + (e.length >>> 1)), i = 0, o = function(e) {
                            n[i++] = e
                        }, a = 0; a < r; ++a) {
                        if (i + 5 > n.length) {
                            var s = new em(i + 8 + (r - a << 1));
                            s.set(n), n = s
                        }
                        var u = e.charCodeAt(a);
                        u < 128 ? o(u) : (u < 2048 ? o(192 | u >>> 6) : (u > 55295 && u < 57344 ? (o(240 | (u = 65536 + (1047552 & u) | 1023 & e.charCodeAt(++a)) >>> 18), o(128 | u >>> 12 & 63)) : o(224 | u >>> 12), o(128 | u >>> 6 & 63)), o(128 | 63 & u))
                    }
                    return eU(n, 0, i)
                }(JSON.stringify({ ...e,
                    v: "v1"
                })), void 0 === r && (r = {}), (n = eJ()).p(t), e$(o = eX(t, null == (i = r).level ? 6 : i.level, null == i.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(t.length)))) : 12 + i.mem, 2, 4, !0), r), eY(o, o.length - 4, n.d()), o), !0)
            };
            var eZ = function() {
                    function e(e, t, r, n) {
                        var i, o, a, s = this;
                        this.taskQueue = [], this.isProcessing = !1, this.compressEvent = function(e) {
                            return JSON.stringify(eQ(e))
                        }, this.addCompressedEventToManager = function(e, t) {
                            s.eventsManager && s.deviceId && s.eventsManager.addEvent({
                                event: {
                                    type: "replay",
                                    data: e
                                },
                                sessionId: t,
                                deviceId: s.deviceId
                            })
                        }, this.addCompressedEvent = function(e, t) {
                            if (s.worker) s.worker.postMessage({
                                event: e,
                                sessionId: t
                            });
                            else {
                                var r = s.compressEvent(e);
                                s.addCompressedEventToManager(r, t)
                            }
                        }, this.terminate = function() {
                            var e;
                            null === (e = s.worker) || void 0 === e || e.terminate()
                        };
                        var u = (0, U.l)();
                        this.canUseIdleCallback = u && "requestIdleCallback" in u, this.eventsManager = e, this.config = t, this.deviceId = r, this.timeout = (null === (i = t.performanceConfig) || void 0 === i ? void 0 : i.timeout) || 2e3;
                        var l = null !== (o = ({}).COMPRESSION_WEBWORKER_BODY) && void 0 !== o ? o : n;
                        if ((null === (a = this.config.experimental) || void 0 === a ? void 0 : a.useWebWorker) && u && u.Worker && l) {
                            t.loggerProvider.log("[Experimental] Enabling web worker for compression");
                            var c = new Worker(URL.createObjectURL(new Blob([l], {
                                type: "application/javascript"
                            })));
                            c.onerror = function(e) {
                                t.loggerProvider.error(e)
                            }, c.onmessage = function(e) {
                                var t = e.data,
                                    r = t.compressedEvent,
                                    n = t.sessionId;
                                s.addCompressedEventToManager(r, n)
                            }, this.worker = c
                        }
                    }
                    return e.prototype.scheduleIdleProcessing = function() {
                        var e = this;
                        this.isProcessing || (this.isProcessing = !0, requestIdleCallback(function(t) {
                            e.processQueue(t)
                        }, {
                            timeout: this.timeout
                        }))
                    }, e.prototype.enqueueEvent = function(e, t) {
                        var r;
                        this.canUseIdleCallback && (null === (r = this.config.performanceConfig) || void 0 === r ? void 0 : r.enabled) ? (this.config.loggerProvider.debug("Enqueuing event for processing during idle time."), this.taskQueue.push({
                            event: e,
                            sessionId: t
                        }), this.scheduleIdleProcessing()) : (this.config.loggerProvider.debug("Processing event without idle callback."), this.addCompressedEvent(e, t))
                    }, e.prototype.processQueue = function(e) {
                        for (var t = this; this.taskQueue.length > 0 && (e.timeRemaining() > 0 || e.didTimeout);) {
                            var r = this.taskQueue.shift();
                            if (r) {
                                var n = r.event,
                                    i = r.sessionId;
                                this.addCompressedEvent(n, i)
                            }
                        }
                        this.taskQueue.length > 0 ? requestIdleCallback(function(e) {
                            t.processQueue(e)
                        }, {
                            timeout: this.timeout
                        }) : this.isProcessing = !1
                    }, e
                }(),
                e0 = r(17358),
                e1 = r(31),
                e2 = "Failed to store session replay events in IndexedDB",
                e4 = "1.28.0",
                e3 = function() {
                    function e(e) {
                        var t = e.trackServerUrl,
                            r = e.loggerProvider,
                            n = e.payloadBatcher;
                        this.storageKey = "", this.retryTimeout = 1e3, this.scheduled = null, this.queue = [], this.loggerProvider = r, this.payloadBatcher = n || function(e) {
                            return e
                        }, this.trackServerUrl = t
                    }
                    return e.prototype.sendEventsList = function(e) {
                        this.addToQueue((0, P.__assign)((0, P.__assign)({}, e), {
                            attempts: 0,
                            timeout: 0
                        }))
                    }, e.prototype.addToQueue = function() {
                        for (var e = this, t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                        t.filter(function(t) {
                            return t.attempts < (t.flushMaxRetries || 0) ? (t.attempts += 1, !0) : (e.completeRequest({
                                context: t,
                                err: "Session replay event batch rejected due to exceeded retry count"
                            }), !1)
                        }).forEach(function(t) {
                            if (e.queue = e.queue.concat(t), 0 === t.timeout) {
                                e.schedule(0);
                                return
                            }
                            setTimeout(function() {
                                t.timeout = 0, e.schedule(0)
                            }, t.timeout)
                        })
                    }, e.prototype.schedule = function(e) {
                        var t = this;
                        this.scheduled || (this.scheduled = setTimeout(function() {
                            t.flush(!0).then(function() {
                                t.queue.length > 0 && t.schedule(e)
                            })
                        }, e))
                    }, e.prototype.flush = function(e) {
                        return void 0 === e && (e = !1), (0, P.__awaiter)(this, void 0, void 0, function() {
                            var t, r, n = this;
                            return (0, P.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        return t = [], r = [], this.queue.forEach(function(e) {
                                            return 0 === e.timeout ? t.push(e) : r.push(e)
                                        }), this.queue = r, this.scheduled && (clearTimeout(this.scheduled), this.scheduled = null), [4, Promise.all(t.map(function(t) {
                                            return n.send(t, e)
                                        }))];
                                    case 1:
                                        return i.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.send = function(e, t) {
                        var r, n;
                        return void 0 === t && (t = !0), (0, P.__awaiter)(this, void 0, void 0, function() {
                            var i, o, a, s, u, l, c, d, f, p, g, v;
                            return (0, P.__generator)(this, function(h) {
                                switch (h.label) {
                                    case 0:
                                        if (!(i = e.apiKey)) return [2, this.completeRequest({
                                            context: e,
                                            err: "Session replay event batch not sent due to missing api key"
                                        })];
                                        if (!(o = e.deviceId)) return [2, this.completeRequest({
                                            context: e,
                                            err: "Session replay event batch not sent due to missing device ID"
                                        })];
                                        if (a = B(), s = e4, u = e.sampleRate, l = new URLSearchParams({
                                                device_id: o,
                                                session_id: "".concat(e.sessionId),
                                                type: "".concat(e.type)
                                            }), c = "".concat((null === (r = e.version) || void 0 === r ? void 0 : r.type) || "standalone", "/").concat((null === (n = e.version) || void 0 === n ? void 0 : n.version) || s), 0 === (d = this.payloadBatcher({
                                                version: 1,
                                                events: e.events
                                            })).events.length) return this.completeRequest({
                                            context: e
                                        }), [2];
                                        h.label = 1;
                                    case 1:
                                        return h.trys.push([1, 3, , 4]), f = {
                                            headers: {
                                                "Content-Type": "application/json",
                                                Accept: "*/*",
                                                Authorization: "Bearer ".concat(i),
                                                "X-Client-Version": s,
                                                "X-Client-Library": c,
                                                "X-Client-Url": a.substring(0, 1e3),
                                                "X-Client-Sample-Rate": "".concat(u)
                                            },
                                            body: JSON.stringify(d),
                                            method: "POST"
                                        }, [4, fetch("".concat(H(e.serverZone, this.trackServerUrl), "?").concat(l.toString()), f)];
                                    case 2:
                                        if (null === (p = h.sent())) return this.completeRequest({
                                            context: e,
                                            err: "Unexpected error occurred"
                                        }), [2];
                                        if (t) this.handleReponse(p.status, e);
                                        else {
                                            g = "";
                                            try {
                                                g = JSON.stringify(p.body, null, 2)
                                            } catch (e) {}
                                            this.completeRequest({
                                                context: e,
                                                success: "".concat(p.status, ": ").concat(g)
                                            })
                                        }
                                        return [3, 4];
                                    case 3:
                                        return v = h.sent(), this.completeRequest({
                                            context: e,
                                            err: v
                                        }), [3, 4];
                                    case 4:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.handleReponse = function(e, t) {
                        switch (new e0.d().buildStatus(e)) {
                            case e1.q.Success:
                                this.handleSuccessResponse(t);
                                break;
                            case e1.q.Failed:
                                this.handleOtherResponse(t);
                                break;
                            default:
                                this.completeRequest({
                                    context: t,
                                    err: "Network error occurred, event batch rejected"
                                })
                        }
                    }, e.prototype.handleSuccessResponse = function(e) {
                        var t = Math.round(new Blob(e.events).size / 1024);
                        this.completeRequest({
                            context: e,
                            success: "Session replay event batch tracked successfully for session id ".concat(e.sessionId, ", size of events: ").concat(t, " KB")
                        })
                    }, e.prototype.handleOtherResponse = function(e) {
                        this.addToQueue((0, P.__assign)((0, P.__assign)({}, e), {
                            timeout: e.attempts * this.retryTimeout
                        }))
                    }, e.prototype.completeRequest = function(e) {
                        var t = e.context,
                            r = e.err,
                            n = e.success;
                        t.onComplete(), r ? this.loggerProvider.warn(r) : n && this.loggerProvider.log(n)
                    }, e
                }(),
                e5 = r(68470),
                e7 = function() {
                    function e(e) {
                        var t, r, n, i = this;
                        this.minInterval = 500, this.maxInterval = 1e4, this.maxPersistedEventsSize = 1e6, this.interval = this.minInterval, this._timeAtLastSplit = Date.now(), this.shouldSplitEventsList = function(e, t) {
                            var r = i.getStringSize(t);
                            return i.getEventsArraySize(e) + r >= i.maxPersistedEventsSize || Date.now() - i.timeAtLastSplit > i.interval && !!e.length && (i.interval = Math.min(i.maxInterval, i.interval + i.minInterval), i._timeAtLastSplit = Date.now(), !0)
                        }, this.loggerProvider = e.loggerProvider, this.minInterval = null !== (t = e.minInterval) && void 0 !== t ? t : this.minInterval, this.maxInterval = null !== (r = e.maxInterval) && void 0 !== r ? r : this.maxInterval, this.maxPersistedEventsSize = null !== (n = e.maxPersistedEventsSize) && void 0 !== n ? n : this.maxPersistedEventsSize
                    }
                    return Object.defineProperty(e.prototype, "timeAtLastSplit", {
                        get: function() {
                            return this._timeAtLastSplit
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.getStringSize = function(e) {
                        return e.length
                    }, e.prototype.getEventsArraySize = function(e) {
                        var t, r, n = 0;
                        try {
                            for (var i = (0, P.__values)(e), o = i.next(); !o.done; o = i.next()) {
                                var a = o.value;
                                n += this.getStringSize(a)
                            }
                        } catch (e) {
                            t = {
                                error: e
                            }
                        } finally {
                            try {
                                o && !o.done && (r = i.return) && r.call(i)
                            } finally {
                                if (t) throw t.error
                            }
                        }
                        return n + (2 + Math.max(0, e.length - 1) + 2 * e.length)
                    }, e
                }();
            (g = b || (b = {})).RECORDING = "recording", g.SENT = "sent";
            var e8 = "sessionCurrentSequence",
                e6 = "sequencesToSend",
                e9 = function() {
                    var e = (0, U.l)();
                    return new Promise(function(t, r) {
                        if (!e) return r(Error("Global scope not found"));
                        if (!e.indexedDB) return r(Error("Session Replay: cannot find indexedDB"));
                        try {
                            var n = e.indexedDB.open("keyval-store");
                            n.onupgradeneeded = function() {
                                1 === n.result.version && (n.result.close(), n.transaction && n.transaction.abort(), e.indexedDB.deleteDatabase("keyval-store"), t())
                            }, n.onsuccess = function() {
                                t(n.result)
                            }, n.onerror = function() {
                                r(n.error)
                            }
                        } catch (e) {
                            r(e)
                        }
                    })
                },
                te = function(e) {
                    return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                        return (0, P.__generator)(this, function(t) {
                            switch (t.label) {
                                case 0:
                                    if (!(e.length > 0)) return [3, 2];
                                    return [4, Promise.all(e.splice(0, 10))];
                                case 1:
                                    return t.sent(), [3, 0];
                                case 2:
                                    return [2]
                            }
                        })
                    })
                },
                tt = function(e) {
                    var t, r;
                    return e.objectStoreNames.contains(e8) || (r = e.createObjectStore(e8, {
                        keyPath: "sessionId"
                    })), e.objectStoreNames.contains(e6) || (t = e.createObjectStore(e6, {
                        keyPath: "sequenceId",
                        autoIncrement: !0
                    })).createIndex("sessionId", "sessionId"), {
                        sequencesStore: t,
                        currentSequenceStore: r
                    }
                },
                tr = function(e) {
                    function t(t) {
                        var r = e.call(this, t) || this;
                        return r.getSequencesToSend = function() {
                            return (0, P.__awaiter)(r, void 0, void 0, function() {
                                var e, t, r, n, i, o;
                                return (0, P.__generator)(this, function(a) {
                                    switch (a.label) {
                                        case 0:
                                            return a.trys.push([0, 5, , 6]), e = [], [4, this.db.transaction("sequencesToSend").store.openCursor()];
                                        case 1:
                                            t = a.sent(), a.label = 2;
                                        case 2:
                                            if (!t) return [3, 4];
                                            return n = (r = t.value).sessionId, i = r.events, e.push({
                                                events: i,
                                                sequenceId: t.key,
                                                sessionId: n
                                            }), [4, t.continue()];
                                        case 3:
                                            return t = a.sent(), [3, 2];
                                        case 4:
                                            return [2, e];
                                        case 5:
                                            return o = a.sent(), this.loggerProvider.warn("".concat(e2, ": ").concat(o)), [3, 6];
                                        case 6:
                                            return [2, void 0]
                                    }
                                })
                            })
                        }, r.storeCurrentSequence = function(e) {
                            return (0, P.__awaiter)(r, void 0, void 0, function() {
                                var t, r, n;
                                return (0, P.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            return i.trys.push([0, 4, , 5]), [4, this.db.get(e8, e)];
                                        case 1:
                                            if (!(t = i.sent())) return [2, void 0];
                                            return [4, this.db.put(e6, {
                                                sessionId: e,
                                                events: t.events
                                            })];
                                        case 2:
                                            return r = i.sent(), [4, this.db.put(e8, {
                                                sessionId: e,
                                                events: []
                                            })];
                                        case 3:
                                            return i.sent(), [2, (0, P.__assign)((0, P.__assign)({}, t), {
                                                sessionId: e,
                                                sequenceId: r
                                            })];
                                        case 4:
                                            return n = i.sent(), this.loggerProvider.warn("".concat(e2, ": ").concat(n)), [3, 5];
                                        case 5:
                                            return [2, void 0]
                                    }
                                })
                            })
                        }, r.addEventToCurrentSequence = function(e, t) {
                            return (0, P.__awaiter)(r, void 0, void 0, function() {
                                var r, n, i, o, a, s;
                                return (0, P.__generator)(this, function(u) {
                                    switch (u.label) {
                                        case 0:
                                            return u.trys.push([0, 10, , 11]), [4, (r = this.db.transaction(e8, "readwrite")).store.get(e)];
                                        case 1:
                                            if (n = u.sent()) return [3, 3];
                                            return [4, r.store.put({
                                                sessionId: e,
                                                events: [t]
                                            })];
                                        case 2:
                                            return u.sent(), [2];
                                        case 3:
                                            if (i = void 0, !this.shouldSplitEventsList(n.events, t)) return [3, 5];
                                            return i = n.events, [4, r.store.put({
                                                sessionId: e,
                                                events: [t]
                                            })];
                                        case 4:
                                            return u.sent(), [3, 7];
                                        case 5:
                                            return o = n.events.concat(t), [4, r.store.put({
                                                sessionId: e,
                                                events: o
                                            })];
                                        case 6:
                                            u.sent(), u.label = 7;
                                        case 7:
                                            return [4, r.done];
                                        case 8:
                                            if (u.sent(), !i) return [2, void 0];
                                            return [4, this.storeSendingEvents(e, i)];
                                        case 9:
                                            if (!(a = u.sent())) return [2, void 0];
                                            return [2, {
                                                events: i,
                                                sessionId: e,
                                                sequenceId: a
                                            }];
                                        case 10:
                                            return s = u.sent(), this.loggerProvider.warn("".concat(e2, ": ").concat(s)), [3, 11];
                                        case 11:
                                            return [2, void 0]
                                    }
                                })
                            })
                        }, r.storeSendingEvents = function(e, t) {
                            return (0, P.__awaiter)(r, void 0, void 0, function() {
                                var r;
                                return (0, P.__generator)(this, function(n) {
                                    switch (n.label) {
                                        case 0:
                                            return n.trys.push([0, 2, , 3]), [4, this.db.put(e6, {
                                                sessionId: e,
                                                events: t
                                            })];
                                        case 1:
                                            return [2, n.sent()];
                                        case 2:
                                            return r = n.sent(), this.loggerProvider.warn("".concat(e2, ": ").concat(r)), [3, 3];
                                        case 3:
                                            return [2, void 0]
                                    }
                                })
                            })
                        }, r.cleanUpSessionEventsStore = function(e, t) {
                            return (0, P.__awaiter)(r, void 0, void 0, function() {
                                var e;
                                return (0, P.__generator)(this, function(r) {
                                    switch (r.label) {
                                        case 0:
                                            if (!t) return [2];
                                            r.label = 1;
                                        case 1:
                                            return r.trys.push([1, 3, , 4]), [4, this.db.delete(e6, t)];
                                        case 2:
                                            return r.sent(), [3, 4];
                                        case 3:
                                            return e = r.sent(), this.loggerProvider.warn("".concat(e2, ": ").concat(e)), [3, 4];
                                        case 4:
                                            return [2]
                                    }
                                })
                            })
                        }, r.transitionFromKeyValStore = function(e) {
                            return (0, P.__awaiter)(r, void 0, void 0, function() {
                                var t, r, n, i, o, a, s, u = this;
                                return (0, P.__generator)(this, function(l) {
                                    switch (l.label) {
                                        case 0:
                                            return l.trys.push([0, 6, , 7]), [4, e9()];
                                        case 1:
                                            if (!(t = l.sent())) return [2];
                                            r = function(e, t) {
                                                return (0, P.__awaiter)(u, void 0, void 0, function() {
                                                    var r, n, i = this;
                                                    return (0, P.__generator)(this, function(o) {
                                                        switch (o.label) {
                                                            case 0:
                                                                return r = t.sessionSequences, n = [], Object.keys(r).forEach(function(o) {
                                                                    var a = parseInt(o, 10),
                                                                        s = r[a];
                                                                    if (a === t.currentSequenceId) {
                                                                        var u = s.events.map(function(t) {
                                                                            return (0, P.__awaiter)(i, void 0, void 0, function() {
                                                                                return (0, P.__generator)(this, function(r) {
                                                                                    return [2, this.addEventToCurrentSequence(e, t)]
                                                                                })
                                                                            })
                                                                        });
                                                                        n.push.apply(n, (0, P.__spreadArray)([], (0, P.__read)(u), !1))
                                                                    } else s.status !== b.SENT && n.push(i.storeSendingEvents(e, s.events))
                                                                }), [4, te(n)];
                                                            case 1:
                                                                return o.sent(), [2]
                                                        }
                                                    })
                                                })
                                            }, n = "".concat(k.f1, "_").concat(this.apiKey.substring(0, 10)), l.label = 2;
                                        case 2:
                                            return l.trys.push([2, 4, , 5]), i = t.transaction("keyval").objectStore("keyval").getAll(n), [4, new Promise(function(t) {
                                                i.onsuccess = function(n) {
                                                    return (0, P.__awaiter)(u, void 0, void 0, function() {
                                                        var i, o, a, s = this;
                                                        return (0, P.__generator)(this, function(u) {
                                                            switch (u.label) {
                                                                case 0:
                                                                    if (!(o = (i = n && n.target.result) && i[0])) return [3, 2];
                                                                    return a = [], Object.keys(o).forEach(function(t) {
                                                                        var n = parseInt(t, 10),
                                                                            i = o[n];
                                                                        if (e === n) a.push(r(n, i));
                                                                        else {
                                                                            var u = i.sessionSequences;
                                                                            Object.keys(u).forEach(function(e) {
                                                                                var t = parseInt(e, 10);
                                                                                u[t].status !== b.SENT && a.push(s.storeSendingEvents(n, u[t].events))
                                                                            })
                                                                        }
                                                                    }), [4, te(a)];
                                                                case 1:
                                                                    u.sent(), u.label = 2;
                                                                case 2:
                                                                    return t(), [2]
                                                            }
                                                        })
                                                    })
                                                }
                                            })];
                                        case 3:
                                            return l.sent(), (o = (0, U.l)()) && o.indexedDB.deleteDatabase("keyval-store"), [3, 5];
                                        case 4:
                                            return a = l.sent(), this.loggerProvider.warn("Failed to transition session replay events from keyval to new store: ".concat(a)), [3, 5];
                                        case 5:
                                            return [3, 7];
                                        case 6:
                                            return s = l.sent(), this.loggerProvider.warn("Failed to access keyval store: ".concat(s, ". For more information, visit: https://www.docs.developers.amplitude.com/session-replay/sdks/standalone/#indexeddb-best-practices")), [3, 7];
                                        case 7:
                                            return [2]
                                    }
                                })
                            })
                        }, r.apiKey = t.apiKey, r.db = t.db, r
                    }
                    return (0, P.__extends)(t, e), t.new = function(e, r, n) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var i, o, a, s;
                            return (0, P.__generator)(this, function(u) {
                                switch (u.label) {
                                    case 0:
                                        var l;
                                        return u.trys.push([0, 3, , 4]), i = "replay" === e ? "" : "_".concat(e), [4, (l = "".concat(r.apiKey.substring(0, 10), "_amp_session_replay_events").concat(i), (0, P.__awaiter)(void 0, void 0, void 0, function() {
                                            return (0, P.__generator)(this, function(e) {
                                                switch (e.label) {
                                                    case 0:
                                                        return [4, (0, e5.X3)(l, 1, {
                                                            upgrade: tt
                                                        })];
                                                    case 1:
                                                        return [2, e.sent()]
                                                }
                                            })
                                        }))];
                                    case 1:
                                        return o = u.sent(), [4, (a = new t((0, P.__assign)((0, P.__assign)({}, r), {
                                            db: o
                                        }))).transitionFromKeyValStore(n)];
                                    case 2:
                                        return u.sent(), [2, a];
                                    case 3:
                                        return s = u.sent(), r.loggerProvider.warn("".concat(e2, ": ").concat(s)), [3, 4];
                                    case 4:
                                        return [2]
                                }
                            })
                        })
                    }, t.prototype.getCurrentSequenceEvents = function(e) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var t, r, n, i, o, a;
                            return (0, P.__generator)(this, function(s) {
                                switch (s.label) {
                                    case 0:
                                        if (!e) return [3, 2];
                                        return [4, this.db.get("sessionCurrentSequence", e)];
                                    case 1:
                                        if (!(t = s.sent())) return [2, void 0];
                                        return [2, [t]];
                                    case 2:
                                        r = [], s.label = 3;
                                    case 3:
                                        return s.trys.push([3, 8, 9, 10]), [4, this.db.getAll("sessionCurrentSequence")];
                                    case 4:
                                        i = (n = P.__values.apply(void 0, [s.sent()])).next(), s.label = 5;
                                    case 5:
                                        if (i.done) return [3, 7];
                                        t = i.value, r.push(t), s.label = 6;
                                    case 6:
                                        return i = n.next(), [3, 5];
                                    case 7:
                                        return [3, 10];
                                    case 8:
                                        return o = {
                                            error: s.sent()
                                        }, [3, 10];
                                    case 9:
                                        try {
                                            i && !i.done && (a = n.return) && a.call(n)
                                        } finally {
                                            if (o) throw o.error
                                        }
                                        return [7];
                                    case 10:
                                        return [2, r]
                                }
                            })
                        })
                    }, t
                }(e7),
                tn = function(e) {
                    function t() {
                        var t = null !== e && e.apply(this, arguments) || this;
                        return t.finalizedSequences = {}, t.sequences = {}, t.sequenceId = 0, t
                    }
                    return (0, P.__extends)(t, e), t.prototype.resetCurrentSequence = function(e) {
                        this.sequences[e] = []
                    }, t.prototype.addSequence = function(e) {
                        var t = this.sequenceId++,
                            r = (0, P.__spreadArray)([], (0, P.__read)(this.sequences[e]), !1);
                        return this.finalizedSequences[t] = {
                            sessionId: e,
                            events: r
                        }, this.resetCurrentSequence(e), {
                            sequenceId: t,
                            events: r,
                            sessionId: e
                        }
                    }, t.prototype.getSequencesToSend = function() {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(e) {
                                return [2, Object.entries(this.finalizedSequences).map(function(e) {
                                    var t = (0, P.__read)(e, 2),
                                        r = t[0],
                                        n = t[1],
                                        i = n.sessionId,
                                        o = n.events;
                                    return {
                                        sequenceId: Number(r),
                                        sessionId: i,
                                        events: o
                                    }
                                })]
                            })
                        })
                    }, t.prototype.storeCurrentSequence = function(e) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(t) {
                                return this.sequences[e] ? [2, this.addSequence(e)] : [2, void 0]
                            })
                        })
                    }, t.prototype.addEventToCurrentSequence = function(e, t) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var r;
                            return (0, P.__generator)(this, function(n) {
                                return this.sequences[e] || this.resetCurrentSequence(e), this.shouldSplitEventsList(this.sequences[e], t) && (r = this.addSequence(e)), this.sequences[e].push(t), [2, r]
                            })
                        })
                    }, t.prototype.storeSendingEvents = function(e, t) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(r) {
                                return this.finalizedSequences[this.sequenceId] = {
                                    sessionId: e,
                                    events: t
                                }, [2, this.sequenceId++]
                            })
                        })
                    }, t.prototype.cleanUpSessionEventsStore = function(e, t) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(e) {
                                return void 0 !== t && delete this.finalizedSequences[t], [2]
                            })
                        })
                    }, t
                }(e7),
                ti = function(e) {
                    var t = e.config,
                        r = e.sessionId,
                        n = e.minInterval,
                        i = e.maxInterval,
                        o = e.type,
                        a = e.payloadBatcher,
                        s = e.storeType;
                    return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                        var e, u, l, c, d, f;

                        function p(t) {
                            return void 0 === t && (t = !1), (0, P.__awaiter)(this, void 0, void 0, function() {
                                return (0, P.__generator)(this, function(r) {
                                    return [2, e.flush(t)]
                                })
                            })
                        }
                        return (0, P.__generator)(this, function(g) {
                            switch (g.label) {
                                case 0:
                                    if (e = new e3((0, P.__assign)((0, P.__assign)({}, t), {
                                            loggerProvider: t.loggerProvider,
                                            payloadBatcher: a
                                        })), u = function() {
                                            return new tn({
                                                loggerProvider: t.loggerProvider,
                                                maxInterval: i,
                                                minInterval: n
                                            })
                                        }, l = function() {
                                            return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                                                var e;
                                                return (0, P.__generator)(this, function(a) {
                                                    switch (a.label) {
                                                        case 0:
                                                            return [4, tr.new(o, {
                                                                loggerProvider: t.loggerProvider,
                                                                minInterval: n,
                                                                maxInterval: i,
                                                                apiKey: t.apiKey
                                                            }, r)];
                                                        case 1:
                                                            return e = a.sent(), t.loggerProvider.log("Failed to initialize idb store, falling back to memory store."), [2, null != e ? e : u()]
                                                    }
                                                })
                                            })
                                        }, "idb" !== s) return [3, 2];
                                    return [4, l()];
                                case 1:
                                    return d = g.sent(), [3, 3];
                                case 2:
                                    d = u(), g.label = 3;
                                case 3:
                                    return c = d, f = function(r) {
                                        var n = r.events,
                                            i = r.sessionId,
                                            a = r.deviceId,
                                            s = r.sequenceId;
                                        t.debugMode && J().then(function(e) {
                                            var r = e.totalStorageSize,
                                                n = e.percentOfQuota,
                                                i = e.usageDetails;
                                            t.loggerProvider.debug("Total storage size: ".concat(r, " KB, percentage of quota: ").concat(n, "%, usage details: ").concat(i))
                                        }).catch(function() {}), e.sendEventsList({
                                            events: n,
                                            sessionId: i,
                                            flushMaxRetries: t.flushMaxRetries,
                                            apiKey: t.apiKey,
                                            deviceId: a,
                                            sampleRate: t.sampleRate,
                                            serverZone: t.serverZone,
                                            version: t.version,
                                            type: o,
                                            onComplete: function() {
                                                return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                                                    return (0, P.__generator)(this, function(e) {
                                                        switch (e.label) {
                                                            case 0:
                                                                return [4, c.cleanUpSessionEventsStore(i, s)];
                                                            case 1:
                                                                return e.sent(), [2]
                                                        }
                                                    })
                                                })
                                            }
                                        })
                                    }, [2, {
                                        sendCurrentSequenceEvents: function(e) {
                                            var r = e.sessionId,
                                                n = e.deviceId;
                                            c.storeCurrentSequence(r).then(function(e) {
                                                e && f({
                                                    sequenceId: e.sequenceId,
                                                    events: e.events,
                                                    sessionId: e.sessionId,
                                                    deviceId: n
                                                })
                                            }).catch(function(e) {
                                                t.loggerProvider.warn("Failed to get current sequence of session replay events for session:", e)
                                            })
                                        },
                                        addEvent: function(e) {
                                            var r = e.event,
                                                n = e.sessionId,
                                                i = e.deviceId;
                                            c.addEventToCurrentSequence(n, r.data).then(function(e) {
                                                return e && f({
                                                    sequenceId: e.sequenceId,
                                                    events: e.events,
                                                    sessionId: e.sessionId,
                                                    deviceId: i
                                                })
                                            }).catch(function(e) {
                                                t.loggerProvider.warn("Failed to add event to session replay capture:", e)
                                            })
                                        },
                                        sendStoredEvents: function(e) {
                                            var t = e.deviceId;
                                            return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                                                var e;
                                                return (0, P.__generator)(this, function(r) {
                                                    switch (r.label) {
                                                        case 0:
                                                            return [4, c.getSequencesToSend()];
                                                        case 1:
                                                            return (e = r.sent()) && e.forEach(function(e) {
                                                                f({
                                                                    sequenceId: e.sequenceId,
                                                                    events: e.events,
                                                                    sessionId: e.sessionId,
                                                                    deviceId: t
                                                                })
                                                            }), [2]
                                                    }
                                                })
                                            })
                                        },
                                        flush: p
                                    }]
                            }
                        })
                    })
                },
                to = function() {
                    function e() {
                        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                        var r = new Map;
                        e.forEach(function(e) {
                            r.set(e.name, e.manager)
                        }), this.managers = r
                    }
                    return e.prototype.sendStoredEvents = function(e) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var t;
                            return (0, P.__generator)(this, function(r) {
                                switch (r.label) {
                                    case 0:
                                        return t = [], this.managers.forEach(function(r) {
                                            t.push(r.sendStoredEvents(e))
                                        }), [4, Promise.all(t)];
                                    case 1:
                                        return r.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.addEvent = function(e) {
                        var t, r = e.sessionId,
                            n = e.event,
                            i = e.deviceId;
                        null === (t = this.managers.get(n.type)) || void 0 === t || t.addEvent({
                            sessionId: r,
                            event: n,
                            deviceId: i
                        })
                    }, e.prototype.sendCurrentSequenceEvents = function(e) {
                        var t = e.sessionId,
                            r = e.deviceId;
                        this.managers.forEach(function(e) {
                            e.sendCurrentSequenceEvents({
                                sessionId: t,
                                deviceId: r
                            })
                        })
                    }, e.prototype.flush = function(e) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var t;
                            return (0, P.__generator)(this, function(r) {
                                switch (r.label) {
                                    case 0:
                                        return t = [], this.managers.forEach(function(r) {
                                            t.push(r.flush(e))
                                        }), [4, Promise.all(t)];
                                    case 1:
                                        return r.sent(), [2]
                                }
                            })
                        })
                    }, e
                }();
            let ta = {
                    Node: ["childNodes", "parentNode", "parentElement", "textContent"],
                    ShadowRoot: ["host", "styleSheets"],
                    Element: ["shadowRoot", "querySelector", "querySelectorAll"],
                    MutationObserver: []
                },
                ts = {
                    Node: ["contains", "getRootNode"],
                    ShadowRoot: ["getSelection"],
                    Element: [],
                    MutationObserver: ["constructor"]
                },
                tu = {},
                tl = {},
                tc = {
                    parentElement: function(e) {
                        return function(e, t, r) {
                            var n;
                            let i = `${e}.${String(r)}`;
                            if (tl[i]) return tl[i].call(t);
                            let o = null == (n = Object.getOwnPropertyDescriptor(function(e) {
                                if (tu[e]) return tu[e];
                                let t = function(e) {
                                        var t, r;
                                        let n = null == (r = null == (t = null == globalThis ? void 0 : globalThis.Zone) ? void 0 : t.__symbol__) ? void 0 : r.call(t, e);
                                        return n && globalThis[n] ? globalThis[n] : void 0
                                    }(e) || globalThis[e],
                                    r = t.prototype,
                                    n = e in ta ? ta[e] : void 0,
                                    i = !!(n && n.every(e => {
                                        var t, n;
                                        return !!(null == (n = null == (t = Object.getOwnPropertyDescriptor(r, e)) ? void 0 : t.get) ? void 0 : n.toString().includes("[native code]"))
                                    })),
                                    o = e in ts ? ts[e] : void 0,
                                    a = !!(o && o.every(e => {
                                        var t;
                                        return "function" == typeof r[e] && (null == (t = r[e]) ? void 0 : t.toString().includes("[native code]"))
                                    }));
                                if (i && a) return tu[e] = t.prototype, t.prototype;
                                try {
                                    let n = document.createElement("iframe");
                                    document.body.appendChild(n);
                                    let i = n.contentWindow;
                                    if (!i) return t.prototype;
                                    let o = i[e].prototype;
                                    if (document.body.removeChild(n), !o) return r;
                                    return tu[e] = o
                                } catch {
                                    return r
                                }
                            }(e), r)) ? void 0 : n.get;
                            return o ? (tl[i] = o, o.call(t)) : t[r]
                        }("Node", e, "parentElement")
                    }
                };

            function td() {
                var e = (0, U.l)();
                return (null == e ? void 0 : e.innerHeight) || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight || 0
            }

            function tf() {
                var e = (0, U.l)();
                return (null == e ? void 0 : e.innerWidth) || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth || 0
            }

            function tp(e, t, r) {
                for (var n = null, i = [], o = e, a = 0; o && "break" !== function() {
                        var e, s, u, l, c = new Date().getTime() - S.getTime();
                        if (void 0 !== T.timeoutMs && c > T.timeoutMs) throw Error("Timeout: Can't find a unique selector after ".concat(c, "ms"));
                        var d = tE((e = o.getAttribute("id")) && T.idName(e) ? {
                                name: "#" + CSS.escape(e),
                                penalty: 0
                            } : null) || tE.apply(void 0, (0, P.__spreadArray)([], (0, P.__read)(Array.from(o.attributes).filter(function(e) {
                                return T.attr(e.name, e.value)
                            }).map(function(e) {
                                return {
                                    name: "[".concat(CSS.escape(e.name), '="').concat(CSS.escape(e.value), '"]'),
                                    penalty: .5
                                }
                            })), !1)) || tE.apply(void 0, (0, P.__spreadArray)([], (0, P.__read)(Array.from(o.classList).filter(T.className).map(function(e) {
                                return {
                                    name: "." + CSS.escape(e),
                                    penalty: 1
                                }
                            })), !1)) || tE((s = o.tagName.toLowerCase(), T.tagName(s) ? {
                                name: s,
                                penalty: 2
                            } : null)) || [ty()],
                            f = function(e) {
                                var t = e.parentNode;
                                if (!t) return null;
                                var r = t.firstChild;
                                if (!r) return null;
                                for (var n = 0; r && (r.nodeType === Node.ELEMENT_NODE && n++, r !== e);) r = r.nextSibling;
                                return n
                            }(o);
                        if ("all" == t) f && (d = d.concat(d.filter(tT).map(function(e) {
                            return tb(e, f)
                        })));
                        else if ("two" == t) d = d.slice(0, 1), f && (d = d.concat(d.filter(tT).map(function(e) {
                            return tb(e, f)
                        })));
                        else if ("one" == t) {
                            var p = (0, P.__read)(d = d.slice(0, 1), 1)[0];
                            f && tT(p) && (d = [tb(p, f)])
                        } else "none" == t && (d = [ty()], f && (d = [tb(d[0], f)]));
                        try {
                            for (var g = (u = void 0, (0, P.__values)(d)), v = g.next(); !v.done; v = g.next()) {
                                var p = v.value;
                                p.level = a
                            }
                        } catch (e) {
                            u = {
                                error: e
                            }
                        } finally {
                            try {
                                v && !v.done && (l = g.return) && l.call(g)
                            } finally {
                                if (u) throw u.error
                            }
                        }
                        if (i.push(d), i.length >= T.seedMinLength && (n = tg(i, r))) return "break";
                        o = o.parentElement, a++
                    }(););
                return (n || (n = tg(i, r)), !n && r) ? r() : n
            }

            function tg(e, t) {
                var r, n, i = tP(function e(t, r) {
                    var n, i, o, a, s;
                    return void 0 === r && (r = []), (0, P.__generator)(this, function(u) {
                        switch (u.label) {
                            case 0:
                                if (!(t.length > 0)) return [3, 9];
                                u.label = 1;
                            case 1:
                                u.trys.push([1, 6, 7, 8]), i = (n = (0, P.__values)(t[0])).next(), u.label = 2;
                            case 2:
                                if (i.done) return [3, 5];
                                return o = i.value, [5, (0, P.__values)(e(t.slice(1, t.length), r.concat(o)))];
                            case 3:
                                u.sent(), u.label = 4;
                            case 4:
                                return i = n.next(), [3, 2];
                            case 5:
                                return [3, 8];
                            case 6:
                                return a = {
                                    error: u.sent()
                                }, [3, 8];
                            case 7:
                                try {
                                    i && !i.done && (s = n.return) && s.call(n)
                                } finally {
                                    if (a) throw a.error
                                }
                                return [7];
                            case 8:
                                return [3, 11];
                            case 9:
                                return [4, r];
                            case 10:
                                u.sent(), u.label = 11;
                            case 11:
                                return [2]
                        }
                    })
                }(e));
                if (i.length > T.threshold) return t ? t() : null;
                try {
                    for (var o = (0, P.__values)(i), a = o.next(); !a.done; a = o.next()) {
                        var s = a.value;
                        if (tm(s)) return s
                    }
                } catch (e) {
                    r = {
                        error: e
                    }
                } finally {
                    try {
                        a && !a.done && (n = o.return) && n.call(o)
                    } finally {
                        if (r) throw r.error
                    }
                }
                return null
            }

            function tv(e) {
                for (var t = e[0], r = t.name, n = 1; n < e.length; n++) {
                    var i = e[n].level || 0;
                    r = t.level === i - 1 ? "".concat(e[n].name, " > ").concat(r) : "".concat(e[n].name, " ").concat(r), t = e[n]
                }
                return r
            }

            function th(e) {
                return e.map(function(e) {
                    return e.penalty
                }).reduce(function(e, t) {
                    return e + t
                }, 0)
            }

            function tm(e) {
                var t = tv(e);
                switch (E.querySelectorAll(t).length) {
                    case 0:
                        throw Error("Can't select any node with this selector: ".concat(t));
                    case 1:
                        return !0;
                    default:
                        return !1
                }
            }

            function ty() {
                return {
                    name: "*",
                    penalty: 3
                }
            }

            function tb(e, t) {
                return {
                    name: e.name + ":nth-child(".concat(t, ")"),
                    penalty: e.penalty + 1
                }
            }

            function tT(e) {
                return "html" !== e.name && !e.name.startsWith("#")
            }

            function tE() {
                for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                var r = e.filter(tS);
                return r.length > 0 ? r : null
            }

            function tS(e) {
                return null != e
            }

            function tP(e) {
                return (0, P.__spreadArray)([], (0, P.__read)(e), !1).sort(function(e, t) {
                    return th(e) - th(t)
                })
            }
            var tO = function(e) {
                    var t = e.version,
                        r = e.events,
                        n = [];
                    return r.forEach(function(e) {
                        var t = JSON.parse(e);
                        t.count = 1, "click" === t.type && n.push(t)
                    }), {
                        version: t,
                        events: n
                    }
                },
                tC = function(e) {
                    var t = e.version,
                        r = e.events,
                        n = [];
                    return r.forEach(function(e) {
                        var t = JSON.parse(e);
                        "click" === t.type && n.push(t)
                    }), {
                        version: t,
                        events: Object.values(n.reduce(function(e, t) {
                            var r = t.x,
                                n = t.y,
                                i = t.selector,
                                o = t.timestamp,
                                a = o - o % 36e5,
                                s = "".concat(r, ":").concat(n, ":").concat(null != i ? i : "", ":").concat(a);
                            return e[s] ? e[s].count += 1 : e[s] = (0, P.__assign)((0, P.__assign)({}, t), {
                                timestamp: a,
                                count: 1
                            }), e
                        }, {}))
                    }
                },
                tD = function(e, t) {
                    var r = t.eventsManager,
                        n = t.sessionId,
                        i = t.deviceIdFn,
                        o = t.mirror,
                        a = t.ugcFilterRules;
                    return function(t) {
                        if (t.type === ei.Click) {
                            var s, u, l, c, d, f, p = (0, U.l)();
                            if (p) {
                                var g = p.location,
                                    v = p.innerHeight,
                                    h = p.innerWidth;
                                if (g) {
                                    var m = t.x,
                                        y = t.y;
                                    if (void 0 !== m && void 0 !== y) {
                                        var b = o.getNode(t.id);
                                        if (b) try {
                                            f = function(e, t) {
                                                if (S = new Date, e.nodeType !== Node.ELEMENT_NODE) throw Error("Can't generate CSS selector for non-element node type.");
                                                if ("html" === e.tagName.toLowerCase()) return "html";
                                                var r, n = {
                                                    root: document.body,
                                                    idName: function(e) {
                                                        return !0
                                                    },
                                                    className: function(e) {
                                                        return !0
                                                    },
                                                    tagName: function(e) {
                                                        return !0
                                                    },
                                                    attr: function(e, t) {
                                                        return !1
                                                    },
                                                    seedMinLength: 1,
                                                    optimizedMinLength: 2,
                                                    threshold: 1e3,
                                                    maxNumberOfTries: 1e4,
                                                    timeoutMs: void 0
                                                };
                                                E = (r = (T = (0, P.__assign)((0, P.__assign)({}, n), void 0)).root).nodeType === Node.DOCUMENT_NODE ? r : r === n.root ? r.ownerDocument : r;
                                                var i = tp(e, "all", function() {
                                                    return tp(e, "two", function() {
                                                        return tp(e, "one", function() {
                                                            return tp(e, "none")
                                                        })
                                                    })
                                                });
                                                if (i) {
                                                    var o = tP(function e(t, r, n) {
                                                        var i, o, a;
                                                        return void 0 === n && (n = {
                                                            counter: 0,
                                                            visited: new Map
                                                        }), (0, P.__generator)(this, function(s) {
                                                            switch (s.label) {
                                                                case 0:
                                                                    if (!(t.length > 2 && t.length > T.optimizedMinLength)) return [3, 5];
                                                                    i = 1, s.label = 1;
                                                                case 1:
                                                                    var u;
                                                                    if (!(i < t.length - 1)) return [3, 5];
                                                                    if (n.counter > T.maxNumberOfTries || (n.counter += 1, (o = (0, P.__spreadArray)([], (0, P.__read)(t), !1)).splice(i, 1), a = tv(o), n.visited.has(a))) return [2];
                                                                    if (!(tm(o) && (u = o, E.querySelector(tv(u)) === r))) return [3, 4];
                                                                    return [4, o];
                                                                case 2:
                                                                    return s.sent(), n.visited.set(a, !0), [5, (0, P.__values)(e(o, r, n))];
                                                                case 3:
                                                                    s.sent(), s.label = 4;
                                                                case 4:
                                                                    return i++, [3, 1];
                                                                case 5:
                                                                    return [2]
                                                            }
                                                        })
                                                    }(i, e));
                                                    return o.length > 0 && (i = o[0]), tv(i)
                                                }
                                                throw Error("Selector was not found.")
                                            }(b)
                                        } catch (t) {
                                            e.debug("error resolving selector from finder")
                                        }
                                        var O = {
                                                left: (d = p.document).scrollingElement ? d.scrollingElement.scrollLeft : void 0 !== p.pageXOffset ? p.pageXOffset : d.documentElement.scrollLeft || (null == d ? void 0 : d.body) && (null === (s = tc.parentElement(d.body)) || void 0 === s ? void 0 : s.scrollLeft) || (null === (u = null == d ? void 0 : d.body) || void 0 === u ? void 0 : u.scrollLeft) || 0,
                                                top: d.scrollingElement ? d.scrollingElement.scrollTop : void 0 !== p.pageYOffset ? p.pageYOffset : (null == d ? void 0 : d.documentElement.scrollTop) || (null == d ? void 0 : d.body) && (null === (l = tc.parentElement(d.body)) || void 0 === l ? void 0 : l.scrollTop) || (null === (c = null == d ? void 0 : d.body) || void 0 === c ? void 0 : c.scrollTop) || 0
                                            },
                                            C = {
                                                x: m + O.left,
                                                y: y + O.top,
                                                selector: f,
                                                viewportHeight: v,
                                                viewportWidth: h,
                                                pageUrl: X(g.href, a),
                                                timestamp: Date.now(),
                                                type: "click"
                                            },
                                            D = i();
                                        D && r.addEvent({
                                            sessionId: n,
                                            event: {
                                                type: "interaction",
                                                data: JSON.stringify(C)
                                            },
                                            deviceId: D
                                        })
                                    }
                                }
                            }
                        }
                    }
                },
                t_ = function() {
                    function e(e, t) {
                        var r = (0, U.l)();
                        r && r.navigator && "function" == typeof r.navigator.sendBeacon ? this.sendBeacon = function(e, t) {
                            try {
                                if (r.navigator.sendBeacon(e, JSON.stringify(t))) return !0
                            } catch (e) {}
                            return !1
                        } : this.sendBeacon = function() {
                            return !1
                        }, this.sendXhr = function(e, t) {
                            var r = new XMLHttpRequest;
                            return r.open("POST", e, !0), r.setRequestHeader("Accept", "*/*"), r.send(JSON.stringify(t)), !0
                        }, this.basePageUrl = H(t.serverZone, t.trackServerUrl), this.apiKey = t.apiKey, this.context = e
                    }
                    return e.prototype.send = function(e, t) {
                        var r = this.context,
                            n = r.sessionId,
                            i = r.type,
                            o = new URLSearchParams({
                                device_id: e,
                                session_id: String(n),
                                type: String(i),
                                api_key: this.apiKey
                            }),
                            a = "".concat(this.basePageUrl, "?").concat(o.toString());
                        this.sendBeacon(a, t) || this.sendXhr(a, t)
                    }, e
                }(),
                tI = function() {
                    function e(e, t) {
                        var r = this;
                        this.timestamp = Date.now(), this.hook = function(e) {
                            r.update(e)
                        }, this.send = function(e) {
                            return function(t) {
                                var n, i, o = e(),
                                    a = (0, U.l)();
                                a && o && r.transport.send(o, {
                                    version: 1,
                                    events: [{
                                        maxScrollX: r._maxScrollX,
                                        maxScrollY: r._maxScrollY,
                                        maxScrollWidth: r._maxScrollWidth,
                                        maxScrollHeight: r._maxScrollHeight,
                                        viewportHeight: td(),
                                        viewportWidth: tf(),
                                        pageUrl: X(a.location.href, null !== (i = null === (n = r.config.interactionConfig) || void 0 === n ? void 0 : n.ugcFilterRules) && void 0 !== i ? i : []),
                                        timestamp: r.timestamp,
                                        type: "scroll"
                                    }]
                                })
                            }
                        }, this._maxScrollX = 0, this._maxScrollY = 0, this._maxScrollWidth = tf(), this._maxScrollHeight = td(), this.config = t, this.transport = e
                    }
                    return e.default = function(t, r) {
                        return new e(new t_(t, r), r)
                    }, Object.defineProperty(e.prototype, "maxScrollX", {
                        get: function() {
                            return this._maxScrollX
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "maxScrollY", {
                        get: function() {
                            return this._maxScrollY
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "maxScrollWidth", {
                        get: function() {
                            return this._maxScrollWidth
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "maxScrollHeight", {
                        get: function() {
                            return this._maxScrollHeight
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.update = function(e) {
                        var t = Date.now();
                        if (e.x > this._maxScrollX) {
                            var r = tf();
                            this._maxScrollX = e.x;
                            var n = e.x + r;
                            n > this._maxScrollWidth && (this._maxScrollWidth = n), this.timestamp = t
                        }
                        if (e.y > this._maxScrollY) {
                            var i = td();
                            this._maxScrollY = e.y;
                            var o = e.y + i;
                            o > this._maxScrollHeight && (this._maxScrollHeight = o), this.timestamp = t
                        }
                    }, e
                }(),
                tw = function(e) {
                    var t = e.sessionId,
                        r = e.deviceId;
                    this.deviceId = r, this.sessionId = t, t && r && (this.sessionReplayId = "".concat(r, "/").concat(t))
                },
                tk = new function() {
                    var e = this;
                    this.dbs = {}, this.createStore = function(t) {
                        return (0, P.__awaiter)(e, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(e) {
                                switch (e.label) {
                                    case 0:
                                        return [4, (0, e5.X3)(t, 1, {
                                            upgrade: function(e) {
                                                e.objectStoreNames.contains("sessionTargetingMatch") || e.createObjectStore("sessionTargetingMatch", {
                                                    keyPath: "sessionId"
                                                })
                                            }
                                        })];
                                    case 1:
                                        return [2, e.sent()]
                                }
                            })
                        })
                    }, this.openOrCreateDB = function(t) {
                        return (0, P.__awaiter)(e, void 0, void 0, function() {
                            var e, r;
                            return (0, P.__generator)(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        if (this.dbs && this.dbs[t]) return [2, this.dbs[t]];
                                        return e = "".concat(t.substring(0, 10), "_amp_session_replay_targeting"), [4, this.createStore(e)];
                                    case 1:
                                        return r = n.sent(), this.dbs[t] = r, [2, r]
                                }
                            })
                        })
                    }, this.getTargetingMatchForSession = function(t) {
                        var r = t.loggerProvider,
                            n = t.apiKey,
                            i = t.sessionId;
                        return (0, P.__awaiter)(e, void 0, void 0, function() {
                            var e, t, o, a;
                            return (0, P.__generator)(this, function(s) {
                                switch (s.label) {
                                    case 0:
                                        return s.trys.push([0, 3, , 4]), [4, this.openOrCreateDB(n)];
                                    case 1:
                                        return e = s.sent(), t = String(i), [4, e.get("sessionTargetingMatch", t)];
                                    case 2:
                                        return [2, null == (o = s.sent()) ? void 0 : o.targetingMatch];
                                    case 3:
                                        return a = s.sent(), r.warn("Failed to get targeting match for session id ".concat(i, ": ").concat(a)), [3, 4];
                                    case 4:
                                        return [2, void 0]
                                }
                            })
                        })
                    }, this.storeTargetingMatchForSession = function(t) {
                        var r = t.loggerProvider,
                            n = t.apiKey,
                            i = t.sessionId,
                            o = t.targetingMatch;
                        return (0, P.__awaiter)(e, void 0, void 0, function() {
                            var e, t, a;
                            return (0, P.__generator)(this, function(s) {
                                switch (s.label) {
                                    case 0:
                                        return s.trys.push([0, 3, , 4]), [4, this.openOrCreateDB(n)];
                                    case 1:
                                        return e = s.sent(), t = String(i), [4, e.put("sessionTargetingMatch", {
                                            targetingMatch: o,
                                            sessionId: t,
                                            lastUpdated: Date.now()
                                        })];
                                    case 2:
                                        return [2, s.sent()];
                                    case 3:
                                        return a = s.sent(), r.warn("Failed to store targeting match for session id ".concat(i, ": ").concat(a)), [3, 4];
                                    case 4:
                                        return [2, void 0]
                                }
                            })
                        })
                    }, this.clearStoreOfOldSessions = function(t) {
                        var r = t.loggerProvider,
                            n = t.apiKey,
                            i = t.currentSessionId;
                        return (0, P.__awaiter)(e, void 0, void 0, function() {
                            var e, t, o, a, s, u, l, c;
                            return (0, P.__generator)(this, function(d) {
                                switch (d.label) {
                                    case 0:
                                        return d.trys.push([0, 8, , 9]), [4, this.openOrCreateDB(n)];
                                    case 1:
                                        return e = d.sent(), t = String(i), [4, (o = e.transaction("sessionTargetingMatch", "readwrite")).store.getAll()];
                                    case 2:
                                        a = d.sent(), s = 0, d.label = 3;
                                    case 3:
                                        if (!(s < a.length)) return [3, 6];
                                        if (u = a[s], l = Date.now() - u.lastUpdated, !(u.sessionId !== t && l > 1728e5)) return [3, 5];
                                        return [4, o.store.delete(u.sessionId)];
                                    case 4:
                                        d.sent(), d.label = 5;
                                    case 5:
                                        return s++, [3, 3];
                                    case 6:
                                        return [4, o.done];
                                    case 7:
                                        return d.sent(), [3, 9];
                                    case 8:
                                        return c = d.sent(), r.warn("Failed to clear old targeting matches for sessions: ".concat(c)), [3, 9];
                                    case 9:
                                        return [2]
                                }
                            })
                        })
                    }
                },
                tj = function(e) {
                    var t = e.sessionId,
                        n = e.targetingConfig,
                        i = e.loggerProvider,
                        o = e.apiKey,
                        a = e.targetingParams;
                    return (0, P.__awaiter)(void 0, void 0, void 0, function() {
                        var e, s, u;
                        return (0, P.__generator)(this, function(l) {
                            switch (l.label) {
                                case 0:
                                    return [4, tk.clearStoreOfOldSessions({
                                        loggerProvider: i,
                                        apiKey: o,
                                        currentSessionId: t
                                    })];
                                case 1:
                                    return l.sent(), [4, tk.getTargetingMatchForSession({
                                        loggerProvider: i,
                                        apiKey: o,
                                        sessionId: t
                                    })];
                                case 2:
                                    if (!0 === l.sent()) return [2, !0];
                                    e = !0, l.label = 3;
                                case 3:
                                    return l.trys.push([3, 6, , 7]), [4, r.e(9142).then(r.bind(r, 39142))];
                                case 4:
                                    return [4, (0, l.sent().evaluateTargeting)((0, P.__assign)((0, P.__assign)({}, a), {
                                        flag: n,
                                        sessionId: t,
                                        apiKey: o,
                                        loggerProvider: i
                                    }))];
                                case 5:
                                    return (s = l.sent()) && s.sr_targeting_config && (e = "on" === s.sr_targeting_config.key), tk.storeTargetingMatchForSession({
                                        loggerProvider: i,
                                        apiKey: o,
                                        sessionId: t,
                                        targetingMatch: e
                                    }), [3, 7];
                                case 6:
                                    return u = l.sent(), i.warn(u.message), [3, 7];
                                case 7:
                                    return [2, e]
                            }
                        })
                    })
                };

            function tR(e) {
                return void 0 === e && (e = {}), {
                    name: "amplitude/url-tracking@1",
                    observer: function(t, r, n) {
                        var i, o, a, s = (0, P.__assign)((0, P.__assign)({}, e), n),
                            u = s.ugcFilterRules || [],
                            l = null !== (i = s.enablePolling) && void 0 !== i && i,
                            c = null !== (o = s.pollingInterval) && void 0 !== o ? o : 1e3,
                            d = null !== (a = s.captureDocumentTitle) && void 0 !== a && a;
                        if (!r) return function() {};
                        var f = void 0,
                            p = function() {
                                return r.location && r.location.href || ""
                            },
                            g = function() {
                                var e = r.innerHeight,
                                    t = r.innerWidth,
                                    n = r.document,
                                    i = p(),
                                    o = "";
                                return d && (o = (null == n ? void 0 : n.title) || ""), {
                                    href: u.length > 0 ? X(i, u) : i,
                                    title: o,
                                    viewportHeight: e,
                                    viewportWidth: t,
                                    type: "url-change-event"
                                }
                            },
                            v = function() {
                                var e = p();
                                (void 0 === f || e !== f) && (f = e, t(g()))
                            },
                            h = function(e) {
                                return function() {
                                    for (var t = [], r = 0; r < arguments.length; r++) t[r] = arguments[r];
                                    var n = e.apply(this, t);
                                    return v(), n
                                }
                            },
                            m = function() {
                                v()
                            };
                        if (l) {
                            var y = r.setInterval(function() {
                                v()
                            }, c);
                            return v(),
                                function() {
                                    y && r.clearInterval(y)
                                }
                        }
                        if (r.history) {
                            var b = r.history.pushState.bind(r.history),
                                T = r.history.replaceState.bind(r.history);
                            return r.history.pushState = h(b), r.history.replaceState = h(T), r.addEventListener("popstate", v), r.addEventListener("hashchange", m), v(),
                                function() {
                                    r.history.pushState = b, r.history.replaceState = T, r.removeEventListener("popstate", v), r.removeEventListener("hashchange", m)
                                }
                        }
                        return r.addEventListener("hashchange", m), v(),
                            function() {
                                r.removeEventListener("hashchange", m)
                            }
                    },
                    options: e
                }
            }
            tR();
            var tM = function() {
                    function e() {
                        var e = this;
                        this.name = "@amplitude/session-replay-browser", this.recordCancelCallback = null, this.eventCount = 0, this.sessionTargetingMatch = !1, this.pageLeaveFns = [], this.recordFunction = null, this.teardownEventListeners = function(t) {
                            var r = (0, U.l)();
                            r && (r.removeEventListener("blur", e.blurListener), r.removeEventListener("focus", e.focusListener), t || r.addEventListener("blur", e.blurListener), t || r.addEventListener("focus", e.focusListener), r.self && "onpagehide" in r.self ? (r.removeEventListener("pagehide", e.pageLeaveListener), t || r.addEventListener("pagehide", e.pageLeaveListener)) : (r.removeEventListener("beforeunload", e.pageLeaveListener), t || r.addEventListener("beforeunload", e.pageLeaveListener)))
                        }, this.blurListener = function() {
                            e.sendEvents()
                        }, this.focusListener = function() {
                            e.recordEvents(!1)
                        }, this.pageLeaveListener = function(t) {
                            e.pageLeaveFns.forEach(function(e) {
                                e(t)
                            })
                        }, this.evaluateTargetingAndCapture = function(t, r) {
                            return void 0 === r && (r = !1), (0, P.__awaiter)(e, void 0, void 0, function() {
                                var e, n;
                                return (0, P.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            if (!this.identifiers || !this.identifiers.sessionId || !this.config) return this.identifiers && !this.identifiers.sessionId ? this.loggerProvider.log("Session ID has not been set yet, cannot evaluate targeting for Session Replay.") : this.loggerProvider.warn("Session replay init has not been called, cannot evaluate targeting."), [2];
                                            if (this.lastTargetingParams = t, !(this.config.targetingConfig && !this.sessionTargetingMatch)) return [3, 2];
                                            return (e = t.event) && Object.values(Z.J).includes(e.event_type) && (e = void 0), n = this, [4, tj({
                                                sessionId: this.identifiers.sessionId,
                                                targetingConfig: this.config.targetingConfig,
                                                loggerProvider: this.loggerProvider,
                                                apiKey: this.config.apiKey,
                                                targetingParams: {
                                                    userProperties: t.userProperties,
                                                    event: e
                                                }
                                            })];
                                        case 1:
                                            n.sessionTargetingMatch = i.sent(), i.label = 2;
                                        case 2:
                                            if (!r) return [3, 3];
                                            return this.initialize(!0), [3, 5];
                                        case 3:
                                            return [4, this.recordEvents()];
                                        case 4:
                                            i.sent(), i.label = 5;
                                        case 5:
                                            return [2]
                                    }
                                })
                            })
                        }, this.addCustomRRWebEvent = function(t, r, n) {
                            return void 0 === r && (r = {}), void 0 === n && (n = !0), (0, P.__awaiter)(e, void 0, void 0, function() {
                                var e, i, o, a;
                                return (0, P.__generator)(this, function(s) {
                                    switch (s.label) {
                                        case 0:
                                            if (s.trys.push([0, 3, , 4]), e = void 0, !((i = this.config) && t !== h.METADATA) || (e = {
                                                    config: Y(i),
                                                    version: e4
                                                }, !n)) return [3, 2];
                                            return [4, J()];
                                        case 1:
                                            o = s.sent(), e = (0, P.__assign)((0, P.__assign)({}, o), e), s.label = 2;
                                        case 2:
                                            return this.recordCancelCallback && this.recordFunction ? this.recordFunction.addCustomEvent(t, (0, P.__assign)((0, P.__assign)({}, r), e)) : this.loggerProvider.debug("Not able to add custom replay capture event ".concat(t, " due to no ongoing recording.")), [3, 4];
                                        case 3:
                                            return a = s.sent(), this.loggerProvider.debug("Error while adding custom replay capture event: ", a), [3, 4];
                                        case 4:
                                            return [2]
                                    }
                                })
                            })
                        }, this.stopRecordingEvents = function() {
                            var t;
                            try {
                                e.loggerProvider.log("Session Replay capture stopping."), e.recordCancelCallback && e.recordCancelCallback(), e.recordCancelCallback = null, null === (t = e.networkObservers) || void 0 === t || t.stop()
                            } catch (t) {
                                e.loggerProvider.warn("Error occurred while stopping replay capture: ".concat(t.toString()))
                            }
                        }, this.loggerProvider = new N(new D.Y)
                    }
                    return e.prototype.init = function(e, t) {
                        return (0, ee.S)(this._init(e, t))
                    }, e.prototype._init = function(e, t) {
                        var r, n, i, o, a, s;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var u, l, c, d, f, p, g, v, h, m, y, b;
                            return (0, P.__generator)(this, function(T) {
                                switch (T.label) {
                                    case 0:
                                        return this.loggerProvider = new N(t.loggerProvider || new D.Y), Object.prototype.hasOwnProperty.call(t, "logLevel") && this.loggerProvider.enable(t.logLevel), this.identifiers = new tw({
                                            sessionId: t.sessionId,
                                            deviceId: t.deviceId
                                        }), u = this, [4, (0, P.__awaiter)(void 0, void 0, void 0, function() {
                                            var r;
                                            return (0, P.__generator)(this, function(n) {
                                                switch (n.label) {
                                                    case 0:
                                                        return [4, eg({
                                                            localConfig: r = new Q(e, t),
                                                            configKeys: ["sessionReplay"]
                                                        })];
                                                    case 1:
                                                        return [2, new eh(n.sent(), r)]
                                                }
                                            })
                                        })];
                                    case 1:
                                        return u.joinedConfigGenerator = T.sent(), [4, this.joinedConfigGenerator.generateJoinedConfig(this.identifiers.sessionId)];
                                    case 2:
                                        c = (l = T.sent()).joinedConfig, d = l.localConfig, f = l.remoteConfig, this.config = c, this.setMetadata(t.sessionId, c, d, f, null === (r = t.version) || void 0 === r ? void 0 : r.version, e4, null === (n = t.version) || void 0 === n ? void 0 : n.type), t.sessionId && (null === (i = this.config.interactionConfig) || void 0 === i ? void 0 : i.enabled) && (p = tI.default({
                                            sessionId: t.sessionId,
                                            type: "interaction"
                                        }, this.config), this.pageLeaveFns = [p.send(this.getDeviceId.bind(this)).bind(p)], this.scrollHook = p.hook.bind(p)), g = [], "idb" !== (v = this.config.storeType) || (null === (o = (0, U.l)()) || void 0 === o ? void 0 : o.indexedDB) || (v = "memory", this.loggerProvider.warn("Could not use preferred indexedDB storage, reverting to in memory option.")), this.loggerProvider.log("Using ".concat(v, " for event storage.")), T.label = 3;
                                    case 3:
                                        return T.trys.push([3, 5, , 6]), [4, ti({
                                            config: this.config,
                                            sessionId: this.identifiers.sessionId,
                                            type: "replay",
                                            storeType: v
                                        })];
                                    case 4:
                                        return h = T.sent(), g.push({
                                            name: "replay",
                                            manager: h
                                        }), [3, 6];
                                    case 5:
                                        return m = T.sent(), this.loggerProvider.warn("Error occurred while creating replay events manager: ".concat(m.toString())), [3, 6];
                                    case 6:
                                        if (!(null === (a = this.config.interactionConfig) || void 0 === a ? void 0 : a.enabled)) return [3, 10];
                                        y = this.config.interactionConfig.batch ? tC : tO, T.label = 7;
                                    case 7:
                                        return T.trys.push([7, 9, , 10]), [4, ti({
                                            config: this.config,
                                            sessionId: this.identifiers.sessionId,
                                            type: "interaction",
                                            minInterval: null !== (s = this.config.interactionConfig.trackEveryNms) && void 0 !== s ? s : 3e4,
                                            maxInterval: 6e4,
                                            payloadBatcher: y,
                                            storeType: v
                                        })];
                                    case 8:
                                        return b = T.sent(), g.push({
                                            name: "interaction",
                                            manager: b
                                        }), [3, 10];
                                    case 9:
                                        return m = T.sent(), this.loggerProvider.warn("Error occurred while creating interaction events manager: ".concat(m.toString())), [3, 10];
                                    case 10:
                                        return this.eventsManager = new(to.bind.apply(to, (0, P.__spreadArray)([void 0], (0, P.__read)(g), !1))), this.eventCompressor && this.eventCompressor.terminate(), this.eventCompressor = new eZ(this.eventsManager, this.config, this.getDeviceId()), [4, this.initializeNetworkObservers()];
                                    case 11:
                                        return T.sent(), this.loggerProvider.log("Installing @amplitude/session-replay-browser."), this.teardownEventListeners(!1), [4, this.evaluateTargetingAndCapture({
                                            userProperties: t.userProperties
                                        }, !0)];
                                    case 12:
                                        return T.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.setSessionId = function(e, t) {
                        return (0, ee.S)(this.asyncSetSessionId(e, t))
                    }, e.prototype.asyncSetSessionId = function(e, t, r) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var n, i, o;
                            return (0, P.__generator)(this, function(a) {
                                switch (a.label) {
                                    case 0:
                                        if (this.sessionTargetingMatch = !1, this.lastShouldRecordDecision = void 0, (n = this.identifiers && this.identifiers.sessionId) && this.sendEvents(n), i = t || this.getDeviceId(), this.identifiers = new tw({
                                                sessionId: e,
                                                deviceId: i
                                            }), !(this.joinedConfigGenerator && n)) return [3, 2];
                                        return [4, this.joinedConfigGenerator.generateJoinedConfig(this.identifiers.sessionId)];
                                    case 1:
                                        o = a.sent().joinedConfig, this.config = o, a.label = 2;
                                    case 2:
                                        return [4, this.evaluateTargetingAndCapture({
                                            userProperties: null == r ? void 0 : r.userProperties
                                        })];
                                    case 3:
                                        return a.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.getSessionReplayProperties = function() {
                        var e, t = this.config,
                            r = this.identifiers;
                        if (!t || !r) return this.loggerProvider.warn("Session replay init has not been called, cannot get session replay properties."), {};
                        var n = this.getShouldRecord(),
                            i = {};
                        return n && ((e = {})[R] = r.sessionReplayId ? r.sessionReplayId : null, i = e, t.debugMode && (i[A] = JSON.stringify({
                            appHash: q(t.apiKey).toString()
                        }))), this.addCustomRRWebEvent(h.GET_SR_PROPS, {
                            shouldRecord: n,
                            eventProperties: i
                        }, 10 === this.eventCount), 10 === this.eventCount && (this.eventCount = 0), this.eventCount++, i
                    }, e.prototype.sendEvents = function(e) {
                        var t, r = e || (null === (t = this.identifiers) || void 0 === t ? void 0 : t.sessionId),
                            n = this.getDeviceId();
                        this.eventsManager && r && n && this.eventsManager.sendCurrentSequenceEvents({
                            sessionId: r,
                            deviceId: n
                        })
                    }, e.prototype.initialize = function(e) {
                        var t;
                        return void 0 === e && (e = !1), (0, P.__awaiter)(this, void 0, void 0, function() {
                            var r;
                            return (0, P.__generator)(this, function(n) {
                                return (null === (t = this.identifiers) || void 0 === t ? void 0 : t.sessionId) ? (r = this.getDeviceId()) ? (this.eventsManager && e && this.eventsManager.sendStoredEvents({
                                    deviceId: r
                                }), [2, this.recordEvents()]) : (this.loggerProvider.log("Session is not being recorded due to lack of device id."), [2, Promise.resolve()]) : (this.loggerProvider.log("Session is not being recorded due to lack of session id."), [2, Promise.resolve()])
                            })
                        })
                    }, e.prototype.shouldOptOut = function() {
                        if (null === (e = this.config) || void 0 === e ? void 0 : e.instanceName) {
                            var e, t, r;
                            r = (0, et.bM)(this.config.instanceName).identityStore.getIdentity().optOut
                        }
                        return void 0 !== r ? r : null === (t = this.config) || void 0 === t ? void 0 : t.optOut
                    }, e.prototype.getShouldRecord = function() {
                        if (!this.identifiers || !this.config || !this.identifiers.sessionId) return this.loggerProvider.warn("Session is not being recorded due to lack of config, please call sessionReplay.init."), !1;
                        if (!this.config.captureEnabled) return this.loggerProvider.log("Session ".concat(this.identifiers.sessionId, " not being captured due to capture being disabled for project or because the remote config could not be fetched.")), !1;
                        if (this.shouldOptOut()) return this.loggerProvider.log("Opting session ".concat(this.identifiers.sessionId, " out of recording due to optOut config.")), !1;
                        var e, t, r = !1,
                            n = "",
                            i = !1;
                        return this.config.targetingConfig ? this.sessionTargetingMatch ? (n = "Capturing replays for session ".concat(this.identifiers.sessionId, " due to matching targeting conditions."), this.loggerProvider.log(n), r = !0, i = !0) : (n = "Not capturing replays for session ".concat(this.identifiers.sessionId, " due to not matching targeting conditions."), this.loggerProvider.log(n), r = !1, i = !1) : (e = this.identifiers.sessionId, t = this.config.sampleRate, 31 * Math.abs(q(e.toString())) % 1e6 / 1e6 < t) ? (r = !0, i = !0) : (n = "Opting session ".concat(this.identifiers.sessionId, " out of recording due to sample rate."), this.loggerProvider.log(n), r = !1, i = !1), this.lastShouldRecordDecision !== r && this.config.targetingConfig && (this.addCustomRRWebEvent(h.TARGETING_DECISION, {
                            message: n,
                            sessionId: this.identifiers.sessionId,
                            matched: i,
                            targetingParams: this.lastTargetingParams
                        }), this.lastShouldRecordDecision = r), r
                    }, e.prototype.getBlockSelectors = function() {
                        var e, t, r, n = null !== (r = null === (t = null === (e = this.config) || void 0 === e ? void 0 : e.privacyConfig) || void 0 === t ? void 0 : t.blockSelector) && void 0 !== r ? r : [];
                        if (0 !== n.length) return n
                    }, e.prototype.getMaskTextSelectors = function() {
                        if ((null === (t = null === (e = this.config) || void 0 === e ? void 0 : e.privacyConfig) || void 0 === t ? void 0 : t.defaultMaskLevel) === "conservative") return "*";
                        var e, t, r, n, i = null === (n = null === (r = this.config) || void 0 === r ? void 0 : r.privacyConfig) || void 0 === n ? void 0 : n.maskSelector;
                        if (i) return i
                    }, e.prototype.getRecordingPlugins = function(e) {
                        var t, n, i, o, a, s;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var u, l, c, d;
                            return (0, P.__generator)(this, function(f) {
                                switch (f.label) {
                                    case 0:
                                        u = [];
                                        try {
                                            l = tR({
                                                ugcFilterRules: (null === (n = null === (t = this.config) || void 0 === t ? void 0 : t.interactionConfig) || void 0 === n ? void 0 : n.ugcFilterRules) || [],
                                                enablePolling: (null === (i = this.config) || void 0 === i ? void 0 : i.enableUrlChangePolling) || !1,
                                                pollingInterval: null === (o = this.config) || void 0 === o ? void 0 : o.urlChangePollingInterval,
                                                captureDocumentTitle: null === (a = this.config) || void 0 === a ? void 0 : a.captureDocumentTitle
                                            }), u.push(l)
                                        } catch (e) {
                                            this.loggerProvider.warn("Failed to create URL tracking plugin:", e)
                                        }
                                        if (!(null === (s = null == e ? void 0 : e.console) || void 0 === s ? void 0 : s.enabled)) return [3, 4];
                                        f.label = 1;
                                    case 1:
                                        return f.trys.push([1, 3, , 4]), [4, r.e(9721).then(r.bind(r, 14680))];
                                    case 2:
                                        return c = f.sent().getRecordConsolePlugin, u.push(c({
                                            level: e.console.levels
                                        })), [3, 4];
                                    case 3:
                                        return d = f.sent(), this.loggerProvider.warn("Failed to load console plugin:", d), [3, 4];
                                    case 4:
                                        return [2, u.length > 0 ? u : void 0]
                                }
                            })
                        })
                    }, e.prototype.getRecordFunction = function() {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var e, t;
                            return (0, P.__generator)(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        if (this.recordFunction) return [2, this.recordFunction];
                                        n.label = 1;
                                    case 1:
                                        return n.trys.push([1, 3, , 4]), [4, r.e(2215).then(r.bind(r, 27790))];
                                    case 2:
                                        return e = n.sent().record, this.recordFunction = e, [2, e];
                                    case 3:
                                        return t = n.sent(), this.loggerProvider.warn("Failed to load rrweb-record module:", t), [2, null];
                                    case 4:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.recordEvents = function(e) {
                        var t, r, n, i, o;
                        return void 0 === e && (e = !0), (0, P.__awaiter)(this, void 0, void 0, function() {
                            var a, s, u, l, c, d, f, p, g, v, m, y, b, T = this;
                            return (0, P.__generator)(this, function(E) {
                                switch (E.label) {
                                    case 0:
                                        if (a = this.config, s = this.getShouldRecord(), u = null === (t = this.identifiers) || void 0 === t ? void 0 : t.sessionId, !s || !u || !a) return [2];
                                        return this.stopRecordingEvents(), [4, this.getRecordFunction()];
                                    case 1:
                                        if (!(l = E.sent())) return [2];
                                        return [4, this.initializeNetworkObservers()];
                                    case 2:
                                        E.sent(), null === (r = this.networkObservers) || void 0 === r || r.start(function(e) {
                                            T.addCustomRRWebEvent(h.FETCH_REQUEST, e)
                                        }), c = a.privacyConfig, d = a.interactionConfig, f = a.loggingConfig, p = (null == d ? void 0 : d.enabled) ? {
                                            mouseInteraction: this.eventsManager && tD(this.loggerProvider, {
                                                eventsManager: this.eventsManager,
                                                sessionId: u,
                                                deviceIdFn: this.getDeviceId.bind(this),
                                                mirror: l.mirror,
                                                ugcFilterRules: null !== (n = d.ugcFilterRules) && void 0 !== n ? n : []
                                            }),
                                            scroll: this.scrollHook
                                        } : {}, g = (null == d ? void 0 : d.enabled) && d.ugcFilterRules ? d.ugcFilterRules : [], this.loggerProvider.log("Session Replay capture beginning for ".concat(u, ".")), E.label = 3;
                                    case 3:
                                        return E.trys.push([3, 5, , 6]), v = this, m = l, b = {
                                            emit: function(e) {
                                                if (T.shouldOptOut()) {
                                                    T.loggerProvider.log("Opting session ".concat(u, " out of recording due to optOut config.")), T.stopRecordingEvents(), T.sendEvents();
                                                    return
                                                }
                                                e.type === er.Meta && (e.data.href = X(e.data.href, g)), T.eventCompressor && T.eventCompressor.enqueueEvent(e, u)
                                            },
                                            inlineStylesheet: a.shouldInlineStylesheet,
                                            hooks: p,
                                            maskAllInputs: !0,
                                            maskTextClass: x,
                                            blockClass: "amp-block",
                                            blockSelector: this.getBlockSelectors(),
                                            applyBackgroundColorToBlockedElements: a.applyBackgroundColorToBlockedElements,
                                            maskInputFn: G("input", c),
                                            maskTextFn: G("text", c),
                                            maskTextSelector: this.getMaskTextSelectors(),
                                            recordCanvas: !1,
                                            slimDOMOptions: {
                                                script: null === (i = a.omitElementTags) || void 0 === i ? void 0 : i.script,
                                                comment: null === (o = a.omitElementTags) || void 0 === o ? void 0 : o.comment
                                            },
                                            errorHandler: function(e) {
                                                if (e.message.includes("insertRule") && e.message.includes("CSSStyleSheet") || e._external_) throw e;
                                                return T.loggerProvider.warn("Error while capturing replay: ", e.toString()), !0
                                            }
                                        }, [4, this.getRecordingPlugins(f)];
                                    case 4:
                                        return v.recordCancelCallback = m.apply(void 0, [(b.plugins = E.sent(), b)]), this.addCustomRRWebEvent(h.DEBUG_INFO), e && this.addCustomRRWebEvent(h.METADATA, this.metadata), [3, 6];
                                    case 5:
                                        return y = E.sent(), this.loggerProvider.warn("Failed to initialize session replay:", y), [3, 6];
                                    case 6:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.getDeviceId = function() {
                        var e;
                        return null === (e = this.identifiers) || void 0 === e ? void 0 : e.deviceId
                    }, e.prototype.getSessionId = function() {
                        var e;
                        return null === (e = this.identifiers) || void 0 === e ? void 0 : e.sessionId
                    }, e.prototype.flush = function(e) {
                        var t;
                        return void 0 === e && (e = !1), (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(r) {
                                return [2, null === (t = this.eventsManager) || void 0 === t ? void 0 : t.flush(e)]
                            })
                        })
                    }, e.prototype.shutdown = function() {
                        this.teardownEventListeners(!0), this.stopRecordingEvents(), this.sendEvents()
                    }, e.prototype.mapSDKType = function(e) {
                        return "plugin" === e ? "@amplitude/plugin-session-replay-browser" : "segment" === e ? "@amplitude/segment-session-replay-plugin" : null
                    }, e.prototype.setMetadata = function(e, t, r, n, i, o, a) {
                        var s = (null == e ? void 0 : e.toString()) ? q(e.toString()) : void 0;
                        this.metadata = {
                            joinedConfig: t,
                            localConfig: r,
                            remoteConfig: n,
                            sessionId: e,
                            hashValue: s,
                            sampleRate: t.sampleRate,
                            replaySDKType: this.mapSDKType(a),
                            replaySDKVersion: i,
                            standaloneSDKType: "@amplitude/session-replay-browser",
                            standaloneSDKVersion: o
                        }
                    }, e.prototype.initializeNetworkObservers = function() {
                        var e, t, n;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var i, o;
                            return (0, P.__generator)(this, function(a) {
                                switch (a.label) {
                                    case 0:
                                        if (!((null === (n = null === (t = null === (e = this.config) || void 0 === e ? void 0 : e.loggingConfig) || void 0 === t ? void 0 : t.network) || void 0 === n ? void 0 : n.enabled) && !this.networkObservers)) return [3, 4];
                                        a.label = 1;
                                    case 1:
                                        return a.trys.push([1, 3, , 4]), [4, r.e(3886).then(r.bind(r, 23886))];
                                    case 2:
                                        return i = a.sent().NetworkObservers, this.networkObservers = new i, [3, 4];
                                    case 3:
                                        return o = a.sent(), this.loggerProvider.warn("Failed to import or instantiate NetworkObservers:", o), [3, 4];
                                    case 4:
                                        return [2]
                                }
                            })
                        })
                    }, e
                }(),
                tV = function(e) {
                    return function() {
                        var t = e.config || $();
                        return {
                            logger: t.loggerProvider,
                            logLevel: t.logLevel
                        }
                    }
                },
                tA = (v = new tM, {
                    init: (0, O.w_)(v.init.bind(v), "init", tV(v)),
                    evaluateTargetingAndCapture: (0, O.w_)(v.evaluateTargetingAndCapture.bind(v), "evaluateTargetingAndRecord", tV(v)),
                    setSessionId: (0, O.w_)(v.setSessionId.bind(v), "setSessionId", tV(v)),
                    getSessionId: (0, O.w_)(v.getSessionId.bind(v), "getSessionId", tV(v)),
                    getSessionReplayProperties: (0, O.w_)(v.getSessionReplayProperties.bind(v), "getSessionReplayProperties", tV(v)),
                    flush: (0, O.w_)(v.flush.bind(v), "flush", tV(v)),
                    shutdown: (0, O.w_)(v.shutdown.bind(v), "shutdown", tV(v))
                }),
                tx = tA.init,
                tN = tA.setSessionId,
                tU = tA.getSessionId,
                tK = tA.getSessionReplayProperties,
                tL = tA.flush,
                tF = tA.shutdown;
            tA.evaluateTargetingAndCapture;
            var tG = "1.16.0",
                tq = function() {
                    function e(t) {
                        this.name = e.pluginName, this.type = "enrichment", this.sr = {
                            flush: tL,
                            getSessionId: tU,
                            getSessionReplayProperties: tK,
                            init: tx,
                            setSessionId: tN,
                            shutdown: tF
                        }, this.options = (0, P.__assign)({
                            forceSessionTracking: !1
                        }, t), this.srInitOptions = this.options
                    }
                    return e.prototype.setup = function(e, t) {
                        var r, n, i, o, a;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var t;
                            return (0, P.__generator)(this, function(s) {
                                switch (s.label) {
                                    case 0:
                                        return s.trys.push([0, 2, , 3]), null == e || e.loggerProvider.log("Installing @amplitude/plugin-session-replay, version ".concat(tG, ".")), this.config = e, this.options.forceSessionTracking && ("boolean" == typeof e.defaultTracking ? !1 === e.defaultTracking && (e.defaultTracking = {
                                            pageViews: !1,
                                            formInteractions: !1,
                                            fileDownloads: !1,
                                            sessions: !0
                                        }) : e.defaultTracking = (0, P.__assign)((0, P.__assign)({}, e.defaultTracking), {
                                            sessions: !0
                                        })), this.srInitOptions = {
                                            instanceName: this.config.instanceName,
                                            deviceId: null !== (r = this.options.deviceId) && void 0 !== r ? r : this.config.deviceId,
                                            optOut: this.config.optOut,
                                            sessionId: this.options.customSessionId ? void 0 : this.config.sessionId,
                                            loggerProvider: this.config.loggerProvider,
                                            logLevel: this.config.logLevel,
                                            flushMaxRetries: this.config.flushMaxRetries,
                                            serverZone: this.config.serverZone,
                                            configServerUrl: this.options.configServerUrl,
                                            trackServerUrl: this.options.trackServerUrl,
                                            sampleRate: this.options.sampleRate,
                                            privacyConfig: {
                                                blockSelector: null === (n = this.options.privacyConfig) || void 0 === n ? void 0 : n.blockSelector,
                                                maskSelector: null === (i = this.options.privacyConfig) || void 0 === i ? void 0 : i.maskSelector,
                                                unmaskSelector: null === (o = this.options.privacyConfig) || void 0 === o ? void 0 : o.unmaskSelector,
                                                defaultMaskLevel: null === (a = this.options.privacyConfig) || void 0 === a ? void 0 : a.defaultMaskLevel
                                            },
                                            debugMode: this.options.debugMode,
                                            shouldInlineStylesheet: this.options.shouldInlineStylesheet,
                                            version: {
                                                type: "plugin",
                                                version: tG
                                            },
                                            performanceConfig: this.options.performanceConfig,
                                            storeType: this.options.storeType,
                                            experimental: this.options.experimental
                                        }, [4, this.sr.init(e.apiKey, this.srInitOptions).promise];
                                    case 1:
                                        return s.sent(), [3, 3];
                                    case 2:
                                        return t = s.sent(), null == e || e.loggerProvider.error("Session Replay: Failed to initialize due to ".concat(t.message)), [3, 3];
                                    case 3:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.onSessionIdChanged = function(e) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(t) {
                                switch (t.label) {
                                    case 0:
                                        return this.config.loggerProvider.debug("Analytics session id is changed to ".concat(e, ", SR session id is ").concat(String(this.sr.getSessionId()), ".")), [4, this.sr.setSessionId(e).promise];
                                    case 1:
                                        return t.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.onOptOutChanged = function(e) {
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(t) {
                                switch (t.label) {
                                    case 0:
                                        if (this.config.loggerProvider.debug("optOut is changed to ".concat(String(e), ", calling ").concat(e ? "sessionReplay.shutdown()" : "sessionReplay.init()", ".")), !e) return [3, 1];
                                        return this.sr.shutdown(), [3, 3];
                                    case 1:
                                        return [4, this.sr.init(this.config.apiKey, this.srInitOptions).promise];
                                    case 2:
                                        t.sent(), t.label = 3;
                                    case 3:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.execute = function(e) {
                        var t;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            var r, n, i;
                            return (0, P.__generator)(this, function(o) {
                                switch (o.label) {
                                    case 0:
                                        if (o.trys.push([0, 8, , 9]), !this.options.customSessionId) return [3, 4];
                                        if (!(r = this.options.customSessionId(e))) return [3, 3];
                                        if (!(r !== this.sr.getSessionId())) return [3, 2];
                                        return [4, this.sr.setSessionId(r).promise];
                                    case 1:
                                        o.sent(), o.label = 2;
                                    case 2:
                                        n = this.sr.getSessionReplayProperties(), e.event_properties = (0, P.__assign)((0, P.__assign)({}, e.event_properties), n), o.label = 3;
                                    case 3:
                                        return [3, 7];
                                    case 4:
                                        if (!((r = this.config.sessionId) && r !== this.sr.getSessionId())) return [3, 6];
                                        return [4, this.sr.setSessionId(r).promise];
                                    case 5:
                                        o.sent(), o.label = 6;
                                    case 6:
                                        r && r === e.session_id && (n = this.sr.getSessionReplayProperties(), e.event_properties = (0, P.__assign)((0, P.__assign)({}, e.event_properties), n)), o.label = 7;
                                    case 7:
                                        return [2, Promise.resolve(e)];
                                    case 8:
                                        return i = o.sent(), null === (t = this.config) || void 0 === t || t.loggerProvider.error("Session Replay: Failed to enrich event due to ".concat(i.message)), [2, Promise.resolve(e)];
                                    case 9:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.teardown = function() {
                        var e;
                        return (0, P.__awaiter)(this, void 0, void 0, function() {
                            return (0, P.__generator)(this, function(t) {
                                try {
                                    this.sr.shutdown(), this.config = null
                                } catch (t) {
                                    null === (e = this.config) || void 0 === e || e.loggerProvider.error("Session Replay: teardown failed due to ".concat(t.message))
                                }
                                return [2]
                            })
                        })
                    }, e.prototype.getSessionReplayProperties = function() {
                        return this.sr.getSessionReplayProperties()
                    }, e.pluginName = "@amplitude/plugin-session-replay-browser", e
                }(),
                tB = function(e) {
                    return new tq(e)
                }
        },
        27134: function(e, t, r) {
            "use strict";
            var n = r(80440);

            function i(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.CacheManager = void 0;
            class o {
                constructor(e) {
                    i(this, "cacheMap", new Map), i(this, "intervalId", null), i(this, "cleanupTimeout", void 0), this.cleanupTimeout = e * n.Milliseconds.Second
                }
                add(e) {
                    let {
                        key: t,
                        data: r,
                        lifetime: i
                    } = e;
                    null === this.intervalId && this.activate();
                    let o = i * n.Milliseconds.Second,
                        a = {
                            data: r,
                            expirationTime: Date.now() + o
                        };
                    this.cacheMap.set(t, a)
                }
                getAliveItem(e) {
                    let t = this.cacheMap.get(e);
                    return t && t.expirationTime >= Date.now() ? t.data : (t && this.cacheMap.delete(e), null)
                }
                activate() {
                    this.intervalId = setInterval(() => {
                        let e = Date.now();
                        for (let [t, r] of this.cacheMap) r.expirationTime < e && this.cacheMap.delete(t);
                        this.cacheMap.size || this.cleanupInterval()
                    }, this.cleanupTimeout)
                }
                cleanupInterval() {
                    this.intervalId && (clearInterval(this.intervalId), this.intervalId = null)
                }
            }
            t.CacheManager = o
        },
        82774: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "AddParametersType", {
                enumerable: !0,
                get: function() {
                    return i.AddParametersType
                }
            }), Object.defineProperty(t, "CacheManager", {
                enumerable: !0,
                get: function() {
                    return n.CacheManager
                }
            });
            var n = r(27134),
                i = r(78217)
        },
        78217: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        52970: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ClientConfiguration = void 0;
            var n = r(97144),
                i = r(74463),
                o = r(53977),
                a = r(84077);

            function s(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function u(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? s(Object(t), !0).forEach(function(r) {
                    l(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : s(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function l(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class c {
                constructor(e) {
                    let {
                        updateInterval: t,
                        urlProvider: r,
                        storage: n,
                        requester: o,
                        dataManager: s,
                        eventSource: u,
                        externalVisitorCodeManager: c,
                        eventManager: d
                    } = e;
                    l(this, "updateConfigurationIntervalId", null), l(this, "updateType", i.UpdateType.Polling), l(this, "configurationData", a.DEFAULT_CLIENT_CONFIGURATION), l(this, "featureFlagsData", new Map), l(this, "isTargetedDeliveryRule", null), l(this, "segmentsData", null), l(this, "updateInterval", void 0), l(this, "lastUpdate", void 0), l(this, "storage", void 0), l(this, "requester", void 0), l(this, "eventSource", void 0), l(this, "mappedRules", null), l(this, "dataManager", void 0), l(this, "visitorCodeManager", void 0), l(this, "eventManager", void 0), l(this, "urlProvider", void 0), this.urlProvider = r, this.requester = o, this.updateInterval = t, this.lastUpdate = new Date, this.storage = n, this.dataManager = s, this.eventManager = d, this.visitorCodeManager = c, this.eventSource = u
                }
                async initialize() {
                    if (this.readStorageData(), this.checkShouldUpdate()) {
                        let e = await this.updateClientConfiguration();
                        if (!e.ok) return e;
                        if (e.data) return (0, n.Ok)()
                    }
                    return this.updateType !== i.UpdateType.RealTime || this.eventSource.isOpen ? this.updateType === i.UpdateType.Polling && this.handlePollingUpdates() : (this.updateType = i.UpdateType.Polling, this.handleRealTimeUpdates()), (0, n.Ok)()
                }
                cleanupHandlers() {
                    this.eventSource.isOpen && this.eventSource.close(), this.updateConfigurationIntervalId && clearInterval(this.updateConfigurationIntervalId)
                }
                handleRealTimeUpdates() {
                    this.cleanupHandlers(), this.eventSource.open(e => {
                        this.updateClientConfiguration(e).then(t => {
                            t.ok && this.eventManager.fireEvent(o.EventType.ConfigurationUpdate, {
                                timestamp: e
                            })
                        })
                    })
                }
                handlePollingUpdates() {
                    this.cleanupHandlers();
                    try {
                        this.updateConfigurationIntervalId = setInterval(this.updateClientConfiguration.bind(this), this.updateInterval)
                    } catch (e) {
                        throw this.updateConfigurationIntervalId && clearInterval(this.updateConfigurationIntervalId), e
                    }
                }
                get featureFlags() {
                    return this.featureFlagsData
                }
                get configuration() {
                    return this.configurationData.configuration
                }
                get segments() {
                    if (this.segmentsData) return this.segmentsData;
                    let e = new Map;
                    return this.featureFlagsData.forEach(t => {
                        t.rules.forEach(t => {
                            t.segment && !e.has(t.segment.id) && e.set(t.segment.id, t.segment)
                        })
                    }), this.segmentsData = e, e
                }
                get ruleMap() {
                    var e;
                    if (null !== (e = this.mappedRules) && void 0 !== e && e.size) return this.mappedRules;
                    let t = new Map;
                    for (let e of this.featureFlags.values())
                        for (let r of e.rules) {
                            let {
                                id: n,
                                experimentId: i,
                                variationByExposition: o
                            } = r, a = new Map;
                            o.forEach(e => {
                                let {
                                    variationKey: t,
                                    variationId: r
                                } = e;
                                "number" == typeof r && a.set(t, r)
                            }), t.set(n, {
                                featureId: e.id,
                                experimentId: i,
                                variations: a
                            })
                        }
                    return this.mappedRules = t, t
                }
                get isConsentRequired() {
                    return this.configuration.consentType === i.ConsentType.Required
                }
                get hasAnyTargetedDeliveryRule() {
                    if (null !== this.isTargetedDeliveryRule) return this.isTargetedDeliveryRule;
                    for (let e of this.featureFlags.values())
                        if (e.environmentEnabled && e.rules.some(e => e.type === i.RuleType.TARGETED_DELIVERY)) return !0;
                    return !1
                }
                checkShouldUpdate() {
                    let {
                        configuration: e
                    } = this.configurationData;
                    return this.updateType = e.realTimeUpdate ? i.UpdateType.RealTime : i.UpdateType.Polling, !this.featureFlags.size || this.lastUpdate.getTime() < Date.now() - this.updateInterval
                }
                readStorageData() {
                    let e = this.storage.read();
                    if (e.ok) {
                        let {
                            data: t,
                            lastUpdate: r
                        } = e.data;
                        this.urlProvider.dataApiDomain = t.configuration.dataApiDomain;
                        let {
                            featureFlags: n,
                            customData: i
                        } = t;
                        for (let e of (null != i && i.length && (this.dataManager.customDataIndexes = i), n)) this.featureFlagsData.set(e.featureKey, e);
                        this.configurationData = t, this.lastUpdate = new Date(Date.parse(r))
                    }
                }
                async updateClientConfiguration(e) {
                    var t;
                    let r = await this.requester.getClientConfiguration(e);
                    if (!r.ok) return this.featureFlags.size ? (0, n.Ok)(!0) : r;
                    let {
                        configuration: o,
                        customData: a,
                        featureFlags: s
                    } = r.data;
                    for (let e of (this.configurationData = {
                            configuration: o,
                            customData: a
                        }, s)) this.featureFlagsData.set(e.featureKey, e);
                    null != a && a.length && (this.dataManager.customDataIndexes = a), this.dataManager.clearTrees(), null === (t = this.mappedRules) || void 0 === t || t.clear(), this.isTargetedDeliveryRule = null, this.segmentsData = null;
                    let u = this.updateStorageData();
                    if (!u.ok) return u;
                    let l = o.realTimeUpdate ? i.UpdateType.RealTime : i.UpdateType.Polling,
                        c = l !== this.updateType;
                    c && (this.updateType = l, await this.initialize());
                    let d = this.isConsentRequired && !this.hasAnyTargetedDeliveryRule;
                    return this.visitorCodeManager.consentRequired = d, (0, n.Ok)(c)
                }
                updateStorageData() {
                    this.lastUpdate = new Date;
                    let e = {
                        data: u(u({}, this.configurationData), {}, {
                            featureFlags: Array.from(this.featureFlags.values())
                        }),
                        lastUpdate: this.lastUpdate.toString()
                    };
                    return this.urlProvider.dataApiDomain = this.configurationData.configuration.dataApiDomain, this.storage.write(e)
                }
            }
            t.ClientConfiguration = c
        },
        84077: function(e, t, r) {
            "use strict";
            var n = r(74463);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DEFAULT_CONFIGURATION_DATA = t.DEFAULT_CLIENT_CONFIGURATION = void 0, t.DEFAULT_CONFIGURATION_DATA = {
                customData: [],
                configuration: {
                    realTimeUpdate: !1,
                    consentType: n.ConsentType.NotRequired,
                    dataApiDomain: "data.kameleoon.io"
                }
            }, t.DEFAULT_CLIENT_CONFIGURATION = {
                customData: [],
                featureFlags: [],
                configuration: {
                    realTimeUpdate: !1,
                    consentType: n.ConsentType.NotRequired,
                    dataApiDomain: "data.kameleoon.io"
                }
            }
        },
        62475: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ClientConfiguration", {
                enumerable: !0,
                get: function() {
                    return i.ClientConfiguration
                }
            }), Object.defineProperty(t, "ClientConfigurationDataType", {
                enumerable: !0,
                get: function() {
                    return n.ClientConfigurationDataType
                }
            }), Object.defineProperty(t, "ConfigurationDataType", {
                enumerable: !0,
                get: function() {
                    return n.ConfigurationDataType
                }
            }), Object.defineProperty(t, "ConsentType", {
                enumerable: !0,
                get: function() {
                    return n.ConsentType
                }
            }), Object.defineProperty(t, "CustomDataConfigurationType", {
                enumerable: !0,
                get: function() {
                    return n.CustomDataConfigurationType
                }
            }), Object.defineProperty(t, "CustomDataScope", {
                enumerable: !0,
                get: function() {
                    return n.CustomDataScope
                }
            }), Object.defineProperty(t, "FeatureFlagType", {
                enumerable: !0,
                get: function() {
                    return n.FeatureFlagType
                }
            }), Object.defineProperty(t, "FeatureVariableType", {
                enumerable: !0,
                get: function() {
                    return n.FeatureVariableType
                }
            }), Object.defineProperty(t, "JSONType", {
                enumerable: !0,
                get: function() {
                    return n.JSONType
                }
            }), Object.defineProperty(t, "JSONValue", {
                enumerable: !0,
                get: function() {
                    return n.JSONValue
                }
            }), Object.defineProperty(t, "RuleItemType", {
                enumerable: !0,
                get: function() {
                    return n.RuleItemType
                }
            }), Object.defineProperty(t, "RuleType", {
                enumerable: !0,
                get: function() {
                    return n.RuleType
                }
            }), Object.defineProperty(t, "VariationByExpositionType", {
                enumerable: !0,
                get: function() {
                    return n.VariationByExpositionType
                }
            });
            var n = r(74463),
                i = r(52970)
        },
        74463: function(e, t) {
            "use strict";
            var r, n, i, o, a, s;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.UpdateType = t.RuleType = t.FeatureStatus = t.FeatureFlagSdkLanguageType = t.CustomDataScope = t.ConsentType = void 0, t.UpdateType = ((r = {})[r.Polling = 0] = "Polling", r[r.RealTime = 1] = "RealTime", r), t.RuleType = ((n = {}).TARGETED_DELIVERY = "TARGETED_DELIVERY", n.EXPERIMENTATION = "EXPERIMENTATION", n), t.FeatureFlagSdkLanguageType = ((i = {}).ANDROID = "ANDROID", i.SWIFT = "SWIFT", i.JAVA = "JAVA", i.CSHARP = "CSHARP", i.NODEJS = "NODEJS", i.PHP = "PHP", i.RUBY = "RUBY", i.GO = "GO", i.FLUTTER = "FLUTTER", i.REACTJS = "REACTJS", i), t.FeatureStatus = ((o = {}).ACTIVATED = "ACTIVATED", o.DEACTIVATED = "DEACTIVATED", o.SCHEDULED = "SCHEDULED", o), t.CustomDataScope = ((a = {}).Visit = "VISIT", a.Visitor = "VISITOR", a.Page = "Page", a), t.ConsentType = ((s = {}).Required = "REQUIRED", s.NotRequired = "NOT_REQUIRED", s)
        },
        49745: function(e, t, r) {
            "use strict";
            var n = r(80440);

            function i(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ClientSettings = void 0;
            class o {
                constructor(e, t) {
                    i(this, "updateInterval", void 0), i(this, "environment", void 0), i(this, "networkDomain", void 0), i(this, "requestTimeout", void 0), i(this, "siteCode", void 0), i(this, "cleanupInterval", void 0), i(this, "trackRetryDelay", void 0), i(this, "trackingInterval", void 0), this.siteCode = e, this.environment = this.getEnvironment(t), this.networkDomain = this.getNetworkDomain(t), this.updateInterval = this.getUpdateInterval(t), this.cleanupInterval = this.getCleanupInterval(t), this.requestTimeout = this.getRequestTimeout(t), this.trackingInterval = this.getTrackingInterval(t), this.trackRetryDelay = 5 * n.Milliseconds.Second
                }
                getTrackingInterval(e) {
                    return "number" == typeof(null == e ? void 0 : e.trackingInterval) ? 100 > e.trackingInterval ? 100 : 1e3 < e.trackingInterval ? 1e3 : e.trackingInterval : 1e3
                }
                getEnvironment(e) {
                    return null != e && e.environment ? e.environment : n.Environment.Production
                }
                getCleanupInterval(e) {
                    return "number" == typeof(null == e ? void 0 : e.targetingDataCleanupInterval) ? 1 > e.targetingDataCleanupInterval ? 1 * n.Milliseconds.Minute : e.targetingDataCleanupInterval * n.Milliseconds.Minute : null
                }
                getUpdateInterval(e) {
                    return "number" == typeof(null == e ? void 0 : e.updateInterval) ? 1 > e.updateInterval ? 1 * n.Milliseconds.Minute : e.updateInterval * n.Milliseconds.Minute : 60 * n.Milliseconds.Minute
                }
                getNetworkDomain(e) {
                    return null != e && e.networkDomain && 2 === e.networkDomain.split(".").length ? e.networkDomain : null
                }
                getRequestTimeout(e) {
                    return "number" == typeof(null == e ? void 0 : e.requestTimeout) ? e.requestTimeout : 10 * n.Milliseconds.Second
                }
                get settings() {
                    return {
                        trackRetryDelay: this.trackRetryDelay,
                        cleanupInterval: this.cleanupInterval,
                        updateInterval: this.updateInterval,
                        requestTimeout: this.requestTimeout,
                        networkDomain: this.networkDomain,
                        trackingInterval: this.trackingInterval,
                        environment: this.environment,
                        siteCode: this.siteCode
                    }
                }
            }
            t.ClientSettings = o
        },
        45660: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ClientSettings", {
                enumerable: !0,
                get: function() {
                    return n.ClientSettings
                }
            }), Object.defineProperty(t, "ClientSettingsType", {
                enumerable: !0,
                get: function() {
                    return i.ClientSettingsType
                }
            });
            var n = r(49745),
                i = r(73266)
        },
        73266: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        21617: function(e, t) {
            "use strict";
            var r;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.WAREHOUSE_AUDIENCE_KEY = t.SdkLanguageType = t.OFF_VARIATION_KEY = t.DEFAULT_VISITOR_DATA_FILTERS = t.CACHE_ITEM_LIFETIME = t.CACHE_CLEANUP_TIMEOUT = void 0, t.OFF_VARIATION_KEY = "off", t.WAREHOUSE_AUDIENCE_KEY = "warehouseAudiences", t.CACHE_CLEANUP_TIMEOUT = 10, t.CACHE_ITEM_LIFETIME = 5, t.SdkLanguageType = ((r = {}).ANDROID = "ANDROID", r.IOS = "IOS", r.JAVA = "JAVA", r.CSHARP = "CSHARP", r.NODEJS = "NODEJS", r.PHP = "PHP", r.RUBY = "RUBY", r.GO = "GO", r.FLUTTER = "FLUTTER", r.REACT = "REACT", r.PYTHON = "PYTHON", r.JAVASCRIPT = "JAVASCRIPT", r.RUST = "RUST", r), t.DEFAULT_VISITOR_DATA_FILTERS = {
                previousVisitAmount: 1,
                currentVisit: !0,
                customData: !0,
                pageViews: !1,
                geolocation: !1,
                device: !1,
                browser: !1,
                operatingSystem: !1,
                conversions: !1,
                experiments: !1,
                kcs: !1
            }
        },
        76843: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.EventManager = void 0;
            class r {
                constructor() {
                    var e, t, r;
                    t = void 0, (e = "symbol" == typeof(r = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e = "eventHandlers", "string")) ? r : r + "") in this ? Object.defineProperty(this, e, {
                        value: t,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[e] = t
                }
                addEventHandler(e, t) {
                    this.eventHandlers || (this.eventHandlers = new Map), this.eventHandlers.set(e, t)
                }
                fireEvent(e, t) {
                    var r;
                    let n = null === (r = this.eventHandlers) || void 0 === r ? void 0 : r.get(e);
                    n && t && n(t)
                }
            }
            t.EventManager = r
        },
        53977: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ConfigurationUpdateEventDataType", {
                enumerable: !0,
                get: function() {
                    return i.ConfigurationUpdateEventDataType
                }
            }), Object.defineProperty(t, "EvaluationEventDataType", {
                enumerable: !0,
                get: function() {
                    return i.EvaluationEventDataType
                }
            }), Object.defineProperty(t, "EventCallbackType", {
                enumerable: !0,
                get: function() {
                    return i.EventCallbackType
                }
            }), Object.defineProperty(t, "EventDataType", {
                enumerable: !0,
                get: function() {
                    return i.EventDataType
                }
            }), Object.defineProperty(t, "EventManager", {
                enumerable: !0,
                get: function() {
                    return n.EventManager
                }
            }), Object.defineProperty(t, "EventType", {
                enumerable: !0,
                get: function() {
                    return i.EventType
                }
            });
            var n = r(76843),
                i = r(76763)
        },
        76763: function(e, t) {
            "use strict";
            var r;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.EventType = void 0, t.EventType = ((r = {}).Evaluation = "evaluation", r.ConfigurationUpdate = "configurationUpdate", r)
        },
        89588: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.REAL_TIME_EVENT = void 0, t.REAL_TIME_EVENT = "configuration-update-event"
        },
        45892: function(e, t, r) {
            "use strict";
            var n = r(89588);

            function i(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonEventSource = void 0;
            class o {
                constructor(e) {
                    let {
                        siteCode: t,
                        externalEventSource: r,
                        urlProvider: n
                    } = e;
                    i(this, "eventSource", void 0), i(this, "siteCode", void 0), i(this, "url", void 0), i(this, "isConnectionOpen", void 0), this.url = n.getEventSourceUrl(), this.siteCode = t, this.eventSource = r, this.isConnectionOpen = !1
                }
                get isOpen() {
                    return this.isConnectionOpen
                }
                open(e) {
                    this.eventSource.open({
                        onEvent: this.handleMessage(e),
                        url: this.url,
                        eventType: n.REAL_TIME_EVENT
                    }), this.isConnectionOpen = !0
                }
                close() {
                    this.eventSource.close(), this.isConnectionOpen = !1
                }
                handleMessage(e) {
                    return t => {
                        let {
                            siteCode: r,
                            ts: n
                        } = JSON.parse(t.data);
                        this.siteCode === r && e(n)
                    }
                }
            }
            t.KameleoonEventSource = o
        },
        15981: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "EventSourceOpenParametersType", {
                enumerable: !0,
                get: function() {
                    return n.EventSourceOpenParametersType
                }
            }), Object.defineProperty(t, "IEventSource", {
                enumerable: !0,
                get: function() {
                    return i.IEventSource
                }
            }), Object.defineProperty(t, "IExternalEventSource", {
                enumerable: !0,
                get: function() {
                    return n.IExternalEventSource
                }
            }), Object.defineProperty(t, "KameleoonEventSource", {
                enumerable: !0,
                get: function() {
                    return i.KameleoonEventSource
                }
            }), Object.defineProperty(t, "REAL_TIME_EVENT", {
                enumerable: !0,
                get: function() {
                    return o.REAL_TIME_EVENT
                }
            }), Object.defineProperty(t, "RealTimeEventType", {
                enumerable: !0,
                get: function() {
                    return n.RealTimeEventType
                }
            });
            var n = r(29836),
                i = r(45892),
                o = r(89588)
        },
        29836: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        7281: function(e, t, r) {
            "use strict";
            var n, i = (n = r(7940)) && n.__esModule ? n : {
                default: n
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Hasher = void 0;
            class o {
                static getHashDouble(e) {
                    let {
                        visitorIdentifier: t,
                        id: r,
                        respoolTime: n
                    } = e, i = "";
                    return n && (i += n + ""), this.calculateHash(t + r + i)
                }
                static calculateHash(e) {
                    return parseInt((0, i.default)(e).toString(), 16) / 1157920892373162e62
                }
            }
            t.Hasher = o
        },
        36927: function(e, t, r) {
            "use strict";
            var n = r(7281);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "Hasher", {
                enumerable: !0,
                get: function() {
                    return n.Hasher
                }
            })
        },
        95355: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ApplicationVersion", {
                enumerable: !0,
                get: function() {
                    return v.ApplicationVersion
                }
            }), Object.defineProperty(t, "ApplicationVersionDataType", {
                enumerable: !0,
                get: function() {
                    return v.ApplicationVersionDataType
                }
            }), Object.defineProperty(t, "Browser", {
                enumerable: !0,
                get: function() {
                    return v.Browser
                }
            }), Object.defineProperty(t, "BrowserType", {
                enumerable: !0,
                get: function() {
                    return v.BrowserType
                }
            }), Object.defineProperty(t, "ConfigurationDataType", {
                enumerable: !0,
                get: function() {
                    return p.ConfigurationDataType
                }
            }), Object.defineProperty(t, "ConfigurationUpdateEventDataType", {
                enumerable: !0,
                get: function() {
                    return c.ConfigurationUpdateEventDataType
                }
            }), Object.defineProperty(t, "Conversion", {
                enumerable: !0,
                get: function() {
                    return v.Conversion
                }
            }), Object.defineProperty(t, "ConversionParametersType", {
                enumerable: !0,
                get: function() {
                    return v.ConversionParametersType
                }
            }), Object.defineProperty(t, "Cookie", {
                enumerable: !0,
                get: function() {
                    return v.Cookie
                }
            }), Object.defineProperty(t, "CookieType", {
                enumerable: !0,
                get: function() {
                    return v.CookieType
                }
            }), Object.defineProperty(t, "CustomData", {
                enumerable: !0,
                get: function() {
                    return v.CustomData
                }
            }), Object.defineProperty(t, "Device", {
                enumerable: !0,
                get: function() {
                    return v.Device
                }
            }), Object.defineProperty(t, "DeviceType", {
                enumerable: !0,
                get: function() {
                    return v.DeviceType
                }
            }), Object.defineProperty(t, "Environment", {
                enumerable: !0,
                get: function() {
                    return g.Environment
                }
            }), Object.defineProperty(t, "Err", {
                enumerable: !0,
                get: function() {
                    return n.Err
                }
            }), Object.defineProperty(t, "EvaluationEventDataType", {
                enumerable: !0,
                get: function() {
                    return c.EvaluationEventDataType
                }
            }), Object.defineProperty(t, "EventCallbackType", {
                enumerable: !0,
                get: function() {
                    return c.EventCallbackType
                }
            }), Object.defineProperty(t, "EventDataType", {
                enumerable: !0,
                get: function() {
                    return c.EventDataType
                }
            }), Object.defineProperty(t, "EventSourceOpenParametersType", {
                enumerable: !0,
                get: function() {
                    return h.EventSourceOpenParametersType
                }
            }), Object.defineProperty(t, "EventType", {
                enumerable: !0,
                get: function() {
                    return c.EventType
                }
            }), Object.defineProperty(t, "ExternalPackageInfoType", {
                enumerable: !0,
                get: function() {
                    return g.ExternalPackageInfoType
                }
            }), Object.defineProperty(t, "FeatureFlagType", {
                enumerable: !0,
                get: function() {
                    return g.FeatureFlagType
                }
            }), Object.defineProperty(t, "FeatureFlagVariableType", {
                enumerable: !0,
                get: function() {
                    return g.FeatureFlagVariableType
                }
            }), Object.defineProperty(t, "FeatureFlagVariationsType", {
                enumerable: !0,
                get: function() {
                    return l.FeatureFlagVariationsType
                }
            }), Object.defineProperty(t, "FeatureVariableResultType", {
                enumerable: !0,
                get: function() {
                    return g.FeatureVariableResultType
                }
            }), Object.defineProperty(t, "GeolocationData", {
                enumerable: !0,
                get: function() {
                    return v.GeolocationData
                }
            }), Object.defineProperty(t, "GeolocationInfoType", {
                enumerable: !0,
                get: function() {
                    return v.GeolocationInfoType
                }
            }), Object.defineProperty(t, "GetFeatureFlagVariableParamsType", {
                enumerable: !0,
                get: function() {
                    return g.GetFeatureFlagVariableParamsType
                }
            }), Object.defineProperty(t, "GetVisitorWarehouseAudienceParamsType", {
                enumerable: !0,
                get: function() {
                    return g.GetVisitorWarehouseAudienceParamsType
                }
            }), Object.defineProperty(t, "Header", {
                enumerable: !0,
                get: function() {
                    return m.Header
                }
            }), Object.defineProperty(t, "HeadersType", {
                enumerable: !0,
                get: function() {
                    return m.HeadersType
                }
            }), Object.defineProperty(t, "HttpMethod", {
                enumerable: !0,
                get: function() {
                    return m.HttpMethod
                }
            }), Object.defineProperty(t, "IExternalEventSource", {
                enumerable: !0,
                get: function() {
                    return h.IExternalEventSource
                }
            }), Object.defineProperty(t, "IExternalPRNG", {
                enumerable: !0,
                get: function() {
                    return u.IExternalPRNG
                }
            }), Object.defineProperty(t, "IExternalRequester", {
                enumerable: !0,
                get: function() {
                    return m.IExternalRequester
                }
            }), Object.defineProperty(t, "IExternalStorage", {
                enumerable: !0,
                get: function() {
                    return l.IExternalStorage
                }
            }), Object.defineProperty(t, "IKameleoonCore", {
                enumerable: !0,
                get: function() {
                    return o.IKameleoonClient
                }
            }), Object.defineProperty(t, "IVisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return d.IVisitorCodeManager
                }
            }), Object.defineProperty(t, "InternalSDKConfigurationType", {
                enumerable: !0,
                get: function() {
                    return g.InternalSDKConfigurationType
                }
            }), Object.defineProperty(t, "InternalsType", {
                enumerable: !0,
                get: function() {
                    return g.InternalsType
                }
            }), Object.defineProperty(t, "JSONType", {
                enumerable: !0,
                get: function() {
                    return p.JSONType
                }
            }), Object.defineProperty(t, "KameleoonCore", {
                enumerable: !0,
                get: function() {
                    return i.KameleoonClient
                }
            }), Object.defineProperty(t, "KameleoonData", {
                enumerable: !0,
                get: function() {
                    return v.KameleoonData
                }
            }), Object.defineProperty(t, "KameleoonDataType", {
                enumerable: !0,
                get: function() {
                    return v.KameleoonDataType
                }
            }), Object.defineProperty(t, "KameleoonError", {
                enumerable: !0,
                get: function() {
                    return s.KameleoonError
                }
            }), Object.defineProperty(t, "KameleoonException", {
                enumerable: !0,
                get: function() {
                    return s.KameleoonException
                }
            }), Object.defineProperty(t, "KameleoonResponseType", {
                enumerable: !0,
                get: function() {
                    return m.KameleoonResponseType
                }
            }), Object.defineProperty(t, "KameleoonStorageKey", {
                enumerable: !0,
                get: function() {
                    return l.KameleoonStorageKey
                }
            }), Object.defineProperty(t, "KameleoonUtils", {
                enumerable: !0,
                get: function() {
                    return a.KameleoonUtils
                }
            }), Object.defineProperty(t, "KameleoonVariationType", {
                enumerable: !0,
                get: function() {
                    return g.KameleoonVariationType
                }
            }), Object.defineProperty(t, "Milliseconds", {
                enumerable: !0,
                get: function() {
                    return g.Milliseconds
                }
            }), Object.defineProperty(t, "NUMBER_OF_RETRIES", {
                enumerable: !0,
                get: function() {
                    return m.NUMBER_OF_RETRIES
                }
            }), Object.defineProperty(t, "Ok", {
                enumerable: !0,
                get: function() {
                    return n.Ok
                }
            }), Object.defineProperty(t, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return v.OperatingSystem
                }
            }), Object.defineProperty(t, "OperatingSystemType", {
                enumerable: !0,
                get: function() {
                    return v.OperatingSystemType
                }
            }), Object.defineProperty(t, "PageView", {
                enumerable: !0,
                get: function() {
                    return v.PageView
                }
            }), Object.defineProperty(t, "PageViewParametersType", {
                enumerable: !0,
                get: function() {
                    return v.PageViewParametersType
                }
            }), Object.defineProperty(t, "RemoteVisitorDataParamsType", {
                enumerable: !0,
                get: function() {
                    return g.RemoteVisitorDataParamsType
                }
            }), Object.defineProperty(t, "RequestParametersType", {
                enumerable: !0,
                get: function() {
                    return m.RequestParametersType
                }
            }), Object.defineProperty(t, "RequestType", {
                enumerable: !0,
                get: function() {
                    return m.RequestType
                }
            }), Object.defineProperty(t, "Result", {
                enumerable: !0,
                get: function() {
                    return n.Result
                }
            }), Object.defineProperty(t, "RetryCountType", {
                enumerable: !0,
                get: function() {
                    return m.RetryCountType
                }
            }), Object.defineProperty(t, "SDKConfigurationType", {
                enumerable: !0,
                get: function() {
                    return g.SDKConfigurationType
                }
            }), Object.defineProperty(t, "SDKCoreParameters", {
                enumerable: !0,
                get: function() {
                    return g.SDKCoreParameters
                }
            }), Object.defineProperty(t, "SdkLanguageType", {
                enumerable: !0,
                get: function() {
                    return f.SdkLanguageType
                }
            }), Object.defineProperty(t, "SendRequestParametersType", {
                enumerable: !0,
                get: function() {
                    return m.SendRequestParametersType
                }
            }), Object.defineProperty(t, "SetDataCallbackParametersType", {
                enumerable: !0,
                get: function() {
                    return g.SetDataCallbackParametersType
                }
            }), Object.defineProperty(t, "SimulateRequestDataType", {
                enumerable: !0,
                get: function() {
                    return g.SimulateRequestDataType
                }
            }), Object.defineProperty(t, "StorageDataType", {
                enumerable: !0,
                get: function() {
                    return l.StorageDataType
                }
            }), Object.defineProperty(t, "TrackConversionParamsType", {
                enumerable: !0,
                get: function() {
                    return g.TrackConversionParamsType
                }
            }), Object.defineProperty(t, "TrackingStatus", {
                enumerable: !0,
                get: function() {
                    return g.TrackingStatus
                }
            }), Object.defineProperty(t, "UserAgent", {
                enumerable: !0,
                get: function() {
                    return v.UserAgent
                }
            }), Object.defineProperty(t, "VISITOR_CODE_LENGTH", {
                enumerable: !0,
                get: function() {
                    return d.VISITOR_CODE_LENGTH
                }
            }), Object.defineProperty(t, "VariableType", {
                enumerable: !0,
                get: function() {
                    return g.VariableType
                }
            }), Object.defineProperty(t, "VisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return d.VisitorCodeManager
                }
            }), Object.defineProperty(t, "VisitorDataFiltersType", {
                enumerable: !0,
                get: function() {
                    return u.VisitorDataFiltersType
                }
            });
            var n = r(97144),
                i = r(299),
                o = r(54688),
                a = r(46941),
                s = r(2748),
                u = r(95637),
                l = r(88855),
                c = r(53977),
                d = r(6284),
                f = r(21617),
                p = r(62475),
                g = r(80440),
                v = r(85550),
                h = r(15981),
                m = r(95949)
        },
        299: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonClient = void 0;
            var n = r(97144),
                i = r(82774),
                o = r(62475),
                a = r(45660),
                s = r(21617),
                u = r(85550),
                l = r(2748),
                c = r(95949),
                d = r(88855),
                f = r(80440),
                p = r(95637),
                g = r(91111),
                v = r(15981),
                h = r(6284),
                m = r(53977),
                y = r(5543);

            function b(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class T {
                constructor(e) {
                    let {
                        siteCode: t,
                        dependencies: r,
                        configuration: n,
                        internalConfiguration: l
                    } = e;
                    b(this, "variationConfiguration", void 0), b(this, "clientConfiguration", void 0), b(this, "dataManager", void 0), b(this, "consentDataStorage", void 0), b(this, "trackingCache", void 0), b(this, "requester", void 0), b(this, "externalPackageInfo", void 0), b(this, "initialized", !1), b(this, "visitorCodeManager", void 0), b(this, "eventManager", void 0), b(this, "tracker", void 0), b(this, "environment", void 0);
                    let {
                        settings: f
                    } = new a.ClientSettings(t, n);
                    this.environment = f.environment;
                    let {
                        externalStorage: p,
                        externalEventSource: h,
                        externalPackageInfo: T,
                        externalVisitorCodeManager: E,
                        externalRequester: S,
                        externalPRNG: P
                    } = l.externals, {
                        useAbortController: O
                    } = l.settings, C = new i.CacheManager(s.CACHE_CLEANUP_TIMEOUT), D = new d.DataStorage(p, d.KameleoonStorageKey.ClientData), _ = new d.DataStorage(p, d.KameleoonStorageKey.TargetingData), I = new d.DataStorage(p, d.KameleoonStorageKey.DataInfo), w = new d.DataStorage(p, d.KameleoonStorageKey.VariationData), k = new d.DataStorage(p, d.KameleoonStorageKey.ConsentData), j = new d.DataStorage(p, d.KameleoonStorageKey.TrackingData), R = new u.DataManager({
                        dataStorage: _,
                        infoStorage: I,
                        cleanupInterval: f.cleanupInterval
                    }), M = (null == r ? void 0 : r.urlProvider) ? ? new c.UrlProvider;
                    M.initialize({
                        domain: f.networkDomain,
                        siteCode: f.siteCode,
                        packageInfo: T,
                        environment: f.environment
                    });
                    let V = new c.Requester({
                            urlProvider: M,
                            useAbortController: O,
                            packageInfo: T,
                            externalRequester: S,
                            requestTimeout: f.requestTimeout,
                            trackRetryDelay: f.trackRetryDelay
                        }),
                        A = new v.KameleoonEventSource({
                            siteCode: f.siteCode,
                            externalEventSource: h,
                            urlProvider: M
                        }),
                        x = new m.EventManager,
                        N = new o.ClientConfiguration({
                            urlProvider: M,
                            storage: D,
                            updateInterval: f.updateInterval,
                            dataManager: R,
                            eventManager: x,
                            requester: V,
                            eventSource: A,
                            externalVisitorCodeManager: E
                        }),
                        U = new g.VariationConfiguration(w, E),
                        K = new y.Tracker({
                            dataManager: R,
                            trackingStorage: j,
                            variationConfiguration: U,
                            requester: V,
                            trackingInterval: f.trackingInterval,
                            prng: P
                        });
                    this.tracker = K, this.variationConfiguration = U, this.requester = V, this.trackingCache = C, this.dataManager = R, this.clientConfiguration = N, this.externalPackageInfo = T, this.consentDataStorage = k, this.visitorCodeManager = E, this.eventManager = x
                }
                async initialize() {
                    let e = await this.clientConfiguration.initialize();
                    return e.throw(), this.initialized = !0, e.ok
                }
                addData(e) {
                    if (this.visitorCodeManager.validateVisitorCode(e).throw(), !this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                    this.dataManager.storeData(e, ...r).throw()
                }
                async getRemoteVisitorData(e) {
                    let {
                        visitorCode: t,
                        shouldAddData: r = !0,
                        filters: n = s.DEFAULT_VISITOR_DATA_FILTERS
                    } = e;
                    if (!this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    this.visitorCodeManager.validateVisitorCode(t).throw();
                    let {
                        previousVisitAmount: i
                    } = n;
                    if ("number" == typeof i && (1 > i || 25 < i)) throw new l.KameleoonError(l.KameleoonException.VisitAmount);
                    let o = this.dataManager.isUniqueIdentifier(t),
                        a = (await this.requester.getVisitorData({
                            visitorCode: t,
                            filters: n,
                            isMappingIdentifier: o
                        })).throw(),
                        {
                            visitorData: u,
                            storageVisitorData: c,
                            visitsData: d
                        } = p.Parser.parseVisitorData({
                            data: a,
                            filters: n,
                            visitorCode: t,
                            dataManager: this.dataManager,
                            variationConfiguration: this.variationConfiguration
                        });
                    for (let e of c)(r || this.dataManager.isPersistentCustomData(e)) && this.addData(t, e);
                    return d && r && this.addData(t, d), u
                }
                trackConversion(e) {
                    let {
                        visitorCode: t,
                        goalId: r,
                        revenue: n
                    } = e;
                    this.addData(t, new u.Conversion({
                        goalId: r,
                        revenue: n
                    })), this.flush(t)
                }
                flush(e) {
                    if (!this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    if ("string" == typeof e) return this.visitorCodeManager.validateVisitorCode(e).throw(), void this.tracker.scheduleVisitor(e, this._isConsentProvided(e));
                    for (let e of this.dataManager.unsentDataVisitors) this.tracker.scheduleVisitor(e, this._isConsentProvided(e))
                }
                getFeatureFlags() {
                    if (!this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    let e = this.clientConfiguration.featureFlags,
                        t = [];
                    return e.forEach(e => {
                        let {
                            id: r,
                            featureKey: n
                        } = e;
                        t.push({
                            id: r,
                            key: n
                        })
                    }), t
                }
                getVisitorFeatureFlags(e) {
                    if (!this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    let t = this._getActiveFeatureVariations(e),
                        r = [];
                    return t.forEach(e => {
                        let {
                            featureFlagId: t,
                            featureKey: n
                        } = e;
                        r.push({
                            id: t,
                            key: n
                        })
                    }), r
                }
                getActiveFeatureFlags(e) {
                    let t = this._getActiveFeatureVariations(e),
                        r = new Map;
                    return t.forEach(t => {
                        let {
                            variationKey: n,
                            featureKey: i,
                            variationId: o,
                            experimentId: a
                        } = t, s = [];
                        null !== o && null !== a && (s = this._getFeatureVariables({
                            visitorCode: e,
                            featureKey: i,
                            variationKey: n
                        }));
                        let u = s.map(e => p.Parser.parseFeatureVariable(e).throw());
                        r.set(t.featureKey, {
                            key: n,
                            id: o,
                            experimentId: a,
                            variables: u
                        })
                    }), r
                }
                getFeatureFlagVariationKey(e, t) {
                    this.visitorCodeManager.validateVisitorCode(e).throw();
                    let {
                        variationKey: r
                    } = this._getFeatureVariation(e, t).throw();
                    return r
                }
                getFeatureFlagVariable(e) {
                    let {
                        visitorCode: t,
                        featureKey: r,
                        variableKey: n
                    } = e;
                    this.visitorCodeManager.validateVisitorCode(t).throw();
                    let {
                        variationKey: i
                    } = this._getFeatureVariation(t, r).throw(), o = this._getFeatureVariables({
                        visitorCode: t,
                        featureKey: r,
                        variationKey: i
                    }).find(e => e.key === n);
                    if (!o) throw new l.KameleoonError(l.KameleoonException.FeatureFlagVariableNotFound, n, t);
                    let {
                        type: a,
                        value: s
                    } = p.Parser.parseFeatureVariable(o).throw();
                    return {
                        type: a,
                        value: s
                    }
                }
                getFeatureFlagVariables(e, t) {
                    this.visitorCodeManager.validateVisitorCode(e).throw();
                    let {
                        variationKey: r
                    } = this._getFeatureVariation(e, t).throw(), n = this._getFeatureVariables({
                        visitorCode: e,
                        featureKey: t,
                        variationKey: r
                    }), i = [];
                    for (let e of n) {
                        let t = p.Parser.parseFeatureVariable(e).throw();
                        i.push(t)
                    }
                    return i
                }
                isFeatureFlagActive(e, t) {
                    try {
                        return this.getFeatureFlagVariationKey(e, t) !== s.OFF_VARIATION_KEY
                    } catch (e) {
                        if (e instanceof l.KameleoonError && e.type === l.KameleoonException.FeatureFlagEnvironmentDisabled) return !1;
                        throw e
                    }
                }
                async getRemoteData(e) {
                    return (await this.requester.getRemoteData(e)).throw()
                }
                async getVisitorWarehouseAudience(e) {
                    let {
                        visitorCode: t,
                        customDataIndex: r,
                        warehouseKey: n
                    } = e;
                    this.visitorCodeManager.validateVisitorCode(t).throw();
                    let i = await this.getRemoteData(n || t);
                    if (!i) throw new l.KameleoonError(l.KameleoonException.RemoteData, `No data found for ${n||t} key`);
                    if (!i[s.WAREHOUSE_AUDIENCE_KEY] || 0 === Object.keys(i[s.WAREHOUSE_AUDIENCE_KEY]).length) return null;
                    let o = new u.CustomData(r, ...Object.keys(i[s.WAREHOUSE_AUDIENCE_KEY]));
                    return this.dataManager.storeData(t, o), o
                }
                onEvent(e, t) {
                    if (!this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    this.eventManager.addEventHandler(e, t)
                }
                getEngineTrackingCode(e) {
                    return this.visitorCodeManager.validateVisitorCode(e).throw(), p.Utilities.getTrackingCode(this.trackingCache, e)
                }
                isInitialized() {
                    return this.initialized
                }
                setUserConsent(e) {
                    let {
                        visitorCode: t,
                        consent: r,
                        setData: n
                    } = e;
                    this.visitorCodeManager.validateVisitorCode(t).throw(), this.consentDataStorage.update({
                        [t]: r
                    }), r ? n({
                        visitorCode: t,
                        key: d.KameleoonStorageKey.VisitorCode,
                        maxAge: h.DEFAULT_MAX_AGE,
                        path: h.PATH
                    }) : this.visitorCodeManager.consentRequired && n({
                        visitorCode: "",
                        key: d.KameleoonStorageKey.VisitorCode,
                        maxAge: h.ZERO_MAX_AGE,
                        path: h.PATH
                    })
                }
                _isConsentProvided(e) {
                    let {
                        isConsentRequired: t
                    } = this.clientConfiguration, r = this.consentDataStorage.read();
                    return !t || r.ok && r.data[e]
                }
                _getFeatureVariables(e) {
                    let {
                        visitorCode: t,
                        featureKey: r,
                        variationKey: n
                    } = e, i = this.clientConfiguration.featureFlags.get(r);
                    if (!i) throw new l.KameleoonError(l.KameleoonException.FeatureFlagConfigurationNotFound, r);
                    let o = i.variations.find(e => e.key === n);
                    if (!o) throw new l.KameleoonError(l.KameleoonException.FeatureFlagVariationNotFound, n, t);
                    return o.variables
                }
                _getActiveFeatureVariations(e) {
                    if (!this.initialized) throw new l.KameleoonError(l.KameleoonException.Initialization);
                    let t = this.clientConfiguration.featureFlags,
                        r = [],
                        n = this.dataManager.getVisitorData(e),
                        i = this.dataManager.getVisitorIdentifier(e);
                    for (let o of t.values()) {
                        if (!o.environmentEnabled) continue;
                        let t = this.variationConfiguration.getVariation({
                            visitorCode: e,
                            visitorIdentifier: i,
                            targetingData: n,
                            featureFlag: o,
                            clientConfiguration: this.clientConfiguration,
                            dataManager: this.dataManager,
                            packageInfo: this.externalPackageInfo
                        }).throw();
                        this.eventManager.fireEvent(m.EventType.Evaluation, {
                            featureKey: o.featureKey,
                            variation: {
                                key: t.variationKey,
                                experimentId: t.experimentId,
                                id: t.variationId
                            }
                        }), t.variationKey !== s.OFF_VARIATION_KEY && r.push(t)
                    }
                    return r
                }
                _getFeatureVariation(e, t) {
                    if (!this.initialized) return (0, n.Err)(new l.KameleoonError(l.KameleoonException.Initialization));
                    let r = this.clientConfiguration.featureFlags.get(t);
                    if (!r) return (0, n.Err)(new l.KameleoonError(l.KameleoonException.FeatureFlagConfigurationNotFound, t));
                    if (!r.environmentEnabled) return (0, n.Err)(new l.KameleoonError(l.KameleoonException.FeatureFlagEnvironmentDisabled, r.featureKey, this.environment));
                    let i = this.dataManager.getVisitorData(e),
                        o = this.dataManager.getVisitorIdentifier(e),
                        a = this.variationConfiguration.getVariation({
                            visitorCode: e,
                            visitorIdentifier: o,
                            featureFlag: r,
                            withAssignment: !0,
                            targetingData: i,
                            clientConfiguration: this.clientConfiguration,
                            dataManager: this.dataManager,
                            packageInfo: this.externalPackageInfo
                        }).throw();
                    this.eventManager.fireEvent(m.EventType.Evaluation, {
                        featureKey: t,
                        variation: {
                            key: a.variationKey,
                            experimentId: a.experimentId,
                            id: a.variationId
                        }
                    });
                    let {
                        experimentId: s,
                        variationId: u,
                        variationKey: c
                    } = a;
                    if ("number" == typeof u && "number" == typeof s) {
                        let r = !1;
                        try {
                            r = this._getFeatureVariables({
                                visitorCode: e,
                                featureKey: t,
                                variationKey: c
                            }).some(e => {
                                let {
                                    type: t
                                } = e;
                                return t === f.VariableType.JS || t === f.VariableType.CSS
                            })
                        } catch (e) {}
                        p.Utilities.updateCache({
                            cacheManager: this.trackingCache,
                            hasJsCssVariables: r,
                            visitorCode: e,
                            experimentId: s,
                            variationId: u
                        })
                    }
                    return this.tracker.scheduleVisitor(e, this._isConsentProvided(e)), (0, n.Ok)(a)
                }
            }
            t.KameleoonClient = T
        },
        54688: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        12507: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ApplicationVersion = void 0;
            var n = r(80440),
                i = r(23756);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    o(this, "status", void 0), o(this, "version", void 0), this.version = e, this.status = n.TrackingStatus.Sent
                }
                get url() {
                    return ""
                }
                get data() {
                    return {
                        version: this.version,
                        type: i.KameleoonData.ApplicationVersion,
                        status: this.status
                    }
                }
            }
            t.ApplicationVersion = a
        },
        92014: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Browser = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e, t) {
                    a(this, "status", void 0), a(this, "browser", void 0), a(this, "version", void 0), this.browser = e, this.version = t, this.status = o.TrackingStatus.Unsent
                }
                get url() {
                    if (!this.browser) return "";
                    let e = this.version ? n.UrlParameter.BrowserVersion + this.version : "";
                    return n.UrlEventType.StaticData + n.UrlParameter.Browser + this.browser + n.UrlParameter.BrowserIndex + i.BrowserIndexMap[this.browser] + e
                }
                get data() {
                    return {
                        browser: this.browser,
                        type: i.KameleoonData.Browser,
                        version: this.version,
                        status: this.status
                    }
                }
                static _fromRaw(e) {
                    let {
                        browser: t,
                        version: r,
                        status: n
                    } = e, i = new s(t, r);
                    return i.status = n, i
                }
                static _fromVisit(e) {
                    if (e.staticDataEvent) {
                        let {
                            browser: t,
                            browserIndex: r,
                            browserVersion: n
                        } = e.staticDataEvent.data;
                        if (t || "number" == typeof r) {
                            let e = t ? ? i.BrowserTypeMap[r];
                            return n ? new s(e, n) : new s(e)
                        }
                    }
                }
            }
            t.Browser = s
        },
        98183: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Conversion = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        goalId: t,
                        revenue: r = 0,
                        negative: n = !1
                    } = e;
                    a(this, "status", void 0), a(this, "goalId", void 0), a(this, "revenue", void 0), a(this, "negative", void 0), a(this, "id", void 0), a(this, "nonce", void 0), this.goalId = t, this.revenue = r, this.negative = n, this.status = o.TrackingStatus.Unsent, this.id = Math.floor(1e6 * Math.random())
                }
                set _id(e) {
                    this.id = e
                }
                set _nonce(e) {
                    this.nonce = e
                }
                get url() {
                    return n.UrlEventType.Conversion + n.UrlParameter.GoalId + (this.goalId + "") + n.UrlParameter.Revenue + this.revenue + n.UrlParameter.Negative + this.negative
                }
                get data() {
                    return {
                        goalId: this.goalId,
                        nonce: this.nonce,
                        revenue: this.revenue,
                        negative: this.negative,
                        type: i.KameleoonData.Conversion,
                        status: this.status,
                        id: this.id
                    }
                }
                static _fromRaw(e) {
                    let {
                        goalId: t,
                        revenue: r,
                        negative: n,
                        status: i,
                        id: o,
                        nonce: a
                    } = e, u = new s({
                        goalId: t,
                        revenue: r,
                        negative: n
                    });
                    return u._id = o, u.status = i, a && (u._nonce = a), u
                }
                static _listFromVisit(e) {
                    var t, r;
                    let n = [];
                    if (!(null !== (t = e.conversionEvents) && void 0 !== t && t.length)) return [];
                    if (null !== (r = e.conversionEvents) && void 0 !== r && r.length)
                        for (let t of e.conversionEvents) {
                            let {
                                goalId: e,
                                revenue: r,
                                negative: i
                            } = t.data, a = new s({
                                goalId: e,
                                revenue: r,
                                negative: i
                            });
                            a.status = o.TrackingStatus.Sent, n.push(a)
                        }
                    return n
                }
                static _updateFromVisit(e, t) {
                    var r;
                    if (null !== (r = e.conversionEvents) && void 0 !== r && r.length)
                        for (let r of e.conversionEvents) {
                            let {
                                goalId: e
                            } = r.data;
                            if (!t.has(e)) {
                                let r = new s({
                                    goalId: e
                                });
                                r.status = o.TrackingStatus.Sent, t.set(e, r)
                            }
                        }
                }
            }
            t.Conversion = s
        },
        59198: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Cookie = void 0;
            var n = r(2748),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    a(this, "status", void 0), a(this, "cookie", void 0), this.cookie = e, this.status = o.TrackingStatus.Sent
                }
                static fromString(e) {
                    if (!e) throw new n.KameleoonError(n.KameleoonException.CookieParse, "Cookie string can't be empty");
                    return new s(e.split(";").map(e => {
                        let [t, r] = e.trim().split("=");
                        if (!t || !r) throw new n.KameleoonError(n.KameleoonException.CookieParse, "Cookie string is not valid");
                        return {
                            key: t,
                            value: r
                        }
                    }))
                }
                get url() {
                    return ""
                }
                get data() {
                    return {
                        cookie: this.cookie,
                        type: i.KameleoonData.Cookie,
                        status: this.status
                    }
                }
            }
            t.Cookie = s
        },
        19510: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.CustomData = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    a(this, "_status", void 0), a(this, "index", void 0), a(this, "value", void 0), a(this, "isIdentifier", void 0), this.index = e;
                    for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                    this.value = r, this._status = o.TrackingStatus.Unsent, this.isIdentifier = !1
                }
                get url() {
                    if ("number" != typeof this.index) return "";
                    let e = [...new Set(this.value)],
                        t = {};
                    if (e.forEach(e => {
                            t[e] = 1
                        }), !Object.keys(t).length) return "";
                    let r = "";
                    return this.isIdentifier && (r = n.UrlParameter.MappingIdentifier + "true"), n.UrlEventType.CustomData + n.UrlParameter.Index + this.index + n.UrlParameter.ValuesCountMap + encodeURIComponent(JSON.stringify(t)) + n.UrlParameter.Overwrite + "true" + r
                }
                get data() {
                    return {
                        index: this.index,
                        value: this.value,
                        type: i.KameleoonData.CustomData,
                        isIdentifier: this.isIdentifier,
                        status: this.status
                    }
                }
                get status() {
                    return this._isMappingIdentifier ? o.TrackingStatus.Unsent : this._status
                }
                static _fromRaw(e) {
                    let {
                        index: t,
                        value: r,
                        status: n,
                        isIdentifier: i
                    } = e, o = new s(t, ...r);
                    return o.status = n, o._isMappingIdentifier = i, o
                }
                set _isMappingIdentifier(e) {
                    this.isIdentifier = e
                }
                set status(e) {
                    this._status = e
                }
                static _updateFromVisit(e, t) {
                    var r;
                    if (null !== (r = e.customDataEvents) && void 0 !== r && r.length)
                        for (let r = e.customDataEvents.length - 1; 0 <= r; r--) {
                            let {
                                index: n,
                                valuesCountMap: i
                            } = e.customDataEvents[r].data;
                            t.has(n) || t.set(n, new s(n, ...Object.keys(i)))
                        }
                }
            }
            t.CustomData = s
        },
        73186: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DataManager = void 0;
            var n = r(29670),
                i = r(32699),
                o = r(19510),
                a = r(23756),
                s = r(88855),
                u = r(62475),
                l = r(95637),
                c = r(98183),
                d = r(19538),
                f = r(92014),
                p = r(89126),
                g = r(73921),
                v = r(80440),
                h = r(72924);

            function m(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class y {
                constructor(e) {
                    let {
                        dataStorage: t,
                        infoStorage: r,
                        cleanupInterval: n
                    } = e;
                    if (m(this, "dataStorage", void 0), m(this, "infoStorage", void 0), m(this, "dataProcessor", void 0), m(this, "targetingTrees", new Map), m(this, "mappingIdentifierCustomDataIndex", null), m(this, "persistentCustomDataIndexes", new Set), m(this, "localCustomDataIndexes", new Set), m(this, "cleanupIntervalId", null), this.dataStorage = t, this.infoStorage = r, this.dataProcessor = new i.DataProcessor(n), n) try {
                        this.cleanupIntervalId = setInterval(() => {
                            this.cleanupData()
                        }, n)
                    } catch (e) {
                        throw this.cleanupIntervalId && clearInterval(this.cleanupIntervalId), e
                    }
                }
                getUnsentData(e) {
                    let t = this.infoStorage.read();
                    if (!t.ok) return [];
                    let r = t.data,
                        n = this.getVisitorData(e);
                    if (!r.unsentData[e] || !n) return [];
                    let i = r.unsentData[e],
                        o = r.nextVisitTime <= Date.now();
                    return o && (r.nextVisitTime = Date.now() + s.VISIT_DURATION, this.infoStorage.write(r)), this.getDataFromRaw(n, e => {
                        let {
                            status: t,
                            key: r,
                            cdIndex: n
                        } = e;
                        return !!("number" == typeof n && this.persistentCustomDataIndexes.has(n) && o) || i.includes(r) && t === v.TrackingStatus.Unsent
                    })
                }
                getPendingData(e) {
                    let t = this.getVisitorData(e);
                    return t ? this.getDataFromRaw(t, e => {
                        let {
                            status: t
                        } = e;
                        return t === v.TrackingStatus.Pending
                    }) : []
                }
                getDataFromRaw(e, t) {
                    let r = [];
                    for (let [n, i] of Object.entries(e))
                        if (i) switch (n) {
                            case a.KameleoonData.CustomData:
                                for (let e of Object.values(i)) {
                                    if (!e) continue;
                                    let {
                                        status: i,
                                        index: a
                                    } = e;
                                    if (t({
                                            status: i,
                                            key: n,
                                            cdIndex: a
                                        })) {
                                        let t = o.CustomData._fromRaw(e);
                                        r.push(t)
                                    }
                                }
                                break;
                            case a.KameleoonData.Conversion:
                                for (let e of Object.values(i))
                                    if (e && t({
                                            status: e.status,
                                            key: n
                                        })) {
                                        let t = c.Conversion._fromRaw(e);
                                        r.push(t)
                                    }
                                break;
                            case a.KameleoonData.PageView:
                                for (let e of Object.values(i))
                                    if (t({
                                            status: e.status,
                                            key: n
                                        })) {
                                        let t = d.PageView._fromRaw(e);
                                        r.push(t)
                                    }
                                break;
                            case a.KameleoonData.GeolocationData:
                                if (!i) continue;
                                if (t({
                                        status: i.status,
                                        key: n
                                    })) {
                                    let e = g.GeolocationData._fromRaw(i);
                                    r.push(e)
                                }
                                break;
                            case a.KameleoonData.Browser:
                                if (t({
                                        status: i.status,
                                        key: n
                                    })) {
                                    let e = f.Browser._fromRaw(i);
                                    r.push(e)
                                }
                                break;
                            case a.KameleoonData.Device:
                                if (t({
                                        status: i.status,
                                        key: n
                                    })) {
                                    let e = p.Device._fromRaw(i);
                                    r.push(e)
                                }
                                break;
                            case a.KameleoonData.OperatingSystem:
                                if (t({
                                        status: i.status,
                                        key: n
                                    })) {
                                    let e = h.OperatingSystem._fromRaw(i);
                                    r.push(e)
                                }
                        }
                    return r
                }
                storeTrackedData(e) {
                    this.storeData(e);
                    let t = this.infoStorage.read();
                    if (t.ok) {
                        let r = t.data.unsentData;
                        for (let [t, n] of Object.entries(e)) {
                            if (!r[t]) return;
                            let e = new Set(r[t]);
                            n.forEach(t => {
                                let {
                                    data: r
                                } = t;
                                e.has(r.type) && e.delete(r.type)
                            }), n.some(e => {
                                let {
                                    data: t
                                } = e;
                                if (t.type !== a.KameleoonData.CustomData) return !1;
                                let {
                                    index: r
                                } = t;
                                return this.persistentCustomDataIndexes.has(r) || this.mappingIdentifierCustomDataIndex === r
                            }) && e.add(a.KameleoonData.CustomData), r[t] = Array.from(e), r[t].length || delete r[t]
                        }
                        this.infoStorage.write(t.data)
                    }
                }
                storeData(e) {
                    let t = this.dataStorage.read(),
                        r = this.infoStorage.read();
                    if (!t.ok) return t;
                    if (!r.ok) return r;
                    let n = t.data,
                        i = r.data;
                    if ("string" == typeof e) {
                        for (var o = arguments.length, a = Array(1 < o ? o - 1 : 0), s = 1; s < o; s++) a[s - 1] = arguments[s];
                        this.mutUpdateTargetingData({
                            infoData: i,
                            targetingData: n,
                            visitorCode: e,
                            kameleoonData: a
                        })
                    } else
                        for (let [t, r] of Object.entries(e)) this.mutUpdateTargetingData({
                            infoData: i,
                            targetingData: n,
                            visitorCode: t,
                            kameleoonData: r
                        });
                    return this.cleanupData(), this.infoStorage.write(r.data), this.dataStorage.write(n)
                }
                getTree(e) {
                    if (this.targetingTrees.has(e.id)) return this.targetingTrees.get(e.id);
                    let t = new n.Tree(e);
                    return this.targetingTrees.set(e.id, t), t
                }
                clearTrees() {
                    this.targetingTrees.clear()
                }
                isPersistentCustomData(e) {
                    return !!this.persistentCustomDataIndexes.size && !!l.Utilities.isCustomData(e) && this.persistentCustomDataIndexes.has(e.data.index)
                }
                isUniqueIdentifier(e) {
                    let t = this.getVisitorData(e),
                        r = null == t ? void 0 : t[a.KameleoonData.UniqueIdentifier];
                    return (null == r ? void 0 : r.value) ? ? !1
                }
                getVisitorIdentifier(e) {
                    let t = this.getVisitorData(e);
                    if (!t) return e;
                    let r = t[a.KameleoonData.CustomData];
                    if (!r || null === this.mappingIdentifierCustomDataIndex) return e;
                    let n = r[this.mappingIdentifierCustomDataIndex];
                    return n && n.isIdentifier ? n.value[0] : e
                }
                getVisitorData(e) {
                    this.cleanupData();
                    let t = this.dataStorage.read();
                    if (t.ok) {
                        let {
                            visitorReference: r,
                            data: n
                        } = this.dataProcessor.dereferenceData(t.data, e);
                        return n[r]
                    }
                }
                getVisitorStoredDataTypes(e) {
                    let t = this.getVisitorData(e);
                    return t ? new Set(Object.keys(t)) : new Set
                }
                getLinkedVisitor(e) {
                    let t = this.dataStorage.read();
                    if (!t.ok) return null;
                    if ("string" == typeof t.data[e]) return t.data[e];
                    if (null === this.mappingIdentifierCustomDataIndex) return null;
                    let r = t.data[e];
                    if (!r) return null;
                    let n = r[a.KameleoonData.CustomData];
                    return n && n[this.mappingIdentifierCustomDataIndex] ? n[this.mappingIdentifierCustomDataIndex].value[0] : null
                }
                mutUpdateTargetingData(e) {
                    let {
                        infoData: t,
                        visitorCode: r,
                        kameleoonData: n,
                        targetingData: i
                    } = e;
                    for (let e of n) {
                        e.data.type === a.KameleoonData.CustomData && this.processCustomData({
                            customData: e,
                            mutData: i,
                            visitorCode: r
                        });
                        let n = this.dataProcessor.mutUpdateData({
                                visitorCode: r,
                                mutData: i,
                                dataItem: e
                            }),
                            o = t.nextDataCleanup;
                        (!o || o && n < o) && (t.nextDataCleanup = n), e.data.status === v.TrackingStatus.Unsent && this.dataProcessor.mutAddUnsentData({
                            mutData: t,
                            visitorCode: r,
                            dataType: e.data.type
                        })
                    }
                }
                cleanupData() {
                    let e = this.dataStorage.read(),
                        t = this.infoStorage.read();
                    if (!e.ok || !t.ok) return;
                    let r = e.data,
                        n = t.data,
                        i = n.nextDataCleanup;
                    if (i && i < Date.now()) {
                        let e = this.dataProcessor.mutCleanupData(r);
                        n.nextDataCleanup = e || void 0, this.infoStorage.write(n), this.dataStorage.write(r)
                    }
                }
                processCustomData(e) {
                    let {
                        mutData: t,
                        customData: r,
                        visitorCode: n
                    } = e, {
                        data: i
                    } = r, o = !!(i.value.length && i.value[0].length);
                    this.mappingIdentifierCustomDataIndex === i.index && o && (r._isMappingIdentifier = !0, n !== i.value[0] && this.dataProcessor.createReference({
                        mutData: t,
                        visitorCode: n,
                        linkedVisitor: i.value[0]
                    })), this.localCustomDataIndexes.has(i.index) && (r.status = v.TrackingStatus.Sent)
                }
                get unsentDataVisitors() {
                    let e = this.infoStorage.read();
                    return e.ok ? Object.keys(e.data.unsentData) : []
                }
                get identifierCustomDataIndex() {
                    return this.mappingIdentifierCustomDataIndex
                }
                get trees() {
                    return this.targetingTrees
                }
                get storedCustomDataIndexes() {
                    let e = this.dataStorage.read();
                    if (!e.ok) return new Set;
                    let t = e.data;
                    if (!(a.KameleoonData.CustomData in t)) return new Set;
                    let r = new Set;
                    for (let e in Object.keys(t[a.KameleoonData.CustomData])) r.add(+e);
                    return r
                }
                set customDataIndexes(e) {
                    var t;
                    let [r, n] = [
                        [],
                        []
                    ];
                    e.forEach(e => {
                        e.localOnly && r.push(e.index), e.scope === u.CustomDataScope.Visitor && n.push(e.index)
                    }), this.mappingIdentifierCustomDataIndex = (null === (t = e.find(e => e.isMappingIdentifier)) || void 0 === t ? void 0 : t.index) || null, this.localCustomDataIndexes = new Set(r), this.persistentCustomDataIndexes = new Set(n)
                }
            }
            t.DataManager = y
        },
        32699: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DataProcessor = void 0;
            var n = r(95637),
                i = r(23756);

            function o(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function a(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? o(Object(t), !0).forEach(function(r) {
                    s(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor() {
                    let e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : null;
                    s(this, "cleanupInterval", void 0), this.cleanupInterval = e
                }
                mutUpdateData(e) {
                    let {
                        visitorCode: t,
                        mutData: r,
                        dataItem: n
                    } = e, {
                        visitorReference: o,
                        data: a
                    } = this.dereferenceData(r, t), s = this.cleanupInterval ? Date.now() + this.cleanupInterval : 0;
                    switch (n.data.type) {
                        case i.KameleoonData.CustomData:
                            this.updateCustomData({
                                expirationTime: s,
                                customData: n,
                                visitorCode: o,
                                mutData: a
                            });
                            break;
                        case i.KameleoonData.PageView:
                            this.updatePageView({
                                expirationTime: s,
                                pageView: n,
                                visitorCode: o,
                                mutData: a
                            });
                            break;
                        case i.KameleoonData.Conversion:
                            this.updateConversion({
                                expirationTime: s,
                                conversion: n,
                                visitorCode: o,
                                mutData: a
                            });
                            break;
                        case i.KameleoonData.VisitsData:
                            this.updateVisitsData({
                                expirationTime: s,
                                visitsData: n,
                                visitorCode: o,
                                mutData: a
                            });
                            break;
                        default:
                            this.updateCommonData({
                                expirationTime: s,
                                commonData: n,
                                visitorCode: o,
                                mutData: a
                            })
                    }
                    return s
                }
                mutCleanupData(e) {
                    if (!this.cleanupInterval) return null;
                    let t = 0;
                    for (let [r, n] of Object.entries(e)) {
                        if ("string" == typeof n) {
                            this.removeReference({
                                mutData: e,
                                visitorCode: r,
                                linkedVisitor: n
                            });
                            continue
                        }
                        let o = 0;
                        for (let e of Object.keys(n)) {
                            let t;
                            switch (e) {
                                case i.KameleoonData.CustomData:
                                case i.KameleoonData.PageView:
                                case i.KameleoonData.Conversion:
                                    t = this.deleteNestedExpiredField(n, e);
                                    break;
                                default:
                                    t = this.deleteExpiredField(n, e)
                            }(!o || t && t < o) && (o = t)
                        }
                        Object.keys(e[r]).length ? (!t || o && o < t) && (t = o) : delete e[r]
                    }
                    return t
                }
                mutAddUnsentData(e) {
                    let {
                        mutData: t,
                        visitorCode: r,
                        dataType: n
                    } = e, i = t.unsentData[r];
                    if (i && i.length) {
                        let e = new Set([...i]);
                        e.add(n), t.unsentData[r] = Array.from(e)
                    } else t.unsentData[r] = [n]
                }
                createReference(e) {
                    let {
                        mutData: t,
                        visitorCode: r,
                        linkedVisitor: n
                    } = e;
                    t[n] = r
                }
                removeReference(e) {
                    let {
                        mutData: t,
                        visitorCode: r,
                        linkedVisitor: n
                    } = e;
                    t[n] || delete t[r]
                }
                updatePageView(e) {
                    let {
                        visitorCode: t,
                        mutData: r,
                        pageView: n,
                        expirationTime: o
                    } = e, {
                        data: a
                    } = n, s = r[t] && i.KameleoonData.PageView in r[t] && a.urlAddress in r[t][i.KameleoonData.PageView], u = {
                        expirationTime: o,
                        visitorCode: t,
                        data: r,
                        key: i.KameleoonData.PageView,
                        nestedKey: a.urlAddress,
                        value: a
                    };
                    if (s) {
                        for (let e of r[t][i.KameleoonData.PageView][a.urlAddress].timestamps) {
                            let {
                                time: t
                            } = e;
                            if (a.timestamps.some(e => {
                                    let {
                                        time: r
                                    } = e;
                                    return r === t
                                })) continue;
                            let r = a.timestamps.findIndex(e => {
                                let {
                                    time: r
                                } = e;
                                return r >= t
                            }); - 1 === r ? a.timestamps.push(e) : a.timestamps.splice(r, 0, e)
                        }
                        this.updateNestedField(u)
                    } else this.createNestedField(u)
                }
                updateCustomData(e) {
                    let {
                        visitorCode: t,
                        customData: r,
                        mutData: n,
                        expirationTime: o
                    } = e, {
                        data: a
                    } = r, s = n[t] && i.KameleoonData.CustomData in n[t], u = {
                        expirationTime: o,
                        visitorCode: t,
                        data: n,
                        key: i.KameleoonData.CustomData,
                        nestedKey: a.index.toString(),
                        value: a
                    };
                    s ? this.updateNestedField(u) : this.createNestedField(u)
                }
                updateConversion(e) {
                    let {
                        conversion: t,
                        mutData: r,
                        visitorCode: n,
                        expirationTime: o
                    } = e, {
                        data: a
                    } = t, s = r[n] && i.KameleoonData.Conversion in r[n], u = {
                        expirationTime: o,
                        visitorCode: n,
                        data: r,
                        key: i.KameleoonData.Conversion,
                        nestedKey: a.id.toString(),
                        value: a
                    };
                    s ? this.updateNestedField(u) : this.createNestedField(u)
                }
                updateVisitsData(e) {
                    let {
                        visitorCode: t,
                        mutData: r,
                        visitsData: o,
                        expirationTime: s
                    } = e, {
                        data: u
                    } = o, l = r[t] && i.KameleoonData.VisitsData in r[t], c = {
                        expirationTime: s,
                        data: r,
                        key: i.KameleoonData.VisitsData,
                        value: u,
                        visitorCode: t
                    };
                    l ? (r[t][i.KameleoonData.VisitsData].visits.forEach(e => {
                        n.Utilities.insertInOrderedListMutably({
                            list: u.visits,
                            element: e,
                            order: n.Order.Ascending
                        })
                    }), this.updateField(a(a({}, c), {}, {
                        value: a(a({}, u), {}, {
                            visits: u.visits
                        })
                    }))) : this.createField(c)
                }
                updateCommonData(e) {
                    let {
                        visitorCode: t,
                        mutData: r,
                        commonData: n,
                        expirationTime: i
                    } = e, {
                        data: o
                    } = n, a = r[t] && o.type in r[t], s = {
                        expirationTime: i,
                        data: r,
                        key: o.type,
                        visitorCode: t,
                        value: o
                    };
                    a ? this.updateField(s) : this.createField(s)
                }
                dereferenceData(e, t) {
                    return "string" == typeof e[t] ? {
                        visitorReference: e[t],
                        data: e
                    } : {
                        visitorReference: t,
                        data: e
                    }
                }
                deleteExpiredField(e, t) {
                    return e ? e[t].expirationTime < Date.now() ? (delete e[t], 0) : e[t].expirationTime : 0
                }
                deleteNestedExpiredField(e, t) {
                    let r;
                    if (!e[t]) return 0;
                    let n = e[t];
                    for (let [e, t] of Object.entries(n)) t && (t.expirationTime < Date.now() ? delete n[e] : (!r || t.expirationTime < r) && (r = t.expirationTime));
                    return Object.keys(n).length || delete e[t], r
                }
                updateField(e) {
                    let {
                        key: t,
                        value: r,
                        data: n,
                        visitorCode: i,
                        expirationTime: o
                    } = e;
                    n[i][t] = a(a({}, r), {}, {
                        expirationTime: o
                    })
                }
                createField(e) {
                    let {
                        key: t,
                        value: r,
                        data: n,
                        visitorCode: i,
                        expirationTime: o
                    } = e;
                    n[i] = a(a({}, n[i]), {}, {
                        [t]: a(a({}, r), {}, {
                            expirationTime: o
                        })
                    })
                }
                updateNestedField(e) {
                    let {
                        key: t,
                        nestedKey: r,
                        value: n,
                        data: i,
                        visitorCode: o,
                        expirationTime: s
                    } = e;
                    i[o][t][r] = a(a({}, n), {}, {
                        expirationTime: s
                    })
                }
                createNestedField(e) {
                    var t;
                    let {
                        key: r,
                        nestedKey: n,
                        value: i,
                        data: o,
                        visitorCode: s,
                        expirationTime: u
                    } = e;
                    o[s] = null !== (t = o[s]) && void 0 !== t && t[r] ? a(a({}, o[s]), {}, {
                        [r]: a(a({}, o[s][r]), {}, {
                            [n]: a(a({}, i), {}, {
                                expirationTime: u
                            })
                        })
                    }) : a(a({}, o[s]), {}, {
                        [r]: {
                            [n]: a(a({}, i), {}, {
                                expirationTime: u
                            })
                        }
                    })
                }
            }
            t.DataProcessor = u
        },
        89126: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Device = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    a(this, "status", void 0), a(this, "device", void 0), this.device = e, this.status = o.TrackingStatus.Unsent
                }
                get url() {
                    return this.device ? n.UrlEventType.StaticData + n.UrlParameter.DeviceType + this.device : ""
                }
                get data() {
                    return {
                        device: this.device,
                        type: i.KameleoonData.Device,
                        status: this.status
                    }
                }
                static _fromRaw(e) {
                    let {
                        device: t,
                        status: r
                    } = e, n = new s(t);
                    return n.status = r, n
                }
                static _fromVisit(e) {
                    var t;
                    return null !== (t = e.staticDataEvent) && void 0 !== t && t.data.deviceType ? new s(e.staticDataEvent.data.deviceType) : void 0
                }
            }
            t.Device = s
        },
        73921: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.GeolocationData = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        country: t,
                        region: r,
                        city: n,
                        postalCode: i,
                        coordinates: s
                    } = e;
                    a(this, "status", void 0), a(this, "country", void 0), a(this, "region", void 0), a(this, "city", void 0), a(this, "postalCode", void 0), a(this, "coordinates", void 0), this.country = t, this.region = r, this.city = n, this.postalCode = i, this.coordinates = s, this.status = o.TrackingStatus.Unsent
                }
                get url() {
                    let e = this.region ? n.UrlParameter.Region + encodeURIComponent(this.region) : "",
                        t = this.city ? n.UrlParameter.City + encodeURIComponent(this.city) : "",
                        r = this.postalCode ? n.UrlParameter.PostalCode + encodeURIComponent(this.postalCode) : "",
                        i = this.coordinates ? n.UrlParameter.Latitude + this.coordinates[0] + n.UrlParameter.Longitude + this.coordinates[1] : "";
                    return n.UrlEventType.Geolocation + n.UrlParameter.Country + encodeURIComponent(this.country) + e + t + r + i
                }
                get data() {
                    return {
                        type: i.KameleoonData.GeolocationData,
                        country: this.country,
                        region: this.region,
                        city: this.city,
                        postalCode: this.postalCode,
                        coordinates: this.coordinates,
                        status: this.status
                    }
                }
                static _fromRaw(e) {
                    let {
                        country: t,
                        region: r,
                        city: n,
                        postalCode: i,
                        coordinates: o,
                        status: a
                    } = e, u = new s({
                        country: t,
                        region: r,
                        city: n,
                        postalCode: i,
                        coordinates: o
                    });
                    return u.status = a, u
                }
                static _fromVisit(e) {
                    var t;
                    let r;
                    if (!(null !== (t = e.geolocationEvents) && void 0 !== t && t.length)) return;
                    for (let t of e.geolocationEvents) {
                        let {
                            data: e
                        } = t;
                        e.country && (r = e)
                    }
                    let {
                        country: n,
                        region: i,
                        city: o
                    } = r || {};
                    if (n) return new s(i && o ? {
                        country: n,
                        region: i,
                        city: o
                    } : i ? {
                        country: n,
                        region: i
                    } : {
                        country: n
                    })
                }
            }
            t.GeolocationData = s
        },
        54937: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.constructTypeMap = function(e) {
                return Object.fromEntries(Object.entries(e).map(e => {
                    let [t, r] = e;
                    return [r, t]
                }))
            }
        },
        85550: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ApplicationVersion", {
                enumerable: !0,
                get: function() {
                    return p.ApplicationVersion
                }
            }), Object.defineProperty(t, "ApplicationVersionDataType", {
                enumerable: !0,
                get: function() {
                    return h.ApplicationVersionDataType
                }
            }), Object.defineProperty(t, "Browser", {
                enumerable: !0,
                get: function() {
                    return o.Browser
                }
            }), Object.defineProperty(t, "BrowserDataType", {
                enumerable: !0,
                get: function() {
                    return h.BrowserDataType
                }
            }), Object.defineProperty(t, "BrowserIndexMap", {
                enumerable: !0,
                get: function() {
                    return h.BrowserIndexMap
                }
            }), Object.defineProperty(t, "BrowserType", {
                enumerable: !0,
                get: function() {
                    return h.BrowserType
                }
            }), Object.defineProperty(t, "Conversion", {
                enumerable: !0,
                get: function() {
                    return l.Conversion
                }
            }), Object.defineProperty(t, "ConversionDataType", {
                enumerable: !0,
                get: function() {
                    return h.ConversionDataType
                }
            }), Object.defineProperty(t, "ConversionParametersType", {
                enumerable: !0,
                get: function() {
                    return h.ConversionParametersType
                }
            }), Object.defineProperty(t, "Cookie", {
                enumerable: !0,
                get: function() {
                    return i.Cookie
                }
            }), Object.defineProperty(t, "CookieType", {
                enumerable: !0,
                get: function() {
                    return h.CookieType
                }
            }), Object.defineProperty(t, "CustomData", {
                enumerable: !0,
                get: function() {
                    return u.CustomData
                }
            }), Object.defineProperty(t, "CustomDataType", {
                enumerable: !0,
                get: function() {
                    return h.CustomDataType
                }
            }), Object.defineProperty(t, "DataManager", {
                enumerable: !0,
                get: function() {
                    return m.DataManager
                }
            }), Object.defineProperty(t, "Device", {
                enumerable: !0,
                get: function() {
                    return n.Device
                }
            }), Object.defineProperty(t, "DeviceDataType", {
                enumerable: !0,
                get: function() {
                    return h.DeviceDataType
                }
            }), Object.defineProperty(t, "DeviceType", {
                enumerable: !0,
                get: function() {
                    return h.DeviceType
                }
            }), Object.defineProperty(t, "GeolocationData", {
                enumerable: !0,
                get: function() {
                    return c.GeolocationData
                }
            }), Object.defineProperty(t, "GeolocationInfoType", {
                enumerable: !0,
                get: function() {
                    return h.GeolocationInfoType
                }
            }), Object.defineProperty(t, "IdentifierDataType", {
                enumerable: !0,
                get: function() {
                    return h.IdentifierDataType
                }
            }), Object.defineProperty(t, "KameleoonConversionScore", {
                enumerable: !0,
                get: function() {
                    return v.KameleoonConversionScore
                }
            }), Object.defineProperty(t, "KameleoonData", {
                enumerable: !0,
                get: function() {
                    return h.KameleoonData
                }
            }), Object.defineProperty(t, "KameleoonDataItemType", {
                enumerable: !0,
                get: function() {
                    return h.KameleoonDataItemType
                }
            }), Object.defineProperty(t, "KameleoonDataType", {
                enumerable: !0,
                get: function() {
                    return h.KameleoonDataType
                }
            }), Object.defineProperty(t, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return d.OperatingSystem
                }
            }), Object.defineProperty(t, "OperatingSystemType", {
                enumerable: !0,
                get: function() {
                    return h.OperatingSystemType
                }
            }), Object.defineProperty(t, "PageView", {
                enumerable: !0,
                get: function() {
                    return a.PageView
                }
            }), Object.defineProperty(t, "PageViewDataType", {
                enumerable: !0,
                get: function() {
                    return h.PageViewDataType
                }
            }), Object.defineProperty(t, "PageViewParametersType", {
                enumerable: !0,
                get: function() {
                    return h.PageViewParametersType
                }
            }), Object.defineProperty(t, "UniqueIdentifier", {
                enumerable: !0,
                get: function() {
                    return f.UniqueIdentifier
                }
            }), Object.defineProperty(t, "UserAgent", {
                enumerable: !0,
                get: function() {
                    return s.UserAgent
                }
            }), Object.defineProperty(t, "UserAgentDataType", {
                enumerable: !0,
                get: function() {
                    return h.UserAgentDataType
                }
            }), Object.defineProperty(t, "VisitsData", {
                enumerable: !0,
                get: function() {
                    return g.VisitsData
                }
            }), Object.defineProperty(t, "VisitsDataType", {
                enumerable: !0,
                get: function() {
                    return h.VisitsDataType
                }
            });
            var n = r(89126),
                i = r(59198),
                o = r(92014),
                a = r(19538),
                s = r(81657),
                u = r(19510),
                l = r(98183),
                c = r(73921),
                d = r(72924),
                f = r(47455),
                p = r(12507),
                g = r(88187),
                v = r(89523),
                h = r(23756),
                m = r(73186)
        },
        89523: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonConversionScore = void 0;
            var n = r(23756),
                i = r(80440);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    o(this, "status", void 0), o(this, "kcs", void 0), this.kcs = e, this.status = i.TrackingStatus.Sent
                }
                get url() {
                    return ""
                }
                get data() {
                    return {
                        kcs: this.kcs,
                        type: n.KameleoonData.KameleoonConversionScore,
                        status: this.status
                    }
                }
            }
            t.KameleoonConversionScore = a
        },
        72924: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.OperatingSystem = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    a(this, "operatingSystem", void 0), a(this, "status", void 0), this.operatingSystem = e, this.status = o.TrackingStatus.Unsent
                }
                get url() {
                    return this.operatingSystem ? n.UrlEventType.StaticData + n.UrlParameter.Os + this.operatingSystem + n.UrlParameter.OsIndex + i.OperatingSystemIndexMap[this.operatingSystem] : ""
                }
                get data() {
                    return {
                        operatingSystem: this.operatingSystem,
                        type: i.KameleoonData.OperatingSystem,
                        status: this.status
                    }
                }
                static _fromRaw(e) {
                    let {
                        operatingSystem: t,
                        status: r
                    } = e, n = new s(t);
                    return n.status = r, n
                }
                static _fromVisit(e) {
                    if (e.staticDataEvent) {
                        let {
                            os: t,
                            osIndex: r
                        } = e.staticDataEvent.data;
                        if (t || "number" == typeof r) return new s(t ? ? i.OperatingSystemTypeMap[r])
                    }
                }
            }
            t.OperatingSystem = s
        },
        19538: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.PageView = void 0;
            var n = r(95949),
                i = r(23756),
                o = r(80440);

            function a(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function s(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? a(Object(t), !0).forEach(function(r) {
                    u(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : a(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor(e) {
                    let {
                        urlAddress: t,
                        title: r,
                        referrers: n
                    } = e;
                    u(this, "timestamps", void 0), u(this, "urlAddress", void 0), u(this, "title", void 0), u(this, "nonce", void 0), u(this, "referrers", void 0), this.urlAddress = t, this.title = r, this.referrers = n, this.timestamps = [{
                        time: Date.now(),
                        status: o.TrackingStatus.Unsent
                    }]
                }
                get url() {
                    var e;
                    if (!this.urlAddress) return "";
                    let t = this.title ? n.UrlParameter.Title + encodeURIComponent(this.title) : "",
                        r = null !== (e = this.referrers) && void 0 !== e && e.length ? n.UrlParameter.ReferrersIndices + JSON.stringify(this.referrers) : "";
                    return n.UrlEventType.Page + n.UrlParameter.Href + encodeURIComponent(this.urlAddress) + t + r
                }
                get status() {
                    let {
                        [o.TrackingStatus.Sent]: e, [o.TrackingStatus.Unsent]: t, [o.TrackingStatus.Pending]: r
                    } = this.timestamps.reduce((e, t) => {
                        let {
                            status: r
                        } = t;
                        return e[r] = !0, e
                    }, {
                        [o.TrackingStatus.Sent]: !1,
                        [o.TrackingStatus.Unsent]: !1,
                        [o.TrackingStatus.Pending]: !1
                    });
                    return !e || t || r ? r && !t ? o.TrackingStatus.Pending : o.TrackingStatus.Unsent : o.TrackingStatus.Sent
                }
                set status(e) {
                    this.timestamps = this.timestamps.map(t => s(s({}, t), {}, {
                        status: e
                    }))
                }
                set _nonce(e) {
                    this.nonce = e
                }
                get data() {
                    return {
                        urlAddress: this.urlAddress,
                        title: this.title,
                        referrers: this.referrers,
                        type: i.KameleoonData.PageView,
                        timestamps: this.timestamps,
                        status: this.status,
                        nonce: this.nonce
                    }
                }
                static _fromRaw(e) {
                    let {
                        urlAddress: t,
                        title: r,
                        referrers: n,
                        timestamps: i,
                        nonce: o
                    } = e, a = new l({
                        urlAddress: t,
                        title: r,
                        referrers: n
                    });
                    return a.timestamps = i, o && (a._nonce = o), a
                }
                static _updateFromVisit(e, t) {
                    let r = e.pageEvents;
                    if (r)
                        for (let e of r) {
                            let r, n = [],
                                {
                                    time: i
                                } = e,
                                {
                                    href: a,
                                    title: s,
                                    referrersIndices: u
                                } = e.data;
                            if ("number" == typeof u[0] && (n = u), t.has(a)) {
                                let e = t.get(a).timestamps;
                                (r = new l({
                                    urlAddress: a,
                                    title: s,
                                    referrers: n
                                })).timestamps = [...e, {
                                    time: i,
                                    status: o.TrackingStatus.Sent
                                }]
                            } else(r = new l({
                                urlAddress: a,
                                title: s,
                                referrers: n
                            })).timestamps = [{
                                time: i,
                                status: o.TrackingStatus.Sent
                            }];
                            t.set(a, r)
                        }
                }
            }
            t.PageView = l
        },
        23756: function(e, t, r) {
            "use strict";
            var n, i, o, a, s = r(54937);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.OperatingSystemTypeMap = t.OperatingSystemType = t.OperatingSystemIndexMap = t.KameleoonData = t.DeviceType = t.BrowserTypeMap = t.BrowserType = t.BrowserIndexMap = void 0, t.KameleoonData = ((n = {}).UniqueIdentifier = "uniqueIdentifier", n.CustomData = "customData", n.PageView = "pageView", n.GeolocationData = "geolocation", n.Browser = "browser", n.Conversion = "conversion", n.Cookie = "cookie", n.Device = "device", n.OperatingSystem = "operatingSystem", n.UserAgent = "userAgent", n.ApplicationVersion = "applicationVersion", n.VisitsData = "visitsData", n.KameleoonConversionScore = "kameleoonConversionScore", n), t.DeviceType = ((i = {}).Phone = "PHONE", i.Tablet = "TABLET", i.Desktop = "DESKTOP", i);
            let u = t.OperatingSystemType = ((o = {}).WindowsPhone = "WINDOWS_PHONE", o.Windows = "WINDOWS", o.Android = "ANDROID", o.Linux = "LINUX", o.Mac = "MAC", o.IOS = "IOS", o),
                l = t.BrowserType = ((a = {}).Chrome = "CHROME", a.InternetExplorer = "IE", a.Firefox = "FIREFOX", a.Safari = "SAFARI", a.Opera = "OPERA", a.Other = "OTHER", a),
                c = t.OperatingSystemIndexMap = {
                    [u.Windows]: 0,
                    [u.Mac]: 1,
                    [u.IOS]: 2,
                    [u.Linux]: 3,
                    [u.Android]: 4,
                    [u.WindowsPhone]: 5
                },
                d = (t.OperatingSystemTypeMap = (0, s.constructTypeMap)(c), t.BrowserIndexMap = {
                    [l.Chrome]: 0,
                    [l.InternetExplorer]: 1,
                    [l.Firefox]: 2,
                    [l.Safari]: 3,
                    [l.Opera]: 4,
                    [l.Other]: 5
                });
            t.BrowserTypeMap = (0, s.constructTypeMap)(d)
        },
        47455: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.UniqueIdentifier = void 0;
            var n = r(80440),
                i = r(23756);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    o(this, "status", void 0), o(this, "_value", void 0), this._value = e, this.status = n.TrackingStatus.Sent
                }
                get url() {
                    return ""
                }
                get data() {
                    return {
                        value: this._value,
                        type: i.KameleoonData.UniqueIdentifier,
                        status: n.TrackingStatus.Sent
                    }
                }
                static _fromRaw(e) {
                    return new a(e.value)
                }
            }
            t.UniqueIdentifier = a
        },
        81657: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.UserAgent = void 0;
            var n = r(23756),
                i = r(80440);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    o(this, "status", void 0), o(this, "value", void 0), this.value = e, this.status = i.TrackingStatus.Sent
                }
                get url() {
                    return ""
                }
                get data() {
                    return {
                        value: this.value,
                        type: n.KameleoonData.UserAgent,
                        status: this.status
                    }
                }
            }
            t.UserAgent = a
        },
        69902: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VisitProcessor = void 0;
            var n = r(19538),
                i = r(23756),
                o = r(19510),
                a = r(98183),
                s = r(92014),
                u = r(89126),
                l = r(72924),
                c = r(73921),
                d = r(88187),
                f = r(89523),
                p = r(80440);

            function g(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class v {
                constructor(e) {
                    let {
                        filters: t,
                        dataManager: r,
                        visitorCode: n
                    } = e;
                    g(this, "visitsData", new d.VisitsData([])), g(this, "visitorData", []), g(this, "storageVisitorData", []), g(this, "experimentData", {}), g(this, "filters", void 0), g(this, "visitorDataTypes", void 0), g(this, "dataManager", void 0), g(this, "singleDataTypes", {
                        [i.KameleoonData.Device]: null,
                        [i.KameleoonData.Browser]: null,
                        [i.KameleoonData.GeolocationData]: null,
                        [i.KameleoonData.OperatingSystem]: null,
                        [i.KameleoonData.KameleoonConversionScore]: null
                    }), g(this, "multipleDataTypes", {
                        [i.KameleoonData.CustomData]: new Map,
                        [i.KameleoonData.PageView]: new Map,
                        [i.KameleoonData.Conversion]: new Map
                    }), this.filters = t, this.dataManager = r, this.visitorDataTypes = r.getVisitorStoredDataTypes(n)
                }
                get data() {
                    return {
                        visitorData: this.visitorData,
                        storageVisitorData: this.storageVisitorData,
                        visitsData: this.visitsData,
                        experimentData: this.experimentData
                    }
                }
                processVisit(e) {
                    this.processBrowser(e), this.processDevice(e), this.processOperatingSystem(e), this.processGeolocationData(e), this.processCustomData(e), this.processConversion(e), this.processPageView(e), this.processExperiments(e), this.processVisitsData(e)
                }
                processMultipleDataTypes() {
                    for (let [e, t] of Object.entries(this.multipleDataTypes))
                        if (t.size) switch (e) {
                            case i.KameleoonData.PageView:
                                this.visitorData.push(...t.values()), this.storageVisitorData.push(...t.values());
                                break;
                            case i.KameleoonData.Conversion:
                                this.storageVisitorData.push(...t.values());
                                break;
                            case i.KameleoonData.CustomData:
                                t.forEach(e => {
                                    this.visitorData.push(e), this.dataManager.storedCustomDataIndexes.has(e.data.index) || this.storageVisitorData.push(e)
                                })
                        }
                }
                processKcs(e) {
                    if (this.filters.kcs && e) {
                        let t = new f.KameleoonConversionScore(e);
                        this.storageVisitorData.push(t)
                    }
                }
                processBrowser(e) {
                    if (this.filters.browser && !this.singleDataTypes[i.KameleoonData.Browser]) {
                        let t = s.Browser._fromVisit(e);
                        t && (this.visitorDataTypes.has(i.KameleoonData.Browser) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[i.KameleoonData.Browser] = t)
                    }
                }
                processDevice(e) {
                    if (this.filters.device && !this.singleDataTypes[i.KameleoonData.Device]) {
                        let t = u.Device._fromVisit(e);
                        t && (this.visitorDataTypes.has(i.KameleoonData.Device) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[i.KameleoonData.Device] = t)
                    }
                }
                processOperatingSystem(e) {
                    if (this.filters.operatingSystem && !this.singleDataTypes[i.KameleoonData.OperatingSystem]) {
                        let t = l.OperatingSystem._fromVisit(e);
                        t && (this.visitorDataTypes.has(i.KameleoonData.OperatingSystem) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[i.KameleoonData.OperatingSystem] = t)
                    }
                }
                processGeolocationData(e) {
                    if (this.filters.geolocation && !this.singleDataTypes[i.KameleoonData.GeolocationData]) {
                        let t = c.GeolocationData._fromVisit(e);
                        t && (this.visitorDataTypes.has(i.KameleoonData.GeolocationData) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[i.KameleoonData.GeolocationData] = t)
                    }
                }
                processCustomData(e) {
                    this.filters.customData && o.CustomData._updateFromVisit(e, this.multipleDataTypes[i.KameleoonData.CustomData])
                }
                processConversion(e) {
                    if (this.filters.conversions) {
                        a.Conversion._updateFromVisit(e, this.multipleDataTypes[i.KameleoonData.Conversion]);
                        let t = a.Conversion._listFromVisit(e);
                        t.length && this.visitorData.push(...t)
                    }
                }
                processPageView(e) {
                    this.filters.pageViews && n.PageView._updateFromVisit(e, this.multipleDataTypes[i.KameleoonData.PageView])
                }
                processExperiments(e) {
                    if (this.filters.experiments && e.experimentEvents)
                        for (let t of e.experimentEvents) {
                            let {
                                id: e,
                                variationId: r
                            } = t.data;
                            this.experimentData[e] = {
                                variationId: r,
                                isTargetedRule: !1,
                                status: p.TrackingStatus.Unsent
                            }
                        }
                }
                processVisitsData(e) {
                    this.visitsData.timestamp = e.timeStarted
                }
            }
            t.VisitProcessor = v
        },
        88187: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VisitsData = void 0;
            var n = r(95637),
                i = r(42593),
                o = r(23756),
                a = r(80440);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    s(this, "visits", void 0), s(this, "status", a.TrackingStatus.Sent), this.visits = e
                }
                get url() {
                    return ""
                }
                get data() {
                    return {
                        visits: this.visits,
                        type: o.KameleoonData.VisitsData,
                        status: this.status
                    }
                }
                get isSent() {
                    return !0
                }
                set timestamp(e) {
                    n.Utilities.insertInOrderedListMutably({
                        list: this.visits,
                        element: e,
                        order: i.Order.Ascending
                    }), this.visits = [...new Set(this.visits)]
                }
            }
            t.VisitsData = u
        },
        20999: function(e, t, r) {
            "use strict";
            var n = r(18224);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ERROR_MESSAGES = void 0, t.ERROR_MESSAGES = {
                [n.KameleoonException.CookieParse]: e => `Couldn't parse cookie string: ${e}`,
                [n.KameleoonException.JSONParse]: e => `Couldn't parse JSON variable: ${e}`,
                [n.KameleoonException.NumberParse]: e => `It's not possible to parse value ${e} to Number`,
                [n.KameleoonException.VersionParse]: e => `It's not possible to parse a version value ${e} to Number, version should be in format x.x`,
                [n.KameleoonException.SemanticVersionParse]: e => `It's not possible to parse a version value ${e} to Number, version should be in format x.x.x`,
                [n.KameleoonException.Initialization]: () => "It seems that the client wasn't properly initialized, make sure to run `initialize` method before invoking other methods",
                [n.KameleoonException.Credentials]: () => "KameleoonClient can not be created without credentials",
                [n.KameleoonException.StorageInitialization]: () => "There was an error while initializing React Native SDK storage, it seems that the storage library dependency wasn't installed",
                [n.KameleoonException.EventSourceInitialization]: () => "There was an error while initializing Real Time Update service, it seems that the event source library dependency wasn't installed",
                [n.KameleoonException.FeatureFlagConfigurationNotFound]: e => `No feature flag with key ${e} was found.`,
                [n.KameleoonException.FeatureFlagEnvironmentDisabled]: (e, t) => `Feature flag with key ${e} is disabled in ${t} environment.`,
                [n.KameleoonException.FeatureFlagVariableNotFound]: (e, t) => `No feature flag variable with key ${e} was found for ${t} visitorCode.`,
                [n.KameleoonException.FeatureFlagVariationNotFound]: (e, t) => `No feature flag variation with key ${e} was found for ${t} visitorCode.`,
                [n.KameleoonException.NotTargeted]: e => `Visitor code ${e} is not targeted`,
                [n.KameleoonException.VisitAmount]: () => "Visit amount must be a number between 1 and 25",
                [n.KameleoonException.VisitorCodeMaxLength]: () => "Visitor code can not be more than 255 characters long",
                [n.KameleoonException.VisitorCodeEmpty]: () => "Visitor code can not be empty",
                [n.KameleoonException.StorageWrite]: e => `Couldn't update storage for kameleoonClient: ${e}`,
                [n.KameleoonException.StorageRead]: e => `No data found in storage under ${e} key`,
                [n.KameleoonException.StorageEmpty]: () => "No data found in storage",
                [n.KameleoonException.StorageParse]: (e, t) => `Couldn't parse ${t} storage data, the data may be corrupted. Error: ${e}`,
                [n.KameleoonException.ClientConfiguration]: e => `Couldn't retrieve client configuration from Kameleoon Api. Error: ${e}`,
                [n.KameleoonException.TargetingCondition]: e => `${e} targeting condition is not yet supported.`,
                [n.KameleoonException.AmongValuesCheck]: (e, t) => `Couldn't parse value "${t}": ${e}`,
                [n.KameleoonException.RangeCheck]: e => `Couldn't parse value "${e}" as a range, value should be in format [x: number, y: number]`,
                [n.KameleoonException.RemoteData]: e => `Couldn't retrieve data from Kameleoon server. Error: ${e}`,
                [n.KameleoonException.MaximumRetriesReached]: e => `Maximum retries reached, request failed. Reason: ${e}`
            }
        },
        64643: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.exhaustCheck = function(e) {
                throw Error(`Reaching an impossible state because of ${e}`)
            }
        },
        2748: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "KameleoonError", {
                enumerable: !0,
                get: function() {
                    return n.KameleoonError
                }
            }), Object.defineProperty(t, "KameleoonException", {
                enumerable: !0,
                get: function() {
                    return i.KameleoonException
                }
            }), Object.defineProperty(t, "exhaustCheck", {
                enumerable: !0,
                get: function() {
                    return o.exhaustCheck
                }
            });
            var n = r(54539),
                i = r(18224),
                o = r(64643)
        },
        54539: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonError = void 0;
            var n = r(20999),
                i = r(64643),
                o = r(18224);
            class a extends Error {
                constructor(e, t, r) {
                    var a, s, u;
                    super(`Error: ${e}`), s = void 0, (a = "symbol" == typeof(u = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(a = "errorType", "string")) ? u : u + "") in this ? Object.defineProperty(this, a, {
                        value: s,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[a] = s, this.name = "KameleoonError", this.errorType = e, e === o.KameleoonException.Initialization || e === o.KameleoonException.Credentials || e === o.KameleoonException.VisitorCodeMaxLength || e === o.KameleoonException.VisitorCodeEmpty || e === o.KameleoonException.StorageInitialization || e === o.KameleoonException.VisitAmount || e === o.KameleoonException.EventSourceInitialization || e === o.KameleoonException.StorageEmpty ? this.message = n.ERROR_MESSAGES[e]() : e === o.KameleoonException.CookieParse || e === o.KameleoonException.NotTargeted || e === o.KameleoonException.FeatureFlagConfigurationNotFound || e === o.KameleoonException.NumberParse || e === o.KameleoonException.ClientConfiguration || e === o.KameleoonException.MaximumRetriesReached || e === o.KameleoonException.RemoteData || e === o.KameleoonException.VersionParse || e === o.KameleoonException.SemanticVersionParse ? this.message = n.ERROR_MESSAGES[e](t) : e === o.KameleoonException.FeatureFlagVariationNotFound || e === o.KameleoonException.FeatureFlagEnvironmentDisabled || e === o.KameleoonException.FeatureFlagVariableNotFound ? this.message = n.ERROR_MESSAGES[e](t, r) : e === o.KameleoonException.StorageWrite || e === o.KameleoonException.JSONParse ? this.message = n.ERROR_MESSAGES[e](t) : e === o.KameleoonException.StorageRead ? this.message = n.ERROR_MESSAGES[e](t) : e === o.KameleoonException.StorageParse ? this.message = n.ERROR_MESSAGES[e](t, r) : e === o.KameleoonException.TargetingCondition ? this.message = n.ERROR_MESSAGES[e](t) : e === o.KameleoonException.AmongValuesCheck ? this.message = n.ERROR_MESSAGES[e](t, r) : e === o.KameleoonException.RangeCheck ? this.message = n.ERROR_MESSAGES[e](t) : (0, i.exhaustCheck)(e)
                }
                get type() {
                    return this.errorType
                }
            }
            t.KameleoonError = a
        },
        18224: function(e, t) {
            "use strict";
            var r;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonException = void 0, t.KameleoonException = ((r = {}).Credentials = "Credentials", r.EventSourceInitialization = "EventSourceInitialization", r.FeatureFlagConfigurationNotFound = "FeatureFlagConfigurationNotFound", r.FeatureFlagVariableNotFound = "FeatureFlagVariableNotFound", r.FeatureFlagVariationNotFound = "FeatureFlagVariationNotFound", r.FeatureFlagEnvironmentDisabled = "FeatureFlagEnvironmentDisabled", r.NotTargeted = "NotTargeted", r.VisitAmount = "VisitAmount", r.VisitorCodeMaxLength = "VisitorCodeMaxLength", r.VisitorCodeEmpty = "VisitorCodeEmpty", r.StorageInitialization = "StorageInitialization", r.StorageWrite = "StorageWrite", r.StorageRead = "StorageRead", r.StorageParse = "StorageParse", r.StorageEmpty = "StorageEmpty", r.ClientConfiguration = "ClientConfiguration", r.TargetingCondition = "TargetingCondition", r.AmongValuesCheck = "AmongValuesCheck", r.RangeCheck = "RangeCheck", r.Initialization = "Initialization", r.JSONParse = "JSONParse", r.NumberParse = "NumberParse", r.VersionParse = "VersionParse", r.CookieParse = "CookieParse", r.SemanticVersionParse = "SemanticVersionParse", r.RemoteData = "RemoteData", r.MaximumRetriesReached = "MaximumRetriesReached", r)
        },
        46941: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonUtils = void 0;
            var n = r(2748),
                i = r(95949);
            class o {
                static simulateSuccessRequest(e, t) {
                    switch (e) {
                        case i.RequestType.Tracking:
                            return new Promise(e => {
                                e({
                                    status: 204,
                                    json: () => new Promise(e => e(null)),
                                    text: () => new Promise(e => e("")),
                                    ok: !0
                                })
                            });
                        case i.RequestType.Configuration:
                        case i.RequestType.RemoteData:
                            return new Promise(e => {
                                e({
                                    status: 200,
                                    json: () => new Promise(e => e(t)),
                                    text: () => new Promise(e => e("")),
                                    ok: !0
                                })
                            });
                        default:
                            (0, n.exhaustCheck)(e)
                    }
                }
                static getCookieValue(e, t) {
                    let r = e.split("; ").find(e => {
                        let [r, n] = e.split("=");
                        return r === t && "" !== n
                    });
                    return r ? r.split("=")[1] : null
                }
            }
            t.KameleoonUtils = o
        },
        76202: function(e, t, r) {
            "use strict";
            var n, i = r(74500);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.UrlTracking = t.UrlQuery = t.UrlParameter = t.UrlFirstParameter = t.UrlEventType = t.NUMBER_OF_RETRIES = t.Header = t.DEFAULT_DOMAINS = void 0, t.NUMBER_OF_RETRIES = 2, t.Header = ((n = {}).UserAgent = "User-Agent", n.ContentType = "Content-Type", n.SdkVersion = "X-Kameleoon-SDK-Version", n.SdkType = "X-Kameleoon-SDK-Type", n.Authorization = "Authorization", n.AcceptEncoding = "Accept-Encoding", n), t.UrlEventType = {
                CustomData: "eventType=customData",
                StaticData: "eventType=staticData",
                Page: "eventType=page",
                Conversion: "eventType=conversion",
                Activity: "eventType=activity",
                Experiment: "eventType=experiment",
                Geolocation: "eventType=geolocation"
            }, t.UrlParameter = {
                Title: "&title=",
                ReferrersIndices: "&referrersIndices=",
                Negative: "&negative=",
                Revenue: "&revenue=",
                Overwrite: "&overwrite=",
                Index: "&index=",
                BrowserIndex: "&browserIndex=",
                BrowserVersion: "&browserVersion=",
                Href: "&href=",
                DeviceType: "&deviceType=",
                SiteCode: "&siteCode=",
                GoalId: "&goalId=",
                VisitorCode: "&visitorCode=",
                VariationId: "&variationId=",
                Ts: "&ts=",
                Key: "&key=",
                SdkName: "&sdkName=",
                SdkVersion: "&sdkVersion=",
                ValuesCountMap: "&valuesCountMap=",
                Nonce: "&nonce=",
                Id: "&id=",
                CustomData: "&customData=",
                CurrentVisit: "&currentVisit=",
                MaxNumberPreviousVisits: "&maxNumberPreviousVisits=",
                Os: "&os=",
                OsIndex: "&osIndex=",
                Country: "&country=",
                City: "&city=",
                Region: "&region=",
                Latitude: "&latitude=",
                Longitude: "&longitude=",
                PostalCode: "&postalCode=",
                Conversion: "&conversion=",
                StaticData: "&staticData=",
                Geolocation: "&geolocation=",
                Page: "&page=",
                Experiment: "&experiment=",
                Browser: "&browser=",
                Environment: "&environment=",
                MappingIdentifier: "&mappingIdentifier=",
                MappingValue: "&mappingValue=",
                Kcs: "&kcs=",
                UserAgent: "&userAgent=",
                BodyUa: "&bodyUa="
            }, t.UrlFirstParameter = {
                CustomData: "?customData=",
                StaticData: "?staticData=",
                Page: "?page=",
                Conversion: "?conversion=",
                Geolocation: "?geolocation=",
                Experiment: "?experiment=",
                ValuesCountMap: "?valuesCountMap=",
                Id: "?id=",
                Nonce: "?nonce=",
                Country: "?country=",
                Environment: "?environment=",
                City: "?city=",
                Region: "?region=",
                Latitude: "?latitude=",
                Longitude: "?longitude=",
                PostalCode: "?postalCode=",
                SdkName: "?sdkName=",
                SdkVersion: "?sdkVersion=",
                BrowserIndex: "?browserIndex=",
                BrowserVersion: "?browserVersion=",
                SiteCode: "?siteCode=",
                VisitorCode: "?visitorCode=",
                CurrentVisit: "?currentVisit=",
                MaxNumberPreviousVisits: "?maxNumberPreviousVisits=",
                Negative: "?negative=",
                Revenue: "?revenue=",
                Title: "?title=",
                Os: "?os=",
                OsIndex: "?osIndex=",
                Browser: "?browser=",
                ReferrersIndices: "?referrersIndices=",
                Overwrite: "?overwrite=",
                Index: "?index=",
                Href: "?href=",
                VariationId: "?variationId=",
                DeviceType: "?deviceType=",
                GoalId: "?goalId=",
                Ts: "?ts=",
                Key: "?key=",
                MappingIdentifier: "?mappingIdentifier=",
                MappingValue: "?mappingValue=",
                Kcs: "?kcs=",
                UserAgent: "?userAgent=",
                BodyUa: "?bodyUa="
            }, t.UrlQuery = {
                Sse: "sse?siteCode=",
                Map: "map?siteCode=",
                Events: "events?siteCode=",
                Visitor: "visitor?siteCode="
            }, t.UrlTracking = {
                Visit: "visit/",
                Map: "map/"
            }, t.DEFAULT_DOMAINS = {
                [i.UrlType.DataApi]: {
                    subdomain: "data",
                    topLevelDomain: "io",
                    secondLevelDomain: "kameleoon"
                },
                [i.UrlType.Events]: {
                    subdomain: "events",
                    topLevelDomain: "com",
                    secondLevelDomain: "kameleoon"
                },
                [i.UrlType.ClientConfiguration]: {
                    subdomain: "sdk-config",
                    topLevelDomain: "eu",
                    secondLevelDomain: "kameleoon"
                }
            }
        },
        95949: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "DEFAULT_DOMAINS", {
                enumerable: !0,
                get: function() {
                    return o.DEFAULT_DOMAINS
                }
            }), Object.defineProperty(t, "DomainType", {
                enumerable: !0,
                get: function() {
                    return a.DomainType
                }
            }), Object.defineProperty(t, "GetVisitorDataResultType", {
                enumerable: !0,
                get: function() {
                    return a.GetVisitorDataResultType
                }
            }), Object.defineProperty(t, "Header", {
                enumerable: !0,
                get: function() {
                    return o.Header
                }
            }), Object.defineProperty(t, "HeadersType", {
                enumerable: !0,
                get: function() {
                    return a.HeadersType
                }
            }), Object.defineProperty(t, "HttpMethod", {
                enumerable: !0,
                get: function() {
                    return a.HttpMethod
                }
            }), Object.defineProperty(t, "IExternalRequester", {
                enumerable: !0,
                get: function() {
                    return a.IExternalRequester
                }
            }), Object.defineProperty(t, "IUrlProvider", {
                enumerable: !0,
                get: function() {
                    return i.IUrlProvider
                }
            }), Object.defineProperty(t, "KameleoonResponseType", {
                enumerable: !0,
                get: function() {
                    return a.KameleoonResponseType
                }
            }), Object.defineProperty(t, "NUMBER_OF_RETRIES", {
                enumerable: !0,
                get: function() {
                    return o.NUMBER_OF_RETRIES
                }
            }), Object.defineProperty(t, "RequestParametersType", {
                enumerable: !0,
                get: function() {
                    return a.RequestParametersType
                }
            }), Object.defineProperty(t, "RequestType", {
                enumerable: !0,
                get: function() {
                    return a.RequestType
                }
            }), Object.defineProperty(t, "Requester", {
                enumerable: !0,
                get: function() {
                    return n.Requester
                }
            }), Object.defineProperty(t, "RetryCountType", {
                enumerable: !0,
                get: function() {
                    return a.RetryCountType
                }
            }), Object.defineProperty(t, "SendRequestParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SendRequestParametersType
                }
            }), Object.defineProperty(t, "StaticDataEventType", {
                enumerable: !0,
                get: function() {
                    return a.StaticDataEventType
                }
            }), Object.defineProperty(t, "UrlEventType", {
                enumerable: !0,
                get: function() {
                    return o.UrlEventType
                }
            }), Object.defineProperty(t, "UrlFirstParameter", {
                enumerable: !0,
                get: function() {
                    return o.UrlFirstParameter
                }
            }), Object.defineProperty(t, "UrlParameter", {
                enumerable: !0,
                get: function() {
                    return o.UrlParameter
                }
            }), Object.defineProperty(t, "UrlProvider", {
                enumerable: !0,
                get: function() {
                    return i.UrlProvider
                }
            }), Object.defineProperty(t, "UrlQuery", {
                enumerable: !0,
                get: function() {
                    return o.UrlQuery
                }
            }), Object.defineProperty(t, "UrlType", {
                enumerable: !0,
                get: function() {
                    return a.UrlType
                }
            }), Object.defineProperty(t, "VisitType", {
                enumerable: !0,
                get: function() {
                    return a.VisitType
                }
            });
            var n = r(4225),
                i = r(14151),
                o = r(76202),
                a = r(74500)
        },
        4225: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Requester = void 0;
            var n = r(97144),
                i = r(2748),
                o = r(76202),
                a = r(74500);

            function s(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function u(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? s(Object(t), !0).forEach(function(r) {
                    l(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : s(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function l(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class c {
                constructor(e) {
                    let {
                        urlProvider: t,
                        packageInfo: r,
                        externalRequester: n,
                        requestTimeout: i,
                        trackRetryDelay: o,
                        useAbortController: a
                    } = e;
                    l(this, "externalRequester", void 0), l(this, "urlProvider", void 0), l(this, "packageInfo", void 0), l(this, "trackRetryDelay", void 0), l(this, "useAbortController", void 0), l(this, "timeout", void 0), this.urlProvider = t, this.useAbortController = a, this.externalRequester = n, this.trackRetryDelay = o, this.packageInfo = r, this.timeout = i
                }
                async getClientConfiguration(e) {
                    let t = this.urlProvider.getClientConfigurationUrl(e),
                        r = {
                            [o.Header.SdkType]: this.packageInfo.type.toLowerCase(),
                            [o.Header.SdkVersion]: this.packageInfo.version
                        },
                        s = o.NUMBER_OF_RETRIES + 1;
                    try {
                        let e = {
                            message: ""
                        };
                        for (let i = 0; i < s; i++) {
                            let s = await this.sendRequest({
                                url: t,
                                requestType: a.RequestType.Configuration,
                                retryCount: i,
                                parameters: {
                                    method: a.HttpMethod.Get,
                                    headers: r
                                }
                            });
                            if (s.ok) {
                                let e = await s.json();
                                return (0, n.Ok)(e)
                            }
                            if (i === o.NUMBER_OF_RETRIES && s.text) {
                                let t = await s.text();
                                e = JSON.parse(t)
                            }
                        }
                        return (0, n.Err)(new i.KameleoonError(i.KameleoonException.MaximumRetriesReached, e.message))
                    } catch (e) {
                        return (0, n.Err)(new i.KameleoonError(i.KameleoonException.ClientConfiguration, e))
                    }
                }
                async getRemoteData(e) {
                    let t = this.urlProvider.getRemoteDataUrl(e);
                    try {
                        let e = await this.sendRequest({
                            url: t,
                            requestType: a.RequestType.RemoteData,
                            retryCount: 0,
                            parameters: {
                                method: a.HttpMethod.Get
                            }
                        });
                        if (!e.ok) {
                            if (e.text) {
                                var r;
                                let t = await e.text(),
                                    o = null === (r = JSON.parse(t)) || void 0 === r ? void 0 : r.message;
                                return (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, o))
                            }
                            return (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, "Unknown Reason - no `text()` was found for a response"))
                        }
                        let o = await e.json();
                        return (0, n.Ok)(o)
                    } catch (e) {
                        return (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, e))
                    }
                }
                async getVisitorData(e) {
                    let {
                        visitorCode: t,
                        filters: r,
                        isMappingIdentifier: o
                    } = e, s = this.urlProvider.getVisitorDataUrl({
                        visitorCode: t,
                        filters: r,
                        isMappingIdentifier: o
                    });
                    try {
                        let e = await this.sendRequest({
                            url: s,
                            requestType: a.RequestType.RemoteData,
                            retryCount: 0,
                            parameters: {
                                method: a.HttpMethod.Get
                            }
                        });
                        if (!e.ok) {
                            if ("function" == typeof e.text) {
                                let t = await e.text();
                                if (t) {
                                    var u;
                                    let e = null === (u = JSON.parse(t)) || void 0 === u ? void 0 : u.message;
                                    return (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, e))
                                }
                            }
                            return e.status ? (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, `No error message. Error status: ${e.status}`)) : (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, "Unknown Reason - no text message or error status was found for a response"))
                        }
                        let t = await e.json();
                        return (0, n.Ok)(t)
                    } catch (e) {
                        return (0, n.Err)(new i.KameleoonError(i.KameleoonException.RemoteData, e))
                    }
                }
                async track(e, t) {
                    let r = o.NUMBER_OF_RETRIES + 1,
                        i = this.urlProvider.getTrackingUrl(t);
                    for (let t = 0; t < r; t++) {
                        if ((await this.sendRequest({
                                url: i,
                                retryCount: t,
                                requestType: a.RequestType.Tracking,
                                parameters: {
                                    body: e,
                                    method: a.HttpMethod.Post
                                }
                            })).ok) return (0, n.Ok)();
                        await new Promise(e => setTimeout(e, this.trackRetryDelay))
                    }
                    return (0, n.Err)()
                }
                async sendRequest(e) {
                    let t, {
                        url: r,
                        requestType: n,
                        retryCount: i,
                        parameters: o
                    } = e;
                    if (this.useAbortController) {
                        let e = new AbortController,
                            a = setTimeout(() => e.abort(), this.timeout);
                        t = await this.externalRequester.sendRequest({
                            url: r,
                            retryCount: i,
                            requestType: n,
                            parameters: u(u({}, o), {}, {
                                signal: e.signal
                            })
                        }), clearTimeout(a)
                    } else t = await this.externalRequester.sendRequest({
                        url: r,
                        retryCount: i,
                        requestType: n,
                        parameters: o
                    });
                    return t
                }
            }
            t.Requester = c
        },
        74500: function(e, t) {
            "use strict";
            var r, n, i, o;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.UrlType = t.RequestType = t.HttpMethod = t.DataApiQuery = void 0, t.UrlType = ((r = {}).DataApi = "dataApi", r.Events = "events", r.ClientConfiguration = "clientConfiguration", r), t.HttpMethod = ((n = {}).Get = "GET", n.Post = "POST", n), t.DataApiQuery = ((i = {})[i.VisitEvent = 0] = "VisitEvent", i[i.VisitData = 1] = "VisitData", i[i.DataMap = 2] = "DataMap", i), t.RequestType = ((o = {}).Configuration = "configuration", o.Tracking = "tracking", o.RemoteData = "remoteData", o)
        },
        14151: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.UrlProvider = void 0;
            var n = r(80440),
                i = r(76202),
                o = r(74500);

            function a(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function s(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? a(Object(t), !0).forEach(function(r) {
                    u(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : a(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor() {
                    u(this, "ready", !1), u(this, "isCustomDomain", !1), u(this, "domains", i.DEFAULT_DOMAINS), u(this, "siteCode", void 0), u(this, "environment", void 0), u(this, "packageInfo", void 0)
                }
                initialize(e) {
                    let {
                        domain: t,
                        siteCode: r,
                        packageInfo: n,
                        environment: i
                    } = e;
                    this.siteCode = r, this.environment = i, this.packageInfo = n, this.ready = !0, this.setDomains(t)
                }
                set dataApiDomain(e) {
                    if (!this.isCustomDomain) {
                        let t = e.split(".");
                        if (3 === t.length) {
                            let [e, r, n] = t;
                            this.domains[o.UrlType.DataApi] = {
                                subdomain: e,
                                secondLevelDomain: r,
                                topLevelDomain: n
                            }
                        }
                    }
                }
                getClientConfigurationUrl(e) {
                    this.isInitialized();
                    let {
                        subdomain: t,
                        topLevelDomain: r,
                        secondLevelDomain: a
                    } = this.domains[o.UrlType.ClientConfiguration], s = this.environment === n.Environment.Production ? "" : i.UrlFirstParameter.Environment + this.environment, u = "";
                    return e && (u = s ? i.UrlParameter.Ts + e : i.UrlFirstParameter.Ts + e), `https://${t}.${a}.${r}/` + this.siteCode + s + u
                }
                getEventSourceUrl() {
                    this.isInitialized();
                    let {
                        subdomain: e,
                        topLevelDomain: t,
                        secondLevelDomain: r
                    } = this.domains[o.UrlType.Events];
                    return `https://${e}.${r}.${t}:8110/${i.UrlQuery.Sse}${this.siteCode}`
                }
                getRemoteDataUrl(e) {
                    return this.isInitialized(), this.getDataApiUrl(o.DataApiQuery.DataMap) + this.siteCode + i.UrlParameter.Key + encodeURI(e)
                }
                getVisitorDataUrl(e) {
                    let {
                        visitorCode: t,
                        filters: r,
                        isMappingIdentifier: n
                    } = e;
                    this.isInitialized();
                    let {
                        customData: a,
                        previousVisitAmount: s,
                        currentVisit: u,
                        conversions: l,
                        geolocation: c,
                        experiments: d,
                        pageViews: f,
                        device: p,
                        browser: g,
                        operatingSystem: v,
                        kcs: h
                    } = r, m = n ? i.UrlParameter.MappingValue : i.UrlParameter.VisitorCode, y = a ? i.UrlParameter.CustomData + !0 : "", b = l ? i.UrlParameter.Conversion + !0 : "", T = c ? i.UrlParameter.Geolocation + !0 : "", E = d ? i.UrlParameter.Experiment + !0 : "", S = f ? i.UrlParameter.Page + !0 : "", P = p || g || v ? i.UrlParameter.StaticData + !0 : "", O = u ? i.UrlParameter.CurrentVisit + !0 : "", C = h ? i.UrlParameter.Kcs + !0 : "", D = "number" == typeof s ? i.UrlParameter.MaxNumberPreviousVisits + s : i.UrlParameter.MaxNumberPreviousVisits + 1;
                    return this.getDataApiUrl(o.DataApiQuery.VisitData) + this.siteCode + m + t + D + y + b + T + E + S + P + O + C
                }
                getTrackingUrl(e) {
                    this.isInitialized();
                    let {
                        type: t,
                        version: r
                    } = this.packageInfo, n = this.getDataApiUrl(o.DataApiQuery.VisitEvent) + this.siteCode + i.UrlParameter.SdkName + t.toLowerCase() + i.UrlParameter.SdkVersion + r;
                    return e && (n += i.UrlParameter.BodyUa + !0), n
                }
                isInitialized() {
                    if (!this.ready) throw Error("UrlProvider is not initialized")
                }
                getDataApiUrl(e) {
                    let {
                        subdomain: t,
                        topLevelDomain: r,
                        secondLevelDomain: n
                    } = this.domains[o.UrlType.DataApi];
                    if (!t || !r || !n) throw Error("Data API domain is not set");
                    let a = `https://${t}.${n}.${r}`;
                    return e === o.DataApiQuery.VisitEvent ? `${a}/${i.UrlTracking.Visit+i.UrlQuery.Events}` : e === o.DataApiQuery.VisitData ? `${a}/${i.UrlTracking.Visit+i.UrlQuery.Visitor}` : e === o.DataApiQuery.DataMap ? `${a}/${i.UrlTracking.Map+i.UrlQuery.Map}` : void 0
                }
                setDomains(e) {
                    if (!e) return;
                    this.isCustomDomain = !0;
                    let [t, r] = e.split("."), n = {
                        secondLevelDomain: t,
                        topLevelDomain: r
                    };
                    this.domains = {
                        [o.UrlType.DataApi]: s(s({}, this.domains[o.UrlType.DataApi]), n),
                        [o.UrlType.Events]: s(s({}, this.domains[o.UrlType.Events]), n),
                        [o.UrlType.ClientConfiguration]: s(s({}, this.domains[o.UrlType.ClientConfiguration]), n)
                    }
                }
            }
            t.UrlProvider = l
        },
        11955: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VISIT_DURATION = t.KameleoonStorageKey = t.DEFAULT_CLIENT_CONFIGURATION = void 0;
            var n, i = r(62475),
                o = r(80440);
            t.KameleoonStorageKey = ((n = {}).ClientData = "kameleoonClientData", n.TargetingData = "kameleoonTargetingData", n.TrackingData = "kameleoonTrackingData", n.VariationData = "kameleoonVariationData", n.VisitorCode = "kameleoonVisitorCode", n.ConsentData = "kameleoonConsentData", n.DataInfo = "kameleoonDataInfo", n), t.DEFAULT_CLIENT_CONFIGURATION = {
                data: {
                    customData: [],
                    featureFlags: [],
                    configuration: {
                        realTimeUpdate: !1,
                        consentType: i.ConsentType.NotRequired,
                        dataApiDomain: "data.kameleoon.io"
                    }
                },
                lastUpdate: ""
            }, t.VISIT_DURATION = 29 * o.Milliseconds.Minute
        },
        88855: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ClientDataType", {
                enumerable: !0,
                get: function() {
                    return a.ClientDataType
                }
            }), Object.defineProperty(t, "ConsentDataType", {
                enumerable: !0,
                get: function() {
                    return a.ConsentDataType
                }
            }), Object.defineProperty(t, "DataInfoType", {
                enumerable: !0,
                get: function() {
                    return a.DataInfoType
                }
            }), Object.defineProperty(t, "DataStorage", {
                enumerable: !0,
                get: function() {
                    return i.DataStorage
                }
            }), Object.defineProperty(t, "FeatureFlagVariationsType", {
                enumerable: !0,
                get: function() {
                    return a.FeatureFlagVariationsType
                }
            }), Object.defineProperty(t, "IExternalStorage", {
                enumerable: !0,
                get: function() {
                    return a.IExternalStorage
                }
            }), Object.defineProperty(t, "IStorage", {
                enumerable: !0,
                get: function() {
                    return a.IStorage
                }
            }), Object.defineProperty(t, "IntegrityChecker", {
                enumerable: !0,
                get: function() {
                    return o.IntegrityChecker
                }
            }), Object.defineProperty(t, "KameleoonStorageKey", {
                enumerable: !0,
                get: function() {
                    return n.KameleoonStorageKey
                }
            }), Object.defineProperty(t, "StorageDataType", {
                enumerable: !0,
                get: function() {
                    return a.StorageDataType
                }
            }), Object.defineProperty(t, "TrackingDataType", {
                enumerable: !0,
                get: function() {
                    return a.TrackingDataType
                }
            }), Object.defineProperty(t, "VISIT_DURATION", {
                enumerable: !0,
                get: function() {
                    return n.VISIT_DURATION
                }
            }), Object.defineProperty(t, "VariationDataType", {
                enumerable: !0,
                get: function() {
                    return a.VariationDataType
                }
            });
            var n = r(11955),
                i = r(79097),
                o = r(51543),
                a = r(10562)
        },
        51543: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.IntegrityChecker = void 0;
            var n = r(11955),
                i = r(85550),
                o = r(2748);

            function a(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function s(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? a(Object(t), !0).forEach(function(r) {
                    u(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : a(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor(e) {
                    u(this, "key", void 0), this.key = e
                }
                isDataValid(e) {
                    switch (this.key) {
                        case n.KameleoonStorageKey.ClientData:
                            return this.checkClientDataIntegrity(e);
                        case n.KameleoonStorageKey.TargetingData:
                            return this.checkTargetingDataIntegrity(e);
                        case n.KameleoonStorageKey.DataInfo:
                            return this.checkDataInfoIntegrity(e);
                        case n.KameleoonStorageKey.VariationData:
                            return this.checkVariationDataIntegrity(e);
                        case n.KameleoonStorageKey.TrackingData:
                            return this.checkTrackingDataIntegrity(e);
                        default:
                            return !0
                    }
                }
                getDefaultData() {
                    switch (this.key) {
                        case n.KameleoonStorageKey.ClientData:
                            return this.getDefaultClientData();
                        case n.KameleoonStorageKey.DataInfo:
                            return {
                                unsentData: {},
                                nextVisitTime: 0
                            };
                        case n.KameleoonStorageKey.TrackingData:
                            return {
                                scheduledVisitors: {}
                            };
                        case n.KameleoonStorageKey.TargetingData:
                        case n.KameleoonStorageKey.VariationData:
                        case n.KameleoonStorageKey.ConsentData:
                            return {};
                        case n.KameleoonStorageKey.VisitorCode:
                            return "";
                        default:
                            (0, o.exhaustCheck)(this.key)
                    }
                }
                checkTrackingDataIntegrity(e) {
                    return this.hasFields(e, ["scheduledVisitors"])
                }
                checkDataInfoIntegrity(e) {
                    return this.hasFields(e, ["unsentData", "nextVisitTime"])
                }
                checkVariationDataIntegrity(e) {
                    let t = Object.values(e);
                    if (!t.length) return !0;
                    let r = e => !this.hasFields(e, ["status"]) || this.hasFields(e, ["isSent"]);
                    for (let e of t)
                        for (let t of Object.values(e))
                            if (r(t)) return !1;
                    return !0
                }
                checkClientDataIntegrity(e) {
                    return this.hasFields(e, Object.keys(n.DEFAULT_CLIENT_CONFIGURATION))
                }
                checkTargetingDataIntegrity(e) {
                    let t = Object.values(e);
                    if (!t.length) return !0;
                    for (let e of t) {
                        if ("string" == typeof e) continue;
                        let t = e => !this.hasFields(e, ["status"]) || this.hasFields(e, ["sent"]) || this.hasFields(e, ["timestampList"]);
                        for (let [r, n] of Object.entries(e)) {
                            if (Array.isArray(n)) return !1;
                            switch (r) {
                                case i.KameleoonData.PageView:
                                case i.KameleoonData.Conversion:
                                case i.KameleoonData.CustomData:
                                    if (Object.values(n).some(e => t(e))) return !1;
                                    continue;
                                default:
                                    if (t(n)) return !1
                            }
                        }
                    }
                    return !0
                }
                getDefaultClientData() {
                    return s(s({}, n.DEFAULT_CLIENT_CONFIGURATION), {}, {
                        lastUpdate: new Date().toString()
                    })
                }
                hasFields(e, t) {
                    let r = Object.keys(e);
                    return !!(r.length && t.length) && t.every(e => r.includes(e))
                }
            }
            t.IntegrityChecker = l
        },
        79097: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DataStorage = void 0;
            var n = r(97144),
                i = r(2748),
                o = r(51543);

            function a(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function s(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? a(Object(t), !0).forEach(function(r) {
                    u(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : a(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor(e, t) {
                    u(this, "externalStorage", void 0), u(this, "storageKey", void 0), this.externalStorage = e, this.storageKey = t;
                    let r = new o.IntegrityChecker(t),
                        n = this.read();
                    if (!n.ok) {
                        if (n.error.type === i.KameleoonException.StorageEmpty) {
                            let e = r.getDefaultData();
                            this.write(e)
                        }
                        return
                    }
                    let a = n.data;
                    if (!r.isDataValid(a)) {
                        let e = r.getDefaultData();
                        this.write(e)
                    }
                }
                read() {
                    try {
                        let e = this.externalStorage.read(this.storageKey);
                        return null === e ? (0, n.Err)(new i.KameleoonError(i.KameleoonException.StorageEmpty)) : (0, n.Ok)(e)
                    } catch (e) {
                        return (0, n.Err)(new i.KameleoonError(i.KameleoonException.StorageRead, this.storageKey))
                    }
                }
                write(e) {
                    try {
                        return this.externalStorage.write(this.storageKey, e), (0, n.Ok)()
                    } catch (e) {
                        return (0, n.Err)(new i.KameleoonError(i.KameleoonException.StorageWrite, this.storageKey))
                    }
                }
                update(e) {
                    let t;
                    let r = this.read();
                    if (!r.ok) return r.error.type === i.KameleoonException.StorageEmpty ? this.write(e) : r;
                    let n = r.data;
                    return t = "string" == typeof n ? e : s(s({}, n), e), this.write(t)
                }
            }
            t.DataStorage = l
        },
        10562: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        2966: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ApplicationVersion = void 0;
            var n = r(97144),
                i = r(95637),
                o = r(85550);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        version: t,
                        versionMatchType: r
                    } = e;
                    a(this, "conditionValue", void 0), a(this, "versionMatchType", void 0), this.conditionValue = t, this.versionMatchType = r
                }
                evaluate(e) {
                    var t;
                    let {
                        targetingData: r
                    } = e, a = null == r || null === (t = r[o.KameleoonData.ApplicationVersion]) || void 0 === t ? void 0 : t.version;
                    if (!a || !this.conditionValue || !this.versionMatchType) return (0, n.Ok)(!1);
                    let s = i.Utilities.compareSemVer({
                        version: a,
                        compareVersion: this.conditionValue,
                        operator: this.versionMatchType
                    });
                    return s.ok ? (0, n.Ok)(s.data) : (0, n.Err)(s.error)
                }
            }
            t.ApplicationVersion = s
        },
        28813: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Browser = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(2748),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    let {
                        browser: t,
                        version: r,
                        versionMatchType: n
                    } = e;
                    s(this, "browser", void 0), s(this, "version", void 0), s(this, "versionMatchType", void 0), s(this, "error", void 0), this.browser = t, this.version = r, this.versionMatchType = n
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.Browser];
                    if (r) {
                        let e = this.checkCondition(r);
                        return this.error ? (0, n.Err)(this.error) : (0, n.Ok)(e)
                    }
                    return (0, n.Ok)(!1)
                }
                checkCondition(e) {
                    let {
                        browser: t,
                        version: r
                    } = e;
                    if ("string" != typeof this.browser) return !1;
                    if (!this.version) return t === this.browser;
                    if (!this.versionMatchType || "number" != typeof r) return !1;
                    let n = parseFloat(this.version);
                    switch (isNaN(n) && (this.error = new o.KameleoonError(o.KameleoonException.VersionParse, this.version)), this.versionMatchType) {
                        case a.VersionMatchType.EQUAL:
                            return t === this.browser && r === n;
                        case a.VersionMatchType.GREATER:
                            return t === this.browser && r > n;
                        case a.VersionMatchType.LOWER:
                            return t === this.browser && r < n;
                        default:
                            (0, o.exhaustCheck)(this.versionMatchType)
                    }
                }
            }
            t.Browser = u
        },
        33319: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ConditionFactory = void 0;
            var n = r(97144),
                i = r(2748),
                o = r(31600),
                a = r(28813),
                s = r(79124),
                u = r(32040),
                l = r(27262),
                c = r(55864),
                d = r(87149),
                f = r(42977),
                p = r(49337),
                g = r(71834),
                v = r(24186),
                h = r(19027),
                m = r(80615),
                y = r(58111),
                b = r(19746),
                T = r(16212),
                E = r(65656),
                S = r(59057),
                P = r(8739),
                O = r(36547),
                C = r(18283),
                D = r(82011),
                _ = r(2966),
                I = r(9254);
            class w {
                static createCondition(e) {
                    let {
                        targetingType: t
                    } = e;
                    return t === o.TargetingType.CUSTOM_DATUM ? (0, n.Ok)(new u.CustomData(e)) : t === o.TargetingType.EXCLUSIVE_EXPERIMENT || t === o.TargetingType.EXCLUSIVE_FEATURE_FLAG ? (0, n.Ok)(new c.ExclusiveCampaign) : t === o.TargetingType.TARGET_FEATURE_FLAG ? (0, n.Ok)(new b.TargetFeatureFlag(e)) : t === o.TargetingType.DEVICE_TYPE ? (0, n.Ok)(new l.Device(e)) : t === o.TargetingType.BROWSER ? (0, n.Ok)(new a.Browser(e)) : t === o.TargetingType.PAGE_URL ? (0, n.Ok)(new f.PageUrl(e)) : t === o.TargetingType.PAGE_TITLE ? (0, n.Ok)(new d.PageTitle(e)) : t === o.TargetingType.CONVERSIONS ? (0, n.Ok)(new s.Conversion(e)) : t === o.TargetingType.VISITOR_CODE ? (0, n.Ok)(new g.VisitorCode(e)) : t === o.TargetingType.SDK_LANGUAGE ? (0, n.Ok)(new p.SdkLanguage(e)) : t === o.TargetingType.COOKIE ? (0, n.Ok)(new v.Cookie(e)) : t === o.TargetingType.OPERATING_SYSTEM ? (0, n.Ok)(new h.OperatingSystem(e)) : t === o.TargetingType.GEOLOCATION ? (0, n.Ok)(new m.GeolocationCondition(e)) : t === o.TargetingType.SEGMENT ? (0, n.Ok)(new y.Segment(e)) : t === o.TargetingType.APPLICATION_VERSION ? (0, n.Ok)(new _.ApplicationVersion(e)) : t === o.TargetingType.PREVIOUS_PAGE ? (0, n.Ok)(new T.PreviousPage(e)) : t === o.TargetingType.NUMBER_OF_VISITED_PAGES ? (0, n.Ok)(new E.VisitedPages(e)) : t === o.TargetingType.LAST_VISIT ? (0, n.Ok)(new P.LastVisit(e)) : t === o.TargetingType.FIRST_VISIT ? (0, n.Ok)(new S.FirstVisit(e)) : t === o.TargetingType.SAME_DAY_VISITS ? (0, n.Ok)(new O.SameDayVisits(e)) : t === o.TargetingType.VISITS ? (0, n.Ok)(new C.Visits(e)) : t === o.TargetingType.NEW_VISITORS ? (0, n.Ok)(new D.NewVisitor(e)) : t === o.TargetingType.HEAT_SLICE ? (0, n.Ok)(new I.ConversionLikelihood(e)) : (0, n.Err)(new i.KameleoonError(i.KameleoonException.TargetingCondition, t))
                }
            }
            t.ConditionFactory = w
        },
        79124: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Conversion = void 0;
            var n = r(97144),
                i = r(85550);
            class o {
                constructor(e) {
                    var t, r, n;
                    let {
                        goalId: i
                    } = e;
                    r = void 0, (t = "symbol" == typeof(n = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t = "conditionValue", "string")) ? n : n + "") in this ? Object.defineProperty(this, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[t] = r, this.conditionValue = i
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.Conversion];
                    if (!this.conditionValue) return (0, n.Ok)(!1);
                    if (r) {
                        if (Object.keys(r).length && -1 === this.conditionValue) return (0, n.Ok)(!0);
                        let e = Object.values(r);
                        return (0, n.Ok)(e.some(e => !!e && e.goalId === this.conditionValue))
                    }
                    return (0, n.Ok)(!1)
                }
            }
            t.Conversion = o
        },
        9254: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ConversionLikelihood = void 0;
            var n = r(97144),
                i = r(85550);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    let {
                        lowerBound: t,
                        upperBound: r,
                        keyMomentId: n,
                        goalId: i
                    } = e;
                    o(this, "lowerBound", void 0), o(this, "upperBound", void 0), o(this, "keyMomentId", void 0), o(this, "goalId", void 0), this.lowerBound = t, this.upperBound = r, this.keyMomentId = n, this.goalId = i
                }
                evaluate(e) {
                    var t;
                    let {
                        targetingData: r
                    } = e, o = null == r ? void 0 : r[i.KameleoonData.KameleoonConversionScore];
                    if ("number" != typeof this.keyMomentId || "number" != typeof this.goalId || "number" != typeof this.lowerBound || "number" != typeof this.upperBound || !o) return (0, n.Ok)(!1);
                    let a = null === (t = o.kcs[this.keyMomentId.toString()]) || void 0 === t ? void 0 : t[this.goalId.toString()];
                    return "number" == typeof a ? (0, n.Ok)(a >= this.lowerBound && a <= this.upperBound) : (0, n.Ok)(!1)
                }
            }
            t.ConversionLikelihood = a
        },
        24186: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Cookie = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(2748),
                a = r(31600),
                s = r(95637);

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor(e) {
                    let {
                        name: t,
                        value: r,
                        nameMatchType: n,
                        valueMatchType: i
                    } = e;
                    u(this, "cookie", void 0), u(this, "keyMatchType", void 0), u(this, "valueMatchType", void 0), this.cookie = {
                        key: t ? ? void 0,
                        value: r ? ? void 0
                    }, this.keyMatchType = n, this.valueMatchType = i
                }
                evaluate(e) {
                    var t;
                    let {
                        targetingData: r
                    } = e, o = !this.cookie.key && !this.cookie.value, a = !!this.valueMatchType && !!this.keyMatchType;
                    if (o || !a) return (0, n.Ok)(!1);
                    let s = this.extractCookie(),
                        u = (null == r || null === (t = r[i.KameleoonData.Cookie]) || void 0 === t ? void 0 : t.cookie) || [];
                    return (0, n.Ok)(s.some(e => this.checkCondition(e)) || u.some(e => this.checkCondition(e)))
                }
                extractCookie() {
                    return "undefined" != typeof document && document.cookie ? i.Cookie.fromString(document.cookie).data.cookie : []
                }
                checkCondition(e) {
                    let t;
                    let r = this.keyMatchType,
                        {
                            key: n,
                            value: i
                        } = e;
                    if (r === a.NameMatchType.OPTIONAL) {
                        let e = this.cookie;
                        return !!this.isOptionalCookie(e) && this.compareCookieValue(i, e.value)
                    }
                    let {
                        key: u,
                        value: l
                    } = this.cookie;
                    return r === a.NameMatchType.EXACT ? t = n === u : r === a.NameMatchType.CONTAINS ? t = n.includes(u) : r === a.NameMatchType.REGULAR_EXPRESSION ? t = s.Parser.parseRegExp(u).test(n) : (0, o.exhaustCheck)(r), t && this.compareCookieValue(i, l)
                }
                compareCookieValue(e, t) {
                    let r = this.valueMatchType;
                    return r === a.ValueMatchType.EXACT ? e === t : r === a.ValueMatchType.CONTAINS ? e.includes(t) : !(r !== a.ValueMatchType.REGULAR_EXPRESSION) && s.Parser.parseRegExp(t).test(e)
                }
                isOptionalCookie(e) {
                    let {
                        value: t
                    } = e;
                    return void 0 !== t
                }
            }
            t.Cookie = l
        },
        32040: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.CustomData = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(2748),
                a = r(29670),
                s = r(95637);

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor(e) {
                    let {
                        customDataIndex: t,
                        valueMatchType: r,
                        value: n,
                        range: i
                    } = e;
                    u(this, "customDataIndex", void 0), u(this, "matchType", void 0), u(this, "conditionValue", void 0), u(this, "error", void 0), u(this, "range", void 0), this.customDataIndex = t ? +t : null, this.matchType = r, this.conditionValue = n, this.range = i
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e;
                    if ("number" == typeof this.customDataIndex) {
                        var r;
                        let e = null == t || null === (r = t[i.KameleoonData.CustomData]) || void 0 === r ? void 0 : r[this.customDataIndex];
                        if (e) {
                            let {
                                value: t
                            } = e, r = this.checkCondition(t);
                            return this.error ? (0, n.Err)(this.error) : (0, n.Ok)(r)
                        }
                    }
                    return (0, n.Ok)(this.matchType === a.ValueMatchType.UNDEFINED)
                }
                checkCondition(e) {
                    if ("string" != typeof this.conditionValue && this.matchType !== a.ValueMatchType.TRUE && this.matchType !== a.ValueMatchType.FALSE && this.matchType !== a.ValueMatchType.RANGE) return !1;
                    let t = this.conditionValue;
                    if (this.matchType === a.ValueMatchType.AMONG_VALUES) {
                        let r = this.parseArray(t);
                        if (!r.ok) return this.error = r.error, !1;
                        let n = new Set(r.data);
                        return Array.isArray(e) ? e.some(e => n.has(e)) : r.data.includes(e)
                    }
                    if (this.matchType === a.ValueMatchType.RANGE) {
                        let t = this.parseRange(this.range);
                        if (!t.ok) return this.error = t.error, !1;
                        let [r, n] = t.data, i = e => e >= r && e <= n;
                        return Array.isArray(e) ? e.some(e => i(+e)) : i(+e)
                    }
                    if (Array.isArray(e)) return e.some(e => this.checkCondition(e));
                    switch (this.matchType) {
                        case a.ValueMatchType.CONTAINS:
                            return e.includes(t);
                        case a.ValueMatchType.EXACT:
                            return e === this.conditionValue;
                        case a.ValueMatchType.REGULAR_EXPRESSION:
                            return s.Parser.parseRegExp(t).test(e);
                        case a.ValueMatchType.LOWER:
                            return +e < +this.conditionValue;
                        case a.ValueMatchType.EQUAL:
                            return +e == +this.conditionValue;
                        case a.ValueMatchType.GREATER:
                            return +e > +this.conditionValue;
                        case a.ValueMatchType.TRUE:
                            return "true" === e.toLowerCase();
                        case a.ValueMatchType.FALSE:
                            return "false" === e.toLowerCase();
                        default:
                            return !1
                    }
                }
                parseArray(e) {
                    try {
                        let t = JSON.parse(e);
                        if (Array.isArray(t)) return (0, n.Ok)(t)
                    } catch (t) {
                        return (0, n.Err)(new o.KameleoonError(o.KameleoonException.AmongValuesCheck, t, e))
                    }
                    return (0, n.Ok)([])
                }
                parseRange(e) {
                    return e && 2 === e.length ? (0, n.Ok)(e) : (0, n.Err)(new o.KameleoonError(o.KameleoonException.RangeCheck, e))
                }
            }
            t.CustomData = l
        },
        27262: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Device = void 0;
            var n = r(97144),
                i = r(85550);
            class o {
                constructor(e) {
                    var t, r, n;
                    let {
                        device: i
                    } = e;
                    r = void 0, (t = "symbol" == typeof(n = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t = "device", "string")) ? n : n + "") in this ? Object.defineProperty(this, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[t] = r, this.device = i
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.Device];
                    if (r) {
                        let {
                            device: e
                        } = r;
                        return (0, n.Ok)(e === this.device)
                    }
                    return (0, n.Ok)(!1)
                }
            }
            t.Device = o
        },
        55864: function(e, t, r) {
            "use strict";
            var n = r(97144);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ExclusiveCampaign = void 0;
            class i {
                evaluate(e) {
                    let {
                        variationData: t,
                        experimentId: r
                    } = e, i = Object.keys(t), o = !i.length, a = 1 === i.length && i[0] === r + "";
                    return (0, n.Ok)(o || a)
                }
            }
            t.ExclusiveCampaign = i
        },
        59057: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.FirstVisit = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(95637),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    let {
                        matchType: t,
                        count: r,
                        unitOfTime: n
                    } = e;
                    s(this, "matchType", void 0), s(this, "conditionValue", void 0), s(this, "timeUnit", void 0), this.matchType = t, this.conditionValue = r, this.timeUnit = n
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.VisitsData];
                    if (!(null != r && r.visits.length)) return (0, n.Ok)(!1);
                    let o = r.visits[0];
                    return (0, n.Ok)(this.checkCondition(o))
                }
                checkCondition(e) {
                    if (!this.matchType || "number" != typeof this.conditionValue || !this.timeUnit) return !1;
                    let t = Date.now() - e,
                        r = o.Utilities.convertTimeUnit(t, this.timeUnit);
                    switch (this.matchType) {
                        case a.MatchType.GREATER:
                            return r > this.conditionValue;
                        case a.MatchType.LOWER:
                            return r < this.conditionValue;
                        default:
                            return !1
                    }
                }
            }
            t.FirstVisit = u
        },
        80615: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.GeolocationCondition = void 0;
            var n = r(97144),
                i = r(85550);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    let {
                        country: t,
                        region: r,
                        city: n
                    } = e;
                    o(this, "country", void 0), o(this, "region", void 0), o(this, "city", void 0), this.country = t, this.region = r, this.city = n
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.GeolocationData];
                    if (r) {
                        let {
                            country: e,
                            region: t,
                            city: i
                        } = r, [o, a, s] = [this.country, this.region, this.city];
                        if (!o || !e) return (0, n.Ok)(!1);
                        let u = e.toLowerCase() === o.toLowerCase() && (!a || (null == t ? void 0 : t.toLowerCase()) === a.toLowerCase()) && (!s || (null == i ? void 0 : i.toLowerCase()) === s.toLowerCase());
                        return (0, n.Ok)(u)
                    }
                    return (0, n.Ok)(!1)
                }
            }
            t.GeolocationCondition = a
        },
        34077: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "ApplicationVersion", {
                enumerable: !0,
                get: function() {
                    return D.ApplicationVersion
                }
            }), Object.defineProperty(t, "Browser", {
                enumerable: !0,
                get: function() {
                    return u.Browser
                }
            }), Object.defineProperty(t, "ConditionDataType", {
                enumerable: !0,
                get: function() {
                    return o.ConditionDataType
                }
            }), Object.defineProperty(t, "ConditionFactory", {
                enumerable: !0,
                get: function() {
                    return i.ConditionFactory
                }
            }), Object.defineProperty(t, "ConditionType", {
                enumerable: !0,
                get: function() {
                    return o.ConditionType
                }
            }), Object.defineProperty(t, "Conversion", {
                enumerable: !0,
                get: function() {
                    return d.Conversion
                }
            }), Object.defineProperty(t, "ConversionLikelihood", {
                enumerable: !0,
                get: function() {
                    return _.ConversionLikelihood
                }
            }), Object.defineProperty(t, "Cookie", {
                enumerable: !0,
                get: function() {
                    return v.Cookie
                }
            }), Object.defineProperty(t, "CustomData", {
                enumerable: !0,
                get: function() {
                    return a.CustomData
                }
            }), Object.defineProperty(t, "Device", {
                enumerable: !0,
                get: function() {
                    return n.Device
                }
            }), Object.defineProperty(t, "ExclusiveCampaign", {
                enumerable: !0,
                get: function() {
                    return s.ExclusiveCampaign
                }
            }), Object.defineProperty(t, "FirstVisit", {
                enumerable: !0,
                get: function() {
                    return E.FirstVisit
                }
            }), Object.defineProperty(t, "GeolocationCondition", {
                enumerable: !0,
                get: function() {
                    return m.GeolocationCondition
                }
            }), Object.defineProperty(t, "LastVisit", {
                enumerable: !0,
                get: function() {
                    return S.LastVisit
                }
            }), Object.defineProperty(t, "NewVisitor", {
                enumerable: !0,
                get: function() {
                    return C.NewVisitor
                }
            }), Object.defineProperty(t, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return h.OperatingSystem
                }
            }), Object.defineProperty(t, "PageTitle", {
                enumerable: !0,
                get: function() {
                    return c.PageTitle
                }
            }), Object.defineProperty(t, "PageUrl", {
                enumerable: !0,
                get: function() {
                    return l.PageUrl
                }
            }), Object.defineProperty(t, "PreviousPage", {
                enumerable: !0,
                get: function() {
                    return b.PreviousPage
                }
            }), Object.defineProperty(t, "SameDayVisits", {
                enumerable: !0,
                get: function() {
                    return O.SameDayVisits
                }
            }), Object.defineProperty(t, "SdkLanguage", {
                enumerable: !0,
                get: function() {
                    return p.SdkLanguage
                }
            }), Object.defineProperty(t, "Segment", {
                enumerable: !0,
                get: function() {
                    return y.Segment
                }
            }), Object.defineProperty(t, "TargetFeatureFlag", {
                enumerable: !0,
                get: function() {
                    return g.TargetFeatureFlag
                }
            }), Object.defineProperty(t, "VisitedPages", {
                enumerable: !0,
                get: function() {
                    return T.VisitedPages
                }
            }), Object.defineProperty(t, "VisitorCode", {
                enumerable: !0,
                get: function() {
                    return f.VisitorCode
                }
            }), Object.defineProperty(t, "Visits", {
                enumerable: !0,
                get: function() {
                    return P.Visits
                }
            });
            var n = r(27262),
                i = r(33319),
                o = r(10167),
                a = r(32040),
                s = r(55864),
                u = r(28813),
                l = r(42977),
                c = r(87149),
                d = r(79124),
                f = r(71834),
                p = r(49337),
                g = r(19746),
                v = r(24186),
                h = r(19027),
                m = r(80615),
                y = r(58111),
                b = r(16212),
                T = r(65656),
                E = r(59057),
                S = r(8739),
                P = r(18283),
                O = r(36547),
                C = r(82011),
                D = r(2966),
                _ = r(9254)
        },
        8739: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.LastVisit = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(95637),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    let {
                        matchType: t,
                        count: r,
                        unitOfTime: n
                    } = e;
                    s(this, "matchType", void 0), s(this, "conditionValue", void 0), s(this, "timeUnit", void 0), this.matchType = t, this.conditionValue = r, this.timeUnit = n
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.VisitsData];
                    if (!(null != r && r.visits.length)) return (0, n.Ok)(!1);
                    let {
                        visits: o
                    } = r, a = o[o.length - 1];
                    return (0, n.Ok)(this.checkCondition(a))
                }
                checkCondition(e) {
                    if (!this.matchType || "number" != typeof this.conditionValue || !this.timeUnit) return !1;
                    let t = Date.now() - e,
                        r = o.Utilities.convertTimeUnit(t, this.timeUnit);
                    switch (this.matchType) {
                        case a.MatchType.GREATER:
                            return r > this.conditionValue;
                        case a.MatchType.LOWER:
                            return r < this.conditionValue;
                        default:
                            return !1
                    }
                }
            }
            t.LastVisit = u
        },
        82011: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.NewVisitor = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(2748),
                a = r(31600);
            class s {
                constructor(e) {
                    var t, r, n;
                    let {
                        visitorType: i
                    } = e;
                    r = void 0, (t = "symbol" == typeof(n = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t = "visitorType", "string")) ? n : n + "") in this ? Object.defineProperty(this, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[t] = r, this.visitorType = i
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.VisitsData];
                    if (!r || !this.visitorType) return (0, n.Ok)(!1);
                    let {
                        visits: s
                    } = r, u = !s.length;
                    switch (this.visitorType) {
                        case a.VisitorType.NEW:
                            return (0, n.Ok)(u);
                        case a.VisitorType.RETURNING:
                            return (0, n.Ok)(!u);
                        default:
                            (0, o.exhaustCheck)(this.visitorType)
                    }
                }
            }
            t.NewVisitor = s
        },
        19027: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.OperatingSystem = void 0;
            var n = r(97144),
                i = r(85550);
            class o {
                constructor(e) {
                    var t, r, n;
                    let {
                        os: i
                    } = e;
                    r = void 0, (t = "symbol" == typeof(n = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t = "operatingSystem", "string")) ? n : n + "") in this ? Object.defineProperty(this, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[t] = r, this.operatingSystem = i
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.OperatingSystem];
                    if (r) {
                        let {
                            operatingSystem: e
                        } = r;
                        return (0, n.Ok)(e === this.operatingSystem)
                    }
                    return (0, n.Ok)(!1)
                }
            }
            t.OperatingSystem = o
        },
        87149: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.PageTitle = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(95637),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    let {
                        matchType: t,
                        title: r
                    } = e;
                    s(this, "matchType", void 0), s(this, "conditionValue", void 0), this.matchType = t, this.conditionValue = r
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.PageView];
                    return r ? (0, n.Ok)(Object.values(r).some(e => this.checkCondition(e.title))) : (0, n.Ok)(!1)
                }
                checkCondition(e) {
                    if (!this.matchType || !this.conditionValue) return !1;
                    switch (this.matchType) {
                        case a.MatchType.CONTAINS:
                            return e.includes(this.conditionValue);
                        case a.MatchType.EXACT:
                            return e === this.conditionValue;
                        case a.MatchType.REGULAR_EXPRESSION:
                            return o.Parser.parseRegExp(this.conditionValue).test(e);
                        default:
                            return !1
                    }
                }
            }
            t.PageTitle = u
        },
        42977: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.PageUrl = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(95637),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    let {
                        matchType: t,
                        url: r
                    } = e;
                    s(this, "matchType", void 0), s(this, "conditionValue", void 0), this.matchType = t, this.conditionValue = r
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.PageView];
                    return r ? (0, n.Ok)(Object.keys(r).some(e => this.checkCondition(e))) : (0, n.Ok)(!1)
                }
                checkCondition(e) {
                    if (!this.matchType || !this.conditionValue) return !1;
                    switch (this.matchType) {
                        case a.MatchType.CONTAINS:
                            return e.includes(this.conditionValue);
                        case a.MatchType.EXACT:
                            return e === this.conditionValue;
                        case a.MatchType.REGULAR_EXPRESSION:
                            return o.Parser.parseRegExp(this.conditionValue).test(e);
                        default:
                            return !1
                    }
                }
            }
            t.PageUrl = u
        },
        16212: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.PreviousPage = void 0;
            var n = r(97144),
                i = r(95637),
                o = r(85550),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    let {
                        matchType: t,
                        url: r
                    } = e;
                    s(this, "conditionValue", void 0), s(this, "matchType", void 0), this.conditionValue = r, this.matchType = t
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[o.KameleoonData.PageView];
                    if (!r) return (0, n.Ok)(!1);
                    let i = this.getSecondLatestPageView(Object.values(r));
                    if (!i) return (0, n.Ok)(!1);
                    let a = i.urlAddress;
                    return (0, n.Ok)(this.checkCondition(a))
                }
                checkCondition(e) {
                    if (!this.matchType || !this.conditionValue) return !1;
                    switch (this.matchType) {
                        case a.MatchType.CONTAINS:
                            return e.includes(this.conditionValue);
                        case a.MatchType.EXACT:
                            return e === this.conditionValue;
                        case a.MatchType.REGULAR_EXPRESSION:
                            return i.Parser.parseRegExp(this.conditionValue).test(e);
                        default:
                            return !1
                    }
                }
                getSecondLatestPageView(e) {
                    let t, r;
                    if (!(2 > e.length)) return e.forEach(e => {
                        let n = e.timestamps[e.timestamps.length - 1].time;
                        return t ? n > t.timestamps[t.timestamps.length - 1].time ? (r = t, void(t = e)) : void(n > (r ? r.timestamps[r.timestamps.length - 1].time : 0) && (r = e)) : void(t = e)
                    }), r
                }
            }
            t.PreviousPage = u
        },
        36547: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.SameDayVisits = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(31600);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        matchType: t,
                        visitCount: r
                    } = e;
                    a(this, "matchType", void 0), a(this, "conditionValue", void 0), this.matchType = t, this.conditionValue = r
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.VisitsData];
                    if (!r) return (0, n.Ok)(!1);
                    let o = 0,
                        a = new Date().setHours(0, 0, 0, 0),
                        {
                            visits: s
                        } = r;
                    return s.forEach(e => {
                        e > a && o++
                    }), o += 1, (0, n.Ok)(this.checkCondition(o))
                }
                checkCondition(e) {
                    if (!this.matchType || "number" != typeof this.conditionValue) return !1;
                    switch (this.matchType) {
                        case o.MatchType.EQUAL:
                            return e === this.conditionValue;
                        case o.MatchType.GREATER:
                            return e > this.conditionValue;
                        case o.MatchType.LOWER:
                            return e < this.conditionValue;
                        default:
                            return !1
                    }
                }
            }
            t.SameDayVisits = s
        },
        49337: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.SdkLanguage = void 0;
            var n = r(97144),
                i = r(95637);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e) {
                    let {
                        sdkLanguage: t,
                        version: r,
                        versionMatchType: n
                    } = e;
                    o(this, "sdkLanguage", void 0), o(this, "conditionValue", void 0), o(this, "versionMatchType", void 0), this.sdkLanguage = t, this.conditionValue = r, this.versionMatchType = n
                }
                evaluate(e) {
                    let {
                        sdkInfo: t
                    } = e;
                    return this.checkCondition(t)
                }
                checkCondition(e) {
                    let {
                        type: t,
                        version: r
                    } = e;
                    if (!this.sdkLanguage) return (0, n.Ok)(!1);
                    if ("string" != typeof this.conditionValue) return (0, n.Ok)(t === this.sdkLanguage);
                    if (!this.versionMatchType) return (0, n.Ok)(!1);
                    let o = i.Utilities.compareSemVer({
                        version: r,
                        compareVersion: this.conditionValue,
                        operator: this.versionMatchType
                    });
                    return o.ok ? (0, n.Ok)(t === this.sdkLanguage && o.data) : (0, n.Err)(o.error)
                }
            }
            t.SdkLanguage = a
        },
        58111: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Segment = void 0;
            var n = r(97144),
                i = r(90763);
            class o {
                constructor(e) {
                    var t, r, n;
                    let {
                        segmentId: i
                    } = e;
                    r = void 0, (t = "symbol" == typeof(n = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t = "segmentId", "string")) ? n : n + "") in this ? Object.defineProperty(this, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[t] = r, this.segmentId = i
                }
                evaluate(e) {
                    let {
                        segments: t,
                        trees: r
                    } = e;
                    if (!this.segmentId) return (0, n.Ok)(!1);
                    let o = null == t ? void 0 : t.get(this.segmentId.toString());
                    if (!o) return (0, n.Ok)(!1);
                    let a = null == r ? void 0 : r.get(this.segmentId.toString());
                    return a ? a.evaluate(e) : new i.Tree(o).evaluate(e)
                }
            }
            t.Segment = o
        },
        19746: function(e, t, r) {
            "use strict";
            var n = r(97144);

            function i(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.TargetFeatureFlag = void 0;
            class o {
                constructor(e) {
                    let {
                        featureFlagId: t,
                        variationKey: r,
                        ruleId: n
                    } = e;
                    i(this, "featureId", void 0), i(this, "ruleId", void 0), i(this, "variationKey", void 0), this.featureId = t, this.ruleId = n, this.variationKey = r
                }
                evaluate(e) {
                    var t, r, i, o;
                    let {
                        variationData: a,
                        ruleMap: s
                    } = e;
                    if (!this.featureId || !s) return (0, n.Ok)(!1);
                    if (this.featureId && !this.ruleId && !this.variationKey) {
                        for (let [e, r] of s) {
                            let {
                                featureId: e,
                                experimentId: i
                            } = r;
                            if (e === this.featureId && "number" == typeof(null === (t = a[i]) || void 0 === t ? void 0 : t.variationId)) return (0, n.Ok)(!0)
                        }
                        return (0, n.Ok)(!1)
                    }
                    if (this.featureId && this.ruleId) {
                        let e = s.get(this.ruleId);
                        if (!e) return (0, n.Ok)(!1);
                        let {
                            experimentId: t,
                            variations: o
                        } = e;
                        if (this.variationKey) {
                            let e = o.get(this.variationKey);
                            return (0, n.Ok)(!!e && (null === (i = a[t]) || void 0 === i ? void 0 : i.variationId) === e)
                        }
                        return (0, n.Ok)(null !== (r = a[e.experimentId]) && void 0 !== r && r.variationId)
                    }
                    if (this.featureId && !this.ruleId && this.variationKey)
                        for (let [e, t] of s) {
                            let {
                                featureId: e,
                                experimentId: r,
                                variations: i
                            } = t;
                            if (e === this.featureId && i.has(this.variationKey)) {
                                let e = i.get(this.variationKey);
                                return (0, n.Ok)(!!e && (null === (o = a[r]) || void 0 === o ? void 0 : o.variationId) === e)
                            }
                        }
                    return (0, n.Ok)(!1)
                }
            }
            t.TargetFeatureFlag = o
        },
        10167: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        65656: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VisitedPages = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(31600);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        matchType: t,
                        pageCount: r
                    } = e;
                    a(this, "conditionValue", void 0), a(this, "matchType", void 0), this.matchType = t, this.conditionValue = r
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.PageView];
                    if (!r) return (0, n.Ok)(!1);
                    let o = 0;
                    return Object.values(r).forEach(e => {
                        o += e.timestamps.length
                    }), (0, n.Ok)(this.checkCondition(o))
                }
                checkCondition(e) {
                    if (!this.matchType || "number" != typeof this.conditionValue) return !1;
                    switch (this.matchType) {
                        case o.MatchType.EQUAL:
                            return e === this.conditionValue;
                        case o.MatchType.GREATER:
                            return e > this.conditionValue;
                        case o.MatchType.LOWER:
                            return e < this.conditionValue;
                        default:
                            return !1
                    }
                }
            }
            t.VisitedPages = s
        },
        71834: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VisitorCode = void 0;
            var n = r(97144),
                i = r(95637),
                o = r(31600);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        visitorCode: t,
                        matchType: r
                    } = e;
                    a(this, "matchType", void 0), a(this, "conditionValue", void 0), this.matchType = r, this.conditionValue = t
                }
                evaluate(e) {
                    let {
                        visitorCode: t
                    } = e;
                    return (0, n.Ok)(this.checkCondition(t))
                }
                checkCondition(e) {
                    if (!this.matchType || !this.conditionValue) return !1;
                    switch (this.matchType) {
                        case o.MatchType.CONTAINS:
                            return e.includes(this.conditionValue);
                        case o.MatchType.EXACT:
                            return e === this.conditionValue;
                        case o.MatchType.REGULAR_EXPRESSION:
                            return i.Parser.parseRegExp(this.conditionValue).test(e);
                        default:
                            return !1
                    }
                }
            }
            t.VisitorCode = s
        },
        18283: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Visits = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(31600);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        matchType: t,
                        visitCount: r
                    } = e;
                    a(this, "matchType", void 0), a(this, "conditionValue", void 0), this.matchType = t, this.conditionValue = r
                }
                evaluate(e) {
                    let {
                        targetingData: t
                    } = e, r = null == t ? void 0 : t[i.KameleoonData.VisitsData];
                    if (!r) return (0, n.Ok)(!1);
                    let o = r.visits.length + 1;
                    return (0, n.Ok)(this.checkCondition(o))
                }
                checkCondition(e) {
                    if (!this.matchType || "number" != typeof this.conditionValue) return !1;
                    switch (this.matchType) {
                        case o.MatchType.EQUAL:
                            return e === this.conditionValue;
                        case o.MatchType.GREATER:
                            return e > this.conditionValue;
                        case o.MatchType.LOWER:
                            return e < this.conditionValue;
                        default:
                            return !1
                    }
                }
            }
            t.Visits = s
        },
        29670: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "Browser", {
                enumerable: !0,
                get: function() {
                    return o.Browser
                }
            }), Object.defineProperty(t, "ConditionFactory", {
                enumerable: !0,
                get: function() {
                    return o.ConditionFactory
                }
            }), Object.defineProperty(t, "Conversion", {
                enumerable: !0,
                get: function() {
                    return o.Conversion
                }
            }), Object.defineProperty(t, "ConversionLikelihood", {
                enumerable: !0,
                get: function() {
                    return o.ConversionLikelihood
                }
            }), Object.defineProperty(t, "Cookie", {
                enumerable: !0,
                get: function() {
                    return o.Cookie
                }
            }), Object.defineProperty(t, "CustomData", {
                enumerable: !0,
                get: function() {
                    return o.CustomData
                }
            }), Object.defineProperty(t, "DereferencedTargetingDataType", {
                enumerable: !0,
                get: function() {
                    return i.DereferencedTargetingDataType
                }
            }), Object.defineProperty(t, "Device", {
                enumerable: !0,
                get: function() {
                    return o.Device
                }
            }), Object.defineProperty(t, "EvaluationDataType", {
                enumerable: !0,
                get: function() {
                    return i.EvaluationDataType
                }
            }), Object.defineProperty(t, "ExclusiveCampaign", {
                enumerable: !0,
                get: function() {
                    return o.ExclusiveCampaign
                }
            }), Object.defineProperty(t, "FirstVisit", {
                enumerable: !0,
                get: function() {
                    return o.FirstVisit
                }
            }), Object.defineProperty(t, "GeolocationCondition", {
                enumerable: !0,
                get: function() {
                    return o.GeolocationCondition
                }
            }), Object.defineProperty(t, "LastVisit", {
                enumerable: !0,
                get: function() {
                    return o.LastVisit
                }
            }), Object.defineProperty(t, "MatchType", {
                enumerable: !0,
                get: function() {
                    return i.MatchType
                }
            }), Object.defineProperty(t, "MatchTypeVariation", {
                enumerable: !0,
                get: function() {
                    return i.MatchTypeVariation
                }
            }), Object.defineProperty(t, "NewVisitor", {
                enumerable: !0,
                get: function() {
                    return o.NewVisitor
                }
            }), Object.defineProperty(t, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return o.OperatingSystem
                }
            }), Object.defineProperty(t, "Operator", {
                enumerable: !0,
                get: function() {
                    return i.Operator
                }
            }), Object.defineProperty(t, "PageTitle", {
                enumerable: !0,
                get: function() {
                    return o.PageTitle
                }
            }), Object.defineProperty(t, "PageUrl", {
                enumerable: !0,
                get: function() {
                    return o.PageUrl
                }
            }), Object.defineProperty(t, "PreviousPage", {
                enumerable: !0,
                get: function() {
                    return o.PreviousPage
                }
            }), Object.defineProperty(t, "SameDayVisits", {
                enumerable: !0,
                get: function() {
                    return o.SameDayVisits
                }
            }), Object.defineProperty(t, "SdkLanguage", {
                enumerable: !0,
                get: function() {
                    return o.SdkLanguage
                }
            }), Object.defineProperty(t, "Segment", {
                enumerable: !0,
                get: function() {
                    return o.Segment
                }
            }), Object.defineProperty(t, "SegmentType", {
                enumerable: !0,
                get: function() {
                    return i.SegmentType
                }
            }), Object.defineProperty(t, "TargetFeatureFlag", {
                enumerable: !0,
                get: function() {
                    return o.TargetFeatureFlag
                }
            }), Object.defineProperty(t, "TargetingDataType", {
                enumerable: !0,
                get: function() {
                    return i.TargetingDataType
                }
            }), Object.defineProperty(t, "TargetingType", {
                enumerable: !0,
                get: function() {
                    return i.TargetingType
                }
            }), Object.defineProperty(t, "Tree", {
                enumerable: !0,
                get: function() {
                    return n.Tree
                }
            }), Object.defineProperty(t, "ValueMatchType", {
                enumerable: !0,
                get: function() {
                    return i.ValueMatchType
                }
            }), Object.defineProperty(t, "VersionMatchType", {
                enumerable: !0,
                get: function() {
                    return i.VersionMatchType
                }
            }), Object.defineProperty(t, "VisitedPages", {
                enumerable: !0,
                get: function() {
                    return o.VisitedPages
                }
            }), Object.defineProperty(t, "VisitorCode", {
                enumerable: !0,
                get: function() {
                    return o.VisitorCode
                }
            }), Object.defineProperty(t, "VisitorReference", {
                enumerable: !0,
                get: function() {
                    return i.VisitorReference
                }
            }), Object.defineProperty(t, "Visits", {
                enumerable: !0,
                get: function() {
                    return o.Visits
                }
            });
            var n = r(90763),
                i = r(31600),
                o = r(34077)
        },
        57858: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Node = void 0;
            var n = r(34077),
                i = r(31600);

            function o(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class a {
                constructor(e, t, r) {
                    if (o(this, "nodeValue", void 0), o(this, "nodeError", void 0), o(this, "leftChild", void 0), o(this, "rightChild", void 0), o(this, "inverseResult", !1), this.isOperator(e)) this.nodeValue = e;
                    else {
                        let t = n.ConditionFactory.createCondition(e);
                        this.inverseResult = !e.isInclude && 0, t.ok ? this.nodeValue = t.data : this.nodeError = t.error
                    }
                    this.leftChild = t, this.rightChild = r
                }
                get value() {
                    return this.nodeValue
                }
                get error() {
                    return this.nodeError
                }
                get left() {
                    return this.leftChild
                }
                get right() {
                    return this.rightChild
                }
                get inverse() {
                    return this.inverseResult
                }
                isOperator(e) {
                    return e === i.Operator.And || e === i.Operator.Or
                }
            }
            t.Node = a
        },
        90763: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Tree = void 0;
            var n = r(97144),
                i = r(2748),
                o = r(57858),
                a = r(31600);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e) {
                    s(this, "tree", void 0), s(this, "error", null), s(this, "targetingTypes", new Set);
                    let {
                        nestedConditions: t,
                        topLevelOperators: r
                    } = this.flattenSegment(e), n = t.map(e => {
                        let {
                            conditions: t,
                            operators: r
                        } = e, n = t.map(e => (this.targetingTypes.add(e.targetingType), new o.Node(e)));
                        return this.buildTree(n, r)
                    });
                    this.tree = this.buildTree(n, r)
                }
                evaluate(e) {
                    let t = this.evaluateNode(this.tree, e);
                    return this.error ? (0, n.Err)(this.error) : (0, n.Ok)(t)
                }
                hasTargetingType(e) {
                    return this.targetingTypes.has(e)
                }
                evaluateNode(e, t) {
                    if (this.isLeafNode(e)) {
                        if (e.error) return e.error.type === i.KameleoonException.TargetingCondition;
                        let r = e.value.evaluate(t);
                        return r.ok ? e.inverse ? !r.data : r.data : (this.error = r.error, !1)
                    }
                    if (this.isNonLeafNode(e)) switch (e.value) {
                        case a.Operator.And:
                            return this.evaluateNode(e.left, t) && this.evaluateNode(e.right, t);
                        case a.Operator.Or:
                            return this.evaluateNode(e.left, t) || this.evaluateNode(e.right, t)
                    }
                    return !1
                }
                isLeafNode(e) {
                    return !(e.left && e.right)
                }
                isNonLeafNode(e) {
                    return !!(e.left && e.right && (e.value === a.Operator.Or || e.value === a.Operator.And))
                }
                buildTree(e, t) {
                    if (1 === e.length) return e[0];
                    for (let r of t) {
                        let t = e.shift(),
                            n = e.shift(),
                            i = new o.Node(r, t, n);
                        e.unshift(i)
                    }
                    return e[0]
                }
                flattenSegment(e) {
                    let {
                        firstLevel: t,
                        firstLevelOrOperators: r
                    } = e.conditionsData, n = [];
                    return t.forEach(e => {
                        let {
                            conditions: t,
                            orOperators: r
                        } = e, i = {
                            operators: this.convertOperators(r),
                            conditions: t
                        };
                        n.push(i)
                    }), {
                        topLevelOperators: this.convertOperators(r),
                        nestedConditions: n
                    }
                }
                convertOperators(e) {
                    return e.map(e => e ? a.Operator.Or : a.Operator.And)
                }
            }
            t.Tree = u
        },
        31600: function(e, t) {
            "use strict";
            var r, n, i, o, a, s, u, l, c;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VisitorType = t.VersionMatchType = t.ValueMatchType = t.TargetingType = t.Operator = t.NameMatchType = t.MatchTypeVariation = t.MatchTypeTest = t.MatchType = void 0, t.Operator = ((r = {}).And = "AND", r.Or = "OR", r), t.ValueMatchType = ((n = {}).TRUE = "TRUE", n.FALSE = "FALSE", n.EXACT = "EXACT", n.CONTAINS = "CONTAINS", n.REGULAR_EXPRESSION = "REGULAR_EXPRESSION", n.EQUAL = "EQUAL", n.LOWER = "LOWER", n.GREATER = "GREATER", n.UNDEFINED = "UNDEFINED", n.AMONG_VALUES = "AMONG_VALUES", n.RANGE = "RANGE", n), t.VisitorType = ((i = {}).NEW = "NEW", i.RETURNING = "RETURNING", i), t.MatchTypeVariation = ((o = {}).ANY = "ANY", o.EXACT = "EXACT", o), t.MatchTypeTest = ((a = {}).ALL = "ALL", a.TEST = "TEST", a.PERSO = "PERSO", a), t.MatchType = ((s = {}).EXACT = "EXACT", s.CONTAINS = "CONTAINS", s.REGULAR_EXPRESSION = "REGULAR_EXPRESSION", s.GREATER = "GREATER", s.EQUAL = "EQUAL", s.LOWER = "LOWER", s), t.VersionMatchType = ((u = {}).GREATER = "GREATER", u.EQUAL = "EQUAL", u.LOWER = "LOWER", u), t.NameMatchType = ((l = {}).EXACT = "EXACT", l.CONTAINS = "CONTAINS", l.REGULAR_EXPRESSION = "REGULAR_EXPRESSION", l.OPTIONAL = "OPTIONAL", l), t.TargetingType = ((c = {}).PAGE_URL = "PAGE_URL", c.PAGE_TITLE = "PAGE_TITLE", c.LANDING_PAGE = "LANDING_PAGE", c.ORIGIN = "ORIGIN", c.ORIGIN_TYPE = "ORIGIN_TYPE", c.REFERRERS = "REFERRERS", c.NEW_VISITORS = "NEW_VISITORS", c.INTERESTS = "INTERESTS", c.BROWSER_LANGUAGE = "BROWSER_LANGUAGE", c.GEOLOCATION = "GEOLOCATION", c.DEVICE_TYPE = "DEVICE_TYPE", c.SCREEN_DIMENSION = "SCREEN_DIMENSION", c.VISITOR_IP = "VISITOR_IP", c.AD_BLOCKER = "AD_BLOCKER", c.PREVIOUS_PAGE = "PREVIOUS_PAGE", c.KEY_PAGES = "KEY_PAGES", c.PAGE_VIEWS = "PAGE_VIEWS", c.FIRST_VISIT = "FIRST_VISIT", c.LAST_VISIT = "LAST_VISIT", c.ACTIVE_SESSION = "ACTIVE_SESSION", c.TIME_SINCE_PAGE_LOAD = "TIME_SINCE_PAGE_LOAD", c.SAME_DAY_VISITS = "SAME_DAY_VISITS", c.VISITS = "VISITS", c.VISITS_BY_PAGE = "VISITS_BY_PAGE", c.VISITOR_CODE = "VISITOR_CODE", c.SDK_LANGUAGE = "SDK_LANGUAGE", c.INTERNAL_SEARCH_KEYWORDS = "INTERNAL_SEARCH_KEYWORDS", c.TABS_ON_SITE = "TABS_ON_SITE", c.CONVERSION_PROBABILITY = "CONVERSION_PROBABILITY", c.HEAT_SLICE = "HEAT_SLICE", c.SKY_STATUS = "SKY_STATUS", c.TEMPERATURE = "TEMPERATURE", c.DAY_NIGHT = "DAY_NIGHT", c.FORECAST_SKY_STATUS = "FORECAST_SKY_STATUS", c.FORECAST_TEMPERATURE = "FORECAST_TEMPERATURE", c.DAY_OF_WEEK = "DAY_OF_WEEK", c.TIME_RANGE = "TIME_RANGE", c.HOUR_MINUTE_RANGE = "HOUR_MINUTE_RANGE", c.JS_CODE = "JS_CODE", c.COOKIE = "COOKIE", c.EVENT = "EVENT", c.BROWSER = "BROWSER", c.OPERATING_SYSTEM = "OPERATING_SYSTEM", c.DOM_ELEMENT = "DOM_ELEMENT", c.MOUSE_OUT = "MOUSE_OUT", c.TARGET_EXPERIMENT = "TARGET_EXPERIMENT", c.TARGET_FEATURE_FLAG = "TARGET_FEATURE_FLAG", c.TARGET_PERSONALIZATION = "TARGET_PERSONALIZATION", c.EXCLUSIVE_EXPERIMENT = "EXCLUSIVE_EXPERIMENT", c.EXCLUSIVE_FEATURE_FLAG = "EXCLUSIVE_FEATURE_FLAG", c.CONVERSIONS = "CONVERSIONS", c.CUSTOM_DATUM = "CUSTOM_DATUM", c.YSANCE_SEGMENT = "YSANCE_SEGMENT", c.SEGMENT = "SEGMENT", c.YSANCE_ATTRIBUT = "YSANCE_ATTRIBUT", c.TEALIUM_BADGE = "TEALIUM_BADGE", c.TEALIUM_AUDIENCE = "TEALIUM_AUDIENCE", c.PRICE_OF_DISPLAYED_PAGE = "PRICE_OF_DISPLAYED_PAGE", c.NUMBER_OF_VISITED_PAGES = "NUMBER_OF_VISITED_PAGES", c.VISITED_PAGES = "VISITED_PAGES", c.CUSTOM = "CUSTOM", c.EXPLICIT_TRIGGER = "EXPLICIT_TRIGGER", c.APPLICATION_VERSION = "APPLICATION_VERSION", c)
        },
        34139: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.BodyProvider = void 0;
            var n = r(97144),
                i = r(85550),
                o = r(95949),
                a = r(95637),
                s = r(50656);

            function u(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class l {
                constructor(e) {
                    u(this, "prng", void 0), u(this, "currentSize", 0), u(this, "resultBody", []), u(this, "hasUserAgent", !1), u(this, "trackingVisitors", {}), this.prng = e
                }
                getTrackingBody() {
                    let e = {
                        body: this.resultBody.join("\n"),
                        hasUserAgent: this.hasUserAgent
                    };
                    return this.cleanup(), e
                }
                addData(e) {
                    let {
                        visitorCode: t,
                        variationData: r,
                        visitorData: n,
                        userAgent: i,
                        isConsentProvided: o,
                        isMappingIdentifier: a
                    } = e, s = [], u = this.getVariationDataLines(r), l = this.getVisitorDataLines(n);
                    return s.push(...l, ...u), this.addVisitorTrackingLines({
                        visitorCode: t,
                        lines: s,
                        userAgent: i,
                        isConsentProvided: o,
                        isMappingIdentifier: a
                    })
                }
                getVisitorDataLines(e) {
                    let t = [];
                    for (let r of e) {
                        let e;
                        if (r.data.type === i.KameleoonData.Conversion || r.data.type === i.KameleoonData.PageView) {
                            let t = r.data.nonce;
                            t ? e = t : (e = a.Utilities.getNonce(this.prng), r.data.nonce = e)
                        }
                        e || (e = a.Utilities.getNonce(this.prng)), t.push(r.url + o.UrlParameter.Nonce + e)
                    }
                    return t
                }
                getVariationDataLines(e) {
                    let t = [];
                    return e.forEach(e => {
                        t.push(o.UrlEventType.Experiment + o.UrlParameter.Id + e.experimentId + o.UrlParameter.VariationId + e.variationId + o.UrlParameter.Nonce + a.Utilities.getNonce(this.prng))
                    }), t
                }
                prepareVisitorBody(e) {
                    let t = this.trackingVisitors[e];
                    if (!t) return (0, n.Err)();
                    let {
                        lines: r,
                        userAgent: i,
                        isMappingIdentifier: a,
                        isConsentProvided: s
                    } = t, u = this.getIdentifier(e, a);
                    if (r.length) r.forEach((e, t) => {
                        r[t] = e + u
                    });
                    else if (s) {
                        let e = this.getActivityLine();
                        r.push(e + u)
                    }
                    i && r.length && (r[0] += o.UrlParameter.UserAgent + i, this.hasUserAgent = !0);
                    let l = this.checkSize(r);
                    return l.ok && this.resultBody.push(...r), l
                }
                cleanup() {
                    this.currentSize = 0, this.resultBody = [], this.hasUserAgent = !1, this.trackingVisitors = {}
                }
                checkSize(e) {
                    let t;
                    return (t = 0 + e.reduce((e, t) => e + t.length * s.SYMBOL_SIZE, 0)) + this.currentSize > s.MAX_BODY_SIZE ? (0, n.Err)() : (this.currentSize += t, (0, n.Ok)())
                }
                addVisitorTrackingLines(e) {
                    let {
                        visitorCode: t,
                        lines: r,
                        userAgent: n,
                        isConsentProvided: i,
                        isMappingIdentifier: o
                    } = e;
                    return this.trackingVisitors[t] ? (n && (this.trackingVisitors[t].userAgent = n), this.trackingVisitors[t].lines.push(...r)) : this.trackingVisitors[t] = {
                        isMappingIdentifier: o,
                        isConsentProvided: i,
                        userAgent: n,
                        lines: r
                    }, this.prepareVisitorBody(t)
                }
                getActivityLine() {
                    return o.UrlEventType.Activity + o.UrlParameter.Nonce + a.Utilities.getNonce(this.prng)
                }
                getIdentifier(e, t) {
                    return (t ? o.UrlParameter.MappingValue : o.UrlParameter.VisitorCode) + e
                }
            }
            t.BodyProvider = l
        },
        50656: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.SYMBOL_SIZE = t.MAX_BODY_SIZE = void 0;
            var r, n = ((r = n || {})[r.Kb = 1e3] = "Kb", r[r.Mb = 1e3 * r.Kb] = "Mb", r[r.Gb = 1e3 * r.Mb] = "Gb", r);
            t.MAX_BODY_SIZE = 10 * n.Mb, t.SYMBOL_SIZE = 4
        },
        5543: function(e, t, r) {
            "use strict";
            var n = r(97523);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "Tracker", {
                enumerable: !0,
                get: function() {
                    return n.Tracker
                }
            })
        },
        97523: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Tracker = void 0;
            var n = r(85550),
                i = r(80440),
                o = r(34139);

            function a(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class s {
                constructor(e) {
                    let {
                        dataManager: t,
                        trackingStorage: r,
                        variationConfiguration: n,
                        trackingInterval: i,
                        requester: s,
                        prng: u
                    } = e;
                    a(this, "dataManager", void 0), a(this, "variationConfiguration", void 0), a(this, "requester", void 0), a(this, "bodyProvider", void 0), a(this, "intervalId", null), a(this, "trackingStorage", void 0), this.dataManager = t, this.trackingStorage = r, this.variationConfiguration = n, this.requester = s, this.bodyProvider = new o.BodyProvider(u);
                    try {
                        this.intervalId = setInterval(() => {
                            this.sendData()
                        }, i)
                    } catch (e) {
                        throw this.intervalId && clearInterval(this.intervalId), e
                    }
                }
                scheduleVisitor(e, t) {
                    this.trackingStorage.read().and(r => {
                        r.scheduledVisitors[e] = {
                            isConsentProvided: t
                        }, this.trackingStorage.write(r)
                    })
                }
                checkIsIdentifier(e) {
                    let t = this.dataManager.isUniqueIdentifier(e),
                        r = !1;
                    if (t) {
                        let t = this.dataManager.getLinkedVisitor(e),
                            i = this.dataManager.identifierCustomDataIndex;
                        t || "number" != typeof i ? r = !0 : this.dataManager.storeData(e, new n.CustomData(i, e))
                    }
                    return r
                }
                getUserAgent(e) {
                    let t = this.dataManager.getVisitorData(e);
                    if (t) {
                        let e = t[n.KameleoonData.UserAgent];
                        if (e) return e.value
                    }
                }
                async sendData() {
                    let e = {},
                        t = this.trackingStorage.read();
                    if (!t.ok) return;
                    let {
                        scheduledVisitors: r
                    } = t.data, n = [];
                    for (let [t, {
                            isConsentProvided: i
                        }] of Object.entries(r)) {
                        let r = this.checkIsIdentifier(t),
                            o = this.getUserAgent(t),
                            a = this.getUnsentVisitorData(t, i),
                            s = this.getUnsentVariationData(t, i);
                        if (this.bodyProvider.addData({
                                visitorCode: t,
                                variationData: s,
                                visitorData: a,
                                userAgent: o,
                                isConsentProvided: i,
                                isMappingIdentifier: r
                            }).ok) e[t] = {
                            visitorData: a,
                            variationData: s
                        }, n.push(t);
                        else break
                    }
                    let {
                        body: o,
                        hasUserAgent: a
                    } = this.bodyProvider.getTrackingBody();
                    o && ((await this.requester.track(o, a)).ok ? (this.updateDataStatus(e, i.TrackingStatus.Sent), n.forEach(e => {
                        delete r[e]
                    }), this.trackingStorage.write({
                        scheduledVisitors: r
                    })) : this.updateDataStatus(e, i.TrackingStatus.Unsent))
                }
                updateDataStatus(e, t) {
                    let r = {};
                    for (let [n, {
                            visitorData: i,
                            variationData: o
                        }] of Object.entries(e)) {
                        r[n] = i.map(e => (e.status = t, e));
                        let e = o.map(e => e.experimentId + "");
                        this.variationConfiguration.updateDataStatus({
                            visitorCode: n,
                            experimentIdList: e,
                            status: t
                        })
                    }
                    t === i.TrackingStatus.Sent ? this.dataManager.storeTrackedData(r) : this.dataManager.storeData(r)
                }
                getUnsentVisitorData(e, t) {
                    let r = this.dataManager.getUnsentData(e),
                        o = [];
                    if (!r.length) return [];
                    for (let e of r) e.url && (e.data.type === n.KameleoonData.Conversion || t) && o.push(e);
                    if (o.length) {
                        let t = o.map(e => (e.status = i.TrackingStatus.Pending, e));
                        this.dataManager.storeTrackedData({
                            [e]: t
                        })
                    }
                    return o
                }
                getUnsentVariationData(e, t) {
                    let r = this.variationConfiguration.getUnsentData(e),
                        n = new Set;
                    if (!r.length) return [];
                    let o = r.filter(e => {
                        let r = e.isTargetedRule || t;
                        return r && n.add(e.experimentId + ""), r
                    });
                    return this.variationConfiguration.updateDataStatus({
                        visitorCode: e,
                        experimentIdList: Array.from(n),
                        status: i.TrackingStatus.Pending
                    }), o
                }
            }
            t.Tracker = s
        },
        80440: function(e, t, r) {
            "use strict";
            var n, i, o, a;
            r(95949), Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VariableType = t.TrackingStatus = t.Milliseconds = t.Environment = void 0, t.Environment = ((n = {}).Production = "production", n.Staging = "staging", n.Development = "development", n), t.VariableType = ((i = {}).BOOLEAN = "BOOLEAN", i.NUMBER = "NUMBER", i.STRING = "STRING", i.JSON = "JSON", i.JS = "JS", i.CSS = "CSS", i), t.TrackingStatus = ((o = {}).Sent = "sent", o.Unsent = "unsent", o.Pending = "pending", o), t.Milliseconds = ((a = {})[a.Second = 1e3] = "Second", a[a.Minute = 60 * a.Second] = "Minute", a[a.Hour = 60 * a.Minute] = "Hour", a[a.Day = 24 * a.Hour] = "Day", a[a.Week = 7 * a.Day] = "Week", a[a.Month = 30 * a.Day] = "Month", a)
        },
        9060: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.NONCE_LENGTH = t.HEX_CHARACTERS = void 0, t.HEX_CHARACTERS = "0123456789ABCDEF", t.NONCE_LENGTH = 16
        },
        95637: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "IExternalPRNG", {
                enumerable: !0,
                get: function() {
                    return a.IExternalPRNG
                }
            }), Object.defineProperty(t, "Order", {
                enumerable: !0,
                get: function() {
                    return a.Order
                }
            }), Object.defineProperty(t, "Parser", {
                enumerable: !0,
                get: function() {
                    return i.Parser
                }
            }), Object.defineProperty(t, "TimeUnit", {
                enumerable: !0,
                get: function() {
                    return a.TimeUnit
                }
            }), Object.defineProperty(t, "Utilities", {
                enumerable: !0,
                get: function() {
                    return n.Utilities
                }
            }), Object.defineProperty(t, "Validator", {
                enumerable: !0,
                get: function() {
                    return o.Validator
                }
            }), Object.defineProperty(t, "VisitorDataFiltersType", {
                enumerable: !0,
                get: function() {
                    return a.VisitorDataFiltersType
                }
            });
            var n = r(32019),
                i = r(66104),
                o = r(99708),
                a = r(42593)
        },
        66104: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Parser = void 0;
            var n = r(97144),
                i = r(2748),
                o = r(80440),
                a = r(69902);
            class s {
                static parseFeatureVariable(e) {
                    let {
                        key: t,
                        type: r,
                        value: a
                    } = e;
                    switch (r) {
                        case o.VariableType.BOOLEAN:
                            return (0, n.Ok)({
                                key: t,
                                type: r,
                                value: !!a
                            });
                        case o.VariableType.JS:
                        case o.VariableType.CSS:
                        case o.VariableType.STRING:
                            return (0, n.Ok)({
                                key: t,
                                type: r,
                                value: a + ""
                            });
                        case o.VariableType.NUMBER:
                            let s = +a;
                            return Number.isNaN(s) ? (0, n.Err)(new i.KameleoonError(i.KameleoonException.NumberParse, a + "")) : (0, n.Ok)({
                                key: t,
                                type: r,
                                value: s
                            });
                        case o.VariableType.JSON:
                            try {
                                let i = JSON.parse(e.value + "");
                                return (0, n.Ok)({
                                    key: t,
                                    type: r,
                                    value: i
                                })
                            } catch (e) {
                                return (0, n.Err)(new i.KameleoonError(i.KameleoonException.JSONParse, e))
                            }
                        default:
                            (0, i.exhaustCheck)(r)
                    }
                }
                static parseVisitorData(e) {
                    let {
                        data: t,
                        filters: r,
                        visitorCode: n,
                        dataManager: i,
                        variationConfiguration: o
                    } = e, s = new a.VisitProcessor({
                        filters: r,
                        dataManager: i,
                        visitorCode: n
                    }), {
                        currentVisit: u,
                        previousVisits: l,
                        kcs: c
                    } = t, d = [];
                    if (u && d.push(u), l && d.push(...l), !d.length) return {
                        visitorData: [],
                        storageVisitorData: []
                    };
                    d.forEach(e => {
                        s.processVisit(e)
                    }), s.processKcs(c), s.processMultipleDataTypes();
                    let {
                        visitorData: f,
                        storageVisitorData: p,
                        visitsData: g,
                        experimentData: v
                    } = s.data;
                    return o.updateStoredVariations(n, v), {
                        visitorData: f,
                        storageVisitorData: p,
                        visitsData: g
                    }
                }
                static parseRegExp(e) {
                    if ("/" === e[0]) {
                        let [t, r, n] = e.split("/");
                        return new RegExp(r, n)
                    }
                    return new RegExp(e)
                }
            }
            t.Parser = s
        },
        42593: function(e, t) {
            "use strict";
            var r, n;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.TimeUnit = t.Order = void 0, t.TimeUnit = ((r = {}).Minute = "MINUTE", r.Hour = "HOUR", r.Day = "DAY", r.Week = "WEEK", r.Month = "MONTH", r), t.Order = ((n = {}).Ascending = "asc", n.Descending = "desc", n)
        },
        32019: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Utilities = void 0;
            var n = r(97144),
                i = r(2748),
                o = r(80440),
                a = r(85550),
                s = r(21617),
                u = r(29670),
                l = r(42593),
                c = r(9060),
                d = r(99708);

            function f(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }
            class p {
                static getNonce(e) {
                    let t = "";
                    for (let r = 0; r < c.NONCE_LENGTH; r++) {
                        let r = Math.floor(e.getRandomNumber() * c.NONCE_LENGTH);
                        t += c.HEX_CHARACTERS.charAt(r)
                    }
                    return t
                }
                static checkTargeting(e) {
                    let t, r, o, {
                        segment: a,
                        visitorCode: s,
                        targetingData: l,
                        experimentId: c,
                        variationConfiguration: d,
                        clientConfiguration: f,
                        packageInfo: p,
                        dataManager: g
                    } = e;
                    if (!a || !a.conditionsData.firstLevel.length) return (0, n.Ok)(!0);
                    if (!d) return (0, n.Err)(new i.KameleoonError(i.KameleoonException.Initialization));
                    let v = {},
                        h = d.getStoredVariations(s);
                    h.ok && (v = h.data);
                    let m = g.getTree(a);
                    return m.hasTargetingType(u.TargetingType.SEGMENT) && (t = g.trees, o = f.segments), m.hasTargetingType(u.TargetingType.TARGET_FEATURE_FLAG) && (r = f.ruleMap), m.evaluate({
                        variationData: v,
                        sdkInfo: p,
                        segments: o,
                        ruleMap: r,
                        trees: t,
                        targetingData: l,
                        experimentId: c,
                        visitorCode: s
                    })
                }
                static convertTimeUnit(e, t) {
                    return e / ({
                        [l.TimeUnit.Minute]: o.Milliseconds.Minute,
                        [l.TimeUnit.Hour]: o.Milliseconds.Hour,
                        [l.TimeUnit.Day]: o.Milliseconds.Day,
                        [l.TimeUnit.Week]: o.Milliseconds.Week,
                        [l.TimeUnit.Month]: o.Milliseconds.Month
                    })[t]
                }
                static isCustomData(e) {
                    return e.data.type === a.KameleoonData.CustomData
                }
                static insertInOrderedListMutably(e) {
                    let {
                        list: t,
                        element: r,
                        order: n
                    } = e;
                    if (!t.includes(r)) {
                        let e = t.findIndex(e => n === l.Order.Ascending ? e >= r : e <= r); - 1 === e ? t.push(r) : t.splice(e, 0, r)
                    }
                }
                static updateCache(e) {
                    let {
                        hasJsCssVariables: t,
                        cacheManager: r,
                        visitorCode: n,
                        experimentId: i,
                        variationId: a
                    } = e, u = r.getAliveItem(n), l = u ? function(e) {
                        for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? f(Object(t), !0).forEach(function(r) {
                            var n, i;
                            n = r, i = t[r], (n = function(e) {
                                var t = function(e, t) {
                                    if ("object" != typeof e || !e) return e;
                                    var r = e[Symbol.toPrimitive];
                                    if (void 0 !== r) {
                                        var n = r.call(e, t || "default");
                                        if ("object" != typeof n) return n;
                                        throw TypeError("@@toPrimitive must return a primitive value.")
                                    }
                                    return ("string" === t ? String : Number)(e)
                                }(e, "string");
                                return "symbol" == typeof t ? t : t + ""
                            }(n)) in e ? Object.defineProperty(e, n, {
                                value: i,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : e[n] = i
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : f(Object(t)).forEach(function(r) {
                            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                        });
                        return e
                    }({}, u) : {};
                    l[i] = {
                        variationId: a,
                        hasJsCssVariables: t,
                        expirationTime: Date.now() + s.CACHE_ITEM_LIFETIME * o.Milliseconds.Second
                    }, r.add({
                        key: n,
                        data: l,
                        lifetime: s.CACHE_ITEM_LIFETIME
                    })
                }
                static getTrackingCode(e, t) {
                    let r = "window.kameleoonQueue=window.kameleoonQueue||[];",
                        n = e.getAliveItem(t);
                    if (!n) return r;
                    let i = {};
                    return Object.entries(n).forEach(e => {
                        let [t, {
                            variationId: n,
                            expirationTime: o,
                            hasJsCssVariables: a
                        }] = e;
                        o > Date.now() && (r += `window.kameleoonQueue.push(['Experiments.assignVariation',${t},${n},true]);window.kameleoonQueue.push(['Experiments.trigger',${t},${!a}]);`, i[+t] = {
                            variationId: n,
                            expirationTime: o,
                            hasJsCssVariables: a
                        })
                    }), e.add({
                        key: t,
                        data: i,
                        lifetime: s.CACHE_ITEM_LIFETIME
                    }), r
                }
                static compareSemVer(e) {
                    let {
                        version: t,
                        compareVersion: r,
                        operator: o
                    } = e, a = d.Validator.validateVersion(t), s = d.Validator.validateVersion(r);
                    if (!a.ok) return (0, n.Err)(a.error);
                    if (!s.ok) return (0, n.Err)(s.error);
                    let [l, c, f] = a.data, [p, g, v] = s.data, [h, m, y] = [l === p, c === g, f === v];
                    switch (o) {
                        case u.VersionMatchType.EQUAL:
                            return (0, n.Ok)(h && m && y);
                        case u.VersionMatchType.GREATER:
                            return (0, n.Ok)(l > p || h && c > g || h && m && f > v);
                        case u.VersionMatchType.LOWER:
                            return (0, n.Ok)(l < p || h && c < g || h && m && f < v);
                        default:
                            (0, i.exhaustCheck)(o)
                    }
                }
            }
            t.Utilities = p
        },
        99708: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Validator = void 0;
            var n = r(97144),
                i = r(2748);
            class o {
                static validateVersion(e) {
                    let t = e.split(".").map(e => parseInt(e, 10));
                    for (; 3 > t.length;) t.push(0);
                    return t.some(e => isNaN(e)) ? (0, n.Err)(new i.KameleoonError(i.KameleoonException.SemanticVersionParse, e)) : (0, n.Ok)(t.slice(0, 3))
                }
            }
            t.Validator = o
        },
        91111: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "FeatureFlagVariationType", {
                enumerable: !0,
                get: function() {
                    return i.FeatureFlagVariationType
                }
            }), Object.defineProperty(t, "VariationConfiguration", {
                enumerable: !0,
                get: function() {
                    return n.VariationConfiguration
                }
            });
            var n = r(80766),
                i = r(17946)
        },
        17946: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        80766: function(e, t, r) {
            "use strict";
            let n = ["exposition"];
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VariationConfiguration = void 0;
            var i = r(97144),
                o = r(36927),
                a = r(2748),
                s = r(95637),
                u = r(74463),
                l = r(80440);

            function c(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function d(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? c(Object(t), !0).forEach(function(r) {
                    f(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : c(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function f(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class p {
                constructor(e, t) {
                    f(this, "storage", void 0), f(this, "visitorCodeManager", void 0), this.storage = e, this.visitorCodeManager = t
                }
                updateDataStatus(e) {
                    let {
                        visitorCode: t,
                        experimentIdList: r,
                        status: n
                    } = e, i = this.storage.read();
                    if (!i.ok) return i;
                    let o = i.data;
                    for (let e of (o[t] || (o[t] = {}), r)) o[t][e] = d(d({}, o[t][e]), {}, {
                        status: n
                    });
                    return this.storage.write(o)
                }
                getUnsentData(e) {
                    return this.getVariationData(e, e => e === l.TrackingStatus.Unsent)
                }
                getPendingData(e) {
                    return this.getVariationData(e, e => e === l.TrackingStatus.Pending)
                }
                getStoredVariations(e) {
                    let t = this.storage.read();
                    if (!t.ok) return t;
                    let r = t.data[e];
                    return r ? (0, i.Ok)(r) : (0, i.Err)(new a.KameleoonError(a.KameleoonException.StorageRead, e))
                }
                getVariation(e) {
                    let {
                        visitorCode: t,
                        visitorIdentifier: r,
                        featureFlag: a,
                        targetingData: c,
                        packageInfo: f,
                        clientConfiguration: p,
                        dataManager: g,
                        withAssignment: v = !1
                    } = e, h = this.visitorCodeManager.validateVisitorCode(t);
                    if (!h.ok) return (0, i.Err)(h.error);
                    let {
                        rules: m,
                        featureKey: y,
                        id: b,
                        defaultVariationKey: T
                    } = a;
                    for (let e of m) {
                        let {
                            segment: a,
                            experimentId: h,
                            id: m,
                            exposition: E,
                            respoolTime: S,
                            variationByExposition: P
                        } = e, O = s.Utilities.checkTargeting({
                            segment: a,
                            visitorCode: t,
                            experimentId: h,
                            targetingData: c,
                            packageInfo: f,
                            clientConfiguration: p,
                            dataManager: g,
                            variationConfiguration: this
                        });
                        if (!O.ok) return O;
                        if (O.data) {
                            if (o.Hasher.getHashDouble({
                                    visitorIdentifier: r,
                                    respoolTime: S,
                                    id: m + ""
                                }) <= E) {
                                let a = 0,
                                    s = o.Hasher.getHashDouble({
                                        visitorIdentifier: r,
                                        respoolTime: S,
                                        id: h + ""
                                    });
                                for (let r of P)
                                    if (s <= (a += r.exposition)) {
                                        v && this.updateStoredVariations(t, {
                                            [h]: {
                                                variationId: r.variationId,
                                                isTargetedRule: e.type === u.RuleType.TARGETED_DELIVERY,
                                                status: l.TrackingStatus.Unsent
                                            }
                                        });
                                        let {
                                            exposition: o
                                        } = r, a = function(e, t) {
                                            if (null == e) return {};
                                            var r, n, i = function(e, t) {
                                                if (null == e) return {};
                                                var r = {};
                                                for (var n in e)
                                                    if (({}).hasOwnProperty.call(e, n)) {
                                                        if (t.includes(n)) continue;
                                                        r[n] = e[n]
                                                    }
                                                return r
                                            }(e, t);
                                            if (Object.getOwnPropertySymbols) {
                                                var o = Object.getOwnPropertySymbols(e);
                                                for (n = 0; n < o.length; n++) r = o[n], t.includes(r) || ({}).propertyIsEnumerable.call(e, r) && (i[r] = e[r])
                                            }
                                            return i
                                        }(r, n);
                                        return (0, i.Ok)(d(d({}, a), {}, {
                                            rule: e,
                                            featureFlagId: b,
                                            featureKey: y,
                                            experimentId: h,
                                            isTargetedRule: e.type === u.RuleType.TARGETED_DELIVERY
                                        }))
                                    }
                            }
                            if (e.type === u.RuleType.TARGETED_DELIVERY) return (0, i.Ok)({
                                featureKey: y,
                                featureFlagId: b,
                                experimentId: null,
                                variationKey: T,
                                variationId: null,
                                rule: null,
                                isTargetedRule: !0
                            })
                        }
                    }
                    return (0, i.Ok)({
                        featureKey: y,
                        featureFlagId: b,
                        experimentId: null,
                        variationKey: T,
                        variationId: null,
                        rule: null,
                        isTargetedRule: !1
                    })
                }
                updateStoredVariations(e, t) {
                    let r = this.storage.read();
                    if (!r.ok) return r;
                    let n = r.data;
                    return n[e] ? n[e] = d(d({}, n[e]), t) : n = d(d({}, n), {}, {
                        [e]: d({}, t)
                    }), this.storage.write(n)
                }
                getVariationData(e, t) {
                    let r = this.getStoredVariations(e);
                    if (!r.ok) return [];
                    let n = [];
                    for (let [e, i] of Object.entries(r.data)) t(i.status) && n.push({
                        experimentId: +e,
                        variationId: i.variationId,
                        isTargetedRule: i.isTargetedRule
                    });
                    return n
                }
            }
            t.VariationConfiguration = p
        },
        86859: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.ZERO_MAX_AGE = t.VISITOR_CODE_MAX_LENGTH = t.VISITOR_CODE_LENGTH = t.PATH = t.DEFAULT_MAX_AGE = void 0, t.VISITOR_CODE_LENGTH = 16, t.VISITOR_CODE_MAX_LENGTH = 255, t.DEFAULT_MAX_AGE = 31536e3, t.ZERO_MAX_AGE = 0, t.PATH = "/"
        },
        6284: function(e, t, r) {
            "use strict";
            var n = {
                    VisitorCodeManager: !0
                },
                i = r(35963),
                o = r(86859),
                a = r(98620);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "VisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return a.VisitorCodeManager
                }
            }), Object.keys(i).forEach(function(e) {
                "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(n, e) || e in t && t[e] === i[e] || Object.defineProperty(t, e, {
                    enumerable: !0,
                    get: function() {
                        return i[e]
                    }
                })
            }), Object.keys(o).forEach(function(e) {
                "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(n, e) || e in t && t[e] === o[e] || Object.defineProperty(t, e, {
                    enumerable: !0,
                    get: function() {
                        return o[e]
                    }
                })
            })
        },
        35963: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            })
        },
        98620: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.VisitorCodeManager = void 0;
            var n = r(97144),
                i = r(88855),
                o = r(2748),
                a = r(86859);

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor() {
                    s(this, "isConsentRequired", !1), s(this, "setDataCallback", void 0), s(this, "getDataCallback", void 0)
                }
                set consentRequired(e) {
                    this.isConsentRequired = e
                }
                get consentRequired() {
                    return this.isConsentRequired
                }
                set getData(e) {
                    this.getDataCallback = e
                }
                set setData(e) {
                    this.setDataCallback = e
                }
                get setData() {
                    if (this.setDataCallback) return this.setDataCallback;
                    throw Error("Missing setDataCallback!")
                }
                validateVisitorCode(e) {
                    return 0 === e.length ? (0, n.Err)(new o.KameleoonError(o.KameleoonException.VisitorCodeEmpty)) : e.length > a.VISITOR_CODE_MAX_LENGTH ? (0, n.Err)(new o.KameleoonError(o.KameleoonException.VisitorCodeMaxLength)) : (0, n.Ok)()
                }
                getVisitorCode(e) {
                    let t;
                    if (!this.getDataCallback || !this.setDataCallback) throw Error("Missing getDataCallback or setDataCallback methods in getVisitorCode!");
                    let r = this.getDataCallback(i.KameleoonStorageKey.VisitorCode);
                    return r && (t = r), t || (e ? (this.validateVisitorCode(e).throw(), t = e) : t = this.generateVisitorCode()), this.isConsentRequired || this.setDataCallback({
                        visitorCode: t,
                        key: i.KameleoonStorageKey.VisitorCode,
                        maxAge: a.DEFAULT_MAX_AGE,
                        path: a.PATH
                    }), t
                }
                generateVisitorCode() {
                    let e = "abcdefghijklmnopqrstuvwxyz0123456789",
                        t = [];
                    for (let r = 0; r < a.VISITOR_CODE_LENGTH; r++) t.push(e[Math.floor(Math.random() * e.length)]);
                    return t.join("")
                }
            }
            t.VisitorCodeManager = u
        },
        85599: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DEFAULT_CLEANUP_INTERVAL = t.ACCESS_TOKEN_URL = void 0, t.ACCESS_TOKEN_URL = "https://api.kameleoon.com/oauth/token", t.DEFAULT_CLEANUP_INTERVAL = 30
        },
        91052: function(e, t, r) {
            "use strict";
            var n = {
                    KameleoonClient: !0,
                    HeadersType: !0,
                    DenoMessage: !0,
                    ExternalsType: !0,
                    SDKParameters: !0,
                    Compatibility: !0,
                    CredentialsType: !0,
                    RequestParametersType: !0,
                    GetDataParametersType: !0,
                    SetDataParametersType: !0,
                    GetDenoDataParametersType: !0,
                    SetDenoDataParametersType: !0,
                    SetDataCustomParametersType: !0,
                    GetDataCustomParametersType: !0,
                    GetDenoVisitorCodeParametersType: !0,
                    SetNextJSDataParametersType: !0,
                    GetNextJSDataParametersType: !0,
                    GetVisitorCodeParametersType: !0,
                    IExternalVisitorCodeManager: !0,
                    IExternalDenoVisitorCodeManager: !0,
                    IExternalCustomVisitorCodeManager: !0,
                    IExternalNextJSVisitorCodeManager: !0,
                    SetLegalConsentParametersType: !0,
                    SetDenoLegalConsentParametersType: !0,
                    SetCustomLegalConsentParametersType: !0,
                    SetNextJSLegalConsentParametersType: !0
                },
                i = r(95355);
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "Compatibility", {
                enumerable: !0,
                get: function() {
                    return a.Compatibility
                }
            }), Object.defineProperty(t, "CredentialsType", {
                enumerable: !0,
                get: function() {
                    return a.CredentialsType
                }
            }), Object.defineProperty(t, "DenoMessage", {
                enumerable: !0,
                get: function() {
                    return a.DenoMessage
                }
            }), Object.defineProperty(t, "ExternalsType", {
                enumerable: !0,
                get: function() {
                    return a.ExternalsType
                }
            }), Object.defineProperty(t, "GetDataCustomParametersType", {
                enumerable: !0,
                get: function() {
                    return a.GetDataCustomParametersType
                }
            }), Object.defineProperty(t, "GetDataParametersType", {
                enumerable: !0,
                get: function() {
                    return a.GetDataParametersType
                }
            }), Object.defineProperty(t, "GetDenoDataParametersType", {
                enumerable: !0,
                get: function() {
                    return a.GetDenoDataParametersType
                }
            }), Object.defineProperty(t, "GetDenoVisitorCodeParametersType", {
                enumerable: !0,
                get: function() {
                    return a.GetDenoVisitorCodeParametersType
                }
            }), Object.defineProperty(t, "GetNextJSDataParametersType", {
                enumerable: !0,
                get: function() {
                    return a.GetNextJSDataParametersType
                }
            }), Object.defineProperty(t, "GetVisitorCodeParametersType", {
                enumerable: !0,
                get: function() {
                    return a.GetVisitorCodeParametersType
                }
            }), Object.defineProperty(t, "HeadersType", {
                enumerable: !0,
                get: function() {
                    return a.HeadersType
                }
            }), Object.defineProperty(t, "IExternalCustomVisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return a.IExternalCustomVisitorCodeManager
                }
            }), Object.defineProperty(t, "IExternalDenoVisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return a.IExternalDenoVisitorCodeManager
                }
            }), Object.defineProperty(t, "IExternalNextJSVisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return a.IExternalNextJSVisitorCodeManager
                }
            }), Object.defineProperty(t, "IExternalVisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return a.IExternalVisitorCodeManager
                }
            }), Object.defineProperty(t, "KameleoonClient", {
                enumerable: !0,
                get: function() {
                    return o.KameleoonClient
                }
            }), Object.defineProperty(t, "RequestParametersType", {
                enumerable: !0,
                get: function() {
                    return a.RequestParametersType
                }
            }), Object.defineProperty(t, "SDKParameters", {
                enumerable: !0,
                get: function() {
                    return a.SDKParameters
                }
            }), Object.defineProperty(t, "SetCustomLegalConsentParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetCustomLegalConsentParametersType
                }
            }), Object.defineProperty(t, "SetDataCustomParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetDataCustomParametersType
                }
            }), Object.defineProperty(t, "SetDataParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetDataParametersType
                }
            }), Object.defineProperty(t, "SetDenoDataParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetDenoDataParametersType
                }
            }), Object.defineProperty(t, "SetDenoLegalConsentParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetDenoLegalConsentParametersType
                }
            }), Object.defineProperty(t, "SetLegalConsentParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetLegalConsentParametersType
                }
            }), Object.defineProperty(t, "SetNextJSDataParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetNextJSDataParametersType
                }
            }), Object.defineProperty(t, "SetNextJSLegalConsentParametersType", {
                enumerable: !0,
                get: function() {
                    return a.SetNextJSLegalConsentParametersType
                }
            }), Object.keys(i).forEach(function(e) {
                "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(n, e) || e in t && t[e] === i[e] || Object.defineProperty(t, e, {
                    enumerable: !0,
                    get: function() {
                        return i[e]
                    }
                })
            });
            var o = r(50623),
                a = r(17176)
        },
        50623: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonClient = void 0;
            var n = r(95355),
                i = r(75273),
                o = r(93271),
                a = r(17176),
                s = r(85599),
                u = r(27510);

            function l(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function c(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? l(Object(t), !0).forEach(function(r) {
                    d(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : l(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function d(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class f extends n.KameleoonCore {
                constructor(e) {
                    let {
                        siteCode: t,
                        credentials: r,
                        configuration: l,
                        compatibility: f,
                        externals: p
                    } = e, {
                        clientId: g,
                        clientSecret: v
                    } = r;
                    if (!g || !v) throw new n.KameleoonError(n.KameleoonException.Credentials);
                    let h = p.storage || new o.DataStorage,
                        m = p.eventSource,
                        y = p.visitorCodeManager,
                        b = new u.KameleoonPRNG,
                        T = new n.VisitorCodeManager,
                        E = new i.RequesterMiddleware(p.requester, r),
                        S = c(c({}, l), {}, {
                            targetingDataCleanupInterval: (null == l ? void 0 : l.targetingDataCleanupInterval) || s.DEFAULT_CLEANUP_INTERVAL
                        }),
                        P = {
                            externalPRNG: b,
                            externalStorage: h,
                            externalEventSource: m,
                            externalRequester: E,
                            externalVisitorCodeManager: T,
                            externalPackageInfo: {
                                type: n.SdkLanguageType.NODEJS,
                                version: "5.0.0"
                            }
                        },
                        O = {
                            useAbortController: !0
                        };
                    switch (f) {
                        case a.Compatibility.Node12:
                            if (P.externalRequester.isKameleoonRequester) throw Error('Node.js 12 doesn\'t support "@kameleoon/nodejs-requester", read more about compatibility in the documentation');
                            O.useAbortController = !1;
                            break;
                        case a.Compatibility.Node14:
                            O.useAbortController = !1
                    }
                    super({
                        siteCode: t,
                        configuration: S,
                        internalConfiguration: {
                            externals: P,
                            settings: O
                        }
                    }), d(this, "domain", void 0), d(this, "internalVisitorCodeManager", void 0), d(this, "externalVisitorCodeManager", void 0), this.domain = null == l ? void 0 : l.cookieDomain, this.internalVisitorCodeManager = T, this.externalVisitorCodeManager = y
                }
                async initialize() {
                    return super.initialize()
                }
                getVisitorCode(e) {
                    if ("request" in e && "response" in e) {
                        var t;
                        let {
                            request: r,
                            response: n
                        } = e;
                        null != r && null !== (t = r.headers) && void 0 !== t && t.get ? (this.internalVisitorCodeManager.setData = e => {
                            this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                response: n,
                                domain: this.domain
                            }))
                        }, this.internalVisitorCodeManager.getData = e => this.externalVisitorCodeManager.getData({
                            request: r,
                            key: e
                        })) : (this.internalVisitorCodeManager.setData = e => {
                            this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                response: n,
                                domain: this.domain
                            }))
                        }, this.internalVisitorCodeManager.getData = e => this.externalVisitorCodeManager.getData({
                            request: r,
                            key: e
                        }))
                    }
                    if ("cookies" in e) {
                        let {
                            cookies: t
                        } = e;
                        this.internalVisitorCodeManager.setData = e => {
                            this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                domain: this.domain,
                                cookies: t
                            }))
                        }, this.internalVisitorCodeManager.getData = e => this.externalVisitorCodeManager.getData({
                            cookies: t,
                            key: e
                        })
                    }
                    if ("input" in e && "output" in e) {
                        let {
                            input: t,
                            output: r
                        } = e;
                        this.internalVisitorCodeManager.setData = e => {
                            this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                output: r,
                                domain: this.domain
                            }))
                        }, this.internalVisitorCodeManager.getData = e => this.externalVisitorCodeManager.getData({
                            input: t,
                            key: e
                        })
                    }
                    return this.internalVisitorCodeManager.getVisitorCode(e.defaultVisitorCode)
                }
                setLegalConsent(e) {
                    if ("response" in e) {
                        let {
                            visitorCode: t,
                            consent: r,
                            response: n
                        } = e;
                        "setHeader" in n ? super.setUserConsent({
                            visitorCode: t,
                            consent: r,
                            setData: e => {
                                n && this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                    response: n,
                                    domain: this.domain
                                }))
                            }
                        }) : super.setUserConsent({
                            visitorCode: t,
                            consent: r,
                            setData: e => {
                                this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                    response: n,
                                    domain: this.domain
                                }))
                            }
                        })
                    }
                    if ("cookies" in e) {
                        let {
                            visitorCode: t,
                            consent: r,
                            cookies: n
                        } = e;
                        super.setUserConsent({
                            visitorCode: t,
                            consent: r,
                            setData: e => {
                                this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                    domain: this.domain,
                                    cookies: n
                                }))
                            }
                        })
                    }
                    if ("output" in e) {
                        let {
                            visitorCode: t,
                            consent: r,
                            output: n
                        } = e;
                        super.setUserConsent({
                            visitorCode: t,
                            consent: r,
                            setData: e => {
                                this.externalVisitorCodeManager.setData(c(c({}, e), {}, {
                                    output: n,
                                    domain: this.domain
                                }))
                            }
                        })
                    }
                }
            }
            t.KameleoonClient = f
        },
        27510: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.KameleoonPRNG = void 0;
            class r {
                getRandomNumber() {
                    return Math.random()
                }
            }
            t.KameleoonPRNG = r
        },
        75273: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.RequesterMiddleware = void 0;
            var n = r(95355),
                i = r(85599);

            function o(e, t) {
                var r = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t && (n = n.filter(function(t) {
                        return Object.getOwnPropertyDescriptor(e, t).enumerable
                    })), r.push.apply(r, n)
                }
                return r
            }

            function a(e) {
                for (var t, r = 1; r < arguments.length; r++) t = null == arguments[r] ? {} : arguments[r], r % 2 ? o(Object(t), !0).forEach(function(r) {
                    s(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : o(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                });
                return e
            }

            function s(e, t, r) {
                var n;
                return (t = "symbol" == typeof(n = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t, "string")) ? n : n + "") in e ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[t] = r, e
            }
            class u {
                constructor(e, t) {
                    s(this, "requester", void 0), s(this, "credentials", void 0), s(this, "nextAccessTokenUpdate", void 0), s(this, "accessToken", void 0), s(this, "_isKameleoonRequester", !1), this.requester = e, this.credentials = t, this._isKameleoonRequester = "isKameleoonRequester" in e
                }
                get isKameleoonRequester() {
                    return this._isKameleoonRequester
                }
                async sendRequest(e) {
                    let t, {
                            url: r,
                            parameters: i,
                            retryCount: o,
                            requestType: s
                        } = e,
                        u = i;
                    if (s === n.RequestType.Tracking || s === n.RequestType.RemoteData) {
                        let e = !this.shouldUpdateAccessToken();
                        e || (e = await this.fetchAccessToken(i.signal)), e && (t = this.getAuthHeader(i), u = a(a({}, i), {}, {
                            headers: t
                        }))
                    }
                    if (s === n.RequestType.Tracking) {
                        let e = await this.requester.sendRequest({
                            url: r,
                            parameters: u,
                            retryCount: o,
                            requestType: s
                        });
                        return 401 === e.status ? (this.nextAccessTokenUpdate = null, this.accessToken = null, 2 === o && (e = await this.requester.sendRequest({
                            url: r,
                            parameters: i,
                            requestType: s,
                            retryCount: o
                        })), e) : 403 === e.status ? n.KameleoonUtils.simulateSuccessRequest(s, null) : e
                    }
                    return await this.requester.sendRequest({
                        url: r,
                        parameters: i,
                        requestType: s,
                        retryCount: o
                    })
                }
                async fetchAccessToken(e) {
                    let {
                        clientId: t,
                        clientSecret: r
                    } = this.credentials, o = {
                        method: n.HttpMethod.Post,
                        signal: e,
                        headers: {
                            [n.Header.ContentType]: "application/x-www-form-urlencoded"
                        },
                        body: `grant_type=client_credentials&client_id=${t}&client_secret=${r}`
                    }, a = await this.requester.sendRequest({
                        url: i.ACCESS_TOKEN_URL,
                        requestType: n.RequestType.Tracking,
                        parameters: o
                    });
                    if (a.ok) {
                        let e = await a.json();
                        return "string" == typeof(null == e ? void 0 : e.access_token) && (this.accessToken = e.access_token, this.nextAccessTokenUpdate = new Date().getTime() + 1.8 * n.Milliseconds.Hour), !0
                    }
                    return !1
                }
                shouldUpdateAccessToken() {
                    return !this.nextAccessTokenUpdate || new Date().getTime() > this.nextAccessTokenUpdate
                }
                getAuthHeader(e) {
                    if (!("headers" in e)) return {
                        [n.Header.Authorization]: `Bearer ${this.accessToken}`
                    };
                    let t = e.headers;
                    return this.accessToken ? a(a({}, t), {}, {
                        [n.Header.Authorization]: `Bearer ${this.accessToken}`
                    }) : t
                }
            }
            t.RequesterMiddleware = u
        },
        93271: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DataStorage = void 0;
            class r {
                constructor() {
                    var e, t, r;
                    e = "data", t = new Map, (e = "symbol" == typeof(r = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var n = r.call(e, t || "default");
                            if ("object" != typeof n) return n;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(e, "string")) ? r : r + "") in this ? Object.defineProperty(this, e, {
                        value: t,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : this[e] = t
                }
                read(e) {
                    return this.data.get(e) || null
                }
                write(e, t) {
                    this.data.set(e, t)
                }
            }
            t.DataStorage = r
        },
        17176: function(e, t) {
            "use strict";
            var r;
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Compatibility = void 0, t.Compatibility = ((r = {})[r.Node16 = 0] = "Node16", r[r.Node14 = 1] = "Node14", r[r.Node12 = 2] = "Node12", r)
        },
        30451: function(e, t, r) {
            "use strict";
            r.d(t, {
                Z: function() {
                    return P
                }
            });
            var n = r(22988),
                i = r(23950),
                o = r(2265);
            let a = o.createContext(null);

            function s() {
                return o.useContext(a)
            }
            var u = "function" == typeof Symbol && Symbol.for ? Symbol.for("mui.nested") : "__THEME_NESTED__",
                l = r(57437),
                c = function(e) {
                    let {
                        children: t,
                        theme: r
                    } = e, i = s(), c = o.useMemo(() => {
                        let e = null === i ? r : "function" == typeof r ? r(i) : (0, n.Z)({}, i, r);
                        return null != e && (e[u] = null !== i), e
                    }, [r, i]);
                    return (0, l.jsx)(a.Provider, {
                        value: c,
                        children: t
                    })
                },
                d = r(8437),
                f = r(34828),
                p = r(55158),
                g = r(24866),
                v = r(13815),
                h = r(80292),
                m = r(21003);
            let y = {};

            function b(e, t, r) {
                let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                return o.useMemo(() => {
                    let o = e && t[e] || t;
                    if ("function" == typeof r) {
                        let a = r(o),
                            s = e ? (0, n.Z)({}, t, {
                                [e]: a
                            }) : a;
                        return i ? () => s : s
                    }
                    return e ? (0, n.Z)({}, t, {
                        [e]: r
                    }) : (0, n.Z)({}, t, r)
                }, [e, t, r, i])
            }
            var T = function(e) {
                    let {
                        children: t,
                        theme: r,
                        themeId: n
                    } = e, i = (0, f.Z)(y), o = s() || y, a = b(n, i, r), u = b(n, o, r, !0), T = "rtl" === a.direction, E = function(e) {
                        let t = (0, f.Z)(),
                            r = (0, h.Z)() || "",
                            {
                                modularCssLayers: n
                            } = e,
                            i = "mui.global, mui.components, mui.theme, mui.custom, mui.sx";
                        return (i = n && null === t ? "string" == typeof n ? n.replace(/mui(?!\.)/g, i) : "@layer ".concat(i, ";") : "", (0, v.Z)(() => {
                            var e, t;
                            let n = document.querySelector("head");
                            if (!n) return;
                            let o = n.firstChild;
                            if (i) {
                                if (o && null != (e = o.hasAttribute) && e.call(o, "data-mui-layer-order") && o.getAttribute("data-mui-layer-order") === r) return;
                                let t = document.createElement("style");
                                t.setAttribute("data-mui-layer-order", r), t.textContent = i, n.prepend(t)
                            } else null == (t = n.querySelector('style[data-mui-layer-order="'.concat(r, '"]'))) || t.remove()
                        }, [i, r]), i) ? (0, l.jsx)(m.Z, {
                            styles: i
                        }) : null
                    }(a);
                    return (0, l.jsx)(c, {
                        theme: u,
                        children: (0, l.jsx)(d.T.Provider, {
                            value: a,
                            children: (0, l.jsx)(p.Z, {
                                value: T,
                                children: (0, l.jsxs)(g.Z, {
                                    value: null == a ? void 0 : a.components,
                                    children: [E, t]
                                })
                            })
                        })
                    })
                },
                E = r(52737);
            let S = ["theme"];

            function P(e) {
                let {
                    theme: t
                } = e, r = (0, i.Z)(e, S), o = t[E.Z], a = o || t;
                return "function" != typeof t && (o && !o.vars ? a = (0, n.Z)({}, o, {
                    vars: null
                }) : t && !t.vars && (a = (0, n.Z)({}, t, {
                    vars: null
                }))), (0, l.jsx)(T, (0, n.Z)({}, r, {
                    themeId: o ? E.Z : void 0,
                    theme: a
                }))
            }
        },
        39317: function(e, t, r) {
            var n;
            n = function() {
                var e = e || function(e, t) {
                    if ("undefined" != typeof window && window.crypto && (n = window.crypto), "undefined" != typeof self && self.crypto && (n = self.crypto), "undefined" != typeof globalThis && globalThis.crypto && (n = globalThis.crypto), !n && "undefined" != typeof window && window.msCrypto && (n = window.msCrypto), !n && void 0 !== r.g && r.g.crypto && (n = r.g.crypto), !n) try {
                        n = r(42480)
                    } catch (e) {}
                    var n, i = function() {
                            if (n) {
                                if ("function" == typeof n.getRandomValues) try {
                                    return n.getRandomValues(new Uint32Array(1))[0]
                                } catch (e) {}
                                if ("function" == typeof n.randomBytes) try {
                                    return n.randomBytes(4).readInt32LE()
                                } catch (e) {}
                            }
                            throw Error("Native crypto module could not be used to get secure random number.")
                        },
                        o = Object.create || function() {
                            function e() {}
                            return function(t) {
                                var r;
                                return e.prototype = t, r = new e, e.prototype = null, r
                            }
                        }(),
                        a = {},
                        s = a.lib = {},
                        u = s.Base = {
                            extend: function(e) {
                                var t = o(this);
                                return e && t.mixIn(e), t.hasOwnProperty("init") && this.init !== t.init || (t.init = function() {
                                    t.$super.init.apply(this, arguments)
                                }), t.init.prototype = t, t.$super = this, t
                            },
                            create: function() {
                                var e = this.extend();
                                return e.init.apply(e, arguments), e
                            },
                            init: function() {},
                            mixIn: function(e) {
                                for (var t in e) e.hasOwnProperty(t) && (this[t] = e[t]);
                                e.hasOwnProperty("toString") && (this.toString = e.toString)
                            },
                            clone: function() {
                                return this.init.prototype.extend(this)
                            }
                        },
                        l = s.WordArray = u.extend({
                            init: function(e, r) {
                                e = this.words = e || [], t != r ? this.sigBytes = r : this.sigBytes = 4 * e.length
                            },
                            toString: function(e) {
                                return (e || d).stringify(this)
                            },
                            concat: function(e) {
                                var t = this.words,
                                    r = e.words,
                                    n = this.sigBytes,
                                    i = e.sigBytes;
                                if (this.clamp(), n % 4)
                                    for (var o = 0; o < i; o++) {
                                        var a = r[o >>> 2] >>> 24 - o % 4 * 8 & 255;
                                        t[n + o >>> 2] |= a << 24 - (n + o) % 4 * 8
                                    } else
                                        for (var s = 0; s < i; s += 4) t[n + s >>> 2] = r[s >>> 2];
                                return this.sigBytes += i, this
                            },
                            clamp: function() {
                                var t = this.words,
                                    r = this.sigBytes;
                                t[r >>> 2] &= 4294967295 << 32 - r % 4 * 8, t.length = e.ceil(r / 4)
                            },
                            clone: function() {
                                var e = u.clone.call(this);
                                return e.words = this.words.slice(0), e
                            },
                            random: function(e) {
                                for (var t = [], r = 0; r < e; r += 4) t.push(i());
                                return new l.init(t, e)
                            }
                        }),
                        c = a.enc = {},
                        d = c.Hex = {
                            stringify: function(e) {
                                for (var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i++) {
                                    var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                                    n.push((o >>> 4).toString(16)), n.push((15 & o).toString(16))
                                }
                                return n.join("")
                            },
                            parse: function(e) {
                                for (var t = e.length, r = [], n = 0; n < t; n += 2) r[n >>> 3] |= parseInt(e.substr(n, 2), 16) << 24 - n % 8 * 4;
                                return new l.init(r, t / 2)
                            }
                        },
                        f = c.Latin1 = {
                            stringify: function(e) {
                                for (var t = e.words, r = e.sigBytes, n = [], i = 0; i < r; i++) {
                                    var o = t[i >>> 2] >>> 24 - i % 4 * 8 & 255;
                                    n.push(String.fromCharCode(o))
                                }
                                return n.join("")
                            },
                            parse: function(e) {
                                for (var t = e.length, r = [], n = 0; n < t; n++) r[n >>> 2] |= (255 & e.charCodeAt(n)) << 24 - n % 4 * 8;
                                return new l.init(r, t)
                            }
                        },
                        p = c.Utf8 = {
                            stringify: function(e) {
                                try {
                                    return decodeURIComponent(escape(f.stringify(e)))
                                } catch (e) {
                                    throw Error("Malformed UTF-8 data")
                                }
                            },
                            parse: function(e) {
                                return f.parse(unescape(encodeURIComponent(e)))
                            }
                        },
                        g = s.BufferedBlockAlgorithm = u.extend({
                            reset: function() {
                                this._data = new l.init, this._nDataBytes = 0
                            },
                            _append: function(e) {
                                "string" == typeof e && (e = p.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes
                            },
                            _process: function(t) {
                                var r, n = this._data,
                                    i = n.words,
                                    o = n.sigBytes,
                                    a = this.blockSize,
                                    s = o / (4 * a),
                                    u = (s = t ? e.ceil(s) : e.max((0 | s) - this._minBufferSize, 0)) * a,
                                    c = e.min(4 * u, o);
                                if (u) {
                                    for (var d = 0; d < u; d += a) this._doProcessBlock(i, d);
                                    r = i.splice(0, u), n.sigBytes -= c
                                }
                                return new l.init(r, c)
                            },
                            clone: function() {
                                var e = u.clone.call(this);
                                return e._data = this._data.clone(), e
                            },
                            _minBufferSize: 0
                        });
                    s.Hasher = g.extend({
                        cfg: u.extend(),
                        init: function(e) {
                            this.cfg = this.cfg.extend(e), this.reset()
                        },
                        reset: function() {
                            g.reset.call(this), this._doReset()
                        },
                        update: function(e) {
                            return this._append(e), this._process(), this
                        },
                        finalize: function(e) {
                            return e && this._append(e), this._doFinalize()
                        },
                        blockSize: 16,
                        _createHelper: function(e) {
                            return function(t, r) {
                                return new e.init(r).finalize(t)
                            }
                        },
                        _createHmacHelper: function(e) {
                            return function(t, r) {
                                return new v.HMAC.init(e, r).finalize(t)
                            }
                        }
                    });
                    var v = a.algo = {};
                    return a
                }(Math);
                return e
            }, e.exports = n()
        },
        7940: function(e, t, r) {
            var n;
            n = function(e) {
                var t, r, n, i, o, a, s, u, l;
                return t = Math, n = (r = e.lib).WordArray, i = r.Hasher, o = e.algo, a = [], s = [],
                    function() {
                        function e(e) {
                            return (e - (0 | e)) * 4294967296 | 0
                        }
                        for (var r = 2, n = 0; n < 64;)(function(e) {
                            for (var r = t.sqrt(e), n = 2; n <= r; n++)
                                if (!(e % n)) return !1;
                            return !0
                        })(r) && (n < 8 && (a[n] = e(t.pow(r, .5))), s[n] = e(t.pow(r, 1 / 3)), n++), r++
                    }(), u = [], l = o.SHA256 = i.extend({
                        _doReset: function() {
                            this._hash = new n.init(a.slice(0))
                        },
                        _doProcessBlock: function(e, t) {
                            for (var r = this._hash.words, n = r[0], i = r[1], o = r[2], a = r[3], l = r[4], c = r[5], d = r[6], f = r[7], p = 0; p < 64; p++) {
                                if (p < 16) u[p] = 0 | e[t + p];
                                else {
                                    var g = u[p - 15],
                                        v = (g << 25 | g >>> 7) ^ (g << 14 | g >>> 18) ^ g >>> 3,
                                        h = u[p - 2],
                                        m = (h << 15 | h >>> 17) ^ (h << 13 | h >>> 19) ^ h >>> 10;
                                    u[p] = v + u[p - 7] + m + u[p - 16]
                                }
                                var y = l & c ^ ~l & d,
                                    b = n & i ^ n & o ^ i & o,
                                    T = (n << 30 | n >>> 2) ^ (n << 19 | n >>> 13) ^ (n << 10 | n >>> 22),
                                    E = f + ((l << 26 | l >>> 6) ^ (l << 21 | l >>> 11) ^ (l << 7 | l >>> 25)) + y + s[p] + u[p],
                                    S = T + b;
                                f = d, d = c, c = l, l = a + E | 0, a = o, o = i, i = n, n = E + S | 0
                            }
                            r[0] = r[0] + n | 0, r[1] = r[1] + i | 0, r[2] = r[2] + o | 0, r[3] = r[3] + a | 0, r[4] = r[4] + l | 0, r[5] = r[5] + c | 0, r[6] = r[6] + d | 0, r[7] = r[7] + f | 0
                        },
                        _doFinalize: function() {
                            var e = this._data,
                                r = e.words,
                                n = 8 * this._nDataBytes,
                                i = 8 * e.sigBytes;
                            return r[i >>> 5] |= 128 << 24 - i % 32, r[(i + 64 >>> 9 << 4) + 14] = t.floor(n / 4294967296), r[(i + 64 >>> 9 << 4) + 15] = n, e.sigBytes = 4 * r.length, this._process(), this._hash
                        },
                        clone: function() {
                            var e = i.clone.call(this);
                            return e._hash = this._hash.clone(), e
                        }
                    }), e.SHA256 = i._createHelper(l), e.HmacSHA256 = i._createHmacHelper(l), e.SHA256
            }, e.exports = n(r(39317))
        },
        55043: function(e, t, r) {
            "use strict";

            function n() {
                return (n = Object.assign ? Object.assign.bind() : function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var r = arguments[t];
                        for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            r.d(t, {
                g: function() {
                    return n
                }
            })
        },
        40011: function(e, t, r) {
            "use strict";
            r.d(t, {
                default: function() {
                    return a
                }
            });
            var n = r(55043),
                i = r(2265),
                o = r(54480);

            function a(e) {
                let {
                    locale: t,
                    ...r
                } = e;
                if (!t) throw Error("Failed to determine locale in `NextIntlClientProvider`, please provide the `locale` prop explicitly.\n\nSee https://next-intl-docs.vercel.app/docs/configuration#locale");
                return i.createElement(o.IntlProvider, (0, n.g)({
                    locale: t
                }, r))
            }
        },
        97144: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Err = t.Ok = void 0;
            var n = r(23762);
            Object.defineProperty(t, "Ok", {
                enumerable: !0,
                get: function() {
                    return n.Ok
                }
            }), Object.defineProperty(t, "Err", {
                enumerable: !0,
                get: function() {
                    return n.Err
                }
            })
        },
        23762: function(e, t) {
            "use strict";

            function r(e) {
                if (!this.ok) {
                    if ("string" == typeof this.error || void 0 === this.error) throw Error(e || this.error || "There was an error! No specific error message was provided.");
                    throw e && (this.error.message = e), this.error
                }
                return this.data
            }

            function n(e) {
                return this.ok ? this.data : e(this.error)
            }

            function i(e) {
                return this.ok ? this.data : e
            }

            function o(e) {
                return this.ok && e(this.data), this
            }
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.Err = t.Ok = void 0, t.Ok = function(e) {
                return {
                    ok: !0,
                    data: e,
                    throw: r,
                    else: n,
                    or: i,
                    and: o
                }
            }, t.Err = function(e) {
                return {
                    ok: !1,
                    error: e,
                    throw: r,
                    else: n,
                    or: i,
                    and: o
                }
            }
        },
        75388: function() {},
        62303: function(e, t, r) {
            "use strict";
            r.d(t, {
                nH: function() {
                    return tj
                }
            });
            var n, i, o, a, s, u = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
                l = function(e) {
                    return e && e.Math == Math && e
                },
                c = l("object" == typeof globalThis && globalThis) || l("object" == typeof window && window) || l("object" == typeof self && self) || l("object" == typeof u && u) || function() {
                    return this
                }() || Function("return this")(),
                d = {},
                f = function(e) {
                    try {
                        return !!e()
                    } catch (e) {
                        return !0
                    }
                },
                p = !f(function() {
                    return 7 != Object.defineProperty({}, 1, {
                        get: function() {
                            return 7
                        }
                    })[1]
                }),
                g = !f(function() {
                    var e = (function() {}).bind();
                    return "function" != typeof e || e.hasOwnProperty("prototype")
                }),
                v = Function.prototype.call,
                h = g ? v.bind(v) : function() {
                    return v.apply(v, arguments)
                },
                m = {},
                y = {}.propertyIsEnumerable,
                b = Object.getOwnPropertyDescriptor,
                T = b && !y.call({
                    1: 2
                }, 1);
            m.f = T ? function(e) {
                var t = b(this, e);
                return !!t && t.enumerable
            } : y;
            var E = function(e, t) {
                    return {
                        enumerable: !(1 & e),
                        configurable: !(2 & e),
                        writable: !(4 & e),
                        value: t
                    }
                },
                S = Function.prototype,
                P = S.bind,
                O = S.call,
                C = g && P.bind(O, O),
                D = g ? function(e) {
                    return e && C(e)
                } : function(e) {
                    return e && function() {
                        return O.apply(e, arguments)
                    }
                },
                _ = D({}.toString),
                I = D("".slice),
                w = c.Object,
                k = D("".split),
                j = f(function() {
                    return !w("z").propertyIsEnumerable(0)
                }) ? function(e) {
                    return "String" == I(_(e), 8, -1) ? k(e, "") : w(e)
                } : w,
                R = c.TypeError,
                M = function(e) {
                    if (void 0 == e) throw R("Can't call method on " + e);
                    return e
                },
                V = function(e) {
                    return j(M(e))
                },
                A = function(e) {
                    return "function" == typeof e
                },
                x = function(e) {
                    return "object" == typeof e ? null !== e : A(e)
                },
                N = function(e, t) {
                    var r;
                    return arguments.length < 2 ? A(r = c[e]) ? r : void 0 : c[e] && c[e][t]
                },
                U = D({}.isPrototypeOf),
                K = N("navigator", "userAgent") || "",
                L = c.process,
                F = c.Deno,
                G = L && L.versions || F && F.version,
                q = G && G.v8;
            q && (i = (n = q.split("."))[0] > 0 && n[0] < 4 ? 1 : +(n[0] + n[1])), !i && K && (!(n = K.match(/Edge\/(\d+)/)) || n[1] >= 74) && (n = K.match(/Chrome\/(\d+)/)) && (i = +n[1]);
            var B = i,
                H = !!Object.getOwnPropertySymbols && !f(function() {
                    var e = Symbol();
                    return !String(e) || !(Object(e) instanceof Symbol) || !Symbol.sham && B && B < 41
                }),
                z = H && !Symbol.sham && "symbol" == typeof Symbol.iterator,
                W = c.Object,
                X = z ? function(e) {
                    return "symbol" == typeof e
                } : function(e) {
                    var t = N("Symbol");
                    return A(t) && U(t.prototype, W(e))
                },
                J = c.String,
                Y = function(e) {
                    try {
                        return J(e)
                    } catch (e) {
                        return "Object"
                    }
                },
                $ = c.TypeError,
                Q = function(e) {
                    if (A(e)) return e;
                    throw $(Y(e) + " is not a function")
                },
                Z = c.TypeError,
                ee = {
                    exports: {}
                },
                et = Object.defineProperty,
                er = function(e, t) {
                    try {
                        et(c, e, {
                            value: t,
                            configurable: !0,
                            writable: !0
                        })
                    } catch (r) {
                        c[e] = t
                    }
                    return t
                },
                en = "__core-js_shared__",
                ei = c[en] || er(en, {});
            (ee.exports = function(e, t) {
                return ei[e] || (ei[e] = void 0 !== t ? t : {})
            })("versions", []).push({
                version: "3.22.0",
                mode: "global",
                copyright: "\xa9 2014-2022 Denis Pushkarev (zloirock.ru)",
                license: "https://github.com/zloirock/core-js/blob/v3.22.0/LICENSE",
                source: "https://github.com/zloirock/core-js"
            });
            var eo = c.Object,
                ea = function(e) {
                    return eo(M(e))
                },
                es = D({}.hasOwnProperty),
                eu = Object.hasOwn || function(e, t) {
                    return es(ea(e), t)
                },
                el = 0,
                ec = Math.random(),
                ed = D(1..toString),
                ef = function(e) {
                    return "Symbol(" + (void 0 === e ? "" : e) + ")_" + ed(++el + ec, 36)
                },
                ep = (0, ee.exports)("wks"),
                eg = c.Symbol,
                ev = eg && eg.for,
                eh = z ? eg : eg && eg.withoutSetter || ef,
                em = function(e, t) {
                    var r = e[t];
                    return null == r ? void 0 : Q(r)
                },
                ey = function(e, t) {
                    var r, n;
                    if ("string" === t && A(r = e.toString) && !x(n = h(r, e)) || A(r = e.valueOf) && !x(n = h(r, e)) || "string" !== t && A(r = e.toString) && !x(n = h(r, e))) return n;
                    throw Z("Can't convert object to primitive value")
                },
                eb = c.TypeError,
                eT = function(e) {
                    if (!eu(ep, e) || !(H || "string" == typeof ep[e])) {
                        var t = "Symbol." + e;
                        H && eu(eg, e) ? ep[e] = eg[e] : z && ev ? ep[e] = ev(t) : ep[e] = eh(t)
                    }
                    return ep[e]
                }("toPrimitive"),
                eE = function(e, t) {
                    if (!x(e) || X(e)) return e;
                    var r, n = em(e, eT);
                    if (n) {
                        if (void 0 === t && (t = "default"), !x(r = h(n, e, t)) || X(r)) return r;
                        throw eb("Can't convert object to primitive value")
                    }
                    return void 0 === t && (t = "number"), ey(e, t)
                },
                eS = function(e) {
                    var t = eE(e, "string");
                    return X(t) ? t : t + ""
                },
                eP = c.document,
                eO = x(eP) && x(eP.createElement),
                eC = !p && !f(function() {
                    return 7 != Object.defineProperty(eO ? eP.createElement("div") : {}, "a", {
                        get: function() {
                            return 7
                        }
                    }).a
                }),
                eD = Object.getOwnPropertyDescriptor;
            d.f = p ? eD : function(e, t) {
                if (e = V(e), t = eS(t), eC) try {
                    return eD(e, t)
                } catch (e) {}
                if (eu(e, t)) return E(!h(m.f, e, t), e[t])
            };
            var e_ = {},
                eI = p && f(function() {
                    return 42 != Object.defineProperty(function() {}, "prototype", {
                        value: 42,
                        writable: !1
                    }).prototype
                }),
                ew = c.String,
                ek = c.TypeError,
                ej = function(e) {
                    if (x(e)) return e;
                    throw ek(ew(e) + " is not an object")
                },
                eR = c.TypeError,
                eM = Object.defineProperty,
                eV = Object.getOwnPropertyDescriptor,
                eA = "enumerable",
                ex = "configurable",
                eN = "writable";
            e_.f = p ? eI ? function(e, t, r) {
                if (ej(e), t = eS(t), ej(r), "function" == typeof e && "prototype" === t && "value" in r && eN in r && !r[eN]) {
                    var n = eV(e, t);
                    n && n[eN] && (e[t] = r.value, r = {
                        configurable: ex in r ? r[ex] : n[ex],
                        enumerable: eA in r ? r[eA] : n[eA],
                        writable: !1
                    })
                }
                return eM(e, t, r)
            } : eM : function(e, t, r) {
                if (ej(e), t = eS(t), ej(r), eC) try {
                    return eM(e, t, r)
                } catch (e) {}
                if ("get" in r || "set" in r) throw eR("Accessors not supported");
                return "value" in r && (e[t] = r.value), e
            };
            var eU = p ? function(e, t, r) {
                    return e_.f(e, t, E(1, r))
                } : function(e, t, r) {
                    return e[t] = r, e
                },
                eK = {
                    exports: {}
                },
                eL = D(Function.toString);
            A(ei.inspectSource) || (ei.inspectSource = function(e) {
                return eL(e)
            });
            var eF = ei.inspectSource,
                eG = c.WeakMap,
                eq = A(eG) && /native code/.test(eF(eG)),
                eB = (0, ee.exports)("keys"),
                eH = {},
                ez = "Object already initialized",
                eW = c.TypeError,
                eX = c.WeakMap;
            if (eq || ei.state) {
                var eJ = ei.state || (ei.state = new eX),
                    eY = D(eJ.get),
                    e$ = D(eJ.has),
                    eQ = D(eJ.set);
                o = function(e, t) {
                    if (e$(eJ, e)) throw new eW(ez);
                    return t.facade = e, eQ(eJ, e, t), t
                }, a = function(e) {
                    return eY(eJ, e) || {}
                }, s = function(e) {
                    return e$(eJ, e)
                }
            } else {
                var eZ, e0 = eB[eZ = "state"] || (eB[eZ] = ef(eZ));
                eH[e0] = !0, o = function(e, t) {
                    if (eu(e, e0)) throw new eW(ez);
                    return t.facade = e, eU(e, e0, t), t
                }, a = function(e) {
                    return eu(e, e0) ? e[e0] : {}
                }, s = function(e) {
                    return eu(e, e0)
                }
            }
            var e1 = a,
                e2 = Function.prototype,
                e4 = p && Object.getOwnPropertyDescriptor,
                e3 = eu(e2, "name") && (!p || p && e4(e2, "name").configurable),
                e5 = String(String).split("String");
            (eK.exports = function(e, t, r, n) {
                var i, u, l = !!n && !!n.unsafe,
                    d = !!n && !!n.enumerable,
                    f = !!n && !!n.noTargetGet,
                    p = n && void 0 !== n.name ? n.name : t;
                if (A(r) && ("Symbol(" === String(p).slice(0, 7) && (p = "[" + String(p).replace(/^Symbol\(([^)]*)\)/, "$1") + "]"), (!eu(r, "name") || e3 && r.name !== p) && eU(r, "name", p), (u = s(i = r) ? a(i) : o(i, {})).source || (u.source = e5.join("string" == typeof p ? p : ""))), e === c) {
                    d ? e[t] = r : er(t, r);
                    return
                }
                l ? !f && e[t] && (d = !0) : delete e[t], d ? e[t] = r : eU(e, t, r)
            })(Function.prototype, "toString", function() {
                return A(this) && e1(this).source || eF(this)
            });
            var e7 = {},
                e8 = Math.ceil,
                e6 = Math.floor,
                e9 = function(e) {
                    var t = +e;
                    return t != t || 0 === t ? 0 : (t > 0 ? e6 : e8)(t)
                },
                te = Math.max,
                tt = Math.min,
                tr = Math.min,
                tn = function(e, t) {
                    var r = e9(e);
                    return r < 0 ? te(r + t, 0) : tt(r, t)
                },
                ti = function(e) {
                    var t;
                    return (t = e.length) > 0 ? tr(e9(t), 9007199254740991) : 0
                },
                to = function(e) {
                    return function(t, r, n) {
                        var i, o = V(t),
                            a = ti(o),
                            s = tn(n, a);
                        if (e && r != r) {
                            for (; a > s;)
                                if ((i = o[s++]) != i) return !0
                        } else
                            for (; a > s; s++)
                                if ((e || s in o) && o[s] === r) return e || s || 0;
                        return !e && -1
                    }
                },
                ta = {
                    includes: to(!0),
                    indexOf: to(!1)
                }.indexOf,
                ts = D([].push),
                tu = function(e, t) {
                    var r, n = V(e),
                        i = 0,
                        o = [];
                    for (r in n) !eu(eH, r) && eu(n, r) && ts(o, r);
                    for (; t.length > i;) eu(n, r = t[i++]) && (~ta(o, r) || ts(o, r));
                    return o
                },
                tl = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"],
                tc = tl.concat("length", "prototype");
            e7.f = Object.getOwnPropertyNames || function(e) {
                return tu(e, tc)
            };
            var td = {};
            td.f = Object.getOwnPropertySymbols;
            var tf = D([].concat),
                tp = N("Reflect", "ownKeys") || function(e) {
                    var t = e7.f(ej(e)),
                        r = td.f;
                    return r ? tf(t, r(e)) : t
                },
                tg = /#|\.prototype\./,
                tv = function(e, t) {
                    var r = tm[th(e)];
                    return r == tb || r != ty && (A(t) ? f(t) : !!t)
                },
                th = tv.normalize = function(e) {
                    return String(e).replace(tg, ".").toLowerCase()
                },
                tm = tv.data = {},
                ty = tv.NATIVE = "N",
                tb = tv.POLYFILL = "P",
                tT = d.f,
                tE = eK.exports,
                tS = function(e, t, r) {
                    for (var n = tp(t), i = e_.f, o = d.f, a = 0; a < n.length; a++) {
                        var s = n[a];
                        eu(e, s) || r && eu(r, s) || i(e, s, o(t, s))
                    }
                },
                tP = Object.keys || function(e) {
                    return tu(e, tl)
                },
                tO = Object.assign,
                tC = Object.defineProperty,
                tD = D([].concat),
                t_ = !tO || f(function() {
                    if (p && 1 !== tO({
                            b: 1
                        }, tO(tC({}, "a", {
                            enumerable: !0,
                            get: function() {
                                tC(this, "b", {
                                    value: 3,
                                    enumerable: !1
                                })
                            }
                        }), {
                            b: 2
                        })).b) return !0;
                    var e = {},
                        t = {},
                        r = Symbol(),
                        n = "abcdefghijklmnopqrst";
                    return e[r] = 7, n.split("").forEach(function(e) {
                        t[e] = e
                    }), 7 != tO({}, e)[r] || tP(tO({}, t)).join("") != n
                }) ? function(e, t) {
                    for (var r = ea(e), n = arguments.length, i = 1, o = td.f, a = m.f; n > i;)
                        for (var s, u = j(arguments[i++]), l = o ? tD(tP(u), o(u)) : tP(u), c = l.length, d = 0; c > d;) s = l[d++], (!p || h(a, u, s)) && (r[s] = u[s]);
                    return r
                } : tO;

            function tI(e, t) {
                var r = {};
                for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && 0 > t.indexOf(n) && (r[n] = e[n]);
                if (null != e && "function" == typeof Object.getOwnPropertySymbols)
                    for (var i = 0, n = Object.getOwnPropertySymbols(e); i < n.length; i++) 0 > t.indexOf(n[i]) && Object.prototype.propertyIsEnumerable.call(e, n[i]) && (r[n[i]] = e[n[i]]);
                return r
            }! function(e, t) {
                var r, n, i, o, a, s = e.target,
                    u = e.global,
                    l = e.stat;
                if (r = u ? c : l ? c[s] || er(s, {}) : (c[s] || {}).prototype)
                    for (n in t) {
                        if (o = t[n], i = e.noTargetGet ? (a = tT(r, n)) && a.value : r[n], !tv(u ? n : s + (l ? "." : "#") + n, e.forced) && void 0 !== i) {
                            if (typeof o == typeof i) continue;
                            tS(o, i)
                        }(e.sham || i && i.sham) && eU(o, "sham", !0), tE(r, n, o, e)
                    }
            }({
                target: "Object",
                stat: !0,
                forced: Object.assign !== t_
            }, {
                assign: t_
            });
            class tw extends Error {
                constructor() {
                    super("Properties provided are invalid."), this.name = "Invalid Properties"
                }
            }
            class tk extends Error {
                constructor(e) {
                    super(`Function: ${e} has to be initialized before usage.`), this.name = "Funtion not initialized error."
                }
            }
            class tj {
                constructor(e) {
                    this._vendor = e.vendor, this.onError = e.onError, this.getSuperEventProps = e.getSuperEventProps ? e.getSuperEventProps : () => {
                        throw new tk("getSuperEventProps")
                    }, this.getEngagementEventProps = e.getEngagementEventProps ? e.getEngagementEventProps : () => {
                        throw new tk("getEngagementEventProps")
                    }
                }
                setUserProperties(e) {
                    this._vendor.setUserProperties(e)
                }
                logPageViewedEvent(e) {
                    let t = this.getEngagementEventProps(),
                        r = e.page_name ? Object.assign(Object.assign({}, t), e) : t;
                    this.logEventWithSuperProps("page viewed", r)
                }
                logSystemEvent(e, t) {
                    this._vendor.logEvent(e, t)
                }
                logProcessEvent(e, t) {
                    this._vendor.logEvent(e, t)
                }
                logContentViewedEvent(e) {
                    this.checkProps(e) && this.logEventWithSuperProps("content viewed", Object.assign(Object.assign({}, this.getEngagementEventProps()), e))
                }
                logClickEvent(e) {
                    if (this.checkProps(e)) {
                        let {
                            click_value: t
                        } = e, r = tI(e, ["click_value"]);
                        this.logEventWithSuperProps("click", Object.assign(Object.assign(Object.assign({}, this.getEngagementEventProps()), {
                            click_value: t.toLowerCase()
                        }), r))
                    }
                }
                logStoreSelectedEvent(e) {
                    this.checkProps(e) && this.logEventWithSuperProps("store selected", Object.assign(Object.assign({}, this.getEngagementEventProps()), e))
                }
                logSlideEvent(e) {
                    this.checkProps(e) && this.logEventWithSuperProps("slide", Object.assign(Object.assign({}, this.getEngagementEventProps()), e))
                }
                logSearchEvent(e) {
                    this.checkProps(e) && this.logEventWithSuperProps("search", Object.assign(Object.assign({}, this.getEngagementEventProps()), e))
                }
                logApplyRedirectEvent() {
                    this.logEventWithSuperProps("apply redirect", this.getEngagementEventProps())
                }
                logSignAgreementEvent(e) {
                    this.logEventWithSuperProps("sign origination agreement", Object.assign({}, e))
                }
                logMerchantLeadEvent(e) {
                    this.checkProps(e) && this.logEventWithSuperProps("merchant lead created", Object.assign({
                        process: "merchant lead acquisition"
                    }, e))
                }
                logPersonAvailableEvent(e) {
                    this._vendor.logEvent("person_id available", e)
                }
                logApplicationProcessEvent(e) {
                    let t = e.event_name,
                        r = e.event_properties,
                        {
                            application_id: n,
                            status: i,
                            sub_status: o
                        } = r,
                        a = tI(r, ["application_id", "status", "sub_status"]);
                    if (this.checkProps(a)) switch (t) {
                        case "application submitted":
                            this.logAplicationSubmittedEvent(t, Object.assign(Object.assign({}, a), {
                                application_id: n
                            }));
                            break;
                        case "application status changed":
                            this.logAplicationStatusChangedEvent(t, Object.assign(Object.assign({}, a), {
                                application_id: n,
                                status: i,
                                sub_status: o
                            }));
                            break;
                        default:
                            this.logEventWithSuperProps(t, a)
                    }
                }
                logAplicationSubmittedEvent(e, t) {
                    var r;
                    if (t.application_id) this.logEventWithSuperProps(e, t);
                    else {
                        null === (r = this.onError) || void 0 === r || r.call(this, new tw);
                        return
                    }
                }
                logAplicationStatusChangedEvent(e, t) {
                    var r;
                    if (t.application_id && t.status) this.logEventWithSuperProps(e, t);
                    else {
                        null === (r = this.onError) || void 0 === r || r.call(this, new tw);
                        return
                    }
                }
                logEventWithSuperProps(e, t) {
                    this._vendor.logEvent(e, Object.assign(Object.assign({}, this.getSuperEventProps()), t))
                }
                checkProps(e) {
                    return e && Object.values(e).every(e => {
                        var t;
                        return !!e || (null === (t = this.onError) || void 0 === t || t.call(this, new tw), !1)
                    })
                }
            }
        },
        68470: function(e, t, r) {
            "use strict";
            let n, i, o, a;
            r.d(t, {
                X3: function() {
                    return g
                }
            });
            let s = (e, t) => t.some(t => e instanceof t),
                u = new WeakMap,
                l = new WeakMap,
                c = new WeakMap,
                d = {
                    get(e, t, r) {
                        if (e instanceof IDBTransaction) {
                            if ("done" === t) return u.get(e);
                            if ("store" === t) return r.objectStoreNames[1] ? void 0 : r.objectStore(r.objectStoreNames[0])
                        }
                        return f(e[t])
                    },
                    set: (e, t, r) => (e[t] = r, !0),
                    has: (e, t) => e instanceof IDBTransaction && ("done" === t || "store" === t) || t in e
                };

            function f(e) {
                var t;
                if (e instanceof IDBRequest) return function(e) {
                    let t = new Promise((t, r) => {
                        let n = () => {
                                e.removeEventListener("success", i), e.removeEventListener("error", o)
                            },
                            i = () => {
                                t(f(e.result)), n()
                            },
                            o = () => {
                                r(e.error), n()
                            };
                        e.addEventListener("success", i), e.addEventListener("error", o)
                    });
                    return c.set(t, e), t
                }(e);
                if (l.has(e)) return l.get(e);
                let r = "function" == typeof(t = e) ? (i || (i = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(t) ? function(...e) {
                    return t.apply(p(this), e), f(this.request)
                } : function(...e) {
                    return f(t.apply(p(this), e))
                } : (t instanceof IDBTransaction && function(e) {
                    if (u.has(e)) return;
                    let t = new Promise((t, r) => {
                        let n = () => {
                                e.removeEventListener("complete", i), e.removeEventListener("error", o), e.removeEventListener("abort", o)
                            },
                            i = () => {
                                t(), n()
                            },
                            o = () => {
                                r(e.error || new DOMException("AbortError", "AbortError")), n()
                            };
                        e.addEventListener("complete", i), e.addEventListener("error", o), e.addEventListener("abort", o)
                    });
                    u.set(e, t)
                }(t), s(t, n || (n = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]))) ? new Proxy(t, d) : t;
                return r !== e && (l.set(e, r), c.set(r, e)), r
            }
            let p = e => c.get(e);

            function g(e, t, {
                blocked: r,
                upgrade: n,
                blocking: i,
                terminated: o
            } = {}) {
                let a = indexedDB.open(e, t),
                    s = f(a);
                return n && a.addEventListener("upgradeneeded", e => {
                    n(f(a.result), e.oldVersion, e.newVersion, f(a.transaction), e)
                }), r && a.addEventListener("blocked", e => r(e.oldVersion, e.newVersion, e)), s.then(e => {
                    o && e.addEventListener("close", () => o()), i && e.addEventListener("versionchange", e => i(e.oldVersion, e.newVersion, e))
                }).catch(() => {}), s
            }
            let v = ["get", "getKey", "getAll", "getAllKeys", "count"],
                h = ["put", "add", "delete", "clear"],
                m = new Map;

            function y(e, t) {
                if (!(e instanceof IDBDatabase && !(t in e) && "string" == typeof t)) return;
                if (m.get(t)) return m.get(t);
                let r = t.replace(/FromIndex$/, ""),
                    n = t !== r,
                    i = h.includes(r);
                if (!(r in (n ? IDBIndex : IDBObjectStore).prototype) || !(i || v.includes(r))) return;
                let o = async function(e, ...t) {
                    let o = this.transaction(e, i ? "readwrite" : "readonly"),
                        a = o.store;
                    return n && (a = a.index(t.shift())), (await Promise.all([a[r](...t), i && o.done]))[0]
                };
                return m.set(t, o), o
            }
            d = { ...o = d,
                get: (e, t, r) => y(e, t) || o.get(e, t, r),
                has: (e, t) => !!y(e, t) || o.has(e, t)
            };
            let b = ["continue", "continuePrimaryKey", "advance"],
                T = {},
                E = new WeakMap,
                S = new WeakMap,
                P = {
                    get(e, t) {
                        if (!b.includes(t)) return e[t];
                        let r = T[t];
                        return r || (r = T[t] = function(...e) {
                            E.set(this, S.get(this)[t](...e))
                        }), r
                    }
                };
            async function* O(...e) {
                let t = this;
                if (t instanceof IDBCursor || (t = await t.openCursor(...e)), !t) return;
                let r = new Proxy(t, P);
                for (S.set(r, t), c.set(r, p(t)); t;) yield r, t = await (E.get(r) || t.continue()), E.delete(r)
            }

            function C(e, t) {
                return t === Symbol.asyncIterator && s(e, [IDBIndex, IDBObjectStore, IDBCursor]) || "iterate" === t && s(e, [IDBIndex, IDBObjectStore])
            }
            d = { ...a = d,
                get: (e, t, r) => C(e, t) ? O : a.get(e, t, r),
                has: (e, t) => C(e, t) || a.has(e, t)
            }
        }
    }
]);