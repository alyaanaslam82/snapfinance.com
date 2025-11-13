! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = Error().stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "b759ca95-c148-4aa4-89e1-b8cb5b36cf6f", e._sentryDebugIdIdentifier = "sentry-dbid-b759ca95-c148-4aa4-89e1-b8cb5b36cf6f")
    } catch (e) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6754], {
        78813: function(e, t, r) {
            let i;
            r.d(t, {
                DJ: function() {
                    return sT
                },
                bT: function() {
                    return sb
                },
                xN: function() {
                    return sE
                }
            });
            var n, a, o, s, u, l, c, d, g, f, p, m, v, h, y, b, T, C, E, O, D, P, S, I, V, _, w, K, k, R, M, j, A, L, N, F, x, U, G, B, H, q, z, W, Y, X, J, Q, Z, $, ee, et, er, ei, en, ea, eo, es, eu, el, ec, ed, eg, ef, ep, em, ev, eh, ey, eb, eT, eC, eE, eO, eD, eP, eS, eI, eV, e_, ew, eK, ek, eR, eM, ej, eA, eL, eN, eF, ex, eU, eG, eB, eH, eq, ez, eW, eY, eX, eJ, eQ, eZ, e$, e0, e1, e2, e4, e6, e5, e3, e8, e9, e7, te, tt, tr, ti, tn, ta, to, ts, tu, tl, tc, td, tg, tf, tp, tm, tv, th, ty, tb, tT, tC, tE, tO, tD, tP, tS, tI, tV, t_ = r(48646),
                tw = r(2265),
                tK = r(51083),
                tk = r(57437);

            function tR() {
                let e = (0, t_._)(["Running configuration request Method: ", ", Url: ", ", Headers: ", ", with retry limit ", ""]);
                return tR = function() {
                    return e
                }, e
            }

            function tM() {
                let e = (0, t_._)(["Failed to get configuration response ", " for request Method: ", ", Url: ", ", Headers: ", ""]);
                return tM = function() {
                    return e
                }, e
            }

            function tj() {
                let e = (0, t_._)(["Running remote data request Method: ", ", Url: ", ""]);
                return tj = function() {
                    return e
                }, e
            }

            function tA() {
                let e = (0, t_._)(["Received remote data response: ", " for request Method: ", ", Url: ", ""]);
                return tA = function() {
                    return e
                }, e
            }

            function tL() {
                let e = (0, t_._)(["Running visitor data request Method: ", ", Url: ", ""]);
                return tL = function() {
                    return e
                }, e
            }

            function tN() {
                let e = (0, t_._)(["Received visitor data response: ", " for request Method: ", ", Url: ", ""]);
                return tN = function() {
                    return e
                }, e
            }

            function tF() {
                let e = (0, t_._)(["Running tracking request Method: ", ", Url: ", ", Body: ", ", with retry limit ", ", retry delay ", " ms"]);
                return tF = function() {
                    return e
                }, e
            }

            function tx() {
                let e = (0, t_._)(["Received tracking response: ", " for request Method: ", ", Url: ", ", Body: ", ""]);
                return tx = function() {
                    return e
                }, e
            }

            function tU() {
                let e = (0, t_._)(["Received configuration response: ", " for request Method: ", ", Url: ", ", Headers: ", ""]);
                return tU = function() {
                    return e
                }, e
            }

            function tG() {
                let e = (0, t_._)(["CALL: new Requester(urlProvider, packageInfo: ", ", externalRequester, requestTimeout: ", ", trackRetryDelay: ", ", useAbortController: ", ")"]);
                return tG = function() {
                    return e
                }, e
            }

            function tB() {
                let e = (0, t_._)(["RETURN: new Requester(urlProvider, packageInfo: ", ", externalRequester, requestTimeout: ", ", trackRetryDelay: ", ", useAbortController: ", ")"]);
                return tB = function() {
                    return e
                }, e
            }

            function tH() {
                let e = (0, t_._)(["CALL: CacheManager.add(key: ", ", data: ", ", lifetime: ", ")"]);
                return tH = function() {
                    return e
                }, e
            }

            function tq() {
                let e = (0, t_._)(["RETURN: CacheManager.add(key: ", ", data: ", ", lifetime: ", ")"]);
                return tq = function() {
                    return e
                }, e
            }

            function tz() {
                let e = (0, t_._)(["CALL: CacheManager.getAliveItem(key: ", ")"]);
                return tz = function() {
                    return e
                }, e
            }

            function tW() {
                let e = (0, t_._)(["RETURN: CacheManager.getAliveItem(key: ", ") -> (item: ", ")"]);
                return tW = function() {
                    return e
                }, e
            }

            function tY() {
                let e = (0, t_._)(["RETURN: CacheManager.getAliveItem(key: ", ") -> (item: null)"]);
                return tY = function() {
                    return e
                }, e
            }

            function tX() {
                let e = (0, t_._)(["Error occurred during real-time update: ", ". Switching to polling updates while the connection is not restored."]);
                return tX = function() {
                    return e
                }, e
            }

            function tJ() {
                let e = (0, t_._)(["RETURN: ClientConfiguration.readStorageData() -> (result: ", ")"]);
                return tJ = function() {
                    return e
                }, e
            }

            function tQ() {
                let e = (0, t_._)(["Cached configuration data has expired. Fetching fresh data."]);
                return tQ = function() {
                    return e
                }, e
            }

            function tZ() {
                let e = (0, t_._)(["Configuration update type was toggled to ", ""]);
                return tZ = function() {
                    return e
                }, e
            }

            function t$() {
                let e = (0, t_._)(["The top-level domain ", " is invalid. The value has been set as provided, but it does not meet the required format for proper SDK functionality. Please check the domain for correctness."]);
                return t$ = function() {
                    return e
                }, e
            }

            function t0() {
                let e = (0, t_._)(["The network domain ", " is invalid."]);
                return t0 = function() {
                    return e
                }, e
            }

            function t1() {
                let e = (0, t_._)(["The domain contains ", ". Domain after protocol trimming: ", ""]);
                return t1 = function() {
                    return e
                }, e
            }

            function t2() {
                let e = (0, t_._)(["CALL: checkTargeting(segment, visitorCode: ", ", targetingData: ", ", experimentId: ", ", variationConfiguration, clientConfiguration, packageInfo, dataManager)"]);
                return t2 = function() {
                    return e
                }, e
            }

            function t4() {
                let e = (0, t_._)(["RETURN checkTargeting(segment, visitorCode: ", ", targetingData: ", ", experimentId: ", ", variationConfiguration, clientConfiguration, packageInfo, dataManager) -> (result: ", ")"]);
                return t4 = function() {
                    return e
                }, e
            }

            function t6() {
                let e = (0, t_._)(["RETURN checkTargeting(segment, visitorCode: ", ", targetingData: ", ", experimentId: ", ", variationConfiguration, clientConfiguration, packageInfo, dataManager) -> (result: ", ")"]);
                return t6 = function() {
                    return e
                }, e
            }

            function t5() {
                let e = (0, t_._)(["RETURN checkTargeting(segment, visitorCode: ", ", targetingData: ", ", experimentId: ", ", variationConfiguration, clientConfiguration, packageInfo, dataManager) -> (result: ", ")"]);
                return t5 = function() {
                    return e
                }, e
            }

            function t3() {
                let e = (0, t_._)(["Unknown version match type: ", ""]);
                return t3 = function() {
                    return e
                }, e
            }

            function t8() {
                let e = (0, t_._)(["CALL: new ClientSettings(siteCode: ", ", configuration: ", ")"]);
                return t8 = function() {
                    return e
                }, e
            }

            function t9() {
                let e = (0, t_._)(["RETURN: new ClientSettings(siteCode: ", ", configuration: ", ")"]);
                return t9 = function() {
                    return e
                }, e
            }

            function t7() {
                let e = (0, t_._)(["CALL: new Tree(segment: ", ")"]);
                return t7 = function() {
                    return e
                }, e
            }

            function re() {
                let e = (0, t_._)(["RETURN: new Tree(segment: ", ")"]);
                return re = function() {
                    return e
                }, e
            }

            function rt() {
                let e = (0, t_._)(["Failed to parse version: ", " in Browser condition"]);
                return rt = function() {
                    return e
                }, e
            }

            function rr() {
                let e = (0, t_._)(["Unexpected comparing operation for Browser condition: ", ""]);
                return rr = function() {
                    return e
                }, e
            }

            function ri() {
                let e = (0, t_._)(["Unexpected condition value for CustomData condition: ", ""]);
                return ri = function() {
                    return e
                }, e
            }

            function rn() {
                let e = (0, t_._)(["Unexpected comparing operation for CustomData condition: ", ""]);
                return rn = function() {
                    return e
                }, e
            }

            function ra() {
                let e = (0, t_._)(["Failed to parse array: ", " in CustomData condition"]);
                return ra = function() {
                    return e
                }, e
            }

            function ro() {
                let e = (0, t_._)(["Failed to parse range: ", " in CustomData condition"]);
                return ro = function() {
                    return e
                }, e
            }

            function rs() {
                let e = (0, t_._)(["Unexpected comparing operation for PageTitle condition: ", ""]);
                return rs = function() {
                    return e
                }, e
            }

            function ru() {
                let e = (0, t_._)(["Unexpected comparing operation for PageUrl condition: ", ""]);
                return ru = function() {
                    return e
                }, e
            }

            function rl() {
                let e = (0, t_._)(["Unexpected comparing operation for VisitorCode condition: ", ""]);
                return rl = function() {
                    return e
                }, e
            }

            function rc() {
                let e = (0, t_._)(["Unexpected comparing operation for Cookie condition: ", ""]);
                return rc = function() {
                    return e
                }, e
            }

            function rd() {
                let e = (0, t_._)(["Unexpected comparing operation for Cookie condition: ", ""]);
                return rd = function() {
                    return e
                }, e
            }

            function rg() {
                let e = (0, t_._)(["Unexpected comparing operation for PreviousPage condition: ", ""]);
                return rg = function() {
                    return e
                }, e
            }

            function rf() {
                let e = (0, t_._)(["Unexpected comparing operation for VisitedPages condition: ", ""]);
                return rf = function() {
                    return e
                }, e
            }

            function rp() {
                let e = (0, t_._)(["Unexpected comparing operation for FirstVisit condition: ", ""]);
                return rp = function() {
                    return e
                }, e
            }

            function rm() {
                let e = (0, t_._)(["Unexpected comparing operation for LastVisit condition: ", ""]);
                return rm = function() {
                    return e
                }, e
            }

            function rv() {
                let e = (0, t_._)(["Unexpected comparing operation for SameDayVisits condition: ", ""]);
                return rv = function() {
                    return e
                }, e
            }

            function rh() {
                let e = (0, t_._)(["Unexpected comparing operation for Visits condition: ", ""]);
                return rh = function() {
                    return e
                }, e
            }

            function ry() {
                let e = (0, t_._)(["Unexpected visitor type for NewVisitor condition: ", ""]);
                return ry = function() {
                    return e
                }, e
            }

            function rb() {
                let e = (0, t_._)(["Unsupported targeted condition type found: ", ""]);
                return rb = function() {
                    return e
                }, e
            }

            function rT() {
                let e = (0, t_._)(["Failed to read data from storage: ", ""]);
                return rT = function() {
                    return e
                }, e
            }

            function rC() {
                let e = (0, t_._)(["Failed to write data to storage: ", ""]);
                return rC = function() {
                    return e
                }, e
            }

            function rE() {
                let e = (0, t_._)(["Starting cleanup for ", " with interval ", ""]);
                return rE = function() {
                    return e
                }, e
            }

            function rO() {
                let e = (0, t_._)(["Unknown storage key: ", " for initCleanupInterval."]);
                return rO = function() {
                    return e
                }, e
            }

            function rD() {
                let e = (0, t_._)(["Error while starting cleanup for ", " with interval ", ""]);
                return rD = function() {
                    return e
                }, e
            }

            function rP() {
                let e = (0, t_._)(["Unknown storage key: ", " for cleanupData."]);
                return rP = function() {
                    return e
                }, e
            }

            function rS() {
                let e = (0, t_._)(["CALL: DataManager.storeData(visitorCode: ", ", data: ", ")"]);
                return rS = function() {
                    return e
                }, e
            }

            function rI() {
                let e = (0, t_._)(["RETURN: DataManager.storeData(visitorCode: ", ", data: ", ") -> (writeResult: ", ")"]);
                return rI = function() {
                    return e
                }, e
            }

            function rV() {
                let e = (0, t_._)(["Linked anonymous visitor ", " with user ", ""]);
                return rV = function() {
                    return e
                }, e
            }

            function r_() {
                let e = (0, t_._)(["CALL: new DataManager(dataStorage, infoStorage, cleanupInterval: ", ")"]);
                return r_ = function() {
                    return e
                }, e
            }

            function rw() {
                let e = (0, t_._)(["Failed to set cleanup interval: ", ""]);
                return rw = function() {
                    return e
                }, e
            }

            function rK() {
                let e = (0, t_._)(["RETURN: new DataManager(dataStorage, infoStorage, cleanupInterval: ", ")"]);
                return rK = function() {
                    return e
                }, e
            }

            function rk() {
                let e = (0, t_._)(["CALL: VariationConfiguration.unsentDataVisitors()"]);
                return rk = function() {
                    return e
                }, e
            }

            function rR() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.unsentDataVisitors() -> (result: ", ")"]);
                return rR = function() {
                    return e
                }, e
            }

            function rM() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.unsentDataVisitors() -> (visitors: ", ")"]);
                return rM = function() {
                    return e
                }, e
            }

            function rj() {
                let e = (0, t_._)(["CALL: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ")"]);
                return rj = function() {
                    return e
                }, e
            }

            function rA() {
                let e = (0, t_._)(["Visitor ", " has been forced targeted for ", ""]);
                return rA = function() {
                    return e
                }, e
            }

            function rL() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ") -> (targetedVariation: ", ")"]);
                return rL = function() {
                    return e
                }, e
            }

            function rN() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ") -> (targetedVariation: ", ")"]);
                return rN = function() {
                    return e
                }, e
            }

            function rF() {
                let e = (0, t_._)(["Visitor ", " has been targeted for ", ""]);
                return rF = function() {
                    return e
                }, e
            }

            function rx() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ") -> (targetedVariation: ", ")"]);
                return rx = function() {
                    return e
                }, e
            }

            function rU() {
                let e = (0, t_._)(["Calculated ruleHash: ", " for code: ", ""]);
                return rU = function() {
                    return e
                }, e
            }

            function rG() {
                let e = (0, t_._)(["Calculated variationHash: ", " for code: ", ""]);
                return rG = function() {
                    return e
                }, e
            }

            function rB() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ") -> (targetedVariation: ", ")"]);
                return rB = function() {
                    return e
                }, e
            }

            function rH() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ") -> (targetedVariation: ", ")"]);
                return rH = function() {
                    return e
                }, e
            }

            function rq() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getVariation(visitorCode: ", ", visitorIdentifier: ", ", featureFlag: ", ", targetingData: ", ", packageInfo: ", ", clientConfiguration, dataManager, withAssignment: ", ") -> (targetedVariation: ", ")"]);
                return rq = function() {
                    return e
                }, e
            }

            function rz() {
                let e = (0, t_._)(["CALL: VariationConfiguration.updateStoredVariations(visitorCode: ", ", variationData: ", ")"]);
                return rz = function() {
                    return e
                }, e
            }

            function rW() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.updateStoredVariations(visitorCode: ", ", variationData: ", ") -> (result: ", ")"]);
                return rW = function() {
                    return e
                }, e
            }

            function rY() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.updateStoredVariations(visitorCode: ", ", variationData: ", ") -> (resultWrite: ", ")"]);
                return rY = function() {
                    return e
                }, e
            }

            function rX() {
                let e = (0, t_._)(["CALL: VariationConfiguration.updateForcedExperimentVariation(visitorCode: ", ", experimentId: ", ", forcedExperimentVariation: ", ")"]);
                return rX = function() {
                    return e
                }, e
            }

            function rJ() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.updateForcedExperimentVariation(visitorCode: ", ", experimentId: ", ", forcedExperimentVariation: ", ") -> (result: ", ")"]);
                return rJ = function() {
                    return e
                }, e
            }

            function rQ() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.updateForcedExperimentVariation(visitorCode: ", ", experimentId: ", ", forcedExperimentVariation: ", ") -> (resultWrite: ", ")"]);
                return rQ = function() {
                    return e
                }, e
            }

            function rZ() {
                let e = (0, t_._)(["CALL: VariationConfiguration.updateForcedFeatureVariations(visitorCode: ", ", forcedFeatureVariations: ", ")"]);
                return rZ = function() {
                    return e
                }, e
            }

            function r$() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.updateForcedFeatureVariations(visitorCode: ", ", forcedFeatureVariations: ", ") -> (result: ", ")"]);
                return r$ = function() {
                    return e
                }, e
            }

            function r0() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.updateForcedFeatureVariations(visitorCode: ", ", forcedFeatureVariations: ", ") -> (resultWrite: ", ")"]);
                return r0 = function() {
                    return e
                }, e
            }

            function r1() {
                let e = (0, t_._)(["CALL: VariationConfiguration.clearSimulatedVariations(visitorCode: ", ")"]);
                return r1 = function() {
                    return e
                }, e
            }

            function r2() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.clearSimulatedVariations(visitorCode: ", ") -> (result: ", ")"]);
                return r2 = function() {
                    return e
                }, e
            }

            function r4() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.clearSimulatedVariations(visitorCode: ", ") -> (resultWrite: ", ")"]);
                return r4 = function() {
                    return e
                }, e
            }

            function r6() {
                let e = (0, t_._)(["CALL: VariationConfiguration.getForcedFeatureVariation(visitorCode: ", ", featureKey: ", ")"]);
                return r6 = function() {
                    return e
                }, e
            }

            function r5() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getForcedFeatureVariation(visitorCode: ", ", featureKey: ", ") -> (simulatedResult: ", ")"]);
                return r5 = function() {
                    return e
                }, e
            }

            function r3() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getForcedFeatureVariation(visitorCode: ", ", featureKey: ", ") -> (simulatedData: ", ")"]);
                return r3 = function() {
                    return e
                }, e
            }

            function r8() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getForcedFeatureVariation(visitorCode: ", ", featureKey: ", ") -> (forcedData: ", ")"]);
                return r8 = function() {
                    return e
                }, e
            }

            function r9() {
                let e = (0, t_._)(["CALL: VariationConfiguration.getForcedExperimentVariation(visitorCode: ", ", experimentId: ", ")"]);
                return r9 = function() {
                    return e
                }, e
            }

            function r7() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getForcedExperimentVariation(visitorCode: ", ", experimentId: ", ") -> (forcedResult: ", ")"]);
                return r7 = function() {
                    return e
                }, e
            }

            function ie() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.getForcedExperimentVariation(visitorCode: ", ", experimentId: ", ") -> (forcedExperiment: ", ")"]);
                return ie = function() {
                    return e
                }, e
            }

            function it() {
                let e = (0, t_._)(["Simulated feature flag '", "' not found"]);
                return it = function() {
                    return e
                }, e
            }

            function ir() {
                let e = (0, t_._)(["Simulated variation ", " not found"]);
                return ir = function() {
                    return e
                }, e
            }

            function ii() {
                let e = (0, t_._)(["CALL: VariationConfiguration.simulatedVariationFromJson(featureKey: ", ", data: ", ")"]);
                return ii = function() {
                    return e
                }, e
            }

            function ia() {
                let e = (0, t_._)(["RETURN: VariationConfiguration.simulatedVariationFromJson(featureKey: ", ", data: ", ") -> (forcedVariation: ", ")"]);
                return ia = function() {
                    return e
                }, e
            }

            function io() {
                let e = (0, t_._)(["CALL: KameleoonClientImpl.evaluateCBScores(rule: ", ", targetingData: ", ", visitorIdentifier: ", ")"]);
                return io = function() {
                    return e
                }, e
            }

            function is() {
                let e = (0, t_._)(["Calculated cbs hash ", " for code ", ""]);
                return is = function() {
                    return e
                }, e
            }

            function iu() {
                let e = (0, t_._)(["RETURN: KameleoonClientImpl.evaluateCBScores(rule: ", ", targetingData: ", ", visitorIdentifier: ", ") -> (variation: ", ")"]);
                return iu = function() {
                    return e
                }, e
            }

            function il() {
                let e = (0, t_._)(["Established a new SSE connection with: ", ""]);
                return il = function() {
                    return e
                }, e
            }

            function ic() {
                let e = (0, t_._)(["SSE connection: '", "' was successfully closed"]);
                return ic = function() {
                    return e
                }, e
            }

            function id() {
                let e = (0, t_._)(["Received new message from: ", ""]);
                return id = function() {
                    return e
                }, e
            }

            function ig() {
                let e = (0, t_._)(["CALL: VisitorCodeManager.getVisitorCode(defaultVisitorCode: ", ")"]);
                return ig = function() {
                    return e
                }, e
            }

            function ip() {
                let e = (0, t_._)(["Used default visitor code: ", ""]);
                return ip = function() {
                    return e
                }, e
            }

            function im() {
                let e = (0, t_._)(["Generated new visitor code: ", ""]);
                return im = function() {
                    return e
                }, e
            }

            function iv() {
                let e = (0, t_._)(["RETURN: VisitorCodeManager.getVisitorCode(defaultVisitorCode: ", ") -> (visitorCode: ", ")"]);
                return iv = function() {
                    return e
                }, e
            }

            function ih() {
                let e = (0, t_._)(["Failed to process simulated variations: ", ""]);
                return ih = function() {
                    return e
                }, e
            }

            function iy() {
                let e = (0, t_._)(["CALL: VisitorCodeManager.getSimulatedVariations(visitorCode: ", ")"]);
                return iy = function() {
                    return e
                }, e
            }

            function ib() {
                let e = (0, t_._)(["Failed to parse simulated variations: ", ""]);
                return ib = function() {
                    return e
                }, e
            }

            function iT() {
                let e = (0, t_._)(["RETURN: VisitorCodeManager.getSimulatedVariations(visitorCode: ", ") -> (variations: ", ")"]);
                return iT = function() {
                    return e
                }, e
            }

            function iC() {
                let e = (0, t_._)(["Sending tracking request for unsent data ", " of visitor ", " with given (or not required) consent ", ""]);
                return iC = function() {
                    return e
                }, e
            }

            function iE() {
                let e = (0, t_._)(["Sending tracking request for activity of visitor ", " with given consent"]);
                return iE = function() {
                    return e
                }, e
            }

            function iO() {
                let e = (0, t_._)(["No data to send for visitor ", " with no consent"]);
                return iO = function() {
                    return e
                }, e
            }

            function iD() {
                let e = (0, t_._)(["CALL: Tracker.scheduleVisitor(visitorCode: ", ", isConsentProvided: ", ")"]);
                return iD = function() {
                    return e
                }, e
            }

            function iP() {
                let e = (0, t_._)(["RETURN: Tracker.scheduleVisitor(visitorCode: ", ", isConsentProvided: ", ")"]);
                return iP = function() {
                    return e
                }, e
            }

            function iS() {
                let e = (0, t_._)(["Successful request for tracking visitors: ", ", data: ", ""]);
                return iS = function() {
                    return e
                }, e
            }

            function iI() {
                let e = (0, t_._)(["Failed request for tracking visitors: ", ", data: ", ""]);
                return iI = function() {
                    return e
                }, e
            }

            function iV() {
                let e = (0, t_._)(["CALL: new Tracker(dataManager, trackingStorage, variationConfiguration, trackingInterval: ", ", requester, prng)"]);
                return iV = function() {
                    return e
                }, e
            }

            function i_() {
                let e = (0, t_._)(["RETURN: new Tracker(dataManager, trackingStorage, variationConfiguration, trackingInterval: ", ", requester, prng)"]);
                return i_ = function() {
                    return e
                }, e
            }

            function iw() {
                let e = (0, t_._)(["RETURN: KameleoonClient.initialize() -> (result: ", ")"]);
                return iw = function() {
                    return e
                }, e
            }

            function iK() {
                let e = (0, t_._)(["CALL: KameleoonClient.addData(visitorCode: ", ", data: ", ")"]);
                return iK = function() {
                    return e
                }, e
            }

            function ik() {
                let e = (0, t_._)(["RETURN: KameleoonClient.addData(visitorCode: ", ", data: ", ")"]);
                return ik = function() {
                    return e
                }, e
            }

            function iR() {
                let e = (0, t_._)(["CALL: KameleoonClient.getRemoteVisitorData(visitorCode: ", ", shouldAddData: ", ", filters: ", ")"]);
                return iR = function() {
                    return e
                }, e
            }

            function iM() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getRemoteVisitorData(visitorCode: ", ", shouldAddData: ", ", filters: ", ") -> (visitorData: ", ")"]);
                return iM = function() {
                    return e
                }, e
            }

            function ij() {
                let e = (0, t_._)(["CALL: KameleoonClient.trackConversion(visitorCode: ", ", goalId: ", ", negative: ", ", revenue: ", ", metadata: ", ")"]);
                return ij = function() {
                    return e
                }, e
            }

            function iA() {
                let e = (0, t_._)(["RETURN: KameleoonClient.trackConversion(visitorCode: ", ", goalId: ", ", negative: ", ", revenue: ", ", metadata: ", ")"]);
                return iA = function() {
                    return e
                }, e
            }

            function iL() {
                let e = (0, t_._)(["CALL: KameleoonClient.flush(visitorCode: ", ", instant: ", ")"]);
                return iL = function() {
                    return e
                }, e
            }

            function iN() {
                let e = (0, t_._)(["RETURN: KameleoonClient.flush(visitorCode: ", ", instant: ", ")"]);
                return iN = function() {
                    return e
                }, e
            }

            function iF() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getFeatureFlags() -> (FeatureFlags: ", ")"]);
                return iF = function() {
                    return e
                }, e
            }

            function ix() {
                let e = (0, t_._)(["CALL: KameleoonClient.getVisitorFeatureFlags(visitorCode: ", ")"]);
                return ix = function() {
                    return e
                }, e
            }

            function iU() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getVisitorFeatureFlags(visitorCode: ", ") -> (FeatureFlags: ", ")"]);
                return iU = function() {
                    return e
                }, e
            }

            function iG() {
                let e = (0, t_._)(["CALL: KameleoonClient.getVariation(visitorCode: ", ", featureKey: ", ", track: ", ")"]);
                return iG = function() {
                    return e
                }, e
            }

            function iB() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getVariation(visitorCode: ", ", featureKey: ", ", track: ", ") -> (variation: ", ")"]);
                return iB = function() {
                    return e
                }, e
            }

            function iH() {
                let e = (0, t_._)(["CALL: KameleoonClient.getVariations(visitorCode: ", ", onlyActive: ", ", track: ", ")"]);
                return iH = function() {
                    return e
                }, e
            }

            function iq() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getVariations(visitorCode: ", ", onlyActive: ", ", track: ", ") -> (variations: ", ")"]);
                return iq = function() {
                    return e
                }, e
            }

            function iz() {
                let e = (0, t_._)(["CALL: KameleoonClient.getActiveFeatureFlags(visitorCode: ", ")"]);
                return iz = function() {
                    return e
                }, e
            }

            function iW() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getActiveFeatureFlags(visitorCode: ", ") -> (FeatureFlags: ", ")"]);
                return iW = function() {
                    return e
                }, e
            }

            function iY() {
                let e = (0, t_._)(["CALL: KameleoonClient.getFeatureFlagVariationKey(visitorCode: ", ", featureKey: ", ")"]);
                return iY = function() {
                    return e
                }, e
            }

            function iX() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getFeatureFlagVariationKey(visitorCode: ", ", featureKey: ", ") -> (variationKey: ", ")"]);
                return iX = function() {
                    return e
                }, e
            }

            function iJ() {
                let e = (0, t_._)(["CALL: KameleoonClient.getFeatureFlagVariable(visitorCode: ", ", featureKey: ", ", variableKey: ", ")"]);
                return iJ = function() {
                    return e
                }, e
            }

            function iQ() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getFeatureFlagVariable(visitorCode: ", ", featureKey: ", ", variableKey: ", ") -> (FeatureFlagVariable: ", ")"]);
                return iQ = function() {
                    return e
                }, e
            }

            function iZ() {
                let e = (0, t_._)(["CALL: KameleoonClient.getFeatureFlagVariables(visitorCode: ", ", featureKey: ", ")"]);
                return iZ = function() {
                    return e
                }, e
            }

            function i$() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getFeatureFlagVariables(visitorCode: ", ", featureKey: ", ") -> (FeatureFlagVariables: ", ")"]);
                return i$ = function() {
                    return e
                }, e
            }

            function i0() {
                let e = (0, t_._)(["CALL: KameleoonClient.isFeatureFlagActive(visitorCode: ", ", featureKey: ", ", track ", ")"]);
                return i0 = function() {
                    return e
                }, e
            }

            function i1() {
                let e = (0, t_._)(["RETURN: KameleoonClient.isFeatureFlagActive(visitorCode: ", ", featureKey: ", ", track: ", ") -> (isActive: ", ")"]);
                return i1 = function() {
                    return e
                }, e
            }

            function i2() {
                let e = (0, t_._)(["RETURN: KameleoonClient.isFeatureFlagActive(visitorCode: ", ", featureKey: ", ", track: ", ") -> (isActive: false)"]);
                return i2 = function() {
                    return e
                }, e
            }

            function i4() {
                let e = (0, t_._)(["CALL: KameleoonClient.getRemoteData(key: ", ")"]);
                return i4 = function() {
                    return e
                }, e
            }

            function i6() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getRemoteData(key: ", ") -> (remoteData: ", ")"]);
                return i6 = function() {
                    return e
                }, e
            }

            function i5() {
                let e = (0, t_._)(["CALL: KameleoonClient.getVisitorWarehouseAudience(visitorCode: ", ", customDataIndex: ", ", warehouseKey: ", ")"]);
                return i5 = function() {
                    return e
                }, e
            }

            function i3() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getVisitorWarehouseAudience(visitorCode: ", ", customDataIndex: ", ", warehouseKey: ", ") -> (customData: null)"]);
                return i3 = function() {
                    return e
                }, e
            }

            function i8() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getVisitorWarehouseAudience(visitorCode: ", ", customDataIndex: ", ", warehouseKey: ", ") -> (customData: ", ")"]);
                return i8 = function() {
                    return e
                }, e
            }

            function i9() {
                let e = (0, t_._)(["CALL: KameleoonClient.onEvent(event: ", ", callback)"]);
                return i9 = function() {
                    return e
                }, e
            }

            function i7() {
                let e = (0, t_._)(["RETURN: KameleoonClient.onEvent(event: ", ", callback)"]);
                return i7 = function() {
                    return e
                }, e
            }

            function ne() {
                let e = (0, t_._)(["CALL: KameleoonClient.getEngineTrackingCode(visitorCode: ", ")"]);
                return ne = function() {
                    return e
                }, e
            }

            function nt() {
                let e = (0, t_._)(["RETURN: KameleoonClient.getEngineTrackingCode(visitorCode: ", ") -> (trackingCode: ", ")"]);
                return nt = function() {
                    return e
                }, e
            }

            function nr() {
                let e = (0, t_._)(["CALL/RETURN: KameleoonClient.isInitialized() -> (initialized: ", ")"]);
                return nr = function() {
                    return e
                }, e
            }

            function ni() {
                let e = (0, t_._)(["CALL: KameleoonClient.setForcedVariation(visitorCode: '", "', experimentId: ", ", variationKey: '", "', forceTargeting: ", ")"]);
                return ni = function() {
                    return e
                }, e
            }

            function nn() {
                let e = (0, t_._)(["RETURN: KameleoonClient.setForcedVariation(visitorCode: '", "', experimentId: ", ", variationKey: '", "', forceTargeting: ", ")"]);
                return nn = function() {
                    return e
                }, e
            }

            function na() {
                let e = (0, t_._)(["CALL: KameleoonClient.setUserConsent(visitorCode: ", ", consent: ", ", setData: ", ")"]);
                return na = function() {
                    return e
                }, e
            }

            function no() {
                let e = (0, t_._)(["RETURN: KameleoonClient.setUserConsent(visitorCode: ", ", consent: ", ", setData: ", ")"]);
                return no = function() {
                    return e
                }, e
            }

            function ns() {
                let e = (0, t_._)(["CALL: KameleoonClient._isConsentProvided(visitorCode: ", ")"]);
                return ns = function() {
                    return e
                }, e
            }

            function nu() {
                let e = (0, t_._)(["RETURN: KameleoonClient._isConsentProvided(visitorCode: ", ") -> (isConsentProvided: ", ")"]);
                return nu = function() {
                    return e
                }, e
            }

            function nl() {
                let e = (0, t_._)(["CALL: KameleoonClient._getFeatureVariables(visitorCode: ", ", featureKey: ", ", variationKey: ", ")"]);
                return nl = function() {
                    return e
                }, e
            }

            function nc() {
                let e = (0, t_._)(["RETURN: KameleoonClient._getFeatureVariables(visitorCode: ", ", featureKey: ", ", variationKey: ", ") -> (variables: ", ")"]);
                return nc = function() {
                    return e
                }, e
            }

            function nd() {
                let e = (0, t_._)(["CALL: KameleoonClient._getActiveFeatureVariations(visitorCode: ", ")"]);
                return nd = function() {
                    return e
                }, e
            }

            function ng() {
                let e = (0, t_._)(["RETURN: KameleoonClient._getActiveFeatureVariations(visitorCode: ", ") -> (activeVariations: ", ")"]);
                return ng = function() {
                    return e
                }, e
            }

            function nf() {
                let e = (0, t_._)(["CALL: KameleoonClient._evaluate(visitorCode: ", ", featureFlag: ", ", track: ", ", save: ", ")"]);
                return nf = function() {
                    return e
                }, e
            }

            function np() {
                let e = (0, t_._)(["RETURN: KameleoonClient._evaluate(visitorCode: ", ", featureFlag: ", ", track: ", ", save: ", ") -> (evalExp: ", ")"]);
                return np = function() {
                    return e
                }, e
            }

            function nm() {
                let e = (0, t_._)(["CALL: KameleoonClient._isFFUnrestrictedByMEGroup(visitorCode: ", ", featureFlag: ", ", visitorData: ", ")"]);
                return nm = function() {
                    return e
                }, e
            }

            function nv() {
                let e = (0, t_._)(["Calculated meGroup hash ", " for code: ", ", meGroup: ", ""]);
                return nv = function() {
                    return e
                }, e
            }

            function nh() {
                let e = (0, t_._)(["RETURN: KameleoonClient._isFFUnrestrictedByMEGroup(visitorCode: ", ", featureFlag: ", ", visitorData: ", ") -> (selected: ", ")"]);
                return nh = function() {
                    return e
                }, e
            }

            function ny() {
                let e = (0, t_._)(["CALL: KameleoonClient._getFeatureVariation(visitorCode: ", ", featureKey: ", ", track: ", ")"]);
                return ny = function() {
                    return e
                }, e
            }

            function nb() {
                let e = (0, t_._)(["RETURN: KameleoonClient._getFeatureVariation(visitorCode: ", ", featureKey: ", ", track: ", ") -> (variation: ", ")"]);
                return nb = function() {
                    return e
                }, e
            }

            function nT() {
                let e = (0, t_._)(["CALL: KameleoonClient._isVisitorNotInHoldout(visitorCode: ", ", track: ", ", save: ", ", featureFlag: ", ", visitorData: ", ")"]);
                return nT = function() {
                    return e
                }, e
            }

            function nC() {
                let e = (0, t_._)(["Calculated holdoutHash: ", " for visitorCode: ", ""]);
                return nC = function() {
                    return e
                }, e
            }

            function nE() {
                let e = (0, t_._)(["RETURN: KameleoonClient._isVisitorNotInHoldout(visitorCode: ", ", track: ", ", save: ", ", featureFlag: ", ", visitorData: ", ") -> (isNotInHoldout: ", ")"]);
                return nE = function() {
                    return e
                }, e
            }

            function nO() {
                let e = (0, t_._)(["CALL: KameleoonClient._setForcedVariation(visitorCode: '", "', experimentId: ", ", variationKey: '", "', forceTargeting: ", ")"]);
                return nO = function() {
                    return e
                }, e
            }

            function nD() {
                let e = (0, t_._)(["RETURN: KameleoonClient._setForcedVariation(visitorCode: '", "', experimentId: ", ", variationKey: '", "', forceTargeting: ", ") -> (writeResult: ", ")"]);
                return nD = function() {
                    return e
                }, e
            }

            function nP() {
                let e = (0, t_._)(["Experiment with id ", " not found for visitor ", ""]);
                return nP = function() {
                    return e
                }, e
            }

            function nS() {
                let e = (0, t_._)(["Variation with key ", " not found in experiment ", " for visitor ", ""]);
                return nS = function() {
                    return e
                }, e
            }

            function nI() {
                let e = (0, t_._)(["RETURN: KameleoonClient._setForcedVariation(visitorCode: '", "', experimentId: ", ", variationKey: '", "', forceTargeting: ", ") -> (writeResult: ", ")"]);
                return nI = function() {
                    return e
                }, e
            }

            function nV() {
                let e = (0, t_._)(["CALL: KameleoonClient._getCodeForHash(visitorCode: ", ", bucketingCustomDataIndex: ", ", visitorData: ", ")"]);
                return nV = function() {
                    return e
                }, e
            }

            function n_() {
                let e = (0, t_._)(["RETURN: KameleoonClient._getCodeForHash(visitorCode: ", ", bucketingCustomDataIndex: ", ", visitorData: ", ") -> (codeForHash: ", ")"]);
                return n_ = function() {
                    return e
                }, e
            }

            function nw() {
                let e = (0, t_._)(["CALL: new KameleoonClient(siteCode: ", ", dependencies: ", ", configuration: ", ")"]);
                return nw = function() {
                    return e
                }, e
            }

            function nK() {
                let e = (0, t_._)(["RETURN: new KameleoonClient(siteCode: ", ", dependencies: ", ", configuration: ", ")"]);
                return nK = function() {
                    return e
                }, e
            }

            function nk() {
                let e = (0, t_._)(["CALL: VisitorCodeManager.getData(key: ", ")"]);
                return nk = function() {
                    return e
                }, e
            }

            function nR() {
                let e = (0, t_._)(["RETURN: VisitorCodeManager.getData(key: ", ") -> (visitorCode: ", ")"]);
                return nR = function() {
                    return e
                }, e
            }

            function nM() {
                let e = (0, t_._)(["Cookie ", " was added for visitor ", ""]);
                return nM = function() {
                    return e
                }, e
            }

            function nj() {
                let e = (0, t_._)(["CALL: new VisitorActivityManager(dataManager, tracker, isConsentProvided, interval: ", ")"]);
                return nj = function() {
                    return e
                }, e
            }

            function nA() {
                let e = (0, t_._)(["RETURN: new VisitorActivityManager(dataManager, tracker, isConsentProvided, interval: ", ")"]);
                return nA = function() {
                    return e
                }, e
            }

            function nL() {
                let e = (0, t_._)(["CALL: BrowserAnalyse.parse()"]);
                return nL = function() {
                    return e
                }, e
            }

            function nN() {
                let e = (0, t_._)(["BrowserAnalyse userAgent: ", ""]);
                return nN = function() {
                    return e
                }, e
            }

            function nF() {
                let e = (0, t_._)(["RETURN: BrowserAnalyse.parse() -> (result: ", ")"]);
                return nF = function() {
                    return e
                }, e
            }

            function nx() {
                let e = (0, t_._)(["CALL: ClientDataManager.createVisitor(visitorCode: ", ")"]);
                return nx = function() {
                    return e
                }, e
            }

            function nU() {
                let e = (0, t_._)(["RETURN: ClientDataManager.createVisitor(visitorCode: ", ")"]);
                return nU = function() {
                    return e
                }, e
            }

            function nG() {
                let e = (0, t_._)(["CALL: ClientDataManager.updateVisitor()"]);
                return nG = function() {
                    return e
                }, e
            }

            function nB() {
                let e = (0, t_._)(["ClientDataManager no visitor found"]);
                return nB = function() {
                    return e
                }, e
            }

            function nH() {
                let e = (0, t_._)(["RETURN: ClientDataManager.updateVisitor()"]);
                return nH = function() {
                    return e
                }, e
            }

            function nq() {
                let e = (0, t_._)(["CALL: new ClientDataManager(dataStorage, infoStorage, cleanupInterval: ", ", packageInfo: ", ")"]);
                return nq = function() {
                    return e
                }, e
            }

            function nz() {
                let e = (0, t_._)(["RETURN: new ClientDataManager(dataStorage, infoStorage, cleanupInterval: ", " packageInfo: ", ")"]);
                return nz = function() {
                    return e
                }, e
            }

            function nW() {
                let e = (0, t_._)(["CALL KamaleoonClient.getVisitorCode(defaultVisitorCode: ", ")"]);
                return nW = function() {
                    return e
                }, e
            }

            function nY() {
                let e = (0, t_._)(["RETURN KamaleoonClient.getVisitorCode(defaultVisitorCode: ", ") -> (visitorCode: ", ")"]);
                return nY = function() {
                    return e
                }, e
            }
            var nX = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof self ? self : {},
                nJ = {},
                nQ = {},
                nZ = {},
                n$ = {},
                n0 = {};

            function n1(e) {
                if (!this.ok) {
                    if ("string" == typeof this.error || typeof this.error > "u") throw Error(e || this.error || "There was an error! No specific error message was provided.");
                    throw e && (this.error.message = e), this.error
                }
                return this.data
            }

            function n2(e) {
                return this.ok ? this.data : e(this.error)
            }

            function n4(e) {
                return this.ok ? this.data : e
            }

            function n6(e) {
                return this.ok && e(this.data), this
            }
            Object.defineProperty(n0, "__esModule", {
                value: !0
            }), n0.Err = n0.Ok = void 0, n0.Ok = function(e) {
                return {
                    ok: !0,
                    data: e,
                    throw: n1,
                    else: n2,
                    or: n4,
                    and: n6
                }
            }, n0.Err = function(e) {
                return {
                    ok: !1,
                    error: e,
                    throw: n1,
                    else: n2,
                    or: n4,
                    and: n6
                }
            }, Object.defineProperty(n$, "__esModule", {
                value: !0
            }), n$.Err = n$.Ok = void 0, Object.defineProperty(n$, "Ok", {
                enumerable: !0,
                get: function() {
                    return n0.Ok
                }
            }), Object.defineProperty(n$, "Err", {
                enumerable: !0,
                get: function() {
                    return n0.Err
                }
            });
            var n5 = {},
                n3 = {},
                n8 = {},
                n9 = {},
                n7 = {},
                ae = {},
                at = {},
                ar = {},
                ai = {},
                an = {};
            Object.defineProperty(an, "__esModule", {
                value: !0
            }), an.KameleoonException = void 0, an.KameleoonException = ((n = {}).Credentials = "Credentials", n.EventSourceInitialization = "EventSourceInitialization", n.FeatureFlagConfigurationNotFound = "FeatureFlagConfigurationNotFound", n.FeatureFlagVariableNotFound = "FeatureFlagVariableNotFound", n.FeatureFlagVariationNotFound = "FeatureFlagVariationNotFound", n.FeatureFlagExperimentNotFound = "FeatureFlagExperimentNotFound", n.FeatureFlagEnvironmentDisabled = "FeatureFlagEnvironmentDisabled", n.VisitAmount = "VisitAmount", n.VisitorCodeMaxLength = "VisitorCodeMaxLength", n.VisitorCodeEmpty = "VisitorCodeEmpty", n.StorageInitialization = "StorageInitialization", n.StorageWrite = "StorageWrite", n.StorageRead = "StorageRead", n.StorageParse = "StorageParse", n.StorageEmpty = "StorageEmpty", n.ClientConfiguration = "ClientConfiguration", n.TargetingCondition = "TargetingCondition", n.AmongValuesCheck = "AmongValuesCheck", n.RangeCheck = "RangeCheck", n.Initialization = "Initialization", n.JSONParse = "JSONParse", n.NumberParse = "NumberParse", n.VersionParse = "VersionParse", n.CookieParse = "CookieParse", n.SemanticVersionParse = "SemanticVersionParse", n.RemoteData = "RemoteData", n.MaximumRetriesReached = "MaximumRetriesReached", n), Object.defineProperty(ai, "__esModule", {
                value: !0
            }), ai.ERROR_MESSAGES = void 0, ai.ERROR_MESSAGES = {
                [an.KameleoonException.CookieParse]: e => "Couldn't parse cookie string: ".concat(e),
                [an.KameleoonException.JSONParse]: e => "Couldn't parse JSON variable: ".concat(e),
                [an.KameleoonException.NumberParse]: e => "It's not possible to parse value ".concat(e, " to Number"),
                [an.KameleoonException.VersionParse]: e => "It's not possible to parse a version value ".concat(e, " to Number, version should be in format x.x"),
                [an.KameleoonException.SemanticVersionParse]: e => "It's not possible to parse a version value ".concat(e, " to Number, version should be in format x.x.x"),
                [an.KameleoonException.Initialization]: () => "It seems that the client wasn't properly initialized, make sure to run `initialize` method before invoking other methods",
                [an.KameleoonException.Credentials]: () => "KameleoonClient can not be created without credentials",
                [an.KameleoonException.StorageInitialization]: () => "There was an error while initializing React Native SDK storage, it seems that the storage library dependency wasn't installed",
                [an.KameleoonException.EventSourceInitialization]: () => "There was an error while initializing Real Time Update service, it seems that the event source library dependency wasn't installed",
                [an.KameleoonException.FeatureFlagConfigurationNotFound]: e => "No feature flag with key ".concat(e, " was found."),
                [an.KameleoonException.FeatureFlagEnvironmentDisabled]: (e, t) => "Feature flag with key ".concat(e, " is disabled in ").concat(t, " environment."),
                [an.KameleoonException.FeatureFlagVariableNotFound]: (e, t) => "No feature flag variable with key ".concat(e, " was found for ").concat(t, " visitorCode."),
                [an.KameleoonException.FeatureFlagVariationNotFound]: (e, t) => "No feature flag variation with key ".concat(e, " was found for ").concat(t, " visitorCode."),
                [an.KameleoonException.FeatureFlagExperimentNotFound]: (e, t) => "No feature flag experiment with id ".concat(e, " was found for ").concat(t, " visitorCode."),
                [an.KameleoonException.VisitAmount]: () => "Visit amount must be a number between 1 and 25",
                [an.KameleoonException.VisitorCodeMaxLength]: () => "Visitor code can not be more than 255 characters long",
                [an.KameleoonException.VisitorCodeEmpty]: () => "Visitor code can not be empty",
                [an.KameleoonException.StorageWrite]: e => "Couldn't update storage for kameleoonClient: ".concat(e),
                [an.KameleoonException.StorageRead]: e => "No data found in storage under ".concat(e, " key"),
                [an.KameleoonException.StorageEmpty]: () => "No data found in storage",
                [an.KameleoonException.StorageParse]: (e, t) => "Couldn't parse ".concat(t, " storage data, the data may be corrupted. Error: ").concat(e),
                [an.KameleoonException.ClientConfiguration]: e => "Couldn't retrieve client configuration from Kameleoon Api. Error: ".concat(e),
                [an.KameleoonException.TargetingCondition]: e => "".concat(e, " targeting condition is not yet supported."),
                [an.KameleoonException.AmongValuesCheck]: (e, t) => "Couldn't parse value \"".concat(t, '": ').concat(e),
                [an.KameleoonException.RangeCheck]: e => "Couldn't parse value \"".concat(e, '" as a range, value should be in format [x: number, y: number]'),
                [an.KameleoonException.RemoteData]: e => "Couldn't retrieve data from Kameleoon server. Error: ".concat(e),
                [an.KameleoonException.MaximumRetriesReached]: e => "Maximum retries reached, request failed. Reason: ".concat(e)
            };
            var aa = {};
            Object.defineProperty(aa, "__esModule", {
                    value: !0
                }), aa.exhaustCheck = function(e) {
                    throw Error("Reaching an impossible state because of ".concat(e))
                },
                function(e) {
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.KameleoonError = void 0;
                    class t extends Error {
                        get type() {
                            return this.errorType
                        }
                        constructor(e, t, r) {
                            var i, n, a;
                            super("Error: ".concat(e)), n = void 0, (i = "symbol" == typeof(a = function(e, t) {
                                if ("object" != typeof e || !e) return e;
                                var r = e[Symbol.toPrimitive];
                                if (void 0 !== r) {
                                    var i = r.call(e, t || "default");
                                    if ("object" != typeof i) return i;
                                    throw TypeError("@@toPrimitive must return a primitive value.")
                                }
                                return ("string" === t ? String : Number)(e)
                            }(i = "errorType", "string")) ? a : a + "") in this ? Object.defineProperty(this, i, {
                                value: n,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : this[i] = n, this.name = "KameleoonError", this.errorType = e, e === an.KameleoonException.Initialization || e === an.KameleoonException.Credentials || e === an.KameleoonException.VisitorCodeMaxLength || e === an.KameleoonException.VisitorCodeEmpty || e === an.KameleoonException.StorageInitialization || e === an.KameleoonException.VisitAmount || e === an.KameleoonException.EventSourceInitialization || e === an.KameleoonException.StorageEmpty ? this.message = ai.ERROR_MESSAGES[e]() : e === an.KameleoonException.CookieParse || e === an.KameleoonException.FeatureFlagConfigurationNotFound || e === an.KameleoonException.NumberParse || e === an.KameleoonException.ClientConfiguration || e === an.KameleoonException.MaximumRetriesReached || e === an.KameleoonException.RemoteData || e === an.KameleoonException.VersionParse || e === an.KameleoonException.SemanticVersionParse ? this.message = ai.ERROR_MESSAGES[e](t) : e === an.KameleoonException.FeatureFlagExperimentNotFound ? this.message = ai.ERROR_MESSAGES[e](t, r) : e === an.KameleoonException.FeatureFlagVariationNotFound || e === an.KameleoonException.FeatureFlagEnvironmentDisabled || e === an.KameleoonException.FeatureFlagVariableNotFound ? this.message = ai.ERROR_MESSAGES[e](t, r) : e === an.KameleoonException.StorageWrite || e === an.KameleoonException.JSONParse ? this.message = ai.ERROR_MESSAGES[e](t) : e === an.KameleoonException.StorageRead ? this.message = ai.ERROR_MESSAGES[e](t) : e === an.KameleoonException.StorageParse ? this.message = ai.ERROR_MESSAGES[e](t, r) : e === an.KameleoonException.TargetingCondition ? this.message = ai.ERROR_MESSAGES[e](t) : e === an.KameleoonException.AmongValuesCheck ? this.message = ai.ERROR_MESSAGES[e](t, r) : e === an.KameleoonException.RangeCheck ? this.message = ai.ERROR_MESSAGES[e](t) : (0, aa.exhaustCheck)(e)
                        }
                    }
                    e.KameleoonError = t
                }(ar), Object.defineProperty(at, "__esModule", {
                    value: !0
                }), Object.defineProperty(at, "KameleoonError", {
                    enumerable: !0,
                    get: function() {
                        return a.KameleoonError
                    }
                }), Object.defineProperty(at, "KameleoonException", {
                    enumerable: !0,
                    get: function() {
                        return o.KameleoonException
                    }
                }), Object.defineProperty(at, "exhaustCheck", {
                    enumerable: !0,
                    get: function() {
                        return s.exhaustCheck
                    }
                }), a = ar, o = an, s = aa;
            var ao = {},
                as = {};
            Object.defineProperty(as, "__esModule", {
                value: !0
            }), as.UrlType = as.RequestType = as.HttpMethod = as.DataApiQuery = void 0, as.UrlType = ((u = {}).DataApi = "dataApi", u.Events = "events", u.ClientConfiguration = "clientConfiguration", u), as.HttpMethod = ((l = {}).Get = "GET", l.Post = "POST", l), as.DataApiQuery = ((c = {})[c.VisitEvent = 0] = "VisitEvent", c[c.VisitData = 1] = "VisitData", c[c.DataMap = 2] = "DataMap", c), as.RequestType = ((d = {}).Configuration = "configuration", d.Tracking = "tracking", d.RemoteData = "remoteData", d), Object.defineProperty(ao, "__esModule", {
                value: !0
            }), ao.UrlTracking = ao.UrlQuery = ao.UrlParameter = ao.UrlFirstParameter = ao.UrlEventType = ao.NUMBER_OF_RETRIES = ao.Header = ao.DEFAULT_DOMAINS = void 0, ao.NUMBER_OF_RETRIES = 2, ao.Header = ((g = {}).UserAgent = "User-Agent", g.ContentType = "Content-Type", g.SdkVersion = "X-Kameleoon-SDK-Version", g.SdkType = "X-Kameleoon-SDK-Type", g.Authorization = "Authorization", g.AcceptEncoding = "Accept-Encoding", g.IfModifiedSince = "If-Modified-Since", g.LastModified = "Last-Modified", g), ao.UrlEventType = {
                CustomData: "eventType=customData",
                StaticData: "eventType=staticData",
                Page: "eventType=page",
                Conversion: "eventType=conversion",
                Activity: "eventType=activity",
                Experiment: "eventType=experiment",
                Geolocation: "eventType=geolocation"
            }, ao.UrlParameter = {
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
                Personalization: "&personalization=",
                UserAgent: "&userAgent=",
                BodyUa: "&bodyUa=",
                Cbs: "&cbs=",
                Metadata: "&metadata=",
                VisitNumber: "&visitNumber=",
                TimeSincePreviousVisit: "&timeSincePreviousVisit="
            }, ao.UrlFirstParameter = {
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
                Personalization: "?personalization=",
                UserAgent: "?userAgent=",
                BodyUa: "?bodyUa=",
                Cbs: "?cbs=",
                Metadata: "?metadata=",
                VisitNumber: "?visitNumber=",
                TimeSincePreviousVisit: "?timeSincePreviousVisit="
            }, ao.UrlQuery = {
                Sse: "sse?siteCode=",
                Map: "map?siteCode=",
                Events: "events?siteCode=",
                Visitor: "visitor?siteCode="
            }, ao.UrlTracking = {
                Visit: "visit/",
                Map: "map/"
            }, ao.DEFAULT_DOMAINS = {
                [as.UrlType.DataApi]: "data.kameleoon.io",
                [as.UrlType.Events]: "events.kameleoon.eu",
                [as.UrlType.ClientConfiguration]: "sdk-config.kameleoon.eu"
            };
            var au = {},
                al = {};
            Object.defineProperty(al, "__esModule", {
                value: !0
            }), al.LogLevel = al.LOG_LEVEL_NAMES = void 0, i = al.LogLevel = ((f = {})[f.NONE = 0] = "NONE", f[f.ERROR = 1] = "ERROR", f[f.WARNING = 2] = "WARNING", f[f.INFO = 3] = "INFO", f[f.DEBUG = 4] = "DEBUG", f), al.LOG_LEVEL_NAMES = {
                [i.NONE]: "NONE",
                [i.ERROR]: "ERROR",
                [i.WARNING]: "WARNING",
                [i.INFO]: "INFO",
                [i.DEBUG]: "DEBUG"
            };
            var ac = {},
                ad = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.DefaultLogger = void 0;
                class t {
                    log(e, t) {
                        e === al.LogLevel.DEBUG ? console.debug(t) : e === al.LogLevel.INFO ? console.info(t) : e === al.LogLevel.WARNING ? console.warn(t) : e === al.LogLevel.ERROR && console.error(t)
                    }
                }
                e.DefaultLogger = t
            }(ad),
            function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.KameleoonLogger = void 0;
                let r = (e, t) => "credentials" === e ? {
                    clientId: "****",
                    clientSecret: "****"
                } : t instanceof Map ? Array.from(t.entries()) : t;
                class i {
                    static setLogger(e) {
                        i.logger = e
                    }
                    static setLogLevel(e) {
                        i.logLevel = e
                    }
                    static log(e) {
                        let t, {
                            level: n,
                            strings: a,
                            keys: o
                        } = e;
                        if (i.checkLevel(n)) {
                            if ("string" == typeof a) t = a;
                            else if ("function" == typeof a) try {
                                t = a()
                            } catch (e) {
                                t = "Failed to log message"
                            } else t = function(e, t) {
                                let i = "";
                                if (t)
                                    for (let n, a = 0; a < t.length; a++)
                                        if ("object" == typeof(n = t[a])) try {
                                            i += e[a] + JSON.stringify(n, r)
                                        } catch (t) {
                                            i += e[a] + "{object}"
                                        } else i += "string" == typeof n ? e[a] + "'" + n + "'" : e[a] + n;
                                return i + e[e.length - 1]
                            }(a, o);
                            i.writeMessage(n, t)
                        }
                    }
                    static info(e) {
                        for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                        i.log({
                            level: al.LogLevel.INFO,
                            strings: e,
                            keys: r
                        })
                    }
                    static error(e) {
                        for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                        i.log({
                            level: al.LogLevel.ERROR,
                            strings: e,
                            keys: r
                        })
                    }
                    static warning(e) {
                        for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                        i.log({
                            level: al.LogLevel.WARNING,
                            strings: e,
                            keys: r
                        })
                    }
                    static debug(e) {
                        for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
                        i.log({
                            level: al.LogLevel.DEBUG,
                            strings: e,
                            keys: r
                        })
                    }
                    static checkLevel(e) {
                        return e <= i.logLevel && e !== al.LogLevel.NONE
                    }
                    static writeMessage(e, t) {
                        i.logger.log(e, "Kameleoon [".concat(al.LOG_LEVEL_NAMES[e], "]: ").concat(t))
                    }
                }
                e.KameleoonLogger = i, t(i, "logger", new ad.DefaultLogger), t(i, "logLevel", al.LogLevel.WARNING)
            }(ac), Object.defineProperty(au, "__esModule", {
                    value: !0
                }), Object.defineProperty(au, "DefaultLogger", {
                    enumerable: !0,
                    get: function() {
                        return v.DefaultLogger
                    }
                }), Object.defineProperty(au, "IExternalLogger", {
                    enumerable: !0,
                    get: function() {
                        return p.IExternalLogger
                    }
                }), Object.defineProperty(au, "KameleoonLogger", {
                    enumerable: !0,
                    get: function() {
                        return m.KameleoonLogger
                    }
                }), Object.defineProperty(au, "LogLevel", {
                    enumerable: !0,
                    get: function() {
                        return p.LogLevel
                    }
                }), p = al, m = ac, v = ad,
                function(e) {
                    function t(e, t) {
                        var r = Object.keys(e);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            t && (i = i.filter(function(t) {
                                return Object.getOwnPropertyDescriptor(e, t).enumerable
                            })), r.push.apply(r, i)
                        }
                        return r
                    }

                    function r(e) {
                        for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                            i(e, t, r[t])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                        });
                        return e
                    }

                    function i(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.Requester = void 0;
                    class n {
                        async getClientConfiguration(e, t) {
                            let i = this.urlProvider.getClientConfigurationUrl(e),
                                n = r({
                                    [ao.Header.SdkType]: this.packageInfo.type.toLowerCase(),
                                    [ao.Header.SdkVersion]: this.packageInfo.version
                                }, t && {
                                    [ao.Header.IfModifiedSince]: t
                                }),
                                a = ao.NUMBER_OF_RETRIES + 1;
                            try {
                                let e = {
                                    message: ""
                                };
                                au.KameleoonLogger.debug(tR(), as.HttpMethod.Get, i, n, a);
                                for (let t = 0; t < a; t++) {
                                    let r = await this.sendRequest({
                                        url: i,
                                        requestType: as.RequestType.Configuration,
                                        retryCount: t,
                                        parameters: {
                                            method: as.HttpMethod.Get,
                                            headers: n
                                        }
                                    });
                                    if (r.ok) {
                                        let e = await r.json();
                                        this.logReceivedConfigurationResponse(r.status, i, n);
                                        let t = this.getLastModifiedHeader(r);
                                        return (0, n$.Ok)({
                                            configuration: e,
                                            lastModified: t
                                        })
                                    }
                                    if (304 === r.status) return this.logReceivedConfigurationResponse(r.status, i, n), (0, n$.Ok)({});
                                    if (t === ao.NUMBER_OF_RETRIES) {
                                        if (r.text) {
                                            let t = await r.text();
                                            e = JSON.parse(t)
                                        }
                                        au.KameleoonLogger.error(tM(), {
                                            status: r.status,
                                            message: e.message
                                        }, as.HttpMethod.Get, i, n)
                                    } else await this.logRequestError({
                                        logLevel: au.LogLevel.WARNING,
                                        message: "Failed to get configuration response",
                                        response: r,
                                        method: as.HttpMethod.Get,
                                        url: i
                                    })
                                }
                                return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.MaximumRetriesReached, e.message))
                            } catch (e) {
                                return await this.logRequestError({
                                    logLevel: au.LogLevel.ERROR,
                                    message: "Failed to get configuration response",
                                    error: e,
                                    method: as.HttpMethod.Get,
                                    url: i,
                                    headers: n
                                }), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.ClientConfiguration, e))
                            }
                        }
                        async getRemoteData(e) {
                            let t = this.urlProvider.getRemoteDataUrl(e);
                            au.KameleoonLogger.debug(tj(), as.HttpMethod.Get, t);
                            try {
                                let e = await this.sendRequest({
                                    url: t,
                                    requestType: as.RequestType.RemoteData,
                                    retryCount: 0,
                                    parameters: {
                                        method: as.HttpMethod.Get
                                    }
                                });
                                if (!e.ok) {
                                    if (await this.logRequestError({
                                            logLevel: au.LogLevel.ERROR,
                                            message: "Failed to get remote data response",
                                            response: e,
                                            method: as.HttpMethod.Get,
                                            url: t
                                        }), e.text) {
                                        var r;
                                        let t = await e.text(),
                                            i = null === (r = JSON.parse(t)) || void 0 === r ? void 0 : r.message;
                                        return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, i))
                                    }
                                    return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, "Unknown Reason - no `text()` was found for a response"))
                                }
                                let i = await e.json();
                                return au.KameleoonLogger.debug(tA(), {
                                    status: e.status
                                }, as.HttpMethod.Get, t), (0, n$.Ok)(i)
                            } catch (e) {
                                return await this.logRequestError({
                                    logLevel: au.LogLevel.ERROR,
                                    message: "Failed to get remote data response",
                                    error: e,
                                    method: as.HttpMethod.Get,
                                    url: t
                                }), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, e))
                            }
                        }
                        async getVisitorData(e) {
                            let {
                                visitorCode: t,
                                filters: r,
                                isMappingIdentifier: i
                            } = e, n = this.urlProvider.getVisitorDataUrl({
                                visitorCode: t,
                                filters: r,
                                isMappingIdentifier: i
                            });
                            au.KameleoonLogger.debug(tL(), as.HttpMethod.Get, n);
                            try {
                                let e = await this.sendRequest({
                                    url: n,
                                    requestType: as.RequestType.RemoteData,
                                    retryCount: 0,
                                    parameters: {
                                        method: as.HttpMethod.Get
                                    }
                                });
                                if (!e.ok) {
                                    if (await this.logRequestError({
                                            logLevel: au.LogLevel.ERROR,
                                            message: "Failed to get visitor data response",
                                            response: e,
                                            method: as.HttpMethod.Get,
                                            url: n
                                        }), "function" == typeof e.text) {
                                        let t = await e.text();
                                        if (t) {
                                            var a;
                                            let e = null === (a = JSON.parse(t)) || void 0 === a ? void 0 : a.message;
                                            return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, e))
                                        }
                                    }
                                    return e.status ? (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, "No error message. Error status: ".concat(e.status))) : (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, "Unknown Reason - no text message or error status was found for a response"))
                                }
                                let t = await e.json();
                                return au.KameleoonLogger.debug(tN(), {
                                    status: e.status
                                }, as.HttpMethod.Get, n), (0, n$.Ok)(t)
                            } catch (e) {
                                return await this.logRequestError({
                                    logLevel: au.LogLevel.ERROR,
                                    message: "Failed to get visitor data response",
                                    error: e,
                                    method: as.HttpMethod.Get,
                                    url: n
                                }), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RemoteData, e))
                            }
                        }
                        async track(e, t) {
                            let r = ao.NUMBER_OF_RETRIES + 1,
                                i = this.urlProvider.getTrackingUrl(t);
                            au.KameleoonLogger.debug(tF(), as.HttpMethod.Post, i, e, r, this.trackRetryDelay);
                            for (let t = 0; t < r; t++) {
                                let n;
                                try {
                                    if ((n = await this.sendRequest({
                                            url: i,
                                            retryCount: t,
                                            requestType: as.RequestType.Tracking,
                                            parameters: {
                                                body: e,
                                                method: as.HttpMethod.Post,
                                                headers: {
                                                    [ao.Header.ContentType]: "*/*"
                                                }
                                            }
                                        })).ok) return au.KameleoonLogger.debug(tx(), {
                                        status: n.status
                                    }, as.HttpMethod.Post, i, e), (0, n$.Ok)();
                                    await this.logRequestError({
                                        logLevel: t == ao.NUMBER_OF_RETRIES ? au.LogLevel.ERROR : au.LogLevel.WARNING,
                                        message: "Failed to get tracking response",
                                        response: n,
                                        method: as.HttpMethod.Post,
                                        url: i
                                    })
                                } catch (e) {
                                    await this.logRequestError({
                                        logLevel: t == ao.NUMBER_OF_RETRIES ? au.LogLevel.ERROR : au.LogLevel.WARNING,
                                        message: "Failed to get tracking response",
                                        error: e,
                                        method: as.HttpMethod.Post,
                                        url: i
                                    })
                                }
                                t < r && await new Promise(e => setTimeout(e, this.trackRetryDelay))
                            }
                            return (0, n$.Err)()
                        }
                        async sendRequest(e) {
                            let t, {
                                url: i,
                                requestType: n,
                                retryCount: a,
                                parameters: o
                            } = e;
                            if (this.useAbortController) {
                                let e = new AbortController,
                                    s = setTimeout(() => e.abort(), this.timeout);
                                t = await this.externalRequester.sendRequest({
                                    url: i,
                                    retryCount: a,
                                    requestType: n,
                                    parameters: r(r({}, o), {}, {
                                        signal: e.signal
                                    })
                                }), clearTimeout(s)
                            } else t = await this.externalRequester.sendRequest({
                                url: i,
                                retryCount: a,
                                requestType: n,
                                parameters: o
                            });
                            return t
                        }
                        async logRequestError(e) {
                            let {
                                logLevel: t,
                                message: r,
                                error: i,
                                method: n,
                                url: a,
                                response: o,
                                headers: s
                            } = e;
                            if (i) {
                                let e = "Unknown error";
                                i instanceof Error && (e = i.message), au.KameleoonLogger.log({
                                    level: t,
                                    strings: () => "".concat(r, " with error: ").concat(e, " for request Method: ").concat(n, ", Url: ").concat(a)
                                })
                            } else if (o && au.KameleoonLogger.checkLevel(t)) {
                                let e = await this.parseResponse(o);
                                au.KameleoonLogger.log({
                                    level: t,
                                    strings: () => "".concat(r, " response: Status: '").concat(e.status, "' Message: '").concat(e.message, "' for request Method: ").concat(n, ", Url: '").concat(a, "'") + (s ? ", Headers: ".concat(s) : "")
                                })
                            }
                        }
                        async parseResponse(e) {
                            let t = "";
                            try {
                                if ("function" == typeof e.text) {
                                    let r = await e.text();
                                    r && (t = r)
                                }
                            } catch (e) {}
                            return {
                                status: e.status,
                                message: t
                            }
                        }
                        getLastModifiedHeader(e) {
                            if (e.headers) {
                                let t = ao.Header.LastModified.toLowerCase();
                                for (let [r, i] of e.headers)
                                    if (r.toLowerCase() === t) return i
                            }
                        }
                        logReceivedConfigurationResponse(e, t, r) {
                            au.KameleoonLogger.debug(tU(), {
                                status: e
                            }, as.HttpMethod.Get, t, r)
                        }
                        constructor(e) {
                            let {
                                urlProvider: t,
                                packageInfo: r,
                                externalRequester: n,
                                requestTimeout: a,
                                trackRetryDelay: o,
                                useAbortController: s
                            } = e;
                            i(this, "externalRequester", void 0), i(this, "urlProvider", void 0), i(this, "packageInfo", void 0), i(this, "trackRetryDelay", void 0), i(this, "useAbortController", void 0), i(this, "timeout", void 0), au.KameleoonLogger.debug(tG(), r, a, o, s), this.urlProvider = t, this.useAbortController = s, this.externalRequester = n, this.trackRetryDelay = o, this.packageInfo = r, this.timeout = a, au.KameleoonLogger.debug(tB(), r, a, o, s)
                        }
                    }
                    e.Requester = n
                }(ae);
            var ag = {},
                af = {};
            Object.defineProperty(af, "__esModule", {
                    value: !0
                }), af.Environment = void 0, af.Environment = ((h = {}).Production = "production", h.Staging = "staging", h.Development = "development", h),
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.UrlProvider = void 0;
                    class r {
                        initialize(e) {
                            let {
                                domain: t,
                                siteCode: r,
                                packageInfo: i,
                                environment: n
                            } = e;
                            this.siteCode = r, this.environment = n, this.packageInfo = i, this.ready = !0, this.setDomains(t)
                        }
                        set dataApiDomain(e) {
                            if (!this.isCustomDomain) return void(this.domains[as.UrlType.DataApi] = e);
                            let t = e.split(".")[0],
                                r = this.domains[as.UrlType.DataApi];
                            this.domains[as.UrlType.DataApi] = r.replace(/^[^.]+/, t)
                        }
                        getClientConfigurationUrl(e) {
                            this.isInitialized();
                            let t = "https://".concat(this.domains[as.UrlType.ClientConfiguration], "/v3/"),
                                r = this.environment === af.Environment.Production ? "" : ao.UrlFirstParameter.Environment + encodeURIComponent(this.environment),
                                i = "";
                            return e && (i = r ? ao.UrlParameter.Ts + e : ao.UrlFirstParameter.Ts + e), t + this.siteCode + r + i
                        }
                        getEventSourceUrl() {
                            return this.isInitialized(), "https://".concat(this.domains[as.UrlType.Events], ":8110/").concat(ao.UrlQuery.Sse).concat(this.siteCode)
                        }
                        getRemoteDataUrl(e) {
                            return this.isInitialized(), this.getDataApiUrl(as.DataApiQuery.DataMap) + this.siteCode + ao.UrlParameter.Key + encodeURI(e)
                        }
                        getVisitorDataUrl(e) {
                            let {
                                visitorCode: t,
                                filters: r,
                                isMappingIdentifier: i
                            } = e;
                            this.isInitialized();
                            let {
                                customData: n,
                                previousVisitAmount: a,
                                currentVisit: o,
                                conversions: s,
                                geolocation: u,
                                experiments: l,
                                pageViews: c,
                                device: d,
                                browser: g,
                                operatingSystem: f,
                                kcs: p,
                                personalization: m,
                                visitorCode: v,
                                cbs: h
                            } = r, y = i ? ao.UrlParameter.MappingValue : ao.UrlParameter.VisitorCode, b = n || v ? ao.UrlParameter.CustomData + !0 : "", T = s ? ao.UrlParameter.Conversion + !0 : "", C = u ? ao.UrlParameter.Geolocation + !0 : "", E = l ? ao.UrlParameter.Experiment + !0 : "", O = c ? ao.UrlParameter.Page + !0 : "", D = ao.UrlParameter.StaticData + !0, P = o ? ao.UrlParameter.CurrentVisit + !0 : "", S = p ? ao.UrlParameter.Kcs + !0 : "", I = m ? ao.UrlParameter.Personalization + !0 : "", V = "number" == typeof a ? ao.UrlParameter.MaxNumberPreviousVisits + a : ao.UrlParameter.MaxNumberPreviousVisits + 1, _ = h ? ao.UrlParameter.Cbs + !0 : "";
                            return this.getDataApiUrl(as.DataApiQuery.VisitData) + this.siteCode + y + t + V + b + T + C + E + O + D + P + S + I + _
                        }
                        getTrackingUrl(e) {
                            this.isInitialized();
                            let {
                                type: t,
                                version: r
                            } = this.packageInfo, i = this.getDataApiUrl(as.DataApiQuery.VisitEvent) + this.siteCode + ao.UrlParameter.SdkName + t.toLowerCase() + ao.UrlParameter.SdkVersion + r;
                            return e && (i += ao.UrlParameter.BodyUa + !0), i
                        }
                        isInitialized() {
                            if (!this.ready) throw Error("UrlProvider is not initialized")
                        }
                        getDataApiUrl(e) {
                            if (!this.domains[as.UrlType.DataApi]) throw Error("Data API domain is not set");
                            let t = "https://".concat(this.domains[as.UrlType.DataApi]);
                            return e === as.DataApiQuery.VisitEvent ? "".concat(t, "/").concat(ao.UrlTracking.Visit + ao.UrlQuery.Events) : e === as.DataApiQuery.VisitData ? "".concat(t, "/").concat(ao.UrlTracking.Visit + ao.UrlQuery.Visitor) : e === as.DataApiQuery.DataMap ? "".concat(t, "/").concat(ao.UrlTracking.Map + ao.UrlQuery.Map) : void 0
                        }
                        setDomains(e) {
                            e && (this.isCustomDomain = !0, this.domains[as.UrlType.DataApi] = "data." + e, this.domains[as.UrlType.Events] = "events." + e, this.domains[as.UrlType.ClientConfiguration] = "sdk-config." + e)
                        }
                        constructor() {
                            t(this, "ready", !1), t(this, "isCustomDomain", !1), t(this, "domains", ao.DEFAULT_DOMAINS), t(this, "siteCode", void 0), t(this, "environment", void 0), t(this, "packageInfo", void 0)
                        }
                    }
                    e.UrlProvider = r
                }(ag), Object.defineProperty(n7, "__esModule", {
                    value: !0
                }), Object.defineProperty(n7, "DEFAULT_DOMAINS", {
                    enumerable: !0,
                    get: function() {
                        return T.DEFAULT_DOMAINS
                    }
                }), Object.defineProperty(n7, "DomainType", {
                    enumerable: !0,
                    get: function() {
                        return C.DomainType
                    }
                }), Object.defineProperty(n7, "GetVisitorDataResultType", {
                    enumerable: !0,
                    get: function() {
                        return C.GetVisitorDataResultType
                    }
                }), Object.defineProperty(n7, "Header", {
                    enumerable: !0,
                    get: function() {
                        return T.Header
                    }
                }), Object.defineProperty(n7, "HeadersType", {
                    enumerable: !0,
                    get: function() {
                        return C.HeadersType
                    }
                }), Object.defineProperty(n7, "HttpMethod", {
                    enumerable: !0,
                    get: function() {
                        return C.HttpMethod
                    }
                }), Object.defineProperty(n7, "IExternalRequester", {
                    enumerable: !0,
                    get: function() {
                        return C.IExternalRequester
                    }
                }), Object.defineProperty(n7, "IUrlProvider", {
                    enumerable: !0,
                    get: function() {
                        return b.IUrlProvider
                    }
                }), Object.defineProperty(n7, "KameleoonResponseType", {
                    enumerable: !0,
                    get: function() {
                        return C.KameleoonResponseType
                    }
                }), Object.defineProperty(n7, "NUMBER_OF_RETRIES", {
                    enumerable: !0,
                    get: function() {
                        return T.NUMBER_OF_RETRIES
                    }
                }), Object.defineProperty(n7, "RequestParametersType", {
                    enumerable: !0,
                    get: function() {
                        return C.RequestParametersType
                    }
                }), Object.defineProperty(n7, "RequestType", {
                    enumerable: !0,
                    get: function() {
                        return C.RequestType
                    }
                }), Object.defineProperty(n7, "Requester", {
                    enumerable: !0,
                    get: function() {
                        return y.Requester
                    }
                }), Object.defineProperty(n7, "RetryCountType", {
                    enumerable: !0,
                    get: function() {
                        return C.RetryCountType
                    }
                }), Object.defineProperty(n7, "SendRequestParametersType", {
                    enumerable: !0,
                    get: function() {
                        return C.SendRequestParametersType
                    }
                }), Object.defineProperty(n7, "StaticDataEventType", {
                    enumerable: !0,
                    get: function() {
                        return C.StaticDataEventType
                    }
                }), Object.defineProperty(n7, "UrlEventType", {
                    enumerable: !0,
                    get: function() {
                        return T.UrlEventType
                    }
                }), Object.defineProperty(n7, "UrlFirstParameter", {
                    enumerable: !0,
                    get: function() {
                        return T.UrlFirstParameter
                    }
                }), Object.defineProperty(n7, "UrlParameter", {
                    enumerable: !0,
                    get: function() {
                        return T.UrlParameter
                    }
                }), Object.defineProperty(n7, "UrlProvider", {
                    enumerable: !0,
                    get: function() {
                        return b.UrlProvider
                    }
                }), Object.defineProperty(n7, "UrlQuery", {
                    enumerable: !0,
                    get: function() {
                        return T.UrlQuery
                    }
                }), Object.defineProperty(n7, "UrlType", {
                    enumerable: !0,
                    get: function() {
                        return C.UrlType
                    }
                }), Object.defineProperty(n7, "VisitType", {
                    enumerable: !0,
                    get: function() {
                        return C.VisitType
                    }
                }), y = ae, b = ag, T = ao, C = as, Object.defineProperty(n9, "__esModule", {
                    value: !0
                }), n9.VariableType = n9.TrackingStatus = n9.Milliseconds = void 0, n9.VariableType = ((E = {}).BOOLEAN = "BOOLEAN", E.NUMBER = "NUMBER", E.STRING = "STRING", E.JSON = "JSON", E.JS = "JS", E.CSS = "CSS", E), n9.TrackingStatus = ((O = {}).Sent = "sent", O.Unsent = "unsent", O.Pending = "pending", O), n9.Milliseconds = ((D = {})[D.Second = 1e3] = "Second", D[D.Minute = 60 * D.Second] = "Minute", D[D.Hour = 60 * D.Minute] = "Hour", D[D.Day = 24 * D.Hour] = "Day", D[D.Week = 7 * D.Day] = "Week", D[D.Month = 30 * D.Day] = "Month", D),
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.CacheManager = void 0;
                    class r {
                        add(e) {
                            let {
                                key: t,
                                data: r,
                                lifetime: i
                            } = e;
                            au.KameleoonLogger.debug(tH(), t, r, i), null === this.intervalId && this.activate();
                            let n = i * n9.Milliseconds.Second,
                                a = {
                                    data: r,
                                    expirationTime: Date.now() + n
                                };
                            this.cacheMap.set(t, a), au.KameleoonLogger.debug(tq(), t, r, i)
                        }
                        getAliveItem(e) {
                            au.KameleoonLogger.debug(tz(), e);
                            let t = this.cacheMap.get(e);
                            if (t && t.expirationTime >= Date.now()) {
                                let r = t.data;
                                return au.KameleoonLogger.debug(tW(), e, r), r
                            }
                            return t && this.cacheMap.delete(e), au.KameleoonLogger.debug(tY(), e), null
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
                        constructor(e) {
                            t(this, "cacheMap", new Map), t(this, "intervalId", null), t(this, "cleanupTimeout", void 0), this.cleanupTimeout = e * n9.Milliseconds.Second
                        }
                    }
                    e.CacheManager = r
                }(n8);
            var ap = {};
            Object.defineProperty(ap, "__esModule", {
                value: !0
            }), Object.defineProperty(n3, "__esModule", {
                value: !0
            }), Object.defineProperty(n3, "AddParametersType", {
                enumerable: !0,
                get: function() {
                    return S.AddParametersType
                }
            }), Object.defineProperty(n3, "CacheManager", {
                enumerable: !0,
                get: function() {
                    return P.CacheManager
                }
            }), P = n8, S = ap;
            var am = {},
                av = {};
            Object.defineProperty(av, "__esModule", {
                value: !0
            }), av.UpdateType = av.RuleType = av.FeatureStatus = av.FeatureFlagSdkLanguageType = av.CustomDataScope = av.ConsentType = void 0, av.UpdateType = ((I = {})[I.Polling = 0] = "Polling", I[I.RealTime = 1] = "RealTime", I), av.RuleType = ((V = {}).TARGETED_DELIVERY = "TARGETED_DELIVERY", V.EXPERIMENTATION = "EXPERIMENTATION", V), av.FeatureFlagSdkLanguageType = ((_ = {}).ANDROID = "ANDROID", _.SWIFT = "SWIFT", _.JAVA = "JAVA", _.CSHARP = "CSHARP", _.NODEJS = "NODEJS", _.PHP = "PHP", _.RUBY = "RUBY", _.GO = "GO", _.FLUTTER = "FLUTTER", _.REACTJS = "REACTJS", _), av.FeatureStatus = ((w = {}).ACTIVATED = "ACTIVATED", w.DEACTIVATED = "DEACTIVATED", w.SCHEDULED = "SCHEDULED", w), av.CustomDataScope = ((K = {}).Visit = "VISIT", K.Visitor = "VISITOR", K.Page = "Page", K), av.ConsentType = ((k = {}).Required = "REQUIRED", k.NotRequired = "NOT_REQUIRED", k);
            var ah = {},
                ay = {},
                ab = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.EventManager = void 0;
                class t {
                    addEventHandler(e, t) {
                        this.eventHandlers || (this.eventHandlers = new Map), this.eventHandlers.set(e, t)
                    }
                    fireEvent(e, t) {
                        var r;
                        let i = null === (r = this.eventHandlers) || void 0 === r ? void 0 : r.get(e);
                        i && t && i(t)
                    }
                    constructor() {
                        var e, t, r;
                        t = void 0, (e = "symbol" == typeof(r = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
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
                }
                e.EventManager = t
            }(ab);
            var aT = {};
            Object.defineProperty(aT, "__esModule", {
                value: !0
            }), aT.EventType = void 0, aT.EventType = ((R = {}).Evaluation = "evaluation", R.ConfigurationUpdate = "configurationUpdate", R), Object.defineProperty(ay, "__esModule", {
                value: !0
            }), Object.defineProperty(ay, "ConfigurationUpdateEventDataType", {
                enumerable: !0,
                get: function() {
                    return j.ConfigurationUpdateEventDataType
                }
            }), Object.defineProperty(ay, "EvaluationEventDataType", {
                enumerable: !0,
                get: function() {
                    return j.EvaluationEventDataType
                }
            }), Object.defineProperty(ay, "EventCallbackType", {
                enumerable: !0,
                get: function() {
                    return j.EventCallbackType
                }
            }), Object.defineProperty(ay, "EventDataType", {
                enumerable: !0,
                get: function() {
                    return j.EventDataType
                }
            }), Object.defineProperty(ay, "EventManager", {
                enumerable: !0,
                get: function() {
                    return M.EventManager
                }
            }), Object.defineProperty(ay, "EventType", {
                enumerable: !0,
                get: function() {
                    return j.EventType
                }
            }), M = ab, j = aT;
            var aC = {};
            Object.defineProperty(aC, "__esModule", {
                value: !0
            }), aC.DEFAULT_CONFIGURATION_DATA = aC.DEFAULT_CLIENT_CONFIGURATION = void 0, aC.DEFAULT_CONFIGURATION_DATA = {
                customData: [],
                configuration: {
                    realTimeUpdate: !1,
                    consentType: av.ConsentType.NotRequired,
                    dataApiDomain: "data.kameleoon.io"
                }
            }, aC.DEFAULT_CLIENT_CONFIGURATION = {
                customData: [],
                featureFlags: [],
                configuration: {
                    realTimeUpdate: !1,
                    consentType: av.ConsentType.NotRequired,
                    dataApiDomain: "data.kameleoon.io"
                }
            };
            var aE = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.MEGroup = void 0;
                class t {
                    getFeatureFlagByHash(e) {
                        let t = Math.floor(e * this._featureFlags.length);
                        return t = Math.min(t, this._featureFlags.length - 1), this._featureFlags[t]
                    }
                    get featureFlags() {
                        return this._featureFlags
                    }
                    constructor(e) {
                        var t, r, i;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "_featureFlags", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this._featureFlags = e.slice().sort((e, t) => e.id - t.id)
                    }
                }
                e.MEGroup = t
            }(aE),
            function(e) {
                function t(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }

                function r(e) {
                    for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                        i(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    });
                    return e
                }

                function i(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ClientConfiguration = void 0;
                class n {
                    async initialize() {
                        if (au.KameleoonLogger.debug("CALL: ClientConfiguration.initialize()"), this.readStorageData(), this.checkShouldUpdate()) {
                            let e = await this.updateClientConfiguration();
                            if (!e.ok) return au.KameleoonLogger.error("Error occurred during client configuration update"), e;
                            if (e.data) return au.KameleoonLogger.debug("RETURN: ClientConfiguration.initialize()"), (0, n$.Ok)()
                        }
                        return this.updateType !== av.UpdateType.RealTime || this.eventSource.isOpen ? this.updateType === av.UpdateType.Polling && this.handlePollingUpdates() : this.handleRealTimeUpdates(), au.KameleoonLogger.debug("RETURN: ClientConfiguration.initialize()"), (0, n$.Ok)()
                    }
                    cleanupHandlers() {
                        this.eventSource.isOpen && this.eventSource.close(), this.updateConfigurationIntervalId && clearInterval(this.updateConfigurationIntervalId)
                    }
                    handleRealTimeUpdates() {
                        this.cleanupHandlers(), this.eventSource.open(e => {
                            this.updateClientConfiguration(e).then(t => {
                                t.ok && this.eventManager.fireEvent(ay.EventType.ConfigurationUpdate, {
                                    timestamp: e
                                })
                            })
                        }), this.eventSource.onError(e => {
                            au.KameleoonLogger.error(tX(), e), this.updateType = av.UpdateType.Polling, this.handlePollingUpdates()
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
                                t.segment && !e.has(t.segment.id.toString()) && e.set(t.segment.id.toString(), t.segment)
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
                                    id: i,
                                    experimentId: n,
                                    variationByExposition: a
                                } = r, o = new Map;
                                a.forEach(e => {
                                    let {
                                        variationKey: t,
                                        variationId: r
                                    } = e;
                                    "number" == typeof r && o.set(t, r)
                                }), t.set(i, {
                                    featureId: e.id,
                                    experimentId: n,
                                    variations: o
                                })
                            }
                        return this.mappedRules = t, t
                    }
                    get experimentMap() {
                        var e;
                        if (null !== (e = this.mappedExperiments) && void 0 !== e && e.size) return this.mappedExperiments;
                        let t = new Map;
                        for (let e of this.featureFlags.values())
                            for (let r of e.rules) {
                                let {
                                    experimentId: e,
                                    variationByExposition: i
                                } = r, n = new Map;
                                i.forEach(e => {
                                    let {
                                        variationKey: t,
                                        variationId: r
                                    } = e;
                                    "number" == typeof r && n.set(t, r)
                                }), t.set(e, {
                                    type: r.type,
                                    variations: n
                                })
                            }
                        return this.mappedExperiments = t, t
                    }
                    get holdout() {
                        return this.holdoutData
                    }
                    get meGroups() {
                        return this.meGroupsData
                    }
                    get isConsentRequired() {
                        return this.configuration.consentType === av.ConsentType.Required
                    }
                    get hasAnyTargetedDeliveryRule() {
                        if (null !== this.isTargetedDeliveryRule) return this.isTargetedDeliveryRule;
                        for (let e of this.featureFlags.values())
                            if (e.environmentEnabled && e.rules.some(e => e.type === av.RuleType.TARGETED_DELIVERY)) return !0;
                        return !1
                    }
                    checkShouldUpdate() {
                        let {
                            configuration: e
                        } = this.configurationData;
                        return this.updateType = e.realTimeUpdate ? av.UpdateType.RealTime : av.UpdateType.Polling, !this.featureFlags.size || this.lastUpdate.getTime() < Date.now() - this.updateInterval
                    }
                    readStorageData() {
                        au.KameleoonLogger.debug("CALL: ClientConfiguration.readStorageData()");
                        let e = this.storage.read();
                        if (e.ok) {
                            let {
                                data: t,
                                lastUpdate: r,
                                lastModified: i,
                                requestTime: n
                            } = e.data;
                            this.updateConfigurationData(t, !1), this.lastUpdate = new Date(Date.parse(r)), this.lastModified = i, this.requestTime = n
                        }
                        au.KameleoonLogger.debug(tJ(), e.ok)
                    }
                    async updateClientConfiguration(e) {
                        let t = Date.now();
                        if (this.requestTime && !e && !this.externalPackageInfo.isServer) {
                            if (t - this.requestTime <= this.CACHE_REVALIDATE_PERIOD) return setTimeout(async () => {
                                let e = await this.requester.getClientConfiguration(void 0, this.lastModified);
                                await this.applyNewConfigurationDataFromResponse(e)
                            }, 0), (0, n$.Ok)(!1);
                            au.KameleoonLogger.debug(tQ())
                        }
                        let r = await this.requester.getClientConfiguration(e, this.lastModified);
                        return this.applyNewConfigurationDataFromResponse(r)
                    }
                    async applyNewConfigurationDataFromResponse(e) {
                        var t, r;
                        if (this.requestTime = Date.now(), !e.ok) return this.featureFlags.size ? (au.KameleoonLogger.error("Error occurred while updating configuration. Existing configuration will be used as a fallback."), (0, n$.Ok)(!0)) : e;
                        if (void 0 === e.data.configuration) return this.updateStorageData(), (0, n$.Ok)(!1);
                        let i = e.data.configuration;
                        this.updateConfigurationData(i, !0), this.dataManager.clearTrees(), null === (t = this.mappedRules) || void 0 === t || t.clear(), null === (r = this.experimentMap) || void 0 === r || r.clear(), this.isTargetedDeliveryRule = null, e.data.lastModified && (this.lastModified = e.data.lastModified);
                        let n = this.updateStorageData();
                        if (!n.ok) return n;
                        let a = i.configuration.realTimeUpdate ? av.UpdateType.RealTime : av.UpdateType.Polling,
                            o = a !== this.updateType;
                        return o && (this.updateType = a, au.KameleoonLogger.info(tZ(), av.UpdateType[a]), await this.initialize()), (0, n$.Ok)(o)
                    }
                    updateConfigurationData(e) {
                        let t = !(1 < arguments.length && void 0 !== arguments[1]) || arguments[1],
                            {
                                configuration: r,
                                featureFlags: i,
                                customData: n,
                                holdout: a,
                                segments: o
                            } = e,
                            s = null,
                            u = null;
                        if (t && (s = o ? new Map(o.map(e => [e.id.toString(), e])) : null, null != n && n.length))
                            for (let e of (u = new Map, n))
                                if (void 0 !== e.id) u.set(e.id, e.index);
                                else {
                                    u = null;
                                    break
                                }
                        let l = new Map;
                        for (let e of i) l.set(e.featureKey, e), t && (this.updateFeatureFlagSegments(e, s), this.updateFeatureFlagBucketingCustomDataId(e, u));
                        this.featureFlagsData = l, null != n && n.length && (this.dataManager.customDataIndexes = n), this.meGroupsData = this.makeMEGroups(i), this.holdoutData = null != a ? a : null, this.configurationData = {
                            configuration: r,
                            customData: n,
                            holdout: a
                        }, this.urlProvider.dataApiDomain = e.configuration.dataApiDomain, this.updateConsentRequired(), this.segmentsData = s
                    }
                    updateFeatureFlagSegments(e, t) {
                        null !== t && e.rules.forEach(e => {
                            var r;
                            let i = e.segmentId;
                            e.segment = null == i ? null : null !== (r = t.get(i.toString())) && void 0 !== r ? r : null
                        })
                    }
                    updateFeatureFlagBucketingCustomDataId(e, t) {
                        let r = e.bucketingCustomDataId;
                        null != r && t && (e.bucketingCustomDataIndex = t.get(r))
                    }
                    makeMEGroups(e) {
                        let t = new Map;
                        e.forEach(e => {
                            let r = e.mutuallyExclusiveGroup;
                            if (r) {
                                let i = t.get(r);
                                i ? i.push(e) : t.set(r, [e])
                            }
                        });
                        let r = new Map;
                        return t.forEach((e, t) => {
                            r.set(t, new aE.MEGroup(e))
                        }), r
                    }
                    updateStorageData() {
                        this.lastUpdate = new Date;
                        let e = {
                            data: r(r({}, this.configurationData), {}, {
                                featureFlags: Array.from(this.featureFlags.values())
                            }),
                            lastUpdate: this.lastUpdate.toString(),
                            lastModified: this.lastModified,
                            requestTime: this.requestTime
                        };
                        return this.storage.write(e)
                    }
                    updateConsentRequired() {
                        this.visitorCodeManager.consentRequired = this.isConsentRequired && !this.hasAnyTargetedDeliveryRule
                    }
                    constructor(e) {
                        let {
                            updateInterval: t,
                            urlProvider: r,
                            storage: n,
                            requester: a,
                            dataManager: o,
                            eventSource: s,
                            externalVisitorCodeManager: u,
                            eventManager: l,
                            externalPackageInfo: c
                        } = e;
                        i(this, "updateConfigurationIntervalId", null), i(this, "updateType", av.UpdateType.Polling), i(this, "configurationData", aC.DEFAULT_CLIENT_CONFIGURATION), i(this, "featureFlagsData", new Map), i(this, "isTargetedDeliveryRule", null), i(this, "segmentsData", null), i(this, "holdoutData", null), i(this, "meGroupsData", new Map), i(this, "updateInterval", void 0), i(this, "lastUpdate", void 0), i(this, "storage", void 0), i(this, "requester", void 0), i(this, "eventSource", void 0), i(this, "mappedRules", null), i(this, "mappedExperiments", null), i(this, "dataManager", void 0), i(this, "visitorCodeManager", void 0), i(this, "eventManager", void 0), i(this, "urlProvider", void 0), i(this, "lastModified", void 0), i(this, "requestTime", void 0), i(this, "externalPackageInfo", void 0), i(this, "CACHE_REVALIDATE_PERIOD", 6 * n9.Milliseconds.Hour), this.urlProvider = r, this.requester = a, this.updateInterval = t, this.lastUpdate = new Date, this.storage = n, this.dataManager = o, this.eventManager = l, this.visitorCodeManager = u, this.eventSource = s, this.externalPackageInfo = c
                    }
                }
                e.ClientConfiguration = n
            }(ah), Object.defineProperty(am, "__esModule", {
                value: !0
            }), Object.defineProperty(am, "ClientConfiguration", {
                enumerable: !0,
                get: function() {
                    return L.ClientConfiguration
                }
            }), Object.defineProperty(am, "ClientConfigurationDataType", {
                enumerable: !0,
                get: function() {
                    return A.ClientConfigurationDataType
                }
            }), Object.defineProperty(am, "ConfigurationDataType", {
                enumerable: !0,
                get: function() {
                    return A.ConfigurationDataType
                }
            }), Object.defineProperty(am, "ConsentType", {
                enumerable: !0,
                get: function() {
                    return A.ConsentType
                }
            }), Object.defineProperty(am, "CustomDataConfigurationType", {
                enumerable: !0,
                get: function() {
                    return A.CustomDataConfigurationType
                }
            }), Object.defineProperty(am, "CustomDataScope", {
                enumerable: !0,
                get: function() {
                    return A.CustomDataScope
                }
            }), Object.defineProperty(am, "FeatureFlagType", {
                enumerable: !0,
                get: function() {
                    return A.FeatureFlagType
                }
            }), Object.defineProperty(am, "FeatureVariableType", {
                enumerable: !0,
                get: function() {
                    return A.FeatureVariableType
                }
            }), Object.defineProperty(am, "JSONType", {
                enumerable: !0,
                get: function() {
                    return A.JSONType
                }
            }), Object.defineProperty(am, "JSONValue", {
                enumerable: !0,
                get: function() {
                    return A.JSONValue
                }
            }), Object.defineProperty(am, "RuleItemType", {
                enumerable: !0,
                get: function() {
                    return A.RuleItemType
                }
            }), Object.defineProperty(am, "RuleType", {
                enumerable: !0,
                get: function() {
                    return A.RuleType
                }
            }), Object.defineProperty(am, "VariationByExpositionType", {
                enumerable: !0,
                get: function() {
                    return A.VariationByExpositionType
                }
            }), A = av, L = ah;
            var aO = {},
                aD = {},
                aP = {},
                aS = {},
                aI = {},
                aV = {};
            Object.defineProperty(aV, "__esModule", {
                    value: !0
                }), aV.constructTypeMap = function(e) {
                    return Object.fromEntries(Object.entries(e).map(e => {
                        let [t, r] = e;
                        return [r, t]
                    }))
                },
                function(e) {
                    var t, r, i, n;
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.OperatingSystemTypeMap = e.OperatingSystemType = e.OperatingSystemIndexMap = e.KameleoonData = e.DeviceType = e.BrowserTypeMap = e.BrowserType = e.BrowserIndexMap = void 0, e.KameleoonData = ((t = {}).UniqueIdentifier = "uniqueIdentifier", t.CustomData = "customData", t.PageView = "pageView", t.GeolocationData = "geolocation", t.Browser = "browser", t.Conversion = "conversion", t.Cookie = "cookie", t.Device = "device", t.OperatingSystem = "operatingSystem", t.UserAgent = "userAgent", t.ApplicationVersion = "applicationVersion", t.VisitsData = "visitsData", t.KameleoonConversionScore = "kameleoonConversionScore", t.Personalization = "personalization", t.CBScores = "cbScores", t), e.DeviceType = ((r = {}).Phone = "PHONE", r.Tablet = "TABLET", r.Desktop = "DESKTOP", r);
                    let a = e.OperatingSystemType = ((i = {}).WindowsPhone = "WINDOWS_PHONE", i.Windows = "WINDOWS", i.Android = "ANDROID", i.Linux = "LINUX", i.Mac = "MAC", i.IOS = "IOS", i),
                        o = e.BrowserType = ((n = {}).Chrome = "CHROME", n.InternetExplorer = "IE", n.Firefox = "FIREFOX", n.Safari = "SAFARI", n.Opera = "OPERA", n.Other = "OTHER", n),
                        s = e.OperatingSystemIndexMap = {
                            [a.Windows]: 0,
                            [a.Mac]: 1,
                            [a.IOS]: 2,
                            [a.Linux]: 3,
                            [a.Android]: 4,
                            [a.WindowsPhone]: 5
                        };
                    e.OperatingSystemTypeMap = (0, aV.constructTypeMap)(s);
                    let u = e.BrowserIndexMap = {
                        [o.Chrome]: 0,
                        [o.InternetExplorer]: 1,
                        [o.Firefox]: 2,
                        [o.Safari]: 3,
                        [o.Opera]: 4,
                        [o.Other]: 5
                    };
                    e.BrowserTypeMap = (0, aV.constructTypeMap)(u)
                }(aI);
            var a_ = {};
            Object.defineProperty(a_, "__esModule", {
                value: !0
            }), a_.WAREHOUSE_AUDIENCE_KEY = a_.SdkLanguageType = a_.OFF_VARIATION_KEY = a_.IN_HOLDOUT_VARIATION_KEY = a_.DEFAULT_VISITOR_DATA_FILTERS = a_.CACHE_ITEM_LIFETIME = a_.CACHE_CLEANUP_TIMEOUT = void 0, a_.OFF_VARIATION_KEY = "off", a_.WAREHOUSE_AUDIENCE_KEY = "warehouseAudiences", a_.CACHE_CLEANUP_TIMEOUT = 10, a_.CACHE_ITEM_LIFETIME = 5, a_.IN_HOLDOUT_VARIATION_KEY = "in-holdout", a_.SdkLanguageType = ((N = {}).ANDROID = "ANDROID", N.IOS = "IOS", N.JAVA = "JAVA", N.CSHARP = "CSHARP", N.NODEJS = "NODEJS", N.PHP = "PHP", N.RUBY = "RUBY", N.GO = "GO", N.FLUTTER = "FLUTTER", N.REACT = "REACT", N.PYTHON = "PYTHON", N.JAVASCRIPT = "JAVASCRIPT", N.RUST = "RUST", N), a_.DEFAULT_VISITOR_DATA_FILTERS = {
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
                kcs: !1,
                visitorCode: !0,
                personalization: !1
            };
            var aw = {};
            Object.defineProperty(aw, "__esModule", {
                value: !0
            }), aw.VisitorType = aw.VersionMatchType = aw.ValueMatchType = aw.TargetingType = aw.Operator = aw.NameMatchType = aw.MatchTypeVariation = aw.MatchTypeTest = aw.MatchType = aw.CampaignType = void 0, aw.Operator = ((F = {}).And = "AND", F.Or = "OR", F), aw.ValueMatchType = ((x = {}).TRUE = "TRUE", x.FALSE = "FALSE", x.EXACT = "EXACT", x.CONTAINS = "CONTAINS", x.REGULAR_EXPRESSION = "REGULAR_EXPRESSION", x.EQUAL = "EQUAL", x.LOWER = "LOWER", x.GREATER = "GREATER", x.UNDEFINED = "UNDEFINED", x.AMONG_VALUES = "AMONG_VALUES", x.RANGE = "RANGE", x), aw.VisitorType = ((U = {}).NEW = "NEW", U.RETURNING = "RETURNING", U), aw.MatchTypeVariation = ((G = {}).ANY = "ANY", G.EXACT = "EXACT", G), aw.MatchTypeTest = ((B = {}).ALL = "ALL", B.TEST = "TEST", B.PERSO = "PERSO", B), aw.CampaignType = ((H = {}).Experiment = "EXPERIMENT", H.Personalization = "PERSONALIZATION", H.Any = "ANY", H), aw.MatchType = ((q = {}).EXACT = "EXACT", q.CONTAINS = "CONTAINS", q.REGULAR_EXPRESSION = "REGULAR_EXPRESSION", q.GREATER = "GREATER", q.EQUAL = "EQUAL", q.LOWER = "LOWER", q), aw.VersionMatchType = ((z = {}).GREATER = "GREATER", z.EQUAL = "EQUAL", z.LOWER = "LOWER", z), aw.NameMatchType = ((W = {}).EXACT = "EXACT", W.CONTAINS = "CONTAINS", W.REGULAR_EXPRESSION = "REGULAR_EXPRESSION", W.OPTIONAL = "OPTIONAL", W), aw.TargetingType = ((Y = {}).PAGE_URL = "PAGE_URL", Y.PAGE_TITLE = "PAGE_TITLE", Y.LANDING_PAGE = "LANDING_PAGE", Y.ORIGIN = "ORIGIN", Y.ORIGIN_TYPE = "ORIGIN_TYPE", Y.REFERRERS = "REFERRERS", Y.NEW_VISITORS = "NEW_VISITORS", Y.INTERESTS = "INTERESTS", Y.BROWSER_LANGUAGE = "BROWSER_LANGUAGE", Y.GEOLOCATION = "GEOLOCATION", Y.DEVICE_TYPE = "DEVICE_TYPE", Y.SCREEN_DIMENSION = "SCREEN_DIMENSION", Y.VISITOR_IP = "VISITOR_IP", Y.AD_BLOCKER = "AD_BLOCKER", Y.PREVIOUS_PAGE = "PREVIOUS_PAGE", Y.KEY_PAGES = "KEY_PAGES", Y.PAGE_VIEWS = "PAGE_VIEWS", Y.FIRST_VISIT = "FIRST_VISIT", Y.LAST_VISIT = "LAST_VISIT", Y.ACTIVE_SESSION = "ACTIVE_SESSION", Y.TIME_SINCE_PAGE_LOAD = "TIME_SINCE_PAGE_LOAD", Y.SAME_DAY_VISITS = "SAME_DAY_VISITS", Y.VISITS = "VISITS", Y.VISITS_BY_PAGE = "VISITS_BY_PAGE", Y.VISITOR_CODE = "VISITOR_CODE", Y.SDK_LANGUAGE = "SDK_LANGUAGE", Y.INTERNAL_SEARCH_KEYWORDS = "INTERNAL_SEARCH_KEYWORDS", Y.TABS_ON_SITE = "TABS_ON_SITE", Y.CONVERSION_PROBABILITY = "CONVERSION_PROBABILITY", Y.HEAT_SLICE = "HEAT_SLICE", Y.SKY_STATUS = "SKY_STATUS", Y.TEMPERATURE = "TEMPERATURE", Y.DAY_NIGHT = "DAY_NIGHT", Y.FORECAST_SKY_STATUS = "FORECAST_SKY_STATUS", Y.FORECAST_TEMPERATURE = "FORECAST_TEMPERATURE", Y.DAY_OF_WEEK = "DAY_OF_WEEK", Y.TIME_RANGE = "TIME_RANGE", Y.HOUR_MINUTE_RANGE = "HOUR_MINUTE_RANGE", Y.JS_CODE = "JS_CODE", Y.COOKIE = "COOKIE", Y.EVENT = "EVENT", Y.BROWSER = "BROWSER", Y.OPERATING_SYSTEM = "OPERATING_SYSTEM", Y.DOM_ELEMENT = "DOM_ELEMENT", Y.MOUSE_OUT = "MOUSE_OUT", Y.TARGET_EXPERIMENT = "TARGET_EXPERIMENT", Y.TARGET_FEATURE_FLAG = "TARGET_FEATURE_FLAG", Y.TARGET_PERSONALIZATION = "TARGET_PERSONALIZATION", Y.EXCLUSIVE_EXPERIMENT = "EXCLUSIVE_EXPERIMENT", Y.CONVERSIONS = "CONVERSIONS", Y.CUSTOM_DATUM = "CUSTOM_DATUM", Y.YSANCE_SEGMENT = "YSANCE_SEGMENT", Y.SEGMENT = "SEGMENT", Y.YSANCE_ATTRIBUT = "YSANCE_ATTRIBUT", Y.TEALIUM_BADGE = "TEALIUM_BADGE", Y.TEALIUM_AUDIENCE = "TEALIUM_AUDIENCE", Y.PRICE_OF_DISPLAYED_PAGE = "PRICE_OF_DISPLAYED_PAGE", Y.NUMBER_OF_VISITED_PAGES = "NUMBER_OF_VISITED_PAGES", Y.VISITED_PAGES = "VISITED_PAGES", Y.CUSTOM = "CUSTOM", Y.EXPLICIT_TRIGGER = "EXPLICIT_TRIGGER", Y.APPLICATION_VERSION = "APPLICATION_VERSION", Y);
            var aK = {};
            Object.defineProperty(aK, "__esModule", {
                value: !0
            }), aK.TimeUnit = aK.Order = void 0, aK.TimeUnit = ((X = {}).Minute = "MINUTE", X.Hour = "HOUR", X.Day = "DAY", X.Week = "WEEK", X.Month = "MONTH", X), aK.Order = ((J = {}).Ascending = "asc", J.Descending = "desc", J);
            var ak = {};
            Object.defineProperty(ak, "__esModule", {
                value: !0
            }), ak.VISITOR_VISIT_MAX_LENGTH = ak.SECRET_VISIBLE_LENGTH = ak.REGEX_DOMAIN = ak.NONCE_LENGTH = ak.LOCALHOST = ak.HTTPS = ak.HTTP = ak.HIDDEN_SECRET_CHAR = ak.HEX_CHARACTERS = void 0, ak.HEX_CHARACTERS = "0123456789ABCDEF", ak.NONCE_LENGTH = 16, ak.HTTP = "http://", ak.HTTPS = "https://", ak.LOCALHOST = "localhost", ak.REGEX_DOMAIN = /^(\.?(([a-zA-Z\d][a-zA-Z\d-]*[a-zA-Z\d])|[a-zA-Z\d]))(\.(([a-zA-Z\d][a-zA-Z\d-]*[a-zA-Z\d])|[a-zA-Z\d])){1,126}$/, ak.HIDDEN_SECRET_CHAR = "*", ak.SECRET_VISIBLE_LENGTH = 4, ak.VISITOR_VISIT_MAX_LENGTH = 26;
            var aR = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Validator = void 0;
                class t {
                    static validateVersion(e) {
                        let t = e.split(".").map(e => parseInt(e, 10));
                        for (; 3 > t.length;) t.push(0);
                        return t.some(e => isNaN(e)) ? (0, n$.Err)(new at.KameleoonError(at.KameleoonException.SemanticVersionParse, e)) : (0, n$.Ok)(t.slice(0, 3))
                    }
                    static validateDomain(e) {
                        return e ? (e = t.checkAndTrimProtocol(e.toLowerCase()), ak.REGEX_DOMAIN.test(e) || e === ak.LOCALHOST || au.KameleoonLogger.error(t$(), e), (0, n$.Ok)(e)) : (0, n$.Err)()
                    }
                    static validateNetworkDomain(e) {
                        return e ? (e = (e = t.checkAndTrimProtocol(e.toLowerCase())).replace(/^\.+|\.+$/g, ""), ak.REGEX_DOMAIN.test(e) || e === ak.LOCALHOST ? (0, n$.Ok)(e) : (au.KameleoonLogger.error(t0(), e), (0, n$.Err)())) : (0, n$.Err)()
                    }
                    static checkAndTrimProtocol(e) {
                        for (let t of [ak.HTTP, ak.HTTPS])
                            if (e.startsWith(t)) {
                                e = e.substring(t.length), au.KameleoonLogger.warning(t1(), t, e);
                                break
                            }
                        return e
                    }
                }
                e.Validator = t
            }(aR),
            function(e) {
                function t(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Utilities = void 0;
                class r {
                    static getNonce(e) {
                        let t = "";
                        for (let r = 0; r < ak.NONCE_LENGTH; r++) {
                            let r = Math.floor(e.getRandomNumber() * ak.NONCE_LENGTH);
                            t += ak.HEX_CHARACTERS.charAt(r)
                        }
                        return t
                    }
                    static checkTargeting(e) {
                        let t, r, i, {
                            segment: n,
                            visitorCode: a,
                            targetingData: o,
                            experimentId: s,
                            variationConfiguration: u,
                            clientConfiguration: l,
                            packageInfo: c,
                            dataManager: d
                        } = e;
                        if (au.KameleoonLogger.debug(t2(), a, o, s), !n || !n.conditionsData.firstLevel.length) {
                            let e = (0, n$.Ok)(!0);
                            return au.KameleoonLogger.debug(t4(), a, o, s, e), e
                        }
                        if (!u) {
                            let e = (0, n$.Err)(new at.KameleoonError(at.KameleoonException.Initialization));
                            return au.KameleoonLogger.debug(t6(), a, o, s, e), e
                        }
                        let g = {},
                            f = u.getStoredVariations(a);
                        f.ok && (g = f.data);
                        let p = d.getTree(n);
                        p.hasTargetingType(aw.TargetingType.SEGMENT) && (t = d.trees, i = l.segments), p.hasTargetingType(aw.TargetingType.TARGET_FEATURE_FLAG) && (r = l.ruleMap);
                        let m = p.evaluate({
                            variationData: g,
                            sdkInfo: c,
                            segments: i,
                            ruleMap: r,
                            trees: t,
                            targetingData: o,
                            experimentId: s,
                            visitorCode: a
                        });
                        return au.KameleoonLogger.debug(t5(), a, o, s, m), m
                    }
                    static convertTimeUnit(e, t) {
                        return e / ({
                            [aK.TimeUnit.Minute]: n9.Milliseconds.Minute,
                            [aK.TimeUnit.Hour]: n9.Milliseconds.Hour,
                            [aK.TimeUnit.Day]: n9.Milliseconds.Day,
                            [aK.TimeUnit.Week]: n9.Milliseconds.Week,
                            [aK.TimeUnit.Month]: n9.Milliseconds.Month
                        })[t]
                    }
                    static isCustomData(e) {
                        return e.data.type === aI.KameleoonData.CustomData
                    }
                    static updateCache(e) {
                        let {
                            hasJsCssVariables: r,
                            cacheManager: i,
                            visitorCode: n,
                            experimentId: a,
                            variationId: o
                        } = e, s = i.getAliveItem(n), u = s ? function(e) {
                            for (var r, i = 1; i < arguments.length; i++) r = null == arguments[i] ? {} : arguments[i], i % 2 ? t(Object(r), !0).forEach(function(t) {
                                var i, n;
                                i = t, n = r[t], (i = function(e) {
                                    var t = function(e, t) {
                                        if ("object" != typeof e || !e) return e;
                                        var r = e[Symbol.toPrimitive];
                                        if (void 0 !== r) {
                                            var i = r.call(e, t || "default");
                                            if ("object" != typeof i) return i;
                                            throw TypeError("@@toPrimitive must return a primitive value.")
                                        }
                                        return ("string" === t ? String : Number)(e)
                                    }(e, "string");
                                    return "symbol" == typeof t ? t : t + ""
                                }(i)) in e ? Object.defineProperty(e, i, {
                                    value: n,
                                    enumerable: !0,
                                    configurable: !0,
                                    writable: !0
                                }) : e[i] = n
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                            });
                            return e
                        }({}, s) : {};
                        u[a] = {
                            variationId: o,
                            hasJsCssVariables: r,
                            expirationTime: Date.now() + a_.CACHE_ITEM_LIFETIME * n9.Milliseconds.Second
                        }, i.add({
                            key: n,
                            data: u,
                            lifetime: a_.CACHE_ITEM_LIFETIME
                        })
                    }
                    static getTrackingCode(e, t) {
                        let r = "window.kameleoonQueue=window.kameleoonQueue||[];",
                            i = e.getAliveItem(t);
                        if (!i) return r;
                        let n = {};
                        return Object.entries(i).forEach(e => {
                            let [t, {
                                variationId: i,
                                expirationTime: a,
                                hasJsCssVariables: o
                            }] = e;
                            a > Date.now() && (r += "window.kameleoonQueue.push(['Experiments.assignVariation',".concat(t, ",").concat(i, ",true]);") + "window.kameleoonQueue.push(['Experiments.trigger',".concat(t, ",").concat(!o, "]);"), n[+t] = {
                                variationId: i,
                                expirationTime: a,
                                hasJsCssVariables: o
                            })
                        }), e.add({
                            key: t,
                            data: n,
                            lifetime: a_.CACHE_ITEM_LIFETIME
                        }), r
                    }
                    static compareSemVer(e) {
                        let {
                            version: t,
                            compareVersion: r,
                            operator: i
                        } = e, n = aR.Validator.validateVersion(t), a = aR.Validator.validateVersion(r);
                        if (!n.ok) return (0, n$.Err)(n.error);
                        if (!a.ok) return (0, n$.Err)(a.error);
                        let [o, s, u] = n.data, [l, c, d] = a.data, [g, f, p] = [o === l, s === c, u === d];
                        switch (i) {
                            case aw.VersionMatchType.EQUAL:
                                return (0, n$.Ok)(g && f && p);
                            case aw.VersionMatchType.GREATER:
                                return (0, n$.Ok)(o > l || g && s > c || g && f && u > d);
                            case aw.VersionMatchType.LOWER:
                                return (0, n$.Ok)(o < l || g && s < c || g && f && u < d);
                            default:
                                au.KameleoonLogger.error(t3(), i), (0, at.exhaustCheck)(i)
                        }
                    }
                    static getVariationByHash(e, t) {
                        let r = 0;
                        for (let i of e)
                            if ((r += i.exposition) >= t) return i;
                        return null
                    }
                }
                e.Utilities = r
            }(aS);
            var aM = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ListUtilities = void 0;
                class t {
                    static insertInOrderedListMutably(e) {
                        let {
                            list: t,
                            element: r,
                            order: i
                        } = e;
                        if (!t.includes(r)) {
                            let e = t.findIndex(e => i === aK.Order.Ascending ? e >= r : e <= r); - 1 === e ? t.push(r) : t.splice(e, 0, r)
                        }
                    }
                    static insertVisitInOrderedListMutably(e) {
                        let {
                            list: t,
                            visit: r
                        } = e;
                        if (!t.find(e => "number" == typeof e ? e === r.timeStarted : e.timeStarted === r.timeStarted)) {
                            let e = t.findIndex(e => "number" == typeof e ? e >= r.timeStarted : e.timeStarted >= r.timeStarted); - 1 === e ? t.push(r) : t.splice(e, 0, r), t.length > ak.VISITOR_VISIT_MAX_LENGTH && t.splice(0, t.length - ak.VISITOR_VISIT_MAX_LENGTH)
                        }
                    }
                }
                e.ListUtilities = t
            }(aM);
            var aj = {},
                aA = {},
                aL = {};
            ! function(e) {
                function t(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }

                function r(e) {
                    for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                        i(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    });
                    return e
                }

                function i(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.PageView = void 0;
                class n {
                    get url() {
                        var e;
                        if (!this.urlAddress) return "";
                        let t = this.title ? n7.UrlParameter.Title + encodeURIComponent(this.title) : "",
                            r = null !== (e = this.referrers) && void 0 !== e && e.length ? n7.UrlParameter.ReferrersIndices + JSON.stringify(this.referrers) : "";
                        return n7.UrlEventType.Page + n7.UrlParameter.Href + encodeURIComponent(this.urlAddress) + t + r
                    }
                    get status() {
                        let {
                            [n9.TrackingStatus.Sent]: e, [n9.TrackingStatus.Unsent]: t, [n9.TrackingStatus.Pending]: r
                        } = this.timestamps.reduce((e, t) => {
                            let {
                                status: r
                            } = t;
                            return e[r] = !0, e
                        }, {
                            [n9.TrackingStatus.Sent]: !1,
                            [n9.TrackingStatus.Unsent]: !1,
                            [n9.TrackingStatus.Pending]: !1
                        });
                        return !e || t || r ? r && !t ? n9.TrackingStatus.Pending : n9.TrackingStatus.Unsent : n9.TrackingStatus.Sent
                    }
                    set status(e) {
                        this.timestamps = this.timestamps.map(t => r(r({}, t), {}, {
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
                            type: aI.KameleoonData.PageView,
                            timestamps: this.timestamps,
                            status: this.status,
                            nonce: this.nonce
                        }
                    }
                    static _fromRaw(e) {
                        let {
                            urlAddress: t,
                            title: r,
                            referrers: i,
                            timestamps: a,
                            nonce: o
                        } = e, s = new n({
                            urlAddress: t,
                            title: r,
                            referrers: i
                        });
                        return s.timestamps = a, o && (s._nonce = o), s
                    }
                    static _updateFromVisit(e, t) {
                        let r = e.pageEvents;
                        if (r)
                            for (let e of r) {
                                let r, i = [],
                                    {
                                        time: a
                                    } = e,
                                    {
                                        href: o,
                                        title: s,
                                        referrersIndices: u
                                    } = e.data;
                                if ("number" == typeof u[0] && (i = u), t.has(o)) {
                                    let e = t.get(o).timestamps;
                                    (r = new n({
                                        urlAddress: o,
                                        title: s,
                                        referrers: i
                                    })).timestamps = [...e, {
                                        time: a,
                                        status: n9.TrackingStatus.Sent
                                    }]
                                } else(r = new n({
                                    urlAddress: o,
                                    title: s,
                                    referrers: i
                                })).timestamps = [{
                                    time: a,
                                    status: n9.TrackingStatus.Sent
                                }];
                                t.set(o, r)
                            }
                    }
                    constructor(e) {
                        let {
                            urlAddress: t,
                            title: r,
                            referrers: n
                        } = e;
                        i(this, "timestamps", void 0), i(this, "urlAddress", void 0), i(this, "title", void 0), i(this, "nonce", void 0), i(this, "referrers", void 0), this.urlAddress = t, this.title = r, this.referrers = n, this.timestamps = [{
                            time: Date.now(),
                            status: n9.TrackingStatus.Unsent
                        }]
                    }
                }
                e.PageView = n
            }(aL);
            var aN = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.CustomData = void 0;
                class r {
                    get url() {
                        if ("number" != typeof this.index) return "";
                        let e = [...new Set(this.value)],
                            t = {};
                        e.forEach(e => {
                            t[e] = 1
                        });
                        let r = "";
                        return this.isIdentifier && (r = n7.UrlParameter.MappingIdentifier + "true"), n7.UrlEventType.CustomData + n7.UrlParameter.Index + this.index + n7.UrlParameter.ValuesCountMap + encodeURIComponent(JSON.stringify(t)) + n7.UrlParameter.Overwrite + "true" + r
                    }
                    get data() {
                        return {
                            index: this.index,
                            value: this.value,
                            type: aI.KameleoonData.CustomData,
                            isIdentifier: this.isIdentifier,
                            status: this.status
                        }
                    }
                    get status() {
                        return this._isMappingIdentifier ? n9.TrackingStatus.Unsent : this._status
                    }
                    static _fromRaw(e) {
                        let {
                            index: t,
                            value: i,
                            status: n,
                            isIdentifier: a
                        } = e, o = new r(t, ...i);
                        return o.status = n, o._isMappingIdentifier = a, o
                    }
                    set _isMappingIdentifier(e) {
                        this.isIdentifier = e
                    }
                    set status(e) {
                        this._status = e
                    }
                    static _updateFromVisit(e, t) {
                        var i;
                        if (null !== (i = e.customDataEvents) && void 0 !== i && i.length)
                            for (let i = e.customDataEvents.length - 1; 0 <= i; i--) {
                                let {
                                    index: n,
                                    valuesCountMap: a
                                } = e.customDataEvents[i].data;
                                t.has(n) || t.set(n, new r(n, ...Object.keys(a)))
                            }
                    }
                    constructor(e) {
                        t(this, "_status", void 0), t(this, "index", void 0), t(this, "value", void 0), t(this, "isIdentifier", void 0), this.index = e;
                        for (var r = arguments.length, i = Array(1 < r ? r - 1 : 0), n = 1; n < r; n++) i[n - 1] = arguments[n];
                        this.value = i, this._status = n9.TrackingStatus.Unsent, this.isIdentifier = !1
                    }
                }
                e.CustomData = r
            }(aN);
            var aF = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Conversion = void 0;
                class r {
                    set _id(e) {
                        this.id = e
                    }
                    set _nonce(e) {
                        this.nonce = e
                    }
                    get url() {
                        var e;
                        return n7.UrlEventType.Conversion + n7.UrlParameter.GoalId + (this.goalId + "") + n7.UrlParameter.Revenue + this.revenue + n7.UrlParameter.Negative + this.negative + (null !== (e = this.metadata) && void 0 !== e && e.length ? n7.UrlParameter.Metadata + this._encodeMetadata() : "")
                    }
                    get data() {
                        var e;
                        return {
                            goalId: this.goalId,
                            nonce: this.nonce,
                            revenue: this.revenue,
                            negative: this.negative,
                            type: aI.KameleoonData.Conversion,
                            status: this.status,
                            id: this.id,
                            metadata: (null === (e = this.metadata) || void 0 === e ? void 0 : e.map(e => e.data)) || void 0
                        }
                    }
                    _encodeMetadata() {
                        var e;
                        if (!(null !== (e = this.metadata) && void 0 !== e && e.length)) return "";
                        let t = new Set;
                        return encodeURIComponent(JSON.stringify(this.metadata.reduce((e, r) => (t.has(r.data.index) || (t.add(r.data.index), e[r.data.index] = r.data.value), e), {})))
                    }
                    static _fromRaw(e) {
                        let {
                            goalId: t,
                            revenue: i,
                            negative: n,
                            status: a,
                            id: o,
                            nonce: s,
                            metadata: u
                        } = e, l = new r({
                            goalId: t,
                            revenue: i,
                            negative: n,
                            metadata: r.parseMetadata(u)
                        });
                        return l._id = o, l.status = a, s && (l._nonce = s), l
                    }
                    static parseMetadata(e) {
                        return (null == e ? void 0 : e.map(e => aN.CustomData._fromRaw(e))) || void 0
                    }
                    static _listFromVisit(e) {
                        var t, i;
                        let n = [];
                        if (!(null !== (t = e.conversionEvents) && void 0 !== t && t.length)) return [];
                        if (null !== (i = e.conversionEvents) && void 0 !== i && i.length)
                            for (let t of e.conversionEvents) {
                                let {
                                    goalId: e,
                                    revenue: i,
                                    negative: a
                                } = t.data, o = new r({
                                    goalId: e,
                                    revenue: i,
                                    negative: a
                                });
                                o.status = n9.TrackingStatus.Sent, n.push(o)
                            }
                        return n
                    }
                    static _updateFromVisit(e, t) {
                        var i;
                        if (null !== (i = e.conversionEvents) && void 0 !== i && i.length)
                            for (let i of e.conversionEvents) {
                                let {
                                    goalId: e
                                } = i.data;
                                if (!t.has(e)) {
                                    let i = new r({
                                        goalId: e
                                    });
                                    i.status = n9.TrackingStatus.Sent, t.set(e, i)
                                }
                            }
                    }
                    constructor(e) {
                        let {
                            goalId: r,
                            revenue: i = 0,
                            negative: n = !1,
                            metadata: a
                        } = e;
                        t(this, "status", void 0), t(this, "goalId", void 0), t(this, "revenue", void 0), t(this, "negative", void 0), t(this, "id", void 0), t(this, "nonce", void 0), t(this, "metadata", void 0), this.goalId = r, this.revenue = i, this.negative = n, this.status = n9.TrackingStatus.Unsent, this.id = Math.floor(1e6 * Math.random()), this.metadata = a
                    }
                }
                e.Conversion = r
            }(aF);
            var ax = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Browser = void 0;
                class r {
                    get url() {
                        if (!this.browser) return "";
                        let e = this.version ? n7.UrlParameter.BrowserVersion + this.version : "";
                        return n7.UrlEventType.StaticData + n7.UrlParameter.Browser + this.browser + n7.UrlParameter.BrowserIndex + aI.BrowserIndexMap[this.browser] + e
                    }
                    get data() {
                        return {
                            browser: this.browser,
                            type: aI.KameleoonData.Browser,
                            version: this.version,
                            status: this.status
                        }
                    }
                    static _fromRaw(e) {
                        let {
                            browser: t,
                            version: i,
                            status: n
                        } = e, a = new r(t, i);
                        return a.status = n, a
                    }
                    static _fromVisit(e) {
                        if (e.staticDataEvent) {
                            let {
                                browser: t,
                                browserIndex: i,
                                browserVersion: n
                            } = e.staticDataEvent.data;
                            if (t || "number" == typeof i) {
                                let e = null != t ? t : aI.BrowserTypeMap[i];
                                return n ? new r(e, n) : new r(e)
                            }
                        }
                    }
                    constructor(e, r) {
                        t(this, "status", void 0), t(this, "browser", void 0), t(this, "version", void 0), this.browser = e, this.version = r, this.status = n9.TrackingStatus.Unsent
                    }
                }
                e.Browser = r
            }(ax);
            var aU = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Device = void 0;
                class r {
                    get url() {
                        return this.device ? n7.UrlEventType.StaticData + n7.UrlParameter.DeviceType + this.device : ""
                    }
                    get data() {
                        return {
                            device: this.device,
                            type: aI.KameleoonData.Device,
                            status: this.status
                        }
                    }
                    static _fromRaw(e) {
                        let {
                            device: t,
                            status: i
                        } = e, n = new r(t);
                        return n.status = i, n
                    }
                    static _fromVisit(e) {
                        var t;
                        return null !== (t = e.staticDataEvent) && void 0 !== t && t.data.deviceType ? new r(e.staticDataEvent.data.deviceType) : void 0
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "device", void 0), this.device = e, this.status = n9.TrackingStatus.Unsent
                    }
                }
                e.Device = r
            }(aU);
            var aG = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.OperatingSystem = void 0;
                class r {
                    get url() {
                        return this.operatingSystem ? n7.UrlEventType.StaticData + n7.UrlParameter.Os + this.operatingSystem + n7.UrlParameter.OsIndex + aI.OperatingSystemIndexMap[this.operatingSystem] : ""
                    }
                    get data() {
                        return {
                            operatingSystem: this.operatingSystem,
                            type: aI.KameleoonData.OperatingSystem,
                            status: this.status
                        }
                    }
                    static _fromRaw(e) {
                        let {
                            operatingSystem: t,
                            status: i
                        } = e, n = new r(t);
                        return n.status = i, n
                    }
                    static _fromVisit(e) {
                        if (e.staticDataEvent) {
                            let {
                                os: t,
                                osIndex: i
                            } = e.staticDataEvent.data;
                            if (t || "number" == typeof i) return new r(null != t ? t : aI.OperatingSystemTypeMap[i])
                        }
                    }
                    constructor(e) {
                        t(this, "operatingSystem", void 0), t(this, "status", void 0), this.operatingSystem = e, this.status = n9.TrackingStatus.Unsent
                    }
                }
                e.OperatingSystem = r
            }(aG);
            var aB = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.GeolocationData = void 0;
                class r {
                    get url() {
                        let e = this.region ? n7.UrlParameter.Region + encodeURIComponent(this.region) : "",
                            t = this.city ? n7.UrlParameter.City + encodeURIComponent(this.city) : "",
                            r = this.postalCode ? n7.UrlParameter.PostalCode + encodeURIComponent(this.postalCode) : "",
                            i = this.coordinates ? n7.UrlParameter.Latitude + this.coordinates[0] + n7.UrlParameter.Longitude + this.coordinates[1] : "";
                        return n7.UrlEventType.Geolocation + n7.UrlParameter.Country + encodeURIComponent(this.country) + e + t + r + i
                    }
                    get data() {
                        return {
                            type: aI.KameleoonData.GeolocationData,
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
                            region: i,
                            city: n,
                            postalCode: a,
                            coordinates: o,
                            status: s
                        } = e, u = new r({
                            country: t,
                            region: i,
                            city: n,
                            postalCode: a,
                            coordinates: o
                        });
                        return u.status = s, u
                    }
                    static _fromVisit(e) {
                        var t;
                        let i;
                        if (!(null !== (t = e.geolocationEvents) && void 0 !== t && t.length)) return;
                        for (let t of e.geolocationEvents) {
                            let {
                                data: e
                            } = t;
                            e.country && (i = e)
                        }
                        let {
                            country: n,
                            region: a,
                            city: o
                        } = i || {};
                        if (n) return new r(a && o ? {
                            country: n,
                            region: a,
                            city: o
                        } : a ? {
                            country: n,
                            region: a
                        } : {
                            country: n
                        })
                    }
                    constructor(e) {
                        let {
                            country: r,
                            region: i,
                            city: n,
                            postalCode: a,
                            coordinates: o
                        } = e;
                        t(this, "status", void 0), t(this, "country", void 0), t(this, "region", void 0), t(this, "city", void 0), t(this, "postalCode", void 0), t(this, "coordinates", void 0), this.country = r, this.region = i, this.city = n, this.postalCode = a, this.coordinates = o, this.status = n9.TrackingStatus.Unsent
                    }
                }
                e.GeolocationData = r
            }(aB);
            var aH = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.VisitsData = void 0;
                class r {
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            visits: this.visits,
                            visitNumber: this.visitNumber,
                            type: aI.KameleoonData.VisitsData,
                            status: this.status
                        }
                    }
                    get isSent() {
                        return !0
                    }
                    set timestamp(e) {
                        aM.ListUtilities.insertVisitInOrderedListMutably({
                            list: this.visits,
                            visit: e
                        }), this.visitNumber = this.visits.length ? this.visits.length - 1 : 0
                    }
                    updateVisitNumber(e) {
                        e > this.visitNumber && (this.visitNumber = e)
                    }
                    constructor(e) {
                        t(this, "visits", void 0), t(this, "visitNumber", void 0), t(this, "status", n9.TrackingStatus.Sent), this.visits = e, this.visitNumber = e.length ? e.length - 1 : 0
                    }
                }
                e.VisitsData = r
            }(aH);
            var aq = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.KameleoonConversionScore = void 0;
                class r {
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            kcs: this.kcs,
                            type: aI.KameleoonData.KameleoonConversionScore,
                            status: this.status
                        }
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "kcs", void 0), this.kcs = e, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.KameleoonConversionScore = r
            }(aq);
            var az = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Personalization = void 0;
                class r {
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            id: this.id,
                            variationId: this.variationId,
                            type: aI.KameleoonData.Personalization,
                            status: n9.TrackingStatus.Sent
                        }
                    }
                    static _fromRaw(e) {
                        return new r(e.id, e.variationId)
                    }
                    static _updateFromVisit(e, t) {
                        var i;
                        if (null !== (i = e.personalizationEvents) && void 0 !== i && i.length)
                            for (let i of e.personalizationEvents) {
                                let {
                                    id: e,
                                    variationId: n
                                } = i.data;
                                if (!t.has(e)) {
                                    let i = new r(e, n);
                                    t.set(e, i)
                                }
                            }
                    }
                    constructor(e, r) {
                        t(this, "status", void 0), t(this, "id", void 0), t(this, "variationId", void 0), this.id = e, this.variationId = r, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.Personalization = r
            }(az);
            var aW = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.CBScores = void 0;
                class r {
                    extractVarIds(e) {
                        let t = new Map;
                        return Object.entries(e).forEach(e => {
                            let [r, i] = e;
                            t.has(i) || t.set(i, []), t.get(i).push(+r)
                        }), Array.from(t.entries()).sort((e, t) => {
                            let [r] = e, [i] = t;
                            return i - r
                        }).map(e => {
                            let [, t] = e;
                            return {
                                ids: t.sort((e, t) => e - t)
                            }
                        })
                    }
                    getValues() {
                        return this.values
                    }
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            cbs: this.cbs,
                            type: aI.KameleoonData.CBScores,
                            status: this.status
                        }
                    }
                    static _fromRaw(e) {
                        let t = new r(e.cbs);
                        return t.status = e.status, t
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "values", void 0), t(this, "cbs", void 0), this.values = new Map(Object.entries(e).map(e => {
                            let [t, r] = e;
                            return [+t, this.extractVarIds(r)]
                        })), this.cbs = e, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.CBScores = r
            }(aW),
            function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.VisitProcessor = void 0;
                class r {
                    get data() {
                        return {
                            visitorData: this.visitorData,
                            storageVisitorData: this.storageVisitorData,
                            visitsData: this.visitsData,
                            experimentData: this.experimentData
                        }
                    }
                    processVisit(e) {
                        this.processBrowser(e), this.processDevice(e), this.processOperatingSystem(e), this.processGeolocationData(e), this.processCustomData(e), this.processConversion(e), this.processPageView(e), this.processExperiments(e), this.processPersonalization(e)
                    }
                    processMultipleDataTypes() {
                        for (let [e, t] of Object.entries(this.multipleDataTypes))
                            if (t.size) switch (e) {
                                case aI.KameleoonData.PageView:
                                    this.visitorData.push(...t.values()), this.storageVisitorData.push(...t.values());
                                    break;
                                case aI.KameleoonData.Personalization:
                                case aI.KameleoonData.Conversion:
                                    this.storageVisitorData.push(...t.values());
                                    break;
                                case aI.KameleoonData.CustomData:
                                    t.forEach(e => {
                                        this.visitorData.push(e), this.dataManager.storedCustomDataIndexes.has(e.data.index) || this.storageVisitorData.push(e)
                                    })
                            }
                    }
                    processKcs(e) {
                        if (this.filters.kcs && e) {
                            let t = new aq.KameleoonConversionScore(e);
                            this.storageVisitorData.push(t)
                        }
                    }
                    processVisitsData(e) {
                        var t;
                        this.visitsData.timestamp = {
                            timeStarted: e.timeStarted,
                            timeLastActivity: null !== (t = e.timeLastEvent) && void 0 !== t ? t : e.timeStarted
                        }
                    }
                    processVisitNumber(e, t) {
                        if (e.staticDataEvent) {
                            let r = e.staticDataEvent.data.visitNumber + (t ? 0 : 1);
                            this.visitsData.updateVisitNumber(r)
                        }
                    }
                    processCbs(e) {
                        if (this.filters.cbs && e) {
                            let t = new aW.CBScores(e);
                            this.storageVisitorData.push(t)
                        }
                    }
                    processBrowser(e) {
                        if (this.filters.browser && !this.singleDataTypes[aI.KameleoonData.Browser]) {
                            let t = ax.Browser._fromVisit(e);
                            t && (this.visitorDataTypes.has(aI.KameleoonData.Browser) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[aI.KameleoonData.Browser] = t)
                        }
                    }
                    processDevice(e) {
                        if (this.filters.device && !this.singleDataTypes[aI.KameleoonData.Device]) {
                            let t = aU.Device._fromVisit(e);
                            t && (this.visitorDataTypes.has(aI.KameleoonData.Device) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[aI.KameleoonData.Device] = t)
                        }
                    }
                    processOperatingSystem(e) {
                        if (this.filters.operatingSystem && !this.singleDataTypes[aI.KameleoonData.OperatingSystem]) {
                            let t = aG.OperatingSystem._fromVisit(e);
                            t && (this.visitorDataTypes.has(aI.KameleoonData.OperatingSystem) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[aI.KameleoonData.OperatingSystem] = t)
                        }
                    }
                    processGeolocationData(e) {
                        if (this.filters.geolocation && !this.singleDataTypes[aI.KameleoonData.GeolocationData]) {
                            let t = aB.GeolocationData._fromVisit(e);
                            t && (this.visitorDataTypes.has(aI.KameleoonData.GeolocationData) || this.storageVisitorData.push(t), this.visitorData.push(t), this.singleDataTypes[aI.KameleoonData.GeolocationData] = t)
                        }
                    }
                    processCustomData(e) {
                        this.filters.customData && aN.CustomData._updateFromVisit(e, this.multipleDataTypes[aI.KameleoonData.CustomData])
                    }
                    processConversion(e) {
                        if (this.filters.conversions) {
                            aF.Conversion._updateFromVisit(e, this.multipleDataTypes[aI.KameleoonData.Conversion]);
                            let t = aF.Conversion._listFromVisit(e);
                            t.length && this.visitorData.push(...t)
                        }
                    }
                    processPageView(e) {
                        this.filters.pageViews && aL.PageView._updateFromVisit(e, this.multipleDataTypes[aI.KameleoonData.PageView])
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
                                    status: n9.TrackingStatus.Unsent
                                }
                            }
                    }
                    processPersonalization(e) {
                        this.filters.personalization && az.Personalization._updateFromVisit(e, this.multipleDataTypes[aI.KameleoonData.Personalization])
                    }
                    processMappingIdentifier(e) {
                        var t, r;
                        if (e) {
                            let i = null === (t = e.customDataEvents) || void 0 === t || null === (r = t.find(e => e.data.mappingIdentifier)) || void 0 === r ? void 0 : r.time;
                            if (i && e.visitorCode) return {
                                mappingIdentifier: e.visitorCode,
                                timestamp: i
                            }
                        }
                    }
                    constructor(e) {
                        let {
                            filters: r,
                            dataManager: i,
                            visitorCode: n
                        } = e;
                        t(this, "visitsData", new aH.VisitsData([])), t(this, "visitorData", []), t(this, "storageVisitorData", []), t(this, "experimentData", {}), t(this, "filters", void 0), t(this, "visitorDataTypes", void 0), t(this, "dataManager", void 0), t(this, "singleDataTypes", {
                            [aI.KameleoonData.Device]: null,
                            [aI.KameleoonData.Browser]: null,
                            [aI.KameleoonData.GeolocationData]: null,
                            [aI.KameleoonData.OperatingSystem]: null,
                            [aI.KameleoonData.KameleoonConversionScore]: null,
                            [aI.KameleoonData.CBScores]: null
                        }), t(this, "multipleDataTypes", {
                            [aI.KameleoonData.CustomData]: new Map,
                            [aI.KameleoonData.PageView]: new Map,
                            [aI.KameleoonData.Conversion]: new Map,
                            [aI.KameleoonData.Personalization]: new Map
                        }), this.filters = r, this.dataManager = i, this.visitorDataTypes = i.getVisitorStoredDataTypes(n)
                    }
                }
                e.VisitProcessor = r
            }(aA),
            function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Parser = void 0;
                class t {
                    static parseFeatureVariable(e) {
                        let {
                            key: t,
                            type: r,
                            value: i
                        } = e;
                        switch (r) {
                            case n9.VariableType.BOOLEAN:
                                return (0, n$.Ok)({
                                    key: t,
                                    type: r,
                                    value: !!i
                                });
                            case n9.VariableType.JS:
                            case n9.VariableType.CSS:
                            case n9.VariableType.STRING:
                                return (0, n$.Ok)({
                                    key: t,
                                    type: r,
                                    value: i + ""
                                });
                            case n9.VariableType.NUMBER:
                                let n = +i;
                                return Number.isNaN(n) ? (0, n$.Err)(new at.KameleoonError(at.KameleoonException.NumberParse, i + "")) : (0, n$.Ok)({
                                    key: t,
                                    type: r,
                                    value: n
                                });
                            case n9.VariableType.JSON:
                                try {
                                    let i = JSON.parse(e.value + "");
                                    return (0, n$.Ok)({
                                        key: t,
                                        type: r,
                                        value: i
                                    })
                                } catch (e) {
                                    return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.JSONParse, e))
                                }
                            default:
                                (0, at.exhaustCheck)(r)
                        }
                    }
                    static parseVisitorData(e) {
                        let {
                            data: t,
                            filters: r,
                            visitorCode: i,
                            dataManager: n,
                            variationConfiguration: a
                        } = e, o = new aA.VisitProcessor({
                            filters: r,
                            dataManager: n,
                            visitorCode: i
                        }), {
                            currentVisit: s,
                            previousVisits: u,
                            kcs: l,
                            cbs: c
                        } = t;
                        if (!(null != u && u.length) && !s) return {
                            visitorData: [],
                            storageVisitorData: [],
                            visitsData: new aH.VisitsData([])
                        };
                        s && (o.processVisit(s), o.processVisitNumber(s, !0)), null == u || u.forEach(e => {
                            o.processVisit(e), o.processVisitsData(e), o.processVisitNumber(e, !1)
                        }), o.processKcs(l), o.processCbs(c), o.processMultipleDataTypes();
                        let d = o.processMappingIdentifier(null != s ? s : null == u ? void 0 : u[0]),
                            {
                                visitorData: g,
                                storageVisitorData: f,
                                visitsData: p,
                                experimentData: m
                            } = o.data;
                        return a.updateStoredVariations(i, m), {
                            visitorData: g,
                            storageVisitorData: f,
                            visitsData: p,
                            mappingIdentifier: d
                        }
                    }
                    static parseRegExp(e) {
                        if ("/" === e[0]) {
                            let [t, r, i] = e.split("/");
                            return new RegExp(r, i)
                        }
                        return new RegExp(e)
                    }
                    static parseSecret(e) {
                        if (null === e) return "null";
                        let t = e.length;
                        if (t <= ak.SECRET_VISIBLE_LENGTH) return ak.HIDDEN_SECRET_CHAR.repeat(t);
                        let r = Math.max(t - ak.SECRET_VISIBLE_LENGTH, ak.SECRET_VISIBLE_LENGTH);
                        return e.substring(0, t - r) + ak.HIDDEN_SECRET_CHAR.repeat(r)
                    }
                }
                e.Parser = t
            }(aj), Object.defineProperty(aP, "__esModule", {
                    value: !0
                }), Object.defineProperty(aP, "IExternalPRNG", {
                    enumerable: !0,
                    get: function() {
                        return et.IExternalPRNG
                    }
                }), Object.defineProperty(aP, "ListUtilities", {
                    enumerable: !0,
                    get: function() {
                        return Z.ListUtilities
                    }
                }), Object.defineProperty(aP, "Order", {
                    enumerable: !0,
                    get: function() {
                        return et.Order
                    }
                }), Object.defineProperty(aP, "Parser", {
                    enumerable: !0,
                    get: function() {
                        return $.Parser
                    }
                }), Object.defineProperty(aP, "TimeUnit", {
                    enumerable: !0,
                    get: function() {
                        return et.TimeUnit
                    }
                }), Object.defineProperty(aP, "Utilities", {
                    enumerable: !0,
                    get: function() {
                        return Q.Utilities
                    }
                }), Object.defineProperty(aP, "Validator", {
                    enumerable: !0,
                    get: function() {
                        return ee.Validator
                    }
                }), Object.defineProperty(aP, "VisitorDataFiltersType", {
                    enumerable: !0,
                    get: function() {
                        return et.VisitorDataFiltersType
                    }
                }), Q = aS, Z = aM, $ = aj, ee = aR, et = aK,
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.ClientSettings = void 0;
                    class r {
                        getTrackingInterval(e) {
                            return "number" == typeof(null == e ? void 0 : e.trackingInterval) ? 100 > e.trackingInterval ? (au.KameleoonLogger.warning("Tracking interval must not be shorter than 100 ms. Minimum possible interval was applied."), 100) : 1e3 < e.trackingInterval ? (au.KameleoonLogger.warning("Tracking interval must not be longer than 1000 ms. Maximum possible interval was applied."), 1e3) : e.trackingInterval : 1e3
                        }
                        getEnvironment(e) {
                            return null != e && e.environment ? e.environment : af.Environment.Production
                        }
                        getCleanupInterval(e) {
                            return "number" == typeof(null == e ? void 0 : e.targetingDataCleanupInterval) ? 1 > e.targetingDataCleanupInterval ? (au.KameleoonLogger.warning("Targeting data cleanup interval must not be shorter than 1 minute. Minimum possible interval was applied."), 1 * n9.Milliseconds.Minute) : e.targetingDataCleanupInterval * n9.Milliseconds.Minute : null
                        }
                        getUpdateInterval(e) {
                            return "number" == typeof(null == e ? void 0 : e.updateInterval) ? 1 > e.updateInterval ? (au.KameleoonLogger.warning("Update interval must not be shorter than 1 minute. Minimum possible interval was applied."), 1 * n9.Milliseconds.Minute) : e.updateInterval * n9.Milliseconds.Minute : 60 * n9.Milliseconds.Minute
                        }
                        getNetworkDomain(e) {
                            let t = aP.Validator.validateNetworkDomain(null == e ? void 0 : e.networkDomain);
                            return t.ok ? t.data : null
                        }
                        getRequestTimeout(e) {
                            return "number" == typeof(null == e ? void 0 : e.requestTimeout) ? e.requestTimeout : 10 * n9.Milliseconds.Second
                        }
                        get settings() {
                            return {
                                trackingInterval: this.trackingInterval,
                                trackRetryDelay: this.trackRetryDelay,
                                cleanupInterval: this.cleanupInterval,
                                updateInterval: this.updateInterval,
                                requestTimeout: this.requestTimeout,
                                networkDomain: this.networkDomain,
                                environment: this.environment,
                                siteCode: this.siteCode
                            }
                        }
                        constructor(e, r) {
                            t(this, "updateInterval", void 0), t(this, "environment", void 0), t(this, "networkDomain", void 0), t(this, "requestTimeout", void 0), t(this, "siteCode", void 0), t(this, "cleanupInterval", void 0), t(this, "trackRetryDelay", void 0), t(this, "trackingInterval", void 0), au.KameleoonLogger.debug(t8(), e, r), this.siteCode = e, this.environment = this.getEnvironment(r), this.networkDomain = this.getNetworkDomain(r), this.updateInterval = this.getUpdateInterval(r), this.cleanupInterval = this.getCleanupInterval(r), this.requestTimeout = this.getRequestTimeout(r), this.trackingInterval = this.getTrackingInterval(r), this.trackRetryDelay = 5 * n9.Milliseconds.Second, au.KameleoonLogger.debug(t9(), e, r)
                        }
                    }
                    e.ClientSettings = r
                }(aD);
            var aY = {};
            Object.defineProperty(aY, "__esModule", {
                value: !0
            }), Object.defineProperty(aO, "__esModule", {
                value: !0
            }), Object.defineProperty(aO, "ClientSettings", {
                enumerable: !0,
                get: function() {
                    return er.ClientSettings
                }
            }), Object.defineProperty(aO, "ClientSettingsType", {
                enumerable: !0,
                get: function() {
                    return ei.ClientSettingsType
                }
            }), er = aD, ei = aY;
            var aX = {},
                aJ = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Cookie = void 0;
                class r {
                    static fromString(e) {
                        if (!e) throw new at.KameleoonError(at.KameleoonException.CookieParse, "Cookie string can't be empty");
                        return new r(e.split(";").map(e => {
                            let [t, r] = e.trim().split("=");
                            if (!t || !r) throw new at.KameleoonError(at.KameleoonException.CookieParse, "Cookie string is not valid");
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
                            type: aI.KameleoonData.Cookie,
                            status: this.status
                        }
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "cookie", void 0), this.cookie = e, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.Cookie = r
            }(aJ);
            var aQ = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.UserAgent = void 0;
                class r {
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            value: this.value,
                            type: aI.KameleoonData.UserAgent,
                            status: this.status
                        }
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "value", void 0), this.value = e, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.UserAgent = r
            }(aQ);
            var aZ = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.UniqueIdentifier = void 0;
                class r {
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            value: this._value,
                            type: aI.KameleoonData.UniqueIdentifier,
                            status: n9.TrackingStatus.Sent
                        }
                    }
                    static _fromRaw(e) {
                        return new r(e.value)
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "_value", void 0), this._value = e, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.UniqueIdentifier = r
            }(aZ);
            var a$ = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ApplicationVersion = void 0;
                class r {
                    get url() {
                        return ""
                    }
                    get data() {
                        return {
                            version: this.version,
                            type: aI.KameleoonData.ApplicationVersion,
                            status: this.status
                        }
                    }
                    constructor(e) {
                        t(this, "status", void 0), t(this, "version", void 0), this.version = e, this.status = n9.TrackingStatus.Sent
                    }
                }
                e.ApplicationVersion = r
            }(a$);
            var a0 = {};
            ! function(e) {
                function t(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }

                function r(e) {
                    for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                        i(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    });
                    return e
                }

                function i(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.DataProcessor = void 0;
                class n {
                    mutUpdateData(e) {
                        let {
                            infoData: t,
                            visitorCode: r,
                            mutData: i,
                            dataItem: n
                        } = e, {
                            visitorReference: a,
                            data: o,
                            isReference: s
                        } = this.dereferenceData(i, r);
                        this.packageInfo.isServer && s && !i[a] && (t.mappingIdentifiers && delete t.mappingIdentifiers[r], delete i[r], a = r);
                        let u = this.cleanupInterval ? Date.now() + this.cleanupInterval : 0;
                        switch (n.data.type) {
                            case aI.KameleoonData.CustomData:
                                this.updateCustomData({
                                    expirationTime: u,
                                    customData: n,
                                    visitorCode: a,
                                    mutData: o
                                });
                                break;
                            case aI.KameleoonData.PageView:
                                this.updatePageView({
                                    expirationTime: u,
                                    pageView: n,
                                    visitorCode: a,
                                    mutData: o
                                });
                                break;
                            case aI.KameleoonData.Conversion:
                                this.updateConversion({
                                    expirationTime: u,
                                    conversion: n,
                                    visitorCode: a,
                                    mutData: o
                                });
                                break;
                            case aI.KameleoonData.VisitsData:
                                this.updateVisitsData({
                                    expirationTime: u,
                                    visitsData: n,
                                    visitorCode: a,
                                    mutData: o
                                });
                                break;
                            case aI.KameleoonData.Personalization:
                                this.updatePersonalization({
                                    expirationTime: u,
                                    personalization: n,
                                    visitorCode: a,
                                    mutData: o
                                });
                                break;
                            default:
                                this.updateCommonData({
                                    expirationTime: u,
                                    commonData: n,
                                    visitorCode: a,
                                    mutData: o
                                })
                        }
                        return u
                    }
                    mutCleanupData(e, t) {
                        if (!this.cleanupInterval) return null;
                        let r = 0;
                        for (let [n, a] of Object.entries(e)) {
                            if ("string" == typeof a) {
                                this.removeReference({
                                    mutData: e,
                                    visitorCode: n,
                                    linkedVisitor: a,
                                    infoData: t
                                });
                                continue
                            }
                            let o = 0;
                            for (let e of Object.keys(a)) {
                                let t;
                                switch (e) {
                                    case aI.KameleoonData.CustomData:
                                    case aI.KameleoonData.PageView:
                                    case aI.KameleoonData.Conversion:
                                    case aI.KameleoonData.Personalization:
                                        t = this.deleteNestedExpiredField(a, e);
                                        break;
                                    default:
                                        t = this.deleteExpiredField(a, e)
                                }(!o || t && t < o) && (o = t)
                            }
                            if (Object.keys(e[n]).length)(!r || o && o < r) && (r = o);
                            else if (delete e[n], this.packageInfo.isServer) {
                                var i;
                                null !== (i = t.mappingIdentifiers) && void 0 !== i || (t.mappingIdentifiers = {}), delete t.mappingIdentifiers[n]
                            }
                        }
                        return r
                    }
                    mutAddUnsentData(e) {
                        let {
                            mutData: t,
                            visitorCode: r,
                            dataType: i
                        } = e, n = t.unsentData[r];
                        if (n && n.length) {
                            let e = new Set([...n]);
                            e.add(i), t.unsentData[r] = Array.from(e)
                        } else t.unsentData[r] = [i]
                    }
                    createReference(e) {
                        let {
                            mutData: t,
                            visitorCode: r,
                            linkedVisitor: i
                        } = e;
                        t[i] = r
                    }
                    removeReference(e) {
                        let {
                            mutData: t,
                            visitorCode: r,
                            linkedVisitor: i,
                            infoData: n
                        } = e;
                        this.packageInfo.isServer && !t[i] && (delete t[r], n.mappingIdentifiers && delete n.mappingIdentifiers[r])
                    }
                    updatePageView(e) {
                        let {
                            visitorCode: t,
                            mutData: r,
                            pageView: i,
                            expirationTime: n
                        } = e, {
                            data: a
                        } = i, o = r[t] && aI.KameleoonData.PageView in r[t] && a.urlAddress in r[t][aI.KameleoonData.PageView], s = {
                            expirationTime: n,
                            visitorCode: t,
                            data: r,
                            key: aI.KameleoonData.PageView,
                            nestedKey: a.urlAddress,
                            value: a
                        };
                        if (o) {
                            for (let e of r[t][aI.KameleoonData.PageView][a.urlAddress].timestamps) {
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
                            this.updateNestedField(s)
                        } else this.createNestedField(s)
                    }
                    updateCustomData(e) {
                        let {
                            visitorCode: t,
                            customData: r,
                            mutData: i,
                            expirationTime: n
                        } = e, {
                            data: a
                        } = r, o = i[t] && aI.KameleoonData.CustomData in i[t], s = {
                            expirationTime: n,
                            visitorCode: t,
                            data: i,
                            key: aI.KameleoonData.CustomData,
                            nestedKey: a.index.toString(),
                            value: a
                        };
                        o ? this.updateNestedField(s) : this.createNestedField(s)
                    }
                    updateConversion(e) {
                        let {
                            conversion: t,
                            mutData: r,
                            visitorCode: i,
                            expirationTime: n
                        } = e, {
                            data: a
                        } = t, o = r[i] && aI.KameleoonData.Conversion in r[i], s = {
                            expirationTime: n,
                            visitorCode: i,
                            data: r,
                            key: aI.KameleoonData.Conversion,
                            nestedKey: a.id.toString(),
                            value: a
                        };
                        o ? this.updateNestedField(s) : this.createNestedField(s)
                    }
                    updateVisitsData(e) {
                        let {
                            visitorCode: t,
                            mutData: i,
                            visitsData: n,
                            expirationTime: a
                        } = e, {
                            data: o
                        } = n, s = i[t] && aI.KameleoonData.VisitsData in i[t], u = {
                            expirationTime: a,
                            data: i,
                            key: aI.KameleoonData.VisitsData,
                            value: o,
                            visitorCode: t
                        };
                        if (s) {
                            var l, c;
                            let e = i[t][aI.KameleoonData.VisitsData];
                            e.visits.forEach(e => {
                                aM.ListUtilities.insertVisitInOrderedListMutably({
                                    list: o.visits,
                                    visit: e
                                })
                            });
                            let n = Math.max(null !== (l = o.visitNumber) && void 0 !== l ? l : o.visits.length - 1, o.visits.length - 1, null !== (c = e.visitNumber) && void 0 !== c ? c : 0);
                            this.updateField(r(r({}, u), {}, {
                                value: r(r({}, o), {}, {
                                    visits: o.visits,
                                    visitNumber: n
                                })
                            }))
                        } else this.createField(u)
                    }
                    updatePersonalization(e) {
                        let {
                            visitorCode: t,
                            mutData: r,
                            personalization: i,
                            expirationTime: n
                        } = e, {
                            data: a
                        } = i, o = r[t] && aI.KameleoonData.Personalization in r[t], s = {
                            expirationTime: n,
                            visitorCode: t,
                            data: r,
                            key: aI.KameleoonData.Personalization,
                            nestedKey: a.id.toString(),
                            value: a
                        };
                        o ? this.updateNestedField(s) : this.createNestedField(s)
                    }
                    updateCommonData(e) {
                        let {
                            visitorCode: t,
                            mutData: r,
                            commonData: i,
                            expirationTime: n
                        } = e, {
                            data: a
                        } = i, o = r[t] && a.type in r[t], s = {
                            expirationTime: n,
                            data: r,
                            key: a.type,
                            visitorCode: t,
                            value: a
                        };
                        o ? this.updateField(s) : this.createField(s)
                    }
                    dereferenceData(e, t) {
                        return "string" == typeof e[t] ? {
                            visitorReference: e[t],
                            data: e,
                            isReference: !0
                        } : {
                            visitorReference: t,
                            data: e,
                            isReference: !1
                        }
                    }
                    deleteExpiredField(e, t) {
                        return e ? e[t].expirationTime < Date.now() ? (delete e[t], 0) : e[t].expirationTime : 0
                    }
                    deleteNestedExpiredField(e, t) {
                        let r;
                        if (!e[t]) return 0;
                        let i = e[t];
                        for (let [e, t] of Object.entries(i)) t && (t.expirationTime < Date.now() ? delete i[e] : (!r || t.expirationTime < r) && (r = t.expirationTime));
                        return Object.keys(i).length || delete e[t], r
                    }
                    updateField(e) {
                        let {
                            key: t,
                            value: i,
                            data: n,
                            visitorCode: a,
                            expirationTime: o
                        } = e;
                        n[a][t] = r(r({}, i), {}, {
                            expirationTime: o
                        })
                    }
                    createField(e) {
                        let {
                            key: t,
                            value: i,
                            data: n,
                            visitorCode: a,
                            expirationTime: o
                        } = e;
                        n[a] = r(r({}, n[a]), {}, {
                            [t]: r(r({}, i), {}, {
                                expirationTime: o
                            })
                        })
                    }
                    updateNestedField(e) {
                        let {
                            key: t,
                            nestedKey: i,
                            value: n,
                            data: a,
                            visitorCode: o,
                            expirationTime: s
                        } = e;
                        a[o][t][i] = r(r({}, n), {}, {
                            expirationTime: s
                        })
                    }
                    createNestedField(e) {
                        var t;
                        let {
                            key: i,
                            nestedKey: n,
                            value: a,
                            data: o,
                            visitorCode: s,
                            expirationTime: u
                        } = e;
                        o[s] = null !== (t = o[s]) && void 0 !== t && t[i] ? r(r({}, o[s]), {}, {
                            [i]: r(r({}, o[s][i]), {}, {
                                [n]: r(r({}, a), {}, {
                                    expirationTime: u
                                })
                            })
                        }) : r(r({}, o[s]), {}, {
                            [i]: {
                                [n]: r(r({}, a), {}, {
                                    expirationTime: u
                                })
                            }
                        })
                    }
                    constructor() {
                        let e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : null,
                            t = 1 < arguments.length ? arguments[1] : void 0;
                        i(this, "cleanupInterval", void 0), i(this, "packageInfo", void 0), this.cleanupInterval = e, this.packageInfo = t
                    }
                }
                e.DataProcessor = n
            }(a0);
            var a1 = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.StaticData = void 0;
                class r {
                    get url() {
                        let e = this.browserVersion ? n7.UrlParameter.BrowserVersion + this.browserVersion : "",
                            t = this.browserType ? n7.UrlParameter.Browser + this.browserType : "",
                            r = this.browserType ? n7.UrlParameter.BrowserIndex + aI.BrowserIndexMap[this.browserType] : "",
                            i = this.os ? n7.UrlParameter.Os + this.os : "",
                            n = this.os ? n7.UrlParameter.OsIndex + aI.OperatingSystemIndexMap[this.os] : "",
                            a = this.deviceType ? n7.UrlParameter.DeviceType + this.deviceType : "",
                            o = void 0 === this.visitNumber ? "" : n7.UrlParameter.VisitNumber + this.visitNumber,
                            s = void 0 === this.timeSincePreviousVisit ? "" : n7.UrlParameter.TimeSincePreviousVisit + this.timeSincePreviousVisit;
                        return n7.UrlEventType.StaticData + t + r + e + o + s + i + n + a
                    }
                    constructor(e) {
                        let {
                            browserType: r,
                            visitNumber: i,
                            timeSincePreviousVisit: n,
                            os: a,
                            deviceType: o,
                            browserVersion: s
                        } = e;
                        t(this, "browserType", void 0), t(this, "browserVersion", void 0), t(this, "visitNumber", void 0), t(this, "timeSincePreviousVisit", void 0), t(this, "deviceType", void 0), t(this, "os", void 0), this.browserType = r, this.visitNumber = i, this.timeSincePreviousVisit = n, this.os = a, this.deviceType = o, this.browserVersion = s
                    }
                }
                e.StaticData = r
            }(a1);
            var a2 = {},
                a4 = {},
                a6 = {},
                a5 = {},
                a3 = {};
            ! function(e) {
                var t, r, i;
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ConditionFactoryInstance = void 0;
                class n {
                    static setConditionFactoryInstance(e) {
                        this.conditionFactoryInstance = e
                    }
                    static createCondition(e) {
                        return this.conditionFactoryInstance.createCondition(e)
                    }
                }
                e.ConditionFactoryInstance = n, r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                    if ("object" != typeof e || !e) return e;
                    var r = e[Symbol.toPrimitive];
                    if (void 0 !== r) {
                        var i = r.call(e, t || "default");
                        if ("object" != typeof i) return i;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                }(t = "conditionFactoryInstance", "string")) ? i : i + "") in n ? Object.defineProperty(n, t, {
                    value: r,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : n[t] = r
            }(a3),
            function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Node = void 0;
                class r {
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
                        return e === aw.Operator.And || e === aw.Operator.Or
                    }
                    constructor(e, r, i) {
                        if (t(this, "nodeValue", void 0), t(this, "nodeError", void 0), t(this, "leftChild", void 0), t(this, "rightChild", void 0), t(this, "inverseResult", !1), this.isOperator(e)) this.nodeValue = e;
                        else {
                            var n;
                            let t = a3.ConditionFactoryInstance.createCondition(e);
                            this.inverseResult = null !== (n = e.isInclude) && void 0 !== n && !n, t.ok ? this.nodeValue = t.data : this.nodeError = t.error
                        }
                        this.leftChild = r, this.rightChild = i
                    }
                }
                e.Node = r
            }(a5),
            function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Tree = void 0;
                class r {
                    evaluate(e) {
                        let t = this.evaluateNode(this.tree, e);
                        return this.error ? (0, n$.Err)(this.error) : (0, n$.Ok)(t)
                    }
                    hasTargetingType(e) {
                        return this.targetingTypes.has(e)
                    }
                    evaluateNode(e, t) {
                        if (this.isLeafNode(e)) {
                            if (e.error) return e.error.type === at.KameleoonException.TargetingCondition;
                            let r = e.value.evaluate(t);
                            return r.ok ? e.inverse ? !r.data : r.data : (this.error = r.error, !1)
                        }
                        if (this.isNonLeafNode(e)) switch (e.value) {
                            case aw.Operator.And:
                                return this.evaluateNode(e.left, t) && this.evaluateNode(e.right, t);
                            case aw.Operator.Or:
                                return this.evaluateNode(e.left, t) || this.evaluateNode(e.right, t)
                        }
                        return !1
                    }
                    isLeafNode(e) {
                        return !(e.left && e.right)
                    }
                    isNonLeafNode(e) {
                        return !!(e.left && e.right && (e.value === aw.Operator.Or || e.value === aw.Operator.And))
                    }
                    buildTree(e, t) {
                        if (1 === e.length) return e[0];
                        for (let r of t) {
                            let t = e.shift(),
                                i = e.shift(),
                                n = new a5.Node(r, t, i);
                            e.unshift(n)
                        }
                        return e[0]
                    }
                    flattenSegment(e) {
                        let {
                            firstLevel: t,
                            firstLevelOrOperators: r
                        } = e.conditionsData, i = [];
                        return t.forEach(e => {
                            let {
                                conditions: t,
                                orOperators: r
                            } = e, n = {
                                operators: this.convertOperators(r),
                                conditions: t
                            };
                            i.push(n)
                        }), {
                            topLevelOperators: this.convertOperators(r),
                            nestedConditions: i
                        }
                    }
                    convertOperators(e) {
                        return e.map(e => e ? aw.Operator.Or : aw.Operator.And)
                    }
                    constructor(e) {
                        t(this, "tree", void 0), t(this, "error", null), t(this, "targetingTypes", new Set), au.KameleoonLogger.debug(t7(), e);
                        let {
                            nestedConditions: r,
                            topLevelOperators: i
                        } = this.flattenSegment(e), n = r.map(e => {
                            let {
                                conditions: t,
                                operators: r
                            } = e, i = t.map(e => (this.targetingTypes.add(e.targetingType), new a5.Node(e)));
                            return this.buildTree(i, r)
                        });
                        this.tree = this.buildTree(n, i), au.KameleoonLogger.debug(re(), e)
                    }
                }
                e.Tree = r
            }(a6);
            var a8 = {},
                a9 = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Device = void 0;
                class t {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.Device];
                        if (r) {
                            let {
                                device: e
                            } = r;
                            return (0, n$.Ok)(e === this.device)
                        }
                        return (0, n$.Ok)(!1)
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            device: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "device", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.device = n
                    }
                }
                e.Device = t
            }(a9);
            var a7 = {},
                oe = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Browser = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.Browser];
                        if (r) {
                            let e = this.checkCondition(r);
                            return this.error ? (0, n$.Err)(this.error) : (0, n$.Ok)(e)
                        }
                        return (0, n$.Ok)(!1)
                    }
                    checkCondition(e) {
                        let {
                            browser: t,
                            version: r
                        } = e;
                        if ("string" != typeof this.browser) return !1;
                        if (!this.version) return t === this.browser;
                        if (!this.versionMatchType || "number" != typeof r) return !1;
                        let i = parseFloat(this.version);
                        switch (isNaN(i) && (au.KameleoonLogger.error(rt(), this.version), this.error = new at.KameleoonError(at.KameleoonException.VersionParse, this.version)), this.versionMatchType) {
                            case aw.VersionMatchType.EQUAL:
                                return t === this.browser && r === i;
                            case aw.VersionMatchType.GREATER:
                                return t === this.browser && r > i;
                            case aw.VersionMatchType.LOWER:
                                return t === this.browser && r < i;
                            default:
                                au.KameleoonLogger.error(rr(), this.versionMatchType), (0, at.exhaustCheck)(this.versionMatchType)
                        }
                    }
                    constructor(e) {
                        let {
                            browser: r,
                            version: i,
                            versionMatchType: n
                        } = e;
                        t(this, "browser", void 0), t(this, "version", void 0), t(this, "versionMatchType", void 0), t(this, "error", void 0), this.browser = r, this.version = i, this.versionMatchType = n
                    }
                }
                e.Browser = r
            }(oe);
            var ot = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Conversion = void 0;
                class t {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.Conversion];
                        if (!this.conditionValue) return (0, n$.Ok)(!1);
                        if (r) {
                            if (Object.keys(r).length && -1 === this.conditionValue) return (0, n$.Ok)(!0);
                            let e = Object.values(r);
                            return (0, n$.Ok)(e.some(e => !!e && e.goalId === this.conditionValue))
                        }
                        return (0, n$.Ok)(!1)
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            goalId: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "conditionValue", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.conditionValue = n
                    }
                }
                e.Conversion = t
            }(ot);
            var or = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.CustomData = void 0;
                class r {
                    evaluate(e) {
                        var t;
                        let {
                            targetingData: r
                        } = e, i = null == r || null === (t = r[aI.KameleoonData.CustomData]) || void 0 === t ? void 0 : t[this.customDataIndex];
                        if (this.matchType === aw.ValueMatchType.UNDEFINED) return (0, n$.Ok)(!i);
                        if (i) {
                            let {
                                value: e
                            } = i, t = this.checkCondition(e);
                            return this.error ? (0, n$.Err)(this.error) : (0, n$.Ok)(t)
                        }
                        return (0, n$.Ok)(!1)
                    }
                    checkCondition(e) {
                        if ("string" != typeof this.conditionValue && this.matchType !== aw.ValueMatchType.TRUE && this.matchType !== aw.ValueMatchType.FALSE && this.matchType !== aw.ValueMatchType.RANGE) return ac.KameleoonLogger.error(ri(), this.conditionValue), !1;
                        let t = this.conditionValue;
                        if (this.matchType === aw.ValueMatchType.AMONG_VALUES) {
                            let r = this.parseArray(t);
                            if (!r.ok) return this.error = r.error, !1;
                            let i = new Set(r.data);
                            return Array.isArray(e) ? e.some(e => i.has(e)) : r.data.includes(e)
                        }
                        if (this.matchType === aw.ValueMatchType.RANGE) {
                            let t = this.parseRange(this.range);
                            if (!t.ok) return this.error = t.error, !1;
                            let [r, i] = t.data, n = e => e >= r && e <= i;
                            return Array.isArray(e) ? e.some(e => n(+e)) : n(+e)
                        }
                        if (Array.isArray(e)) return e.some(e => this.checkCondition(e));
                        switch (this.matchType) {
                            case aw.ValueMatchType.CONTAINS:
                                return e.includes(t);
                            case aw.ValueMatchType.EXACT:
                                return e === this.conditionValue;
                            case aw.ValueMatchType.REGULAR_EXPRESSION:
                                return aP.Parser.parseRegExp(t).test(e);
                            case aw.ValueMatchType.LOWER:
                                return +e < +this.conditionValue;
                            case aw.ValueMatchType.EQUAL:
                                return +e == +this.conditionValue;
                            case aw.ValueMatchType.GREATER:
                                return +e > +this.conditionValue;
                            case aw.ValueMatchType.TRUE:
                                return "true" === e.toLowerCase();
                            case aw.ValueMatchType.FALSE:
                                return "false" === e.toLowerCase();
                            default:
                                return ac.KameleoonLogger.error(rn(), this.matchType), !1
                        }
                    }
                    parseArray(e) {
                        try {
                            let t = JSON.parse(e);
                            if (Array.isArray(t)) return (0, n$.Ok)(t)
                        } catch (t) {
                            return ac.KameleoonLogger.error(ra(), e), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.AmongValuesCheck, t, e))
                        }
                        return (0, n$.Ok)([])
                    }
                    parseRange(e) {
                        return e && 2 === e.length ? (0, n$.Ok)(e) : (ac.KameleoonLogger.error(ro(), e), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.RangeCheck, e)))
                    }
                    constructor(e) {
                        let {
                            customDataIndex: r,
                            valueMatchType: i,
                            value: n,
                            range: a
                        } = e;
                        t(this, "customDataIndex", void 0), t(this, "matchType", void 0), t(this, "conditionValue", void 0), t(this, "error", void 0), t(this, "range", void 0), this.customDataIndex = r ? +r : -1, this.matchType = i, this.conditionValue = n, this.range = a
                    }
                }
                e.CustomData = r
            }(or);
            var oi = {},
                on = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.PageUtils = void 0;
                class t {
                    static getLatest(e) {
                        return Object.values(e).reduce((e, t) => e.timestamps[e.timestamps.length - 1].time > t.timestamps[t.timestamps.length - 1].time ? e : t)
                    }
                }
                e.PageUtils = t
            }(on),
            function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.PageTitle = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.PageView];
                        if (!r) return (0, n$.Ok)(!1);
                        let i = on.PageUtils.getLatest(r);
                        return (0, n$.Ok)(this.checkCondition(i.title))
                    }
                    checkCondition(e) {
                        if (!this.matchType || !this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.CONTAINS:
                                return e.includes(this.conditionValue);
                            case aw.MatchType.EXACT:
                                return e === this.conditionValue;
                            case aw.MatchType.REGULAR_EXPRESSION:
                                return aP.Parser.parseRegExp(this.conditionValue).test(e);
                            default:
                                return au.KameleoonLogger.error(rs(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            title: i
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), this.matchType = r, this.conditionValue = i
                    }
                }
                e.PageTitle = r
            }(oi);
            var oa = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.PageUrl = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.PageView];
                        if (!r) return (0, n$.Ok)(!1);
                        let i = on.PageUtils.getLatest(r);
                        return (0, n$.Ok)(this.checkCondition(i.urlAddress))
                    }
                    checkCondition(e) {
                        if (!this.matchType || !this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.CONTAINS:
                                return e.includes(this.conditionValue);
                            case aw.MatchType.EXACT:
                                return e === this.conditionValue;
                            case aw.MatchType.REGULAR_EXPRESSION:
                                return aP.Parser.parseRegExp(this.conditionValue).test(e);
                            default:
                                return au.KameleoonLogger.error(ru(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            url: i
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), this.matchType = r, this.conditionValue = i
                    }
                }
                e.PageUrl = r
            }(oa);
            var oo = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.SdkLanguage = void 0;
                class r {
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
                        if (!this.sdkLanguage) return (0, n$.Ok)(!1);
                        if ("string" != typeof this.conditionValue) return (0, n$.Ok)(t === this.sdkLanguage);
                        if (!this.versionMatchType) return (0, n$.Ok)(!1);
                        let i = aP.Utilities.compareSemVer({
                            version: r,
                            compareVersion: this.conditionValue,
                            operator: this.versionMatchType
                        });
                        return i.ok ? (0, n$.Ok)(t === this.sdkLanguage && i.data) : (0, n$.Err)(i.error)
                    }
                    constructor(e) {
                        let {
                            sdkLanguage: r,
                            version: i,
                            versionMatchType: n
                        } = e;
                        t(this, "sdkLanguage", void 0), t(this, "conditionValue", void 0), t(this, "versionMatchType", void 0), this.sdkLanguage = r, this.conditionValue = i, this.versionMatchType = n
                    }
                }
                e.SdkLanguage = r
            }(oo);
            var os = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.VisitorCode = void 0;
                class r {
                    evaluate(e) {
                        let {
                            visitorCode: t
                        } = e;
                        return (0, n$.Ok)(this.checkCondition(t))
                    }
                    checkCondition(e) {
                        if (!this.matchType || !this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.CONTAINS:
                                return e.includes(this.conditionValue);
                            case aw.MatchType.EXACT:
                                return e === this.conditionValue;
                            case aw.MatchType.REGULAR_EXPRESSION:
                                return aP.Parser.parseRegExp(this.conditionValue).test(e);
                            default:
                                return au.KameleoonLogger.error(rl(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            visitorCode: r,
                            matchType: i
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), this.matchType = i, this.conditionValue = r
                    }
                }
                e.VisitorCode = r
            }(os);
            var ou = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Cookie = void 0;
                class r {
                    evaluate(e) {
                        var t;
                        let {
                            targetingData: r
                        } = e, i = !this.cookie.key && !this.cookie.value, n = !!this.valueMatchType && !!this.keyMatchType;
                        if (i || !n) return (0, n$.Ok)(!1);
                        let a = this.extractCookie(),
                            o = (null == r || null === (t = r[aI.KameleoonData.Cookie]) || void 0 === t ? void 0 : t.cookie) || [];
                        return (0, n$.Ok)(a.some(e => this.checkCondition(e)) || o.some(e => this.checkCondition(e)))
                    }
                    extractCookie() {
                        return "u" > typeof document && document.cookie ? aJ.Cookie.fromString(document.cookie).data.cookie : []
                    }
                    checkCondition(e) {
                        let t;
                        let r = this.keyMatchType,
                            {
                                key: i,
                                value: n
                            } = e;
                        if (r === aw.NameMatchType.OPTIONAL) {
                            let e = this.cookie;
                            return !!this.isOptionalCookie(e) && this.compareCookieValue(n, e.value)
                        }
                        let {
                            key: a,
                            value: o
                        } = this.cookie;
                        return r === aw.NameMatchType.EXACT ? t = i === a : r === aw.NameMatchType.CONTAINS ? t = i.includes(a) : r === aw.NameMatchType.REGULAR_EXPRESSION ? t = aP.Parser.parseRegExp(a).test(i) : (au.KameleoonLogger.error(rc(), r), (0, at.exhaustCheck)(r)), t && this.compareCookieValue(n, o)
                    }
                    compareCookieValue(e, t) {
                        let r = this.valueMatchType;
                        return r === aw.ValueMatchType.EXACT ? e === t : r === aw.ValueMatchType.CONTAINS ? e.includes(t) : r === aw.ValueMatchType.REGULAR_EXPRESSION ? aP.Parser.parseRegExp(t).test(e) : (au.KameleoonLogger.error(rd(), r), !1)
                    }
                    isOptionalCookie(e) {
                        let {
                            value: t
                        } = e;
                        return "u" > typeof t
                    }
                    constructor(e) {
                        let {
                            name: r,
                            value: i,
                            nameMatchType: n,
                            valueMatchType: a
                        } = e;
                        t(this, "cookie", void 0), t(this, "keyMatchType", void 0), t(this, "valueMatchType", void 0), this.cookie = {
                            key: null != r ? r : void 0,
                            value: null != i ? i : void 0
                        }, this.keyMatchType = n, this.valueMatchType = a
                    }
                }
                e.Cookie = r
            }(ou);
            var ol = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.OperatingSystem = void 0;
                class t {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.OperatingSystem];
                        if (r) {
                            let {
                                operatingSystem: e
                            } = r;
                            return (0, n$.Ok)(e === this.operatingSystem)
                        }
                        return (0, n$.Ok)(!1)
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            os: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "operatingSystem", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.operatingSystem = n
                    }
                }
                e.OperatingSystem = t
            }(ol);
            var oc = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.GeolocationCondition = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.GeolocationData];
                        if (r) {
                            let {
                                country: e,
                                region: t,
                                city: i
                            } = r, [n, a, o] = [this.country, this.region, this.city];
                            if (!n || !e) return (0, n$.Ok)(!1);
                            let s = e.toLowerCase() === n.toLowerCase() && (!a || (null == t ? void 0 : t.toLowerCase()) === a.toLowerCase()) && (!o || (null == i ? void 0 : i.toLowerCase()) === o.toLowerCase());
                            return (0, n$.Ok)(s)
                        }
                        return (0, n$.Ok)(!1)
                    }
                    constructor(e) {
                        let {
                            country: r,
                            region: i,
                            city: n
                        } = e;
                        t(this, "country", void 0), t(this, "region", void 0), t(this, "city", void 0), this.country = r, this.region = i, this.city = n
                    }
                }
                e.GeolocationCondition = r
            }(oc);
            var od = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Segment = void 0;
                class t {
                    evaluate(e) {
                        let {
                            segments: t,
                            trees: r
                        } = e;
                        if (!this.segmentId) return (0, n$.Ok)(!1);
                        let i = null == t ? void 0 : t.get(this.segmentId.toString());
                        if (!i) return (0, n$.Ok)(!1);
                        let n = null == r ? void 0 : r.get(this.segmentId.toString());
                        return n ? n.evaluate(e) : new a6.Tree(i).evaluate(e)
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            segmentId: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "segmentId", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.segmentId = n
                    }
                }
                e.Segment = t
            }(od);
            var og = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.TargetFeatureFlag = void 0;
                class r {
                    evaluate(e) {
                        var t, r, i, n;
                        let {
                            variationData: a,
                            ruleMap: o
                        } = e;
                        if (!this.featureId || !o) return (0, n$.Ok)(!1);
                        if (this.featureId && !this.ruleId && !this.variationKey) {
                            for (let [e, r] of o) {
                                let {
                                    featureId: e,
                                    experimentId: i
                                } = r;
                                if (e === this.featureId && "number" == typeof(null === (t = a[i]) || void 0 === t ? void 0 : t.variationId)) return (0, n$.Ok)(!0)
                            }
                            return (0, n$.Ok)(!1)
                        }
                        if (this.featureId && this.ruleId) {
                            let e = o.get(this.ruleId);
                            if (!e) return (0, n$.Ok)(!1);
                            let {
                                experimentId: t,
                                variations: n
                            } = e;
                            if (this.variationKey) {
                                let e = n.get(this.variationKey);
                                return (0, n$.Ok)(!!e && (null === (i = a[t]) || void 0 === i ? void 0 : i.variationId) === e)
                            }
                            return (0, n$.Ok)(null !== (r = a[e.experimentId]) && void 0 !== r && r.variationId)
                        }
                        if (this.featureId && !this.ruleId && this.variationKey)
                            for (let [e, t] of o) {
                                let {
                                    featureId: e,
                                    experimentId: r,
                                    variations: i
                                } = t;
                                if (e === this.featureId && i.has(this.variationKey)) {
                                    let e = i.get(this.variationKey);
                                    return (0, n$.Ok)(!!e && (null === (n = a[r]) || void 0 === n ? void 0 : n.variationId) === e)
                                }
                            }
                        return (0, n$.Ok)(!1)
                    }
                    constructor(e) {
                        let {
                            featureFlagId: r,
                            variationKey: i,
                            ruleId: n
                        } = e;
                        t(this, "featureId", void 0), t(this, "ruleId", void 0), t(this, "variationKey", void 0), this.featureId = r, this.ruleId = n, this.variationKey = i
                    }
                }
                e.TargetFeatureFlag = r
            }(og);
            var of = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.PreviousPage = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.PageView];
                        if (!r) return (0, n$.Ok)(!1);
                        let i = this.getSecondLatestPageView(Object.values(r));
                        if (!i) return (0, n$.Ok)(!1);
                        let n = i.urlAddress;
                        return (0, n$.Ok)(this.checkCondition(n))
                    }
                    checkCondition(e) {
                        if (!this.matchType || !this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.CONTAINS:
                                return e.includes(this.conditionValue);
                            case aw.MatchType.EXACT:
                                return e === this.conditionValue;
                            case aw.MatchType.REGULAR_EXPRESSION:
                                return aP.Parser.parseRegExp(this.conditionValue).test(e);
                            default:
                                return au.KameleoonLogger.error(rg(), this.matchType), !1
                        }
                    }
                    getSecondLatestPageView(e) {
                        let t, r;
                        if (!(2 > e.length)) return e.forEach(e => {
                            let i = e.timestamps[e.timestamps.length - 1].time;
                            return t ? i > t.timestamps[t.timestamps.length - 1].time ? (r = t, void(t = e)) : void(i > (r ? r.timestamps[r.timestamps.length - 1].time : 0) && (r = e)) : void(t = e)
                        }), r
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            url: i
                        } = e;
                        t(this, "conditionValue", void 0), t(this, "matchType", void 0), this.conditionValue = i, this.matchType = r
                    }
                }
                e.PreviousPage = r
            }( of );
            var op = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.VisitedPages = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t
                        } = e, r = null == t ? void 0 : t[aI.KameleoonData.PageView];
                        if (!r) return (0, n$.Ok)(!1);
                        let i = 0;
                        return Object.values(r).forEach(e => {
                            i += e.timestamps.length
                        }), (0, n$.Ok)(this.checkCondition(i))
                    }
                    checkCondition(e) {
                        if (!this.matchType || "number" != typeof this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.EQUAL:
                                return e === this.conditionValue;
                            case aw.MatchType.GREATER:
                                return e > this.conditionValue;
                            case aw.MatchType.LOWER:
                                return e < this.conditionValue;
                            default:
                                return au.KameleoonLogger.error(rf(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            pageCount: i
                        } = e;
                        t(this, "conditionValue", void 0), t(this, "matchType", void 0), this.matchType = r, this.conditionValue = i
                    }
                }
                e.VisitedPages = r
            }(op);
            var om = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.FirstVisit = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t,
                            sdkInfo: r
                        } = e, i = null == t ? void 0 : t[aI.KameleoonData.VisitsData];
                        if (r.isServer ? !(null != i && i.visits.length) : !(null != i && i.visits) || 2 > i.visits.length) return (0, n$.Ok)(!1);
                        let n = i.visits[0];
                        return (0, n$.Ok)(this.checkCondition("number" == typeof n ? n : n.timeStarted))
                    }
                    checkCondition(e) {
                        if (!this.matchType || "number" != typeof this.conditionValue || !this.timeUnit) return !1;
                        let t = Date.now() - e,
                            r = aP.Utilities.convertTimeUnit(t, this.timeUnit);
                        switch (this.matchType) {
                            case aw.MatchType.GREATER:
                                return r > this.conditionValue;
                            case aw.MatchType.LOWER:
                                return r < this.conditionValue;
                            default:
                                return au.KameleoonLogger.error(rp(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            count: i,
                            unitOfTime: n
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), t(this, "timeUnit", void 0), this.matchType = r, this.conditionValue = i, this.timeUnit = n
                    }
                }
                e.FirstVisit = r
            }(om);
            var ov = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.LastVisit = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t,
                            sdkInfo: r
                        } = e, i = null == t ? void 0 : t[aI.KameleoonData.VisitsData];
                        if (r.isServer ? !(null != i && i.visits.length) : !(null != i && i.visits) || 2 > i.visits.length) return (0, n$.Ok)(!1);
                        let n = i.visits,
                            a = r.isServer ? n.length - 1 : n.length - 2,
                            o = n[a];
                        return (0, n$.Ok)(this.checkCondition("number" == typeof o ? o : o.timeStarted))
                    }
                    checkCondition(e) {
                        if (!this.matchType || "number" != typeof this.conditionValue || !this.timeUnit) return !1;
                        let t = Date.now() - e,
                            r = aP.Utilities.convertTimeUnit(t, this.timeUnit);
                        switch (this.matchType) {
                            case aw.MatchType.GREATER:
                                return r > this.conditionValue;
                            case aw.MatchType.LOWER:
                                return r < this.conditionValue;
                            default:
                                return au.KameleoonLogger.error(rm(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            count: i,
                            unitOfTime: n
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), t(this, "timeUnit", void 0), this.matchType = r, this.conditionValue = i, this.timeUnit = n
                    }
                }
                e.LastVisit = r
            }(ov);
            var oh = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.SameDayVisits = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t,
                            sdkInfo: r
                        } = e, i = null == t ? void 0 : t[aI.KameleoonData.VisitsData];
                        if (!i) return (0, n$.Ok)(!1);
                        let n = 0,
                            a = new Date().setHours(0, 0, 0, 0),
                            {
                                visits: o
                            } = i;
                        return o.forEach(e => {
                            ("number" == typeof e ? e : e.timeStarted) >= a && n++
                        }), r.isServer && (n += 1), (0, n$.Ok)(this.checkCondition(n))
                    }
                    checkCondition(e) {
                        if (!this.matchType || "number" != typeof this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.EQUAL:
                                return e === this.conditionValue;
                            case aw.MatchType.GREATER:
                                return e > this.conditionValue;
                            case aw.MatchType.LOWER:
                                return e < this.conditionValue;
                            default:
                                return au.KameleoonLogger.error(rv(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            visitCount: i
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), this.matchType = r, this.conditionValue = i
                    }
                }
                e.SameDayVisits = r
            }(oh);
            var oy = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Visits = void 0;
                class r {
                    evaluate(e) {
                        let {
                            targetingData: t,
                            sdkInfo: r
                        } = e, i = null == t ? void 0 : t[aI.KameleoonData.VisitsData];
                        if (!i) return (0, n$.Ok)(!1);
                        let n = i.visits.length + (r.isServer ? 1 : 0);
                        return (0, n$.Ok)(this.checkCondition(n))
                    }
                    checkCondition(e) {
                        if (!this.matchType || "number" != typeof this.conditionValue) return !1;
                        switch (this.matchType) {
                            case aw.MatchType.EQUAL:
                                return e === this.conditionValue;
                            case aw.MatchType.GREATER:
                                return e > this.conditionValue;
                            case aw.MatchType.LOWER:
                                return e < this.conditionValue;
                            default:
                                return au.KameleoonLogger.error(rh(), this.matchType), !1
                        }
                    }
                    constructor(e) {
                        let {
                            matchType: r,
                            visitCount: i
                        } = e;
                        t(this, "matchType", void 0), t(this, "conditionValue", void 0), this.matchType = r, this.conditionValue = i
                    }
                }
                e.Visits = r
            }(oy);
            var ob = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.NewVisitor = void 0;
                class t {
                    evaluate(e) {
                        let {
                            targetingData: t,
                            sdkInfo: r
                        } = e, i = null == t ? void 0 : t[aI.KameleoonData.VisitsData];
                        if (!i || !this.visitorType) return (0, n$.Ok)(!1);
                        let {
                            visits: n
                        } = i, a = r.isServer ? !n.length : 1 >= n.length;
                        switch (this.visitorType) {
                            case aw.VisitorType.NEW:
                                return (0, n$.Ok)(a);
                            case aw.VisitorType.RETURNING:
                                return (0, n$.Ok)(!a);
                            default:
                                au.KameleoonLogger.error(ry(), this.visitorType), (0, at.exhaustCheck)(this.visitorType)
                        }
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            visitorType: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "visitorType", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.visitorType = n
                    }
                }
                e.NewVisitor = t
            }(ob);
            var oT = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ApplicationVersion = void 0;
                class r {
                    evaluate(e) {
                        var t;
                        let {
                            targetingData: r
                        } = e, i = null == r || null === (t = r[aI.KameleoonData.ApplicationVersion]) || void 0 === t ? void 0 : t.version;
                        if (!i || !this.conditionValue || !this.versionMatchType) return (0, n$.Ok)(!1);
                        let n = aS.Utilities.compareSemVer({
                            version: i,
                            compareVersion: this.conditionValue,
                            operator: this.versionMatchType
                        });
                        return n.ok ? (0, n$.Ok)(n.data) : (0, n$.Err)(n.error)
                    }
                    constructor(e) {
                        let {
                            version: r,
                            versionMatchType: i
                        } = e;
                        t(this, "conditionValue", void 0), t(this, "versionMatchType", void 0), this.conditionValue = r, this.versionMatchType = i
                    }
                }
                e.ApplicationVersion = r
            }(oT);
            var oC = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ConversionLikelihood = void 0;
                class r {
                    evaluate(e) {
                        var t;
                        let {
                            targetingData: r
                        } = e, i = null == r ? void 0 : r[aI.KameleoonData.KameleoonConversionScore];
                        if ("number" != typeof this.keyMomentId || "number" != typeof this.goalId || "number" != typeof this.lowerBound || "number" != typeof this.upperBound || !i) return (0, n$.Ok)(!1);
                        let n = null === (t = i.kcs[this.keyMomentId.toString()]) || void 0 === t ? void 0 : t[this.goalId.toString()];
                        return "number" == typeof n ? (0, n$.Ok)(n >= this.lowerBound && n <= this.upperBound) : (0, n$.Ok)(!1)
                    }
                    constructor(e) {
                        let {
                            lowerBound: r,
                            upperBound: i,
                            keyMomentId: n,
                            goalId: a
                        } = e;
                        t(this, "lowerBound", void 0), t(this, "upperBound", void 0), t(this, "keyMomentId", void 0), t(this, "goalId", void 0), this.lowerBound = r, this.upperBound = i, this.keyMomentId = n, this.goalId = a
                    }
                }
                e.ConversionLikelihood = r
            }(oC);
            var oE = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ExclusiveExperimentCondition = void 0;
                class t {
                    evaluate(e) {
                        return (0, n$.Ok)(this.checkCondition(e))
                    }
                    checkCondition(e) {
                        var t;
                        let r = Object.values(e.variationData),
                            i = Object.values((null === (t = e.targetingData) || void 0 === t ? void 0 : t.personalization) || {}),
                            n = 1 === r.length && null !== e.experimentId && void 0 !== e.variationData[e.experimentId],
                            a = 0 === r.length,
                            o = 0 === i.length;
                        switch (this.campaignType) {
                            case aw.CampaignType.Experiment:
                                return a || n;
                            case aw.CampaignType.Personalization:
                                return o;
                            case aw.CampaignType.Any:
                                return o && (a || n);
                            default:
                                return !1
                        }
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            campaignType: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "campaignType", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.campaignType = n
                    }
                }
                e.ExclusiveExperimentCondition = t
            }(oE);
            var oO = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.TargetExperimentCondition = void 0;
                class r {
                    evaluate(e) {
                        return (0, n$.Ok)(this.checkCondition(e))
                    }
                    checkCondition(e) {
                        let t = e.variationData[this.experimentId];
                        if (!t) return !1;
                        switch (this.variationMatchType) {
                            case aw.MatchTypeVariation.ANY:
                                return !0;
                            case aw.MatchTypeVariation.EXACT:
                                return t.variationId === this.variationId;
                            default:
                                return !1
                        }
                    }
                    constructor(e) {
                        let {
                            variationMatchType: r,
                            variation: i,
                            experiment: n
                        } = e;
                        t(this, "variationMatchType", void 0), t(this, "variationId", void 0), t(this, "experimentId", void 0), this.variationMatchType = r, this.variationId = i || -1, this.experimentId = n || -1
                    }
                }
                e.TargetExperimentCondition = r
            }(oO);
            var oD = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.TargetPersonalizationCondition = void 0;
                class t {
                    evaluate(e) {
                        return e.targetingData ? (0, n$.Ok)(this.checkCondition(e)) : (0, n$.Ok)(!1)
                    }
                    checkCondition(e) {
                        var t;
                        if (!this.personalizationId) return !1;
                        let r = null === (t = e.targetingData) || void 0 === t ? void 0 : t[aI.KameleoonData.Personalization];
                        return (null == r ? void 0 : r[this.personalizationId]) !== void 0
                    }
                    constructor(e) {
                        var t, r, i;
                        let {
                            personalizationId: n
                        } = e;
                        r = void 0, (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t = "personalizationId", "string")) ? i : i + "") in this ? Object.defineProperty(this, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[t] = r, this.personalizationId = n
                    }
                }
                e.TargetPersonalizationCondition = t
            }(oD),
            function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ConditionFactory = void 0;
                class t {
                    createCondition(e) {
                        let {
                            targetingType: t
                        } = e;
                        return t === aw.TargetingType.CUSTOM_DATUM ? (0, n$.Ok)(new or.CustomData(e)) : t === aw.TargetingType.EXCLUSIVE_EXPERIMENT ? (0, n$.Ok)(new oE.ExclusiveExperimentCondition(e)) : t === aw.TargetingType.TARGET_EXPERIMENT ? (0, n$.Ok)(new oO.TargetExperimentCondition(e)) : t === aw.TargetingType.TARGET_FEATURE_FLAG ? (0, n$.Ok)(new og.TargetFeatureFlag(e)) : t === aw.TargetingType.TARGET_PERSONALIZATION ? (0, n$.Ok)(new oD.TargetPersonalizationCondition(e)) : t === aw.TargetingType.DEVICE_TYPE ? (0, n$.Ok)(new a9.Device(e)) : t === aw.TargetingType.BROWSER ? (0, n$.Ok)(new oe.Browser(e)) : t === aw.TargetingType.PAGE_URL ? (0, n$.Ok)(new oa.PageUrl(e)) : t === aw.TargetingType.PAGE_TITLE ? (0, n$.Ok)(new oi.PageTitle(e)) : t === aw.TargetingType.CONVERSIONS ? (0, n$.Ok)(new ot.Conversion(e)) : t === aw.TargetingType.VISITOR_CODE ? (0, n$.Ok)(new os.VisitorCode(e)) : t === aw.TargetingType.SDK_LANGUAGE ? (0, n$.Ok)(new oo.SdkLanguage(e)) : t === aw.TargetingType.COOKIE ? (0, n$.Ok)(new ou.Cookie(e)) : t === aw.TargetingType.OPERATING_SYSTEM ? (0, n$.Ok)(new ol.OperatingSystem(e)) : t === aw.TargetingType.GEOLOCATION ? (0, n$.Ok)(new oc.GeolocationCondition(e)) : t === aw.TargetingType.SEGMENT ? (0, n$.Ok)(new od.Segment(e)) : t === aw.TargetingType.APPLICATION_VERSION ? (0, n$.Ok)(new oT.ApplicationVersion(e)) : t === aw.TargetingType.PREVIOUS_PAGE ? (0, n$.Ok)(new of .PreviousPage(e)) : t === aw.TargetingType.PAGE_VIEWS ? (0, n$.Ok)(new op.VisitedPages(e)) : t === aw.TargetingType.LAST_VISIT ? (0, n$.Ok)(new ov.LastVisit(e)) : t === aw.TargetingType.FIRST_VISIT ? (0, n$.Ok)(new om.FirstVisit(e)) : t === aw.TargetingType.SAME_DAY_VISITS ? (0, n$.Ok)(new oh.SameDayVisits(e)) : t === aw.TargetingType.VISITS ? (0, n$.Ok)(new oy.Visits(e)) : t === aw.TargetingType.NEW_VISITORS ? (0, n$.Ok)(new ob.NewVisitor(e)) : t === aw.TargetingType.HEAT_SLICE ? (0, n$.Ok)(new oC.ConversionLikelihood(e)) : (au.KameleoonLogger.error(rb(), t), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.TargetingCondition, t)))
                    }
                }
                e.ConditionFactory = t
            }(a7);
            var oP = {};
            Object.defineProperty(oP, "__esModule", {
                value: !0
            });
            var oS = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ExclusiveCampaign = void 0;
                class t {
                    evaluate(e) {
                        let {
                            variationData: t,
                            experimentId: r
                        } = e, i = Object.keys(t), n = !i.length, a = 1 === i.length && i[0] === r + "";
                        return (0, n$.Ok)(n || a)
                    }
                }
                e.ExclusiveCampaign = t
            }(oS), Object.defineProperty(a8, "__esModule", {
                value: !0
            }), Object.defineProperty(a8, "ApplicationVersion", {
                enumerable: !0,
                get: function() {
                    return eI.ApplicationVersion
                }
            }), Object.defineProperty(a8, "Browser", {
                enumerable: !0,
                get: function() {
                    return el.Browser
                }
            }), Object.defineProperty(a8, "ConditionDataType", {
                enumerable: !0,
                get: function() {
                    return eo.ConditionDataType
                }
            }), Object.defineProperty(a8, "ConditionFactory", {
                enumerable: !0,
                get: function() {
                    return ea.ConditionFactory
                }
            }), Object.defineProperty(a8, "ConditionType", {
                enumerable: !0,
                get: function() {
                    return eo.ConditionType
                }
            }), Object.defineProperty(a8, "Conversion", {
                enumerable: !0,
                get: function() {
                    return eg.Conversion
                }
            }), Object.defineProperty(a8, "ConversionLikelihood", {
                enumerable: !0,
                get: function() {
                    return eV.ConversionLikelihood
                }
            }), Object.defineProperty(a8, "Cookie", {
                enumerable: !0,
                get: function() {
                    return ev.Cookie
                }
            }), Object.defineProperty(a8, "CustomData", {
                enumerable: !0,
                get: function() {
                    return es.CustomData
                }
            }), Object.defineProperty(a8, "Device", {
                enumerable: !0,
                get: function() {
                    return en.Device
                }
            }), Object.defineProperty(a8, "ExclusiveCampaign", {
                enumerable: !0,
                get: function() {
                    return eu.ExclusiveCampaign
                }
            }), Object.defineProperty(a8, "FirstVisit", {
                enumerable: !0,
                get: function() {
                    return eE.FirstVisit
                }
            }), Object.defineProperty(a8, "GeolocationCondition", {
                enumerable: !0,
                get: function() {
                    return ey.GeolocationCondition
                }
            }), Object.defineProperty(a8, "LastVisit", {
                enumerable: !0,
                get: function() {
                    return eO.LastVisit
                }
            }), Object.defineProperty(a8, "NewVisitor", {
                enumerable: !0,
                get: function() {
                    return eS.NewVisitor
                }
            }), Object.defineProperty(a8, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return eh.OperatingSystem
                }
            }), Object.defineProperty(a8, "PageTitle", {
                enumerable: !0,
                get: function() {
                    return ed.PageTitle
                }
            }), Object.defineProperty(a8, "PageUrl", {
                enumerable: !0,
                get: function() {
                    return ec.PageUrl
                }
            }), Object.defineProperty(a8, "PreviousPage", {
                enumerable: !0,
                get: function() {
                    return eT.PreviousPage
                }
            }), Object.defineProperty(a8, "SameDayVisits", {
                enumerable: !0,
                get: function() {
                    return eP.SameDayVisits
                }
            }), Object.defineProperty(a8, "SdkLanguage", {
                enumerable: !0,
                get: function() {
                    return ep.SdkLanguage
                }
            }), Object.defineProperty(a8, "Segment", {
                enumerable: !0,
                get: function() {
                    return eb.Segment
                }
            }), Object.defineProperty(a8, "TargetFeatureFlag", {
                enumerable: !0,
                get: function() {
                    return em.TargetFeatureFlag
                }
            }), Object.defineProperty(a8, "VisitedPages", {
                enumerable: !0,
                get: function() {
                    return eC.VisitedPages
                }
            }), Object.defineProperty(a8, "VisitorCode", {
                enumerable: !0,
                get: function() {
                    return ef.VisitorCode
                }
            }), Object.defineProperty(a8, "Visits", {
                enumerable: !0,
                get: function() {
                    return eD.Visits
                }
            }), en = a9, ea = a7, eo = oP, es = or, eu = oS, el = oe, ec = oa, ed = oi, eg = ot, ef = os, ep = oo, em = og, ev = ou, eh = ol, ey = oc, eb = od, eT = of , eC = op, eE = om, eO = ov, eD = oy, eP = oh, eS = ob, eI = oT, eV = oC, Object.defineProperty(a4, "__esModule", {
                value: !0
            }), Object.defineProperty(a4, "Browser", {
                enumerable: !0,
                get: function() {
                    return eK.Browser
                }
            }), Object.defineProperty(a4, "ConditionFactory", {
                enumerable: !0,
                get: function() {
                    return eK.ConditionFactory
                }
            }), Object.defineProperty(a4, "Conversion", {
                enumerable: !0,
                get: function() {
                    return eK.Conversion
                }
            }), Object.defineProperty(a4, "ConversionLikelihood", {
                enumerable: !0,
                get: function() {
                    return eK.ConversionLikelihood
                }
            }), Object.defineProperty(a4, "Cookie", {
                enumerable: !0,
                get: function() {
                    return eK.Cookie
                }
            }), Object.defineProperty(a4, "CustomData", {
                enumerable: !0,
                get: function() {
                    return eK.CustomData
                }
            }), Object.defineProperty(a4, "DereferencedTargetingDataType", {
                enumerable: !0,
                get: function() {
                    return ew.DereferencedTargetingDataType
                }
            }), Object.defineProperty(a4, "Device", {
                enumerable: !0,
                get: function() {
                    return eK.Device
                }
            }), Object.defineProperty(a4, "EvaluationDataType", {
                enumerable: !0,
                get: function() {
                    return ew.EvaluationDataType
                }
            }), Object.defineProperty(a4, "ExclusiveCampaign", {
                enumerable: !0,
                get: function() {
                    return eK.ExclusiveCampaign
                }
            }), Object.defineProperty(a4, "FirstVisit", {
                enumerable: !0,
                get: function() {
                    return eK.FirstVisit
                }
            }), Object.defineProperty(a4, "GeolocationCondition", {
                enumerable: !0,
                get: function() {
                    return eK.GeolocationCondition
                }
            }), Object.defineProperty(a4, "LastVisit", {
                enumerable: !0,
                get: function() {
                    return eK.LastVisit
                }
            }), Object.defineProperty(a4, "MatchType", {
                enumerable: !0,
                get: function() {
                    return ew.MatchType
                }
            }), Object.defineProperty(a4, "MatchTypeVariation", {
                enumerable: !0,
                get: function() {
                    return ew.MatchTypeVariation
                }
            }), Object.defineProperty(a4, "NewVisitor", {
                enumerable: !0,
                get: function() {
                    return eK.NewVisitor
                }
            }), Object.defineProperty(a4, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return eK.OperatingSystem
                }
            }), Object.defineProperty(a4, "Operator", {
                enumerable: !0,
                get: function() {
                    return ew.Operator
                }
            }), Object.defineProperty(a4, "PageTitle", {
                enumerable: !0,
                get: function() {
                    return eK.PageTitle
                }
            }), Object.defineProperty(a4, "PageUrl", {
                enumerable: !0,
                get: function() {
                    return eK.PageUrl
                }
            }), Object.defineProperty(a4, "PreviousPage", {
                enumerable: !0,
                get: function() {
                    return eK.PreviousPage
                }
            }), Object.defineProperty(a4, "SameDayVisits", {
                enumerable: !0,
                get: function() {
                    return eK.SameDayVisits
                }
            }), Object.defineProperty(a4, "SdkLanguage", {
                enumerable: !0,
                get: function() {
                    return eK.SdkLanguage
                }
            }), Object.defineProperty(a4, "Segment", {
                enumerable: !0,
                get: function() {
                    return eK.Segment
                }
            }), Object.defineProperty(a4, "SegmentType", {
                enumerable: !0,
                get: function() {
                    return ew.SegmentType
                }
            }), Object.defineProperty(a4, "TargetFeatureFlag", {
                enumerable: !0,
                get: function() {
                    return eK.TargetFeatureFlag
                }
            }), Object.defineProperty(a4, "TargetingDataType", {
                enumerable: !0,
                get: function() {
                    return ew.TargetingDataType
                }
            }), Object.defineProperty(a4, "TargetingType", {
                enumerable: !0,
                get: function() {
                    return ew.TargetingType
                }
            }), Object.defineProperty(a4, "Tree", {
                enumerable: !0,
                get: function() {
                    return e_.Tree
                }
            }), Object.defineProperty(a4, "ValueMatchType", {
                enumerable: !0,
                get: function() {
                    return ew.ValueMatchType
                }
            }), Object.defineProperty(a4, "VersionMatchType", {
                enumerable: !0,
                get: function() {
                    return ew.VersionMatchType
                }
            }), Object.defineProperty(a4, "VisitedPages", {
                enumerable: !0,
                get: function() {
                    return eK.VisitedPages
                }
            }), Object.defineProperty(a4, "VisitorCode", {
                enumerable: !0,
                get: function() {
                    return eK.VisitorCode
                }
            }), Object.defineProperty(a4, "VisitorReference", {
                enumerable: !0,
                get: function() {
                    return ew.VisitorReference
                }
            }), Object.defineProperty(a4, "Visits", {
                enumerable: !0,
                get: function() {
                    return eK.Visits
                }
            }), e_ = a6, ew = aw, eK = a8;
            var oI = {},
                oV = {};
            Object.defineProperty(oV, "__esModule", {
                value: !0
            }), oV.VISIT_DURATION = oV.KameleoonStorageKey = oV.DEFAULT_CLIENT_CONFIGURATION = void 0, oV.KameleoonStorageKey = ((ek = {}).ClientData = "kameleoonClientData", ek.TargetingData = "kameleoonTargetingData", ek.TrackingData = "kameleoonTrackingData", ek.VariationData = "kameleoonVariationData", ek.VisitorCode = "kameleoonVisitorCode", ek.ConsentData = "kameleoonConsentData", ek.DataInfo = "kameleoonDataInfo", ek.KameleoonSimulationFFData = "kameleoonSimulationFFData", ek.ForcedFeatureVariation = "kameleoonForcedFeatureVariation", ek.ForcedExperimentVariation = "kameleoonForcedExperimentVariation", ek), oV.DEFAULT_CLIENT_CONFIGURATION = {
                data: {
                    customData: [],
                    featureFlags: [],
                    configuration: {
                        realTimeUpdate: !1,
                        consentType: am.ConsentType.NotRequired,
                        dataApiDomain: "data.kameleoon.io"
                    }
                },
                lastUpdate: ""
            }, oV.VISIT_DURATION = 29 * n9.Milliseconds.Minute;
            var o_ = {},
                ow = {};
            ! function(e) {
                function t(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }

                function r(e) {
                    for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                        i(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    });
                    return e
                }

                function i(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.IntegrityChecker = void 0;
                class n {
                    isDataValid(e) {
                        switch (this.key) {
                            case oV.KameleoonStorageKey.ClientData:
                                return this.checkClientDataIntegrity(e);
                            case oV.KameleoonStorageKey.TargetingData:
                                return this.checkTargetingDataIntegrity(e);
                            case oV.KameleoonStorageKey.DataInfo:
                                return this.checkDataInfoIntegrity(e);
                            case oV.KameleoonStorageKey.VariationData:
                                return this.checkVariationDataIntegrity(e);
                            case oV.KameleoonStorageKey.TrackingData:
                                return this.checkTrackingDataIntegrity(e);
                            default:
                                return !0
                        }
                    }
                    getDefaultData() {
                        switch (this.key) {
                            case oV.KameleoonStorageKey.ClientData:
                                return this.getDefaultClientData();
                            case oV.KameleoonStorageKey.DataInfo:
                                return {
                                    unsentData: {},
                                    nextVisitTime: 0,
                                    mappingIdentifiers: {}
                                };
                            case oV.KameleoonStorageKey.TrackingData:
                                return {
                                    scheduledVisitors: {}
                                };
                            case oV.KameleoonStorageKey.TargetingData:
                            case oV.KameleoonStorageKey.VariationData:
                            case oV.KameleoonStorageKey.ConsentData:
                                return {};
                            case oV.KameleoonStorageKey.VisitorCode:
                            case oV.KameleoonStorageKey.KameleoonSimulationFFData:
                                return "";
                            case oV.KameleoonStorageKey.ForcedExperimentVariation:
                            case oV.KameleoonStorageKey.ForcedFeatureVariation:
                                return {};
                            default:
                                (0, at.exhaustCheck)(this.key)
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
                        return this.hasFields(e, Object.keys(oV.DEFAULT_CLIENT_CONFIGURATION))
                    }
                    checkTargetingDataIntegrity(e) {
                        let t = Object.values(e);
                        if (!t.length) return !0;
                        for (let e of t) {
                            if ("string" == typeof e) continue;
                            let t = e => !this.hasFields(e, ["status"]) || this.hasFields(e, ["sent"]) || this.hasFields(e, ["timestampList"]);
                            for (let [r, i] of Object.entries(e)) {
                                if (Array.isArray(i)) return !1;
                                switch (r) {
                                    case aI.KameleoonData.PageView:
                                    case aI.KameleoonData.Conversion:
                                    case aI.KameleoonData.CustomData:
                                        if (Object.values(i).some(e => t(e))) return !1;
                                        continue;
                                    default:
                                        if (t(i)) return !1
                                }
                            }
                        }
                        return !0
                    }
                    getDefaultClientData() {
                        return r(r({}, oV.DEFAULT_CLIENT_CONFIGURATION), {}, {
                            lastUpdate: new Date().toString()
                        })
                    }
                    hasFields(e, t) {
                        let r = Object.keys(e);
                        return !!(r.length && t.length) && t.every(e => r.includes(e))
                    }
                    constructor(e) {
                        i(this, "key", void 0), this.key = e
                    }
                }
                e.IntegrityChecker = n
            }(ow),
            function(e) {
                function t(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }

                function r(e) {
                    for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                        i(e, t, r[t])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                    });
                    return e
                }

                function i(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.DataStorage = void 0;
                class n {
                    read() {
                        try {
                            let e = this.externalStorage.read(this.storageKey);
                            return null === e ? (0, n$.Err)(new at.KameleoonError(at.KameleoonException.StorageEmpty)) : (0, n$.Ok)(e)
                        } catch (e) {
                            return au.KameleoonLogger.error(rT(), this.storageKey), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.StorageRead, this.storageKey))
                        }
                    }
                    write(e) {
                        try {
                            return this.externalStorage.write(this.storageKey, e), (0, n$.Ok)()
                        } catch (e) {
                            return au.KameleoonLogger.error(rC(), this.storageKey), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.StorageWrite, this.storageKey))
                        }
                    }
                    update(e) {
                        let t;
                        let i = this.read();
                        if (!i.ok) return i.error.type === at.KameleoonException.StorageEmpty ? this.write(e) : i;
                        let n = i.data;
                        return t = "string" == typeof n ? e : r(r({}, n), e), this.write(t)
                    }
                    constructor(e, t) {
                        i(this, "externalStorage", void 0), i(this, "storageKey", void 0), this.externalStorage = e, this.storageKey = t;
                        let r = new ow.IntegrityChecker(t),
                            n = this.read();
                        if (!n.ok) {
                            if (n.error.type === at.KameleoonException.StorageEmpty) {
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
                }
                e.DataStorage = n
            }(o_);
            var oK = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.StorageCleanupManager = void 0;
                class r {
                    initCleanupInterval() {
                        for (let e of Object.values(oV.KameleoonStorageKey)) {
                            let t = null;
                            try {
                                switch (e) {
                                    case oV.KameleoonStorageKey.ForcedFeatureVariation:
                                    case oV.KameleoonStorageKey.ForcedExperimentVariation:
                                    case oV.KameleoonStorageKey.VariationData:
                                    case oV.KameleoonStorageKey.ConsentData:
                                        au.KameleoonLogger.info(rE(), e, this.cleanupInterval), t = setInterval(() => this.cleanupData(e), this.cleanupInterval);
                                        break;
                                    case oV.KameleoonStorageKey.ClientData:
                                    case oV.KameleoonStorageKey.TargetingData:
                                    case oV.KameleoonStorageKey.TrackingData:
                                    case oV.KameleoonStorageKey.VisitorCode:
                                    case oV.KameleoonStorageKey.DataInfo:
                                    case oV.KameleoonStorageKey.KameleoonSimulationFFData:
                                        break;
                                    default:
                                        au.KameleoonLogger.error(rO(), e)
                                }
                            } catch (r) {
                                t && clearInterval(t), au.KameleoonLogger.error(rD(), e, this.cleanupInterval)
                            }
                        }
                    }
                    cleanupData(e) {
                        let t = this.externalStorage.read(e);
                        if (t) {
                            let r = Date.now();
                            switch (e) {
                                case oV.KameleoonStorageKey.VariationData:
                                    this.cleanupVariationData(t, r);
                                    break;
                                case oV.KameleoonStorageKey.ForcedFeatureVariation:
                                    this.cleanupForcedFeatureVariationData(t, r);
                                    break;
                                case oV.KameleoonStorageKey.ForcedExperimentVariation:
                                    this.cleanupForcedExperimentVariationData(t, r);
                                    break;
                                case oV.KameleoonStorageKey.ConsentData:
                                    this.cleanupConsentData(t, r);
                                    break;
                                case oV.KameleoonStorageKey.ClientData:
                                case oV.KameleoonStorageKey.TargetingData:
                                case oV.KameleoonStorageKey.TrackingData:
                                case oV.KameleoonStorageKey.VisitorCode:
                                case oV.KameleoonStorageKey.DataInfo:
                                case oV.KameleoonStorageKey.KameleoonSimulationFFData:
                                    break;
                                default:
                                    au.KameleoonLogger.error(rP(), e)
                            }
                            this.externalStorage.write(e, t)
                        }
                    }
                    cleanupConsentData(e, t) {
                        for (let [r, i] of Object.entries(e)) {
                            if ("boolean" == typeof i) {
                                e[r] = {
                                    consent: i,
                                    expirationTime: t + this.cleanupInterval
                                };
                                continue
                            }
                            "number" == typeof i.expirationTime ? i.expirationTime < t && delete e[r] : i.expirationTime = t + this.cleanupInterval
                        }
                    }
                    cleanupVariationData(e, t) {
                        for (let [r, i] of Object.entries(e)) this.cleanupObjectValues(i, t), 0 === Object.keys(e[r]).length && delete e[r]
                    }
                    cleanupForcedFeatureVariationData(e, t) {
                        for (let [r, i] of Object.entries(e))
                            for (let [n, a] of Object.entries(i)) this.cleanupObjectValues(a, t), 0 === Object.keys(e[+r][n]).length && delete e[+r][n]
                    }
                    cleanupForcedExperimentVariationData(e, t) {
                        for (let [r, i] of Object.entries(e)) this.cleanupObjectValues(i, t), 0 === Object.keys(e[r]).length && delete e[r]
                    }
                    cleanupObjectValues(e, t) {
                        for (let [r, i] of Object.entries(e)) "number" == typeof i.expirationTime ? i.expirationTime < t && delete e[r] : i.expirationTime = t + this.cleanupInterval
                    }
                    constructor(e, r) {
                        t(this, "cleanupInterval", void 0), t(this, "externalStorage", void 0), this.externalStorage = e, this.cleanupInterval = r, 0 < r && this.initCleanupInterval()
                    }
                }
                e.StorageCleanupManager = r
            }(oK);
            var ok = {};
            Object.defineProperty(ok, "__esModule", {
                    value: !0
                }), Object.defineProperty(oI, "__esModule", {
                    value: !0
                }), Object.defineProperty(oI, "ClientDataType", {
                    enumerable: !0,
                    get: function() {
                        return eL.ClientDataType
                    }
                }), Object.defineProperty(oI, "ConsentDataType", {
                    enumerable: !0,
                    get: function() {
                        return eL.ConsentDataType
                    }
                }), Object.defineProperty(oI, "DataInfoType", {
                    enumerable: !0,
                    get: function() {
                        return eL.DataInfoType
                    }
                }), Object.defineProperty(oI, "DataStorage", {
                    enumerable: !0,
                    get: function() {
                        return eM.DataStorage
                    }
                }), Object.defineProperty(oI, "FeatureFlagVariationsType", {
                    enumerable: !0,
                    get: function() {
                        return eL.FeatureFlagVariationsType
                    }
                }), Object.defineProperty(oI, "IExternalStorage", {
                    enumerable: !0,
                    get: function() {
                        return eL.IExternalStorage
                    }
                }), Object.defineProperty(oI, "IStorage", {
                    enumerable: !0,
                    get: function() {
                        return eL.IStorage
                    }
                }), Object.defineProperty(oI, "IntegrityChecker", {
                    enumerable: !0,
                    get: function() {
                        return ej.IntegrityChecker
                    }
                }), Object.defineProperty(oI, "KameleoonStorageKey", {
                    enumerable: !0,
                    get: function() {
                        return eR.KameleoonStorageKey
                    }
                }), Object.defineProperty(oI, "StorageCleanupManager", {
                    enumerable: !0,
                    get: function() {
                        return eA.StorageCleanupManager
                    }
                }), Object.defineProperty(oI, "StorageDataType", {
                    enumerable: !0,
                    get: function() {
                        return eL.StorageDataType
                    }
                }), Object.defineProperty(oI, "TrackingDataType", {
                    enumerable: !0,
                    get: function() {
                        return eL.TrackingDataType
                    }
                }), Object.defineProperty(oI, "VISIT_DURATION", {
                    enumerable: !0,
                    get: function() {
                        return eR.VISIT_DURATION
                    }
                }), Object.defineProperty(oI, "VariationDataType", {
                    enumerable: !0,
                    get: function() {
                        return eL.VariationDataType
                    }
                }), eR = oV, eM = o_, ej = ow, eA = oK, eL = ok,
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.DataManager = void 0;
                    class r {
                        getUnsentData(e) {
                            let t = this.infoStorage.read();
                            if (!t.ok) return [];
                            let r = t.data,
                                i = this.getVisitorData(e);
                            if (!r.unsentData[e] || !i) return [];
                            let n = r.unsentData[e],
                                a = r.nextVisitTime <= Date.now();
                            return a && (r.nextVisitTime = Date.now() + oI.VISIT_DURATION, this.infoStorage.write(r)), this.getDataFromRaw(i, e => {
                                let {
                                    status: t,
                                    key: r,
                                    cdIndex: i
                                } = e;
                                return !!("number" == typeof i && this.persistentCustomDataIndexes.has(i) && a) || n.includes(r) && t === n9.TrackingStatus.Unsent
                            })
                        }
                        getPendingData(e) {
                            let t = this.getVisitorData(e);
                            return t ? this.getDataFromRaw(t, e => {
                                let {
                                    status: t
                                } = e;
                                return t === n9.TrackingStatus.Pending
                            }) : []
                        }
                        getDataFromRaw(e, t) {
                            let r = [];
                            for (let [i, n] of Object.entries(e))
                                if (n) switch (i) {
                                    case aI.KameleoonData.CustomData:
                                        for (let e of Object.values(n)) {
                                            if (!e) continue;
                                            let {
                                                status: n,
                                                index: a
                                            } = e;
                                            if (t({
                                                    status: n,
                                                    key: i,
                                                    cdIndex: a
                                                })) {
                                                let t = aN.CustomData._fromRaw(e);
                                                r.push(t)
                                            }
                                        }
                                        break;
                                    case aI.KameleoonData.Conversion:
                                        for (let e of Object.values(n))
                                            if (e && t({
                                                    status: e.status,
                                                    key: i
                                                })) {
                                                let t = aF.Conversion._fromRaw(e);
                                                r.push(t)
                                            }
                                        break;
                                    case aI.KameleoonData.PageView:
                                        for (let e of Object.values(n))
                                            if (t({
                                                    status: e.status,
                                                    key: i
                                                })) {
                                                let t = aL.PageView._fromRaw(e);
                                                r.push(t)
                                            }
                                        break;
                                    case aI.KameleoonData.GeolocationData:
                                        if (!n) continue;
                                        if (t({
                                                status: n.status,
                                                key: i
                                            })) {
                                            let e = aB.GeolocationData._fromRaw(n);
                                            r.push(e)
                                        }
                                        break;
                                    case aI.KameleoonData.Browser:
                                        if (t({
                                                status: n.status,
                                                key: i
                                            })) {
                                            let e = ax.Browser._fromRaw(n);
                                            r.push(e)
                                        }
                                        break;
                                    case aI.KameleoonData.Device:
                                        if (t({
                                                status: n.status,
                                                key: i
                                            })) {
                                            let e = aU.Device._fromRaw(n);
                                            r.push(e)
                                        }
                                        break;
                                    case aI.KameleoonData.OperatingSystem:
                                        if (t({
                                                status: n.status,
                                                key: i
                                            })) {
                                            let e = aG.OperatingSystem._fromRaw(n);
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
                                for (let [t, i] of Object.entries(e)) {
                                    if (!r[t]) return;
                                    let e = new Set(r[t]);
                                    i.forEach(t => {
                                        let {
                                            data: r
                                        } = t;
                                        e.has(r.type) && e.delete(r.type)
                                    }), i.some(e => {
                                        let {
                                            data: t
                                        } = e;
                                        if (t.type !== aI.KameleoonData.CustomData) return !1;
                                        let {
                                            index: r
                                        } = t;
                                        return this.persistentCustomDataIndexes.has(r) || this.mappingIdentifierCustomDataIndex === r
                                    }) && e.add(aI.KameleoonData.CustomData), r[t] = Array.from(e), r[t].length || delete r[t]
                                }
                                this.infoStorage.write(t.data)
                            }
                        }
                        storeData(e) {
                            for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
                            au.KameleoonLogger.debug(rS(), e, r);
                            let n = this.dataStorage.read(),
                                a = this.infoStorage.read();
                            if (!n.ok) return n;
                            if (!a.ok) return a;
                            let o = n.data,
                                s = a.data;
                            if ("string" == typeof e) this.mutUpdateTargetingData({
                                infoData: s,
                                targetingData: o,
                                visitorCode: e,
                                kameleoonData: r
                            });
                            else
                                for (let [t, r] of Object.entries(e)) this.mutUpdateTargetingData({
                                    infoData: s,
                                    targetingData: o,
                                    visitorCode: t,
                                    kameleoonData: r
                                });
                            this.cleanupData(), this.infoStorage.write(a.data);
                            let u = this.dataStorage.write(o);
                            return au.KameleoonLogger.debug(rI(), e, r, u), u
                        }
                        getTree(e) {
                            if (this.targetingTrees.has(e.id)) return this.targetingTrees.get(e.id);
                            let t = new a4.Tree(e);
                            return this.targetingTrees.set(e.id, t), t
                        }
                        clearTrees() {
                            this.targetingTrees.clear()
                        }
                        isPersistentCustomData(e) {
                            return !!this.persistentCustomDataIndexes.size && !!aP.Utilities.isCustomData(e) && this.persistentCustomDataIndexes.has(e.data.index)
                        }
                        isUniqueIdentifier(e) {
                            var t;
                            let r = this.getVisitorData(e),
                                i = null == r ? void 0 : r[aI.KameleoonData.UniqueIdentifier];
                            return !(null === (t = null == i ? void 0 : i.value) || void 0 === t) && t
                        }
                        getVisitorIdentifier(e) {
                            var t, r, i;
                            let n = this.infoStorage.read();
                            if (!n.ok) return e;
                            let a = n.data;
                            return null !== (t = a.mappingIdentifiers) && void 0 !== t || (a.mappingIdentifiers = {}), null !== (r = null === (i = a.mappingIdentifiers[e]) || void 0 === i ? void 0 : i.mappingIdentifier) && void 0 !== r ? r : e
                        }
                        getMappingIdentifier(e) {
                            let t = this.infoStorage.read();
                            if (t.ok) {
                                let r = t.data;
                                return r.mappingIdentifiers ? r.mappingIdentifiers[e] : void 0
                            }
                        }
                        setMappingIdentifier(e, t) {
                            var r;
                            let i = this.infoStorage.read();
                            if (i.ok) {
                                let n = i.data;
                                null !== (r = n.mappingIdentifiers) && void 0 !== r || (n.mappingIdentifiers = {});
                                let a = n.mappingIdentifiers[e];
                                (!a || a.timestamp < t.timestamp) && (n.mappingIdentifiers[e] = t, this.infoStorage.write(n))
                            }
                        }
                        getVisitorData(e) {
                            this.cleanupData();
                            let t = this.dataStorage.read();
                            if (!t.ok) return;
                            let {
                                visitorReference: r,
                                data: i,
                                isReference: n
                            } = this.dataProcessor.dereferenceData(t.data, e);
                            if (this.packageInfo.isServer && n && !i[r]) {
                                let t = this.infoStorage.read();
                                t.ok && t.data.mappingIdentifiers && delete t.data.mappingIdentifiers[e], delete i[e], r = e
                            }
                            return i[r]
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
                            let i = r[aI.KameleoonData.CustomData];
                            return i && i[this.mappingIdentifierCustomDataIndex] ? i[this.mappingIdentifierCustomDataIndex].value[0] : null
                        }
                        mutUpdateTargetingData(e) {
                            let {
                                infoData: t,
                                visitorCode: r,
                                kameleoonData: i,
                                targetingData: n
                            } = e;
                            for (let e of i) {
                                e.data.type === aI.KameleoonData.CustomData && this.processCustomData({
                                    infoData: t,
                                    customData: e,
                                    mutData: n,
                                    visitorCode: r
                                });
                                let i = this.dataProcessor.mutUpdateData({
                                        infoData: t,
                                        visitorCode: r,
                                        mutData: n,
                                        dataItem: e
                                    }),
                                    a = t.nextDataCleanup;
                                (!a || a && i < a) && (t.nextDataCleanup = i), e.data.status === n9.TrackingStatus.Unsent && this.dataProcessor.mutAddUnsentData({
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
                                i = t.data,
                                n = i.nextDataCleanup;
                            if (n && n < Date.now()) {
                                let e = this.dataProcessor.mutCleanupData(r, i);
                                i.nextDataCleanup = e || void 0, this.infoStorage.write(i), this.dataStorage.write(r)
                            }
                        }
                        processCustomData(e) {
                            let {
                                infoData: t,
                                mutData: r,
                                customData: i,
                                visitorCode: n
                            } = e, {
                                data: a
                            } = i, o = !!(a.value.length && a.value[0].length);
                            if (this.mappingIdentifierCustomDataIndex === a.index && o) {
                                i._isMappingIdentifier = !0;
                                let e = a.value[0];
                                if (n !== e) {
                                    var s;
                                    au.KameleoonLogger.info(rV(), n, e), this.dataProcessor.createReference({
                                        infoData: t,
                                        mutData: r,
                                        visitorCode: n,
                                        linkedVisitor: a.value[0]
                                    }), null !== (s = t.mappingIdentifiers) && void 0 !== s || (t.mappingIdentifiers = {}), t.mappingIdentifiers[e] = {
                                        mappingIdentifier: n,
                                        timestamp: Date.now()
                                    }
                                }
                            }
                            this.localCustomDataIndexes.has(a.index) && (i.status = n9.TrackingStatus.Sent)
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
                            if (!(aI.KameleoonData.CustomData in t)) return new Set;
                            let r = new Set;
                            for (let e in Object.keys(t[aI.KameleoonData.CustomData])) r.add(+e);
                            return r
                        }
                        set customDataIndexes(e) {
                            var t;
                            let [r, i] = [
                                [],
                                []
                            ];
                            e.forEach(e => {
                                e.localOnly && r.push(e.index), e.scope === am.CustomDataScope.Visitor && i.push(e.index)
                            }), this.mappingIdentifierCustomDataIndex = (null === (t = e.find(e => e.isMappingIdentifier)) || void 0 === t ? void 0 : t.index) || null, this.localCustomDataIndexes = new Set(r), this.persistentCustomDataIndexes = new Set(i)
                        }
                        constructor(e) {
                            let {
                                dataStorage: r,
                                infoStorage: i,
                                cleanupInterval: n,
                                packageInfo: a
                            } = e;
                            if (t(this, "dataStorage", void 0), t(this, "infoStorage", void 0), t(this, "dataProcessor", void 0), t(this, "targetingTrees", new Map), t(this, "mappingIdentifierCustomDataIndex", null), t(this, "persistentCustomDataIndexes", new Set), t(this, "localCustomDataIndexes", new Set), t(this, "cleanupIntervalId", null), t(this, "packageInfo", void 0), au.KameleoonLogger.debug(r_(), n), this.dataStorage = r, this.infoStorage = i, this.dataProcessor = new a0.DataProcessor(n, a), this.packageInfo = a, n) try {
                                this.cleanupIntervalId = setInterval(() => {
                                    this.cleanupData()
                                }, n)
                            } catch (e) {
                                throw this.cleanupIntervalId && clearInterval(this.cleanupIntervalId), au.KameleoonLogger.error(rw(), n), e
                            }
                            au.KameleoonLogger.debug(rK(), n)
                        }
                    }
                    e.DataManager = r
                }(a2), Object.defineProperty(aX, "__esModule", {
                    value: !0
                }), Object.defineProperty(aX, "ApplicationVersion", {
                    enumerable: !0,
                    get: function() {
                        return eY.ApplicationVersion
                    }
                }), Object.defineProperty(aX, "ApplicationVersionDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.ApplicationVersionDataType
                    }
                }), Object.defineProperty(aX, "Browser", {
                    enumerable: !0,
                    get: function() {
                        return ex.Browser
                    }
                }), Object.defineProperty(aX, "BrowserDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.BrowserDataType
                    }
                }), Object.defineProperty(aX, "BrowserIndexMap", {
                    enumerable: !0,
                    get: function() {
                        return e$.BrowserIndexMap
                    }
                }), Object.defineProperty(aX, "BrowserType", {
                    enumerable: !0,
                    get: function() {
                        return e$.BrowserType
                    }
                }), Object.defineProperty(aX, "Conversion", {
                    enumerable: !0,
                    get: function() {
                        return eH.Conversion
                    }
                }), Object.defineProperty(aX, "ConversionDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.ConversionDataType
                    }
                }), Object.defineProperty(aX, "ConversionParametersType", {
                    enumerable: !0,
                    get: function() {
                        return e$.ConversionParametersType
                    }
                }), Object.defineProperty(aX, "Cookie", {
                    enumerable: !0,
                    get: function() {
                        return eF.Cookie
                    }
                }), Object.defineProperty(aX, "CookieType", {
                    enumerable: !0,
                    get: function() {
                        return e$.CookieType
                    }
                }), Object.defineProperty(aX, "CustomData", {
                    enumerable: !0,
                    get: function() {
                        return eB.CustomData
                    }
                }), Object.defineProperty(aX, "CustomDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.CustomDataType
                    }
                }), Object.defineProperty(aX, "DataManager", {
                    enumerable: !0,
                    get: function() {
                        return e0.DataManager
                    }
                }), Object.defineProperty(aX, "DataProcessor", {
                    enumerable: !0,
                    get: function() {
                        return eQ.DataProcessor
                    }
                }), Object.defineProperty(aX, "Device", {
                    enumerable: !0,
                    get: function() {
                        return eN.Device
                    }
                }), Object.defineProperty(aX, "DeviceDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.DeviceDataType
                    }
                }), Object.defineProperty(aX, "DeviceType", {
                    enumerable: !0,
                    get: function() {
                        return e$.DeviceType
                    }
                }), Object.defineProperty(aX, "GeolocationData", {
                    enumerable: !0,
                    get: function() {
                        return eq.GeolocationData
                    }
                }), Object.defineProperty(aX, "GeolocationInfoType", {
                    enumerable: !0,
                    get: function() {
                        return e$.GeolocationInfoType
                    }
                }), Object.defineProperty(aX, "IDataManager", {
                    enumerable: !0,
                    get: function() {
                        return e0.IDataManager
                    }
                }), Object.defineProperty(aX, "IdentifierDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.IdentifierDataType
                    }
                }), Object.defineProperty(aX, "KameleoonConversionScore", {
                    enumerable: !0,
                    get: function() {
                        return eJ.KameleoonConversionScore
                    }
                }), Object.defineProperty(aX, "KameleoonData", {
                    enumerable: !0,
                    get: function() {
                        return e$.KameleoonData
                    }
                }), Object.defineProperty(aX, "KameleoonDataItemType", {
                    enumerable: !0,
                    get: function() {
                        return e$.KameleoonDataItemType
                    }
                }), Object.defineProperty(aX, "KameleoonDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.KameleoonDataType
                    }
                }), Object.defineProperty(aX, "OperatingSystem", {
                    enumerable: !0,
                    get: function() {
                        return ez.OperatingSystem
                    }
                }), Object.defineProperty(aX, "OperatingSystemType", {
                    enumerable: !0,
                    get: function() {
                        return e$.OperatingSystemType
                    }
                }), Object.defineProperty(aX, "PageView", {
                    enumerable: !0,
                    get: function() {
                        return eU.PageView
                    }
                }), Object.defineProperty(aX, "PageViewDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.PageViewDataType
                    }
                }), Object.defineProperty(aX, "PageViewParametersType", {
                    enumerable: !0,
                    get: function() {
                        return e$.PageViewParametersType
                    }
                }), Object.defineProperty(aX, "StaticData", {
                    enumerable: !0,
                    get: function() {
                        return eZ.StaticData
                    }
                }), Object.defineProperty(aX, "UniqueIdentifier", {
                    enumerable: !0,
                    get: function() {
                        return eW.UniqueIdentifier
                    }
                }), Object.defineProperty(aX, "UserAgent", {
                    enumerable: !0,
                    get: function() {
                        return eG.UserAgent
                    }
                }), Object.defineProperty(aX, "UserAgentDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.UserAgentDataType
                    }
                }), Object.defineProperty(aX, "VisitsData", {
                    enumerable: !0,
                    get: function() {
                        return eX.VisitsData
                    }
                }), Object.defineProperty(aX, "VisitsDataType", {
                    enumerable: !0,
                    get: function() {
                        return e$.VisitsDataType
                    }
                }), eN = aU, eF = aJ, ex = ax, eU = aL, eG = aQ, eB = aN, eH = aF, eq = aB, ez = aG, eW = aZ, eY = a$, eX = aH, eJ = aq, eQ = a0, eZ = a1, e$ = aI, e0 = a2;
            var oR = {},
                oM = {},
                oj = {},
                oA = {},
                oL = {
                    exports: {}
                },
                oN = {
                    exports: {}
                };
            let oF = function(e) {
                if (e.__esModule) return e;
                var t = e.default;
                if ("function" == typeof t) {
                    var r = function e() {
                        return this instanceof e ? Reflect.construct(t, arguments, this.constructor) : t.apply(this, arguments)
                    };
                    r.prototype = t.prototype
                } else r = {};
                return Object.defineProperty(r, "__esModule", {
                    value: !0
                }), Object.keys(e).forEach(function(t) {
                    var i = Object.getOwnPropertyDescriptor(e, t);
                    Object.defineProperty(r, t, i.get ? i : {
                        enumerable: !0,
                        get: function() {
                            return e[t]
                        }
                    })
                }), r
            }(Object.freeze(Object.defineProperty({
                __proto__: null,
                default: {}
            }, Symbol.toStringTag, {
                value: "Module"
            })));
            e1 = function(e) {
                return function(t) {
                    var r = e.lib,
                        i = r.WordArray,
                        n = r.Hasher,
                        a = e.algo,
                        o = [],
                        s = [];
                    (function() {
                        function e(e) {
                            return (e - (0 | e)) * 4294967296 | 0
                        }
                        for (var r = 2, i = 0; i < 64;)(function(e) {
                            for (var r = t.sqrt(e), i = 2; i <= r; i++)
                                if (!(e % i)) return !1;
                            return !0
                        })(r) && (i < 8 && (o[i] = e(t.pow(r, .5))), s[i] = e(t.pow(r, 1 / 3)), i++), r++
                    })();
                    var u = [],
                        l = a.SHA256 = n.extend({
                            _doReset: function() {
                                this._hash = new i.init(o.slice(0))
                            },
                            _doProcessBlock: function(e, t) {
                                for (var r = this._hash.words, i = r[0], n = r[1], a = r[2], o = r[3], l = r[4], c = r[5], d = r[6], g = r[7], f = 0; f < 64; f++) {
                                    if (f < 16) u[f] = 0 | e[t + f];
                                    else {
                                        var p = u[f - 15],
                                            m = (p << 25 | p >>> 7) ^ (p << 14 | p >>> 18) ^ p >>> 3,
                                            v = u[f - 2],
                                            h = (v << 15 | v >>> 17) ^ (v << 13 | v >>> 19) ^ v >>> 10;
                                        u[f] = m + u[f - 7] + h + u[f - 16]
                                    }
                                    var y = l & c ^ ~l & d,
                                        b = i & n ^ i & a ^ n & a,
                                        T = (i << 30 | i >>> 2) ^ (i << 19 | i >>> 13) ^ (i << 10 | i >>> 22),
                                        C = g + ((l << 26 | l >>> 6) ^ (l << 21 | l >>> 11) ^ (l << 7 | l >>> 25)) + y + s[f] + u[f],
                                        E = T + b;
                                    g = d, d = c, c = l, l = o + C | 0, o = a, a = n, n = i, i = C + E | 0
                                }
                                r[0] = r[0] + i | 0, r[1] = r[1] + n | 0, r[2] = r[2] + a | 0, r[3] = r[3] + o | 0, r[4] = r[4] + l | 0, r[5] = r[5] + c | 0, r[6] = r[6] + d | 0, r[7] = r[7] + g | 0
                            },
                            _doFinalize: function() {
                                var e = this._data,
                                    r = e.words,
                                    i = 8 * this._nDataBytes,
                                    n = 8 * e.sigBytes;
                                return r[n >>> 5] |= 128 << 24 - n % 32, r[(n + 64 >>> 9 << 4) + 14] = t.floor(i / 4294967296), r[(n + 64 >>> 9 << 4) + 15] = i, e.sigBytes = 4 * r.length, this._process(), this._hash
                            },
                            clone: function() {
                                var e = n.clone.call(this);
                                return e._hash = this._hash.clone(), e
                            }
                        });
                    e.SHA256 = n._createHelper(l), e.HmacSHA256 = n._createHmacHelper(l)
                }(Math), e.SHA256
            }, oL.exports = e1((tV || (tV = 1, e2 = function() {
                var e = e || function(e, t) {
                    if ("u" > typeof window && window.crypto && (r = window.crypto), "u" > typeof self && self.crypto && (r = self.crypto), "u" > typeof globalThis && globalThis.crypto && (r = globalThis.crypto), !r && "u" > typeof window && window.msCrypto && (r = window.msCrypto), !r && "u" > typeof nX && nX.crypto && (r = nX.crypto), !r) try {
                        r = oF
                    } catch (e) {}
                    var r, i = function() {
                            if (r) {
                                if ("function" == typeof r.getRandomValues) try {
                                    return r.getRandomValues(new Uint32Array(1))[0]
                                } catch (e) {}
                                if ("function" == typeof r.randomBytes) try {
                                    return r.randomBytes(4).readInt32LE()
                                } catch (e) {}
                            }
                            throw Error("Native crypto module could not be used to get secure random number.")
                        },
                        n = Object.create || function() {
                            function e() {}
                            return function(t) {
                                var r;
                                return e.prototype = t, r = new e, e.prototype = null, r
                            }
                        }(),
                        a = {},
                        o = a.lib = {},
                        s = o.Base = {
                            extend: function(e) {
                                var t = n(this);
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
                        u = o.WordArray = s.extend({
                            init: function(e, r) {
                                e = this.words = e || [], r != t ? this.sigBytes = r : this.sigBytes = 4 * e.length
                            },
                            toString: function(e) {
                                return (e || c).stringify(this)
                            },
                            concat: function(e) {
                                var t = this.words,
                                    r = e.words,
                                    i = this.sigBytes,
                                    n = e.sigBytes;
                                if (this.clamp(), i % 4)
                                    for (var a = 0; a < n; a++) {
                                        var o = r[a >>> 2] >>> 24 - a % 4 * 8 & 255;
                                        t[i + a >>> 2] |= o << 24 - (i + a) % 4 * 8
                                    } else
                                        for (var s = 0; s < n; s += 4) t[i + s >>> 2] = r[s >>> 2];
                                return this.sigBytes += n, this
                            },
                            clamp: function() {
                                var t = this.words,
                                    r = this.sigBytes;
                                t[r >>> 2] &= 4294967295 << 32 - r % 4 * 8, t.length = e.ceil(r / 4)
                            },
                            clone: function() {
                                var e = s.clone.call(this);
                                return e.words = this.words.slice(0), e
                            },
                            random: function(e) {
                                for (var t = [], r = 0; r < e; r += 4) t.push(i());
                                return new u.init(t, e)
                            }
                        }),
                        l = a.enc = {},
                        c = l.Hex = {
                            stringify: function(e) {
                                for (var t = e.words, r = e.sigBytes, i = [], n = 0; n < r; n++) {
                                    var a = t[n >>> 2] >>> 24 - n % 4 * 8 & 255;
                                    i.push((a >>> 4).toString(16)), i.push((15 & a).toString(16))
                                }
                                return i.join("")
                            },
                            parse: function(e) {
                                for (var t = e.length, r = [], i = 0; i < t; i += 2) r[i >>> 3] |= parseInt(e.substr(i, 2), 16) << 24 - i % 8 * 4;
                                return new u.init(r, t / 2)
                            }
                        },
                        d = l.Latin1 = {
                            stringify: function(e) {
                                for (var t = e.words, r = e.sigBytes, i = [], n = 0; n < r; n++) {
                                    var a = t[n >>> 2] >>> 24 - n % 4 * 8 & 255;
                                    i.push(String.fromCharCode(a))
                                }
                                return i.join("")
                            },
                            parse: function(e) {
                                for (var t = e.length, r = [], i = 0; i < t; i++) r[i >>> 2] |= (255 & e.charCodeAt(i)) << 24 - i % 4 * 8;
                                return new u.init(r, t)
                            }
                        },
                        g = l.Utf8 = {
                            stringify: function(e) {
                                try {
                                    return decodeURIComponent(escape(d.stringify(e)))
                                } catch (e) {
                                    throw Error("Malformed UTF-8 data")
                                }
                            },
                            parse: function(e) {
                                return d.parse(unescape(encodeURIComponent(e)))
                            }
                        },
                        f = o.BufferedBlockAlgorithm = s.extend({
                            reset: function() {
                                this._data = new u.init, this._nDataBytes = 0
                            },
                            _append: function(e) {
                                "string" == typeof e && (e = g.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes
                            },
                            _process: function(t) {
                                var r, i = this._data,
                                    n = i.words,
                                    a = i.sigBytes,
                                    o = this.blockSize,
                                    s = a / (4 * o),
                                    l = (s = t ? e.ceil(s) : e.max((0 | s) - this._minBufferSize, 0)) * o,
                                    c = e.min(4 * l, a);
                                if (l) {
                                    for (var d = 0; d < l; d += o) this._doProcessBlock(n, d);
                                    r = n.splice(0, l), i.sigBytes -= c
                                }
                                return new u.init(r, c)
                            },
                            clone: function() {
                                var e = s.clone.call(this);
                                return e._data = this._data.clone(), e
                            },
                            _minBufferSize: 0
                        });
                    o.Hasher = f.extend({
                        cfg: s.extend(),
                        init: function(e) {
                            this.cfg = this.cfg.extend(e), this.reset()
                        },
                        reset: function() {
                            f.reset.call(this), this._doReset()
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
                                return new p.HMAC.init(e, r).finalize(t)
                            }
                        }
                    });
                    var p = a.algo = {};
                    return a
                }(Math);
                return e
            }, oN.exports = e2()), oN.exports));
            var ox = oL.exports;
            ! function(e) {
                var t = ox && ox.__esModule ? ox : {
                    default: ox
                };
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Hasher = void 0;
                class r {
                    static getHashDoubleForMEGroup(e, t) {
                        return this.calculateHash(e + t)
                    }
                    static getHashDouble(e) {
                        let {
                            visitorIdentifier: t,
                            id: r,
                            respoolTime: i
                        } = e, n = "";
                        return i && (n += i + ""), this.calculateHash(t + r + n)
                    }
                    static calculateHash(e) {
                        return parseInt((0, t.default)(e).toString(), 16) / 1157920892373162e62
                    }
                }
                e.Hasher = r
            }(oA), Object.defineProperty(oj, "__esModule", {
                    value: !0
                }), Object.defineProperty(oj, "Hasher", {
                    enumerable: !0,
                    get: function() {
                        return oA.Hasher
                    }
                }),
                function(e) {
                    function t(e, t) {
                        var r = Object.keys(e);
                        if (Object.getOwnPropertySymbols) {
                            var i = Object.getOwnPropertySymbols(e);
                            t && (i = i.filter(function(t) {
                                return Object.getOwnPropertyDescriptor(e, t).enumerable
                            })), r.push.apply(r, i)
                        }
                        return r
                    }

                    function r(e) {
                        for (var r, n = 1; n < arguments.length; n++) r = null == arguments[n] ? {} : arguments[n], n % 2 ? t(Object(r), !0).forEach(function(t) {
                            i(e, t, r[t])
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : t(Object(r)).forEach(function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
                        });
                        return e
                    }

                    function i(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.VariationConfiguration = void 0;
                    class n {
                        updateDataStatus(e) {
                            let {
                                visitorCode: t,
                                experimentIdList: i,
                                status: n
                            } = e, a = this.storage.read();
                            if (!a.ok) return a;
                            let o = a.data;
                            for (let e of (o[t] || (o[t] = {}), i)) o[t][e] = r(r({}, o[t][e]), {}, {
                                status: n
                            });
                            return this.storage.write(o)
                        }
                        getUnsentData(e) {
                            return this.getVariationData(e, e => e === n9.TrackingStatus.Unsent)
                        }
                        getVisitorsWithUnsentData() {
                            au.KameleoonLogger.debug(rk());
                            let e = this.storage.read();
                            if (!e.ok) return au.KameleoonLogger.debug(rR(), e), [];
                            let t = [];
                            for (let [r, i] of Object.entries(e.data)) Object.values(i).some(e => e.status === n9.TrackingStatus.Unsent) && t.push(r);
                            return au.KameleoonLogger.debug(rM(), t), t
                        }
                        getPendingData(e) {
                            return this.getVariationData(e, e => e === n9.TrackingStatus.Pending)
                        }
                        getStoredVariations(e) {
                            let t = this.storage.read();
                            if (!t.ok) return t;
                            let r = t.data[e];
                            return r ? (0, n$.Ok)(r) : (0, n$.Err)(new at.KameleoonError(at.KameleoonException.StorageRead, e))
                        }
                        getVariation(e) {
                            let {
                                visitorCode: t,
                                visitorIdentifier: r,
                                featureFlag: i,
                                targetingData: n,
                                packageInfo: a,
                                clientConfiguration: o,
                                dataManager: s,
                                track: u = !0,
                                withAssignment: l = !1
                            } = e;
                            au.KameleoonLogger.debug(rj(), t, r, i, n, a, l);
                            let {
                                rules: c,
                                featureKey: d,
                                id: g,
                                defaultVariationKey: f
                            } = i;
                            for (let e of c) {
                                let {
                                    segment: c,
                                    experimentId: p,
                                    id: m,
                                    exposition: v,
                                    respoolTime: h,
                                    variationByExposition: y
                                } = e, b = this.getForcedExperimentVariation(t, e.experimentId), T = null;
                                if (b.ok && (T = b.data) && T.forceTargeting) {
                                    au.KameleoonLogger.info(rA(), t, e);
                                    let o = this.createAndSaveForcedTargetedVariation(t, i, e, T, u, l);
                                    return au.KameleoonLogger.debug(rL(), t, r, i, n, a, l, o), (0, n$.Ok)(o)
                                }
                                let C = aP.Utilities.checkTargeting({
                                    segment: c,
                                    visitorCode: t,
                                    experimentId: p,
                                    targetingData: n,
                                    packageInfo: a,
                                    clientConfiguration: o,
                                    dataManager: s,
                                    variationConfiguration: this
                                });
                                if (!C.ok) return au.KameleoonLogger.debug(rN(), t, r, i, n, a, l, C), C;
                                if (!C.data) continue;
                                if (au.KameleoonLogger.info(rF(), t, e), T) {
                                    let o = this.createAndSaveForcedTargetedVariation(t, i, e, T, u, l);
                                    return au.KameleoonLogger.debug(rx(), t, r, i, n, a, l, o), (0, n$.Ok)(o)
                                }
                                let E = oj.Hasher.getHashDouble({
                                    visitorIdentifier: r,
                                    respoolTime: h,
                                    id: m + ""
                                });
                                if (au.KameleoonLogger.debug(rU(), E, r), E <= v) {
                                    let o = this.evaluateCBScores(e, r, n);
                                    if (!o) {
                                        let e = oj.Hasher.getHashDouble({
                                            visitorIdentifier: r,
                                            respoolTime: h,
                                            id: p + ""
                                        });
                                        au.KameleoonLogger.debug(rG(), e, r), o = aP.Utilities.getVariationByHash(y, e)
                                    }
                                    if (o) {
                                        l && this.updateStoredVariations(t, {
                                            [p]: {
                                                variationId: o.variationId,
                                                isTargetedRule: e.type === av.RuleType.TARGETED_DELIVERY,
                                                status: u ? n9.TrackingStatus.Unsent : n9.TrackingStatus.Sent
                                            }
                                        });
                                        let s = {
                                            variationId: o.variationId,
                                            variationKey: o.variationKey,
                                            rule: e,
                                            featureFlagId: g,
                                            featureKey: d,
                                            experimentId: p,
                                            isTargetedRule: e.type === av.RuleType.TARGETED_DELIVERY
                                        };
                                        return au.KameleoonLogger.debug(rB(), t, r, i, n, a, l, s), (0, n$.Ok)(s)
                                    }
                                }
                                if (e.type === av.RuleType.TARGETED_DELIVERY) {
                                    let e = {
                                        featureKey: d,
                                        featureFlagId: g,
                                        experimentId: null,
                                        variationKey: f,
                                        variationId: null,
                                        rule: null,
                                        isTargetedRule: !0
                                    };
                                    return au.KameleoonLogger.debug(rH(), t, r, i, n, a, l, e), (0, n$.Ok)(e)
                                }
                            }
                            let p = {
                                featureKey: d,
                                featureFlagId: g,
                                experimentId: null,
                                variationKey: f,
                                variationId: null,
                                rule: null,
                                isTargetedRule: !1
                            };
                            return au.KameleoonLogger.debug(rq(), t, r, i, n, a, l, p), (0, n$.Ok)(p)
                        }
                        createAndSaveForcedTargetedVariation(e, t, r, i, n, a) {
                            let o = {
                                variationKey: i.varByExp.variationKey,
                                variationId: i.varByExp.variationId,
                                rule: r,
                                featureFlagId: t.id,
                                featureKey: t.featureKey,
                                experimentId: r.experimentId,
                                isTargetedRule: r.type === av.RuleType.TARGETED_DELIVERY
                            };
                            return a && this.updateStoredVariations(e, {
                                [r.experimentId]: {
                                    variationId: o.variationId,
                                    isTargetedRule: r.type === av.RuleType.TARGETED_DELIVERY,
                                    status: n ? n9.TrackingStatus.Unsent : n9.TrackingStatus.Sent
                                }
                            }), o
                        }
                        updateStoredVariations(e, t) {
                            au.KameleoonLogger.debug(rz(), e, t);
                            let r = this.storage.read();
                            if (!r.ok) return au.KameleoonLogger.debug(rW(), e, t, r), r;
                            let i = r.data;
                            for (let r in i[e] || (i[e] = {}), t) i[e][r] = t[r];
                            let n = this.storage.write(i);
                            return au.KameleoonLogger.debug(rY(), e, t, n), n
                        }
                        getVariationData(e, t) {
                            let r = this.getStoredVariations(e);
                            if (!r.ok) return [];
                            let i = [];
                            for (let [e, n] of Object.entries(r.data)) t(n.status) && i.push({
                                experimentId: +e,
                                variationId: n.variationId,
                                isTargetedRule: n.isTargetedRule
                            });
                            return i
                        }
                        updateForcedExperimentVariation(e, t, r) {
                            au.KameleoonLogger.debug(rX(), e, t, r);
                            let i = this.storageForcedExperimentVariations.read();
                            if (!i.ok) return au.KameleoonLogger.debug(rJ(), e, t, r, i), i;
                            let n = i.data;
                            n[e] || (n[e] = {}), r ? n[e][t] = r : delete n[e][t];
                            let a = this.storageForcedExperimentVariations.write(n);
                            return au.KameleoonLogger.debug(rQ(), e, t, r, a), a
                        }
                        updateForcedFeatureVariations(e, t) {
                            au.KameleoonLogger.debug(rZ(), e, t);
                            let r = this.storageForcedFeatureVariations.read();
                            if (!r.ok) return au.KameleoonLogger.debug(r$(), e, t, r), r;
                            let i = r.data;
                            i[0] || (i[0] = {}), i[1] || (i[1] = {});
                            let n = i[0],
                                a = i[1];
                            n[e] || (n[e] = {}), a[e] || (a[e] = {}), t.forEach(t => {
                                (t.simulated ? a[e] : n[e])[t.featureKey] = t
                            });
                            let o = this.storageForcedFeatureVariations.write(i);
                            return au.KameleoonLogger.debug(r0(), e, t, o), o
                        }
                        clearSimulatedVariations(e) {
                            var t;
                            let r;
                            au.KameleoonLogger.debug(r1(), e);
                            let i = this.storageForcedFeatureVariations.read();
                            if (!i.ok) return au.KameleoonLogger.debug(r2(), e, i), i;
                            let n = i.data;
                            return null != n && null !== (t = n[1]) && void 0 !== t && t[e] ? (delete n[1][e], r = this.storageForcedFeatureVariations.write(n)) : r = (0, n$.Ok)(), au.KameleoonLogger.debug(r4(), e, r), r
                        }
                        getForcedFeatureVariation(e, t) {
                            var r, i, n, a;
                            au.KameleoonLogger.debug(r6(), e, t);
                            let o = this.storageForcedFeatureVariations.read();
                            if (!o.ok) return au.KameleoonLogger.debug(r5(), e, t, o), o;
                            let s = null === (r = o.data[1]) || void 0 === r || null === (i = r[e]) || void 0 === i ? void 0 : i[t];
                            if (s) return au.KameleoonLogger.debug(r3(), e, t, s), (0, n$.Ok)(s);
                            let u = null === (n = o.data[0]) || void 0 === n || null === (a = n[e]) || void 0 === a ? void 0 : a[t];
                            return au.KameleoonLogger.debug(r8(), e, t, u), (0, n$.Ok)(u)
                        }
                        getForcedExperimentVariation(e, t) {
                            var r;
                            au.KameleoonLogger.debug(r9(), e, t);
                            let i = this.storageForcedExperimentVariations.read();
                            if (!i.ok) return au.KameleoonLogger.debug(r7(), e, t, i), i;
                            let n = null === (r = i.data[e]) || void 0 === r ? void 0 : r[t];
                            return au.KameleoonLogger.debug(ie(), e, t, n), (0, n$.Ok)(n)
                        }
                        parseForcedVariationData(e) {
                            let t = 1 < arguments.length && void 0 !== arguments[1] && arguments[1],
                                r = this.clientConfiguration.featureFlags.get(e.featureKey);
                            if (!r) return au.KameleoonLogger.error(it(), e.featureKey), null;
                            if (0 === e.experimentId) return {
                                featureKey: e.featureKey,
                                rule: null,
                                varByExp: null,
                                simulated: t
                            };
                            for (let i of r.rules) {
                                if (e.experimentId !== i.experimentId) continue;
                                let r = i.variationByExposition.find(t => t.variationId === e.variationId);
                                if (r) return {
                                    featureKey: e.featureKey,
                                    rule: {
                                        type: i.type,
                                        experimentId: i.experimentId
                                    },
                                    varByExp: {
                                        variationKey: r.variationKey,
                                        variationId: r.variationId
                                    },
                                    simulated: t
                                }
                            }
                            return au.KameleoonLogger.error(ir(), e.variationId), null
                        }
                        simulatedVariationFromJson(e, t) {
                            if (au.KameleoonLogger.debug(ii(), e, t), !this.isSimulatedVariationJson(t)) return null;
                            let r = this.parseForcedVariationData({
                                featureKey: e,
                                variationId: t.varId,
                                experimentId: t.expId
                            }, !0);
                            return au.KameleoonLogger.debug(ia(), e, t, r), r
                        }
                        isSimulatedVariationJson(e) {
                            return e && ("number" == typeof e.expId || null === e.expId)
                        }
                        evaluateCBScores(e, t, r) {
                            if (!r || !r.cbScores) return null;
                            au.KameleoonLogger.debug(io(), e, r, t);
                            let i = e.experimentId,
                                n = new aW.CBScores(r.cbScores.cbs).getValues().get(i),
                                a = null;
                            if (void 0 !== n) {
                                let r = e.variationByExposition,
                                    o = n.map(e => r.filter(t => e.ids.includes(t.variationId))).find(e => 0 < e.length);
                                if (o) {
                                    let r = 0;
                                    if (1 < o.length) {
                                        let n = oj.Hasher.getHashDouble({
                                            visitorIdentifier: t,
                                            respoolTime: e.respoolTime,
                                            id: i + ""
                                        });
                                        au.KameleoonLogger.debug(is(), n, t), r = Math.min(Math.floor(n * o.length), o.length - 1)
                                    }
                                    a = o[r]
                                }
                            }
                            return au.KameleoonLogger.debug(iu(), e, r, t, a), a
                        }
                        constructor(e, t, r, n, a) {
                            i(this, "storage", void 0), i(this, "storageForcedExperimentVariations", void 0), i(this, "storageForcedFeatureVariations", void 0), i(this, "visitorCodeManager", void 0), i(this, "clientConfiguration", void 0), this.storage = e, this.storageForcedExperimentVariations = t, this.storageForcedFeatureVariations = r, this.visitorCodeManager = n, this.clientConfiguration = a, n.setVariationConfiguration(this)
                        }
                    }
                    e.VariationConfiguration = n
                }(oM);
            var oU = {};
            Object.defineProperty(oU, "__esModule", {
                value: !0
            }), Object.defineProperty(oR, "__esModule", {
                value: !0
            }), Object.defineProperty(oR, "FeatureFlagVariationType", {
                enumerable: !0,
                get: function() {
                    return e6.FeatureFlagVariationType
                }
            }), Object.defineProperty(oR, "VariationConfiguration", {
                enumerable: !0,
                get: function() {
                    return e4.VariationConfiguration
                }
            }), e4 = oM, e6 = oU;
            var oG = {},
                oB = {};
            Object.defineProperty(oB, "__esModule", {
                value: !0
            });
            var oH = {},
                oq = {};
            Object.defineProperty(oq, "__esModule", {
                    value: !0
                }), oq.REAL_TIME_EVENT = void 0, oq.REAL_TIME_EVENT = "configuration-update-event",
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.KameleoonEventSource = void 0;
                    class r {
                        get isOpen() {
                            return this.isConnectionOpen
                        }
                        open(e) {
                            this.eventSource.open({
                                onEvent: this.handleMessage(e),
                                url: this.url,
                                eventType: oq.REAL_TIME_EVENT
                            }), this.isConnectionOpen = !0, ac.KameleoonLogger.info(il(), this.url)
                        }
                        close() {
                            this.eventSource.close(), this.isConnectionOpen = !1, ac.KameleoonLogger.info(ic(), this.url)
                        }
                        onError(e) {
                            return this.eventSource.onError ? void this.eventSource.onError(e) : void ac.KameleoonLogger.warning("EventSource does not have `onError` method provided. Real-time errors won't be handled.")
                        }
                        handleMessage(e) {
                            return t => {
                                ac.KameleoonLogger.debug(id(), this.url);
                                let {
                                    siteCode: r,
                                    ts: i
                                } = JSON.parse(t.data);
                                this.siteCode === r && e(i)
                            }
                        }
                        constructor(e) {
                            let {
                                siteCode: r,
                                externalEventSource: i,
                                urlProvider: n
                            } = e;
                            t(this, "eventSource", void 0), t(this, "siteCode", void 0), t(this, "url", void 0), t(this, "isConnectionOpen", void 0), this.url = n.getEventSourceUrl(), this.siteCode = r, this.eventSource = i, this.isConnectionOpen = !1
                        }
                    }
                    e.KameleoonEventSource = r
                }(oH), Object.defineProperty(oG, "__esModule", {
                    value: !0
                }), Object.defineProperty(oG, "EventSourceOpenParametersType", {
                    enumerable: !0,
                    get: function() {
                        return e5.EventSourceOpenParametersType
                    }
                }), Object.defineProperty(oG, "IEventSource", {
                    enumerable: !0,
                    get: function() {
                        return e3.IEventSource
                    }
                }), Object.defineProperty(oG, "IExternalEventSource", {
                    enumerable: !0,
                    get: function() {
                        return e5.IExternalEventSource
                    }
                }), Object.defineProperty(oG, "KameleoonEventSource", {
                    enumerable: !0,
                    get: function() {
                        return e3.KameleoonEventSource
                    }
                }), Object.defineProperty(oG, "REAL_TIME_EVENT", {
                    enumerable: !0,
                    get: function() {
                        return e8.REAL_TIME_EVENT
                    }
                }), Object.defineProperty(oG, "RealTimeEventType", {
                    enumerable: !0,
                    get: function() {
                        return e5.RealTimeEventType
                    }
                }), e5 = oB, e3 = oH, e8 = oq;
            var oz = {},
                oW = {};
            Object.defineProperty(oW, "__esModule", {
                value: !0
            });
            var oY = {};
            Object.defineProperty(oY, "__esModule", {
                value: !0
            }), oY.ZERO_MAX_AGE = oY.VISITOR_CODE_MAX_LENGTH = oY.VISITOR_CODE_LENGTH = oY.PATH = oY.DEFAULT_MAX_AGE = void 0, oY.VISITOR_CODE_LENGTH = 16, oY.VISITOR_CODE_MAX_LENGTH = 255, oY.DEFAULT_MAX_AGE = 31536e3, oY.ZERO_MAX_AGE = 0, oY.PATH = "/";
            var oX = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.VisitorCodeManager = void 0;
                class r {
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
                        return 0 === e.length ? (0, n$.Err)(new at.KameleoonError(at.KameleoonException.VisitorCodeEmpty)) : e.length > oY.VISITOR_CODE_MAX_LENGTH ? (0, n$.Err)(new at.KameleoonError(at.KameleoonException.VisitorCodeMaxLength)) : (0, n$.Ok)()
                    }
                    getVisitorCode(e) {
                        let t;
                        if (au.KameleoonLogger.debug(ig(), e), !this.getDataCallback || !this.setDataCallback) throw Error("Missing getDataCallback or setDataCallback methods in getVisitorCode!");
                        let r = this.getDataCallback(oI.KameleoonStorageKey.VisitorCode);
                        return r && (t = r), t || (e ? (this.validateVisitorCode(e).throw(), t = e, au.KameleoonLogger.debug(ip(), t)) : (t = this.generateVisitorCode(), au.KameleoonLogger.debug(im(), t))), this.processSimulatedVariations(t), this.isConsentRequired || this.setDataCallback({
                            visitorCode: t,
                            key: oI.KameleoonStorageKey.VisitorCode,
                            maxAge: oY.DEFAULT_MAX_AGE,
                            path: oY.PATH
                        }), au.KameleoonLogger.debug(iv(), e, t), t
                    }
                    processSimulatedVariations(e) {
                        if (this.variationConfiguration) {
                            let t = this.getSimulatedVariations(e);
                            try {
                                this.variationConfiguration.clearSimulatedVariations(e).throw(), null !== t && 0 < t.length && this.variationConfiguration.updateForcedFeatureVariations(e, t).throw()
                            } catch (e) {
                                e instanceof Error && au.KameleoonLogger.error(ih(), e.message)
                            }
                        }
                    }
                    getSimulatedVariations(e) {
                        au.KameleoonLogger.debug(iy(), e);
                        let t = this.getDataCallback(oI.KameleoonStorageKey.KameleoonSimulationFFData),
                            r = null;
                        if ("string" == typeof t && 0 < t.length) try {
                            let e = JSON.parse(decodeURIComponent(t));
                            e && "object" == typeof e && (r = Object.entries(e).map(e => {
                                let [t, r] = e;
                                return this.variationConfiguration.simulatedVariationFromJson(t, r)
                            }).filter(e => null !== e))
                        } catch (e) {
                            e instanceof Error && au.KameleoonLogger.error(ib(), e.message)
                        }
                        return au.KameleoonLogger.debug(iT(), e, r), r
                    }
                    generateVisitorCode() {
                        let e = "abcdefghijklmnopqrstuvwxyz0123456789",
                            t = [];
                        for (let r = 0; r < oY.VISITOR_CODE_LENGTH; r++) t.push(e[Math.floor(Math.random() * e.length)]);
                        return t.join("")
                    }
                    setVariationConfiguration(e) {
                        this.variationConfiguration || (this.variationConfiguration = e)
                    }
                    constructor() {
                        t(this, "variationConfiguration", void 0), t(this, "isConsentRequired", !1), t(this, "setDataCallback", void 0), t(this, "getDataCallback", void 0)
                    }
                }
                e.VisitorCodeManager = r
            }(oX), e9 = {
                VisitorCodeManager: !0
            }, Object.defineProperty(oz, "__esModule", {
                value: !0
            }), Object.defineProperty(oz, "VisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return oX.VisitorCodeManager
                }
            }), Object.keys(oW).forEach(function(e) {
                "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(e9, e) || e in oz && oz[e] === oW[e] || Object.defineProperty(oz, e, {
                    enumerable: !0,
                    get: function() {
                        return oW[e]
                    }
                })
            }), Object.keys(oY).forEach(function(e) {
                "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(e9, e) || e in oz && oz[e] === oY[e] || Object.defineProperty(oz, e, {
                    enumerable: !0,
                    get: function() {
                        return oY[e]
                    }
                })
            });
            var oJ = {},
                oQ = {},
                oZ = {},
                o$ = {};
            Object.defineProperty(o$, "__esModule", {
                    value: !0
                }), o$.SYMBOL_SIZE = o$.MAX_BODY_SIZE = void 0, (e7 = te || {})[e7.Kb = 1e3] = "Kb", e7[e7.Mb = 1e3 * e7.Kb] = "Mb", e7[e7.Gb = 1e3 * e7.Mb] = "Gb", te = e7, o$.MAX_BODY_SIZE = 10 * te.Mb, o$.SYMBOL_SIZE = 4,
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.BodyProvider = void 0;
                    class r {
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
                                visitorData: i,
                                userAgent: n,
                                isConsentProvided: a,
                                isMappingIdentifier: o
                            } = e, s = [], u = this.getVariationDataLines(r), l = this.getVisitorDataLines(i);
                            return s.push(...u, ...l), this.addVisitorTrackingLines({
                                visitorCode: t,
                                lines: s,
                                userAgent: n,
                                isConsentProvided: a,
                                isMappingIdentifier: o
                            })
                        }
                        getVisitorDataLines(e) {
                            let t = [];
                            for (let r of e) {
                                let e;
                                if (!(r instanceof a1.StaticData) && (r.data.type === aX.KameleoonData.Conversion || r.data.type === aX.KameleoonData.PageView)) {
                                    let t = r.data.nonce;
                                    t ? e = t : (e = aP.Utilities.getNonce(this.prng), r.data.nonce = e)
                                }
                                e || (e = aP.Utilities.getNonce(this.prng)), t.push(r.url + n7.UrlParameter.Nonce + e)
                            }
                            return t
                        }
                        getVariationDataLines(e) {
                            let t = [];
                            return e.forEach(e => {
                                t.push(n7.UrlEventType.Experiment + n7.UrlParameter.Id + e.experimentId + n7.UrlParameter.VariationId + e.variationId + n7.UrlParameter.Nonce + aP.Utilities.getNonce(this.prng))
                            }), t
                        }
                        prepareVisitorBody(e) {
                            let t = this.trackingVisitors[e];
                            if (!t) return (0, n$.Err)();
                            let {
                                lines: r,
                                userAgent: i,
                                isMappingIdentifier: n,
                                isConsentProvided: a
                            } = t, o = this.getIdentifier(e, n);
                            if (r.length) r.forEach((e, t) => {
                                r[t] = e + o
                            }), au.KameleoonLogger.debug(iC(), r, e, a);
                            else if (a) {
                                let t = this.getActivityLine();
                                r.push(t + o), au.KameleoonLogger.debug(iE(), e)
                            } else au.KameleoonLogger.debug(iO(), e);
                            i && r.length && (r[0] += n7.UrlParameter.UserAgent + i, this.hasUserAgent = !0);
                            let s = this.checkSize(r);
                            return s.ok && this.resultBody.push(...r), s
                        }
                        cleanup() {
                            this.currentSize = 0, this.resultBody = [], this.hasUserAgent = !1, this.trackingVisitors = {}
                        }
                        checkSize(e) {
                            let t;
                            return (t = 0 + e.reduce((e, t) => e + t.length * o$.SYMBOL_SIZE, 0)) + this.currentSize > o$.MAX_BODY_SIZE ? (0, n$.Err)() : (this.currentSize += t, (0, n$.Ok)())
                        }
                        addVisitorTrackingLines(e) {
                            let {
                                visitorCode: t,
                                lines: r,
                                userAgent: i,
                                isConsentProvided: n,
                                isMappingIdentifier: a
                            } = e;
                            return this.trackingVisitors[t] ? (i && (this.trackingVisitors[t].userAgent = i), this.trackingVisitors[t].lines.push(...r)) : this.trackingVisitors[t] = {
                                isMappingIdentifier: a,
                                isConsentProvided: n,
                                userAgent: i,
                                lines: r
                            }, this.prepareVisitorBody(t)
                        }
                        getActivityLine() {
                            return n7.UrlEventType.Activity + n7.UrlParameter.Nonce + aP.Utilities.getNonce(this.prng)
                        }
                        getIdentifier(e, t) {
                            return (t ? n7.UrlParameter.MappingValue : n7.UrlParameter.VisitorCode) + e
                        }
                        constructor(e) {
                            t(this, "prng", void 0), t(this, "currentSize", 0), t(this, "resultBody", []), t(this, "hasUserAgent", !1), t(this, "trackingVisitors", {}), this.prng = e
                        }
                    }
                    e.BodyProvider = r
                }(oZ),
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.Tracker = void 0;
                    class r {
                        scheduleVisitor(e, t) {
                            au.KameleoonLogger.debug(iD(), e, t), this.trackingStorage.read().and(r => {
                                r.scheduledVisitors["_".concat(e)] = {
                                    isConsentProvided: t
                                }, this.trackingStorage.write(r)
                            }), au.KameleoonLogger.debug(iP(), e, t)
                        }
                        checkIsIdentifier(e) {
                            var t, r;
                            let i = this.dataManager.isUniqueIdentifier(e),
                                n = null !== (t = null === (r = this.dataManager.getMappingIdentifier(e)) || void 0 === r ? void 0 : r.mappingIdentifier) && void 0 !== t ? t : e,
                                a = !1;
                            if (i) {
                                let t = this.dataManager.getLinkedVisitor(e),
                                    r = this.dataManager.identifierCustomDataIndex;
                                t || "number" != typeof r ? a = !0 : this.dataManager.storeData(e, new aX.CustomData(r, e))
                            }
                            return a && e != n
                        }
                        getUserAgent(e) {
                            let t = this.dataManager.getVisitorData(e);
                            if (t) {
                                let e = t[aX.KameleoonData.UserAgent];
                                if (e) return e.value
                            }
                        }
                        async sendDataAll() {
                            let e = this.trackingStorage.read();
                            if (e.ok) {
                                let {
                                    scheduledVisitors: t
                                } = e.data;
                                await this.sendData(t)
                            }
                        }
                        async sendDataForVisitor(e, t) {
                            this.trackingStorage.read().ok && await this.sendData({
                                ["_".concat(e)]: {
                                    isConsentProvided: t
                                }
                            })
                        }
                        async sendData(e) {
                            let t = {},
                                r = [],
                                i = [];
                            for (let [n, {
                                    isConsentProvided: a
                                }] of Object.entries(e)) {
                                let e = n.startsWith("_") ? n.substring(1) : n,
                                    o = this.checkIsIdentifier(e),
                                    s = this.getUserAgent(e),
                                    u = this.getUnsentVisitorData(e, a),
                                    l = this.getUnsentVariationData(e, a);
                                if (this.bodyProvider.addData({
                                        visitorCode: e,
                                        variationData: l,
                                        visitorData: u,
                                        userAgent: s,
                                        isConsentProvided: a,
                                        isMappingIdentifier: o
                                    }).ok) t[e] = {
                                    visitorData: u,
                                    variationData: l
                                }, i.push({
                                    visitorCode: e,
                                    isConsentProvided: a
                                }), r.push(n);
                                else {
                                    au.KameleoonLogger.warning("Visitor data to be tracked exceeded the request size limit. Some visitor data is kept to be sent later. If it is not caused by the peak load, decreasing the tracking interval is recommended.");
                                    break
                                }
                            }
                            let {
                                body: n,
                                hasUserAgent: a
                            } = this.bodyProvider.getTrackingBody();
                            if (0 !== r.length && this.trackingStorage.read().and(e => {
                                    r.forEach(t => {
                                        delete e.scheduledVisitors[t]
                                    }), this.trackingStorage.write(e)
                                }), n) {
                                if ((await this.requester.track(n, a)).ok) au.KameleoonLogger.info(iS(), i, t), this.updateDataStatus(t, n9.TrackingStatus.Sent);
                                else {
                                    au.KameleoonLogger.error("Tracking request failed"), au.KameleoonLogger.info(iI(), i, t), this.updateDataStatus(t, n9.TrackingStatus.Unsent);
                                    let e = {};
                                    for (let {
                                            visitorCode: t,
                                            isConsentProvided: r
                                        } of i) e[t = "_".concat(t)] = {
                                        isConsentProvided: r
                                    };
                                    this.addNotTrackedVisitors(e)
                                }
                            }
                        }
                        addNotTrackedVisitors(e) {
                            let t = this.trackingStorage.read();
                            if (!t.ok) return;
                            let {
                                scheduledVisitors: r
                            } = t.data;
                            Object.entries(e).forEach(e => {
                                let [t, {
                                    isConsentProvided: i
                                }] = e;
                                r[t] || (r[t] = {
                                    isConsentProvided: i
                                })
                            }), this.trackingStorage.write({
                                scheduledVisitors: r
                            })
                        }
                        updateDataStatus(e, t) {
                            let r = {};
                            for (let [i, {
                                    visitorData: n,
                                    variationData: a
                                }] of Object.entries(e)) {
                                let e = n.filter(e => !(e instanceof a1.StaticData)).map(e => (e.status = t, e));
                                e.length && (r[i] = e);
                                let o = a.map(e => e.experimentId + "");
                                this.variationConfiguration.updateDataStatus({
                                    visitorCode: i,
                                    experimentIdList: o,
                                    status: t
                                })
                            }
                            0 === Object.keys(r).length || (t === n9.TrackingStatus.Sent ? this.dataManager.storeTrackedData(r) : this.dataManager.storeData(r))
                        }
                        getUnsentVisitorData(e, t) {
                            let r = this.dataManager.getUnsentData(e),
                                i = [];
                            if (!r.length) return [];
                            for (let e of r) !e.url || !t && (e instanceof a1.StaticData || e.data.type !== aX.KameleoonData.Conversion) || i.push(e);
                            if (i.length) {
                                let t = i.filter(e => !(e instanceof a1.StaticData)).map(e => (e.status = n9.TrackingStatus.Pending, e));
                                this.dataManager.storeTrackedData({
                                    [e]: t
                                })
                            }
                            return i
                        }
                        getUnsentVariationData(e, t) {
                            let r = this.variationConfiguration.getUnsentData(e),
                                i = new Set;
                            if (!r.length) return [];
                            let n = r.filter(e => {
                                let r = e.isTargetedRule || t;
                                return r && i.add(e.experimentId + ""), r
                            });
                            return this.variationConfiguration.updateDataStatus({
                                visitorCode: e,
                                experimentIdList: Array.from(i),
                                status: n9.TrackingStatus.Pending
                            }), n
                        }
                        constructor(e) {
                            let {
                                dataManager: r,
                                trackingStorage: i,
                                variationConfiguration: n,
                                trackingInterval: a,
                                requester: o,
                                prng: s
                            } = e;
                            t(this, "dataManager", void 0), t(this, "variationConfiguration", void 0), t(this, "requester", void 0), t(this, "bodyProvider", void 0), t(this, "intervalId", null), t(this, "trackingStorage", void 0), au.KameleoonLogger.debug(iV(), a), this.dataManager = r, this.trackingStorage = i, this.variationConfiguration = n, this.requester = o, this.bodyProvider = new oZ.BodyProvider(s);
                            try {
                                this.intervalId = setInterval(() => {
                                    this.sendDataAll()
                                }, a)
                            } catch (e) {
                                throw this.intervalId && clearInterval(this.intervalId), e
                            }
                            au.KameleoonLogger.debug(i_(), a)
                        }
                    }
                    e.Tracker = r
                }(oQ), Object.defineProperty(oJ, "__esModule", {
                    value: !0
                }), Object.defineProperty(oJ, "ITracker", {
                    enumerable: !0,
                    get: function() {
                        return oQ.ITracker
                    }
                }), Object.defineProperty(oJ, "Tracker", {
                    enumerable: !0,
                    get: function() {
                        return oQ.Tracker
                    }
                }),
                function(e) {
                    function t(e, t, r) {
                        var i;
                        return (t = "symbol" == typeof(i = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : e[t] = r, e
                    }
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.KameleoonClient = void 0;
                    class r {
                        async initialize() {
                            if (this.stubMode) return !1;
                            au.KameleoonLogger.info("CALL: KameleoonClient.initialize()");
                            let e = await this.clientConfiguration.initialize();
                            return e.throw(), this.initialized = !0, au.KameleoonLogger.info(iw(), e.ok), e.ok
                        }
                        addData(e) {
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
                            if (au.KameleoonLogger.info(iK(), e, r), this.visitorCodeManager.validateVisitorCode(e).throw(), !this.initialized) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            this.dataManager.storeData(e, ...r).throw(), au.KameleoonLogger.info(ik(), e, r)
                        }
                        async getRemoteVisitorData(e) {
                            let {
                                visitorCode: t,
                                shouldAddData: r = !0,
                                filters: i = a_.DEFAULT_VISITOR_DATA_FILTERS
                            } = e;
                            if (this.stubMode || (au.KameleoonLogger.info(iR(), t, r, i), !this.initialized)) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            this.visitorCodeManager.validateVisitorCode(t).throw();
                            let {
                                previousVisitAmount: n
                            } = i;
                            if ("number" == typeof n && (1 > n || 25 < n)) throw new at.KameleoonError(at.KameleoonException.VisitAmount);
                            let a = this.dataManager.isUniqueIdentifier(t),
                                o = (await this.requester.getVisitorData({
                                    visitorCode: t,
                                    filters: i,
                                    isMappingIdentifier: a
                                })).throw(),
                                {
                                    visitorData: s,
                                    storageVisitorData: u,
                                    visitsData: l,
                                    mappingIdentifier: c
                                } = aP.Parser.parseVisitorData({
                                    data: o,
                                    filters: i,
                                    visitorCode: t,
                                    dataManager: this.dataManager,
                                    variationConfiguration: this.variationConfiguration
                                });
                            for (let e of u)(r || this.dataManager.isPersistentCustomData(e)) && this.addData(t, e);
                            return l && r && this.addData(t, l), null != i && i.visitorCode && c && this.dataManager.setMappingIdentifier(t, c), au.KameleoonLogger.info(iM(), t, r, i, s), s
                        }
                        trackConversion(e) {
                            let {
                                visitorCode: t,
                                goalId: r,
                                negative: i,
                                revenue: n,
                                metadata: a
                            } = e;
                            this.stubMode || (au.KameleoonLogger.info(ij(), t, r, i, n, a), this.addData(t, new aX.Conversion({
                                goalId: r,
                                revenue: n,
                                negative: i,
                                metadata: a
                            })), this.flush(t), au.KameleoonLogger.info(iA(), t, r, i, n, a))
                        }
                        flush(e) {
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            let t, r = !1;
                            if ("string" == typeof e) t = e;
                            else if (e) {
                                var i;
                                t = e.visitorCode, r = null !== (i = e.instant) && void 0 !== i && i
                            }
                            if (au.KameleoonLogger.info(iL(), t, r), !this.initialized) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            if ("string" == typeof t) this.visitorCodeManager.validateVisitorCode(t).throw(), r ? this.tracker.sendDataForVisitor(t, this._isConsentProvided(t)) : this.tracker.scheduleVisitor(t, this._isConsentProvided(t));
                            else {
                                for (let e of this.dataManager.unsentDataVisitors) this.tracker.scheduleVisitor(e, this._isConsentProvided(e));
                                for (let e of this.variationConfiguration.getVisitorsWithUnsentData()) this.tracker.scheduleVisitor(e, this._isConsentProvided(e));
                                r && this.tracker.sendDataAll()
                            }
                            au.KameleoonLogger.info(iN(), t, r)
                        }
                        getFeatureFlags() {
                            if (this.stubMode || (au.KameleoonLogger.info("CALL: KameleoonClient.getFeatureFlags()"), !this.initialized)) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            let e = this.clientConfiguration.featureFlags,
                                t = [];
                            return e.forEach(e => {
                                let {
                                    id: r,
                                    featureKey: i
                                } = e;
                                t.push({
                                    id: r,
                                    key: i
                                })
                            }), au.KameleoonLogger.info(iF(), t), t
                        }
                        getVisitorFeatureFlags(e) {
                            if (this.stubMode || (au.KameleoonLogger.info(ix(), e), !this.initialized)) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            this.visitorCodeManager.validateVisitorCode(e).throw();
                            let t = this._getActiveFeatureVariations(e),
                                r = [];
                            return t.forEach(e => {
                                let {
                                    featureFlagId: t,
                                    featureKey: i
                                } = e;
                                r.push({
                                    id: t,
                                    key: i
                                })
                            }), au.KameleoonLogger.info(iU(), e, r), r
                        }
                        getVariation(e) {
                            let {
                                visitorCode: t,
                                featureKey: r,
                                track: i = !0
                            } = e;
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            au.KameleoonLogger.info(iG(), t, r, i), this.visitorCodeManager.validateVisitorCode(t).throw();
                            let n = this._getFeatureVariation({
                                visitorCode: t,
                                featureKey: r,
                                track: i
                            }).throw();
                            return au.KameleoonLogger.info(iB(), t, r, i, n), n
                        }
                        getVariations(e) {
                            let {
                                visitorCode: t,
                                onlyActive: r = !1,
                                track: i = !0
                            } = e;
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            au.KameleoonLogger.info(iH(), t, r, i), this.visitorCodeManager.validateVisitorCode(t).throw();
                            let n = new Map;
                            for (let e of this.clientConfiguration.featureFlags.values()) {
                                let a = this._getFeatureVariation({
                                    visitorCode: t,
                                    featureKey: e.featureKey,
                                    track: i
                                });
                                a.ok && (!r || a.data.key !== a_.OFF_VARIATION_KEY) && n.set(e.featureKey, a.data)
                            }
                            return au.KameleoonLogger.info(iq(), t, r, i, n), n
                        }
                        getActiveFeatureFlags(e) {
                            if (this.stubMode || (au.KameleoonLogger.info(iz(), e), !this.initialized)) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            this.visitorCodeManager.validateVisitorCode(e).throw();
                            let t = this._getActiveFeatureVariations(e),
                                r = new Map;
                            return t.forEach(t => {
                                let {
                                    variationKey: i,
                                    featureKey: n,
                                    variationId: a,
                                    experimentId: o
                                } = t, s = [];
                                null !== a && null !== o && (s = this._getFeatureVariables({
                                    visitorCode: e,
                                    featureKey: n,
                                    variationKey: i
                                }));
                                let u = s.map(e => aP.Parser.parseFeatureVariable(e).throw());
                                r.set(t.featureKey, {
                                    key: i,
                                    id: a,
                                    experimentId: o,
                                    variables: u
                                })
                            }), au.KameleoonLogger.info(iW(), e, r), r
                        }
                        getFeatureFlagVariationKey(e, t) {
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            au.KameleoonLogger.info(iY(), e, t), this.visitorCodeManager.validateVisitorCode(e).throw();
                            let {
                                key: r
                            } = this._getFeatureVariation({
                                visitorCode: e,
                                featureKey: t,
                                track: !0
                            }).throw();
                            return au.KameleoonLogger.info(iX(), e, t, r), r
                        }
                        getFeatureFlagVariable(e) {
                            let {
                                visitorCode: t,
                                featureKey: r,
                                variableKey: i
                            } = e;
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            au.KameleoonLogger.info(iJ(), t, r, i), this.visitorCodeManager.validateVisitorCode(t).throw();
                            let {
                                key: n
                            } = this._getFeatureVariation({
                                visitorCode: t,
                                featureKey: r,
                                track: !0
                            }).throw(), a = this._getFeatureVariables({
                                visitorCode: t,
                                featureKey: r,
                                variationKey: n
                            }).find(e => e.key === i);
                            if (!a) throw new at.KameleoonError(at.KameleoonException.FeatureFlagVariableNotFound, i, t);
                            let {
                                type: o,
                                value: s
                            } = aP.Parser.parseFeatureVariable(a).throw(), u = {
                                type: o,
                                value: s
                            };
                            return au.KameleoonLogger.info(iQ(), t, r, i, u), u
                        }
                        getFeatureFlagVariables(e, t) {
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            au.KameleoonLogger.info(iZ(), e, t), this.visitorCodeManager.validateVisitorCode(e).throw();
                            let {
                                key: r
                            } = this._getFeatureVariation({
                                visitorCode: e,
                                featureKey: t,
                                track: !0
                            }).throw(), i = this._getFeatureVariables({
                                visitorCode: e,
                                featureKey: t,
                                variationKey: r
                            }), n = [];
                            for (let e of i) {
                                let t = aP.Parser.parseFeatureVariable(e).throw();
                                n.push(t)
                            }
                            return au.KameleoonLogger.info(i$(), e, t, n), n
                        }
                        isFeatureFlagActive(e, t) {
                            if (this.stubMode) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            let [r, i, n] = ["", "", !0];
                            "string" == typeof e ? (r = e, i = t) : ([r, i] = [e.visitorCode, e.featureKey], void 0 !== e.track && (n = e.track)), au.KameleoonLogger.info(i0(), r, i, n), this.visitorCodeManager.validateVisitorCode(r).throw();
                            try {
                                let {
                                    key: e
                                } = this._getFeatureVariation({
                                    visitorCode: r,
                                    featureKey: i,
                                    track: n
                                }).throw(), t = e !== a_.OFF_VARIATION_KEY;
                                return au.KameleoonLogger.info(i1(), r, i, n, t), t
                            } catch (e) {
                                if (e instanceof at.KameleoonError && e.type === at.KameleoonException.FeatureFlagEnvironmentDisabled) return au.KameleoonLogger.info(i2(), r, i, n), !1;
                                throw e
                            }
                        }
                        async getRemoteData(e) {
                            if (this.stubMode) return null;
                            au.KameleoonLogger.info(i4(), e);
                            let t = await this.requester.getRemoteData(e);
                            return au.KameleoonLogger.info(i6(), e, t), t.throw()
                        }
                        async getVisitorWarehouseAudience(e) {
                            let {
                                visitorCode: t,
                                customDataIndex: r,
                                warehouseKey: i
                            } = e;
                            if (this.stubMode) return null;
                            au.KameleoonLogger.info(i5(), t, r, i), this.visitorCodeManager.validateVisitorCode(t).throw();
                            let n = await this.getRemoteData(i || t);
                            if (!n) throw new at.KameleoonError(at.KameleoonException.RemoteData, "No data found for ".concat(i || t, " key"));
                            if (!n[a_.WAREHOUSE_AUDIENCE_KEY] || 0 === Object.keys(n[a_.WAREHOUSE_AUDIENCE_KEY]).length) return au.KameleoonLogger.info(i3(), t, r, i), null;
                            let a = new aX.CustomData(r, ...Object.keys(n[a_.WAREHOUSE_AUDIENCE_KEY]));
                            return this.dataManager.storeData(t, a), au.KameleoonLogger.info(i8(), t, r, i, a), a
                        }
                        onEvent(e, t) {
                            if (this.stubMode || (au.KameleoonLogger.info(i9(), e), !this.initialized)) throw new at.KameleoonError(at.KameleoonException.Initialization);
                            this.eventManager.addEventHandler(e, t), au.KameleoonLogger.info(i7(), e)
                        }
                        getEngineTrackingCode(e) {
                            if (this.stubMode) return "";
                            au.KameleoonLogger.info(ne(), e), this.visitorCodeManager.validateVisitorCode(e).throw();
                            let t = aP.Utilities.getTrackingCode(this.trackingCache, e);
                            return au.KameleoonLogger.info(nt(), e, t), t
                        }
                        isInitialized() {
                            return au.KameleoonLogger.debug(nr(), this.initialized), this.initialized
                        }
                        setLogLevel(e) {
                            au.KameleoonLogger.setLogLevel(e)
                        }
                        setForcedVariation(e) {
                            let {
                                visitorCode: t,
                                experimentId: r,
                                variationKey: i,
                                forceTargeting: n = !0
                            } = e;
                            this.stubMode || (au.KameleoonLogger.info(ni(), t, r, i, n), this.visitorCodeManager.validateVisitorCode(t).throw(), this._setForcedVariation({
                                visitorCode: t,
                                experimentId: r,
                                variationKey: i,
                                forceTargeting: n
                            }).throw(), au.KameleoonLogger.info(nn(), t, r, i, n))
                        }
                        setUserConsent(e) {
                            let {
                                visitorCode: t,
                                consent: r,
                                setData: i
                            } = e;
                            this.stubMode || (au.KameleoonLogger.info(na(), t, r, i), this.visitorCodeManager.validateVisitorCode(t).throw(), this.updateConsentData(t, r), r ? i({
                                visitorCode: t,
                                key: oI.KameleoonStorageKey.VisitorCode,
                                maxAge: oz.DEFAULT_MAX_AGE,
                                path: oz.PATH
                            }) : this.visitorCodeManager.consentRequired && i({
                                visitorCode: "",
                                key: oI.KameleoonStorageKey.VisitorCode,
                                maxAge: oz.ZERO_MAX_AGE,
                                path: oz.PATH
                            }), this.flush(t), au.KameleoonLogger.info(no(), t, r, i))
                        }
                        updateConsentData(e, t) {
                            let r = this.consentDataStorage.read();
                            if (!r.ok) return void(r.error.type === at.KameleoonException.StorageEmpty && this.consentDataStorage.write({
                                [e]: {
                                    consent: t
                                }
                            }));
                            let i = r.data;
                            i[e] = {
                                consent: t
                            }, this.consentDataStorage.write(i)
                        }
                        _isConsentProvided(e) {
                            au.KameleoonLogger.debug(ns(), e);
                            let {
                                isConsentRequired: t
                            } = this.clientConfiguration, r = this.consentDataStorage.read(), i = !1;
                            if (t) {
                                if (r.ok) {
                                    let t = r.data[e];
                                    i = "boolean" == typeof t ? t : t && t.consent
                                }
                            } else i = !0;
                            return au.KameleoonLogger.debug(nu(), e, i), i
                        }
                        _getFeatureVariables(e) {
                            let {
                                visitorCode: t,
                                featureKey: r,
                                variationKey: i
                            } = e;
                            au.KameleoonLogger.debug(nl(), t, r, i);
                            let n = this.clientConfiguration.featureFlags.get(r);
                            if (!n) throw new at.KameleoonError(at.KameleoonException.FeatureFlagConfigurationNotFound, r);
                            let a = n.variations.find(e => e.key === i);
                            if (!a) throw new at.KameleoonError(at.KameleoonException.FeatureFlagVariationNotFound, i, t);
                            return au.KameleoonLogger.debug(nc(), t, r, i, a.variables), a.variables
                        }
                        _getActiveFeatureVariations(e) {
                            au.KameleoonLogger.debug(nd(), e);
                            let t = this.clientConfiguration.featureFlags,
                                r = [];
                            for (let i of t.values()) {
                                if (!i.environmentEnabled) continue;
                                let t = this._evaluate({
                                    visitorCode: e,
                                    featureFlag: i,
                                    track: !1,
                                    save: !1
                                });
                                t.variationKey !== a_.OFF_VARIATION_KEY && r.push({
                                    variationKey: t.variationKey,
                                    variationId: t.variationId,
                                    experimentId: t.experimentId,
                                    featureFlagId: i.id,
                                    featureKey: i.featureKey,
                                    rule: null,
                                    isTargetedRule: t.ruleType === am.RuleType.TARGETED_DELIVERY
                                })
                            }
                            return au.KameleoonLogger.debug(ng(), e, r), r
                        }
                        _evaluate(e) {
                            let {
                                visitorCode: t,
                                featureFlag: i,
                                track: n,
                                save: a
                            } = e;
                            au.KameleoonLogger.debug(nf(), t, i, n, a);
                            let o, s = null,
                                u = this.dataManager.getVisitorData(t),
                                l = this.variationConfiguration.getForcedFeatureVariation(t, i.featureKey);
                            if (l.ok && (s = l.data), s) o = r.EvaluatedExperiment.fromForcedFeatureVariation(i.defaultVariationKey, s);
                            else if (this._isVisitorNotInHoldout(t, n, a, i, u) && this._isFFUnrestrictedByMEGroup(t, i, u)) {
                                let e = this._getCodeForHash(t, i.bucketingCustomDataIndex, u),
                                    s = this.variationConfiguration.getVariation({
                                        visitorCode: t,
                                        visitorIdentifier: e,
                                        featureFlag: i,
                                        track: n,
                                        withAssignment: a,
                                        targetingData: u,
                                        clientConfiguration: this.clientConfiguration,
                                        dataManager: this.dataManager,
                                        packageInfo: this.externalPackageInfo
                                    }).throw();
                                o = r.EvaluatedExperiment.fromVariationData(s)
                            } else o = r.EvaluatedExperiment.fromDefaultVariationKey(i.defaultVariationKey);
                            return a && !o.isSimulated && null !== o.experimentId && null !== o.variationId && this.variationConfiguration.updateStoredVariations(t, {
                                [o.experimentId]: {
                                    variationId: o.variationId,
                                    isTargetedRule: o.ruleType === am.RuleType.TARGETED_DELIVERY,
                                    status: n ? n9.TrackingStatus.Unsent : n9.TrackingStatus.Sent
                                }
                            }), this.eventManager.fireEvent(ay.EventType.Evaluation, {
                                featureKey: i.featureKey,
                                variation: {
                                    key: o.variationKey,
                                    experimentId: o.experimentId,
                                    id: o.variationId
                                }
                            }), au.KameleoonLogger.debug(np(), t, i, n, a, o), o
                        }
                        _isFFUnrestrictedByMEGroup(e, t, r) {
                            let i = t.mutuallyExclusiveGroup;
                            if (!i) return !0;
                            au.KameleoonLogger.debug(nm(), e, t, r);
                            let n = !0,
                                a = this.clientConfiguration.meGroups.get(i);
                            if (a) {
                                let o = this._getCodeForHash(e, t.bucketingCustomDataIndex, r),
                                    s = oj.Hasher.getHashDoubleForMEGroup(o, i);
                                au.KameleoonLogger.debug(nv(), s, o, i), n = a.getFeatureFlagByHash(s) === t
                            }
                            return au.KameleoonLogger.debug(nh(), e, t, r, n), n
                        }
                        _getFeatureVariation(e) {
                            let {
                                visitorCode: t,
                                featureKey: r,
                                track: i
                            } = e;
                            if (au.KameleoonLogger.debug(ny(), t, r, i), !this.initialized) return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.Initialization));
                            let n = this.clientConfiguration.featureFlags.get(r);
                            if (!n) return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.FeatureFlagConfigurationNotFound, r));
                            if (!n.environmentEnabled) return (0, n$.Err)(new at.KameleoonError(at.KameleoonException.FeatureFlagEnvironmentDisabled, n.featureKey, this.environment));
                            let {
                                experimentId: a,
                                variationId: o,
                                variationKey: s,
                                isSimulated: u
                            } = this._evaluate({
                                visitorCode: t,
                                featureFlag: n,
                                track: i,
                                save: !0
                            }), l = new Map, c = !1;
                            try {
                                this._getFeatureVariables({
                                    visitorCode: t,
                                    featureKey: r,
                                    variationKey: s
                                }).forEach(e => {
                                    c || e.type !== n9.VariableType.JS && e.type !== n9.VariableType.CSS || (c = !0);
                                    let t = aP.Parser.parseFeatureVariable(e).throw();
                                    l.set(e.key, t)
                                })
                            } catch (e) {}
                            a && "number" == typeof o && !u && aP.Utilities.updateCache({
                                cacheManager: this.trackingCache,
                                hasJsCssVariables: c,
                                visitorCode: t,
                                experimentId: a,
                                variationId: o
                            }), i && !u && this.tracker.scheduleVisitor(t, this._isConsentProvided(t));
                            let d = {
                                key: s,
                                id: o,
                                experimentId: a,
                                variables: l
                            };
                            return au.KameleoonLogger.debug(nb(), t, r, i, d), (0, n$.Ok)(d)
                        }
                        _isVisitorNotInHoldout(e, t, r, i, n) {
                            let a = this.clientConfiguration.holdout;
                            if (!a) return !0;
                            au.KameleoonLogger.debug(nT(), e, t, r, i, n);
                            let o = !0,
                                s = this._getCodeForHash(e, null == i ? void 0 : i.bucketingCustomDataIndex, n),
                                u = oj.Hasher.getHashDouble({
                                    visitorIdentifier: s,
                                    respoolTime: null,
                                    id: a.experimentId + ""
                                });
                            au.KameleoonLogger.debug(nC(), u, s);
                            let l = aP.Utilities.getVariationByHash(a.variationByExposition, u);
                            return null !== l && (o = l.variationKey !== a_.IN_HOLDOUT_VARIATION_KEY, r && this.variationConfiguration.updateStoredVariations(e, {
                                [a.experimentId]: {
                                    variationId: l.variationId,
                                    isTargetedRule: !1,
                                    status: t ? n9.TrackingStatus.Unsent : n9.TrackingStatus.Sent
                                }
                            })), au.KameleoonLogger.debug(nE(), e, t, r, i, n, o), o
                        }
                        _setForcedVariation(e) {
                            let {
                                visitorCode: t,
                                experimentId: r,
                                variationKey: i,
                                forceTargeting: n = !0
                            } = e;
                            if (au.KameleoonLogger.debug(nO(), t, r, i, n), null === i) {
                                let e = this.variationConfiguration.updateForcedExperimentVariation(t, r, null);
                                return au.KameleoonLogger.debug(nD(), t, r, i, n, e), e
                            }
                            let a = null,
                                o = null;
                            if (!(a = this.clientConfiguration.experimentMap.get(r))) return au.KameleoonLogger.error(nP(), r, t), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.FeatureFlagExperimentNotFound, r, t));
                            if (void 0 === (o = a.variations.get(i))) return au.KameleoonLogger.error(nS(), i, a, t), (0, n$.Err)(new at.KameleoonError(at.KameleoonException.FeatureFlagVariationNotFound, i, t));
                            a = {
                                type: a.type,
                                experimentId: r
                            }, o = {
                                variationKey: i,
                                variationId: o
                            };
                            let s = this.variationConfiguration.updateForcedExperimentVariation(t, r, {
                                rule: a,
                                varByExp: o,
                                forceTargeting: n
                            });
                            return au.KameleoonLogger.debug(nI(), t, r, i, n, s), s
                        }
                        _getCodeForHash(e, t, r) {
                            let i;
                            if (au.KameleoonLogger.debug(nV(), e, t, r), null != t) {
                                let e = null == r ? void 0 : r.customData;
                                if (e) {
                                    var n;
                                    let r = null === (n = e[t]) || void 0 === n ? void 0 : n.value[0];
                                    r && (i = r)
                                }
                            }
                            return i || (i = this.dataManager.getVisitorIdentifier(e)), au.KameleoonLogger.debug(n_(), e, t, r, i), i
                        }
                        constructor(e) {
                            var r;
                            let {
                                siteCode: i,
                                dependencies: n,
                                configuration: a,
                                internalConfiguration: o,
                                stubMode: s
                            } = e;
                            if (t(this, "variationConfiguration", void 0), t(this, "clientConfiguration", void 0), t(this, "dataManager", void 0), t(this, "consentDataStorage", void 0), t(this, "trackingCache", void 0), t(this, "requester", void 0), t(this, "externalPackageInfo", void 0), t(this, "initialized", !1), t(this, "visitorCodeManager", void 0), t(this, "eventManager", void 0), t(this, "tracker", void 0), t(this, "environment", void 0), t(this, "stubMode", void 0), this.stubMode = s, s) return this.variationConfiguration = {}, this.clientConfiguration = {}, this.dataManager = {}, this.consentDataStorage = {}, this.trackingCache = {}, this.requester = {}, this.externalPackageInfo = {}, this.visitorCodeManager = {}, this.eventManager = {}, this.tracker = {}, void(this.environment = "");
                            let u = null == o ? void 0 : o.externals.externalLogger;
                            u && au.KameleoonLogger.setLogger(u), a3.ConditionFactoryInstance.setConditionFactoryInstance(new a4.ConditionFactory), au.KameleoonLogger.debug(nw(), i, n, a);
                            let {
                                settings: l
                            } = new aO.ClientSettings(i, a);
                            this.environment = l.environment;
                            let {
                                externalStorage: c,
                                externalEventSource: d,
                                externalPackageInfo: g,
                                externalVisitorCodeManager: f,
                                externalRequester: p,
                                externalPRNG: m,
                                customDataManager: v
                            } = o.externals, {
                                useAbortController: h
                            } = o.settings, y = new n3.CacheManager(a_.CACHE_CLEANUP_TIMEOUT), b = new oI.DataStorage(c, oI.KameleoonStorageKey.ClientData), T = new oI.DataStorage(c, oI.KameleoonStorageKey.VariationData), C = new oI.DataStorage(c, oI.KameleoonStorageKey.ForcedExperimentVariation), E = new oI.DataStorage(c, oI.KameleoonStorageKey.ForcedFeatureVariation), O = new oI.DataStorage(c, oI.KameleoonStorageKey.ConsentData), D = new oI.DataStorage(c, oI.KameleoonStorageKey.TrackingData), P = v;
                            if (!P) {
                                let e = new oI.DataStorage(c, oI.KameleoonStorageKey.TargetingData),
                                    t = new oI.DataStorage(c, oI.KameleoonStorageKey.DataInfo);
                                P = new aX.DataManager({
                                    dataStorage: e,
                                    infoStorage: t,
                                    cleanupInterval: l.cleanupInterval,
                                    packageInfo: g
                                })
                            }
                            let S = null !== (r = null == n ? void 0 : n.urlProvider) && void 0 !== r ? r : new n7.UrlProvider;
                            S.initialize({
                                domain: l.networkDomain,
                                siteCode: l.siteCode,
                                packageInfo: g,
                                environment: l.environment
                            });
                            let I = new n7.Requester({
                                    urlProvider: S,
                                    useAbortController: h,
                                    packageInfo: g,
                                    externalRequester: p,
                                    requestTimeout: l.requestTimeout,
                                    trackRetryDelay: l.trackRetryDelay
                                }),
                                V = new oG.KameleoonEventSource({
                                    siteCode: l.siteCode,
                                    externalEventSource: d,
                                    urlProvider: S
                                }),
                                _ = new ay.EventManager,
                                w = new am.ClientConfiguration({
                                    urlProvider: S,
                                    storage: b,
                                    updateInterval: l.updateInterval,
                                    dataManager: P,
                                    eventManager: _,
                                    requester: I,
                                    eventSource: V,
                                    externalVisitorCodeManager: f,
                                    externalPackageInfo: g
                                }),
                                K = new oR.VariationConfiguration(T, C, E, f, w),
                                k = new oJ.Tracker({
                                    dataManager: P,
                                    trackingStorage: D,
                                    variationConfiguration: K,
                                    requester: I,
                                    trackingInterval: l.trackingInterval,
                                    prng: m
                                });
                            this.tracker = k, this.variationConfiguration = K, this.requester = I, this.trackingCache = y, this.dataManager = P, this.clientConfiguration = w, this.externalPackageInfo = g, this.consentDataStorage = O, this.visitorCodeManager = f, this.eventManager = _, null !== l.cleanupInterval && new oI.StorageCleanupManager(c, l.cleanupInterval), au.KameleoonLogger.debug(nK(), i, n, a)
                        }
                    }
                    e.KameleoonClient = r, t(r, "EvaluatedExperiment", class {
                        static fromForcedFeatureVariation(e, t) {
                            var r, i, n;
                            let a = e;
                            return t.varByExp ? a = t.varByExp.variationKey : t.rule && t.rule.type === am.RuleType.EXPERIMENTATION && (a = a_.OFF_VARIATION_KEY), {
                                variationKey: a,
                                variationId: (null === (r = t.varByExp) || void 0 === r ? void 0 : r.variationId) || null,
                                experimentId: (null === (i = t.rule) || void 0 === i ? void 0 : i.experimentId) || null,
                                ruleType: (null === (n = t.rule) || void 0 === n ? void 0 : n.type) || null,
                                isSimulated: t.simulated
                            }
                        }
                        static fromVariationData(e) {
                            var t, r;
                            return {
                                variationKey: e.variationKey,
                                variationId: e.variationId,
                                experimentId: e.experimentId,
                                ruleType: null !== (t = null === (r = e.rule) || void 0 === r ? void 0 : r.type) && void 0 !== t ? t : null,
                                isSimulated: !1
                            }
                        }
                        static fromDefaultVariationKey(e) {
                            return {
                                variationKey: e,
                                variationId: null,
                                experimentId: null,
                                ruleType: null,
                                isSimulated: !1
                            }
                        }
                    })
                }(n5);
            var o0 = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.KameleoonUtils = void 0;
                class t {
                    static simulateSuccessRequest(e, t) {
                        switch (e) {
                            case n7.RequestType.Tracking:
                                return new Promise(e => {
                                    e({
                                        status: 204,
                                        json: () => new Promise(e => e(null)),
                                        text: () => new Promise(e => e("")),
                                        ok: !0
                                    })
                                });
                            case n7.RequestType.Configuration:
                            case n7.RequestType.RemoteData:
                                return new Promise(e => {
                                    e({
                                        status: 200,
                                        json: () => new Promise(e => e(t)),
                                        text: () => new Promise(e => e("")),
                                        ok: !0
                                    })
                                });
                            default:
                                (0, at.exhaustCheck)(e)
                        }
                    }
                    static getCookieValue(e, t) {
                        let r = e.split("; ").find(e => {
                            let [r, i] = e.split("=");
                            return r === t && "" !== i
                        });
                        return r ? r.split("=")[1] : null
                    }
                }
                e.KameleoonUtils = t
            }(o0);
            var o1 = {};
            Object.defineProperty(o1, "__esModule", {
                value: !0
            }), Object.defineProperty(nZ, "__esModule", {
                value: !0
            }), Object.defineProperty(nZ, "ApplicationVersion", {
                enumerable: !0,
                get: function() {
                    return tv.ApplicationVersion
                }
            }), Object.defineProperty(nZ, "ApplicationVersionDataType", {
                enumerable: !0,
                get: function() {
                    return tv.ApplicationVersionDataType
                }
            }), Object.defineProperty(nZ, "BooleanVariableType", {
                enumerable: !0,
                get: function() {
                    return tp.BooleanVariableType
                }
            }), Object.defineProperty(nZ, "Browser", {
                enumerable: !0,
                get: function() {
                    return tv.Browser
                }
            }), Object.defineProperty(nZ, "BrowserDataType", {
                enumerable: !0,
                get: function() {
                    return tE.BrowserDataType
                }
            }), Object.defineProperty(nZ, "BrowserType", {
                enumerable: !0,
                get: function() {
                    return tv.BrowserType
                }
            }), Object.defineProperty(nZ, "ConfigurationDataType", {
                enumerable: !0,
                get: function() {
                    return tf.ConfigurationDataType
                }
            }), Object.defineProperty(nZ, "ConfigurationUpdateEventDataType", {
                enumerable: !0,
                get: function() {
                    return tu.ConfigurationUpdateEventDataType
                }
            }), Object.defineProperty(nZ, "Conversion", {
                enumerable: !0,
                get: function() {
                    return tv.Conversion
                }
            }), Object.defineProperty(nZ, "ConversionParametersType", {
                enumerable: !0,
                get: function() {
                    return tv.ConversionParametersType
                }
            }), Object.defineProperty(nZ, "Cookie", {
                enumerable: !0,
                get: function() {
                    return tv.Cookie
                }
            }), Object.defineProperty(nZ, "CookieType", {
                enumerable: !0,
                get: function() {
                    return tv.CookieType
                }
            }), Object.defineProperty(nZ, "CustomData", {
                enumerable: !0,
                get: function() {
                    return tv.CustomData
                }
            }), Object.defineProperty(nZ, "CustomDataConfigurationType", {
                enumerable: !0,
                get: function() {
                    return tf.CustomDataConfigurationType
                }
            }), Object.defineProperty(nZ, "CustomDataScope", {
                enumerable: !0,
                get: function() {
                    return tf.CustomDataScope
                }
            }), Object.defineProperty(nZ, "CustomDataType", {
                enumerable: !0,
                get: function() {
                    return tE.CustomDataType
                }
            }), Object.defineProperty(nZ, "DataFilterType", {
                enumerable: !0,
                get: function() {
                    return tE.DataFilterType
                }
            }), Object.defineProperty(nZ, "DataInfoType", {
                enumerable: !0,
                get: function() {
                    return ts.DataInfoType
                }
            }), Object.defineProperty(nZ, "DataManager", {
                enumerable: !0,
                get: function() {
                    return tv.DataManager
                }
            }), Object.defineProperty(nZ, "DataManagerParametersType", {
                enumerable: !0,
                get: function() {
                    return tE.DataManagerParametersType
                }
            }), Object.defineProperty(nZ, "DataProcessor", {
                enumerable: !0,
                get: function() {
                    return tv.DataProcessor
                }
            }), Object.defineProperty(nZ, "DataStorage", {
                enumerable: !0,
                get: function() {
                    return ts.DataStorage
                }
            }), Object.defineProperty(nZ, "Device", {
                enumerable: !0,
                get: function() {
                    return tv.Device
                }
            }), Object.defineProperty(nZ, "DeviceDataType", {
                enumerable: !0,
                get: function() {
                    return tE.DeviceDataType
                }
            }), Object.defineProperty(nZ, "DeviceType", {
                enumerable: !0,
                get: function() {
                    return tv.DeviceType
                }
            }), Object.defineProperty(nZ, "Environment", {
                enumerable: !0,
                get: function() {
                    return tm.Environment
                }
            }), Object.defineProperty(nZ, "Err", {
                enumerable: !0,
                get: function() {
                    return tt.Err
                }
            }), Object.defineProperty(nZ, "EvaluationEventDataType", {
                enumerable: !0,
                get: function() {
                    return tu.EvaluationEventDataType
                }
            }), Object.defineProperty(nZ, "EventCallbackType", {
                enumerable: !0,
                get: function() {
                    return tu.EventCallbackType
                }
            }), Object.defineProperty(nZ, "EventDataType", {
                enumerable: !0,
                get: function() {
                    return tu.EventDataType
                }
            }), Object.defineProperty(nZ, "EventSourceOpenParametersType", {
                enumerable: !0,
                get: function() {
                    return th.EventSourceOpenParametersType
                }
            }), Object.defineProperty(nZ, "EventType", {
                enumerable: !0,
                get: function() {
                    return tu.EventType
                }
            }), Object.defineProperty(nZ, "ExternalPackageInfoType", {
                enumerable: !0,
                get: function() {
                    return tm.ExternalPackageInfoType
                }
            }), Object.defineProperty(nZ, "FeatureFlagType", {
                enumerable: !0,
                get: function() {
                    return tp.FeatureFlagType
                }
            }), Object.defineProperty(nZ, "FeatureFlagVariableType", {
                enumerable: !0,
                get: function() {
                    return tp.FeatureFlagVariableType
                }
            }), Object.defineProperty(nZ, "FeatureFlagVariationsType", {
                enumerable: !0,
                get: function() {
                    return ts.FeatureFlagVariationsType
                }
            }), Object.defineProperty(nZ, "FeatureVariableResultType", {
                enumerable: !0,
                get: function() {
                    return tp.FeatureVariableResultType
                }
            }), Object.defineProperty(nZ, "FlushParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.FlushParamsType
                }
            }), Object.defineProperty(nZ, "GeolocationData", {
                enumerable: !0,
                get: function() {
                    return tv.GeolocationData
                }
            }), Object.defineProperty(nZ, "GeolocationDataType", {
                enumerable: !0,
                get: function() {
                    return tE.GeolocationDataType
                }
            }), Object.defineProperty(nZ, "GeolocationInfoType", {
                enumerable: !0,
                get: function() {
                    return tv.GeolocationInfoType
                }
            }), Object.defineProperty(nZ, "GetFeatureFlagVariableParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.GetFeatureFlagVariableParamsType
                }
            }), Object.defineProperty(nZ, "GetVariationParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.GetVariationParamsType
                }
            }), Object.defineProperty(nZ, "GetVariationsParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.GetVariationsParamsType
                }
            }), Object.defineProperty(nZ, "GetVisitorWarehouseAudienceParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.GetVisitorWarehouseAudienceParamsType
                }
            }), Object.defineProperty(nZ, "Header", {
                enumerable: !0,
                get: function() {
                    return ty.Header
                }
            }), Object.defineProperty(nZ, "HeadersType", {
                enumerable: !0,
                get: function() {
                    return ty.HeadersType
                }
            }), Object.defineProperty(nZ, "HttpMethod", {
                enumerable: !0,
                get: function() {
                    return ty.HttpMethod
                }
            }), Object.defineProperty(nZ, "IDataManager", {
                enumerable: !0,
                get: function() {
                    return tv.IDataManager
                }
            }), Object.defineProperty(nZ, "IExternalEventSource", {
                enumerable: !0,
                get: function() {
                    return th.IExternalEventSource
                }
            }), Object.defineProperty(nZ, "IExternalLogger", {
                enumerable: !0,
                get: function() {
                    return tc.IExternalLogger
                }
            }), Object.defineProperty(nZ, "IExternalPRNG", {
                enumerable: !0,
                get: function() {
                    return to.IExternalPRNG
                }
            }), Object.defineProperty(nZ, "IExternalRequester", {
                enumerable: !0,
                get: function() {
                    return ty.IExternalRequester
                }
            }), Object.defineProperty(nZ, "IExternalStorage", {
                enumerable: !0,
                get: function() {
                    return ts.IExternalStorage
                }
            }), Object.defineProperty(nZ, "IKameleoonCore", {
                enumerable: !0,
                get: function() {
                    return tn.IKameleoonClient
                }
            }), Object.defineProperty(nZ, "IStorage", {
                enumerable: !0,
                get: function() {
                    return ts.IStorage
                }
            }), Object.defineProperty(nZ, "ITracker", {
                enumerable: !0,
                get: function() {
                    return tb.ITracker
                }
            }), Object.defineProperty(nZ, "IVisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return tl.IVisitorCodeManager
                }
            }), Object.defineProperty(nZ, "InternalSDKConfigurationType", {
                enumerable: !0,
                get: function() {
                    return tp.InternalSDKConfigurationType
                }
            }), Object.defineProperty(nZ, "InternalsType", {
                enumerable: !0,
                get: function() {
                    return tp.InternalsType
                }
            }), Object.defineProperty(nZ, "IsFeatureFlagActiveParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.IsFeatureFlagActiveParamsType
                }
            }), Object.defineProperty(nZ, "JSONType", {
                enumerable: !0,
                get: function() {
                    return tf.JSONType
                }
            }), Object.defineProperty(nZ, "JSONVariableType", {
                enumerable: !0,
                get: function() {
                    return tp.JSONVariableType
                }
            }), Object.defineProperty(nZ, "KameleoonCore", {
                enumerable: !0,
                get: function() {
                    return tr.KameleoonClient
                }
            }), Object.defineProperty(nZ, "KameleoonData", {
                enumerable: !0,
                get: function() {
                    return tv.KameleoonData
                }
            }), Object.defineProperty(nZ, "KameleoonDataType", {
                enumerable: !0,
                get: function() {
                    return tv.KameleoonDataType
                }
            }), Object.defineProperty(nZ, "KameleoonError", {
                enumerable: !0,
                get: function() {
                    return ta.KameleoonError
                }
            }), Object.defineProperty(nZ, "KameleoonException", {
                enumerable: !0,
                get: function() {
                    return ta.KameleoonException
                }
            }), Object.defineProperty(nZ, "KameleoonLogger", {
                enumerable: !0,
                get: function() {
                    return tc.KameleoonLogger
                }
            }), Object.defineProperty(nZ, "KameleoonResponseType", {
                enumerable: !0,
                get: function() {
                    return ty.KameleoonResponseType
                }
            }), Object.defineProperty(nZ, "KameleoonStorageKey", {
                enumerable: !0,
                get: function() {
                    return ts.KameleoonStorageKey
                }
            }), Object.defineProperty(nZ, "KameleoonUtils", {
                enumerable: !0,
                get: function() {
                    return ti.KameleoonUtils
                }
            }), Object.defineProperty(nZ, "KameleoonVariableType", {
                enumerable: !0,
                get: function() {
                    return tp.KameleoonVariableType
                }
            }), Object.defineProperty(nZ, "KameleoonVariationType", {
                enumerable: !0,
                get: function() {
                    return tp.KameleoonVariationType
                }
            }), Object.defineProperty(nZ, "KameleoonVisitorDataType", {
                enumerable: !0,
                get: function() {
                    return tE.KameleoonVisitorDataType
                }
            }), Object.defineProperty(nZ, "ListUtilities", {
                enumerable: !0,
                get: function() {
                    return to.ListUtilities
                }
            }), Object.defineProperty(nZ, "LogLevel", {
                enumerable: !0,
                get: function() {
                    return tc.LogLevel
                }
            }), Object.defineProperty(nZ, "MappingIdentifierType", {
                enumerable: !0,
                get: function() {
                    return tC.MappingIdentifierType
                }
            }), Object.defineProperty(nZ, "Milliseconds", {
                enumerable: !0,
                get: function() {
                    return tp.Milliseconds
                }
            }), Object.defineProperty(nZ, "MutUpdateTargetingDataParametersType", {
                enumerable: !0,
                get: function() {
                    return tE.MutUpdateTargetingDataParametersType
                }
            }), Object.defineProperty(nZ, "NUMBER_OF_RETRIES", {
                enumerable: !0,
                get: function() {
                    return ty.NUMBER_OF_RETRIES
                }
            }), Object.defineProperty(nZ, "NumberVariableType", {
                enumerable: !0,
                get: function() {
                    return tp.NumberVariableType
                }
            }), Object.defineProperty(nZ, "Ok", {
                enumerable: !0,
                get: function() {
                    return tt.Ok
                }
            }), Object.defineProperty(nZ, "OperatingSystem", {
                enumerable: !0,
                get: function() {
                    return tv.OperatingSystem
                }
            }), Object.defineProperty(nZ, "OperatingSystemDataType", {
                enumerable: !0,
                get: function() {
                    return tE.OperatingSystemDataType
                }
            }), Object.defineProperty(nZ, "OperatingSystemType", {
                enumerable: !0,
                get: function() {
                    return tv.OperatingSystemType
                }
            }), Object.defineProperty(nZ, "PageView", {
                enumerable: !0,
                get: function() {
                    return tv.PageView
                }
            }), Object.defineProperty(nZ, "PageViewDataType", {
                enumerable: !0,
                get: function() {
                    return tE.PageViewDataType
                }
            }), Object.defineProperty(nZ, "PageViewParametersType", {
                enumerable: !0,
                get: function() {
                    return tv.PageViewParametersType
                }
            }), Object.defineProperty(nZ, "Parser", {
                enumerable: !0,
                get: function() {
                    return td.Parser
                }
            }), Object.defineProperty(nZ, "ProcessCustomDataManagerParametersType", {
                enumerable: !0,
                get: function() {
                    return tE.ProcessCustomDataManagerParametersType
                }
            }), Object.defineProperty(nZ, "RemoteVisitorDataParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.RemoteVisitorDataParamsType
                }
            }), Object.defineProperty(nZ, "RequestParametersType", {
                enumerable: !0,
                get: function() {
                    return ty.RequestParametersType
                }
            }), Object.defineProperty(nZ, "RequestType", {
                enumerable: !0,
                get: function() {
                    return ty.RequestType
                }
            }), Object.defineProperty(nZ, "Result", {
                enumerable: !0,
                get: function() {
                    return tt.Result
                }
            }), Object.defineProperty(nZ, "RetryCountType", {
                enumerable: !0,
                get: function() {
                    return ty.RetryCountType
                }
            }), Object.defineProperty(nZ, "SDKConfigurationType", {
                enumerable: !0,
                get: function() {
                    return tp.SDKConfigurationType
                }
            }), Object.defineProperty(nZ, "SDKCoreParameters", {
                enumerable: !0,
                get: function() {
                    return tp.SDKCoreParameters
                }
            }), Object.defineProperty(nZ, "SdkLanguageType", {
                enumerable: !0,
                get: function() {
                    return tg.SdkLanguageType
                }
            }), Object.defineProperty(nZ, "SegmentType", {
                enumerable: !0,
                get: function() {
                    return tT.SegmentType
                }
            }), Object.defineProperty(nZ, "SendRequestParametersType", {
                enumerable: !0,
                get: function() {
                    return ty.SendRequestParametersType
                }
            }), Object.defineProperty(nZ, "SetDataCallbackParametersType", {
                enumerable: !0,
                get: function() {
                    return tp.SetDataCallbackParametersType
                }
            }), Object.defineProperty(nZ, "SetForcedVariationParametersType", {
                enumerable: !0,
                get: function() {
                    return tp.SetForcedVariationParametersType
                }
            }), Object.defineProperty(nZ, "SimulateRequestDataType", {
                enumerable: !0,
                get: function() {
                    return tp.SimulateRequestDataType
                }
            }), Object.defineProperty(nZ, "StaticData", {
                enumerable: !0,
                get: function() {
                    return tv.StaticData
                }
            }), Object.defineProperty(nZ, "StorageDataType", {
                enumerable: !0,
                get: function() {
                    return ts.StorageDataType
                }
            }), Object.defineProperty(nZ, "StringVariableType", {
                enumerable: !0,
                get: function() {
                    return tp.StringVariableType
                }
            }), Object.defineProperty(nZ, "TargetingDataType", {
                enumerable: !0,
                get: function() {
                    return tT.TargetingDataType
                }
            }), Object.defineProperty(nZ, "TrackConversionParamsType", {
                enumerable: !0,
                get: function() {
                    return tp.TrackConversionParamsType
                }
            }), Object.defineProperty(nZ, "TrackingStatus", {
                enumerable: !0,
                get: function() {
                    return tp.TrackingStatus
                }
            }), Object.defineProperty(nZ, "Tree", {
                enumerable: !0,
                get: function() {
                    return tT.Tree
                }
            }), Object.defineProperty(nZ, "UniqueIdentifier", {
                enumerable: !0,
                get: function() {
                    return tv.UniqueIdentifier
                }
            }), Object.defineProperty(nZ, "UserAgent", {
                enumerable: !0,
                get: function() {
                    return tv.UserAgent
                }
            }), Object.defineProperty(nZ, "Utilities", {
                enumerable: !0,
                get: function() {
                    return to.Utilities
                }
            }), Object.defineProperty(nZ, "VISITOR_CODE_LENGTH", {
                enumerable: !0,
                get: function() {
                    return tl.VISITOR_CODE_LENGTH
                }
            }), Object.defineProperty(nZ, "VISIT_DURATION", {
                enumerable: !0,
                get: function() {
                    return ts.VISIT_DURATION
                }
            }), Object.defineProperty(nZ, "Validator", {
                enumerable: !0,
                get: function() {
                    return to.Validator
                }
            }), Object.defineProperty(nZ, "VariableType", {
                enumerable: !0,
                get: function() {
                    return tp.VariableType
                }
            }), Object.defineProperty(nZ, "VariationType", {
                enumerable: !0,
                get: function() {
                    return tp.VariationType
                }
            }), Object.defineProperty(nZ, "VisitDataType", {
                enumerable: !0,
                get: function() {
                    return tE.VisitDataType
                }
            }), Object.defineProperty(nZ, "VisitorCodeManager", {
                enumerable: !0,
                get: function() {
                    return tl.VisitorCodeManager
                }
            }), Object.defineProperty(nZ, "VisitorDataFiltersType", {
                enumerable: !0,
                get: function() {
                    return to.VisitorDataFiltersType
                }
            }), Object.defineProperty(nZ, "VisitorsDataType", {
                enumerable: !0,
                get: function() {
                    return tE.VisitorsDataType
                }
            }), tt = n$, tr = n5, ti = o0, tn = o1, ta = at, to = aP, ts = oI, tu = ay, tl = oz, tc = au, td = aj, tg = a_, tf = am, tp = n9, tm = af, tv = aX, th = oG, ty = n7, tb = oJ, tT = a4, tC = ok, tE = aI;
            var o2 = {},
                o4 = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.Requester = void 0;
                class t {
                    async sendRequest(e) {
                        let {
                            url: t,
                            parameters: r
                        } = e;
                        return await fetch(t, r)
                    }
                }
                e.Requester = t
            }(o4);
            var o6 = {},
                o5 = {},
                o3 = {};
            Object.defineProperty(o3, "__esModule", {
                    value: !0
                }), o3.VISIT_DURATION = o3.CookieParameter = o3.ACTIVITY_INTERVAL = void 0, o3.CookieParameter = ((tO = {}).PairsDelimiter = "; ", tO.KeyValueDelimiter = "=", tO.MaxAge = "Max-Age", tO.Path = "Path", tO.Domain = "Domain", tO), o3.ACTIVITY_INTERVAL = 15 * nZ.Milliseconds.Second, o3.VISIT_DURATION = 30 * nZ.Milliseconds.Minute,
                function(e) {
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.KameleoonVisitorCodeManager = void 0;
                    class t {
                        getData(e) {
                            nZ.KameleoonLogger.debug(nk(), e);
                            let t = document.cookie,
                                r = null;
                            return t && (r = nZ.KameleoonUtils.getCookieValue(t, e)), nZ.KameleoonLogger.debug(nR(), e, r), r
                        }
                        setData(e) {
                            let {
                                visitorCode: t,
                                domain: r,
                                maxAge: i,
                                key: n,
                                path: a
                            } = e, o = this.getResultCookie({
                                domain: r,
                                visitorCode: t,
                                key: n,
                                maxAge: i,
                                path: a
                            });
                            document.cookie = o, nZ.KameleoonLogger.debug(nM(), o, t)
                        }
                        getResultCookie(e) {
                            let {
                                domain: t,
                                visitorCode: r,
                                maxAge: i,
                                key: n,
                                path: a
                            } = e, o = [n + o3.CookieParameter.KeyValueDelimiter + r, o3.CookieParameter.MaxAge + o3.CookieParameter.KeyValueDelimiter + i, o3.CookieParameter.Path + o3.CookieParameter.KeyValueDelimiter + a];
                            return t && o.push(o3.CookieParameter.Domain + o3.CookieParameter.KeyValueDelimiter + t), o.join(o3.CookieParameter.PairsDelimiter)
                        }
                    }
                    e.KameleoonVisitorCodeManager = t
                }(o5),
                function(e) {
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), e.DataStorage = void 0;
                    class t {
                        read(e) {
                            let t = localStorage.getItem(e);
                            return e !== nZ.KameleoonStorageKey.ConsentData || t && "{}" !== t ? t ? JSON.parse(t) : null : this.getEngineConsentData()
                        }
                        write(e, t) {
                            localStorage.setItem(e, JSON.stringify(t))
                        }
                        getEngineConsentData() {
                            this.visitorCodeManager || (this.visitorCodeManager = new o5.KameleoonVisitorCodeManager);
                            let e = this.visitorCodeManager.getData(nZ.KameleoonStorageKey.VisitorCode);
                            if (!e) return null;
                            try {
                                var t;
                                let r = localStorage.getItem("kameleoonLegalConsent");
                                if (!r) return null;
                                let i = JSON.parse(r);
                                return "boolean" == typeof(null == i || null === (t = i.value) || void 0 === t ? void 0 : t.AB_TESTING) ? {
                                    [e]: i.value.AB_TESTING
                                } : null
                            } catch (e) {
                                return null
                            }
                        }
                        constructor() {
                            var e, t, r;
                            t = void 0, (e = "symbol" == typeof(r = function(e, t) {
                                if ("object" != typeof e || !e) return e;
                                var r = e[Symbol.toPrimitive];
                                if (void 0 !== r) {
                                    var i = r.call(e, t || "default");
                                    if ("object" != typeof i) return i;
                                    throw TypeError("@@toPrimitive must return a primitive value.")
                                }
                                return ("string" === t ? String : Number)(e)
                            }(e = "visitorCodeManager", "string")) ? r : r + "") in this ? Object.defineProperty(this, e, {
                                value: t,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : this[e] = t
                        }
                    }
                    e.DataStorage = t
                }(o6);
            var o8 = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.KameleoonEventSource = void 0;
                class t {
                    open(e) {
                        let {
                            eventType: t,
                            onEvent: r,
                            url: i
                        } = e, n = new EventSource(i);
                        this.eventSource = n, this.eventSource.addEventListener(t, r)
                    }
                    close() {
                        this.eventSource && this.eventSource.close()
                    }
                    onError(e) {
                        this.eventSource && (this.eventSource.onerror = e)
                    }
                    constructor() {
                        var e, t, r;
                        t = void 0, (e = "symbol" == typeof(r = function(e, t) {
                            if ("object" != typeof e || !e) return e;
                            var r = e[Symbol.toPrimitive];
                            if (void 0 !== r) {
                                var i = r.call(e, t || "default");
                                if ("object" != typeof i) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return ("string" === t ? String : Number)(e)
                        }(e = "eventSource", "string")) ? r : r + "") in this ? Object.defineProperty(this, e, {
                            value: t,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : this[e] = t
                    }
                }
                e.KameleoonEventSource = t
            }(o8);
            var o9 = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.KameleoonPRNG = void 0;
                class t {
                    getRandomNumber() {
                        var e;
                        if ("u" > typeof window && null !== (e = window) && void 0 !== e && e.crypto) {
                            let e = new Uint32Array(1);
                            return window.crypto.getRandomValues(e), e[0] / 4294967296
                        }
                        return Math.random()
                    }
                }
                e.KameleoonPRNG = t
            }(o9);
            var o7 = {};
            ! function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.DefaultLogger = void 0;
                class t {
                    log(e, t) {
                        t = "".concat(new Date().toLocaleString("en-US", {
                            timeZoneName: "short"
                        }), " ").concat(t), e === nZ.LogLevel.DEBUG ? console.debug(t) : e === nZ.LogLevel.INFO ? console.info(t) : e === nZ.LogLevel.WARNING ? console.warn(t) : e === nZ.LogLevel.ERROR && console.error(t)
                    }
                }
                e.DefaultLogger = t
            }(o7);
            var se = {},
                st = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.VisitorActivityManager = void 0;
                class r {
                    setup(e) {
                        setInterval(() => {
                            this.updateLastActivity()
                        }, e), this.updateLastActivity()
                    }
                    updateLastActivity() {
                        let e = this.dataManager.updateLastActivity();
                        e && this.tracker.scheduleVisitor(e, this.isConsentProvided(e))
                    }
                    constructor(e, r, i, n) {
                        t(this, "dataManager", void 0), t(this, "tracker", void 0), t(this, "isConsentProvided", void 0), nZ.KameleoonLogger.debug(nj(), n), this.dataManager = e, this.tracker = r, this.isConsentProvided = i, this.setup(n), nZ.KameleoonLogger.debug(nA(), n)
                    }
                }
                e.VisitorActivityManager = r
            }(st), Object.defineProperty(se, "__esModule", {
                value: !0
            }), Object.defineProperty(se, "VisitorActivityManager", {
                enumerable: !0,
                get: function() {
                    return st.VisitorActivityManager
                }
            });
            var sr = {},
                si = {};
            ! function(e) {
                function t(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.default = e.Utils = e.BrowserParser = void 0;
                class r {
                    static getFirstMatch(e, t) {
                        let r = t.match(e);
                        return r && 0 < r.length && r[1] || ""
                    }
                    static getSecondMatch(e, t) {
                        let r = t.match(e);
                        return r && 1 < r.length && r[2] || ""
                    }
                    static assign(e) {
                        for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
                        return Object.assign(e, ...r)
                    }
                }
                e.Utils = r;
                class i {
                    parseBrowser() {
                        let e = [{
                            test: [/chrome|crios|crmo/i],
                            describe: e => ({
                                name: nZ.BrowserType.Chrome,
                                version: r.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/firefox|iceweasel|fxios/i],
                            describe: e => ({
                                name: nZ.BrowserType.Firefox,
                                version: r.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/safari|applewebkit/i],
                            describe: e => ({
                                name: nZ.BrowserType.Safari,
                                version: r.getFirstMatch(/version\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/opr\/|opios/i],
                            describe: e => ({
                                name: nZ.BrowserType.Opera,
                                version: r.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i, e)
                            })
                        }, {
                            test: [/edg([ea]|ios)/i],
                            describe: e => ({
                                name: nZ.BrowserType.InternetExplorer,
                                version: r.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/googlebot/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, e) || r.getFirstMatch(/version\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/SamsungBrowser/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/yabrowser/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/ucbrowser/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/vivaldi/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/phantom/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/electron/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/chromium/i],
                            describe: e => ({
                                name: nZ.BrowserType.Other,
                                version: r.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/opera/i],
                            describe: e => ({
                                name: nZ.BrowserType.Opera,
                                version: r.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/msie|trident/i],
                            describe: e => ({
                                name: nZ.BrowserType.InternetExplorer,
                                version: r.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i, e)
                            })
                        }, {
                            test: [/.*/i],
                            describe: e => {
                                let t = e.includes("(") ? /^(.*)\/(.*)[ \t]\((.*)/ : /^(.*)\/(.*) /;
                                return {
                                    name: nZ.BrowserType.Other,
                                    version: r.getSecondMatch(t, e)
                                }
                            }
                        }].find(e => e.test.some(e => e.test(this.userAgent)));
                        return e && (this.parsedResult.browser = e.describe(this.userAgent)), this.parsedResult.browser || {}
                    }
                    parseOS() {
                        let e = [{
                            test: [/windows phone/i],
                            describe: () => ({
                                name: nZ.OperatingSystemType.WindowsPhone
                            })
                        }, {
                            test: [/windows /i],
                            describe: () => ({
                                name: nZ.OperatingSystemType.Windows
                            })
                        }, {
                            test: [/Macintosh(.*?) FxiOS(.*?) Version\//],
                            describe: e => ({
                                name: nZ.OperatingSystemType.IOS,
                                version: r.getSecondMatch(/(Version\/)(\d[\d.]+)/, e)
                            })
                        }, {
                            test: [/macintosh/i],
                            describe: e => ({
                                name: nZ.OperatingSystemType.Mac,
                                version: r.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, e).replace(/[_\s]/g, ".")
                            })
                        }, {
                            test: [/(ipod|iphone|ipad)/i],
                            describe: e => ({
                                name: nZ.OperatingSystemType.IOS,
                                version: r.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, e).replace(/[_\s]/g, ".")
                            })
                        }, {
                            test: [/android/i],
                            describe: () => ({
                                name: nZ.OperatingSystemType.Android
                            })
                        }, {
                            test: [/linux/i],
                            describe: () => ({
                                name: nZ.OperatingSystemType.Linux
                            })
                        }].find(e => e.test.some(e => e.test(this.userAgent)));
                        return e && (this.parsedResult.os = e.describe(this.userAgent)), this.parsedResult.os || {}
                    }
                    parsePlatform() {
                        let e = [{
                            test: [/huserAgentwei/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/nexus\s*(?:7|8|9|10).*/i],
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: [/ipad/i],
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: [/Macintosh(.*?) FxiOS(.*?) Version\//],
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: [/kftt build/i],
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: [/silk/i],
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: [/tablet(?! pc)/i],
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: [/ipod|iphone/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/[^-]mobi/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/blackberry/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/bada/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/windows phone/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/android/i],
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: [/ios/i],
                            describe: () => ({
                                type: nZ.DeviceType.Desktop
                            })
                        }, {
                            test: [/windows/i],
                            describe: () => ({
                                type: nZ.DeviceType.Desktop
                            })
                        }, {
                            test: [/linux/i],
                            describe: () => ({
                                type: nZ.DeviceType.Desktop
                            })
                        }].find(e => e.test.some(e => e.test(this.userAgent))) || [{
                            test: () => {
                                var e, t;
                                return (null === (e = this.parsedResult.os) || void 0 === e ? void 0 : e.name) === nZ.OperatingSystemType.Android && 3 <= +((null === (t = this.parsedResult.os) || void 0 === t ? void 0 : t.version) + "").split(".")[0]
                            },
                            describe: () => ({
                                type: nZ.DeviceType.Tablet
                            })
                        }, {
                            test: () => {
                                var e;
                                return (null === (e = this.parsedResult.os) || void 0 === e ? void 0 : e.name) === nZ.OperatingSystemType.Android
                            },
                            describe: () => ({
                                type: nZ.DeviceType.Phone
                            })
                        }, {
                            test: () => {
                                var e;
                                return (null === (e = this.parsedResult.os) || void 0 === e ? void 0 : e.name) === nZ.OperatingSystemType.Mac
                            },
                            describe: () => ({
                                type: nZ.DeviceType.Desktop
                            })
                        }, {
                            test: () => {
                                var e;
                                return (null === (e = this.parsedResult.os) || void 0 === e ? void 0 : e.name) === nZ.OperatingSystemType.Windows
                            },
                            describe: () => ({
                                type: nZ.DeviceType.Desktop
                            })
                        }, {
                            test: () => {
                                var e;
                                return (null === (e = this.parsedResult.os) || void 0 === e ? void 0 : e.name) === nZ.OperatingSystemType.Linux
                            },
                            describe: () => ({
                                type: nZ.DeviceType.Desktop
                            })
                        }].find(e => e.test());
                        return e && (this.parsedResult.platform = e.describe(this.userAgent)), this.parsedResult.platform || {}
                    }
                    parseOsName(e) {
                        return "ios" === e ? nZ.OperatingSystemType.IOS : "android" === e ? nZ.OperatingSystemType.Android : "windows" === e ? nZ.OperatingSystemType.Windows : "macos" === e ? nZ.OperatingSystemType.Mac : void 0
                    }
                    parseOsVersion(e) {
                        return null == e ? void 0 : "number" == typeof e ? e.toString() : e
                    }
                    parse() {
                        this.userAgent && (this.parseBrowser(), this.parseOS(), this.parsePlatform())
                    }
                    parseWebView() {
                        var e;
                        let t = null === (e = window.location) || void 0 === e ? void 0 : e.href;
                        if (t) {
                            let e = document ? document.title : "";
                            this.parsedResult.pageView = new nZ.PageView({
                                urlAddress: t,
                                title: e
                            })
                        }
                    }
                    parseReactNative() {
                        try {
                            let e;
                            let t = require("react-native");
                            if (!t) return !1;
                            let r = t.Platform,
                                i = t.Dimensions,
                                n = this.parseOsName(r.OS),
                                a = this.parseOsVersion(r.Version);
                            if (n) {
                                if (n === nZ.OperatingSystemType.Windows || n === nZ.OperatingSystemType.Mac) e = nZ.DeviceType.Desktop;
                                else if (n === nZ.OperatingSystemType.Android || n === nZ.OperatingSystemType.IOS) {
                                    let {
                                        width: t,
                                        height: r
                                    } = i.get("window");
                                    e = 600 <= Math.min(t, r) ? nZ.DeviceType.Tablet : nZ.DeviceType.Phone
                                }
                            }
                            this.parsedResult = {
                                os: n ? {
                                    name: n,
                                    version: a
                                } : void 0,
                                platform: {
                                    type: e
                                }
                            }
                        } catch (e) {
                            return !1
                        }
                        return !0
                    }
                    getResult() {
                        return r.assign({}, this.parsedResult)
                    }
                    constructor(e) {
                        t(this, "userAgent", void 0), t(this, "parsedResult", void 0), this.userAgent = e, this.parsedResult = {}, "" === this.userAgent && this.parseReactNative() || this.parse()
                    }
                }
                e.BrowserParser = i;
                class n {
                    static parse() {
                        if (nZ.KameleoonLogger.debug(nL()), !n.browserParser) {
                            let e = navigator.userAgent || "";
                            nZ.KameleoonLogger.debug(nN(), e), n.browserParser = new i(e)
                        }
                        n.browserParser.parseWebView();
                        let e = n.browserParser.getResult();
                        return nZ.KameleoonLogger.debug(nF(), e), e
                    }
                    static getBrowserVersion(e) {
                        if (e) {
                            let t = e.split(".");
                            if (0 < t.length) {
                                let e = parseInt(t[0]);
                                return isNaN(e) ? void 0 : e
                            }
                        }
                    }
                }
                e.default = n, t(n, "browserParser", null)
            }(si),
            function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.ClientDataManager = void 0;
                var t = nZ,
                    r = si && si.__esModule ? si : {
                        default: si
                    };

                function i(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                class n extends t.DataManager {
                    getUnsentData(e) {
                        var r, i;
                        let n = super.getUnsentData(e),
                            a = super.getVisitorData(e);
                        if (!a) return n;
                        let o = a[t.KameleoonData.Browser],
                            s = a[t.KameleoonData.Device],
                            u = a[t.KameleoonData.OperatingSystem],
                            l = new t.StaticData({
                                browserType: null == o ? void 0 : o.browser,
                                browserVersion: null == o ? void 0 : o.version,
                                visitNumber: null === (r = this.visitor) || void 0 === r ? void 0 : r.visitNumber,
                                timeSincePreviousVisit: null === (i = this.visitor) || void 0 === i ? void 0 : i.timeSincePreviousVisit,
                                os: null == u ? void 0 : u.operatingSystem,
                                deviceType: null == s ? void 0 : s.device
                            });
                        return n.push(l), n
                    }
                    storeData(e) {
                        if ("string" == typeof e) {
                            for (var t = arguments.length, r = Array(1 < t ? t - 1 : 0), i = 1; i < t; i++) r[i - 1] = arguments[i];
                            return r.length && this.checkVisitor(e), super.storeData(e, ...r)
                        }
                        return super.storeData(e)
                    }
                    getVisitorData(e) {
                        return this.checkVisitor(e), super.getVisitorData(e)
                    }
                    updateLastActivity() {
                        var e, r, i;
                        if (!this.visitor) return null;
                        let n = this.dataStorage.read();
                        if (!n.ok) return null;
                        let a = n.data,
                            o = a[this.visitor.visitorCode];
                        "string" == typeof o && (o = a[o]);
                        let s = o[t.KameleoonData.VisitsData];
                        s || (s = {
                            visits: [],
                            visitNumber: 0,
                            type: t.KameleoonData.VisitsData,
                            status: t.TrackingStatus.Sent,
                            expirationTime: 0
                        }, o[t.KameleoonData.VisitsData] = s);
                        let u = this.fetchVisit(s.visits, s.visits.length - 1),
                            l = null !== (e = null == u ? void 0 : u.timeLastActivity) && void 0 !== e ? e : 0,
                            c = Date.now(),
                            d = null !== (r = s.visitNumber) && void 0 !== r ? r : s.visits.length ? s.visits.length - 1 : 0;
                        if (c - l > o3.VISIT_DURATION) d += 0 < l ? 1 : 0, t.ListUtilities.insertVisitInOrderedListMutably({
                            list: s.visits,
                            visit: {
                                timeStarted: c,
                                timeLastActivity: c
                            }
                        }), this.visitor.timeSincePreviousVisit = u ? c - l : 0;
                        else if (s.visits.length && (s.visits[s.visits.length - 1] = {
                                timeStarted: null !== (i = null == u ? void 0 : u.timeStarted) && void 0 !== i ? i : c,
                                timeLastActivity: c
                            }, -1 === this.visitor.timeSincePreviousVisit)) {
                            let e = this.fetchVisit(s.visits, s.visits.length - 2);
                            this.visitor.timeSincePreviousVisit = e ? c - e.timeLastActivity : 0
                        }
                        return s.visitNumber = d, this.visitor.visitNumber = d, this.dataStorage.write(a), this.visitor.visitorCode
                    }
                    checkVisitor(e) {
                        this.visitor && this.visitor.visitorCode === e || this.createVisitor(e)
                    }
                    createVisitor(e) {
                        t.KameleoonLogger.debug(nx(), e), this.visitor = new a(e);
                        try {
                            var i, n, o;
                            let a = r.default.parse(),
                                s = [];
                            if (null !== (i = a.os) && void 0 !== i && i.name && s.push(new t.OperatingSystem(a.os.name)), null !== (n = a.platform) && void 0 !== n && n.type && s.push(new t.Device(a.platform.type)), null !== (o = a.browser) && void 0 !== o && o.name) {
                                let e = r.default.getBrowserVersion(a.browser.version);
                                s.push(new t.Browser(a.browser.name, e))
                            }
                            a.pageView && s.push(a.pageView), s.length && this.storeData(e, ...s)
                        } finally {
                            this.updateLastActivity()
                        }
                        t.KameleoonLogger.debug(nU(), e)
                    }
                    updateVisitor() {
                        t.KameleoonLogger.debug(nG());
                        let e = this.dataStorage.read();
                        if (!e.ok) return;
                        let r = e.data,
                            i, n = -1;
                        for (let [e, o] of Object.entries(r)) {
                            if ("string" == typeof o) continue;
                            let r = o[t.KameleoonData.VisitsData];
                            if (!r) {
                                i || (i = e);
                                continue
                            }
                            let s = r.visits.length ? r.visits[r.visits.length - 1] : null;
                            if (s) {
                                var a;
                                let t = null !== (a = "number" == typeof s ? s : null == s ? void 0 : s.timeLastActivity) && void 0 !== a ? a : 0;
                                t > n && (n = t, i = e)
                            } else i || (i = e)
                        }
                        i ? this.createVisitor(i) : (this.visitor = null, t.KameleoonLogger.debug(nB())), t.KameleoonLogger.debug(nH())
                    }
                    fetchVisit(e, t) {
                        if (0 > t || t >= e.length) return null;
                        let r = e[t];
                        return "number" == typeof r ? {
                            timeStarted: r,
                            timeLastActivity: r
                        } : r
                    }
                    constructor(e) {
                        let {
                            dataStorage: r,
                            infoStorage: n,
                            cleanupInterval: a,
                            packageInfo: o
                        } = e;
                        t.KameleoonLogger.debug(nq(), a, o), super({
                            dataStorage: r,
                            infoStorage: n,
                            cleanupInterval: a,
                            packageInfo: o
                        }), i(this, "visitor", null), this.updateVisitor(), t.KameleoonLogger.debug(nz(), a, o)
                    }
                }
                e.ClientDataManager = n;
                class a {
                    constructor(e) {
                        i(this, "visitorCode", void 0), i(this, "visitNumber", 0), i(this, "timeSincePreviousVisit", -1), this.visitorCode = e
                    }
                }
            }(sr),
            function(e) {
                Object.defineProperty(e, "__esModule", {
                    value: !0
                }), e.KameleoonClient = void 0;
                var t = nZ;

                function r(e, t) {
                    var r = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var i = Object.getOwnPropertySymbols(e);
                        t && (i = i.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), r.push.apply(r, i)
                    }
                    return r
                }

                function i(e) {
                    for (var t, i = 1; i < arguments.length; i++) t = null == arguments[i] ? {} : arguments[i], i % 2 ? r(Object(t), !0).forEach(function(r) {
                        n(e, r, t[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : r(Object(t)).forEach(function(r) {
                        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                    });
                    return e
                }

                function n(e, t, r) {
                    var i;
                    return (t = "symbol" == typeof(i = function(e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                            var i = r.call(e, t || "default");
                            if ("object" != typeof i) return i;
                            throw TypeError("@@toPrimitive must return a primitive value.")
                        }
                        return ("string" === t ? String : Number)(e)
                    }(t, "string")) ? i : i + "") in e ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[t] = r, e
                }
                class a extends t.KameleoonCore {
                    getVisitorCode(e) {
                        if (this.stubMode) return "";
                        t.KameleoonLogger.info(nW(), e), this.internalVisitorCodeManager.getData = e => this.externalVisitorCodeManager.getData(e), this.internalVisitorCodeManager.setData = e => {
                            this.externalVisitorCodeManager.setData(i(i({}, e), {}, {
                                domain: this.domain
                            }))
                        };
                        let r = this.internalVisitorCodeManager.getVisitorCode(e);
                        if (this.initialized) {
                            var n;
                            null === (n = this.customDataManager) || void 0 === n || n.checkVisitor(r)
                        }
                        return t.KameleoonLogger.info(nY(), e, r), r
                    }
                    setLegalConsent(e, t) {
                        this.stubMode || super.setUserConsent({
                            visitorCode: e,
                            consent: t,
                            setData: e => {
                                this.externalVisitorCodeManager.setData(i(i({}, e), {}, {
                                    domain: this.domain
                                }))
                            }
                        })
                    }
                    constructor(e) {
                        let {
                            siteCode: r,
                            configuration: i,
                            externals: a,
                            _internals: o,
                            stubMode: s
                        } = e;
                        if (s) return super({
                            siteCode: r,
                            internalConfiguration: {},
                            stubMode: s
                        }), n(this, "domain", void 0), n(this, "internalVisitorCodeManager", void 0), n(this, "externalVisitorCodeManager", void 0), n(this, "customDataManager", void 0), this.internalVisitorCodeManager = {}, void(this.externalVisitorCodeManager = {});
                        let u = (null == o ? void 0 : o.prng) || new o9.KameleoonPRNG,
                            l = (null == a ? void 0 : a.storage) || new o6.DataStorage,
                            c = (null == a ? void 0 : a.requester) || new o4.Requester,
                            d = (null == a ? void 0 : a.eventSource) || new o8.KameleoonEventSource,
                            g = new t.VisitorCodeManager,
                            f = (null == a ? void 0 : a.visitorCodeManager) || new o5.KameleoonVisitorCodeManager,
                            p = (null == o ? void 0 : o.packageInfo) || {
                                type: t.SdkLanguageType.JAVASCRIPT,
                                version: "4.11.0",
                                isServer: !1
                            },
                            m = new t.DataStorage(l, t.KameleoonStorageKey.TargetingData),
                            v = new t.DataStorage(l, t.KameleoonStorageKey.DataInfo),
                            h = new sr.ClientDataManager({
                                dataStorage: m,
                                infoStorage: v,
                                cleanupInterval: 0,
                                packageInfo: p
                            });
                        super({
                            siteCode: r,
                            configuration: i,
                            internalConfiguration: {
                                externals: {
                                    externalPRNG: u,
                                    externalStorage: l,
                                    externalRequester: c,
                                    externalEventSource: d,
                                    externalVisitorCodeManager: g,
                                    externalPackageInfo: p,
                                    externalLogger: (null == a ? void 0 : a.logger) || new o7.DefaultLogger,
                                    customDataManager: h
                                },
                                settings: {
                                    useAbortController: !0
                                }
                            }
                        }), n(this, "domain", void 0), n(this, "internalVisitorCodeManager", void 0), n(this, "externalVisitorCodeManager", void 0), n(this, "customDataManager", void 0);
                        let y = t.Validator.validateDomain(null == i ? void 0 : i.cookieDomain);
                        this.domain = y.ok ? y.data : void 0, this.internalVisitorCodeManager = g, this.externalVisitorCodeManager = f, new se.VisitorActivityManager(h, this.tracker, e => this._isConsentProvided(e), o3.ACTIVITY_INTERVAL), this.customDataManager = h
                    }
                }
                e.KameleoonClient = a
            }(o2), tD = {
                KameleoonClient: !0
            }, Object.defineProperty(nQ, "__esModule", {
                value: !0
            }), Object.defineProperty(nQ, "KameleoonClient", {
                enumerable: !0,
                get: function() {
                    return o2.KameleoonClient
                }
            }), Object.keys(nZ).forEach(function(e) {
                "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(tD, e) || e in nQ && nQ[e] === nZ[e] || Object.defineProperty(nQ, e, {
                    enumerable: !0,
                    get: function() {
                        return nZ[e]
                    }
                })
            });
            var sn = {},
                sa = {};
            tP = tw && tw.__esModule ? tw : {
                default: tw
            }, Object.defineProperty(sa, "__esModule", {
                value: !0
            }), sa.KameleoonContext = void 0, sa.KameleoonContext = tP.default.createContext(null), Object.defineProperty(sn, "__esModule", {
                value: !0
            }), sn.default = void 0, tS = tw && tw.__esModule ? tw : {
                default: tw
            }, sn.default = tS.default.memo(function(e) {
                let {
                    client: t,
                    children: r
                } = e;
                return tS.default.createElement(sa.KameleoonContext.Provider, {
                    value: {
                        kameleoonClient: t,
                        sdkParameters: null
                    }
                }, r)
            });
            var so = {};
            Object.defineProperty(so, "__esModule", {
                value: !0
            }), so.default = void 0, tI = tw && tw.__esModule ? tw : {
                default: tw
            }, so.default = tI.default.memo(function(e) {
                let {
                    sdkParameters: t,
                    children: r
                } = e;
                return tI.default.createElement(sa.KameleoonContext.Provider, {
                    value: {
                        kameleoonClient: null,
                        sdkParameters: t
                    }
                }, r)
            });
            var ss = {},
                su = {},
                sl = {};
            Object.defineProperty(sl, "__esModule", {
                value: !0
            }), sl.createClient = function(e) {
                let {
                    siteCode: t,
                    configuration: r,
                    externals: i,
                    stubMode: n
                } = e;
                return new nQ.KameleoonClient({
                    siteCode: t,
                    configuration: r,
                    externals: i,
                    _internals: {
                        packageInfo: {
                            type: nQ.SdkLanguageType.REACT,
                            version: "10.12.0",
                            isServer: !1
                        },
                        prng: null == i ? void 0 : i.prng
                    },
                    stubMode: n
                })
            }, Object.defineProperty(su, "__esModule", {
                value: !0
            }), su.fetchClientFromContext = function(e) {
                if (!e) throw Error("Kameleoon SDK hooks must be used within a KameleoonProvider");
                if (!e.kameleoonClient) {
                    let t = e.sdkParameters;
                    if (t) return t.stubMode = !1, e.kameleoonClient = (0, sl.createClient)(t), e.kameleoonClient;
                    throw Error("Kameleoon SDK hooks must be used within a KameleoonProvider")
                }
                return e.kameleoonClient
            }, su.useKameleoonContext = function() {
                let e = (0, tw.useContext)(sa.KameleoonContext);
                if (!e) throw Error("Kameleoon SDK hooks must be used within a KameleoonProvider");
                return e
            }, Object.defineProperty(ss, "__esModule", {
                value: !0
            }), ss.useData = function() {
                let e = (0, su.useKameleoonContext)(),
                    t = e ? e.kameleoonClient : null,
                    r = (0, tw.useCallback)(function(r) {
                        t = (0, su.fetchClientFromContext)(e);
                        for (var i = arguments.length, n = Array(1 < i ? i - 1 : 0), a = 1; a < i; a++) n[a - 1] = arguments[a];
                        t.addData(r, ...n)
                    }, [e]),
                    i = (0, tw.useCallback)(r => {
                        (t = (0, su.fetchClientFromContext)(e)).flush(r)
                    }, [e]),
                    n = (0, tw.useCallback)(r => {
                        let {
                            visitorCode: i,
                            goalId: n,
                            revenue: a,
                            negative: o,
                            metadata: s
                        } = r;
                        (t = (0, su.fetchClientFromContext)(e)).trackConversion({
                            visitorCode: i,
                            goalId: n,
                            revenue: a,
                            negative: o,
                            metadata: s
                        })
                    }, [e]);
                return {
                    getRemoteData: (0, tw.useCallback)(async r => (t = (0, su.fetchClientFromContext)(e), await t.getRemoteData(r)), [e]),
                    getRemoteVisitorData: (0, tw.useCallback)(async r => (t = (0, su.fetchClientFromContext)(e), await t.getRemoteVisitorData(r)), [e]),
                    getVisitorWarehouseAudience: (0, tw.useCallback)(async r => (t = (0, su.fetchClientFromContext)(e), await t.getVisitorWarehouseAudience(r)), [e]),
                    trackConversion: n,
                    addData: r,
                    flush: i
                }
            };
            var sc = {};
            Object.defineProperty(sc, "__esModule", {
                value: !0
            }), sc.useFeatureFlag = function() {
                let e = (0, su.useKameleoonContext)(),
                    t = e ? e.kameleoonClient : null,
                    r = (0, tw.useCallback)((r, i) => {
                        if (t = (0, su.fetchClientFromContext)(e), "string" == typeof r) {
                            if (!i) throw Error("[Kameleoon React SDK Error]: Overload is not used correctly. The second parameter must be provided when the first parameter is a string");
                            return t.isFeatureFlagActive(r, i)
                        }
                        return t.isFeatureFlagActive(r)
                    }, [e]),
                    i = (0, tw.useCallback)(r => {
                        let {
                            visitorCode: i,
                            featureKey: n,
                            track: a
                        } = r;
                        return (t = (0, su.fetchClientFromContext)(e)).getVariation({
                            visitorCode: i,
                            featureKey: n,
                            track: a
                        })
                    }, [e]),
                    n = (0, tw.useCallback)(r => {
                        let {
                            visitorCode: i,
                            onlyActive: n,
                            track: a
                        } = r;
                        return (t = (0, su.fetchClientFromContext)(e)).getVariations({
                            visitorCode: i,
                            onlyActive: n,
                            track: a
                        })
                    }, [e]),
                    a = (0, tw.useCallback)((r, i) => (t = (0, su.fetchClientFromContext)(e)).getFeatureFlagVariationKey(r, i), [e]),
                    o = (0, tw.useCallback)(r => {
                        let {
                            visitorCode: i,
                            featureKey: n,
                            variableKey: a
                        } = r;
                        return (t = (0, su.fetchClientFromContext)(e)).getFeatureFlagVariable({
                            visitorCode: i,
                            featureKey: n,
                            variableKey: a
                        })
                    }, [e]),
                    s = (0, tw.useCallback)(r => (t = (0, su.fetchClientFromContext)(e)).getVisitorFeatureFlags(r), [e]),
                    u = (0, tw.useCallback)(r => (t = (0, su.fetchClientFromContext)(e)).getActiveFeatureFlags(r), [e]),
                    l = (0, tw.useCallback)(() => (t = (0, su.fetchClientFromContext)(e)).getFeatureFlags(), [e]),
                    c = (0, tw.useCallback)((r, i) => (t = (0, su.fetchClientFromContext)(e)).getFeatureFlagVariables(r, i), [e]);
                return {
                    getActiveFeatureFlags: u,
                    getVariation: i,
                    getVariations: n,
                    getFeatureFlags: l,
                    isFeatureFlagActive: r,
                    getEngineTrackingCode: (0, tw.useCallback)(r => (t = (0, su.fetchClientFromContext)(e)).getEngineTrackingCode(r), [e]),
                    getVisitorFeatureFlags: s,
                    getFeatureFlagVariable: o,
                    getFeatureFlagVariables: c,
                    getFeatureFlagVariationKey: a,
                    setForcedVariation: (0, tw.useCallback)(r => {
                        let {
                            visitorCode: i,
                            experimentId: n,
                            variationKey: a,
                            forceTargeting: o
                        } = r;
                        return (t = (0, su.fetchClientFromContext)(e)).setForcedVariation({
                            visitorCode: i,
                            experimentId: n,
                            variationKey: a,
                            forceTargeting: o
                        })
                    }, [e])
                }
            };
            var sd = {};
            Object.defineProperty(sd, "__esModule", {
                value: !0
            }), sd.useInitialize = function() {
                let e = (0, su.useKameleoonContext)(),
                    t = e ? e.kameleoonClient : null,
                    r = (0, tw.useCallback)(async () => (t = (0, su.fetchClientFromContext)(e), await t.initialize()), [e]);
                return {
                    onEvent: (0, tw.useCallback)((r, i) => {
                        (t = (0, su.fetchClientFromContext)(e)).onEvent(r, i)
                    }, [e]),
                    initialize: r,
                    isInitialized: (0, tw.useCallback)(() => (t = (0, su.fetchClientFromContext)(e)).isInitialized(), [e])
                }
            };
            var sg = {};
            Object.defineProperty(sg, "__esModule", {
                value: !0
            }), sg.useVisitorCode = function() {
                let e = (0, su.useKameleoonContext)();
                return e && e.kameleoonClient, {
                    setLegalConsent: (0, tw.useCallback)((t, r) => {
                        (0, su.fetchClientFromContext)(e).setLegalConsent(t, r)
                    }, [e]),
                    getVisitorCode: (0, tw.useCallback)(t => (0, su.fetchClientFromContext)(e).getVisitorCode(t), [e])
                }
            };
            var sf = {},
                sp = {},
                sm = {},
                sv = {},
                sh = {};
            Object.defineProperty(sh, "__esModule", {
                value: !0
            }), sh.useKameleoon = function() {
                let e = (0, tw.useContext)(sa.KameleoonContext);
                if (!e) throw Error("Kameleoon SDK hooks must be used within a KameleoonProvider");
                return (0, su.fetchClientFromContext)(e)
            };
            var sy = {};

            function sb(e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                    {
                        featureFlags: r
                    } = (0, tK.T)(),
                    {
                        initialize: i,
                        isInitialized: n
                    } = nJ.useInitialize(),
                    {
                        getVariation: a,
                        getEngineTrackingCode: o
                    } = nJ.useFeatureFlag(),
                    {
                        getVisitorCode: s
                    } = nJ.useVisitorCode(),
                    [u, l] = (0, tw.useState)(null),
                    [c, d] = (0, tw.useState)(null),
                    [g, f] = (0, tw.useState)(!1),
                    [p, m] = (0, tw.useState)(null),
                    [v, h] = (0, tw.useState)(null),
                    y = (0, tw.useRef)(null),
                    b = (0, tw.useRef)(!1),
                    T = (0, tw.useCallback)(async t => {
                        if (!(b.current && !t)) {
                            b.current = !0;
                            try {
                                var u;
                                f(!0), n() || await i();
                                let t = r[e];
                                if (t) return l(t), t;
                                let c = s(),
                                    g = a({
                                        visitorCode: c,
                                        featureKey: e
                                    });
                                return y.current = null == g ? void 0 : g.variables, l(null == g ? void 0 : g.key), d(null !== (u = null == g ? void 0 : g.experimentId) && void 0 !== u ? u : null), h(o(c)), null == g ? void 0 : g.key
                            } catch (t) {
                                return l("control"), h(null), m("Error getting Kameleoon variation for ".concat(e, ": ").concat(t.message)), console.error("Error getting Kameleoon variation for ".concat(e), t), "control"
                            } finally {
                                f(!1)
                            }
                        }
                    }, [e, r, a, s, i, n, o]);
                return (0, tw.useEffect)(() => {
                    t && T()
                }, [T, t]), (0, tw.useEffect)(() => {
                    if (v) {
                        let e = document.createElement("script");
                        return e.textContent = v, document.body.appendChild(e), () => {
                            document.body.removeChild(e), h(null)
                        }
                    }
                }, [v]), (0, tw.useMemo)(() => ({
                    variation: u,
                    isLoading: g,
                    experimentId: c,
                    error: p,
                    variables: y.current,
                    getVariation: () => T(!0)
                }), [u, g, c, p, T])
            }

            function sT(e) {
                let {
                    getVisitorCode: t
                } = nJ.useVisitorCode(), {
                    initialize: r,
                    isInitialized: i
                } = nJ.useInitialize(), {
                    addData: n,
                    flush: a
                } = nJ.useData(), o = (0, tw.useCallback)(e => {
                    try {
                        let r = t();
                        a(r, (null == e ? void 0 : e.instant) || !1)
                    } catch (e) {
                        console.error("Error flushing Kameleoon data", e)
                    }
                }, [a, t]), s = (0, tw.useCallback)(async function() {
                    for (var a = arguments.length, s = Array(a), u = 0; u < a; u++) s[u] = arguments[u];
                    try {
                        i() || await r();
                        let a = t();
                        n(a, ...s), o(e)
                    } catch (e) {
                        console.error("Error setting Kameleoon data", e)
                    }
                }, [o, n, t, r, i, e]);
                return (0, tw.useMemo)(() => ({
                    addData: s,
                    flush: o
                }), [s, o])
            }
            Object.defineProperty(sy, "__esModule", {
                    value: !0
                }),
                function(e) {
                    var t = {
                        KameleoonProvider: !0,
                        IKameleoonProviderProps: !0,
                        KameleoonProviderSSR: !0,
                        IKameleoonProviderSSRProps: !0,
                        useData: !0,
                        useFeatureFlag: !0,
                        useInitialize: !0,
                        useVisitorCode: !0,
                        IUseData: !0,
                        IUseInitialize: !0,
                        IUseFeatureFlag: !0,
                        IUseVisitorCode: !0,
                        KameleoonContext: !0,
                        useKameleoon: !0,
                        createClient: !0,
                        SDKParameters: !0,
                        ExternalsType: !0
                    };
                    Object.defineProperty(e, "__esModule", {
                        value: !0
                    }), Object.defineProperty(e, "ExternalsType", {
                        enumerable: !0,
                        get: function() {
                            return m.ExternalsType
                        }
                    }), Object.defineProperty(e, "IKameleoonProviderProps", {
                        enumerable: !0,
                        get: function() {
                            return r.IKameleoonProviderProps
                        }
                    }), Object.defineProperty(e, "IKameleoonProviderSSRProps", {
                        enumerable: !0,
                        get: function() {
                            return i.IKameleoonProviderSSRProps
                        }
                    }), Object.defineProperty(e, "IUseData", {
                        enumerable: !0,
                        get: function() {
                            return u.default
                        }
                    }), Object.defineProperty(e, "IUseFeatureFlag", {
                        enumerable: !0,
                        get: function() {
                            return c.default
                        }
                    }), Object.defineProperty(e, "IUseInitialize", {
                        enumerable: !0,
                        get: function() {
                            return l.default
                        }
                    }), Object.defineProperty(e, "IUseVisitorCode", {
                        enumerable: !0,
                        get: function() {
                            return d.default
                        }
                    }), Object.defineProperty(e, "KameleoonContext", {
                        enumerable: !0,
                        get: function() {
                            return g.KameleoonContext
                        }
                    }), Object.defineProperty(e, "KameleoonProvider", {
                        enumerable: !0,
                        get: function() {
                            return r.default
                        }
                    }), Object.defineProperty(e, "KameleoonProviderSSR", {
                        enumerable: !0,
                        get: function() {
                            return i.default
                        }
                    }), Object.defineProperty(e, "SDKParameters", {
                        enumerable: !0,
                        get: function() {
                            return m.SDKParameters
                        }
                    }), Object.defineProperty(e, "createClient", {
                        enumerable: !0,
                        get: function() {
                            return p.createClient
                        }
                    }), Object.defineProperty(e, "useData", {
                        enumerable: !0,
                        get: function() {
                            return n.useData
                        }
                    }), Object.defineProperty(e, "useFeatureFlag", {
                        enumerable: !0,
                        get: function() {
                            return a.useFeatureFlag
                        }
                    }), Object.defineProperty(e, "useInitialize", {
                        enumerable: !0,
                        get: function() {
                            return o.useInitialize
                        }
                    }), Object.defineProperty(e, "useKameleoon", {
                        enumerable: !0,
                        get: function() {
                            return f.useKameleoon
                        }
                    }), Object.defineProperty(e, "useVisitorCode", {
                        enumerable: !0,
                        get: function() {
                            return s.useVisitorCode
                        }
                    }), Object.keys(nQ).forEach(function(r) {
                        "default" === r || "__esModule" === r || Object.prototype.hasOwnProperty.call(t, r) || r in e && e[r] === nQ[r] || Object.defineProperty(e, r, {
                            enumerable: !0,
                            get: function() {
                                return nQ[r]
                            }
                        })
                    });
                    var r = y(sn),
                        i = y(so),
                        n = ss,
                        a = sc,
                        o = sd,
                        s = sg,
                        u = v(sf),
                        l = v(sp),
                        c = v(sm),
                        d = v(sv),
                        g = sa,
                        f = sh,
                        p = sl,
                        m = sy;

                    function v(e) {
                        return e && e.__esModule ? e : {
                            default: e
                        }
                    }

                    function h(e) {
                        if ("function" != typeof WeakMap) return null;
                        var t = new WeakMap,
                            r = new WeakMap;
                        return (h = function(e) {
                            return e ? r : t
                        })(e)
                    }

                    function y(e, t) {
                        if (e && e.__esModule) return e;
                        if (null === e || "object" != typeof e && "function" != typeof e) return {
                            default: e
                        };
                        var r = h(t);
                        if (r && r.has(e)) return r.get(e);
                        var i = {
                                __proto__: null
                            },
                            n = Object.defineProperty && Object.getOwnPropertyDescriptor;
                        for (var a in e)
                            if ("default" != a && ({}).hasOwnProperty.call(e, a)) {
                                var o = n ? Object.getOwnPropertyDescriptor(e, a) : null;
                                o && (o.get || o.set) ? Object.defineProperty(i, a, o) : i[a] = e[a]
                            }
                        return i.default = e, r && r.set(e, i), i
                    }
                }(nJ);
            let sC = "u" > typeof window;

            function sE(e) {
                let {
                    updateInterval: t = 60,
                    environment: r,
                    siteCode: i,
                    debug: n = !1,
                    children: a
                } = e, o = (0, tw.useMemo)(() => {
                    let e = !!sC && "localhost" === window.location.hostname,
                        a = nJ.createClient({
                            siteCode: i,
                            configuration: {
                                requestTimeout: 2e3,
                                cookieDomain: e ? "localhost" : ".snapfinance.com",
                                updateInterval: t,
                                environment: r
                            },
                            stubMode: typeof window > "u"
                        });
                    return n && a.setLogLevel(nJ.LogLevel.DEBUG), a
                }, [n, r, i, t]);
                return (0, tk.jsx)(nJ.KameleoonProvider, {
                    client: o,
                    children: a
                })
            }
            nJ.CustomData, nJ.KameleoonDataType
        }
    }
]);