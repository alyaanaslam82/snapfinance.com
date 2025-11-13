! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = Error().stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "0fac0b0d-c550-42f2-87b3-0154dbbcaa06", e._sentryDebugIdIdentifier = "sentry-dbid-0fac0b0d-c550-42f2-87b3-0154dbbcaa06")
    } catch (e) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [353], {
        50353: function(e, t, n) {
            n.r(t), n.d(t, {
                AmplitudeBrowser: function() {
                    return rw
                },
                Identify: function() {
                    return M.h2
                },
                Revenue: function() {
                    return $
                },
                Types: function() {
                    return E
                },
                add: function() {
                    return rT
                },
                createInstance: function() {
                    return rE
                },
                extendSession: function() {
                    return rk
                },
                flush: function() {
                    return rA
                },
                getDeviceId: function() {
                    return rP
                },
                getSessionId: function() {
                    return rx
                },
                getUserId: function() {
                    return rO
                },
                groupIdentify: function() {
                    return rR
                },
                identify: function() {
                    return rC
                },
                init: function() {
                    return rN
                },
                logEvent: function() {
                    return rU
                },
                remove: function() {
                    return rL
                },
                reset: function() {
                    return rD
                },
                revenue: function() {
                    return rq
                },
                runQueuedFunctions: function() {
                    return er
                },
                setDeviceId: function() {
                    return rj
                },
                setGroup: function() {
                    return rF
                },
                setOptOut: function() {
                    return rM
                },
                setSessionId: function() {
                    return rV
                },
                setTransport: function() {
                    return r$
                },
                setUserId: function() {
                    return rz
                },
                track: function() {
                    return rK
                }
            });
            var r, i, o, s, u, a, c, l, d, f, v, h, p, g, _, y, m, b, w, E, S = n(86166),
                I = n(25825),
                T = n(91305),
                k = n(11431),
                A = function() {
                    var e, t = (0, k.l)();
                    return (null === (e = null == t ? void 0 : t.location) || void 0 === e ? void 0 : e.search) ? t.location.search.substring(1).split("&").filter(Boolean).reduce(function(e, t) {
                        var n = t.split("=", 2),
                            r = P(n[0]),
                            i = P(n[1]);
                        return i && (e[r] = i), e
                    }, {}) : {}
                },
                P = function(e) {
                    void 0 === e && (e = "");
                    try {
                        return decodeURIComponent(e)
                    } catch (e) {
                        return ""
                    }
                },
                x = n(65308),
                O = n(31),
                R = n(519),
                C = function(e, t) {
                    var n = Math.max(t, 1);
                    return e.reduce(function(e, t, r) {
                        var i = Math.floor(r / n);
                        return e[i] || (e[i] = []), e[i].push(t), e
                    }, [])
                },
                N = function(e, t, n) {
                    return void 0 === t && (t = 0), void 0 === n && (n = O.q.Unknown), {
                        event: e,
                        code: t,
                        message: n
                    }
                },
                U = n(50797),
                L = (0, I.__spreadArray)([], (0, I.__read)(Array(256).keys()), !1).map(function(e) {
                    return e.toString(16).padStart(2, "0")
                }),
                D = function(e) {
                    var t, n = (0, k.l)();
                    if (!(null === (t = null == n ? void 0 : n.crypto) || void 0 === t ? void 0 : t.getRandomValues)) return e ? (e ^ 16 * Math.random() >> e / 4).toString(16) : (String(1e7) + String(-1e3) + String(-4e3) + String(-8e3) + String(-1e11)).replace(/[018]/g, D);
                    var r = n.crypto.getRandomValues(new Uint8Array(16));
                    return r[6] = 15 & r[6] | 64, r[8] = 63 & r[8] | 128, (0, I.__spreadArray)([], (0, I.__read)(r.entries()), !1).map(function(e) {
                        var t = (0, I.__read)(e, 2),
                            n = t[0],
                            r = t[1];
                        return [4, 6, 8, 10].includes(n) ? "-".concat(L[r]) : L[r]
                    }).join("")
                };

            function q(e) {
                var t = "";
                try {
                    "body" in e && (t = JSON.stringify(e.body, null, 2))
                } catch (e) {}
                return t
            }
            var j = function() {
                    function e() {
                        this.name = "amplitude", this.type = "destination", this.retryTimeout = 1e3, this.throttleTimeout = 3e4, this.storageKey = "", this.scheduleId = null, this.scheduledTimeout = 0, this.flushId = null, this.queue = []
                    }
                    return e.prototype.setup = function(e) {
                        var t;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var n, r = this;
                            return (0, I.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        return this.config = e, this.storageKey = "".concat(R.f1, "_").concat(this.config.apiKey.substring(0, 10)), [4, null === (t = this.config.storageProvider) || void 0 === t ? void 0 : t.get(this.storageKey)];
                                    case 1:
                                        return (n = i.sent()) && n.length > 0 && Promise.all(n.map(function(e) {
                                            return r.execute(e)
                                        })).catch(), [2, Promise.resolve(void 0)]
                                }
                            })
                        })
                    }, e.prototype.execute = function(e) {
                        var t = this;
                        return e.insert_id || (e.insert_id = D()), new Promise(function(n) {
                            t.queue.push({
                                event: e,
                                attempts: 0,
                                callback: function(e) {
                                    return n(e)
                                },
                                timeout: 0
                            }), t.schedule(t.config.flushIntervalMillis), t.saveEvents()
                        })
                    }, e.prototype.removeEventsExceedFlushMaxRetries = function(e) {
                        var t = this;
                        return e.filter(function(e) {
                            return e.attempts += 1, e.attempts < t.config.flushMaxRetries || (t.fulfillRequest([e], 500, "Event rejected due to exceeded retry count"), !1)
                        })
                    }, e.prototype.scheduleEvents = function(e) {
                        var t = this;
                        e.forEach(function(e) {
                            t.schedule(0 === e.timeout ? t.config.flushIntervalMillis : e.timeout)
                        })
                    }, e.prototype.schedule = function(e) {
                        var t = this;
                        if (!this.config.offline && (null === this.scheduleId || this.scheduleId && e > this.scheduledTimeout)) {
                            this.scheduleId && clearTimeout(this.scheduleId), this.scheduledTimeout = e, this.scheduleId = setTimeout(function() {
                                t.queue = t.queue.map(function(e) {
                                    return e.timeout = 0, e
                                }), t.flush(!0)
                            }, e);
                            return
                        }
                    }, e.prototype.resetSchedule = function() {
                        this.scheduleId = null, this.scheduledTimeout = 0
                    }, e.prototype.flush = function(e) {
                        return void 0 === e && (e = !1), (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t, n, r = this;
                            return (0, I.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        if (this.config.offline) return this.resetSchedule(), this.config.loggerProvider.debug("Skipping flush while offline."), [2];
                                        if (this.flushId) return this.resetSchedule(), this.config.loggerProvider.debug("Skipping flush because previous flush has not resolved."), [2];
                                        return this.flushId = this.scheduleId, this.resetSchedule(), t = [], n = [], this.queue.forEach(function(e) {
                                            return 0 === e.timeout ? t.push(e) : n.push(e)
                                        }), [4, C(t, this.config.flushQueueSize).reduce(function(t, n) {
                                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                                return (0, I.__generator)(this, function(r) {
                                                    switch (r.label) {
                                                        case 0:
                                                            return [4, t];
                                                        case 1:
                                                            return r.sent(), [4, this.send(n, e)];
                                                        case 2:
                                                            return [2, r.sent()]
                                                    }
                                                })
                                            })
                                        }, Promise.resolve())];
                                    case 1:
                                        return i.sent(), this.flushId = null, this.scheduleEvents(this.queue), [2]
                                }
                            })
                        })
                    }, e.prototype.send = function(e, t) {
                        return void 0 === t && (t = !0), (0, I.__awaiter)(this, void 0, void 0, function() {
                            var n, r, i, o;
                            return (0, I.__generator)(this, function(s) {
                                switch (s.label) {
                                    case 0:
                                        if (!this.config.apiKey) return [2, this.fulfillRequest(e, 400, "Event rejected due to missing API key")];
                                        n = {
                                            api_key: this.config.apiKey,
                                            events: e.map(function(e) {
                                                var t = e.event;
                                                return t.extra, (0, I.__rest)(t, ["extra"])
                                            }),
                                            options: {
                                                min_id_length: this.config.minIdLength
                                            },
                                            client_upload_time: new Date().toISOString(),
                                            request_metadata: this.config.requestMetadata
                                        }, this.config.requestMetadata = new U.Dg, s.label = 1;
                                    case 1:
                                        return s.trys.push([1, 3, , 4]), r = (0, U.RG)(this.config.serverUrl, this.config.serverZone, this.config.useBatch).serverUrl, [4, this.config.transportProvider.send(r, n)];
                                    case 2:
                                        if (null === (i = s.sent())) return this.fulfillRequest(e, 0, "Unexpected error occurred"), [2];
                                        if (!t) return "body" in i ? this.fulfillRequest(e, i.statusCode, "".concat(i.status, ": ").concat(q(i))) : this.fulfillRequest(e, i.statusCode, i.status), [2];
                                        return this.handleResponse(i, e), [3, 4];
                                    case 3:
                                        var u;
                                        return o = (u = s.sent()) instanceof Error ? u.message : String(u), this.config.loggerProvider.error(o), this.handleResponse({
                                            status: O.q.Failed,
                                            statusCode: 0
                                        }, e), [3, 4];
                                    case 4:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.handleResponse = function(e, t) {
                        var n = e.status;
                        switch (n) {
                            case O.q.Success:
                                this.handleSuccessResponse(e, t);
                                break;
                            case O.q.Invalid:
                                this.handleInvalidResponse(e, t);
                                break;
                            case O.q.PayloadTooLarge:
                                this.handlePayloadTooLargeResponse(e, t);
                                break;
                            case O.q.RateLimit:
                                this.handleRateLimitResponse(e, t);
                                break;
                            default:
                                this.config.loggerProvider.warn("{code: 0, error: \"Status '".concat(n, "' provided for ").concat(t.length, ' events"}')), this.handleOtherResponse(t)
                        }
                    }, e.prototype.handleSuccessResponse = function(e, t) {
                        this.fulfillRequest(t, e.statusCode, "Event tracked successfully")
                    }, e.prototype.handleInvalidResponse = function(e, t) {
                        var n = this;
                        if (e.body.missingField || e.body.error.startsWith("Invalid API key")) {
                            this.fulfillRequest(t, e.statusCode, e.body.error);
                            return
                        }
                        var r = new Set((0, I.__spreadArray)((0, I.__spreadArray)((0, I.__spreadArray)((0, I.__spreadArray)([], (0, I.__read)(Object.values(e.body.eventsWithInvalidFields)), !1), (0, I.__read)(Object.values(e.body.eventsWithMissingFields)), !1), (0, I.__read)(Object.values(e.body.eventsWithInvalidIdLengths)), !1), (0, I.__read)(e.body.silencedEvents), !1).flat()),
                            i = t.filter(function(t, i) {
                                if (r.has(i)) {
                                    n.fulfillRequest([t], e.statusCode, e.body.error);
                                    return
                                }
                                return !0
                            });
                        i.length > 0 && this.config.loggerProvider.warn(q(e));
                        var o = this.removeEventsExceedFlushMaxRetries(i);
                        this.scheduleEvents(o)
                    }, e.prototype.handlePayloadTooLargeResponse = function(e, t) {
                        if (1 === t.length) {
                            this.fulfillRequest(t, e.statusCode, e.body.error);
                            return
                        }
                        this.config.loggerProvider.warn(q(e)), this.config.flushQueueSize /= 2;
                        var n = this.removeEventsExceedFlushMaxRetries(t);
                        this.scheduleEvents(n)
                    }, e.prototype.handleRateLimitResponse = function(e, t) {
                        var n = this,
                            r = Object.keys(e.body.exceededDailyQuotaUsers),
                            i = Object.keys(e.body.exceededDailyQuotaDevices),
                            o = e.body.throttledEvents,
                            s = new Set(r),
                            u = new Set(i),
                            a = new Set(o),
                            c = t.filter(function(t, r) {
                                if (t.event.user_id && s.has(t.event.user_id) || t.event.device_id && u.has(t.event.device_id)) {
                                    n.fulfillRequest([t], e.statusCode, e.body.error);
                                    return
                                }
                                return a.has(r) && (t.timeout = n.throttleTimeout), !0
                            });
                        c.length > 0 && this.config.loggerProvider.warn(q(e));
                        var l = this.removeEventsExceedFlushMaxRetries(c);
                        this.scheduleEvents(l)
                    }, e.prototype.handleOtherResponse = function(e) {
                        var t = this,
                            n = e.map(function(e) {
                                return e.timeout = e.attempts * t.retryTimeout, e
                            }),
                            r = this.removeEventsExceedFlushMaxRetries(n);
                        this.scheduleEvents(r)
                    }, e.prototype.fulfillRequest = function(e, t, n) {
                        this.removeEvents(e), e.forEach(function(e) {
                            return e.callback(N(e.event, t, n))
                        })
                    }, e.prototype.saveEvents = function() {
                        if (this.config.storageProvider) {
                            var e = this.queue.map(function(e) {
                                return e.event
                            });
                            this.config.storageProvider.set(this.storageKey, e)
                        }
                    }, e.prototype.removeEvents = function(e) {
                        this.queue = this.queue.filter(function(t) {
                            return !e.some(function(e) {
                                return e.event.insert_id === t.event.insert_id
                            })
                        }), this.saveEvents()
                    }, e
                }(),
                F = function() {
                    function e() {
                        this.name = "identity", this.type = "before", this.identityStore = (0, x.bM)().identityStore
                    }
                    return e.prototype.execute = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t;
                            return (0, I.__generator)(this, function(n) {
                                return (t = e.user_properties) && this.identityStore.editIdentity().updateUserProperties(t).commit(), [2, e]
                            })
                        })
                    }, e.prototype.setup = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(t) {
                                return e.instanceName && (this.identityStore = (0, x.bM)(e.instanceName).identityStore), [2]
                            })
                        })
                    }, e
                }(),
                M = n(24898),
                V = n(42915),
                $ = function() {
                    function e() {
                        this.productId = "", this.quantity = 1, this.price = 0
                    }
                    return e.prototype.setProductId = function(e) {
                        return this.productId = e, this
                    }, e.prototype.setQuantity = function(e) {
                        return e > 0 && (this.quantity = e), this
                    }, e.prototype.setPrice = function(e) {
                        return this.price = e, this
                    }, e.prototype.setRevenueType = function(e) {
                        return this.revenueType = e, this
                    }, e.prototype.setCurrency = function(e) {
                        return this.currency = e, this
                    }, e.prototype.setRevenue = function(e) {
                        return this.revenue = e, this
                    }, e.prototype.setReceipt = function(e) {
                        return this.receipt = e, this
                    }, e.prototype.setReceiptSig = function(e) {
                        return this.receiptSig = e, this
                    }, e.prototype.setEventProperties = function(e) {
                        return (0, V.L)(e) && (this.properties = e), this
                    }, e.prototype.getEventProperties = function() {
                        var e = this.properties ? (0, I.__assign)({}, this.properties) : {};
                        return e[v.REVENUE_PRODUCT_ID] = this.productId, e[v.REVENUE_QUANTITY] = this.quantity, e[v.REVENUE_PRICE] = this.price, e[v.REVENUE_TYPE] = this.revenueType, e[v.REVENUE_CURRENCY] = this.currency, e[v.REVENUE] = this.revenue, e[v.RECEIPT] = this.receipt, e[v.RECEIPT_SIG] = this.receiptSig, e
                    }, e
                }();
            (r = v || (v = {})).REVENUE_PRODUCT_ID = "$productId", r.REVENUE_QUANTITY = "$quantity", r.REVENUE_PRICE = "$price", r.REVENUE_TYPE = "$revenueType", r.REVENUE_CURRENCY = "$currency", r.REVENUE = "$revenue", r.RECEIPT = "$receipt", r.RECEIPT_SIG = "$receiptSig";
            var z = function(e, t) {
                    return void 0 === t && (t = Date.now()), Date.now() - t > e
                },
                K = n(92034),
                J = function() {
                    function e(e) {
                        this.client = e, this.queue = [], this.applying = !1, this.plugins = []
                    }
                    return e.prototype.register = function(e, t) {
                        var n, r;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        if (this.plugins.some(function(t) {
                                                return t.name === e.name
                                            })) return this.loggerProvider.warn("Plugin with name ".concat(e.name, " already exists, skipping registration")), [2];
                                        return void 0 === e.name && (e.name = D(), this.loggerProvider.warn("Plugin name is undefined. \n      Generating a random UUID for plugin name: ".concat(e.name, ". \n      Set a name for the plugin to prevent it from being added multiple times."))), e.type = null !== (n = e.type) && void 0 !== n ? n : "enrichment", [4, null === (r = e.setup) || void 0 === r ? void 0 : r.call(e, t, this.client)];
                                    case 1:
                                        return i.sent(), this.plugins.push(e), [2]
                                }
                            })
                        })
                    }, e.prototype.deregister = function(e, t) {
                        var n;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var r, i;
                            return (0, I.__generator)(this, function(o) {
                                switch (o.label) {
                                    case 0:
                                        if (-1 === (r = this.plugins.findIndex(function(t) {
                                                return t.name === e
                                            }))) return t.loggerProvider.warn("Plugin with name ".concat(e, " does not exist, skipping deregistration")), [2];
                                        return i = this.plugins[r], this.plugins.splice(r, 1), [4, null === (n = i.teardown) || void 0 === n ? void 0 : n.call(i)];
                                    case 1:
                                        return o.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.reset = function(e) {
                        this.applying = !1, this.plugins.map(function(e) {
                            var t;
                            return null === (t = e.teardown) || void 0 === t ? void 0 : t.call(e)
                        }), this.plugins = [], this.client = e
                    }, e.prototype.push = function(e) {
                        var t = this;
                        return new Promise(function(n) {
                            t.queue.push([e, n]), t.scheduleApply(0)
                        })
                    }, e.prototype.scheduleApply = function(e) {
                        var t = this;
                        this.applying || (this.applying = !0, setTimeout(function() {
                            t.apply(t.queue.shift()).then(function() {
                                t.applying = !1, t.queue.length > 0 && t.scheduleApply(0)
                            })
                        }, e))
                    }, e.prototype.apply = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t, n, r, i, o, s, u, a, c, l, d, f, v, h, p;
                            return (0, I.__generator)(this, function(g) {
                                switch (g.label) {
                                    case 0:
                                        if (!e) return [2];
                                        t = (0, I.__read)(e, 1)[0], n = (0, I.__read)(e, 2)[1], this.loggerProvider.log("Timeline.apply: Initial event", t), r = this.plugins.filter(function(e) {
                                            return "before" === e.type
                                        }), g.label = 1;
                                    case 1:
                                        g.trys.push([1, 6, 7, 8]), o = (i = (0, I.__values)(r)).next(), g.label = 2;
                                    case 2:
                                        if (o.done) return [3, 5];
                                        if (!(s = o.value).execute) return [3, 4];
                                        return [4, s.execute((0, I.__assign)({}, t))];
                                    case 3:
                                        if (null === (u = g.sent())) return this.loggerProvider.log("Timeline.apply: Event filtered out by before plugin '".concat(String(s.name), "', event: ").concat(JSON.stringify(t))), n({
                                            event: t,
                                            code: 0,
                                            message: ""
                                        }), [2];
                                        t = u, this.loggerProvider.log("Timeline.apply: Event after before plugin '".concat(String(s.name), "', event: ").concat(JSON.stringify(t))), g.label = 4;
                                    case 4:
                                        return o = i.next(), [3, 2];
                                    case 5:
                                        return [3, 8];
                                    case 6:
                                        return f = {
                                            error: g.sent()
                                        }, [3, 8];
                                    case 7:
                                        try {
                                            o && !o.done && (v = i.return) && v.call(i)
                                        } finally {
                                            if (f) throw f.error
                                        }
                                        return [7];
                                    case 8:
                                        a = this.plugins.filter(function(e) {
                                            return "enrichment" === e.type || void 0 === e.type
                                        }), g.label = 9;
                                    case 9:
                                        g.trys.push([9, 14, 15, 16]), l = (c = (0, I.__values)(a)).next(), g.label = 10;
                                    case 10:
                                        if (l.done) return [3, 13];
                                        if (!(s = l.value).execute) return [3, 12];
                                        return [4, s.execute((0, I.__assign)({}, t))];
                                    case 11:
                                        if (null === (u = g.sent())) return this.loggerProvider.log("Timeline.apply: Event filtered out by enrichment plugin '".concat(String(s.name), "', event: ").concat(JSON.stringify(t))), n({
                                            event: t,
                                            code: 0,
                                            message: ""
                                        }), [2];
                                        t = u, this.loggerProvider.log("Timeline.apply: Event after enrichment plugin '".concat(String(s.name), "', event: ").concat(JSON.stringify(t))), g.label = 12;
                                    case 12:
                                        return l = c.next(), [3, 10];
                                    case 13:
                                        return [3, 16];
                                    case 14:
                                        return h = {
                                            error: g.sent()
                                        }, [3, 16];
                                    case 15:
                                        try {
                                            l && !l.done && (p = c.return) && p.call(c)
                                        } finally {
                                            if (h) throw h.error
                                        }
                                        return [7];
                                    case 16:
                                        return d = this.plugins.filter(function(e) {
                                            return "destination" === e.type
                                        }), this.loggerProvider.log("Timeline.apply: Final event before destinations, event: ".concat(JSON.stringify(t))), Promise.all(d.map(function(e) {
                                            var n = (0, I.__assign)({}, t);
                                            return e.execute(n).catch(function(e) {
                                                return N(n, 0, String(e))
                                            })
                                        })).then(function(e) {
                                            var r = (0, I.__read)(e, 1)[0] || N(t, 100, "Event not tracked, no destination plugins on the instance");
                                            n(r)
                                        }), [2]
                                }
                            })
                        })
                    }, e.prototype.flush = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var e, t = this;
                            return (0, I.__generator)(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        return e = this.queue, this.queue = [], [4, Promise.all(e.map(function(e) {
                                            return t.apply(e)
                                        }))];
                                    case 1:
                                        return n.sent(), [4, Promise.all(this.plugins.filter(function(e) {
                                            return "destination" === e.type
                                        }).map(function(e) {
                                            return e.flush && e.flush()
                                        }))];
                                    case 2:
                                        return n.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.onIdentityChanged = function(e) {
                        this.plugins.forEach(function(t) {
                            var n;
                            null === (n = t.onIdentityChanged) || void 0 === n || n.call(t, e)
                        })
                    }, e.prototype.onSessionIdChanged = function(e) {
                        this.plugins.forEach(function(t) {
                            var n;
                            null === (n = t.onSessionIdChanged) || void 0 === n || n.call(t, e)
                        })
                    }, e.prototype.onOptOutChanged = function(e) {
                        this.plugins.forEach(function(t) {
                            var n;
                            null === (n = t.onOptOutChanged) || void 0 === n || n.call(t, e)
                        })
                    }, e
                }(),
                G = function(e, t) {
                    return (0, I.__assign)((0, I.__assign)({}, t), {
                        event_type: K.J.IDENTIFY,
                        user_properties: e.getUserProperties()
                    })
                },
                Y = function(e, t, n, r) {
                    var i;
                    return (0, I.__assign)((0, I.__assign)({}, r), {
                        event_type: K.J.GROUP_IDENTIFY,
                        group_properties: n.getUserProperties(),
                        groups: ((i = {})[e] = t, i)
                    })
                },
                B = function(e, t, n) {
                    var r, i = new M.h2;
                    return i.set(e, t), (0, I.__assign)((0, I.__assign)({}, n), {
                        event_type: K.J.IDENTIFY,
                        user_properties: i.getUserProperties(),
                        groups: ((r = {})[e] = t, r)
                    })
                },
                W = function() {
                    function e(e) {
                        void 0 === e && (e = "$default"), this.initializing = !1, this.isReady = !1, this.q = [], this.dispatchQ = [], this.logEvent = this.track.bind(this), this.timeline = new J(this), this.name = e
                    }
                    return e.prototype._init = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(t) {
                                switch (t.label) {
                                    case 0:
                                        return this.config = e, this.timeline.reset(this), this.timeline.loggerProvider = this.config.loggerProvider, [4, this.runQueuedFunctions("q")];
                                    case 1:
                                        return t.sent(), this.isReady = !0, [2]
                                }
                            })
                        })
                    }, e.prototype.runQueuedFunctions = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t, n, r, i, o, s;
                            return (0, I.__generator)(this, function(u) {
                                switch (u.label) {
                                    case 0:
                                        t = this[e], this[e] = [], u.label = 1;
                                    case 1:
                                        u.trys.push([1, 8, 9, 10]), r = (n = (0, I.__values)(t)).next(), u.label = 2;
                                    case 2:
                                        if (r.done) return [3, 7];
                                        if (!((i = (0, r.value)()) && "promise" in i)) return [3, 4];
                                        return [4, i.promise];
                                    case 3:
                                        return u.sent(), [3, 6];
                                    case 4:
                                        return [4, i];
                                    case 5:
                                        u.sent(), u.label = 6;
                                    case 6:
                                        return r = n.next(), [3, 2];
                                    case 7:
                                        return [3, 10];
                                    case 8:
                                        return o = {
                                            error: u.sent()
                                        }, [3, 10];
                                    case 9:
                                        try {
                                            r && !r.done && (s = n.return) && s.call(n)
                                        } finally {
                                            if (o) throw o.error
                                        }
                                        return [7];
                                    case 10:
                                        if (!this[e].length) return [3, 12];
                                        return [4, this.runQueuedFunctions(e)];
                                    case 11:
                                        u.sent(), u.label = 12;
                                    case 12:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.track = function(e, t, n) {
                        var r = (0, I.__assign)((0, I.__assign)((0, I.__assign)({}, "string" == typeof e ? {
                            event_type: e
                        } : e), n), t && {
                            event_properties: t
                        });
                        return (0, T.S)(this.dispatch(r))
                    }, e.prototype.identify = function(e, t) {
                        var n = G(e, t);
                        return (0, T.S)(this.dispatch(n))
                    }, e.prototype.groupIdentify = function(e, t, n, r) {
                        var i = Y(e, t, n, r);
                        return (0, T.S)(this.dispatch(i))
                    }, e.prototype.setGroup = function(e, t, n) {
                        var r = B(e, t, n);
                        return (0, T.S)(this.dispatch(r))
                    }, e.prototype.revenue = function(e, t) {
                        var n = (0, I.__assign)((0, I.__assign)({}, t), {
                            event_type: K.J.REVENUE,
                            event_properties: e.getEventProperties()
                        });
                        return (0, T.S)(this.dispatch(n))
                    }, e.prototype.add = function(e) {
                        return this.isReady ? this._addPlugin(e) : (this.q.push(this._addPlugin.bind(this, e)), (0, T.S)())
                    }, e.prototype._addPlugin = function(e) {
                        return (0, T.S)(this.timeline.register(e, this.config))
                    }, e.prototype.remove = function(e) {
                        return this.isReady ? this._removePlugin(e) : (this.q.push(this._removePlugin.bind(this, e)), (0, T.S)())
                    }, e.prototype._removePlugin = function(e) {
                        return (0, T.S)(this.timeline.deregister(e, this.config))
                    }, e.prototype.dispatchWithCallback = function(e, t) {
                        if (!this.isReady) return t(N(e, 0, "Client not initialized"));
                        this.process(e).then(t)
                    }, e.prototype.dispatch = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t = this;
                            return (0, I.__generator)(this, function(n) {
                                return this.isReady ? [2, this.process(e)] : [2, new Promise(function(n) {
                                    t.dispatchQ.push(t.dispatchWithCallback.bind(t, e, n))
                                })]
                            })
                        })
                    }, e.prototype.getOperationAppliedUserProperties = function(e) {
                        var t = {};
                        if (void 0 === e) return t;
                        var n = {};
                        return Object.keys(e).forEach(function(t) {
                            Object.values(K.h).includes(t) || (n[t] = e[t])
                        }), M.rk.forEach(function(n) {
                            if (Object.keys(e).includes(n)) {
                                var r = e[n];
                                switch (n) {
                                    case K.h.CLEAR_ALL:
                                        Object.keys(t).forEach(function(e) {
                                            delete t[e]
                                        });
                                        break;
                                    case K.h.UNSET:
                                        Object.keys(r).forEach(function(e) {
                                            delete t[e]
                                        });
                                        break;
                                    case K.h.SET:
                                        Object.assign(t, r)
                                }
                            }
                        }), Object.assign(t, n), t
                    }, e.prototype.process = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t, n, r;
                            return (0, I.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        if (i.trys.push([0, 2, , 3]), this.config.optOut) return [2, N(e, 0, "Event skipped due to optOut config")];
                                        return e.event_type === K.J.IDENTIFY && (t = this.getOperationAppliedUserProperties(e.user_properties), this.timeline.onIdentityChanged({
                                            userProperties: t
                                        })), [4, this.timeline.push(e)];
                                    case 1:
                                        return 200 === (n = i.sent()).code ? this.config.loggerProvider.log(n.message) : 100 === n.code ? this.config.loggerProvider.warn(n.message) : this.config.loggerProvider.error(n.message), [2, n];
                                    case 2:
                                        return r = String(i.sent()), this.config.loggerProvider.error(r), [2, n = N(e, 0, r)];
                                    case 3:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.setOptOut = function(e) {
                        if (!this.isReady) {
                            this.q.push(this._setOptOut.bind(this, !!e));
                            return
                        }
                        this._setOptOut(e)
                    }, e.prototype._setOptOut = function(e) {
                        this.config.optOut !== e && (this.timeline.onOptOutChanged(e), this.config.optOut = !!e)
                    }, e.prototype.flush = function() {
                        return (0, T.S)(this.timeline.flush())
                    }, e.prototype.plugin = function(e) {
                        var t = this.timeline.plugins.find(function(t) {
                            return t.name === e
                        });
                        if (void 0 === t) {
                            this.config.loggerProvider.debug("Cannot find plugin with name ".concat(e));
                            return
                        }
                        return t
                    }, e.prototype.plugins = function(e) {
                        return this.timeline.plugins.filter(function(t) {
                            return t instanceof e
                        })
                    }, e
                }(),
                Q = function(e, t) {
                    return "boolean" == typeof e ? e : (null == e ? void 0 : e[t]) !== !1
                },
                H = function(e) {
                    return Q(e, "attribution")
                },
                Z = function(e) {
                    return Q(e, "pageViews")
                },
                X = function(e) {
                    return Q(e, "sessions")
                },
                ee = function(e) {
                    return "boolean" == typeof e ? e : "object" == typeof e && (!0 === e.elementInteractions || "object" == typeof e.elementInteractions)
                },
                et = function(e) {
                    if (ee(e.autocapture) && "object" == typeof e.autocapture && "object" == typeof e.autocapture.elementInteractions) return e.autocapture.elementInteractions
                },
                en = function(e) {
                    var t, n = function() {
                            return !1
                        },
                        r = void 0,
                        i = e.pageCounter;
                    return Z(e.defaultTracking) && (n = void 0, t = void 0, e.defaultTracking && "object" == typeof e.defaultTracking && e.defaultTracking.pageViews && "object" == typeof e.defaultTracking.pageViews && ("trackOn" in e.defaultTracking.pageViews && (n = e.defaultTracking.pageViews.trackOn), "trackHistoryChanges" in e.defaultTracking.pageViews && (r = e.defaultTracking.pageViews.trackHistoryChanges), "eventType" in e.defaultTracking.pageViews && e.defaultTracking.pageViews.eventType && (t = e.defaultTracking.pageViews.eventType))), {
                        trackOn: n,
                        trackHistoryChanges: r,
                        eventType: t,
                        pageCounter: i
                    }
                },
                er = function(e, t) {
                    ei(e, t)
                },
                ei = function(e, t) {
                    for (var n = 0; n < t.length; n++) {
                        var r = t[n],
                            i = r.name,
                            o = r.args,
                            s = r.resolve,
                            u = e && e[i];
                        if ("function" == typeof u) {
                            var a = u.apply(e, o);
                            "function" == typeof s && s(null == a ? void 0 : a.promise)
                        }
                    }
                    return e
                },
                eo = function(e) {
                    return e && void 0 !== e._q
                },
                es = function() {
                    if ("undefined" == typeof navigator) return "";
                    var e, t, n, r, i = navigator.userLanguage;
                    return null !== (r = null !== (n = null !== (t = null === (e = navigator.languages) || void 0 === e ? void 0 : e[0]) && void 0 !== t ? t : navigator.language) && void 0 !== n ? n : i) && void 0 !== r ? r : ""
                },
                eu = "2.16.0",
                ea = function() {
                    function e() {
                        this.name = "@amplitude/plugin-context-browser", this.type = "before", this.library = "".concat("amplitude-ts", "/").concat(eu), "undefined" != typeof navigator && (this.userAgent = navigator.userAgent)
                    }
                    return e.prototype.setup = function(e) {
                        return this.config = e, Promise.resolve(void 0)
                    }, e.prototype.execute = function(e) {
                        var t, n;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var r, i, o;
                            return (0, I.__generator)(this, function(s) {
                                return r = new Date().getTime(), i = null !== (t = this.config.lastEventId) && void 0 !== t ? t : -1, o = null !== (n = e.event_id) && void 0 !== n ? n : i + 1, this.config.lastEventId = o, e.time || (this.config.lastEventTime = r), [2, (0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)({
                                    user_id: this.config.userId,
                                    device_id: this.config.deviceId,
                                    session_id: this.config.sessionId,
                                    time: r
                                }, this.config.appVersion && {
                                    app_version: this.config.appVersion
                                }), this.config.trackingOptions.platform && {
                                    platform: "Web"
                                }), this.config.trackingOptions.language && {
                                    language: es()
                                }), this.config.trackingOptions.ipAddress && {
                                    ip: "$remote"
                                }), {
                                    insert_id: D(),
                                    partner_id: this.config.partnerId,
                                    plan: this.config.plan
                                }), this.config.ingestionMetadata && {
                                    ingestion_metadata: {
                                        source_name: this.config.ingestionMetadata.sourceName,
                                        source_version: this.config.ingestionMetadata.sourceVersion
                                    }
                                }), e), {
                                    event_id: o,
                                    library: this.library,
                                    user_agent: this.userAgent
                                })]
                            })
                        })
                    }, e
                }(),
                ec = function() {
                    function e() {
                        this.memoryStorage = new Map
                    }
                    return e.prototype.isEnabled = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(e) {
                                return [2, !0]
                            })
                        })
                    }, e.prototype.get = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(t) {
                                return [2, this.memoryStorage.get(e)]
                            })
                        })
                    }, e.prototype.getRaw = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t;
                            return (0, I.__generator)(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        return [4, this.get(e)];
                                    case 1:
                                        return [2, (t = n.sent()) ? JSON.stringify(t) : void 0]
                                }
                            })
                        })
                    }, e.prototype.set = function(e, t) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(n) {
                                return this.memoryStorage.set(e, t), [2]
                            })
                        })
                    }, e.prototype.remove = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(t) {
                                return this.memoryStorage.delete(e), [2]
                            })
                        })
                    }, e.prototype.reset = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(e) {
                                return this.memoryStorage.clear(), [2]
                            })
                        })
                    }, e
                }(),
                el = n(531),
                ed = n(25205),
                ef = function(e, t, n) {
                    return void 0 === t && (t = ""), void 0 === n && (n = 10), [R.xp, t, e.substring(0, n)].filter(Boolean).join("_")
                },
                ev = function() {
                    function e(e) {
                        this.options = (0, I.__assign)({}, e)
                    }
                    return e.prototype.isEnabled = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t, n;
                            return (0, I.__generator)(this, function(r) {
                                switch (r.label) {
                                    case 0:
                                        if (!(0, k.l)()) return [2, !1];
                                        e.testValue = String(Date.now()), t = new e(this.options), n = "AMP_TEST", r.label = 1;
                                    case 1:
                                        return r.trys.push([1, 4, 5, 7]), [4, t.set(n, e.testValue)];
                                    case 2:
                                        return r.sent(), [4, t.get(n)];
                                    case 3:
                                        return [2, r.sent() === e.testValue];
                                    case 4:
                                        return r.sent(), [2, !1];
                                    case 5:
                                        return [4, t.remove(n)];
                                    case 6:
                                        return r.sent(), [7];
                                    case 7:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.get = function(e) {
                        var t;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var n, r;
                            return (0, I.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        return [4, this.getRaw(e)];
                                    case 1:
                                        if (!(n = i.sent())) return [2, void 0];
                                        try {
                                            if (r = null !== (t = eh(n)) && void 0 !== t ? t : ep(n), void 0 === r) return console.error("Amplitude Logger [Error]: Failed to decode cookie value for key: ".concat(e, ", value: ").concat(n)), [2, void 0];
                                            return [2, JSON.parse(r)]
                                        } catch (t) {
                                            return console.error("Amplitude Logger [Error]: Failed to parse cookie value for key: ".concat(e, ", value: ").concat(n)), [2, void 0]
                                        }
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.getRaw = function(e) {
                        var t, n;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var r, i;
                            return (0, I.__generator)(this, function(o) {
                                return (i = (null !== (n = null === (t = null == (r = (0, k.l)()) ? void 0 : r.document) || void 0 === t ? void 0 : t.cookie.split("; ")) && void 0 !== n ? n : []).find(function(t) {
                                    return 0 === t.indexOf(e + "=")
                                })) ? [2, i.substring(e.length + 1)] : [2, void 0]
                            })
                        })
                    }, e.prototype.set = function(e, t) {
                        var n;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var r, i, o, s, u, a, c;
                            return (0, I.__generator)(this, function(l) {
                                try {
                                    r = null !== (n = this.options.expirationDays) && void 0 !== n ? n : 0, i = null !== t ? r : -1, o = void 0, i && ((s = new Date).setTime(s.getTime() + 864e5 * i), o = s), u = "".concat(e, "=").concat(btoa(encodeURIComponent(JSON.stringify(t)))), o && (u += "; expires=".concat(o.toUTCString())), u += "; path=/", this.options.domain && (u += "; domain=".concat(this.options.domain)), this.options.secure && (u += "; Secure"), this.options.sameSite && (u += "; SameSite=".concat(this.options.sameSite)), (a = (0, k.l)()) && (a.document.cookie = u)
                                } catch (t) {
                                    c = t instanceof Error ? t.message : String(t), console.error("Amplitude Logger [Error]: Failed to set cookie for key: ".concat(e, ". Error: ").concat(c))
                                }
                                return [2]
                            })
                        })
                    }, e.prototype.remove = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(t) {
                                switch (t.label) {
                                    case 0:
                                        return [4, this.set(e, null)];
                                    case 1:
                                        return t.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.reset = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(e) {
                                return [2]
                            })
                        })
                    }, e
                }(),
                eh = function(e) {
                    try {
                        return decodeURIComponent(atob(e))
                    } catch (e) {
                        return
                    }
                },
                ep = function(e) {
                    try {
                        return decodeURIComponent(atob(decodeURIComponent(e)))
                    } catch (e) {
                        return
                    }
                },
                eg = n(86841),
                e_ = function() {
                    function e(e) {
                        this.storage = e
                    }
                    return e.prototype.isEnabled = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t, n, r;
                            return (0, I.__generator)(this, function(i) {
                                switch (i.label) {
                                    case 0:
                                        if (!this.storage) return [2, !1];
                                        t = String(Date.now()), n = new e(this.storage), r = "AMP_TEST", i.label = 1;
                                    case 1:
                                        return i.trys.push([1, 4, 5, 7]), [4, n.set(r, t)];
                                    case 2:
                                        return i.sent(), [4, n.get(r)];
                                    case 3:
                                        return [2, i.sent() === t];
                                    case 4:
                                        return i.sent(), [2, !1];
                                    case 5:
                                        return [4, n.remove(r)];
                                    case 6:
                                        return i.sent(), [7];
                                    case 7:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.get = function(e) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var t;
                            return (0, I.__generator)(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        return n.trys.push([0, 2, , 3]), [4, this.getRaw(e)];
                                    case 1:
                                        if (!(t = n.sent())) return [2, void 0];
                                        return [2, JSON.parse(t)];
                                    case 2:
                                        return n.sent(), console.error("[Amplitude] Error: Could not get value from storage"), [2, void 0];
                                    case 3:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.getRaw = function(e) {
                        var t;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(n) {
                                return [2, (null === (t = this.storage) || void 0 === t ? void 0 : t.getItem(e)) || void 0]
                            })
                        })
                    }, e.prototype.set = function(e, t) {
                        var n;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(r) {
                                try {
                                    null === (n = this.storage) || void 0 === n || n.setItem(e, JSON.stringify(t))
                                } catch (e) {}
                                return [2]
                            })
                        })
                    }, e.prototype.remove = function(e) {
                        var t;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(n) {
                                try {
                                    null === (t = this.storage) || void 0 === t || t.removeItem(e)
                                } catch (e) {}
                                return [2]
                            })
                        })
                    }, e.prototype.reset = function() {
                        var e;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(t) {
                                try {
                                    null === (e = this.storage) || void 0 === e || e.clear()
                                } catch (e) {}
                                return [2]
                            })
                        })
                    }, e
                }(),
                ey = function(e) {
                    function t(t) {
                        var n, r, i, o = this;
                        try {
                            i = null === (n = (0, k.l)()) || void 0 === n ? void 0 : n.localStorage
                        } catch (e) {
                            null === (r = null == t ? void 0 : t.loggerProvider) || void 0 === r || r.debug("Failed to access localStorage. error=".concat(JSON.stringify(e))), i = void 0
                        }
                        return (o = e.call(this, i) || this).loggerProvider = null == t ? void 0 : t.loggerProvider, o
                    }
                    return (0, I.__extends)(t, e), t.prototype.set = function(t, n) {
                        var r;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var i;
                            return (0, I.__generator)(this, function(o) {
                                switch (o.label) {
                                    case 0:
                                        if (!(Array.isArray(n) && n.length > 1e3)) return [3, 2];
                                        return i = n.length - 1e3, [4, e.prototype.set.call(this, t, n.slice(0, 1e3))];
                                    case 1:
                                        return o.sent(), null === (r = this.loggerProvider) || void 0 === r || r.error("Failed to save ".concat(i, " events because the queue length exceeded ").concat(1e3, ".")), [3, 4];
                                    case 2:
                                        return [4, e.prototype.set.call(this, t, n)];
                                    case 3:
                                        o.sent(), o.label = 4;
                                    case 4:
                                        return [2]
                                }
                            })
                        })
                    }, t
                }(e_),
                em = function(e) {
                    function t() {
                        var t;
                        return e.call(this, null === (t = (0, k.l)()) || void 0 === t ? void 0 : t.sessionStorage) || this
                    }
                    return (0, I.__extends)(t, e), t
                }(e_),
                eb = n(17358),
                ew = function(e) {
                    function t() {
                        var t = null !== e && e.apply(this, arguments) || this;
                        return t.state = {
                            done: 4
                        }, t
                    }
                    return (0, I.__extends)(t, e), t.prototype.send = function(e, t) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var n = this;
                            return (0, I.__generator)(this, function(r) {
                                return [2, new Promise(function(r, i) {
                                    "undefined" == typeof XMLHttpRequest && i(Error("XHRTransport is not supported."));
                                    var o = new XMLHttpRequest;
                                    o.open("POST", e, !0), o.onreadystatechange = function() {
                                        if (o.readyState === n.state.done) {
                                            var e = o.responseText;
                                            try {
                                                r(n.buildResponse(JSON.parse(e)))
                                            } catch (e) {
                                                r(n.buildResponse({
                                                    code: o.status
                                                }))
                                            }
                                        }
                                    }, o.setRequestHeader("Content-Type", "application/json"), o.setRequestHeader("Accept", "*/*"), o.send(JSON.stringify(t))
                                })]
                            })
                        })
                    }, t
                }(eb.d),
                eE = function(e) {
                    function t() {
                        return null !== e && e.apply(this, arguments) || this
                    }
                    return (0, I.__extends)(t, e), t.prototype.send = function(e, t) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var n = this;
                            return (0, I.__generator)(this, function(r) {
                                return [2, new Promise(function(r, i) {
                                    var o = (0, k.l)();
                                    if (!(null == o ? void 0 : o.navigator.sendBeacon)) throw Error("SendBeaconTransport is not supported");
                                    try {
                                        var s = JSON.stringify(t);
                                        if (o.navigator.sendBeacon(e, JSON.stringify(t))) return r(n.buildResponse({
                                            code: 200,
                                            events_ingested: t.events.length,
                                            payload_size_bytes: s.length,
                                            server_upload_time: Date.now()
                                        }));
                                        return r(n.buildResponse({
                                            code: 500
                                        }))
                                    } catch (e) {
                                        i(e)
                                    }
                                })]
                            })
                        })
                    }, t
                }(eb.d),
                eS = function(e) {
                    var t = parseInt(e, 32);
                    if (!isNaN(t)) return t
                },
                eI = function(e) {
                    if (atob && escape && e) try {
                        return decodeURIComponent(escape(atob(e)))
                    } catch (e) {
                        return
                    }
                },
                eT = "[Amplitude]",
                ek = "".concat(eT, " Form Started"),
                eA = "".concat(eT, " Form Submitted"),
                eP = "".concat(eT, " File Downloaded"),
                ex = "session_start",
                eO = "session_end",
                eR = "".concat(eT, " File Extension"),
                eC = "".concat(eT, " File Name"),
                eN = "".concat(eT, " Link ID"),
                eU = "".concat(eT, " Link Text"),
                eL = "".concat(eT, " Link URL"),
                eD = "".concat(eT, " Form ID"),
                eq = "".concat(eT, " Form Name"),
                ej = "".concat(eT, " Form Destination"),
                eF = "cookie",
                eM = function(e) {
                    function t(t, n, r, i, o, s, u, a, c, l, d, f, v, h, p, g, _, y, m, b, w, E, S, I, T, k, A, P, x, O, R, C, N, U) {
                        void 0 === r && (r = new ec), void 0 === i && (i = {
                            domain: "",
                            expiration: 365,
                            sameSite: "Lax",
                            secure: !1,
                            upgrade: !0
                        }), void 0 === a && (a = 1e3), void 0 === c && (c = 5), void 0 === l && (l = 30), void 0 === d && (d = eF), void 0 === g && (g = new el.Y), void 0 === _ && (_ = ed.i.Warn), void 0 === m && (m = !1), void 0 === b && (b = !1), void 0 === S && (S = ""), void 0 === I && (I = "US"), void 0 === k && (k = 18e5), void 0 === A && (A = new ey({
                            loggerProvider: g
                        })), void 0 === P && (P = {
                            ipAddress: !0,
                            language: !0,
                            platform: !0
                        }), void 0 === x && (x = "fetch"), void 0 === O && (O = !1), void 0 === R && (R = !0);
                        var L = e.call(this, {
                            apiKey: t,
                            storageProvider: A,
                            transportProvider: e$(x)
                        }) || this;
                        return L.apiKey = t, L.appVersion = n, L.cookieOptions = i, L.defaultTracking = o, L.autocapture = s, L.flushIntervalMillis = a, L.flushMaxRetries = c, L.flushQueueSize = l, L.identityStorage = d, L.ingestionMetadata = f, L.instanceName = v, L.loggerProvider = g, L.logLevel = _, L.minIdLength = y, L.offline = m, L.partnerId = w, L.plan = E, L.serverUrl = S, L.serverZone = I, L.sessionTimeout = k, L.storageProvider = A, L.trackingOptions = P, L.transport = x, L.useBatch = O, L.fetchRemoteConfig = R, L.version = eu, L._optOut = !1, L._cookieStorage = r, L.deviceId = u, L.lastEventId = h, L.lastEventTime = p, L.optOut = b, L.sessionId = T, L.pageCounter = N, L.userId = C, L.debugLogsEnabled = U, L.loggerProvider.enable(U ? ed.i.Debug : L.logLevel), L
                    }
                    return (0, I.__extends)(t, e), Object.defineProperty(t.prototype, "cookieStorage", {
                        get: function() {
                            return this._cookieStorage
                        },
                        set: function(e) {
                            this._cookieStorage !== e && (this._cookieStorage = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "deviceId", {
                        get: function() {
                            return this._deviceId
                        },
                        set: function(e) {
                            this._deviceId !== e && (this._deviceId = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "userId", {
                        get: function() {
                            return this._userId
                        },
                        set: function(e) {
                            this._userId !== e && (this._userId = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "sessionId", {
                        get: function() {
                            return this._sessionId
                        },
                        set: function(e) {
                            this._sessionId !== e && (this._sessionId = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "optOut", {
                        get: function() {
                            return this._optOut
                        },
                        set: function(e) {
                            this._optOut !== e && (this._optOut = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "lastEventTime", {
                        get: function() {
                            return this._lastEventTime
                        },
                        set: function(e) {
                            this._lastEventTime !== e && (this._lastEventTime = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "lastEventId", {
                        get: function() {
                            return this._lastEventId
                        },
                        set: function(e) {
                            this._lastEventId !== e && (this._lastEventId = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "pageCounter", {
                        get: function() {
                            return this._pageCounter
                        },
                        set: function(e) {
                            this._pageCounter !== e && (this._pageCounter = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(t.prototype, "debugLogsEnabled", {
                        set: function(e) {
                            this._debugLogsEnabled !== e && (this._debugLogsEnabled = e, this.updateStorage())
                        },
                        enumerable: !1,
                        configurable: !0
                    }), t.prototype.updateStorage = function() {
                        var e = {
                            deviceId: this._deviceId,
                            userId: this._userId,
                            sessionId: this._sessionId,
                            optOut: this._optOut,
                            lastEventTime: this._lastEventTime,
                            lastEventId: this._lastEventId,
                            pageCounter: this._pageCounter,
                            debugLogsEnabled: this._debugLogsEnabled
                        };
                        this.cookieStorage.set(ef(this.apiKey), e)
                    }, t
                }(U.De),
                eV = function(e, t) {
                    switch (void 0 === e && (e = eF), void 0 === t && (t = {}), e) {
                        case "localStorage":
                            return new ey;
                        case "sessionStorage":
                            return new em;
                        case "none":
                            return new ec;
                        default:
                            return new ev((0, I.__assign)((0, I.__assign)({}, t), {
                                expirationDays: t.expiration
                            }))
                    }
                },
                e$ = function(e) {
                    return "xhr" === e ? new ew : "beacon" === e ? new eE : new eg.V
                },
                ez = function() {
                    var e = "ampIntegrationContext";
                    return "undefined" != typeof globalThis && void 0 !== globalThis[e] ? globalThis[e] : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof self ? self : void 0 !== n.g ? n.g : void 0
                },
                eK = function() {
                    var e, t = ez();
                    return (null === (e = null == t ? void 0 : t.location) || void 0 === e ? void 0 : e.search) ? t.location.search.substring(1).split("&").filter(Boolean).reduce(function(e, t) {
                        var n = t.split("=", 2),
                            r = eJ(n[0]),
                            i = eJ(n[1]);
                        return i && (e[r] = i), e
                    }, {}) : {}
                },
                eJ = function(e) {
                    void 0 === e && (e = "");
                    try {
                        return decodeURIComponent(e)
                    } catch (e) {
                        return ""
                    }
                },
                eG = "dclid",
                eY = "fbclid",
                eB = "gbraid",
                eW = "gclid",
                eQ = "ko_click_id",
                eH = "li_fat_id",
                eZ = "msclkid",
                eX = "rtd_cid",
                e0 = "ttclid",
                e1 = "twclid",
                e2 = "wbraid",
                e4 = {
                    utm_campaign: void 0,
                    utm_content: void 0,
                    utm_id: void 0,
                    utm_medium: void 0,
                    utm_source: void 0,
                    utm_term: void 0,
                    referrer: void 0,
                    referring_domain: void 0,
                    dclid: void 0,
                    gbraid: void 0,
                    gclid: void 0,
                    fbclid: void 0,
                    ko_click_id: void 0,
                    li_fat_id: void 0,
                    msclkid: void 0,
                    rtd_cid: void 0,
                    ttclid: void 0,
                    twclid: void 0,
                    wbraid: void 0
                },
                e3 = function() {
                    function e() {}
                    return e.prototype.parse = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(e) {
                                return [2, (0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)({}, e4), this.getUtmParam()), this.getReferrer()), this.getClickIds())]
                            })
                        })
                    }, e.prototype.getUtmParam = function() {
                        var e = eK();
                        return {
                            utm_campaign: e.utm_campaign,
                            utm_content: e.utm_content,
                            utm_id: e.utm_id,
                            utm_medium: e.utm_medium,
                            utm_source: e.utm_source,
                            utm_term: e.utm_term
                        }
                    }, e.prototype.getReferrer = function() {
                        var e, t, n = {
                            referrer: void 0,
                            referring_domain: void 0
                        };
                        try {
                            n.referrer = document.referrer || void 0, n.referring_domain = null !== (t = null === (e = n.referrer) || void 0 === e ? void 0 : e.split("/")[2]) && void 0 !== t ? t : void 0
                        } catch (e) {}
                        return n
                    }, e.prototype.getClickIds = function() {
                        var e, t = eK();
                        return (e = {})[eG] = t[eG], e[eY] = t[eY], e[eB] = t[eB], e[eW] = t[eW], e[eQ] = t[eQ], e[eH] = t[eH], e[eZ] = t[eZ], e[eX] = t[eX], e[e0] = t[e0], e[e1] = t[e1], e[e2] = t[e2], e
                    }, e
                }();
            (i = h || (h = {})).SET = "$set", i.SET_ONCE = "$setOnce", i.ADD = "$add", i.APPEND = "$append", i.PREPEND = "$prepend", i.REMOVE = "$remove", i.PREINSERT = "$preInsert", i.POSTINSERT = "$postInsert", i.UNSET = "$unset", i.CLEAR_ALL = "$clearAll", (o = p || (p = {})).REVENUE_PRODUCT_ID = "$productId", o.REVENUE_QUANTITY = "$quantity", o.REVENUE_PRICE = "$price", o.REVENUE_TYPE = "$revenueType", o.REVENUE_CURRENCY = "$currency", o.REVENUE = "$revenue", (s = g || (g = {})).IDENTIFY = "$identify", s.GROUP_IDENTIFY = "$groupidentify", s.REVENUE = "revenue_amount";
            var e5 = function(e) {
                    var t = {};
                    for (var n in e) {
                        var r = e[n];
                        r && (t[n] = r)
                    }
                    return t
                },
                e6 = function(e) {
                    void 0 === e && (e = {});
                    var t, n, r = ez(),
                        i = void 0,
                        o = !1,
                        s = e.trackOn,
                        u = e.trackHistoryChanges,
                        a = e.eventType,
                        c = void 0 === a ? "[Amplitude] Page Viewed" : a,
                        l = function(e) {
                            var t = e;
                            try {
                                t = decodeURI(e)
                            } catch (e) {
                                null == i || i.error("Malformed URI sequence: ", e)
                            }
                            return t
                        },
                        d = function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var e, t, n;
                                return (0, I.__generator)(this, function(r) {
                                    switch (r.label) {
                                        case 0:
                                            return e = l("undefined" != typeof location && location.href || ""), n = {
                                                event_type: c
                                            }, t = [{}], [4, e8()];
                                        case 1:
                                            return [2, (n.event_properties = I.__assign.apply(void 0, [I.__assign.apply(void 0, t.concat([r.sent()])), {
                                                "[Amplitude] Page Domain": "undefined" != typeof location && location.hostname || "",
                                                "[Amplitude] Page Location": e,
                                                "[Amplitude] Page Path": "undefined" != typeof location && l(location.pathname) || "",
                                                "[Amplitude] Page Title": "undefined" != typeof document && document.title || "",
                                                "[Amplitude] Page URL": e.split("?")[0]
                                            }]), n)]
                                    }
                                })
                            })
                        },
                        f = function() {
                            return void 0 === s || "function" == typeof s && s()
                        },
                        v = "undefined" != typeof location ? location.href : null,
                        h = function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var e, n, r, o;
                                return (0, I.__generator)(this, function(s) {
                                    switch (s.label) {
                                        case 0:
                                            if (n = e7(u, e = location.href, v || "") && f(), v = e, !n) return [3, 4];
                                            if (null == i || i.log("Tracking page view event"), null != t) return [3, 1];
                                            return [3, 3];
                                        case 1:
                                            return o = (r = t).track, [4, d()];
                                        case 2:
                                            o.apply(r, [s.sent()]), s.label = 3;
                                        case 3:
                                            s.label = 4;
                                        case 4:
                                            return [2]
                                    }
                                })
                            })
                        },
                        p = function() {
                            h()
                        };
                    return {
                        name: "@amplitude/plugin-page-view-tracking-browser",
                        type: "enrichment",
                        setup: function(e, s) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var u, a;
                                return (0, I.__generator)(this, function(c) {
                                    switch (c.label) {
                                        case 0:
                                            if (t = s, n = e, (i = e.loggerProvider).log("Installing @amplitude/plugin-page-view-tracking-browser"), o = !0, r && (r.addEventListener("popstate", p), r.history.pushState = new Proxy(r.history.pushState, {
                                                    apply: function(e, t, n) {
                                                        var r = (0, I.__read)(n, 3),
                                                            i = r[0],
                                                            s = r[1],
                                                            u = r[2];
                                                        e.apply(t, [i, s, u]), o && h()
                                                    }
                                                })), !f()) return [3, 2];
                                            return i.log("Tracking page view event"), a = (u = t).track, [4, d()];
                                        case 1:
                                            a.apply(u, [c.sent()]), c.label = 2;
                                        case 2:
                                            return [2]
                                    }
                                })
                            })
                        },
                        execute: function(e) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var t;
                                return (0, I.__generator)(this, function(r) {
                                    switch (r.label) {
                                        case 0:
                                            if (!("attribution" === s && e9(e))) return [3, 2];
                                            return null == i || i.log("Enriching campaign event to page view event with campaign parameters"), [4, d()];
                                        case 1:
                                            t = r.sent(), e.event_type = t.event_type, e.event_properties = (0, I.__assign)((0, I.__assign)({}, e.event_properties), t.event_properties), r.label = 2;
                                        case 2:
                                            return n && e.event_type === c && (n.pageCounter = n.pageCounter ? n.pageCounter + 1 : 1, e.event_properties = (0, I.__assign)((0, I.__assign)({}, e.event_properties), {
                                                "[Amplitude] Page Counter": n.pageCounter
                                            })), [2, e]
                                    }
                                })
                            })
                        },
                        teardown: function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(e) {
                                    return r && (r.removeEventListener("popstate", p), o = !1), [2]
                                })
                            })
                        }
                    }
                },
                e8 = function() {
                    return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                        var e;
                        return (0, I.__generator)(this, function(t) {
                            switch (t.label) {
                                case 0:
                                    return e = e5, [4, new e3().parse()];
                                case 1:
                                    return [2, e.apply(void 0, [t.sent()])]
                            }
                        })
                    })
                },
                e9 = function(e) {
                    if ("$identify" === e.event_type && e.user_properties) {
                        var t = e.user_properties,
                            n = t[h.SET] || {},
                            r = t[h.UNSET] || {},
                            i = (0, I.__spreadArray)((0, I.__spreadArray)([], (0, I.__read)(Object.keys(n)), !1), (0, I.__read)(Object.keys(r)), !1);
                        return Object.keys(e4).every(function(e) {
                            return i.includes(e)
                        })
                    }
                    return !1
                },
                e7 = function(e, t, n) {
                    if ("pathOnly" === e) {
                        if ("" == n) return !0;
                        var r = new URL(t),
                            i = new URL(n);
                        return r.origin + r.pathname !== i.origin + i.pathname
                    }
                    return t !== n
                },
                te = function() {
                    var e, t = [],
                        n = function(e, n, r) {
                            e.addEventListener(n, r), t.push({
                                element: e,
                                type: n,
                                handler: r
                            })
                        },
                        r = function() {
                            t.forEach(function(e) {
                                var t = e.element,
                                    n = e.type,
                                    r = e.handler;
                                null == t || t.removeEventListener(n, r)
                            }), t = []
                        };
                    return {
                        name: "@amplitude/plugin-form-interaction-tracking-browser",
                        type: "enrichment",
                        setup: function(t, r) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var i, o;
                                return (0, I.__generator)(this, function(s) {
                                    return i = function() {
                                        if (!r) {
                                            t.loggerProvider.warn("Form interaction tracking requires a later version of @amplitude/analytics-browser. Form interaction events are not tracked.");
                                            return
                                        }
                                        if ("undefined" != typeof document) {
                                            var i = function(e) {
                                                var t = !1;
                                                n(e, "change", function() {
                                                    var n, i = tn(e);
                                                    t || r.track(ek, ((n = {})[eD] = tt(e.id), n[eq] = tt(e.name), n[ej] = i, n)), t = !0
                                                }), n(e, "submit", function() {
                                                    var n, i, o = tn(e);
                                                    t || r.track(ek, ((n = {})[eD] = tt(e.id), n[eq] = tt(e.name), n[ej] = o, n)), r.track(eA, ((i = {})[eD] = tt(e.id), i[eq] = tt(e.name), i[ej] = o, i)), t = !1
                                                })
                                            };
                                            Array.from(document.getElementsByTagName("form")).forEach(i), "undefined" != typeof MutationObserver && (e = new MutationObserver(function(e) {
                                                e.forEach(function(e) {
                                                    e.addedNodes.forEach(function(e) {
                                                        "FORM" === e.nodeName && i(e), "querySelectorAll" in e && "function" == typeof e.querySelectorAll && Array.from(e.querySelectorAll("form")).map(i)
                                                    })
                                                })
                                            })).observe(document.body, {
                                                subtree: !0,
                                                childList: !0
                                            })
                                        }
                                    }, "complete" === document.readyState ? i() : (o = (0, k.l)()) ? o.addEventListener("load", i) : t.loggerProvider.debug("Form interaction tracking is not installed because global is undefined."), [2]
                                })
                            })
                        },
                        execute: function(e) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(t) {
                                    return [2, e]
                                })
                            })
                        },
                        teardown: function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(t) {
                                    return null == e || e.disconnect(), r(), [2]
                                })
                            })
                        }
                    }
                },
                tt = function(e) {
                    if ("string" == typeof e) return e
                },
                tn = function(e) {
                    var t = e.getAttribute("action");
                    try {
                        t = new URL(encodeURI(null != t ? t : ""), window.location.href).href
                    } catch (e) {}
                    return t
                },
                tr = function() {
                    var e, t = [],
                        n = function(e, n, r) {
                            e.addEventListener(n, r), t.push({
                                element: e,
                                type: n,
                                handler: r
                            })
                        },
                        r = function() {
                            t.forEach(function(e) {
                                var t = e.element,
                                    n = e.type,
                                    r = e.handler;
                                null == t || t.removeEventListener(n, r)
                            }), t = []
                        };
                    return {
                        name: "@amplitude/plugin-file-download-tracking-browser",
                        type: "enrichment",
                        setup: function(t, r) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var i, o;
                                return (0, I.__generator)(this, function(s) {
                                    return i = function() {
                                        if (!r) {
                                            t.loggerProvider.warn("File download tracking requires a later version of @amplitude/analytics-browser. File download events are not tracked.");
                                            return
                                        }
                                        if ("undefined" != typeof document) {
                                            var i = function(e) {
                                                    try {
                                                        t = new URL(e.href, window.location.href)
                                                    } catch (e) {
                                                        return
                                                    }
                                                    var t, i = o.exec(t.href),
                                                        s = null == i ? void 0 : i[1];
                                                    s && n(e, "click", function() {
                                                        var n;
                                                        s && r.track(eP, ((n = {})[eR] = s, n[eC] = t.pathname, n[eN] = e.id, n[eU] = e.text, n[eL] = e.href, n))
                                                    })
                                                },
                                                o = /\.(pdf|xlsx?|docx?|txt|rtf|csv|exe|key|pp(s|t|tx)|7z|pkg|rar|gz|zip|avi|mov|mp4|mpe?g|wmv|midi?|mp3|wav|wma)(\?.+)?$/;
                                            Array.from(document.getElementsByTagName("a")).forEach(i), "undefined" != typeof MutationObserver && (e = new MutationObserver(function(e) {
                                                e.forEach(function(e) {
                                                    e.addedNodes.forEach(function(e) {
                                                        "A" === e.nodeName && i(e), "querySelectorAll" in e && "function" == typeof e.querySelectorAll && Array.from(e.querySelectorAll("a")).map(i)
                                                    })
                                                })
                                            })).observe(document.body, {
                                                subtree: !0,
                                                childList: !0
                                            })
                                        }
                                    }, "complete" === document.readyState ? i() : (o = (0, k.l)()) ? o.addEventListener("load", i) : t.loggerProvider.debug("File download tracking is not installed because global is undefined."), [2]
                                })
                            })
                        },
                        execute: function(e) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(t) {
                                    return [2, e]
                                })
                            })
                        },
                        teardown: function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(t) {
                                    return null == e || e.disconnect(), r(), [2]
                                })
                            })
                        }
                    }
                },
                ti = !1,
                to = function(e) {
                    ti || void 0 !== e.defaultTracking || (e.loggerProvider.warn("`options.defaultTracking` is set to undefined. This implicitly configures your Amplitude instance to track Page Views, Sessions, File Downloads, and Form Interactions. You can suppress this warning by explicitly setting a value to `options.defaultTracking`. The value must either be a boolean, to enable and disable all default events, or an object, for advanced configuration. For example:\n\namplitude.init(<YOUR_API_KEY>, {\n  defaultTracking: true,\n});\n\nVisit https://www.docs.developers.amplitude.com/data/sdks/browser-2/#tracking-default-events for more details."), ti = !0)
                },
                ts = function() {
                    var e = (0, k.l)(),
                        t = [],
                        n = function(n, r) {
                            e && (e.addEventListener(n, r), t.push({
                                type: n,
                                handler: r
                            }))
                        },
                        r = function() {
                            t.forEach(function(t) {
                                var n = t.type,
                                    r = t.handler;
                                e && e.removeEventListener(n, r)
                            }), t = []
                        };
                    return {
                        name: "@amplitude/plugin-network-checker-browser",
                        type: "before",
                        setup: function(e, t) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(r) {
                                    return "undefined" == typeof navigator ? (e.loggerProvider.debug("Network connectivity checker plugin is disabled because navigator is not available."), e.offline = !1) : (e.offline = !navigator.onLine, n("online", function() {
                                        e.loggerProvider.debug("Network connectivity changed to online."), e.offline = !1, setTimeout(function() {
                                            t.flush()
                                        }, e.flushIntervalMillis)
                                    }), n("offline", function() {
                                        e.loggerProvider.debug("Network connectivity changed to offline."), e.offline = !0
                                    })), [2]
                                })
                            })
                        },
                        teardown: function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(e) {
                                    return r(), [2]
                                })
                            })
                        }
                    }
                };
            (u = _ || (_ = {})).Unknown = "unknown", u.Skipped = "skipped", u.Success = "success", u.RateLimit = "rate_limit", u.PayloadTooLarge = "payload_too_large", u.Invalid = "invalid", u.Failed = "failed", u.Timeout = "Timeout", u.SystemError = "SystemError", (a = y || (y = {})).US = "US", a.EU = "EU";
            var tu = "Remote config fetch rejected due to timeout after 5 seconds",
                ta = "Unexpected error occurred",
                tc = function() {
                    function e(e) {
                        var t = e.localConfig,
                            n = e.configKeys,
                            r = this;
                        this.retryTimeout = 1e3, this.attempts = 0, this.sessionTargetingMatch = !1, this.metrics = {}, this.getRemoteConfig = function(e, t, n) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var r, i, o;
                                return (0, I.__generator)(this, function(s) {
                                    switch (s.label) {
                                        case 0:
                                            return r = Date.now(), [4, this.fetchWithTimeout(n)];
                                        case 1:
                                            if ((i = s.sent()) && (o = i.configs && i.configs[e])) return this.metrics.fetchTimeAPISuccess = Date.now() - r, [2, o[t]];
                                            return this.metrics.fetchTimeAPIFail = Date.now() - r, [2, void 0]
                                    }
                                })
                            })
                        }, this.fetchWithTimeout = function(e) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var t, n, r;
                                return (0, I.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            return t = new AbortController, n = setTimeout(function() {
                                                return t.abort()
                                            }, 5e3), [4, this.fetchRemoteConfig(t.signal, e)];
                                        case 1:
                                            return r = i.sent(), clearTimeout(n), [2, r]
                                    }
                                })
                            })
                        }, this.fetchRemoteConfig = function(e, t) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var n, r, i, o, s, u, a, c, l, d, f;
                                return (0, I.__generator)(this, function(v) {
                                    switch (v.label) {
                                        case 0:
                                            if (t === this.lastFetchedSessionId && this.attempts >= this.localConfig.flushMaxRetries) return [2, this.completeRequest({
                                                err: "Remote config fetch rejected due to exceeded retry count"
                                            })];
                                            if (e.aborted) return [2, this.completeRequest({
                                                err: tu
                                            })];
                                            t !== this.lastFetchedSessionId && (this.lastFetchedSessionId = t, this.attempts = 0), v.label = 1;
                                        case 1:
                                            v.trys.push([1, 3, , 4]), n = new URLSearchParams({
                                                api_key: this.localConfig.apiKey
                                            });
                                            try {
                                                for (i = (r = (0, I.__values)(this.configKeys)).next(); !i.done; i = r.next()) o = i.value, n.append("config_keys", o)
                                            } catch (e) {
                                                l = {
                                                    error: e
                                                }
                                            } finally {
                                                try {
                                                    i && !i.done && (d = r.return) && d.call(r)
                                                } finally {
                                                    if (l) throw l.error
                                                }
                                            }
                                            return t && n.set("session_id", String(t)), s = {
                                                headers: {
                                                    Accept: "*/*"
                                                },
                                                method: "GET"
                                            }, u = "".concat(this.getServerUrl(), "?").concat(n.toString()), this.attempts += 1, [4, fetch(u, (0, I.__assign)((0, I.__assign)({}, s), {
                                                signal: e
                                            }))];
                                        case 2:
                                            if (null === (a = v.sent())) return [2, this.completeRequest({
                                                err: ta
                                            })];
                                            switch (new eb.d().buildStatus(a.status)) {
                                                case _.Success:
                                                    return this.attempts = 0, [2, this.parseAndStoreConfig(a)];
                                                case _.Failed:
                                                    return [2, this.retryFetch(e, t)];
                                                default:
                                                    return [2, this.completeRequest({
                                                        err: "Network error occurred, remote config fetch failed"
                                                    })]
                                            }
                                            return [3, 4];
                                        case 3:
                                            if (c = v.sent(), e.aborted) return [2, this.completeRequest({
                                                err: tu
                                            })];
                                            return [2, this.completeRequest({
                                                err: null !== (f = c.message) && void 0 !== f ? f : ta
                                            })];
                                        case 4:
                                            return [2]
                                    }
                                })
                            })
                        }, this.retryFetch = function(e, t) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var n = this;
                                return (0, I.__generator)(this, function(r) {
                                    switch (r.label) {
                                        case 0:
                                            return [4, new Promise(function(e) {
                                                return setTimeout(e, n.attempts * n.retryTimeout)
                                            })];
                                        case 1:
                                            return r.sent(), [2, this.fetchRemoteConfig(e, t)]
                                    }
                                })
                            })
                        }, this.parseAndStoreConfig = function(e) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var t;
                                return (0, I.__generator)(this, function(n) {
                                    switch (n.label) {
                                        case 0:
                                            return [4, e.json()];
                                        case 1:
                                            return t = n.sent(), this.completeRequest({
                                                success: "Remote config successfully fetched"
                                            }), [2, t]
                                    }
                                })
                            })
                        }, this.localConfig = t, this.configKeys = n
                    }
                    return e.prototype.getServerUrl = function() {
                        return this.localConfig.serverZone === y.STAGING ? "https://sr-client-cfg.stag2.amplitude.com/config" : this.localConfig.serverZone === y.EU ? "https://sr-client-cfg.eu.amplitude.com/config" : "https://sr-client-cfg.amplitude.com/config"
                    }, e.prototype.completeRequest = function(e) {
                        var t = e.err,
                            n = e.success;
                        if (t) throw Error(t);
                        n && this.localConfig.loggerProvider.log(n)
                    }, e
                }(),
                tl = function(e) {
                    var t = e.localConfig,
                        n = e.configKeys;
                    return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                        return (0, I.__generator)(this, function(e) {
                            return [2, new tc({
                                localConfig: t,
                                configKeys: n
                            })]
                        })
                    })
                },
                td = function() {
                    function e(e) {
                        this.config = e, this.config.loggerProvider.debug("Local configuration before merging with remote config", JSON.stringify(this.config, null, 2))
                    }
                    return e.prototype.initialize = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var e;
                            return (0, I.__generator)(this, function(t) {
                                switch (t.label) {
                                    case 0:
                                        return e = this, [4, tl({
                                            localConfig: this.config,
                                            configKeys: ["analyticsSDK"]
                                        })];
                                    case 1:
                                        return e.remoteConfigFetch = t.sent(), [2]
                                }
                            })
                        })
                    }, e.prototype.generateJoinedConfig = function() {
                        var e, t, n, r, i, o;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var s, u, a, c, l, d, f, v, h, p, g, _, y;
                            return (0, I.__generator)(this, function(m) {
                                switch (m.label) {
                                    case 0:
                                        if (m.trys.push([0, 3, , 4]), !(u = this.remoteConfigFetch)) return [3, 2];
                                        return [4, this.remoteConfigFetch.getRemoteConfig("analyticsSDK", "browserSDK", this.config.sessionId)];
                                    case 1:
                                        u = m.sent(), m.label = 2;
                                    case 2:
                                        if (s = u, this.config.loggerProvider.debug("Remote configuration:", JSON.stringify(s, null, 2)), s && "autocapture" in s) {
                                            if ("boolean" == typeof s.autocapture && (this.config.autocapture = s.autocapture), "object" == typeof s.autocapture) {
                                                if (a = (0, I.__assign)({}, s.autocapture), void 0 === this.config.autocapture && (this.config.autocapture = s.autocapture), "object" == typeof s.autocapture.elementInteractions && (null === (e = s.autocapture.elementInteractions.pageUrlAllowlistRegex) || void 0 === e ? void 0 : e.length)) {
                                                    a.elementInteractions = (0, I.__assign)({}, s.autocapture.elementInteractions), l = null !== (t = (c = a.elementInteractions).pageUrlAllowlist) && void 0 !== t ? t : [], d = [];
                                                    try {
                                                        for (v = (f = (0, I.__values)(s.autocapture.elementInteractions.pageUrlAllowlistRegex)).next(); !v.done; v = f.next()) {
                                                            h = v.value;
                                                            try {
                                                                d.push(new RegExp(h))
                                                            } catch (e) {
                                                                this.config.loggerProvider.warn("Invalid regex pattern: ".concat(h), e)
                                                            }
                                                        }
                                                    } catch (e) {
                                                        _ = {
                                                            error: e
                                                        }
                                                    } finally {
                                                        try {
                                                            v && !v.done && (y = f.return) && y.call(f)
                                                        } finally {
                                                            if (_) throw _.error
                                                        }
                                                    }
                                                    p = l.concat(d), c.pageUrlAllowlist = p, delete c.pageUrlAllowlistRegex
                                                }
                                                "boolean" == typeof this.config.autocapture && (this.config.autocapture = (0, I.__assign)({
                                                    attribution: this.config.autocapture,
                                                    fileDownloads: this.config.autocapture,
                                                    formInteractions: this.config.autocapture,
                                                    pageViews: this.config.autocapture,
                                                    sessions: this.config.autocapture,
                                                    elementInteractions: this.config.autocapture
                                                }, a)), "object" == typeof this.config.autocapture && (this.config.autocapture = (0, I.__assign)((0, I.__assign)({}, this.config.autocapture), a))
                                            }
                                            this.config.defaultTracking = this.config.autocapture
                                        }
                                        return this.config.loggerProvider.debug("Joined configuration: ", JSON.stringify(this.config, null, 2)), null !== (n = (o = this.config).requestMetadata) && void 0 !== n || (o.requestMetadata = new U.Dg), (null === (r = this.remoteConfigFetch) || void 0 === r ? void 0 : r.metrics.fetchTimeAPISuccess) && this.config.requestMetadata.recordHistogram("remote_config_fetch_time_API_success", this.remoteConfigFetch.metrics.fetchTimeAPISuccess), (null === (i = this.remoteConfigFetch) || void 0 === i ? void 0 : i.metrics.fetchTimeAPIFail) && this.config.requestMetadata.recordHistogram("remote_config_fetch_time_API_fail", this.remoteConfigFetch.metrics.fetchTimeAPIFail), [3, 4];
                                    case 3:
                                        return g = m.sent(), this.config.loggerProvider.error("Failed to fetch remote configuration because of error: ", g), [3, 4];
                                    case 4:
                                        return [2, this.config]
                                }
                            })
                        })
                    }, e
                }(),
                tf = ["a", "button", "input", "select", "textarea", "label", "video", "audio", '[contenteditable="true" i]', "[data-amp-default-track]", ".amp-default-track"],
                tv = "data-amp-track-",
                th = ["div", "span", "h1", "h2", "h3", "h4", "h5", "h6"];
            (c = m || (m = {})).Unknown = "unknown", c.Skipped = "skipped", c.Success = "success", c.RateLimit = "rate_limit", c.PayloadTooLarge = "payload_too_large", c.Invalid = "invalid", c.Failed = "failed", c.Timeout = "Timeout", c.SystemError = "SystemError";
            var tp = function() {
                function e() {}
                return e.prototype.send = function(e, t) {
                    return Promise.resolve(null)
                }, e.prototype.buildResponse = function(e) {
                    if ("object" != typeof e) return null;
                    var t, n, r, i, o, s, u, a, c, l, d, f, v, h, p, g, _, y, b, w, E, S, I = e.code || 0,
                        T = this.buildStatus(I);
                    switch (T) {
                        case m.Success:
                            return {
                                status: T,
                                statusCode: I,
                                body: {
                                    eventsIngested: null !== (t = e.events_ingested) && void 0 !== t ? t : 0,
                                    payloadSizeBytes: null !== (n = e.payload_size_bytes) && void 0 !== n ? n : 0,
                                    serverUploadTime: null !== (r = e.server_upload_time) && void 0 !== r ? r : 0
                                }
                            };
                        case m.Invalid:
                            return {
                                status: T,
                                statusCode: I,
                                body: {
                                    error: null !== (i = e.error) && void 0 !== i ? i : "",
                                    missingField: null !== (o = e.missing_field) && void 0 !== o ? o : "",
                                    eventsWithInvalidFields: null !== (s = e.events_with_invalid_fields) && void 0 !== s ? s : {},
                                    eventsWithMissingFields: null !== (u = e.events_with_missing_fields) && void 0 !== u ? u : {},
                                    eventsWithInvalidIdLengths: null !== (a = e.events_with_invalid_id_lengths) && void 0 !== a ? a : {},
                                    epsThreshold: null !== (c = e.eps_threshold) && void 0 !== c ? c : 0,
                                    exceededDailyQuotaDevices: null !== (l = e.exceeded_daily_quota_devices) && void 0 !== l ? l : {},
                                    silencedDevices: null !== (d = e.silenced_devices) && void 0 !== d ? d : [],
                                    silencedEvents: null !== (f = e.silenced_events) && void 0 !== f ? f : [],
                                    throttledDevices: null !== (v = e.throttled_devices) && void 0 !== v ? v : {},
                                    throttledEvents: null !== (h = e.throttled_events) && void 0 !== h ? h : []
                                }
                            };
                        case m.PayloadTooLarge:
                            return {
                                status: T,
                                statusCode: I,
                                body: {
                                    error: null !== (p = e.error) && void 0 !== p ? p : ""
                                }
                            };
                        case m.RateLimit:
                            return {
                                status: T,
                                statusCode: I,
                                body: {
                                    error: null !== (g = e.error) && void 0 !== g ? g : "",
                                    epsThreshold: null !== (_ = e.eps_threshold) && void 0 !== _ ? _ : 0,
                                    throttledDevices: null !== (y = e.throttled_devices) && void 0 !== y ? y : {},
                                    throttledUsers: null !== (b = e.throttled_users) && void 0 !== b ? b : {},
                                    exceededDailyQuotaDevices: null !== (w = e.exceeded_daily_quota_devices) && void 0 !== w ? w : {},
                                    exceededDailyQuotaUsers: null !== (E = e.exceeded_daily_quota_users) && void 0 !== E ? E : {},
                                    throttledEvents: null !== (S = e.throttled_events) && void 0 !== S ? S : []
                                }
                            };
                        case m.Timeout:
                        default:
                            return {
                                status: T,
                                statusCode: I
                            }
                    }
                }, e.prototype.buildStatus = function(e) {
                    return e >= 200 && e < 300 ? m.Success : 429 === e ? m.RateLimit : 413 === e ? m.PayloadTooLarge : 408 === e ? m.Timeout : e >= 400 && e < 500 ? m.Invalid : e >= 500 ? m.Failed : m.Unknown
                }, e
            }();
            (l = b || (b = {})).US = "US", l.EU = "EU", l.STAGING = "STAGING";
            var tg = "Remote config fetch rejected due to timeout after 5 seconds",
                t_ = "Unexpected error occurred",
                ty = function() {
                    function e(e) {
                        var t = e.localConfig,
                            n = e.configKeys,
                            r = this;
                        this.retryTimeout = 1e3, this.attempts = 0, this.sessionTargetingMatch = !1, this.metrics = {}, this.getRemoteNamespaceConfig = function(e, t) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var n, r, i;
                                return (0, I.__generator)(this, function(o) {
                                    switch (o.label) {
                                        case 0:
                                            return n = Date.now(), [4, this.fetchWithTimeout(t)];
                                        case 1:
                                            if ((r = o.sent()) && (i = r.configs && r.configs[e])) return this.metrics.fetchTimeAPISuccess = Date.now() - n, [2, i];
                                            return this.metrics.fetchTimeAPIFail = Date.now() - n, [2, void 0]
                                    }
                                })
                            })
                        }, this.getRemoteConfig = function(e, t, n) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var r;
                                return (0, I.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            return [4, this.getRemoteNamespaceConfig(e, n)];
                                        case 1:
                                            return [2, null == (r = i.sent()) ? void 0 : r[t]]
                                    }
                                })
                            })
                        }, this.fetchWithTimeout = function(e) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var t, n, r;
                                return (0, I.__generator)(this, function(i) {
                                    switch (i.label) {
                                        case 0:
                                            return t = new AbortController, n = setTimeout(function() {
                                                return t.abort()
                                            }, 5e3), [4, this.fetchRemoteConfig(t.signal, e)];
                                        case 1:
                                            return r = i.sent(), clearTimeout(n), [2, r]
                                    }
                                })
                            })
                        }, this.fetchRemoteConfig = function(e, t) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var n, r, i, o, s, u, a, c, l, d, f;
                                return (0, I.__generator)(this, function(v) {
                                    switch (v.label) {
                                        case 0:
                                            if (t === this.lastFetchedSessionId && this.attempts >= this.localConfig.flushMaxRetries) return [2, this.completeRequest({
                                                err: "Remote config fetch rejected due to exceeded retry count"
                                            })];
                                            if (e.aborted) return [2, this.completeRequest({
                                                err: tg
                                            })];
                                            t !== this.lastFetchedSessionId && (this.lastFetchedSessionId = t, this.attempts = 0), v.label = 1;
                                        case 1:
                                            v.trys.push([1, 3, , 4]), n = new URLSearchParams({
                                                api_key: this.localConfig.apiKey
                                            });
                                            try {
                                                for (i = (r = (0, I.__values)(this.configKeys)).next(); !i.done; i = r.next()) o = i.value, n.append("config_keys", o)
                                            } catch (e) {
                                                l = {
                                                    error: e
                                                }
                                            } finally {
                                                try {
                                                    i && !i.done && (d = r.return) && d.call(r)
                                                } finally {
                                                    if (l) throw l.error
                                                }
                                            }
                                            return t && n.set("session_id", String(t)), s = {
                                                headers: {
                                                    Accept: "*/*"
                                                },
                                                method: "GET"
                                            }, u = "".concat(this.getServerUrl(), "?").concat(n.toString()), this.attempts += 1, [4, fetch(u, (0, I.__assign)((0, I.__assign)({}, s), {
                                                signal: e
                                            }))];
                                        case 2:
                                            if (null === (a = v.sent())) return [2, this.completeRequest({
                                                err: t_
                                            })];
                                            switch (new tp().buildStatus(a.status)) {
                                                case m.Success:
                                                    return this.attempts = 0, [2, this.parseAndStoreConfig(a)];
                                                case m.Failed:
                                                    return [2, this.retryFetch(e, t)];
                                                default:
                                                    return [2, this.completeRequest({
                                                        err: "Network error occurred, remote config fetch failed"
                                                    })]
                                            }
                                            return [3, 4];
                                        case 3:
                                            if (c = v.sent(), e.aborted) return [2, this.completeRequest({
                                                err: tg
                                            })];
                                            return [2, this.completeRequest({
                                                err: null !== (f = c.message) && void 0 !== f ? f : t_
                                            })];
                                        case 4:
                                            return [2]
                                    }
                                })
                            })
                        }, this.retryFetch = function(e, t) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var n = this;
                                return (0, I.__generator)(this, function(r) {
                                    switch (r.label) {
                                        case 0:
                                            return [4, new Promise(function(e) {
                                                return setTimeout(e, n.attempts * n.retryTimeout)
                                            })];
                                        case 1:
                                            return r.sent(), [2, this.fetchRemoteConfig(e, t)]
                                    }
                                })
                            })
                        }, this.parseAndStoreConfig = function(e) {
                            return (0, I.__awaiter)(r, void 0, void 0, function() {
                                var t;
                                return (0, I.__generator)(this, function(n) {
                                    switch (n.label) {
                                        case 0:
                                            return [4, e.json()];
                                        case 1:
                                            return t = n.sent(), this.completeRequest({
                                                success: "Remote config successfully fetched"
                                            }), [2, t]
                                    }
                                })
                            })
                        }, this.localConfig = t, this.configKeys = n
                    }
                    return e.prototype.getServerUrl = function() {
                        return this.localConfig.configServerUrl ? this.localConfig.configServerUrl : this.localConfig.serverZone === b.STAGING ? "https://sr-client-cfg.stag2.amplitude.com/config" : this.localConfig.serverZone === b.EU ? "https://sr-client-cfg.eu.amplitude.com/config" : "https://sr-client-cfg.amplitude.com/config"
                    }, e.prototype.completeRequest = function(e) {
                        var t = e.err,
                            n = e.success;
                        if (t) throw Error(t);
                        n && this.localConfig.loggerProvider.log(n)
                    }, e
                }(),
                tm = function(e) {
                    var t = e.localConfig,
                        n = e.configKeys;
                    return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                        return (0, I.__generator)(this, function(e) {
                            return [2, new ty({
                                localConfig: t,
                                configKeys: n
                            })]
                        })
                    })
                },
                tb = "[Amplitude] Element Clicked",
                tw = "[Amplitude] Element Tag",
                tE = "[Amplitude] Element Text",
                tS = "[Amplitude] Page URL",
                tI = "https://app.amplitude.com",
                tT = {
                    US: tI,
                    EU: "https://app.eu.amplitude.com",
                    STAGING: "https://apps.stag2.amplitude.com"
                };

            function tk(e) {
                return "function" == typeof e
            }

            function tA(e) {
                return function(t) {
                    if (tk(null == t ? void 0 : t.lift)) return t.lift(function(t) {
                        try {
                            return e(t, this)
                        } catch (e) {
                            this.error(e)
                        }
                    });
                    throw TypeError("Unable to lift unknown Observable type")
                }
            }

            function tP(e) {
                var t = e(function(e) {
                    Error.call(e), e.stack = Error().stack
                });
                return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t
            }
            var tx = tP(function(e) {
                return function(t) {
                    e(this), this.message = t ? t.length + " errors occurred during unsubscription:\n" + t.map(function(e, t) {
                        return t + 1 + ") " + e.toString()
                    }).join("\n  ") : "", this.name = "UnsubscriptionError", this.errors = t
                }
            });

            function tO(e, t) {
                if (e) {
                    var n = e.indexOf(t);
                    0 <= n && e.splice(n, 1)
                }
            }
            var tR = function() {
                    var e;

                    function t(e) {
                        this.initialTeardown = e, this.closed = !1, this._parentage = null, this._finalizers = null
                    }
                    return t.prototype.unsubscribe = function() {
                        if (!this.closed) {
                            this.closed = !0;
                            var e, t, n, r, i, o = this._parentage;
                            if (o) {
                                if (this._parentage = null, Array.isArray(o)) try {
                                    for (var s = (0, I.__values)(o), u = s.next(); !u.done; u = s.next()) u.value.remove(this)
                                } catch (t) {
                                    e = {
                                        error: t
                                    }
                                } finally {
                                    try {
                                        u && !u.done && (t = s.return) && t.call(s)
                                    } finally {
                                        if (e) throw e.error
                                    }
                                } else o.remove(this)
                            }
                            var a = this.initialTeardown;
                            if (tk(a)) try {
                                a()
                            } catch (e) {
                                i = e instanceof tx ? e.errors : [e]
                            }
                            var c = this._finalizers;
                            if (c) {
                                this._finalizers = null;
                                try {
                                    for (var l = (0, I.__values)(c), d = l.next(); !d.done; d = l.next()) {
                                        var f = d.value;
                                        try {
                                            tU(f)
                                        } catch (e) {
                                            i = null != i ? i : [], e instanceof tx ? i = (0, I.__spreadArray)((0, I.__spreadArray)([], (0, I.__read)(i)), (0, I.__read)(e.errors)) : i.push(e)
                                        }
                                    }
                                } catch (e) {
                                    n = {
                                        error: e
                                    }
                                } finally {
                                    try {
                                        d && !d.done && (r = l.return) && r.call(l)
                                    } finally {
                                        if (n) throw n.error
                                    }
                                }
                            }
                            if (i) throw new tx(i)
                        }
                    }, t.prototype.add = function(e) {
                        var n;
                        if (e && e !== this) {
                            if (this.closed) tU(e);
                            else {
                                if (e instanceof t) {
                                    if (e.closed || e._hasParent(this)) return;
                                    e._addParent(this)
                                }(this._finalizers = null !== (n = this._finalizers) && void 0 !== n ? n : []).push(e)
                            }
                        }
                    }, t.prototype._hasParent = function(e) {
                        var t = this._parentage;
                        return t === e || Array.isArray(t) && t.includes(e)
                    }, t.prototype._addParent = function(e) {
                        var t = this._parentage;
                        this._parentage = Array.isArray(t) ? (t.push(e), t) : t ? [t, e] : e
                    }, t.prototype._removeParent = function(e) {
                        var t = this._parentage;
                        t === e ? this._parentage = null : Array.isArray(t) && tO(t, e)
                    }, t.prototype.remove = function(e) {
                        var n = this._finalizers;
                        n && tO(n, e), e instanceof t && e._removeParent(this)
                    }, t.EMPTY = ((e = new t).closed = !0, e), t
                }(),
                tC = tR.EMPTY;

            function tN(e) {
                return e instanceof tR || e && "closed" in e && tk(e.remove) && tk(e.add) && tk(e.unsubscribe)
            }

            function tU(e) {
                tk(e) ? e() : e.unsubscribe()
            }
            var tL = {
                    onUnhandledError: null,
                    onStoppedNotification: null,
                    Promise: void 0,
                    useDeprecatedSynchronousErrorHandling: !1,
                    useDeprecatedNextContext: !1
                },
                tD = {
                    setTimeout: function(e, t) {
                        for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
                        var i = tD.delegate;
                        return (null == i ? void 0 : i.setTimeout) ? i.setTimeout.apply(i, (0, I.__spreadArray)([e, t], (0, I.__read)(n))) : setTimeout.apply(void 0, (0, I.__spreadArray)([e, t], (0, I.__read)(n)))
                    },
                    clearTimeout: function(e) {
                        var t = tD.delegate;
                        return ((null == t ? void 0 : t.clearTimeout) || clearTimeout)(e)
                    },
                    delegate: void 0
                };

            function tq(e) {
                tD.setTimeout(function() {
                    var t = tL.onUnhandledError;
                    if (t) t(e);
                    else throw e
                })
            }

            function tj() {}
            var tF = tM("C", void 0, void 0);

            function tM(e, t, n) {
                return {
                    kind: e,
                    value: t,
                    error: n
                }
            }
            var tV = null;

            function t$(e) {
                if (tL.useDeprecatedSynchronousErrorHandling) {
                    var t = !tV;
                    if (t && (tV = {
                            errorThrown: !1,
                            error: null
                        }), e(), t) {
                        var n = tV,
                            r = n.errorThrown,
                            i = n.error;
                        if (tV = null, r) throw i
                    }
                } else e()
            }
            var tz = function(e) {
                    function t(t) {
                        var n = e.call(this) || this;
                        return n.isStopped = !1, t ? (n.destination = t, tN(t) && t.add(n)) : n.destination = tQ, n
                    }
                    return (0, I.__extends)(t, e), t.create = function(e, t, n) {
                        return new tY(e, t, n)
                    }, t.prototype.next = function(e) {
                        this.isStopped ? tW(tM("N", e, void 0), this) : this._next(e)
                    }, t.prototype.error = function(e) {
                        this.isStopped ? tW(tM("E", void 0, e), this) : (this.isStopped = !0, this._error(e))
                    }, t.prototype.complete = function() {
                        this.isStopped ? tW(tF, this) : (this.isStopped = !0, this._complete())
                    }, t.prototype.unsubscribe = function() {
                        this.closed || (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null)
                    }, t.prototype._next = function(e) {
                        this.destination.next(e)
                    }, t.prototype._error = function(e) {
                        try {
                            this.destination.error(e)
                        } finally {
                            this.unsubscribe()
                        }
                    }, t.prototype._complete = function() {
                        try {
                            this.destination.complete()
                        } finally {
                            this.unsubscribe()
                        }
                    }, t
                }(tR),
                tK = Function.prototype.bind;

            function tJ(e, t) {
                return tK.call(e, t)
            }
            var tG = function() {
                    function e(e) {
                        this.partialObserver = e
                    }
                    return e.prototype.next = function(e) {
                        var t = this.partialObserver;
                        if (t.next) try {
                            t.next(e)
                        } catch (e) {
                            tB(e)
                        }
                    }, e.prototype.error = function(e) {
                        var t = this.partialObserver;
                        if (t.error) try {
                            t.error(e)
                        } catch (e) {
                            tB(e)
                        } else tB(e)
                    }, e.prototype.complete = function() {
                        var e = this.partialObserver;
                        if (e.complete) try {
                            e.complete()
                        } catch (e) {
                            tB(e)
                        }
                    }, e
                }(),
                tY = function(e) {
                    function t(t, n, r) {
                        var i, o, s = e.call(this) || this;
                        return tk(t) || !t ? i = {
                            next: null != t ? t : void 0,
                            error: null != n ? n : void 0,
                            complete: null != r ? r : void 0
                        } : s && tL.useDeprecatedNextContext ? ((o = Object.create(t)).unsubscribe = function() {
                            return s.unsubscribe()
                        }, i = {
                            next: t.next && tJ(t.next, o),
                            error: t.error && tJ(t.error, o),
                            complete: t.complete && tJ(t.complete, o)
                        }) : i = t, s.destination = new tG(i), s
                    }
                    return (0, I.__extends)(t, e), t
                }(tz);

            function tB(e) {
                tL.useDeprecatedSynchronousErrorHandling ? tL.useDeprecatedSynchronousErrorHandling && tV && (tV.errorThrown = !0, tV.error = e) : tq(e)
            }

            function tW(e, t) {
                var n = tL.onStoppedNotification;
                n && tD.setTimeout(function() {
                    return n(e, t)
                })
            }
            var tQ = {
                closed: !0,
                next: tj,
                error: function(e) {
                    throw e
                },
                complete: tj
            };

            function tH(e, t, n, r, i) {
                return new tZ(e, t, n, r, i)
            }
            var tZ = function(e) {
                function t(t, n, r, i, o, s) {
                    var u = e.call(this, t) || this;
                    return u.onFinalize = o, u.shouldUnsubscribe = s, u._next = n ? function(e) {
                        try {
                            n(e)
                        } catch (e) {
                            t.error(e)
                        }
                    } : e.prototype._next, u._error = i ? function(e) {
                        try {
                            i(e)
                        } catch (e) {
                            t.error(e)
                        } finally {
                            this.unsubscribe()
                        }
                    } : e.prototype._error, u._complete = r ? function() {
                        try {
                            r()
                        } catch (e) {
                            t.error(e)
                        } finally {
                            this.unsubscribe()
                        }
                    } : e.prototype._complete, u
                }
                return (0, I.__extends)(t, e), t.prototype.unsubscribe = function() {
                    var t;
                    if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                        var n = this.closed;
                        e.prototype.unsubscribe.call(this), n || null === (t = this.onFinalize) || void 0 === t || t.call(this)
                    }
                }, t
            }(tz);

            function tX(e, t) {
                return tA(function(n, r) {
                    var i = 0;
                    n.subscribe(tH(r, function(n) {
                        r.next(e.call(t, n, i++))
                    }))
                })
            }
            var t0 = function(e) {
                return e && "number" == typeof e.length && "function" != typeof e
            };

            function t1(e) {
                return tk(null == e ? void 0 : e.then)
            }
            var t2 = "function" == typeof Symbol && Symbol.observable || "@@observable";

            function t4(e) {
                return e
            }
            var t3 = function() {
                function e(e) {
                    e && (this._subscribe = e)
                }
                return e.prototype.lift = function(t) {
                    var n = new e;
                    return n.source = this, n.operator = t, n
                }, e.prototype.subscribe = function(e, t, n) {
                    var r, i = this,
                        o = (r = e) && r instanceof tz || r && tk(r.next) && tk(r.error) && tk(r.complete) && tN(r) ? e : new tY(e, t, n);
                    return t$(function() {
                        var e = i.operator,
                            t = i.source;
                        o.add(e ? e.call(o, t) : t ? i._subscribe(o) : i._trySubscribe(o))
                    }), o
                }, e.prototype._trySubscribe = function(e) {
                    try {
                        return this._subscribe(e)
                    } catch (t) {
                        e.error(t)
                    }
                }, e.prototype.forEach = function(e, t) {
                    var n = this;
                    return new(t = t5(t))(function(t, r) {
                        var i = new tY({
                            next: function(t) {
                                try {
                                    e(t)
                                } catch (e) {
                                    r(e), i.unsubscribe()
                                }
                            },
                            error: r,
                            complete: t
                        });
                        n.subscribe(i)
                    })
                }, e.prototype._subscribe = function(e) {
                    var t;
                    return null === (t = this.source) || void 0 === t ? void 0 : t.subscribe(e)
                }, e.prototype[t2] = function() {
                    return this
                }, e.prototype.pipe = function() {
                    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                    return (0 === e.length ? t4 : 1 === e.length ? e[0] : function(t) {
                        return e.reduce(function(e, t) {
                            return t(e)
                        }, t)
                    })(this)
                }, e.prototype.toPromise = function(e) {
                    var t = this;
                    return new(e = t5(e))(function(e, n) {
                        var r;
                        t.subscribe(function(e) {
                            return r = e
                        }, function(e) {
                            return n(e)
                        }, function() {
                            return e(r)
                        })
                    })
                }, e.create = function(t) {
                    return new e(t)
                }, e
            }();

            function t5(e) {
                var t;
                return null !== (t = null != e ? e : tL.Promise) && void 0 !== t ? t : Promise
            }

            function t6(e) {
                return Symbol.asyncIterator && tk(null == e ? void 0 : e[Symbol.asyncIterator])
            }

            function t8(e) {
                return TypeError("You provided " + (null !== e && "object" == typeof e ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
            }
            var t9 = "function" == typeof Symbol && Symbol.iterator ? Symbol.iterator : "@@iterator";

            function t7(e) {
                return tk(null == e ? void 0 : e[t9])
            }

            function ne(e) {
                return (0, I.__asyncGenerator)(this, arguments, function() {
                    var t, n, r;
                    return (0, I.__generator)(this, function(i) {
                        switch (i.label) {
                            case 0:
                                t = e.getReader(), i.label = 1;
                            case 1:
                                i.trys.push([1, , 9, 10]), i.label = 2;
                            case 2:
                                return [4, (0, I.__await)(t.read())];
                            case 3:
                                if (r = (n = i.sent()).value, !n.done) return [3, 5];
                                return [4, (0, I.__await)(void 0)];
                            case 4:
                                return [2, i.sent()];
                            case 5:
                                return [4, (0, I.__await)(r)];
                            case 6:
                                return [4, i.sent()];
                            case 7:
                                return i.sent(), [3, 2];
                            case 8:
                                return [3, 10];
                            case 9:
                                return t.releaseLock(), [7];
                            case 10:
                                return [2]
                        }
                    })
                })
            }

            function nt(e) {
                return tk(null == e ? void 0 : e.getReader)
            }

            function nn(e) {
                if (e instanceof t3) return e;
                if (null != e) {
                    if (tk(e[t2])) return new t3(function(t) {
                        var n = e[t2]();
                        if (tk(n.subscribe)) return n.subscribe(t);
                        throw TypeError("Provided object does not correctly implement Symbol.observable")
                    });
                    if (t0(e)) return new t3(function(t) {
                        for (var n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
                        t.complete()
                    });
                    if (t1(e)) return new t3(function(t) {
                        e.then(function(e) {
                            t.closed || (t.next(e), t.complete())
                        }, function(e) {
                            return t.error(e)
                        }).then(null, tq)
                    });
                    if (t6(e)) return nr(e);
                    if (t7(e)) return new t3(function(t) {
                        var n, r;
                        try {
                            for (var i = (0, I.__values)(e), o = i.next(); !o.done; o = i.next()) {
                                var s = o.value;
                                if (t.next(s), t.closed) return
                            }
                        } catch (e) {
                            n = {
                                error: e
                            }
                        } finally {
                            try {
                                o && !o.done && (r = i.return) && r.call(i)
                            } finally {
                                if (n) throw n.error
                            }
                        }
                        t.complete()
                    });
                    if (nt(e)) return nr(ne(e))
                }
                throw t8(e)
            }

            function nr(e) {
                return new t3(function(t) {
                    (function(e, t) {
                        var n, r, i, o;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var s;
                            return (0, I.__generator)(this, function(u) {
                                switch (u.label) {
                                    case 0:
                                        u.trys.push([0, 5, 6, 11]), n = (0, I.__asyncValues)(e), u.label = 1;
                                    case 1:
                                        return [4, n.next()];
                                    case 2:
                                        if ((r = u.sent()).done) return [3, 4];
                                        if (s = r.value, t.next(s), t.closed) return [2];
                                        u.label = 3;
                                    case 3:
                                        return [3, 1];
                                    case 4:
                                        return [3, 11];
                                    case 5:
                                        return i = {
                                            error: u.sent()
                                        }, [3, 11];
                                    case 6:
                                        if (u.trys.push([6, , 9, 10]), !(r && !r.done && (o = n.return))) return [3, 8];
                                        return [4, o.call(n)];
                                    case 7:
                                        u.sent(), u.label = 8;
                                    case 8:
                                        return [3, 10];
                                    case 9:
                                        if (i) throw i.error;
                                        return [7];
                                    case 10:
                                        return [7];
                                    case 11:
                                        return t.complete(), [2]
                                }
                            })
                        })
                    })(e, t).catch(function(e) {
                        return t.error(e)
                    })
                })
            }
            var ni = tP(function(e) {
                    return function() {
                        e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
                    }
                }),
                no = function(e) {
                    function t() {
                        var t = e.call(this) || this;
                        return t.closed = !1, t.currentObservers = null, t.observers = [], t.isStopped = !1, t.hasError = !1, t.thrownError = null, t
                    }
                    return (0, I.__extends)(t, e), t.prototype.lift = function(e) {
                        var t = new ns(this, this);
                        return t.operator = e, t
                    }, t.prototype._throwIfClosed = function() {
                        if (this.closed) throw new ni
                    }, t.prototype.next = function(e) {
                        var t = this;
                        t$(function() {
                            var n, r;
                            if (t._throwIfClosed(), !t.isStopped) {
                                t.currentObservers || (t.currentObservers = Array.from(t.observers));
                                try {
                                    for (var i = (0, I.__values)(t.currentObservers), o = i.next(); !o.done; o = i.next()) o.value.next(e)
                                } catch (e) {
                                    n = {
                                        error: e
                                    }
                                } finally {
                                    try {
                                        o && !o.done && (r = i.return) && r.call(i)
                                    } finally {
                                        if (n) throw n.error
                                    }
                                }
                            }
                        })
                    }, t.prototype.error = function(e) {
                        var t = this;
                        t$(function() {
                            if (t._throwIfClosed(), !t.isStopped) {
                                t.hasError = t.isStopped = !0, t.thrownError = e;
                                for (var n = t.observers; n.length;) n.shift().error(e)
                            }
                        })
                    }, t.prototype.complete = function() {
                        var e = this;
                        t$(function() {
                            if (e._throwIfClosed(), !e.isStopped) {
                                e.isStopped = !0;
                                for (var t = e.observers; t.length;) t.shift().complete()
                            }
                        })
                    }, t.prototype.unsubscribe = function() {
                        this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
                    }, Object.defineProperty(t.prototype, "observed", {
                        get: function() {
                            var e;
                            return (null === (e = this.observers) || void 0 === e ? void 0 : e.length) > 0
                        },
                        enumerable: !1,
                        configurable: !0
                    }), t.prototype._trySubscribe = function(t) {
                        return this._throwIfClosed(), e.prototype._trySubscribe.call(this, t)
                    }, t.prototype._subscribe = function(e) {
                        return this._throwIfClosed(), this._checkFinalizedStatuses(e), this._innerSubscribe(e)
                    }, t.prototype._innerSubscribe = function(e) {
                        var t = this,
                            n = this.hasError,
                            r = this.isStopped,
                            i = this.observers;
                        return n || r ? tC : (this.currentObservers = null, i.push(e), new tR(function() {
                            t.currentObservers = null, tO(i, e)
                        }))
                    }, t.prototype._checkFinalizedStatuses = function(e) {
                        var t = this.hasError,
                            n = this.thrownError,
                            r = this.isStopped;
                        t ? e.error(n) : r && e.complete()
                    }, t.prototype.asObservable = function() {
                        var e = new t3;
                        return e.source = this, e
                    }, t.create = function(e, t) {
                        return new ns(e, t)
                    }, t
                }(t3),
                ns = function(e) {
                    function t(t, n) {
                        var r = e.call(this) || this;
                        return r.destination = t, r.source = n, r
                    }
                    return (0, I.__extends)(t, e), t.prototype.next = function(e) {
                        var t, n;
                        null === (n = null === (t = this.destination) || void 0 === t ? void 0 : t.next) || void 0 === n || n.call(t, e)
                    }, t.prototype.error = function(e) {
                        var t, n;
                        null === (n = null === (t = this.destination) || void 0 === t ? void 0 : t.error) || void 0 === n || n.call(t, e)
                    }, t.prototype.complete = function() {
                        var e, t;
                        null === (t = null === (e = this.destination) || void 0 === e ? void 0 : e.complete) || void 0 === t || t.call(e)
                    }, t.prototype._subscribe = function(e) {
                        var t, n;
                        return null !== (n = null === (t = this.source) || void 0 === t ? void 0 : t.subscribe(e)) && void 0 !== n ? n : tC
                    }, t
                }(no);

            function nu(e) {
                void 0 === e && (e = {});
                var t = e.connector,
                    n = void 0 === t ? function() {
                        return new no
                    } : t,
                    r = e.resetOnError,
                    i = void 0 === r || r,
                    o = e.resetOnComplete,
                    s = void 0 === o || o,
                    u = e.resetOnRefCountZero,
                    a = void 0 === u || u;
                return function(e) {
                    var t, r, o, u = 0,
                        c = !1,
                        l = !1,
                        d = function() {
                            null == r || r.unsubscribe(), r = void 0
                        },
                        f = function() {
                            d(), t = o = void 0, c = l = !1
                        },
                        v = function() {
                            var e = t;
                            f(), null == e || e.unsubscribe()
                        };
                    return tA(function(e, h) {
                        u++, l || c || d();
                        var p = o = null != o ? o : n();
                        h.add(function() {
                            0 != --u || l || c || (r = na(v, a))
                        }), p.subscribe(h), !t && u > 0 && (t = new tY({
                            next: function(e) {
                                return p.next(e)
                            },
                            error: function(e) {
                                l = !0, d(), r = na(f, i, e), p.error(e)
                            },
                            complete: function() {
                                c = !0, d(), r = na(f, s), p.complete()
                            }
                        }), nn(e).subscribe(t))
                    })(e)
                }
            }

            function na(e, t) {
                for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
                if (!0 === t) {
                    e();
                    return
                }
                if (!1 !== t) {
                    var i = new tY({
                        next: function() {
                            i.unsubscribe(), e()
                        }
                    });
                    return nn(t.apply(void 0, (0, I.__spreadArray)([], (0, I.__read)(n)))).subscribe(i)
                }
            }

            function nc(e, t, n, r, i) {
                void 0 === r && (r = 0), void 0 === i && (i = !1);
                var o = t.schedule(function() {
                    n(), i ? e.add(this.schedule(null, r)) : this.unsubscribe()
                }, r);
                if (e.add(o), !i) return o
            }

            function nl(e, t, n) {
                return (void 0 === n && (n = 1 / 0), tk(t)) ? nl(function(n, r) {
                    return tX(function(e, i) {
                        return t(n, e, r, i)
                    })(nn(e(n, r)))
                }, n) : ("number" == typeof t && (n = t), tA(function(t, r) {
                    var i, o, s, u, a, c, l, d, f;
                    return i = n, s = [], u = 0, a = 0, c = !1, l = function() {
                            !c || s.length || u || r.complete()
                        }, d = function(e) {
                            return u < i ? f(e) : s.push(e)
                        }, f = function(t) {
                            u++;
                            var n = !1;
                            nn(e(t, a++)).subscribe(tH(r, function(e) {
                                o ? d(e) : r.next(e)
                            }, function() {
                                n = !0
                            }, void 0, function() {
                                if (n) try {
                                    for (u--; s.length && u < i;) ! function() {
                                        var e = s.shift();
                                        f(e)
                                    }();
                                    l()
                                } catch (e) {
                                    r.error(e)
                                }
                            }))
                        }, t.subscribe(tH(r, d, function() {
                            c = !0, l()
                        })),
                        function() {}
                }))
            }
            var nd = Array.isArray,
                nf = ["addListener", "removeListener"],
                nv = ["addEventListener", "removeEventListener"],
                nh = ["on", "off"];

            function np(e, t, n, r) {
                if (tk(n) && (r = n, n = void 0), r) return np(e, t, n).pipe((i = r, tX(function(e) {
                    return nd(e) ? i.apply(void 0, (0, I.__spreadArray)([], (0, I.__read)(e))) : i(e)
                })));
                var i, o = (0, I.__read)(tk(e.addEventListener) && tk(e.removeEventListener) ? nv.map(function(r) {
                        return function(i) {
                            return e[r](t, i, n)
                        }
                    }) : tk(e.addListener) && tk(e.removeListener) ? nf.map(ng(e, t)) : tk(e.on) && tk(e.off) ? nh.map(ng(e, t)) : [], 2),
                    s = o[0],
                    u = o[1];
                if (!s && t0(e)) return nl(function(e) {
                    return np(e, t, n)
                })(nn(e));
                if (!s) throw TypeError("Invalid event target");
                return new t3(function(e) {
                    var t = function() {
                        for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
                        return e.next(1 < t.length ? t : t[0])
                    };
                    return s(t),
                        function() {
                            return u(t)
                        }
                })
            }

            function ng(e, t) {
                return function(n) {
                    return function(r) {
                        return e[n](t, r)
                    }
                }
            }
            var n_ = ["id", "class", "style", "value", "onclick", "onchange", "oninput", "onblur", "onsubmit", "onfocus", "onkeydown", "onkeyup", "onkeypress", "data-reactid", "data-react-checksum", "data-reactroot"],
                ny = ["type"],
                nm = ["svg", "path", "g"],
                nb = ["password", "hidden"],
                nw = ["input", "select", "textarea"],
                nE = function(e, t) {
                    var n, r = null === (n = null == window ? void 0 : window.getComputedStyle) || void 0 === n ? void 0 : n.call(window, e);
                    return (null == r ? void 0 : r.getPropertyValue("cursor")) === "pointer" && "click" === t
                },
                nS = function(e, t, n) {
                    return void 0 === n && (n = !1),
                        function(r, i) {
                            var o, s, u = e.pageUrlAllowlist,
                                a = e.shouldTrackEventResolver,
                                c = null === (s = null === (o = null == i ? void 0 : i.tagName) || void 0 === o ? void 0 : o.toLowerCase) || void 0 === s ? void 0 : s.call(o);
                            if (!c) return !1;
                            if (a) return a(r, i);
                            if (!nA(window.location.href, u)) return !1;
                            var l = String(null == i ? void 0 : i.getAttribute("type")) || "";
                            if ("string" == typeof l) switch (l.toLowerCase()) {
                                case "hidden":
                                case "password":
                                    return !1
                            }
                            var d = nE(i, r);
                            if (n && d) return !0;
                            if (t && !t.some(function(e) {
                                    var t;
                                    return !!(null === (t = null == i ? void 0 : i.matches) || void 0 === t ? void 0 : t.call(i, e))
                                })) return !1;
                            switch (c) {
                                case "input":
                                case "select":
                                case "textarea":
                                    return "change" === r || "click" === r;
                                default:
                                    if (d) return !0;
                                    return "click" === r
                            }
                        }
                },
                nI = function(e) {
                    return !(null == e || "string" == typeof e && (/^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$/.test((e || "").replace(/[- ]/g, "")) || /(^\d{3}-?\d{2}-?\d{4}$)/.test(e)))
                },
                nT = function(e) {
                    var t, n, r, i = null === (n = null === (t = null == e ? void 0 : e.tagName) || void 0 === t ? void 0 : t.toLowerCase) || void 0 === n ? void 0 : n.call(t),
                        o = e instanceof HTMLElement && (null === (r = e.getAttribute("contenteditable")) || void 0 === r ? void 0 : r.toLowerCase()) === "true";
                    return !nw.includes(i) && !o
                },
                nk = function(e) {
                    var t = "";
                    return nT(e) && e.childNodes && e.childNodes.length && e.childNodes.forEach(function(e) {
                        var n = "";
                        e && 3 === e.nodeType ? e.textContent && (n = e.textContent) : n = nk(e), t += n.split(/(\s+)/).filter(nI).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
                    }), t
                },
                nA = function(e, t) {
                    return !t || !t.length || t.some(function(t) {
                        return "string" == typeof t ? e === t : e.match(t)
                    })
                },
                nP = function(e) {
                    return Object.keys(e).reduce(function(t, n) {
                        var r = e[n];
                        return null == r || "object" == typeof r && 0 === Object.keys(r).length || "string" == typeof r && 0 === r.trim().length || (t[n] = r), t
                    }, {})
                },
                nx = function(e) {
                    var t, n = e.parentElement;
                    if (!n) return "";
                    try {
                        t = n.querySelector(":scope>span,h1,h2,h3,h4,h5,h6")
                    } catch (e) {
                        t = null
                    }
                    if (t) {
                        var r = t.textContent || "";
                        return nI(r) ? r : ""
                    }
                    return nx(n)
                },
                nO = function(e, t) {
                    return e ? t.some(function(t) {
                        var n;
                        return null === (n = null == e ? void 0 : e.matches) || void 0 === n ? void 0 : n.call(e, t)
                    }) ? e : nO(null == e ? void 0 : e.parentElement, t) : null
                },
                nR = function(e) {
                    if (!e) return {};
                    var t, n, r, i = null === (r = null === (n = null == e ? void 0 : e.tagName) || void 0 === n ? void 0 : n.toLowerCase) || void 0 === r ? void 0 : r.call(n);
                    return nP(((t = {})[tw] = i, t[tE] = nk(e), t[tS] = window.location.href.split("?")[0], t))
                },
                nC = function(e) {
                    return null !== e.event.target && !!e.closestTrackedAncestor
                },
                nN = function(e, t, n) {
                    var r, i, o, s, u = null === (s = null === (o = null == t ? void 0 : t.tagName) || void 0 === o ? void 0 : o.toLowerCase) || void 0 === s ? void 0 : s.call(o),
                        a = "function" == typeof t.getBoundingClientRect ? t.getBoundingClientRect() : {
                            left: null,
                            top: null
                        },
                        c = t.getAttribute("aria-label"),
                        l = t.getAttributeNames().reduce(function(e, r) {
                            if (r.startsWith(n)) {
                                var i = r.replace(n, ""),
                                    o = t.getAttribute(r);
                                i && (e[i] = o || "")
                            }
                            return e
                        }, {}),
                        d = nx(t),
                        f = ((i = {})["[Amplitude] Element ID"] = t.getAttribute("id") || "", i["[Amplitude] Element Class"] = t.getAttribute("class"), i["[Amplitude] Element Hierarchy"] = (r = t) ? function(e, t) {
                            for (var n = 0, r = 0; r < e.length; r++) {
                                var i = e[r];
                                if (null === i) n += 4;
                                else {
                                    var o = function e(t, n) {
                                        void 0 === n && (n = !1);
                                        try {
                                            if (null == t) {
                                                if (n) return "None";
                                                return null
                                            }
                                            if ("string" == typeof t) {
                                                if (n) {
                                                    if ((t = t.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r")).includes('"')) return "'".concat(t, "'");
                                                    if (t.includes("'")) return '"'.concat(t.replace(/'/g, "\\'"), '"');
                                                    return "'".concat(t, "'")
                                                }
                                                return t
                                            }
                                            if ("boolean" == typeof t) return t ? "True" : "False";
                                            if (Array.isArray(t)) {
                                                var r = t.map(function(t) {
                                                    return e(t, !0)
                                                });
                                                return "[".concat(r.join(", "), "]")
                                            } else if ("object" == typeof t) {
                                                var i = Object.entries(t).filter(function(e) {
                                                        var t = (0, I.__read)(e, 1)[0];
                                                        return null != t
                                                    }).map(function(t) {
                                                        var n = (0, I.__read)(t, 2),
                                                            r = n[0],
                                                            i = n[1];
                                                        return "".concat(String(e(r, !0)), ": ").concat(String(e(i, !0)))
                                                    }),
                                                    o = "{".concat(i.join(", "), "}");
                                                return o.includes("\\'") && (o = o.replace(/'/g, "'").replace(/'/g, "\\'")), o
                                            }
                                            return t.toString()
                                        } catch (e) {
                                            return null
                                        }
                                    }(i);
                                    n += o ? Array.from(o).length : 4
                                }
                                if (n > 1024) return e.slice(0, r)
                            }
                            return e
                        }((function(e) {
                            var t = [];
                            if (!e) return t;
                            t.push(e);
                            for (var n = e.parentElement; n && "HTML" !== n.tagName;) t.push(n), n = n.parentElement;
                            return t
                        })(r).map(function(e) {
                            return function(e) {
                                if (null === e) return null;
                                var t, n, r, i, o, s, u = String(e.tagName).toLowerCase(),
                                    a = {
                                        tag: u
                                    },
                                    c = Array.from(null !== (i = null === (r = e.parentElement) || void 0 === r ? void 0 : r.children) && void 0 !== i ? i : []);
                                c.length && (a.index = c.indexOf(e), a.indexOfType = c.filter(function(t) {
                                    return t.tagName === e.tagName
                                }).indexOf(e));
                                var l = null === (s = null === (o = e.previousElementSibling) || void 0 === o ? void 0 : o.tagName) || void 0 === s ? void 0 : s.toLowerCase();
                                l && (a.prevSib = String(l));
                                var d = e.getAttribute("id");
                                d && (a.id = String(d));
                                var f = Array.from(e.classList);
                                f.length && (a.classes = f);
                                var v = {},
                                    h = Array.from(e.attributes).filter(function(e) {
                                        return !n_.includes(e.name)
                                    }),
                                    p = !nT(e);
                                if (!nb.includes(String(e.getAttribute("type"))) && !nm.includes(u)) try {
                                    for (var g = (0, I.__values)(h), _ = g.next(); !_.done; _ = g.next()) {
                                        var y = _.value;
                                        (!p || ny.includes(y.name)) && (v[y.name] = String(y.value).substring(0, 128))
                                    }
                                } catch (e) {
                                    t = {
                                        error: e
                                    }
                                } finally {
                                    try {
                                        _ && !_.done && (n = g.return) && n.call(g)
                                    } finally {
                                        if (t) throw t.error
                                    }
                                }
                                return Object.keys(v).length && (a.attrs = v), a
                            }(e)
                        }), 0) : [], i[tw] = u, i[tE] = nk(t), i["[Amplitude] Element Position Left"] = null == a.left ? null : Math.round(a.left), i["[Amplitude] Element Position Top"] = null == a.top ? null : Math.round(a.top), i["[Amplitude] Element Aria Label"] = c, i["[Amplitude] Element Attributes"] = l, i["[Amplitude] Element Parent Label"] = d, i[tS] = window.location.href.split("?")[0], i["[Amplitude] Page Title"] = "undefined" != typeof document && document.title || "", i["[Amplitude] Viewport Height"] = window.innerHeight, i["[Amplitude] Viewport Width"] = window.innerWidth, i);
                    return "a" === u && "click" === e && t instanceof HTMLAnchorElement && (f["[Amplitude] Element Href"] = t.href), nP(f)
                },
                nU = function(e, t, n, r, i) {
                    void 0 === i && (i = !1);
                    var o = {
                        event: e,
                        timestamp: Date.now(),
                        type: t
                    };
                    if (("click" === o.type || "change" === o.type) && null !== o.event.target) {
                        if (i && nE(o.event.target, o.type)) return o.closestTrackedAncestor = o.event.target, o.targetElementProperties = nN(o.type, o.closestTrackedAncestor, r), o;
                        var s = nO(o.event.target, n);
                        s && (o.closestTrackedAncestor = s, o.targetElementProperties = nN(o.type, s, r))
                    }
                    return o
                },
                nL = function(e, t) {
                    if ("DOM_ELEMENT" === e.sourceType) {
                        var n = document.documentElement;
                        return (e.scope && t && (n = t.closest(e.scope)), n && e.selector) ? n.querySelector(e.selector) : n
                    }
                },
                nD = function(e, t) {
                    if ("DOM_ELEMENT" === e.sourceType) {
                        var n = nL(e, t);
                        if (n) {
                            if ("TEXT" === e.elementExtractType) return n.textContent;
                            if ("ATTRIBUTE" === e.elementExtractType && e.attribute) return n.getAttribute(e.attribute)
                        }
                    }
                },
                nq = function(e, t) {
                    e.forEach(function(e) {
                        if ("string" != typeof e && "ATTACH_EVENT_PROPERTY" === e.actionType) {
                            var n = nD(e.dataSource, t.closestTrackedAncestor);
                            t.targetElementProperties[e.destinationKey] = n
                        }
                    })
                },
                nj = function() {
                    function e(e) {
                        var t = (void 0 === e ? {} : e).origin,
                            n = this;
                        this.endpoint = tI, this.requestCallbacks = {}, this.onSelect = function(e) {
                            n.notify({
                                action: "element-selected",
                                data: e
                            })
                        }, this.onTrack = function(e, t) {
                            "selector-mode-changed" === e ? n.notify({
                                action: "track-selector-mode-changed",
                                data: t
                            }) : "selector-moved" === e && n.notify({
                                action: "track-selector-moved",
                                data: t
                            })
                        }, this.endpoint = void 0 === t ? tI : t
                    }
                    return e.prototype.notify = function(e) {
                        var t, n, r, i;
                        null === (n = null === (t = this.logger) || void 0 === t ? void 0 : t.debug) || void 0 === n || n.call(t, "Message sent: ", JSON.stringify(e)), null === (i = null === (r = window.opener) || void 0 === r ? void 0 : r.postMessage) || void 0 === i || i.call(r, e, this.endpoint)
                    }, e.prototype.sendRequest = function(e, t, n) {
                        var r = this;
                        void 0 === n && (n = {
                            timeout: 15e3
                        });
                        var i = "".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)),
                            o = {
                                id: i,
                                action: e,
                                args: t
                            };
                        return new Promise(function(t, s) {
                            r.requestCallbacks[i] = {
                                resolve: t,
                                reject: s
                            }, r.notify(o), (null == n ? void 0 : n.timeout) > 0 && setTimeout(function() {
                                s(Error("".concat(e, " timed out (id: ").concat(i, ")"))), delete r.requestCallbacks[i]
                            }, n.timeout)
                        })
                    }, e.prototype.handleResponse = function(e) {
                        var t;
                        if (!this.requestCallbacks[e.id]) {
                            null === (t = this.logger) || void 0 === t || t.warn("No callback found for request id: ".concat(e.id));
                            return
                        }
                        this.requestCallbacks[e.id].resolve(e.responseData), delete this.requestCallbacks[e.id]
                    }, e.prototype.setup = function(e) {
                        var t = this,
                            n = void 0 === e ? {} : e,
                            r = n.logger,
                            i = n.endpoint,
                            o = n.isElementSelectable,
                            s = n.cssSelectorAllowlist,
                            u = n.actionClickAllowlist;
                        this.logger = r, i && this.endpoint === tI && (this.endpoint = i);
                        var a = null;
                        window.addEventListener("message", function(e) {
                            if (null === (r = null === (n = t.logger) || void 0 === n ? void 0 : n.debug) || void 0 === r || r.call(n, "Message received: ", JSON.stringify(e)), t.endpoint === e.origin) {
                                var n, r, i, c, l, d = null == e ? void 0 : e.data,
                                    f = null == d ? void 0 : d.action;
                                if (f) {
                                    if ("id" in d) null === (c = null === (i = t.logger) || void 0 === i ? void 0 : i.debug) || void 0 === c || c.call(i, "Received Response to previous request: ", JSON.stringify(e)), t.handleResponse(d);
                                    else if ("ping" === f) t.notify({
                                        action: "pong"
                                    });
                                    else if ("initialize-visual-tagging-selector" === f) {
                                        var v, h = null == d ? void 0 : d.data;
                                        (v = "https://cdn.amplitude.com/libs/visual-tagging-selector-1.0.0-alpha.js.gz", new Promise(function(e, t) {
                                            var n;
                                            try {
                                                var r = document.createElement("script");
                                                r.type = "text/javascript", r.async = !0, r.src = v, r.addEventListener("load", function() {
                                                    e({
                                                        status: !0
                                                    })
                                                }, {
                                                    once: !0
                                                }), r.addEventListener("error", function() {
                                                    t({
                                                        status: !1,
                                                        message: "Failed to load the script ".concat(v)
                                                    })
                                                }), null === (n = document.head) || void 0 === n || n.appendChild(r)
                                            } catch (e) {
                                                t(e)
                                            }
                                        })).then(function() {
                                            var e;
                                            a = null === (e = null == window ? void 0 : window.amplitudeVisualTaggingSelector) || void 0 === e ? void 0 : e.call(window, {
                                                getEventTagProps: nR,
                                                isElementSelectable: function(e) {
                                                    return !o || o((null == h ? void 0 : h.actionType) || "click", e)
                                                },
                                                onTrack: t.onTrack,
                                                onSelect: t.onSelect,
                                                visualHighlightClass: "amp-visual-tagging-selector-highlight",
                                                messenger: t,
                                                cssSelectorAllowlist: s,
                                                actionClickAllowlist: u,
                                                extractDataFromDataSource: nD
                                            }), t.notify({
                                                action: "selector-loaded"
                                            })
                                        }).catch(function() {
                                            var e;
                                            null === (e = t.logger) || void 0 === e || e.warn("Failed to initialize visual tagging selector")
                                        })
                                    } else "close-visual-tagging-selector" === f && (null === (l = null == a ? void 0 : a.close) || void 0 === l || l.call(a))
                                }
                            }
                        }), this.notify({
                            action: "page-loaded"
                        })
                    }, e
                }();

            function nF(e, t) {
                return tA(function(n, r) {
                    var i = 0;
                    n.subscribe(tH(r, function(n) {
                        return e.call(t, n, i++) && r.next(n)
                    }))
                })
            }
            var nM = function(e) {
                    function t(t, n) {
                        return e.call(this) || this
                    }
                    return (0, I.__extends)(t, e), t.prototype.schedule = function(e, t) {
                        return void 0 === t && (t = 0), this
                    }, t
                }(tR),
                nV = {
                    setInterval: function(e, t) {
                        for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
                        var i = nV.delegate;
                        return (null == i ? void 0 : i.setInterval) ? i.setInterval.apply(i, (0, I.__spreadArray)([e, t], (0, I.__read)(n))) : setInterval.apply(void 0, (0, I.__spreadArray)([e, t], (0, I.__read)(n)))
                    },
                    clearInterval: function(e) {
                        var t = nV.delegate;
                        return ((null == t ? void 0 : t.clearInterval) || clearInterval)(e)
                    },
                    delegate: void 0
                },
                n$ = function(e) {
                    function t(t, n) {
                        var r = e.call(this, t, n) || this;
                        return r.scheduler = t, r.work = n, r.pending = !1, r
                    }
                    return (0, I.__extends)(t, e), t.prototype.schedule = function(e, t) {
                        if (void 0 === t && (t = 0), this.closed) return this;
                        this.state = e;
                        var n, r = this.id,
                            i = this.scheduler;
                        return null != r && (this.id = this.recycleAsyncId(i, r, t)), this.pending = !0, this.delay = t, this.id = null !== (n = this.id) && void 0 !== n ? n : this.requestAsyncId(i, this.id, t), this
                    }, t.prototype.requestAsyncId = function(e, t, n) {
                        return void 0 === n && (n = 0), nV.setInterval(e.flush.bind(e, this), n)
                    }, t.prototype.recycleAsyncId = function(e, t, n) {
                        if (void 0 === n && (n = 0), null != n && this.delay === n && !1 === this.pending) return t;
                        null != t && nV.clearInterval(t)
                    }, t.prototype.execute = function(e, t) {
                        if (this.closed) return Error("executing a cancelled action");
                        this.pending = !1;
                        var n = this._execute(e, t);
                        if (n) return n;
                        !1 === this.pending && null != this.id && (this.id = this.recycleAsyncId(this.scheduler, this.id, null))
                    }, t.prototype._execute = function(e, t) {
                        var n, r = !1;
                        try {
                            this.work(e)
                        } catch (e) {
                            r = !0, n = e || Error("Scheduled action threw falsy error")
                        }
                        if (r) return this.unsubscribe(), n
                    }, t.prototype.unsubscribe = function() {
                        if (!this.closed) {
                            var t = this.id,
                                n = this.scheduler,
                                r = n.actions;
                            this.work = this.state = this.scheduler = null, this.pending = !1, tO(r, this), null != t && (this.id = this.recycleAsyncId(n, t, null)), this.delay = null, e.prototype.unsubscribe.call(this)
                        }
                    }, t
                }(nM),
                nz = {
                    now: function() {
                        return (nz.delegate || Date).now()
                    },
                    delegate: void 0
                },
                nK = function() {
                    function e(t, n) {
                        void 0 === n && (n = e.now), this.schedulerActionCtor = t, this.now = n
                    }
                    return e.prototype.schedule = function(e, t, n) {
                        return void 0 === t && (t = 0), new this.schedulerActionCtor(this, e).schedule(n, t)
                    }, e.now = nz.now, e
                }(),
                nJ = new(function(e) {
                    function t(t, n) {
                        void 0 === n && (n = nK.now);
                        var r = e.call(this, t, n) || this;
                        return r.actions = [], r._active = !1, r
                    }
                    return (0, I.__extends)(t, e), t.prototype.flush = function(e) {
                        var t, n = this.actions;
                        if (this._active) {
                            n.push(e);
                            return
                        }
                        this._active = !0;
                        do
                            if (t = e.execute(e.state, e.delay)) break; while (e = n.shift());
                        if (this._active = !1, t) {
                            for (; e = n.shift();) e.unsubscribe();
                            throw t
                        }
                    }, t
                }(nK))(n$);

            function nG(e) {
                return void 0 === e && (e = 1 / 0), nl(t4, e)
            }
            var nY = new t3(function(e) {
                return e.complete()
            });

            function nB(e) {
                return e && tk(e.schedule)
            }

            function nW(e) {
                return e[e.length - 1]
            }

            function nQ(e) {
                return nB(nW(e)) ? e.pop() : void 0
            }

            function nH(e, t) {
                return void 0 === t && (t = 0), tA(function(n, r) {
                    n.subscribe(tH(r, function(n) {
                        return nc(r, e, function() {
                            return r.next(n)
                        }, t)
                    }, function() {
                        return nc(r, e, function() {
                            return r.complete()
                        }, t)
                    }, function(n) {
                        return nc(r, e, function() {
                            return r.error(n)
                        }, t)
                    }))
                })
            }

            function nZ(e, t) {
                return void 0 === t && (t = 0), tA(function(n, r) {
                    r.add(e.schedule(function() {
                        return n.subscribe(r)
                    }, t))
                })
            }

            function nX(e, t) {
                if (!e) throw Error("Iterable cannot be null");
                return new t3(function(n) {
                    nc(n, t, function() {
                        var r = e[Symbol.asyncIterator]();
                        nc(n, t, function() {
                            r.next().then(function(e) {
                                e.done ? n.complete() : n.next(e.value)
                            })
                        }, 0, !0)
                    })
                })
            }

            function n0(e, t) {
                return t ? function(e, t) {
                    if (null != e) {
                        if (tk(e[t2])) return nn(e).pipe(nZ(t), nH(t));
                        if (t0(e)) return new t3(function(n) {
                            var r = 0;
                            return t.schedule(function() {
                                r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule())
                            })
                        });
                        if (t1(e)) return nn(e).pipe(nZ(t), nH(t));
                        if (t6(e)) return nX(e, t);
                        if (t7(e)) return new t3(function(n) {
                            var r;
                            return nc(n, t, function() {
                                    r = e[t9](), nc(n, t, function() {
                                        var e, t, i;
                                        try {
                                            t = (e = r.next()).value, i = e.done
                                        } catch (e) {
                                            n.error(e);
                                            return
                                        }
                                        i ? n.complete() : n.next(t)
                                    }, 0, !0)
                                }),
                                function() {
                                    return tk(null == r ? void 0 : r.return) && r.return()
                                }
                        });
                        if (nt(e)) return nX(ne(e), t)
                    }
                    throw t8(e)
                }(e, t) : nn(e)
            }

            function n1() {
                for (var e, t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
                var r = nQ(t),
                    i = (e = 1 / 0, "number" == typeof nW(t) ? t.pop() : e);
                return t.length ? 1 === t.length ? nn(t[0]) : nG(i)(n0(t, r)) : nY
            }

            function n2(e) {
                return e <= 0 ? function() {
                    return nY
                } : tA(function(t, n) {
                    var r = 0;
                    t.subscribe(tH(n, function(t) {
                        ++r <= e && (n.next(t), e <= r && n.complete())
                    }))
                })
            }

            function n4(e) {
                return e instanceof Date && !isNaN(e)
            }
            var n3 = tP(function(e) {
                return function(t) {
                    void 0 === t && (t = null), e(this), this.message = "Timeout has occurred", this.name = "TimeoutError", this.info = t
                }
            });

            function n5(e) {
                throw new n3(e)
            }
            var n6 = function(e, t) {
                    try {
                        if ("[Amplitude] Element Text" === t.subprop_key) return "is" === t.subprop_op && t.subprop_value.includes(e.targetElementProperties["[Amplitude] Element Text"]);
                        if ("[Amplitude] Element Hierarchy" === t.subprop_key) return "autotrack css match" === t.subprop_op && !!e.closestTrackedAncestor.closest(t.subprop_value.toString())
                    } catch (e) {
                        console.error("Error matching event to filter", e)
                    }
                    return !1
                },
                n8 = {
                    "[Amplitude] Element Clicked": "click",
                    "[Amplitude] Element Changed": "change"
                },
                n9 = function(e) {
                    var t, n, r, i, o = Object.values(n8).reduce(function(e, t) {
                        return e[t] = new Set, e
                    }, {});
                    if (!e) return o;
                    try {
                        for (var s = (0, I.__values)(e), u = s.next(); !u.done; u = s.next()) {
                            var a = u.value;
                            try {
                                try {
                                    for (var c = (r = void 0, (0, I.__values)(a.definition)), l = c.next(); !l.done; l = c.next()) {
                                        var d = n8[l.value.event_type];
                                        d && o[d].add(a.id)
                                    }
                                } catch (e) {
                                    r = {
                                        error: e
                                    }
                                } finally {
                                    try {
                                        l && !l.done && (i = c.return) && i.call(c)
                                    } finally {
                                        if (r) throw r.error
                                    }
                                }
                            } catch (e) {
                                console.warn("Skipping Labeled Event due to malformed definition", null == a ? void 0 : a.id, e)
                            }
                        }
                    } catch (e) {
                        t = {
                            error: e
                        }
                    } finally {
                        try {
                            u && !u.done && (n = s.return) && n.call(s)
                        } finally {
                            if (t) throw t.error
                        }
                    }
                    return o
                },
                n7 = function(e) {
                    var t, n, r, i, o = new Map;
                    try {
                        for (var s = (0, I.__values)(e), u = s.next(); !u.done; u = s.next()) {
                            var a = u.value;
                            try {
                                for (var c = (r = void 0, (0, I.__values)(a.conditions)), l = c.next(); !l.done; l = c.next()) {
                                    var d = l.value;
                                    if ("LABELED_EVENT" === d.type) {
                                        var f = d.match.eventId,
                                            v = o.get(f);
                                        v || (v = [], o.set(f, v)), v.push(a)
                                    }
                                }
                            } catch (e) {
                                r = {
                                    error: e
                                }
                            } finally {
                                try {
                                    l && !l.done && (i = c.return) && i.call(c)
                                } finally {
                                    if (r) throw r.error
                                }
                            }
                        }
                    } catch (e) {
                        t = {
                            error: e
                        }
                    } finally {
                        try {
                            u && !u.done && (n = s.return) && n.call(s)
                        } finally {
                            if (t) throw t.error
                        }
                    }
                    return o
                },
                re = function(e, t) {
                    var n, r, i, o, s = new Set;
                    try {
                        for (var u = (0, I.__values)(e), a = u.next(); !a.done; a = u.next()) {
                            var c = a.value,
                                l = t.get(c.id);
                            if (l) try {
                                for (var d = (i = void 0, (0, I.__values)(l)), f = d.next(); !f.done; f = d.next()) {
                                    var v = f.value;
                                    s.add(v)
                                }
                            } catch (e) {
                                i = {
                                    error: e
                                }
                            } finally {
                                try {
                                    f && !f.done && (o = d.return) && o.call(d)
                                } finally {
                                    if (i) throw i.error
                                }
                            }
                        }
                    } catch (e) {
                        n = {
                            error: e
                        }
                    } finally {
                        try {
                            a && !a.done && (r = u.return) && r.call(u)
                        } finally {
                            if (n) throw n.error
                        }
                    }
                    return Array.from(s)
                },
                rt = function() {
                    function e(e, t, n) {
                        this.groupedLabeledEvents = e, this.labeledEventToTriggerMap = t, this.options = n
                    }
                    return e.prototype.evaluate = function(e) {
                        var t, n, r = this.options.pageActions;
                        if (!r) return e;
                        var i = re(Array.from(this.groupedLabeledEvents[e.type]).map(function(e) {
                            return r.labeledEvents[e]
                        }).filter(function(t) {
                            return t.definition.some(function(t) {
                                return n8[t.event_type] === e.type && t.filters.every(function(t) {
                                    return n6(e, t)
                                })
                            })
                        }), this.labeledEventToTriggerMap);
                        try {
                            for (var o = (0, I.__values)(i), s = o.next(); !s.done; s = o.next()) {
                                var u = s.value;
                                nq(u.actions, e)
                            }
                        } catch (e) {
                            t = {
                                error: e
                            }
                        } finally {
                            try {
                                s && !s.done && (n = o.return) && n.call(o)
                            } finally {
                                if (t) throw t.error
                            }
                        }
                        return e
                    }, e.prototype.update = function(e, t, n) {
                        this.groupedLabeledEvents = e, this.labeledEventToTriggerMap = t, this.options = n
                    }, e
                }();
            (d = w || (w = {})).ClickObservable = "clickObservable", d.ChangeObservable = "changeObservable", d.NavigateObservable = "navigateObservable", d.MutationObservable = "mutationObservable";
            var rn = function(e) {
                    void 0 === e && (e = {});
                    var t, n, r, i, o, s, u, a = e.dataAttributePrefix,
                        c = void 0 === a ? tv : a,
                        l = e.visualTaggingOptions,
                        d = void 0 === l ? {
                            enabled: !0,
                            messenger: new nj
                        } : l;
                    e.cssSelectorAllowlist = null !== (t = e.cssSelectorAllowlist) && void 0 !== t ? t : tf, e.actionClickAllowlist = null !== (n = e.actionClickAllowlist) && void 0 !== n ? n : th, e.debounceTime = null !== (r = e.debounceTime) && void 0 !== r ? r : 0;
                    var f = "@amplitude/plugin-autocapture-browser",
                        v = [],
                        h = function() {
                            var t, n, r = np(document, "click", {
                                    capture: !0
                                }).pipe(tX(function(t) {
                                    return nU(t, "click", e.cssSelectorAllowlist, c)
                                }), nu()),
                                i = np(document, "change", {
                                    capture: !0
                                }).pipe(tX(function(t) {
                                    return nU(t, "change", e.cssSelectorAllowlist, c)
                                }), nu());
                            window.navigation && (n = np(window.navigation, "navigate").pipe(tX(function(t) {
                                return nU(t, "navigate", e.cssSelectorAllowlist, c)
                            }), nu()));
                            var o = new t3(function(e) {
                                var t = new MutationObserver(function(t) {
                                    e.next(t)
                                });
                                return t.observe(document.body, {
                                        childList: !0,
                                        attributes: !0,
                                        characterData: !0,
                                        subtree: !0
                                    }),
                                    function() {
                                        return t.disconnect()
                                    }
                            }).pipe(tX(function(t) {
                                return nU(t, "mutation", e.cssSelectorAllowlist, c)
                            }), nu());
                            return (t = {})[w.ClickObservable] = r, t[w.ChangeObservable] = i, t[w.NavigateObservable] = n, t[w.MutationObservable] = o, t
                        },
                        p = n9(Object.values(null !== (o = null === (i = e.pageActions) || void 0 === i ? void 0 : i.labeledEvents) && void 0 !== o ? o : {})),
                        g = n7(null !== (u = null === (s = e.pageActions) || void 0 === s ? void 0 : s.triggers) && void 0 !== u ? u : []),
                        _ = new rt(p, g, e),
                        y = function(t) {
                            var n, r;
                            t && (e.pageActions = (0, I.__assign)((0, I.__assign)({}, e.pageActions), t), p = n9(Object.values(null !== (n = e.pageActions.labeledEvents) && void 0 !== n ? n : {})), g = n7(null !== (r = e.pageActions.triggers) && void 0 !== r ? r : []), _.update(p, g, e))
                        };
                    return {
                        name: f,
                        type: "enrichment",
                        setup: function(t, n) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var r, i, o, s, u, a, l, p, g, m;
                                return (0, I.__generator)(this, function(b) {
                                    var w, E, S, T, k, A, P, x, O, R, C, N, U, L, D, q, j, F, M, V, $, z, K, J, G, Y, B, W, Q, H, Z, X, ee, et, en, er;
                                    return "undefined" == typeof document || (t.fetchRemoteConfig && tm({
                                        localConfig: t,
                                        configKeys: ["analyticsSDK.pageActions"]
                                    }).then(function(e) {
                                        return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                            var n, r;
                                            return (0, I.__generator)(this, function(i) {
                                                switch (i.label) {
                                                    case 0:
                                                        return i.trys.push([0, 2, , 3]), [4, e.getRemoteConfig("analyticsSDK", "pageActions")];
                                                    case 1:
                                                        return y(i.sent()), [3, 3];
                                                    case 2:
                                                        return n = i.sent(), null === (r = null == t ? void 0 : t.loggerProvider) || void 0 === r || r.error("Failed to fetch remote config: ".concat(String(n))), [3, 3];
                                                    case 3:
                                                        return [2]
                                                }
                                            })
                                        })
                                    }).catch(function(e) {
                                        var n;
                                        null === (n = null == t ? void 0 : t.loggerProvider) || void 0 === n || n.error("Failed to create remote config fetch: ".concat(String(e)))
                                    }), r = nS(e, e.cssSelectorAllowlist), i = nS(e, e.actionClickAllowlist), E = (w = {
                                        allObservables: o = h(),
                                        options: e,
                                        amplitude: n,
                                        shouldTrackEvent: r,
                                        evaluateTriggers: _.evaluate.bind(_)
                                    }).amplitude, S = w.allObservables, T = w.options, k = w.shouldTrackEvent, A = w.evaluateTriggers, R = n1((P = S.clickObservable).pipe(tA(function(e, t) {
                                        var n, r = !1;
                                        e.subscribe(tH(t, function(e) {
                                            var i = n;
                                            n = e, r && t.next([i, e]), r = !0
                                        }))
                                    }), nF(function(e) {
                                        var t = (0, I.__read)(e, 2),
                                            n = t[0],
                                            r = t[1],
                                            i = n.event.target !== r.event.target,
                                            o = 20 >= Math.abs(r.event.screenX - n.event.screenX) && 20 >= Math.abs(r.event.screenY - n.event.screenY);
                                        return i && !o
                                    })), P.pipe((x = T.debounceTime, void 0 === O && (O = nJ), tA(function(e, t) {
                                        var n = null,
                                            r = null,
                                            i = null,
                                            o = function() {
                                                if (n) {
                                                    n.unsubscribe(), n = null;
                                                    var e = r;
                                                    r = null, t.next(e)
                                                }
                                            };

                                        function s() {
                                            var e = i + x,
                                                r = O.now();
                                            if (r < e) {
                                                n = this.schedule(void 0, e - r), t.add(n);
                                                return
                                            }
                                            o()
                                        }
                                        e.subscribe(tH(t, function(e) {
                                            r = e, i = O.now(), n || (n = O.schedule(s, x), t.add(n))
                                        }, function() {
                                            o(), t.complete()
                                        }, void 0, function() {
                                            r = n = null
                                        }))
                                    })), tX(function() {
                                        return "timeout"
                                    }))), s = P.pipe((void 0 === C && (C = nJ), N = 0, U = C, void 0 === N && (N = 0), void 0 === L && (L = nJ), D = -1, null != U && (nB(U) ? L = U : D = U), q = new t3(function(e) {
                                        var t = n4(N) ? +N - L.now() : N;
                                        t < 0 && (t = 0);
                                        var n = 0;
                                        return L.schedule(function() {
                                            e.closed || (e.next(n++), 0 <= D ? this.schedule(void 0, D) : e.complete())
                                        }, t)
                                    }), function e(t, n) {
                                        return n ? function(r) {
                                            return function() {
                                                for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                                                return nG(1)(n0(e, nQ(e)))
                                            }(n.pipe(n2(1), tA(function(e, t) {
                                                e.subscribe(tH(t, tj))
                                            })), r.pipe(e(t)))
                                        } : nl(function(e, n) {
                                            return nn(t(e, n)).pipe(n2(1), tX(function() {
                                                return e
                                            }))
                                        })
                                    }(function() {
                                        return q
                                    })), nF(nC), nF(function(e) {
                                        return k("click", e.closestTrackedAncestor)
                                    }), tX(function(e) {
                                        return A(e)
                                    }), tA(function(e, t) {
                                        var n = [];
                                        return e.subscribe(tH(t, function(e) {
                                                return n.push(e)
                                            }, function() {
                                                t.next(n), t.complete()
                                            })), nn(R).subscribe(tH(t, function() {
                                                var e = n;
                                                n = [], t.next(e)
                                            }, tj)),
                                            function() {
                                                n = null
                                            }
                                    })).subscribe(function(e) {
                                        var t, n, r = (e.length, tb);
                                        try {
                                            for (var i = (0, I.__values)(e), o = i.next(); !o.done; o = i.next()) {
                                                var s = o.value;
                                                null == E || E.track(r, s.targetElementProperties)
                                            }
                                        } catch (e) {
                                            t = {
                                                error: e
                                            }
                                        } finally {
                                            try {
                                                o && !o.done && (n = i.return) && n.call(i)
                                            } finally {
                                                if (t) throw t.error
                                            }
                                        }
                                    }), v.push(s), F = (j = {
                                        allObservables: o,
                                        getEventProperties: function() {
                                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                                            return nN.apply(void 0, (0, I.__spreadArray)((0, I.__spreadArray)([], (0, I.__read)(e), !1), [c], !1))
                                        },
                                        amplitude: n,
                                        shouldTrackEvent: r,
                                        evaluateTriggers: _.evaluate.bind(_)
                                    }).amplitude, M = j.allObservables, V = j.getEventProperties, $ = j.shouldTrackEvent, z = j.evaluateTriggers, u = M.changeObservable.pipe(nF(nC), nF(function(e) {
                                        return $("change", e.closestTrackedAncestor)
                                    }), tX(function(e) {
                                        return z(e)
                                    })).subscribe(function(e) {
                                        null == F || F.track("[Amplitude] Element Changed", V("change", e.closestTrackedAncestor))
                                    }), v.push(u), J = (K = {
                                        allObservables: o,
                                        options: e,
                                        getEventProperties: function() {
                                            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                                            return nN.apply(void 0, (0, I.__spreadArray)((0, I.__spreadArray)([], (0, I.__read)(e), !1), [c], !1))
                                        },
                                        amplitude: n,
                                        shouldTrackEvent: r,
                                        shouldTrackActionClick: i
                                    }).amplitude, G = K.allObservables, Y = K.options, B = K.getEventProperties, W = K.shouldTrackEvent, Q = K.shouldTrackActionClick, H = G.clickObservable, Z = G.mutationObservable, X = G.navigateObservable, ee = H.pipe(nF(function(e) {
                                        return !W("click", e.closestTrackedAncestor)
                                    }), tX(function(e) {
                                        var t = nO(e.event.target, Y.actionClickAllowlist);
                                        return e.closestTrackedAncestor = t, null !== e.closestTrackedAncestor && (e.targetElementProperties = B(e.type, e.closestTrackedAncestor)), e
                                    }), nF(nC), nF(function(e) {
                                        return Q("click", e.closestTrackedAncestor)
                                    })), et = [Z], X && et.push(X), en = n1.apply(void 0, (0, I.__spreadArray)([], (0, I.__read)(et), !1)), a = ee.pipe((er = function(e) {
                                        return en.pipe(n2(1), function(e, t) {
                                            var n = n4(e) ? {
                                                    first: e
                                                } : "number" == typeof e ? {
                                                    each: e
                                                } : e,
                                                r = n.first,
                                                i = n.each,
                                                o = n.with,
                                                s = void 0 === o ? n5 : o,
                                                u = n.scheduler,
                                                a = void 0 === u ? nJ : u,
                                                c = n.meta,
                                                l = void 0 === c ? null : c;
                                            if (null == r && null == i) throw TypeError("No timeout provided.");
                                            return tA(function(e, t) {
                                                var n, o, u = null,
                                                    c = 0,
                                                    d = function(e) {
                                                        o = nc(t, a, function() {
                                                            try {
                                                                n.unsubscribe(), nn(s({
                                                                    meta: l,
                                                                    lastValue: u,
                                                                    seen: c
                                                                })).subscribe(t)
                                                            } catch (e) {
                                                                t.error(e)
                                                            }
                                                        }, e)
                                                    };
                                                n = e.subscribe(tH(t, function(e) {
                                                    null == o || o.unsubscribe(), c++, t.next(u = e), i > 0 && d(i)
                                                }, void 0, void 0, function() {
                                                    (null == o ? void 0 : o.closed) || null == o || o.unsubscribe(), u = null
                                                })), c || d(null != r ? "number" == typeof r ? r : +r - a.now() : i)
                                            })
                                        }({
                                            first: 500,
                                            with: function() {
                                                return nY
                                            }
                                        }), tX(function() {
                                            return e
                                        }))
                                    }, tA(function(e, t) {
                                        var n = null,
                                            r = 0,
                                            i = !1,
                                            o = function() {
                                                return i && !n && t.complete()
                                            };
                                        e.subscribe(tH(t, function(e) {
                                            null == n || n.unsubscribe(), nn(er(e, r++)).subscribe(n = tH(t, function(e) {
                                                return t.next(e)
                                            }, function() {
                                                n = null, o()
                                            }))
                                        }, function() {
                                            i = !0, o()
                                        }))
                                    }))).subscribe(function(e) {
                                        null == J || J.track(tb, B("click", e.closestTrackedAncestor))
                                    }), v.push(a), null === (g = null == t ? void 0 : t.loggerProvider) || void 0 === g || g.log("".concat(f, " has been successfully added.")), window.opener && d.enabled && (l = e.cssSelectorAllowlist, p = e.actionClickAllowlist, null === (m = d.messenger) || void 0 === m || m.setup((0, I.__assign)((0, I.__assign)({
                                        logger: null == t ? void 0 : t.loggerProvider
                                    }, (null == t ? void 0 : t.serverZone) && {
                                        endpoint: tT[t.serverZone]
                                    }), {
                                        isElementSelectable: nS(e, (0, I.__spreadArray)((0, I.__spreadArray)([], (0, I.__read)(l), !1), (0, I.__read)(p), !1)),
                                        cssSelectorAllowlist: l,
                                        actionClickAllowlist: p
                                    })))), [2]
                                })
                            })
                        },
                        execute: function(e) {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                return (0, I.__generator)(this, function(t) {
                                    return [2, e]
                                })
                            })
                        },
                        teardown: function() {
                            return (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                var e, t, n, r;
                                return (0, I.__generator)(this, function(i) {
                                    try {
                                        for (t = (e = (0, I.__values)(v)).next(); !t.done; t = e.next()) t.value.unsubscribe()
                                    } catch (e) {
                                        n = {
                                            error: e
                                        }
                                    } finally {
                                        try {
                                            t && !t.done && (r = e.return) && r.call(e)
                                        } finally {
                                            if (n) throw n.error
                                        }
                                    }
                                    return [2]
                                })
                            })
                        }
                    }
                },
                rr = "dclid",
                ri = "fbclid",
                ro = "gbraid",
                rs = "gclid",
                ru = "ko_click_id",
                ra = "li_fat_id",
                rc = "msclkid",
                rl = "rtd_cid",
                rd = "ttclid",
                rf = "twclid",
                rv = "wbraid",
                rh = {
                    utm_campaign: void 0,
                    utm_content: void 0,
                    utm_id: void 0,
                    utm_medium: void 0,
                    utm_source: void 0,
                    utm_term: void 0,
                    referrer: void 0,
                    referring_domain: void 0,
                    dclid: void 0,
                    gbraid: void 0,
                    gclid: void 0,
                    fbclid: void 0,
                    ko_click_id: void 0,
                    li_fat_id: void 0,
                    msclkid: void 0,
                    rtd_cid: void 0,
                    ttclid: void 0,
                    twclid: void 0,
                    wbraid: void 0
                },
                rp = function(e) {
                    var t = e.split(".");
                    return t.length <= 2 ? e : t.slice(t.length - 2, t.length).join(".")
                },
                rg = function(e, t, n, r, i) {
                    void 0 === i && (i = !0), e.referrer;
                    var o = e.referring_domain,
                        s = (0, I.__rest)(e, ["referrer", "referring_domain"]),
                        u = t || {},
                        a = (u.referrer, u.referring_domain),
                        c = (0, I.__rest)(u, ["referrer", "referring_domain"]);
                    if (r_(n.excludeReferrers, e.referring_domain)) return r.debug("This is not a new campaign because ".concat(e.referring_domain, " is in the exclude referrer list.")), !1;
                    if (!i && Object.values(e).every(function(e) {
                            return !e
                        }) && t) return r.debug("This is not a new campaign because this is a direct traffic in the same session."), !1;
                    var l = JSON.stringify(s) !== JSON.stringify(c),
                        d = rp(o || "") !== rp(a || ""),
                        f = !t || l || d;
                    return f ? r.debug("This is a new campaign. An $identify event will be sent.") : r.debug("This is not a new campaign because it's the same as the previous one."), f
                },
                r_ = function(e, t) {
                    return void 0 === e && (e = []), void 0 === t && (t = ""), e.some(function(e) {
                        return e instanceof RegExp ? e.test(t) : e === t
                    })
                },
                ry = function(e) {
                    var t = e;
                    return t ? (t.startsWith(".") && (t = t.substring(1)), [new RegExp("".concat(t.replace(".", "\\."), "$"))]) : []
                },
                rm = function() {
                    function e() {}
                    return e.prototype.parse = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(e) {
                                return [2, (0, I.__assign)((0, I.__assign)((0, I.__assign)((0, I.__assign)({}, rh), this.getUtmParam()), this.getReferrer()), this.getClickIds())]
                            })
                        })
                    }, e.prototype.getUtmParam = function() {
                        var e = A();
                        return {
                            utm_campaign: e.utm_campaign,
                            utm_content: e.utm_content,
                            utm_id: e.utm_id,
                            utm_medium: e.utm_medium,
                            utm_source: e.utm_source,
                            utm_term: e.utm_term
                        }
                    }, e.prototype.getReferrer = function() {
                        var e, t, n = {
                            referrer: void 0,
                            referring_domain: void 0
                        };
                        try {
                            n.referrer = document.referrer || void 0, n.referring_domain = null !== (t = null === (e = n.referrer) || void 0 === e ? void 0 : e.split("/")[2]) && void 0 !== t ? t : void 0
                        } catch (e) {}
                        return n
                    }, e.prototype.getClickIds = function() {
                        var e, t = A();
                        return (e = {})[rr] = t[rr], e[ri] = t[ri], e[ro] = t[ro], e[rs] = t[rs], e[ru] = t[ru], e[ra] = t[ra], e[rc] = t[rc], e[rl] = t[rl], e[rd] = t[rd], e[rf] = t[rf], e[rv] = t[rv], e
                    }, e
                }(),
                rb = function() {
                    function e(e, t) {
                        var n, r, i, o;
                        this.shouldTrackNewCampaign = !1, this.options = (0, I.__assign)({
                            initialEmptyValue: "EMPTY",
                            resetSessionOnNewCampaign: !1,
                            excludeReferrers: ry(null === (n = t.cookieOptions) || void 0 === n ? void 0 : n.domain)
                        }, e), this.storage = t.cookieStorage, this.storageKey = (r = t.apiKey, i = "MKTG", void 0 === o && (o = 10), [R.xp, i, r.substring(0, o)].filter(Boolean).join("_")), this.currentCampaign = rh, this.sessionTimeout = t.sessionTimeout, this.lastEventTime = t.lastEventTime, this.logger = t.loggerProvider, t.loggerProvider.log("Installing web attribution tracking.")
                    }
                    return e.prototype.init = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var e, t;
                            return (0, I.__generator)(this, function(n) {
                                switch (n.label) {
                                    case 0:
                                        return [4, this.fetchCampaign()];
                                    case 1:
                                        if (t = I.__read.apply(void 0, [n.sent(), 2]), this.currentCampaign = t[0], this.previousCampaign = t[1], e = !this.lastEventTime || z(this.sessionTimeout, this.lastEventTime), !rg(this.currentCampaign, this.previousCampaign, this.options, this.logger, e)) return [3, 3];
                                        return this.shouldTrackNewCampaign = !0, [4, this.storage.set(this.storageKey, this.currentCampaign)];
                                    case 2:
                                        n.sent(), n.label = 3;
                                    case 3:
                                        return [2]
                                }
                            })
                        })
                    }, e.prototype.fetchCampaign = function() {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            return (0, I.__generator)(this, function(e) {
                                switch (e.label) {
                                    case 0:
                                        return [4, Promise.all([new rm().parse(), this.storage.get(this.storageKey)])];
                                    case 1:
                                        return [2, e.sent()]
                                }
                            })
                        })
                    }, e.prototype.generateCampaignEvent = function(e) {
                        this.shouldTrackNewCampaign = !1;
                        var t, n, r = (t = this.currentCampaign, n = this.options, G(Object.entries((0, I.__assign)((0, I.__assign)({}, rh), t)).reduce(function(e, t) {
                            var r, i = (0, I.__read)(t, 2),
                                o = i[0],
                                s = i[1];
                            return (e.setOnce("initial_".concat(o), null !== (r = null != s ? s : n.initialEmptyValue) && void 0 !== r ? r : "EMPTY"), s) ? e.set(o, s) : e.unset(o)
                        }, new M.h2)));
                        return e && (r.event_id = e), r
                    }, e.prototype.shouldSetSessionIdOnNewCampaign = function() {
                        return this.shouldTrackNewCampaign && !!this.options.resetSessionOnNewCampaign
                    }, e
                }(),
                rw = function(e) {
                    function t() {
                        return null !== e && e.apply(this, arguments) || this
                    }
                    return (0, I.__extends)(t, e), t.prototype.init = function(e, t, n) {
                        var r, i;
                        return void 0 === e && (e = ""), arguments.length > 2 ? (r = t, i = n) : "string" == typeof t ? (r = t, i = void 0) : (r = null == t ? void 0 : t.userId, i = t), (0, T.S)(this._init((0, I.__assign)((0, I.__assign)({}, i), {
                            userId: r,
                            apiKey: e
                        })))
                    }, t.prototype._init = function(t) {
                        var n, r, i;
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var o, s, u, a, c, l = this;
                            return (0, I.__generator)(this, function(d) {
                                var f, v, h, p, g;
                                switch (d.label) {
                                    case 0:
                                        if (this.initializing) return [2];
                                        return this.initializing = !0, [4, (f = t.apiKey, v = t, h = this, void 0 === v && (v = {}), (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                            var e, t, n, r, i, o, s, u, a, c, l, d, p, g, _, y, m, b, w, E, S, T, k, P, x, O, C, N, U, L, q, j, F, M, V, $, z, K, J, G, Y, B, W;
                                            return (0, I.__generator)(this, function(Q) {
                                                var H, Z, X;
                                                switch (Q.label) {
                                                    case 0:
                                                        if (e = v.identityStorage || eF, w = {}, !(e !== eF)) return [3, 1];
                                                        return n = "", [3, 5];
                                                    case 1:
                                                        if (!(null !== (S = null === (E = v.cookieOptions) || void 0 === E ? void 0 : E.domain) && void 0 !== S)) return [3, 2];
                                                        return r = S, [3, 4];
                                                    case 2:
                                                        return [4, (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                                            var e, t, n, r, i, o;
                                                            return (0, I.__generator)(this, function(s) {
                                                                switch (s.label) {
                                                                    case 0:
                                                                        return [4, new ev().isEnabled()];
                                                                    case 1:
                                                                        if (!s.sent() || "undefined" == typeof location || !location.hostname) return [2, ""];
                                                                        for (e = (null != H ? H : location.hostname).split("."), t = [], n = "AMP_TLDTEST", r = e.length - 2; r >= 0; --r) t.push(e.slice(r).join("."));
                                                                        r = 0, s.label = 2;
                                                                    case 2:
                                                                        if (!(r < t.length)) return [3, 7];
                                                                        return [4, (o = new ev({
                                                                            domain: "." + (i = t[r])
                                                                        })).set(n, 1)];
                                                                    case 3:
                                                                        return s.sent(), [4, o.get(n)];
                                                                    case 4:
                                                                        if (!s.sent()) return [3, 6];
                                                                        return [4, o.remove(n)];
                                                                    case 5:
                                                                        return s.sent(), [2, "." + i];
                                                                    case 6:
                                                                        return r++, [3, 2];
                                                                    case 7:
                                                                        return [2, ""]
                                                                }
                                                            })
                                                        })];
                                                    case 3:
                                                        r = Q.sent(), Q.label = 4;
                                                    case 4:
                                                        n = r, Q.label = 5;
                                                    case 5:
                                                        return t = I.__assign.apply(void 0, [(w.domain = n, w.expiration = 365, w.sameSite = "Lax", w.secure = !1, w.upgrade = !0, w), v.cookieOptions]), [4, (Z = i = eV(v.identityStorage, t), void 0 === (X = null === (k = null === (T = v.cookieOptions) || void 0 === T ? void 0 : T.upgrade) || void 0 === k || k) && (X = !0), (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                                            var e, t, n, r, i, o, s, u, a;
                                                            return (0, I.__generator)(this, function(c) {
                                                                switch (c.label) {
                                                                    case 0:
                                                                        return e = "".concat(R.xp.toLowerCase(), "_").concat(f.substring(0, 6)), [4, Z.getRaw(e)];
                                                                    case 1:
                                                                        if (!(t = c.sent())) return [2, {
                                                                            optOut: !1
                                                                        }];
                                                                        if (!X) return [3, 3];
                                                                        return [4, Z.remove(e)];
                                                                    case 2:
                                                                        c.sent(), c.label = 3;
                                                                    case 3:
                                                                        return r = (n = (0, I.__read)(t.split("."), 6))[0], i = n[1], o = n[2], s = n[3], u = n[4], a = n[5], [2, {
                                                                            deviceId: r,
                                                                            userId: eI(i),
                                                                            sessionId: eS(s),
                                                                            lastEventId: eS(a),
                                                                            lastEventTime: eS(u),
                                                                            optOut: !!o
                                                                        }]
                                                                }
                                                            })
                                                        }))];
                                                    case 6:
                                                        return o = Q.sent(), [4, i.get(ef(f))];
                                                    case 7:
                                                        return s = Q.sent(), u = A(), a = null !== (N = null !== (C = null !== (O = null !== (x = null !== (P = v.deviceId) && void 0 !== P ? P : u.ampDeviceId) && void 0 !== x ? x : u.deviceId) && void 0 !== O ? O : null == s ? void 0 : s.deviceId) && void 0 !== C ? C : o.deviceId) && void 0 !== N ? N : D(), c = null !== (U = null == s ? void 0 : s.lastEventId) && void 0 !== U ? U : o.lastEventId, l = null !== (L = null == s ? void 0 : s.lastEventTime) && void 0 !== L ? L : o.lastEventTime, d = null !== (j = null !== (q = v.optOut) && void 0 !== q ? q : null == s ? void 0 : s.optOut) && void 0 !== j ? j : o.optOut, p = null !== (F = null == s ? void 0 : s.sessionId) && void 0 !== F ? F : o.sessionId, g = null !== (V = null !== (M = v.userId) && void 0 !== M ? M : null == s ? void 0 : s.userId) && void 0 !== V ? V : o.userId, h.previousSessionDeviceId = null !== ($ = null == s ? void 0 : s.deviceId) && void 0 !== $ ? $ : o.deviceId, h.previousSessionUserId = null !== (z = null == s ? void 0 : s.userId) && void 0 !== z ? z : o.userId, _ = {
                                                            ipAddress: null === (J = null === (K = v.trackingOptions) || void 0 === K ? void 0 : K.ipAddress) || void 0 === J || J,
                                                            language: null === (Y = null === (G = v.trackingOptions) || void 0 === G ? void 0 : G.language) || void 0 === Y || Y,
                                                            platform: null === (W = null === (B = v.trackingOptions) || void 0 === B ? void 0 : B.platform) || void 0 === W || W
                                                        }, y = null == s ? void 0 : s.pageCounter, m = null == s ? void 0 : s.debugLogsEnabled, void 0 !== v.autocapture && (v.defaultTracking = v.autocapture), [4, (b = new eM(f, v.appVersion, i, t, v.defaultTracking, v.autocapture, a, v.flushIntervalMillis, v.flushMaxRetries, v.flushQueueSize, e, v.ingestionMetadata, v.instanceName, c, l, v.loggerProvider, v.logLevel, v.minIdLength, v.offline, d, v.partnerId, v.plan, v.serverUrl, v.serverZone, p, v.sessionTimeout, v.storageProvider, _, v.transport, v.useBatch, v.fetchRemoteConfig, g, y, m)).storageProvider.isEnabled()];
                                                    case 8:
                                                        return Q.sent() || (b.loggerProvider.warn("Storage provider ".concat(b.storageProvider.constructor.name, " is not enabled. Falling back to MemoryStorage.")), b.storageProvider = new ec), [2, b]
                                                }
                                            })
                                        }))];
                                    case 1:
                                        if (o = d.sent(), !t.fetchRemoteConfig) return [3, 4];
                                        return [4, (p = o, (0, I.__awaiter)(void 0, void 0, void 0, function() {
                                            var e;
                                            return (0, I.__generator)(this, function(t) {
                                                switch (t.label) {
                                                    case 0:
                                                        return [4, (e = new td(p)).initialize()];
                                                    case 1:
                                                        return t.sent(), [2, e]
                                                }
                                            })
                                        }))];
                                    case 2:
                                        return [4, d.sent().generateJoinedConfig()];
                                    case 3:
                                        o = d.sent(), d.label = 4;
                                    case 4:
                                        return [4, e.prototype._init.call(this, o)];
                                    case 5:
                                        if (d.sent(), this.logBrowserOptions(o), !H(this.config.defaultTracking)) return [3, 7];
                                        return s = H((g = this.config).defaultTracking) && g.defaultTracking && "object" == typeof g.defaultTracking && g.defaultTracking.attribution && "object" == typeof g.defaultTracking.attribution ? (0, I.__assign)({}, g.defaultTracking.attribution) : {}, this.webAttribution = new rb(s, this.config), [4, this.webAttribution.init()];
                                    case 6:
                                        d.sent(), d.label = 7;
                                    case 7:
                                        if (a = Number.isNaN(Number((u = A()).ampSessionId)) ? void 0 : Number(u.ampSessionId), this.setSessionId(null !== (i = null !== (r = null !== (n = t.sessionId) && void 0 !== n ? n : a) && void 0 !== r ? r : this.config.sessionId) && void 0 !== i ? i : Date.now()), (c = (0, x.bM)(t.instanceName)).identityStore.setIdentity({
                                                userId: this.config.userId,
                                                deviceId: this.config.deviceId
                                            }), !(null !== this.config.offline)) return [3, 9];
                                        return [4, this.add(ts()).promise];
                                    case 8:
                                        d.sent(), d.label = 9;
                                    case 9:
                                        return [4, this.add(new j).promise];
                                    case 10:
                                        return d.sent(), [4, this.add(new ea).promise];
                                    case 11:
                                        return d.sent(), [4, this.add(new F).promise];
                                    case 12:
                                        if (d.sent(), to(this.config), !Q(this.config.defaultTracking, "fileDownloads")) return [3, 14];
                                        return this.config.loggerProvider.debug("Adding file download tracking plugin"), [4, this.add(tr()).promise];
                                    case 13:
                                        d.sent(), d.label = 14;
                                    case 14:
                                        if (!Q(this.config.defaultTracking, "formInteractions")) return [3, 16];
                                        return this.config.loggerProvider.debug("Adding form interaction plugin"), [4, this.add(te()).promise];
                                    case 15:
                                        d.sent(), d.label = 16;
                                    case 16:
                                        if (!Z(this.config.defaultTracking)) return [3, 18];
                                        return this.config.loggerProvider.debug("Adding page view tracking plugin"), [4, this.add(e6(en(this.config))).promise];
                                    case 17:
                                        d.sent(), d.label = 18;
                                    case 18:
                                        if (!ee(this.config.autocapture)) return [3, 20];
                                        return this.config.loggerProvider.debug("Adding user interactions plugin (autocapture plugin)"), [4, this.add(rn(et(this.config))).promise];
                                    case 19:
                                        d.sent(), d.label = 20;
                                    case 20:
                                        return this.initializing = !1, [4, this.runQueuedFunctions("dispatchQ")];
                                    case 21:
                                        return d.sent(), c.eventBridge.setEventReceiver(function(e) {
                                            l.track(e.eventType, e.eventProperties)
                                        }), [2]
                                }
                            })
                        })
                    }, t.prototype.getUserId = function() {
                        var e;
                        return null === (e = this.config) || void 0 === e ? void 0 : e.userId
                    }, t.prototype.setUserId = function(e) {
                        if (!this.config) {
                            this.q.push(this.setUserId.bind(this, e));
                            return
                        }
                        this.config.loggerProvider.debug("function setUserId: ", e), (e !== this.config.userId || void 0 === e) && (this.config.userId = e, this.timeline.onIdentityChanged({
                            userId: e
                        }), (0, x.x)(e, this.config.instanceName))
                    }, t.prototype.getDeviceId = function() {
                        var e;
                        return null === (e = this.config) || void 0 === e ? void 0 : e.deviceId
                    }, t.prototype.setDeviceId = function(e) {
                        if (!this.config) {
                            this.q.push(this.setDeviceId.bind(this, e));
                            return
                        }
                        this.config.loggerProvider.debug("function setDeviceId: ", e), e !== this.config.deviceId && (this.config.deviceId = e, this.timeline.onIdentityChanged({
                            deviceId: e
                        }), (0, x.Sb)(e, this.config.instanceName))
                    }, t.prototype.reset = function() {
                        this.setDeviceId(D()), this.setUserId(void 0)
                    }, t.prototype.getSessionId = function() {
                        var e;
                        return null === (e = this.config) || void 0 === e ? void 0 : e.sessionId
                    }, t.prototype.setSessionId = function(e) {
                        var t, n = [];
                        if (!this.config) return this.q.push(this.setSessionId.bind(this, e)), (0, T.S)(Promise.resolve());
                        if (e === this.config.sessionId) return (0, T.S)(Promise.resolve());
                        this.config.loggerProvider.debug("function setSessionId: ", e);
                        var r = this.getSessionId();
                        r !== e && this.timeline.onSessionIdChanged(e);
                        var i = this.config.lastEventTime,
                            o = null !== (t = this.config.lastEventId) && void 0 !== t ? t : -1;
                        this.config.sessionId = e, this.config.lastEventTime = void 0, this.config.pageCounter = 0, X(this.config.defaultTracking) && (r && i && n.push(this.track(eO, void 0, {
                            device_id: this.previousSessionDeviceId,
                            event_id: ++o,
                            session_id: r,
                            time: i + 1,
                            user_id: this.previousSessionUserId
                        }).promise), this.config.lastEventTime = this.config.sessionId);
                        var s = this.trackCampaignEventIfNeeded(++o, n);
                        return X(this.config.defaultTracking) && n.push(this.track(ex, void 0, {
                            event_id: s ? ++o : o,
                            session_id: this.config.sessionId,
                            time: this.config.lastEventTime
                        }).promise), this.previousSessionDeviceId = this.config.deviceId, this.previousSessionUserId = this.config.userId, (0, T.S)(Promise.all(n))
                    }, t.prototype.extendSession = function() {
                        if (!this.config) {
                            this.q.push(this.extendSession.bind(this));
                            return
                        }
                        this.config.lastEventTime = Date.now()
                    }, t.prototype.setTransport = function(e) {
                        if (!this.config) {
                            this.q.push(this.setTransport.bind(this, e));
                            return
                        }
                        this.config.transportProvider = e$(e)
                    }, t.prototype.identify = function(t, n) {
                        if (eo(t)) {
                            var r = t._q;
                            t._q = [], t = ei(new M.h2, r)
                        }
                        return (null == n ? void 0 : n.user_id) && this.setUserId(n.user_id), (null == n ? void 0 : n.device_id) && this.setDeviceId(n.device_id), e.prototype.identify.call(this, t, n)
                    }, t.prototype.groupIdentify = function(t, n, r, i) {
                        if (eo(r)) {
                            var o = r._q;
                            r._q = [], r = ei(new M.h2, o)
                        }
                        return e.prototype.groupIdentify.call(this, t, n, r, i)
                    }, t.prototype.revenue = function(t, n) {
                        if (eo(t)) {
                            var r = t._q;
                            t._q = [], t = ei(new $, r)
                        }
                        return e.prototype.revenue.call(this, t, n)
                    }, t.prototype.trackCampaignEventIfNeeded = function(e, t) {
                        if (!this.webAttribution || !this.webAttribution.shouldTrackNewCampaign) return !1;
                        var n = this.webAttribution.generateCampaignEvent(e);
                        return t ? t.push(this.track(n).promise) : this.track(n), this.config.loggerProvider.log("Tracking attribution."), !0
                    }, t.prototype.process = function(t) {
                        return (0, I.__awaiter)(this, void 0, void 0, function() {
                            var n, r, i;
                            return (0, I.__generator)(this, function(o) {
                                return n = Date.now(), r = z(this.config.sessionTimeout, this.config.lastEventTime), i = this.webAttribution && this.webAttribution.shouldSetSessionIdOnNewCampaign(), t.event_type === ex || t.event_type === eO || t.session_id && t.session_id !== this.getSessionId() || (r || i ? (this.setSessionId(n), i && this.config.loggerProvider.log("Created a new session for new campaign.")) : r || this.trackCampaignEventIfNeeded()), [2, e.prototype.process.call(this, t)]
                            })
                        })
                    }, t.prototype.logBrowserOptions = function(e) {
                        try {
                            var t = (0, I.__assign)((0, I.__assign)({}, e), {
                                apiKey: e.apiKey.substring(0, 10) + "********"
                            });
                            this.config.loggerProvider.debug("Initialized Amplitude with BrowserConfig:", JSON.stringify(t))
                        } catch (e) {
                            this.config.loggerProvider.error("Error logging browser config", e)
                        }
                    }, t
                }(W),
                rE = function() {
                    var e = new rw;
                    return {
                        init: (0, S.w_)(e.init.bind(e), "init", (0, S.yh)(e), (0, S.zn)(e, ["config"])),
                        add: (0, S.w_)(e.add.bind(e), "add", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.plugins"])),
                        remove: (0, S.w_)(e.remove.bind(e), "remove", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.plugins"])),
                        track: (0, S.w_)(e.track.bind(e), "track", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        logEvent: (0, S.w_)(e.logEvent.bind(e), "logEvent", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        identify: (0, S.w_)(e.identify.bind(e), "identify", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        groupIdentify: (0, S.w_)(e.groupIdentify.bind(e), "groupIdentify", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        setGroup: (0, S.w_)(e.setGroup.bind(e), "setGroup", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        revenue: (0, S.w_)(e.revenue.bind(e), "revenue", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        flush: (0, S.w_)(e.flush.bind(e), "flush", (0, S.yh)(e), (0, S.zn)(e, ["config.apiKey", "timeline.queue.length"])),
                        getUserId: (0, S.w_)(e.getUserId.bind(e), "getUserId", (0, S.yh)(e), (0, S.zn)(e, ["config", "config.userId"])),
                        setUserId: (0, S.w_)(e.setUserId.bind(e), "setUserId", (0, S.yh)(e), (0, S.zn)(e, ["config", "config.userId"])),
                        getDeviceId: (0, S.w_)(e.getDeviceId.bind(e), "getDeviceId", (0, S.yh)(e), (0, S.zn)(e, ["config", "config.deviceId"])),
                        setDeviceId: (0, S.w_)(e.setDeviceId.bind(e), "setDeviceId", (0, S.yh)(e), (0, S.zn)(e, ["config", "config.deviceId"])),
                        reset: (0, S.w_)(e.reset.bind(e), "reset", (0, S.yh)(e), (0, S.zn)(e, ["config", "config.userId", "config.deviceId"])),
                        getSessionId: (0, S.w_)(e.getSessionId.bind(e), "getSessionId", (0, S.yh)(e), (0, S.zn)(e, ["config"])),
                        setSessionId: (0, S.w_)(e.setSessionId.bind(e), "setSessionId", (0, S.yh)(e), (0, S.zn)(e, ["config"])),
                        extendSession: (0, S.w_)(e.extendSession.bind(e), "extendSession", (0, S.yh)(e), (0, S.zn)(e, ["config"])),
                        setOptOut: (0, S.w_)(e.setOptOut.bind(e), "setOptOut", (0, S.yh)(e), (0, S.zn)(e, ["config"])),
                        setTransport: (0, S.w_)(e.setTransport.bind(e), "setTransport", (0, S.yh)(e), (0, S.zn)(e, ["config"]))
                    }
                },
                rS = rE(),
                rI = n(41724),
                rT = rS.add,
                rk = rS.extendSession,
                rA = rS.flush,
                rP = rS.getDeviceId,
                rx = rS.getSessionId,
                rO = rS.getUserId,
                rR = rS.groupIdentify,
                rC = rS.identify,
                rN = rS.init,
                rU = rS.logEvent,
                rL = rS.remove,
                rD = rS.reset,
                rq = rS.revenue,
                rj = rS.setDeviceId,
                rF = rS.setGroup,
                rM = rS.setOptOut,
                rV = rS.setSessionId,
                r$ = rS.setTransport,
                rz = rS.setUserId,
                rK = rS.track;
            (f = E || (E = {})).IdentifyOperation = K.h, f.SpecialEventType = K.J, f.RevenueProperty = v, f.LogLevel = ed.i, f.ServerZone = rI.J, f.OfflineDisabled = null, f.DEFAULT_CSS_SELECTOR_ALLOWLIST = tf, f.DEFAULT_DATA_ATTRIBUTE_PREFIX = tv, f.DEFAULT_ACTION_CLICK_ALLOWLIST = th
        },
        65308: function(e, t, n) {
            n.d(t, {
                bM: function() {
                    return h
                },
                Sb: function() {
                    return g
                },
                x: function() {
                    return p
                }
            });
            var r = function() {
                    function e() {}
                    return e.prototype.getApplicationContext = function() {
                        return {
                            versionName: this.versionName,
                            language: i(),
                            platform: "Web",
                            os: void 0,
                            deviceModel: void 0
                        }
                    }, e
                }(),
                i = function() {
                    return "undefined" != typeof navigator && (navigator.languages && navigator.languages[0] || navigator.language) || ""
                },
                o = function() {
                    function e() {
                        this.queue = []
                    }
                    return e.prototype.logEvent = function(e) {
                        this.receiver ? this.receiver(e) : this.queue.length < 512 && this.queue.push(e)
                    }, e.prototype.setEventReceiver = function(e) {
                        this.receiver = e, this.queue.length > 0 && (this.queue.forEach(function(t) {
                            e(t)
                        }), this.queue = [])
                    }, e
                }(),
                s = function() {
                    return (s = Object.assign || function(e) {
                        for (var t, n = 1, r = arguments.length; n < r; n++)
                            for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                        return e
                    }).apply(this, arguments)
                };

            function u(e) {
                var t = "function" == typeof Symbol && Symbol.iterator,
                    n = t && e[t],
                    r = 0;
                if (n) return n.call(e);
                if (e && "number" == typeof e.length) return {
                    next: function() {
                        return e && r >= e.length && (e = void 0), {
                            value: e && e[r++],
                            done: !e
                        }
                    }
                };
                throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
            }

            function a(e, t) {
                var n = "function" == typeof Symbol && e[Symbol.iterator];
                if (!n) return e;
                var r, i, o = n.call(e),
                    s = [];
                try {
                    for (;
                        (void 0 === t || t-- > 0) && !(r = o.next()).done;) s.push(r.value)
                } catch (e) {
                    i = {
                        error: e
                    }
                } finally {
                    try {
                        r && !r.done && (n = o.return) && n.call(o)
                    } finally {
                        if (i) throw i.error
                    }
                }
                return s
            }
            "function" == typeof SuppressedError && SuppressedError;
            var c = function(e, t) {
                var n, r, i = typeof e;
                if (i !== typeof t) return !1;
                try {
                    for (var o = u(["string", "number", "boolean", "undefined"]), s = o.next(); !s.done; s = o.next())
                        if (s.value === i) return e === t
                } catch (e) {
                    n = {
                        error: e
                    }
                } finally {
                    try {
                        s && !s.done && (r = o.return) && r.call(o)
                    } finally {
                        if (n) throw n.error
                    }
                }
                if (null == e && null == t) return !0;
                if (null == e || null == t || e.length !== t.length) return !1;
                var a = Array.isArray(e),
                    l = Array.isArray(t);
                if (a !== l) return !1;
                if (a && l) {
                    for (var d = 0; d < e.length; d++)
                        if (!c(e[d], t[d])) return !1
                } else {
                    if (!c(Object.keys(e).sort(), Object.keys(t).sort())) return !1;
                    var f = !0;
                    return Object.keys(e).forEach(function(n) {
                        c(e[n], t[n]) || (f = !1)
                    }), f
                }
                return !0
            };
            Object.entries || (Object.entries = function(e) {
                for (var t = Object.keys(e), n = t.length, r = Array(n); n--;) r[n] = [t[n], e[t[n]]];
                return r
            });
            var l = function() {
                    function e() {
                        this.identity = {
                            userProperties: {}
                        }, this.listeners = new Set
                    }
                    return e.prototype.editIdentity = function() {
                        var e = this,
                            t = s({}, this.identity.userProperties),
                            n = s(s({}, this.identity), {
                                userProperties: t
                            });
                        return {
                            setUserId: function(e) {
                                return n.userId = e, this
                            },
                            setDeviceId: function(e) {
                                return n.deviceId = e, this
                            },
                            setUserProperties: function(e) {
                                return n.userProperties = e, this
                            },
                            setOptOut: function(e) {
                                return n.optOut = e, this
                            },
                            updateUserProperties: function(e) {
                                var t, r, i, o, s, c, l = n.userProperties || {};
                                try {
                                    for (var d = u(Object.entries(e)), f = d.next(); !f.done; f = d.next()) {
                                        var v = a(f.value, 2),
                                            h = v[0],
                                            p = v[1];
                                        switch (h) {
                                            case "$set":
                                                try {
                                                    for (var g = (i = void 0, u(Object.entries(p))), _ = g.next(); !_.done; _ = g.next()) {
                                                        var y = a(_.value, 2),
                                                            m = y[0],
                                                            b = y[1];
                                                        l[m] = b
                                                    }
                                                } catch (e) {
                                                    i = {
                                                        error: e
                                                    }
                                                } finally {
                                                    try {
                                                        _ && !_.done && (o = g.return) && o.call(g)
                                                    } finally {
                                                        if (i) throw i.error
                                                    }
                                                }
                                                break;
                                            case "$unset":
                                                try {
                                                    for (var w = (s = void 0, u(Object.keys(p))), E = w.next(); !E.done; E = w.next()) {
                                                        var m = E.value;
                                                        delete l[m]
                                                    }
                                                } catch (e) {
                                                    s = {
                                                        error: e
                                                    }
                                                } finally {
                                                    try {
                                                        E && !E.done && (c = w.return) && c.call(w)
                                                    } finally {
                                                        if (s) throw s.error
                                                    }
                                                }
                                                break;
                                            case "$clearAll":
                                                l = {}
                                        }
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
                                return n.userProperties = l, this
                            },
                            commit: function() {
                                return e.setIdentity(n), this
                            }
                        }
                    }, e.prototype.getIdentity = function() {
                        return s({}, this.identity)
                    }, e.prototype.setIdentity = function(e) {
                        var t = s({}, this.identity);
                        this.identity = s({}, e), c(t, this.identity) || this.listeners.forEach(function(t) {
                            t(e)
                        })
                    }, e.prototype.addIdentityListener = function(e) {
                        this.listeners.add(e)
                    }, e.prototype.removeIdentityListener = function(e) {
                        this.listeners.delete(e)
                    }, e
                }(),
                d = "undefined" != typeof globalThis ? globalThis : void 0 !== n.g ? n.g : self,
                f = function() {
                    function e() {
                        this.identityStore = new l, this.eventBridge = new o, this.applicationContextProvider = new r
                    }
                    return e.getInstance = function(t) {
                        return d.analyticsConnectorInstances || (d.analyticsConnectorInstances = {}), d.analyticsConnectorInstances[t] || (d.analyticsConnectorInstances[t] = new e), d.analyticsConnectorInstances[t]
                    }, e
                }(),
                v = n(519),
                h = function(e) {
                    return void 0 === e && (e = v.JE), f.getInstance(e)
                },
                p = function(e, t) {
                    h(t).identityStore.editIdentity().setUserId(e).commit()
                },
                g = function(e, t) {
                    h(t).identityStore.editIdentity().setDeviceId(e).commit()
                }
        },
        50797: function(e, t, n) {
            n.d(t, {
                De: function() {
                    return u
                },
                Dg: function() {
                    return c
                },
                RG: function() {
                    return a
                }
            });
            var r = n(519),
                i = n(531),
                o = n(25205),
                s = function() {
                    return {
                        flushMaxRetries: 12,
                        flushQueueSize: 200,
                        flushIntervalMillis: 1e4,
                        instanceName: r.JE,
                        logLevel: o.i.Warn,
                        loggerProvider: new i.Y,
                        offline: !1,
                        optOut: !1,
                        serverUrl: r.EG,
                        serverZone: "US",
                        useBatch: !1
                    }
                },
                u = function() {
                    function e(e) {
                        this._optOut = !1;
                        var t, n, r, i, o = s();
                        this.apiKey = e.apiKey, this.flushIntervalMillis = null !== (t = e.flushIntervalMillis) && void 0 !== t ? t : o.flushIntervalMillis, this.flushMaxRetries = e.flushMaxRetries || o.flushMaxRetries, this.flushQueueSize = e.flushQueueSize || o.flushQueueSize, this.instanceName = e.instanceName || o.instanceName, this.loggerProvider = e.loggerProvider || o.loggerProvider, this.logLevel = null !== (n = e.logLevel) && void 0 !== n ? n : o.logLevel, this.minIdLength = e.minIdLength, this.plan = e.plan, this.ingestionMetadata = e.ingestionMetadata, this.offline = void 0 !== e.offline ? e.offline : o.offline, this.optOut = null !== (r = e.optOut) && void 0 !== r ? r : o.optOut, this.serverUrl = e.serverUrl, this.serverZone = e.serverZone || o.serverZone, this.storageProvider = e.storageProvider, this.transportProvider = e.transportProvider, this.useBatch = null !== (i = e.useBatch) && void 0 !== i ? i : o.useBatch, this.loggerProvider.enable(this.logLevel);
                        var u = a(e.serverUrl, e.serverZone, e.useBatch);
                        this.serverZone = u.serverZone, this.serverUrl = u.serverUrl
                    }
                    return Object.defineProperty(e.prototype, "optOut", {
                        get: function() {
                            return this._optOut
                        },
                        set: function(e) {
                            this._optOut = e
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e
                }(),
                a = function(e, t, n) {
                    if (void 0 === e && (e = ""), void 0 === t && (t = s().serverZone), void 0 === n && (n = s().useBatch), e) return {
                        serverUrl: e,
                        serverZone: void 0
                    };
                    var i, o = ["US", "EU"].includes(t) ? t : s().serverZone;
                    return {
                        serverZone: o,
                        serverUrl: (i = n, "EU" === o ? i ? r.RE : r.y_ : i ? r.h8 : r.EG)
                    }
                },
                c = function() {
                    function e() {
                        this.sdk = {
                            metrics: {
                                histogram: {}
                            }
                        }
                    }
                    return e.prototype.recordHistogram = function(e, t) {
                        this.sdk.metrics.histogram[e] = t
                    }, e
                }()
        },
        11431: function(e, t, n) {
            n.d(t, {
                l: function() {
                    return r
                }
            });
            var r = function() {
                var e = "ampIntegrationContext";
                return "undefined" != typeof globalThis && void 0 !== globalThis[e] ? globalThis[e] : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof self ? self : void 0 !== n.g ? n.g : void 0
            }
        },
        24898: function(e, t, n) {
            n.d(t, {
                h2: function() {
                    return a
                },
                rk: function() {
                    return c
                }
            });
            var r, i, o = n(25825),
                s = n(519),
                u = n(42915),
                a = function() {
                    function e() {
                        this._propertySet = new Set, this._properties = {}
                    }
                    return e.prototype.getUserProperties = function() {
                        return (0, o.__assign)({}, this._properties)
                    }, e.prototype.set = function(e, t) {
                        return this._safeSet(i.SET, e, t), this
                    }, e.prototype.setOnce = function(e, t) {
                        return this._safeSet(i.SET_ONCE, e, t), this
                    }, e.prototype.append = function(e, t) {
                        return this._safeSet(i.APPEND, e, t), this
                    }, e.prototype.prepend = function(e, t) {
                        return this._safeSet(i.PREPEND, e, t), this
                    }, e.prototype.postInsert = function(e, t) {
                        return this._safeSet(i.POSTINSERT, e, t), this
                    }, e.prototype.preInsert = function(e, t) {
                        return this._safeSet(i.PREINSERT, e, t), this
                    }, e.prototype.remove = function(e, t) {
                        return this._safeSet(i.REMOVE, e, t), this
                    }, e.prototype.add = function(e, t) {
                        return this._safeSet(i.ADD, e, t), this
                    }, e.prototype.unset = function(e) {
                        return this._safeSet(i.UNSET, e, s.q$), this
                    }, e.prototype.clearAll = function() {
                        return this._properties = {}, this._properties[i.CLEAR_ALL] = s.q$, this
                    }, e.prototype._safeSet = function(e, t, n) {
                        if (this._validate(e, t, n)) {
                            var r = this._properties[e];
                            return void 0 === r && (r = {}, this._properties[e] = r), r[t] = n, this._propertySet.add(t), !0
                        }
                        return !1
                    }, e.prototype._validate = function(e, t, n) {
                        return !(void 0 !== this._properties[i.CLEAR_ALL] || this._propertySet.has(t)) && (e === i.ADD ? "number" == typeof n : e === i.UNSET || e === i.REMOVE || (0, u.T)(t, n))
                    }, e
                }();
            (r = i || (i = {})).SET = "$set", r.SET_ONCE = "$setOnce", r.ADD = "$add", r.APPEND = "$append", r.PREPEND = "$prepend", r.REMOVE = "$remove", r.PREINSERT = "$preInsert", r.POSTINSERT = "$postInsert", r.UNSET = "$unset", r.CLEAR_ALL = "$clearAll";
            var c = [i.CLEAR_ALL, i.UNSET, i.SET, i.SET_ONCE, i.ADD, i.APPEND, i.PREPEND, i.PREINSERT, i.POSTINSERT, i.REMOVE]
        },
        531: function(e, t, n) {
            n.d(t, {
                Y: function() {
                    return o
                }
            });
            var r = n(25205),
                i = "Amplitude Logger ",
                o = function() {
                    function e() {
                        this.logLevel = r.i.None
                    }
                    return e.prototype.disable = function() {
                        this.logLevel = r.i.None
                    }, e.prototype.enable = function(e) {
                        void 0 === e && (e = r.i.Warn), this.logLevel = e
                    }, e.prototype.log = function() {
                        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                        this.logLevel < r.i.Verbose || console.log("".concat(i, "[Log]: ").concat(e.join(" ")))
                    }, e.prototype.warn = function() {
                        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                        this.logLevel < r.i.Warn || console.warn("".concat(i, "[Warn]: ").concat(e.join(" ")))
                    }, e.prototype.error = function() {
                        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                        this.logLevel < r.i.Error || console.error("".concat(i, "[Error]: ").concat(e.join(" ")))
                    }, e.prototype.debug = function() {
                        for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                        this.logLevel < r.i.Debug || console.log("".concat(i, "[Debug]: ").concat(e.join(" ")))
                    }, e
                }()
        },
        17358: function(e, t, n) {
            n.d(t, {
                d: function() {
                    return i
                }
            });
            var r = n(31),
                i = function() {
                    function e() {}
                    return e.prototype.send = function(e, t) {
                        return Promise.resolve(null)
                    }, e.prototype.buildResponse = function(e) {
                        if ("object" != typeof e) return null;
                        var t, n, i, o, s, u, a, c, l, d, f, v, h, p, g, _, y, m, b, w, E, S, I = e.code || 0,
                            T = this.buildStatus(I);
                        switch (T) {
                            case r.q.Success:
                                return {
                                    status: T,
                                    statusCode: I,
                                    body: {
                                        eventsIngested: null !== (t = e.events_ingested) && void 0 !== t ? t : 0,
                                        payloadSizeBytes: null !== (n = e.payload_size_bytes) && void 0 !== n ? n : 0,
                                        serverUploadTime: null !== (i = e.server_upload_time) && void 0 !== i ? i : 0
                                    }
                                };
                            case r.q.Invalid:
                                return {
                                    status: T,
                                    statusCode: I,
                                    body: {
                                        error: null !== (o = e.error) && void 0 !== o ? o : "",
                                        missingField: null !== (s = e.missing_field) && void 0 !== s ? s : "",
                                        eventsWithInvalidFields: null !== (u = e.events_with_invalid_fields) && void 0 !== u ? u : {},
                                        eventsWithMissingFields: null !== (a = e.events_with_missing_fields) && void 0 !== a ? a : {},
                                        eventsWithInvalidIdLengths: null !== (c = e.events_with_invalid_id_lengths) && void 0 !== c ? c : {},
                                        epsThreshold: null !== (l = e.eps_threshold) && void 0 !== l ? l : 0,
                                        exceededDailyQuotaDevices: null !== (d = e.exceeded_daily_quota_devices) && void 0 !== d ? d : {},
                                        silencedDevices: null !== (f = e.silenced_devices) && void 0 !== f ? f : [],
                                        silencedEvents: null !== (v = e.silenced_events) && void 0 !== v ? v : [],
                                        throttledDevices: null !== (h = e.throttled_devices) && void 0 !== h ? h : {},
                                        throttledEvents: null !== (p = e.throttled_events) && void 0 !== p ? p : []
                                    }
                                };
                            case r.q.PayloadTooLarge:
                                return {
                                    status: T,
                                    statusCode: I,
                                    body: {
                                        error: null !== (g = e.error) && void 0 !== g ? g : ""
                                    }
                                };
                            case r.q.RateLimit:
                                return {
                                    status: T,
                                    statusCode: I,
                                    body: {
                                        error: null !== (_ = e.error) && void 0 !== _ ? _ : "",
                                        epsThreshold: null !== (y = e.eps_threshold) && void 0 !== y ? y : 0,
                                        throttledDevices: null !== (m = e.throttled_devices) && void 0 !== m ? m : {},
                                        throttledUsers: null !== (b = e.throttled_users) && void 0 !== b ? b : {},
                                        exceededDailyQuotaDevices: null !== (w = e.exceeded_daily_quota_devices) && void 0 !== w ? w : {},
                                        exceededDailyQuotaUsers: null !== (E = e.exceeded_daily_quota_users) && void 0 !== E ? E : {},
                                        throttledEvents: null !== (S = e.throttled_events) && void 0 !== S ? S : []
                                    }
                                };
                            case r.q.Timeout:
                            default:
                                return {
                                    status: T,
                                    statusCode: I
                                }
                        }
                    }, e.prototype.buildStatus = function(e) {
                        return e >= 200 && e < 300 ? r.q.Success : 429 === e ? r.q.RateLimit : 413 === e ? r.q.PayloadTooLarge : 408 === e ? r.q.Timeout : e >= 400 && e < 500 ? r.q.Invalid : e >= 500 ? r.q.Failed : r.q.Unknown
                    }, e
                }()
        },
        86841: function(e, t, n) {
            n.d(t, {
                V: function() {
                    return i
                }
            });
            var r = n(25825),
                i = function(e) {
                    function t() {
                        return null !== e && e.apply(this, arguments) || this
                    }
                    return (0, r.__extends)(t, e), t.prototype.send = function(e, t) {
                        return (0, r.__awaiter)(this, void 0, void 0, function() {
                            var n, i;
                            return (0, r.__generator)(this, function(r) {
                                switch (r.label) {
                                    case 0:
                                        if ("undefined" == typeof fetch) throw Error("FetchTransport is not supported");
                                        return [4, fetch(e, {
                                            headers: {
                                                "Content-Type": "application/json",
                                                Accept: "*/*"
                                            },
                                            body: JSON.stringify(t),
                                            method: "POST"
                                        })];
                                    case 1:
                                        return [4, (n = r.sent()).text()];
                                    case 2:
                                        i = r.sent();
                                        try {
                                            return [2, this.buildResponse(JSON.parse(i))]
                                        } catch (e) {
                                            return [2, this.buildResponse({
                                                code: n.status
                                            })]
                                        }
                                        return [2]
                                }
                            })
                        })
                    }, t
                }(n(17358).d)
        },
        519: function(e, t, n) {
            n.d(t, {
                EG: function() {
                    return u
                },
                JE: function() {
                    return s
                },
                RE: function() {
                    return l
                },
                f1: function() {
                    return o
                },
                h8: function() {
                    return c
                },
                q$: function() {
                    return r
                },
                xp: function() {
                    return i
                },
                y_: function() {
                    return a
                }
            });
            var r = "-",
                i = "AMP",
                o = "".concat(i, "_unsent"),
                s = "$default_instance",
                u = "https://api2.amplitude.com/2/httpapi",
                a = "https://api.eu.amplitude.com/2/httpapi",
                c = "https://api2.amplitude.com/batch",
                l = "https://api.eu.amplitude.com/batch"
        },
        92034: function(e, t, n) {
            var r, i, o, s;
            n.d(t, {
                J: function() {
                    return i
                },
                h: function() {
                    return r
                }
            }), (o = r || (r = {})).SET = "$set", o.SET_ONCE = "$setOnce", o.ADD = "$add", o.APPEND = "$append", o.PREPEND = "$prepend", o.REMOVE = "$remove", o.PREINSERT = "$preInsert", o.POSTINSERT = "$postInsert", o.UNSET = "$unset", o.CLEAR_ALL = "$clearAll", (s = i || (i = {})).IDENTIFY = "$identify", s.GROUP_IDENTIFY = "$groupidentify", s.REVENUE = "revenue_amount"
        },
        25205: function(e, t, n) {
            var r, i;
            n.d(t, {
                i: function() {
                    return r
                }
            }), (i = r || (r = {}))[i.None = 0] = "None", i[i.Error = 1] = "Error", i[i.Warn = 2] = "Warn", i[i.Verbose = 3] = "Verbose", i[i.Debug = 4] = "Debug"
        },
        41724: function(e, t, n) {
            var r, i;
            n.d(t, {
                J: function() {
                    return r
                }
            }), (i = r || (r = {})).US = "US", i.EU = "EU", i.STAGING = "STAGING"
        },
        31: function(e, t, n) {
            var r, i;
            n.d(t, {
                q: function() {
                    return r
                }
            }), (i = r || (r = {})).Unknown = "unknown", i.Skipped = "skipped", i.Success = "success", i.RateLimit = "rate_limit", i.PayloadTooLarge = "payload_too_large", i.Invalid = "invalid", i.Failed = "failed", i.Timeout = "Timeout", i.SystemError = "SystemError"
        },
        86166: function(e, t, n) {
            n.d(t, {
                w_: function() {
                    return a
                },
                yh: function() {
                    return o
                },
                zn: function() {
                    return u
                }
            });
            var r = n(25825),
                i = n(25205),
                o = function(e) {
                    return function() {
                        var t = (0, r.__assign)({}, e.config);
                        return {
                            logger: t.loggerProvider,
                            logLevel: t.logLevel
                        }
                    }
                },
                s = function(e, t) {
                    var n, i;
                    t = (t = t.replace(/\[(\w+)\]/g, ".$1")).replace(/^\./, "");
                    try {
                        for (var o = (0, r.__values)(t.split(".")), s = o.next(); !s.done; s = o.next()) {
                            var u = s.value;
                            if (!(u in e)) return;
                            e = e[u]
                        }
                    } catch (e) {
                        n = {
                            error: e
                        }
                    } finally {
                        try {
                            s && !s.done && (i = o.return) && i.call(o)
                        } finally {
                            if (n) throw n.error
                        }
                    }
                    return e
                },
                u = function(e, t) {
                    return function() {
                        var n, i, o = {};
                        try {
                            for (var u = (0, r.__values)(t), a = u.next(); !a.done; a = u.next()) {
                                var c = a.value;
                                o[c] = s(e, c)
                            }
                        } catch (e) {
                            n = {
                                error: e
                            }
                        } finally {
                            try {
                                a && !a.done && (i = u.return) && i.call(u)
                            } finally {
                                if (n) throw n.error
                            }
                        }
                        return o
                    }
                },
                a = function(e, t, n, r, o) {
                    return void 0 === o && (o = null),
                        function() {
                            for (var s = [], u = 0; u < arguments.length; u++) s[u] = arguments[u];
                            var a = n(),
                                c = a.logger,
                                l = a.logLevel;
                            if (l && l < i.i.Debug || !l || !c) return e.apply(o, s);
                            var d = {
                                type: "invoke public method",
                                name: t,
                                args: s,
                                stacktrace: (Error().stack || "").split("\n").slice(3).map(function(e) {
                                    return e.trim()
                                }),
                                time: {
                                    start: new Date().toISOString()
                                },
                                states: {}
                            };
                            r && d.states && (d.states.before = r());
                            var f = e.apply(o, s);
                            return f && f.promise ? f.promise.then(function() {
                                r && d.states && (d.states.after = r()), d.time && (d.time.end = new Date().toISOString()), c.debug(JSON.stringify(d, null, 2))
                            }) : (r && d.states && (d.states.after = r()), d.time && (d.time.end = new Date().toISOString()), c.debug(JSON.stringify(d, null, 2))), f
                        }
                }
        },
        91305: function(e, t, n) {
            n.d(t, {
                S: function() {
                    return r
                }
            });
            var r = function(e) {
                return {
                    promise: e || Promise.resolve()
                }
            }
        },
        42915: function(e, t, n) {
            n.d(t, {
                L: function() {
                    return i
                },
                T: function() {
                    return o
                }
            });
            var r = n(25825),
                i = function(e) {
                    if (Object.keys(e).length > 1e3) return !1;
                    for (var t in e) {
                        var n = e[t];
                        if (!o(t, n)) return !1
                    }
                    return !0
                },
                o = function(e, t) {
                    var n, o;
                    if ("string" != typeof e) return !1;
                    if (Array.isArray(t)) {
                        var s = !0;
                        try {
                            for (var u = (0, r.__values)(t), a = u.next(); !a.done; a = u.next()) {
                                var c = a.value;
                                if (Array.isArray(c)) return !1;
                                if ("object" == typeof c) s = s && i(c);
                                else if (!["number", "string"].includes(typeof c)) return !1;
                                if (!s) return !1
                            }
                        } catch (e) {
                            n = {
                                error: e
                            }
                        } finally {
                            try {
                                a && !a.done && (o = u.return) && o.call(u)
                            } finally {
                                if (n) throw n.error
                            }
                        }
                    } else if (null == t) return !1;
                    else if ("object" == typeof t) return i(t);
                    else if (!["number", "string", "boolean"].includes(typeof t)) return !1;
                    return !0
                }
        }
    }
]);