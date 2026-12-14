import { f as functionalUpdate$1, a as arraysEqual, c as createLRUCache, i as isPromise, b as isRedirect, d as isNotFound, e as invariant, g as createControlledPromise, r as rootRouteId, h as isServer$1, j as compileDecodeCharMap, t as trimPath, k as rewriteBasepath, l as composeRewrites, p as processRouteTree, m as processRouteMasks, n as resolvePath, o as cleanPath, q as trimPathRight, s as parseHref, u as executeRewriteInput, v as isDangerousProtocol, w as redirect, x as findSingleMatch, y as deepEqual, D as DEFAULT_PROTOCOL_ALLOWLIST, z as interpolatePath, A as nullReplaceEqualDeep, B as replaceEqualDeep$1, C as last, E as decodePath, F as findFlatMatch, G as findRouteMatch, H as executeRewriteOutput, I as encodePathLikeUrl, J as trimPathLeft, K as joinPaths, L as useRouter, M as dummyMatchContext, N as matchContext, O as requireReactDom, P as exactPathTest, Q as removeTrailingSlash, R as isModuleNotFoundError, S as useHydrated, T as escapeHtml, U as isInlinableStylesheet, V as getAssetCrossOrigin, W as resolveManifestAssetLink, X as Outlet, Y as notFound } from "./server-BjWEnvhn.js";
import { r as reactExports, e as ee, j as jsxRuntimeExports } from "./vendor-motion-C5d5sAsP.js";
var reactUse = reactExports.use;
var useLayoutEffect = typeof window !== "undefined" ? reactExports.useLayoutEffect : reactExports.useEffect;
function useForwardedRef(ref) {
  const innerRef = reactExports.useRef(null);
  reactExports.useImperativeHandle(ref, () => innerRef.current, []);
  return innerRef;
}
function encode(obj, stringify = String) {
  const result = new URLSearchParams();
  for (const key in obj) {
    const val = obj[key];
    if (val !== void 0) result.set(key, stringify(val));
  }
  return result.toString();
}
function toValue(str) {
  if (!str) return "";
  if (str === "false") return false;
  if (str === "true") return true;
  return +str * 0 === 0 && +str + "" === str ? +str : str;
}
function decode(str) {
  const searchParams = new URLSearchParams(str);
  const result = /* @__PURE__ */ Object.create(null);
  for (const [key, value] of searchParams.entries()) {
    const previousValue = result[key];
    if (previousValue == null) result[key] = toValue(value);
    else if (Array.isArray(previousValue)) previousValue.push(toValue(value));
    else result[key] = [previousValue, toValue(value)];
  }
  return result;
}
var defaultParseSearch = parseSearchWith(JSON.parse);
var defaultStringifySearch = stringifySearchWith(JSON.stringify, JSON.parse);
function parseSearchWith(parser) {
  return (searchStr) => {
    if (searchStr[0] === "?") searchStr = searchStr.substring(1);
    const query = decode(searchStr);
    for (const key in query) {
      const value = query[key];
      if (typeof value === "string") try {
        query[key] = parser(value);
      } catch (_err) {
      }
    }
    return query;
  };
}
function stringifySearchWith(stringify, parser) {
  const hasParser = typeof parser === "function";
  function stringifyValue(val) {
    if (typeof val === "object" && val !== null) try {
      return stringify(val);
    } catch (_err) {
    }
    else if (hasParser && typeof val === "string") try {
      parser(val);
      return stringify(val);
    } catch (_err) {
    }
    return val;
  }
  return (search) => {
    const searchStr = encode(search, stringifyValue);
    return searchStr ? `?${searchStr}` : "";
  };
}
function createNonReactiveMutableStore(initialValue) {
  let value = initialValue;
  return {
    get() {
      return value;
    },
    set(nextOrUpdater) {
      value = functionalUpdate$1(nextOrUpdater, value);
    }
  };
}
function createNonReactiveReadonlyStore(read) {
  return { get() {
    return read();
  } };
}
function createRouterStores(initialState, config) {
  const { createMutableStore, createReadonlyStore, batch, init } = config;
  const matchStores = /* @__PURE__ */ new Map();
  const pendingMatchStores = /* @__PURE__ */ new Map();
  const cachedMatchStores = /* @__PURE__ */ new Map();
  const status = createMutableStore(initialState.status);
  const loadedAt = createMutableStore(initialState.loadedAt);
  const isLoading = createMutableStore(initialState.isLoading);
  const isTransitioning = createMutableStore(initialState.isTransitioning);
  const location = createMutableStore(initialState.location);
  const resolvedLocation = createMutableStore(initialState.resolvedLocation);
  const statusCode = createMutableStore(initialState.statusCode);
  const redirect2 = createMutableStore(initialState.redirect);
  const matchesId = createMutableStore([]);
  const pendingIds = createMutableStore([]);
  const cachedIds = createMutableStore([]);
  const matches = createReadonlyStore(() => readPoolMatches(matchStores, matchesId.get()));
  const pendingMatches = createReadonlyStore(() => readPoolMatches(pendingMatchStores, pendingIds.get()));
  const cachedMatches = createReadonlyStore(() => readPoolMatches(cachedMatchStores, cachedIds.get()));
  const firstId = createReadonlyStore(() => matchesId.get()[0]);
  const hasPending = createReadonlyStore(() => matchesId.get().some((matchId) => {
    return matchStores.get(matchId)?.get().status === "pending";
  }));
  const matchRouteDeps = createReadonlyStore(() => ({
    locationHref: location.get().href,
    resolvedLocationHref: resolvedLocation.get()?.href,
    status: status.get()
  }));
  const __store = createReadonlyStore(() => ({
    status: status.get(),
    loadedAt: loadedAt.get(),
    isLoading: isLoading.get(),
    isTransitioning: isTransitioning.get(),
    matches: matches.get(),
    location: location.get(),
    resolvedLocation: resolvedLocation.get(),
    statusCode: statusCode.get(),
    redirect: redirect2.get()
  }));
  const matchStoreByRouteIdCache = createLRUCache(64);
  function getRouteMatchStore(routeId) {
    let cached = matchStoreByRouteIdCache.get(routeId);
    if (!cached) {
      cached = createReadonlyStore(() => {
        const ids = matchesId.get();
        for (const id of ids) {
          const matchStore = matchStores.get(id);
          if (matchStore && matchStore.routeId === routeId) return matchStore.get();
        }
      });
      matchStoreByRouteIdCache.set(routeId, cached);
    }
    return cached;
  }
  const store = {
    status,
    loadedAt,
    isLoading,
    isTransitioning,
    location,
    resolvedLocation,
    statusCode,
    redirect: redirect2,
    matchesId,
    pendingIds,
    cachedIds,
    matches,
    pendingMatches,
    cachedMatches,
    firstId,
    hasPending,
    matchRouteDeps,
    matchStores,
    pendingMatchStores,
    cachedMatchStores,
    __store,
    getRouteMatchStore,
    setMatches,
    setPending,
    setCached
  };
  setMatches(initialState.matches);
  init?.(store);
  function setMatches(nextMatches) {
    reconcileMatchPool(nextMatches, matchStores, matchesId, createMutableStore, batch);
  }
  function setPending(nextMatches) {
    reconcileMatchPool(nextMatches, pendingMatchStores, pendingIds, createMutableStore, batch);
  }
  function setCached(nextMatches) {
    reconcileMatchPool(nextMatches, cachedMatchStores, cachedIds, createMutableStore, batch);
  }
  return store;
}
function readPoolMatches(pool, ids) {
  const matches = [];
  for (const id of ids) {
    const matchStore = pool.get(id);
    if (matchStore) matches.push(matchStore.get());
  }
  return matches;
}
function reconcileMatchPool(nextMatches, pool, idStore, createMutableStore, batch) {
  const nextIds = nextMatches.map((d) => d.id);
  const nextIdSet = new Set(nextIds);
  batch(() => {
    for (const id of pool.keys()) if (!nextIdSet.has(id)) pool.delete(id);
    for (const nextMatch of nextMatches) {
      const existing = pool.get(nextMatch.id);
      if (!existing) {
        const matchStore = createMutableStore(nextMatch);
        matchStore.routeId = nextMatch.routeId;
        pool.set(nextMatch.id, matchStore);
        continue;
      }
      existing.routeId = nextMatch.routeId;
      if (existing.get() !== nextMatch) existing.set(nextMatch);
    }
    if (!arraysEqual(idStore.get(), nextIds)) idStore.set(nextIds);
  });
}
var triggerOnReady = (inner) => {
  if (!inner.rendered) {
    inner.rendered = true;
    return inner.onReady?.();
  }
};
var resolvePreload = (inner, matchId) => {
  return !!(inner.preload && !inner.router.stores.matchStores.has(matchId));
};
var buildMatchContext = (inner, index, includeCurrentMatch = true) => {
  const context = { ...inner.router.options.context ?? {} };
  const end = includeCurrentMatch ? index : index - 1;
  for (let i = 0; i <= end; i++) {
    const innerMatch = inner.matches[i];
    if (!innerMatch) continue;
    const m = inner.router.getMatch(innerMatch.id);
    if (!m) continue;
    Object.assign(context, m.__routeContext, m.__beforeLoadContext);
  }
  return context;
};
var getNotFoundBoundaryIndex = (inner, err) => {
  if (!inner.matches.length) return;
  const requestedRouteId = err.routeId;
  const matchedRootIndex = inner.matches.findIndex((m) => m.routeId === inner.router.routeTree.id);
  const rootIndex = matchedRootIndex >= 0 ? matchedRootIndex : 0;
  let startIndex = requestedRouteId ? inner.matches.findIndex((match) => match.routeId === requestedRouteId) : inner.firstBadMatchIndex ?? inner.matches.length - 1;
  if (startIndex < 0) startIndex = rootIndex;
  for (let i = startIndex; i >= 0; i--) {
    const match = inner.matches[i];
    if (inner.router.looseRoutesById[match.routeId].options.notFoundComponent) return i;
  }
  return requestedRouteId ? startIndex : rootIndex;
};
var handleRedirectAndNotFound = (inner, match, err) => {
  if (!isRedirect(err) && !isNotFound(err)) return;
  if (isRedirect(err) && err.redirectHandled && !err.options.reloadDocument) throw err;
  if (match) {
    match._nonReactive.beforeLoadPromise?.resolve();
    match._nonReactive.loaderPromise?.resolve();
    match._nonReactive.beforeLoadPromise = void 0;
    match._nonReactive.loaderPromise = void 0;
    match._nonReactive.error = err;
    inner.updateMatch(match.id, (prev) => ({
      ...prev,
      status: isRedirect(err) ? "redirected" : isNotFound(err) ? "notFound" : prev.status === "pending" ? "success" : prev.status,
      context: buildMatchContext(inner, match.index),
      isFetching: false,
      error: err
    }));
    if (isNotFound(err) && !err.routeId) err.routeId = match.routeId;
    match._nonReactive.loadPromise?.resolve();
  }
  if (isRedirect(err)) {
    inner.rendered = true;
    err.options._fromLocation = inner.location;
    err.redirectHandled = true;
    err = inner.router.resolveRedirect(err);
  }
  throw err;
};
var shouldSkipLoader = (inner, matchId) => {
  const match = inner.router.getMatch(matchId);
  if (!match) return true;
  if (match.ssr === false) return true;
  return false;
};
var syncMatchContext = (inner, matchId, index) => {
  const nextContext = buildMatchContext(inner, index);
  inner.updateMatch(matchId, (prev) => {
    return {
      ...prev,
      context: nextContext
    };
  });
};
var handleSerialError = (inner, index, err, routerCode) => {
  const { id: matchId, routeId } = inner.matches[index];
  const route = inner.router.looseRoutesById[routeId];
  if (err instanceof Promise) throw err;
  err.routerCode = routerCode;
  inner.firstBadMatchIndex ??= index;
  handleRedirectAndNotFound(inner, inner.router.getMatch(matchId), err);
  try {
    route.options.onError?.(err);
  } catch (errorHandlerErr) {
    err = errorHandlerErr;
    handleRedirectAndNotFound(inner, inner.router.getMatch(matchId), err);
  }
  inner.updateMatch(matchId, (prev) => {
    prev._nonReactive.beforeLoadPromise?.resolve();
    prev._nonReactive.beforeLoadPromise = void 0;
    prev._nonReactive.loadPromise?.resolve();
    return {
      ...prev,
      error: err,
      status: "error",
      isFetching: false,
      updatedAt: Date.now(),
      abortController: new AbortController()
    };
  });
  if (!inner.preload && !isRedirect(err) && !isNotFound(err)) inner.serialError ??= err;
};
var isBeforeLoadSsr = (inner, matchId, index, route) => {
  const existingMatch = inner.router.getMatch(matchId);
  const parentMatchId = inner.matches[index - 1]?.id;
  const parentMatch = parentMatchId ? inner.router.getMatch(parentMatchId) : void 0;
  if (inner.router.isShell()) {
    existingMatch.ssr = route.id === rootRouteId;
    return;
  }
  if (parentMatch?.ssr === false) {
    existingMatch.ssr = false;
    return;
  }
  const parentOverride = (tempSsr2) => {
    if (tempSsr2 === true && parentMatch?.ssr === "data-only") return "data-only";
    return tempSsr2;
  };
  const defaultSsr = inner.router.options.defaultSsr ?? true;
  if (route.options.ssr === void 0) {
    existingMatch.ssr = parentOverride(defaultSsr);
    return;
  }
  if (typeof route.options.ssr !== "function") {
    existingMatch.ssr = parentOverride(route.options.ssr);
    return;
  }
  const { search, params } = existingMatch;
  const ssrFnContext = {
    search: makeMaybe(search, existingMatch.searchError),
    params: makeMaybe(params, existingMatch.paramsError),
    location: inner.location,
    matches: inner.matches.map((match) => ({
      index: match.index,
      pathname: match.pathname,
      fullPath: match.fullPath,
      staticData: match.staticData,
      id: match.id,
      routeId: match.routeId,
      search: makeMaybe(match.search, match.searchError),
      params: makeMaybe(match.params, match.paramsError),
      ssr: match.ssr
    }))
  };
  const tempSsr = route.options.ssr(ssrFnContext);
  if (isPromise(tempSsr)) return tempSsr.then((ssr) => {
    existingMatch.ssr = parentOverride(ssr ?? defaultSsr);
  });
  existingMatch.ssr = parentOverride(tempSsr ?? defaultSsr);
};
var setupPendingTimeout = (inner, matchId, route, match) => {
  if (match._nonReactive.pendingTimeout !== void 0) return;
  const pendingMs = route.options.pendingMs ?? inner.router.options.defaultPendingMs;
  if (!!(inner.onReady && false)) {
    const pendingTimeout = setTimeout(() => {
      triggerOnReady(inner);
    }, pendingMs);
    match._nonReactive.pendingTimeout = pendingTimeout;
  }
};
var preBeforeLoadSetup = (inner, matchId, route) => {
  const existingMatch = inner.router.getMatch(matchId);
  if (!existingMatch._nonReactive.beforeLoadPromise && !existingMatch._nonReactive.loaderPromise) return;
  setupPendingTimeout(inner, matchId, route, existingMatch);
  const then = () => {
    const match = inner.router.getMatch(matchId);
    if (match.preload && (match.status === "redirected" || match.status === "notFound")) handleRedirectAndNotFound(inner, match, match.error);
  };
  return existingMatch._nonReactive.beforeLoadPromise ? existingMatch._nonReactive.beforeLoadPromise.then(then) : then();
};
var executeBeforeLoad = (inner, matchId, index, route) => {
  const match = inner.router.getMatch(matchId);
  let prevLoadPromise = match._nonReactive.loadPromise;
  match._nonReactive.loadPromise = createControlledPromise(() => {
    prevLoadPromise?.resolve();
    prevLoadPromise = void 0;
  });
  const { paramsError, searchError } = match;
  if (paramsError) handleSerialError(inner, index, paramsError, "PARSE_PARAMS");
  if (searchError) handleSerialError(inner, index, searchError, "VALIDATE_SEARCH");
  setupPendingTimeout(inner, matchId, route, match);
  const abortController = new AbortController();
  let isPending = false;
  const pending = () => {
    if (isPending) return;
    isPending = true;
    inner.updateMatch(matchId, (prev) => ({
      ...prev,
      isFetching: "beforeLoad",
      fetchCount: prev.fetchCount + 1,
      abortController
    }));
  };
  const resolve = () => {
    match._nonReactive.beforeLoadPromise?.resolve();
    match._nonReactive.beforeLoadPromise = void 0;
    inner.updateMatch(matchId, (prev) => ({
      ...prev,
      isFetching: false
    }));
  };
  if (!route.options.beforeLoad) {
    inner.router.batch(() => {
      pending();
      resolve();
    });
    return;
  }
  match._nonReactive.beforeLoadPromise = createControlledPromise();
  const context = {
    ...buildMatchContext(inner, index, false),
    ...match.__routeContext
  };
  const { search, params, cause } = match;
  const preload = resolvePreload(inner, matchId);
  const beforeLoadFnContext = {
    search,
    abortController,
    params,
    preload,
    context,
    location: inner.location,
    navigate: (opts) => inner.router.navigate({
      ...opts,
      _fromLocation: inner.location
    }),
    buildLocation: inner.router.buildLocation,
    cause: preload ? "preload" : cause,
    matches: inner.matches,
    routeId: route.id,
    ...inner.router.options.additionalContext
  };
  const updateContext = (beforeLoadContext2) => {
    if (beforeLoadContext2 === void 0) {
      inner.router.batch(() => {
        pending();
        resolve();
      });
      return;
    }
    if (isRedirect(beforeLoadContext2) || isNotFound(beforeLoadContext2)) {
      pending();
      handleSerialError(inner, index, beforeLoadContext2, "BEFORE_LOAD");
    }
    inner.router.batch(() => {
      pending();
      inner.updateMatch(matchId, (prev) => ({
        ...prev,
        __beforeLoadContext: beforeLoadContext2
      }));
      resolve();
    });
  };
  let beforeLoadContext;
  try {
    beforeLoadContext = route.options.beforeLoad(beforeLoadFnContext);
    if (isPromise(beforeLoadContext)) {
      pending();
      return beforeLoadContext.catch((err) => {
        handleSerialError(inner, index, err, "BEFORE_LOAD");
      }).then(updateContext);
    }
  } catch (err) {
    pending();
    handleSerialError(inner, index, err, "BEFORE_LOAD");
  }
  updateContext(beforeLoadContext);
};
var handleBeforeLoad = (inner, index) => {
  const { id: matchId, routeId } = inner.matches[index];
  const route = inner.router.looseRoutesById[routeId];
  const serverSsr = () => {
    {
      const maybePromise = isBeforeLoadSsr(inner, matchId, index, route);
      if (isPromise(maybePromise)) return maybePromise.then(queueExecution);
    }
    return queueExecution();
  };
  const execute = () => executeBeforeLoad(inner, matchId, index, route);
  const queueExecution = () => {
    if (shouldSkipLoader(inner, matchId)) return;
    const result = preBeforeLoadSetup(inner, matchId, route);
    return isPromise(result) ? result.then(execute) : execute();
  };
  return serverSsr();
};
var executeHead = (inner, matchId, route) => {
  const match = inner.router.getMatch(matchId);
  if (!match) return;
  if (!route.options.head && !route.options.scripts && !route.options.headers) return;
  const assetContext = {
    ssr: inner.router.options.ssr,
    matches: inner.matches,
    match,
    params: match.params,
    loaderData: match.loaderData
  };
  return Promise.all([
    route.options.head?.(assetContext),
    route.options.scripts?.(assetContext),
    route.options.headers?.(assetContext)
  ]).then(([headFnContent, scripts, headers]) => {
    return {
      meta: headFnContent?.meta,
      links: headFnContent?.links,
      headScripts: headFnContent?.scripts,
      headers,
      scripts,
      styles: headFnContent?.styles
    };
  });
};
var getLoaderContext = (inner, matchPromises, matchId, index, route) => {
  const parentMatchPromise = matchPromises[index - 1];
  const { params, loaderDeps, abortController, cause } = inner.router.getMatch(matchId);
  const context = buildMatchContext(inner, index);
  const preload = resolvePreload(inner, matchId);
  return {
    params,
    deps: loaderDeps,
    preload: !!preload,
    parentMatchPromise,
    abortController,
    context,
    location: inner.location,
    navigate: (opts) => inner.router.navigate({
      ...opts,
      _fromLocation: inner.location
    }),
    cause: preload ? "preload" : cause,
    route,
    ...inner.router.options.additionalContext
  };
};
var runLoader = async (inner, matchPromises, matchId, index, route) => {
  try {
    const match = inner.router.getMatch(matchId);
    try {
      if (!(isServer$1 ?? inner.router.isServer) || match.ssr === true) loadRouteChunk(route);
      const routeLoader = route.options.loader;
      const loader = typeof routeLoader === "function" ? routeLoader : routeLoader?.handler;
      const loaderResult = loader?.(getLoaderContext(inner, matchPromises, matchId, index, route));
      const loaderResultIsPromise = !!loader && isPromise(loaderResult);
      if (!!(loaderResultIsPromise || route._lazyPromise || route._componentsPromise || route.options.head || route.options.scripts || route.options.headers || match._nonReactive.minPendingPromise)) inner.updateMatch(matchId, (prev) => ({
        ...prev,
        isFetching: "loader"
      }));
      if (loader) {
        const loaderData = loaderResultIsPromise ? await loaderResult : loaderResult;
        handleRedirectAndNotFound(inner, inner.router.getMatch(matchId), loaderData);
        if (loaderData !== void 0) inner.updateMatch(matchId, (prev) => ({
          ...prev,
          loaderData
        }));
      }
      if (route._lazyPromise) await route._lazyPromise;
      const pendingPromise = match._nonReactive.minPendingPromise;
      if (pendingPromise) await pendingPromise;
      if (route._componentsPromise) await route._componentsPromise;
      inner.updateMatch(matchId, (prev) => ({
        ...prev,
        error: void 0,
        context: buildMatchContext(inner, index),
        status: "success",
        isFetching: false,
        updatedAt: Date.now()
      }));
    } catch (e) {
      let error = e;
      if (error?.name === "AbortError") {
        if (match.abortController.signal.aborted) {
          match._nonReactive.loaderPromise?.resolve();
          match._nonReactive.loaderPromise = void 0;
          return;
        }
        inner.updateMatch(matchId, (prev) => ({
          ...prev,
          status: prev.status === "pending" ? "success" : prev.status,
          isFetching: false,
          context: buildMatchContext(inner, index)
        }));
        return;
      }
      const pendingPromise = match._nonReactive.minPendingPromise;
      if (pendingPromise) await pendingPromise;
      if (isNotFound(e)) await route.options.notFoundComponent?.preload?.();
      handleRedirectAndNotFound(inner, inner.router.getMatch(matchId), e);
      try {
        route.options.onError?.(e);
      } catch (onErrorError) {
        error = onErrorError;
        handleRedirectAndNotFound(inner, inner.router.getMatch(matchId), onErrorError);
      }
      if (!isRedirect(error) && !isNotFound(error)) await loadRouteChunk(route, ["errorComponent"]);
      inner.updateMatch(matchId, (prev) => ({
        ...prev,
        error,
        context: buildMatchContext(inner, index),
        status: "error",
        isFetching: false
      }));
    }
  } catch (err) {
    const match = inner.router.getMatch(matchId);
    if (match) match._nonReactive.loaderPromise = void 0;
    handleRedirectAndNotFound(inner, match, err);
  }
};
var loadRouteMatch = async (inner, matchPromises, index) => {
  async function handleLoader(preload, prevMatch, previousRouteMatchId, match2, route2) {
    const age = Date.now() - prevMatch.updatedAt;
    const staleAge = preload ? route2.options.preloadStaleTime ?? inner.router.options.defaultPreloadStaleTime ?? 3e4 : route2.options.staleTime ?? inner.router.options.defaultStaleTime ?? 0;
    const shouldReloadOption = route2.options.shouldReload;
    const shouldReload = typeof shouldReloadOption === "function" ? shouldReloadOption(getLoaderContext(inner, matchPromises, matchId, index, route2)) : shouldReloadOption;
    const { status, invalid } = match2;
    const staleMatchShouldReload = age >= staleAge && (!!inner.forceStaleReload || match2.cause === "enter" || previousRouteMatchId !== void 0 && previousRouteMatchId !== match2.id);
    loaderShouldRunAsync = status === "success" && (invalid || (shouldReload ?? staleMatchShouldReload));
    if (preload && route2.options.preload === false) ;
    else if (loaderShouldRunAsync && !inner.sync && shouldReloadInBackground) {
      loaderIsRunningAsync = true;
      (async () => {
        try {
          await runLoader(inner, matchPromises, matchId, index, route2);
          const match3 = inner.router.getMatch(matchId);
          match3._nonReactive.loaderPromise?.resolve();
          match3._nonReactive.loadPromise?.resolve();
          match3._nonReactive.loaderPromise = void 0;
          match3._nonReactive.loadPromise = void 0;
        } catch (err) {
          if (isRedirect(err)) await inner.router.navigate(err.options);
        }
      })();
    } else if (status !== "success" || loaderShouldRunAsync) await runLoader(inner, matchPromises, matchId, index, route2);
    else syncMatchContext(inner, matchId, index);
  }
  const { id: matchId, routeId } = inner.matches[index];
  let loaderShouldRunAsync = false;
  let loaderIsRunningAsync = false;
  const route = inner.router.looseRoutesById[routeId];
  const routeLoader = route.options.loader;
  const shouldReloadInBackground = ((typeof routeLoader === "function" ? void 0 : routeLoader?.staleReloadMode) ?? inner.router.options.defaultStaleReloadMode) !== "blocking";
  if (shouldSkipLoader(inner, matchId)) {
    if (!inner.router.getMatch(matchId)) return inner.matches[index];
    syncMatchContext(inner, matchId, index);
    return inner.router.getMatch(matchId);
  } else {
    const prevMatch = inner.router.getMatch(matchId);
    const activeIdAtIndex = inner.router.stores.matchesId.get()[index];
    const previousRouteMatchId = (activeIdAtIndex && inner.router.stores.matchStores.get(activeIdAtIndex) || null)?.routeId === routeId ? activeIdAtIndex : inner.router.stores.matches.get().find((d) => d.routeId === routeId)?.id;
    const preload = resolvePreload(inner, matchId);
    if (prevMatch._nonReactive.loaderPromise) {
      if (prevMatch.status === "success" && !inner.sync && !prevMatch.preload && shouldReloadInBackground) return prevMatch;
      await prevMatch._nonReactive.loaderPromise;
      const match2 = inner.router.getMatch(matchId);
      const error = match2._nonReactive.error || match2.error;
      if (error) handleRedirectAndNotFound(inner, match2, error);
      if (match2.status === "pending") await handleLoader(preload, prevMatch, previousRouteMatchId, match2, route);
    } else {
      const nextPreload = preload && !inner.router.stores.matchStores.has(matchId);
      const match2 = inner.router.getMatch(matchId);
      match2._nonReactive.loaderPromise = createControlledPromise();
      if (nextPreload !== match2.preload) inner.updateMatch(matchId, (prev) => ({
        ...prev,
        preload: nextPreload
      }));
      await handleLoader(preload, prevMatch, previousRouteMatchId, match2, route);
    }
  }
  const match = inner.router.getMatch(matchId);
  if (!loaderIsRunningAsync) {
    match._nonReactive.loaderPromise?.resolve();
    match._nonReactive.loadPromise?.resolve();
    match._nonReactive.loadPromise = void 0;
  }
  clearTimeout(match._nonReactive.pendingTimeout);
  match._nonReactive.pendingTimeout = void 0;
  if (!loaderIsRunningAsync) match._nonReactive.loaderPromise = void 0;
  match._nonReactive.dehydrated = void 0;
  const nextIsFetching = loaderIsRunningAsync ? match.isFetching : false;
  if (nextIsFetching !== match.isFetching || match.invalid !== false) {
    inner.updateMatch(matchId, (prev) => ({
      ...prev,
      isFetching: nextIsFetching,
      invalid: false
    }));
    return inner.router.getMatch(matchId);
  } else return match;
};
async function loadMatches(arg) {
  const inner = arg;
  const matchPromises = [];
  let beforeLoadNotFound;
  for (let i = 0; i < inner.matches.length; i++) {
    try {
      const beforeLoad = handleBeforeLoad(inner, i);
      if (isPromise(beforeLoad)) await beforeLoad;
    } catch (err) {
      if (isRedirect(err)) throw err;
      if (isNotFound(err)) beforeLoadNotFound = err;
      else if (!inner.preload) throw err;
      break;
    }
    if (inner.serialError || inner.firstBadMatchIndex != null) break;
  }
  const baseMaxIndexExclusive = inner.firstBadMatchIndex ?? inner.matches.length;
  const boundaryIndex = beforeLoadNotFound && !inner.preload ? getNotFoundBoundaryIndex(inner, beforeLoadNotFound) : void 0;
  const maxIndexExclusive = beforeLoadNotFound && inner.preload ? 0 : boundaryIndex !== void 0 ? Math.min(boundaryIndex + 1, baseMaxIndexExclusive) : baseMaxIndexExclusive;
  let firstNotFound;
  let firstUnhandledRejection;
  for (let i = 0; i < maxIndexExclusive; i++) matchPromises.push(loadRouteMatch(inner, matchPromises, i));
  try {
    await Promise.all(matchPromises);
  } catch {
    const settled = await Promise.allSettled(matchPromises);
    for (const result of settled) {
      if (result.status !== "rejected") continue;
      const reason = result.reason;
      if (isRedirect(reason)) throw reason;
      if (isNotFound(reason)) firstNotFound ??= reason;
      else firstUnhandledRejection ??= reason;
    }
    if (firstUnhandledRejection !== void 0) throw firstUnhandledRejection;
  }
  const notFoundToThrow = firstNotFound ?? (beforeLoadNotFound && !inner.preload ? beforeLoadNotFound : void 0);
  let headMaxIndex = inner.firstBadMatchIndex !== void 0 ? inner.firstBadMatchIndex : inner.matches.length - 1;
  if (!notFoundToThrow && beforeLoadNotFound && inner.preload) return inner.matches;
  if (notFoundToThrow) {
    const renderedBoundaryIndex = getNotFoundBoundaryIndex(inner, notFoundToThrow);
    if (renderedBoundaryIndex === void 0) {
      invariant();
    }
    const boundaryMatch = inner.matches[renderedBoundaryIndex];
    const boundaryRoute = inner.router.looseRoutesById[boundaryMatch.routeId];
    const defaultNotFoundComponent = inner.router.options?.defaultNotFoundComponent;
    if (!boundaryRoute.options.notFoundComponent && defaultNotFoundComponent) boundaryRoute.options.notFoundComponent = defaultNotFoundComponent;
    notFoundToThrow.routeId = boundaryMatch.routeId;
    const boundaryIsRoot = boundaryMatch.routeId === inner.router.routeTree.id;
    inner.updateMatch(boundaryMatch.id, (prev) => ({
      ...prev,
      ...boundaryIsRoot ? {
        status: "success",
        globalNotFound: true,
        error: void 0
      } : {
        status: "notFound",
        error: notFoundToThrow
      },
      isFetching: false
    }));
    headMaxIndex = renderedBoundaryIndex;
    await loadRouteChunk(boundaryRoute, ["notFoundComponent"]);
  } else if (!inner.preload) {
    const rootMatch = inner.matches[0];
    if (!rootMatch.globalNotFound) {
      if (inner.router.getMatch(rootMatch.id)?.globalNotFound) inner.updateMatch(rootMatch.id, (prev) => ({
        ...prev,
        globalNotFound: false,
        error: void 0
      }));
    }
  }
  if (inner.serialError && inner.firstBadMatchIndex !== void 0) {
    const errorRoute = inner.router.looseRoutesById[inner.matches[inner.firstBadMatchIndex].routeId];
    await loadRouteChunk(errorRoute, ["errorComponent"]);
  }
  for (let i = 0; i <= headMaxIndex; i++) {
    const { id: matchId, routeId } = inner.matches[i];
    const route = inner.router.looseRoutesById[routeId];
    try {
      const headResult = executeHead(inner, matchId, route);
      if (headResult) {
        const head = await headResult;
        inner.updateMatch(matchId, (prev) => ({
          ...prev,
          ...head
        }));
      }
    } catch (err) {
      console.error(`Error executing head for route ${routeId}:`, err);
    }
  }
  const readyPromise = triggerOnReady(inner);
  if (isPromise(readyPromise)) await readyPromise;
  if (notFoundToThrow) throw notFoundToThrow;
  if (inner.serialError && !inner.preload && !inner.onReady) throw inner.serialError;
  return inner.matches;
}
function preloadRouteComponents(route, componentTypesToLoad) {
  const preloads = componentTypesToLoad.map((type) => route.options[type]?.preload?.()).filter(Boolean);
  if (preloads.length === 0) return void 0;
  return Promise.all(preloads);
}
function loadRouteChunk(route, componentTypesToLoad = componentTypes) {
  if (!route._lazyLoaded && route._lazyPromise === void 0) if (route.lazyFn) route._lazyPromise = route.lazyFn().then((lazyRoute) => {
    const { id: _id, ...options } = lazyRoute.options;
    Object.assign(route.options, options);
    route._lazyLoaded = true;
    route._lazyPromise = void 0;
  });
  else route._lazyLoaded = true;
  const runAfterLazy = () => route._componentsLoaded ? void 0 : componentTypesToLoad === componentTypes ? (() => {
    if (route._componentsPromise === void 0) {
      const componentsPromise = preloadRouteComponents(route, componentTypes);
      if (componentsPromise) route._componentsPromise = componentsPromise.then(() => {
        route._componentsLoaded = true;
        route._componentsPromise = void 0;
      });
      else route._componentsLoaded = true;
    }
    return route._componentsPromise;
  })() : preloadRouteComponents(route, componentTypesToLoad);
  return route._lazyPromise ? route._lazyPromise.then(runAfterLazy) : runAfterLazy();
}
function makeMaybe(value, error) {
  if (error) return {
    status: "error",
    error
  };
  return {
    status: "success",
    value
  };
}
function routeNeedsPreload(route) {
  for (const componentType of componentTypes) if (route.options[componentType]?.preload) return true;
  return false;
}
var componentTypes = [
  "component",
  "errorComponent",
  "pendingComponent",
  "notFoundComponent"
];
function getLocationChangeInfo(location, resolvedLocation) {
  const fromLocation = resolvedLocation;
  const toLocation = location;
  return {
    fromLocation,
    toLocation,
    pathChanged: fromLocation?.pathname !== toLocation.pathname,
    hrefChanged: fromLocation?.href !== toLocation.href,
    hashChanged: fromLocation?.hash !== toLocation.hash
  };
}
var RouterCore = class {
  /**
  * @deprecated Use the `createRouter` function instead
  */
  constructor(options, getStoreConfig) {
    this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`;
    this.resetNextScroll = true;
    this.shouldViewTransition = void 0;
    this.isViewTransitionTypesSupported = void 0;
    this.subscribers = /* @__PURE__ */ new Set();
    this.isScrollRestoring = false;
    this.isScrollRestorationSetup = false;
    this.startTransition = (fn) => fn();
    this.update = (newOptions) => {
      const prevOptions = this.options;
      const prevBasepath = this.basepath ?? prevOptions?.basepath ?? "/";
      const basepathWasUnset = this.basepath === void 0;
      const prevRewriteOption = prevOptions?.rewrite;
      this.options = {
        ...prevOptions,
        ...newOptions
      };
      this.isServer = this.options.isServer ?? typeof document === "undefined";
      this.protocolAllowlist = new Set(this.options.protocolAllowlist);
      if (this.options.pathParamsAllowedCharacters) this.pathParamsDecoder = compileDecodeCharMap(this.options.pathParamsAllowedCharacters);
      if (!this.history || this.options.history && this.options.history !== this.history) if (!this.options.history) ;
      else this.history = this.options.history;
      this.origin = this.options.origin;
      if (!this.origin) this.origin = "http://localhost";
      if (this.history) this.updateLatestLocation();
      if (this.options.routeTree !== this.routeTree) {
        this.routeTree = this.options.routeTree;
        let processRouteTreeResult;
        if (globalThis.__TSR_CACHE__ && globalThis.__TSR_CACHE__.routeTree === this.routeTree) {
          const cached = globalThis.__TSR_CACHE__;
          this.resolvePathCache = cached.resolvePathCache;
          processRouteTreeResult = cached.processRouteTreeResult;
        } else {
          this.resolvePathCache = createLRUCache(1e3);
          processRouteTreeResult = this.buildRouteTree();
          if (globalThis.__TSR_CACHE__ === void 0) globalThis.__TSR_CACHE__ = {
            routeTree: this.routeTree,
            processRouteTreeResult,
            resolvePathCache: this.resolvePathCache
          };
        }
        this.setRoutes(processRouteTreeResult);
      }
      if (!this.stores && this.latestLocation) {
        const config = this.getStoreConfig(this);
        this.batch = config.batch;
        this.stores = createRouterStores(getInitialRouterState(this.latestLocation), config);
      }
      let needsLocationUpdate = false;
      const nextBasepath = this.options.basepath ?? "/";
      const nextRewriteOption = this.options.rewrite;
      if (basepathWasUnset || prevBasepath !== nextBasepath || prevRewriteOption !== nextRewriteOption) {
        this.basepath = nextBasepath;
        const rewrites = [];
        const trimmed = trimPath(nextBasepath);
        if (trimmed && trimmed !== "/") rewrites.push(rewriteBasepath({ basepath: nextBasepath }));
        if (nextRewriteOption) rewrites.push(nextRewriteOption);
        this.rewrite = rewrites.length === 0 ? void 0 : rewrites.length === 1 ? rewrites[0] : composeRewrites(rewrites);
        if (this.history) this.updateLatestLocation();
        needsLocationUpdate = true;
      }
      if (needsLocationUpdate && this.stores) this.stores.location.set(this.latestLocation);
      if (typeof window !== "undefined" && "CSS" in window && typeof window.CSS?.supports === "function") this.isViewTransitionTypesSupported = window.CSS.supports("selector(:active-view-transition-type(a)");
    };
    this.updateLatestLocation = () => {
      this.latestLocation = this.parseLocation(this.history.location, this.latestLocation);
    };
    this.buildRouteTree = () => {
      const result = processRouteTree(this.routeTree, this.options.caseSensitive, (route, i) => {
        route.init({ originalIndex: i });
      });
      if (this.options.routeMasks) processRouteMasks(this.options.routeMasks, result.processedTree);
      return result;
    };
    this.subscribe = (eventType, fn) => {
      const listener = {
        eventType,
        fn
      };
      this.subscribers.add(listener);
      return () => {
        this.subscribers.delete(listener);
      };
    };
    this.emit = (routerEvent) => {
      this.subscribers.forEach((listener) => {
        if (listener.eventType === routerEvent.type) listener.fn(routerEvent);
      });
    };
    this.parseLocation = (locationToParse, previousLocation) => {
      const parse = ({ pathname, search, hash, href, state }) => {
        if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(pathname)) {
          const parsedSearch2 = this.options.parseSearch(search);
          const searchStr2 = this.options.stringifySearch(parsedSearch2);
          return {
            href: pathname + searchStr2 + hash,
            publicHref: pathname + searchStr2 + hash,
            pathname: decodePath(pathname).path,
            external: false,
            searchStr: searchStr2,
            search: nullReplaceEqualDeep(previousLocation?.search, parsedSearch2),
            hash: decodePath(hash.slice(1)).path,
            state: replaceEqualDeep$1(previousLocation?.state, state)
          };
        }
        const fullUrl = new URL(href, this.origin);
        const url = executeRewriteInput(this.rewrite, fullUrl);
        const parsedSearch = this.options.parseSearch(url.search);
        const searchStr = this.options.stringifySearch(parsedSearch);
        url.search = searchStr;
        return {
          href: url.href.replace(url.origin, ""),
          publicHref: href,
          pathname: decodePath(url.pathname).path,
          external: !!this.rewrite && url.origin !== this.origin,
          searchStr,
          search: nullReplaceEqualDeep(previousLocation?.search, parsedSearch),
          hash: decodePath(url.hash.slice(1)).path,
          state: replaceEqualDeep$1(previousLocation?.state, state)
        };
      };
      const location = parse(locationToParse);
      const { __tempLocation, __tempKey } = location.state;
      if (__tempLocation && (!__tempKey || __tempKey === this.tempLocationKey)) {
        const parsedTempLocation = parse(__tempLocation);
        parsedTempLocation.state.key = location.state.key;
        parsedTempLocation.state.__TSR_key = location.state.__TSR_key;
        delete parsedTempLocation.state.__tempLocation;
        return {
          ...parsedTempLocation,
          maskedLocation: location
        };
      }
      return location;
    };
    this.resolvePathWithBase = (from, path) => {
      return resolvePath({
        base: from,
        to: cleanPath(path),
        trailingSlash: this.options.trailingSlash,
        cache: this.resolvePathCache
      });
    };
    this.matchRoutes = (pathnameOrNext, locationSearchOrOpts, opts) => {
      if (typeof pathnameOrNext === "string") return this.matchRoutesInternal({
        pathname: pathnameOrNext,
        search: locationSearchOrOpts
      }, opts);
      return this.matchRoutesInternal(pathnameOrNext, locationSearchOrOpts);
    };
    this.getMatchedRoutes = (pathname) => {
      return getMatchedRoutes({
        pathname,
        routesById: this.routesById,
        processedTree: this.processedTree
      });
    };
    this.cancelMatch = (id) => {
      const match = this.getMatch(id);
      if (!match) return;
      match.abortController.abort();
      clearTimeout(match._nonReactive.pendingTimeout);
      match._nonReactive.pendingTimeout = void 0;
    };
    this.cancelMatches = () => {
      this.stores.pendingIds.get().forEach((matchId) => {
        this.cancelMatch(matchId);
      });
      this.stores.matchesId.get().forEach((matchId) => {
        if (this.stores.pendingMatchStores.has(matchId)) return;
        const match = this.stores.matchStores.get(matchId)?.get();
        if (!match) return;
        if (match.status === "pending" || match.isFetching === "loader") this.cancelMatch(matchId);
      });
    };
    this.buildLocation = (opts) => {
      const build = (dest = {}) => {
        const currentLocation = dest._fromLocation || this.pendingBuiltLocation || this.latestLocation;
        const lightweightResult = this.matchRoutesLightweight(currentLocation);
        if (dest.from && false) ;
        const defaultedFromPath = dest.unsafeRelative === "path" ? currentLocation.pathname : dest.from ?? lightweightResult.fullPath;
        const fromPath = this.resolvePathWithBase(defaultedFromPath, ".");
        const fromSearch = lightweightResult.search;
        const fromParams = Object.assign(/* @__PURE__ */ Object.create(null), lightweightResult.params);
        const nextTo = dest.to ? this.resolvePathWithBase(fromPath, `${dest.to}`) : this.resolvePathWithBase(fromPath, ".");
        const nextParams = dest.params === false || dest.params === null ? /* @__PURE__ */ Object.create(null) : (dest.params ?? true) === true ? fromParams : Object.assign(fromParams, functionalUpdate$1(dest.params, fromParams));
        const destMatchResult = this.getMatchedRoutes(nextTo);
        let destRoutes = destMatchResult.matchedRoutes;
        if ((!destMatchResult.foundRoute || destMatchResult.foundRoute.path !== "/" && destMatchResult.routeParams["**"]) && this.options.notFoundRoute) destRoutes = [...destRoutes, this.options.notFoundRoute];
        if (Object.keys(nextParams).length > 0) for (const route of destRoutes) {
          const fn = route.options.params?.stringify ?? route.options.stringifyParams;
          if (fn) try {
            Object.assign(nextParams, fn(nextParams));
          } catch {
          }
        }
        const nextPathname = opts.leaveParams ? nextTo : decodePath(interpolatePath({
          path: nextTo,
          params: nextParams,
          decoder: this.pathParamsDecoder,
          server: this.isServer
        }).interpolatedPath).path;
        let nextSearch = fromSearch;
        if (opts._includeValidateSearch && this.options.search?.strict) {
          const validatedSearch = {};
          destRoutes.forEach((route) => {
            if (route.options.validateSearch) try {
              Object.assign(validatedSearch, validateSearch(route.options.validateSearch, {
                ...validatedSearch,
                ...nextSearch
              }));
            } catch {
            }
          });
          nextSearch = validatedSearch;
        }
        nextSearch = applySearchMiddleware({
          search: nextSearch,
          dest,
          destRoutes,
          _includeValidateSearch: opts._includeValidateSearch
        });
        nextSearch = nullReplaceEqualDeep(fromSearch, nextSearch);
        const searchStr = this.options.stringifySearch(nextSearch);
        const hash = dest.hash === true ? currentLocation.hash : dest.hash ? functionalUpdate$1(dest.hash, currentLocation.hash) : void 0;
        const hashStr = hash ? `#${hash}` : "";
        let nextState = dest.state === true ? currentLocation.state : dest.state ? functionalUpdate$1(dest.state, currentLocation.state) : {};
        nextState = replaceEqualDeep$1(currentLocation.state, nextState);
        const fullPath = `${nextPathname}${searchStr}${hashStr}`;
        let href;
        let publicHref;
        let external = false;
        if (this.rewrite) {
          const url = new URL(fullPath, this.origin);
          const rewrittenUrl = executeRewriteOutput(this.rewrite, url);
          href = url.href.replace(url.origin, "");
          if (rewrittenUrl.origin !== this.origin) {
            publicHref = rewrittenUrl.href;
            external = true;
          } else publicHref = rewrittenUrl.pathname + rewrittenUrl.search + rewrittenUrl.hash;
        } else {
          href = encodePathLikeUrl(fullPath);
          publicHref = href;
        }
        return {
          publicHref,
          href,
          pathname: nextPathname,
          search: nextSearch,
          searchStr,
          state: nextState,
          hash: hash ?? "",
          external,
          unmaskOnReload: dest.unmaskOnReload
        };
      };
      const buildWithMatches = (dest = {}, maskedDest) => {
        const next = build(dest);
        let maskedNext = maskedDest ? build(maskedDest) : void 0;
        if (!maskedNext) {
          const params = /* @__PURE__ */ Object.create(null);
          if (this.options.routeMasks) {
            const match = findFlatMatch(next.pathname, this.processedTree);
            if (match) {
              Object.assign(params, match.rawParams);
              const { from: _from, params: maskParams, ...maskProps } = match.route;
              const nextParams = maskParams === false || maskParams === null ? /* @__PURE__ */ Object.create(null) : (maskParams ?? true) === true ? params : Object.assign(params, functionalUpdate$1(maskParams, params));
              maskedDest = {
                from: opts.from,
                ...maskProps,
                params: nextParams
              };
              maskedNext = build(maskedDest);
            }
          }
        }
        if (maskedNext) next.maskedLocation = maskedNext;
        return next;
      };
      if (opts.mask) return buildWithMatches(opts, {
        from: opts.from,
        ...opts.mask
      });
      return buildWithMatches(opts);
    };
    this.commitLocation = async ({ viewTransition, ignoreBlocker, ...next }) => {
      const isSameState = () => {
        const ignoredProps = [
          "key",
          "__TSR_key",
          "__TSR_index",
          "__hashScrollIntoViewOptions"
        ];
        ignoredProps.forEach((prop) => {
          next.state[prop] = this.latestLocation.state[prop];
        });
        const isEqual = deepEqual(next.state, this.latestLocation.state);
        ignoredProps.forEach((prop) => {
          delete next.state[prop];
        });
        return isEqual;
      };
      const isSameUrl = trimPathRight(this.latestLocation.href) === trimPathRight(next.href);
      let previousCommitPromise = this.commitLocationPromise;
      this.commitLocationPromise = createControlledPromise(() => {
        previousCommitPromise?.resolve();
        previousCommitPromise = void 0;
      });
      if (isSameUrl && isSameState()) this.load();
      else {
        let { maskedLocation, hashScrollIntoView, ...nextHistory } = next;
        if (maskedLocation) {
          nextHistory = {
            ...maskedLocation,
            state: {
              ...maskedLocation.state,
              __tempKey: void 0,
              __tempLocation: {
                ...nextHistory,
                search: nextHistory.searchStr,
                state: {
                  ...nextHistory.state,
                  __tempKey: void 0,
                  __tempLocation: void 0,
                  __TSR_key: void 0,
                  key: void 0
                }
              }
            }
          };
          if (nextHistory.unmaskOnReload ?? this.options.unmaskOnReload ?? false) nextHistory.state.__tempKey = this.tempLocationKey;
        }
        nextHistory.state.__hashScrollIntoViewOptions = hashScrollIntoView ?? this.options.defaultHashScrollIntoView ?? true;
        this.shouldViewTransition = viewTransition;
        this.history[next.replace ? "replace" : "push"](nextHistory.publicHref, nextHistory.state, { ignoreBlocker });
      }
      this.resetNextScroll = next.resetScroll ?? true;
      if (!this.history.subscribers.size) this.load();
      return this.commitLocationPromise;
    };
    this.buildAndCommitLocation = ({ replace, resetScroll, hashScrollIntoView, viewTransition, ignoreBlocker, href, ...rest } = {}) => {
      if (href) {
        const currentIndex = this.history.location.state.__TSR_index;
        const parsed = parseHref(href, { __TSR_index: replace ? currentIndex : currentIndex + 1 });
        const hrefUrl = new URL(parsed.pathname, this.origin);
        rest.to = executeRewriteInput(this.rewrite, hrefUrl).pathname;
        rest.search = this.options.parseSearch(parsed.search);
        rest.hash = parsed.hash.slice(1);
      }
      const location = this.buildLocation({
        ...rest,
        _includeValidateSearch: true
      });
      this.pendingBuiltLocation = location;
      const commitPromise = this.commitLocation({
        ...location,
        viewTransition,
        replace,
        resetScroll,
        hashScrollIntoView,
        ignoreBlocker
      });
      Promise.resolve().then(() => {
        if (this.pendingBuiltLocation === location) this.pendingBuiltLocation = void 0;
      });
      return commitPromise;
    };
    this.navigate = async ({ to, reloadDocument, href, publicHref, ...rest }) => {
      let hrefIsUrl = false;
      if (href) try {
        new URL(`${href}`);
        hrefIsUrl = true;
      } catch {
      }
      if (hrefIsUrl && !reloadDocument) reloadDocument = true;
      if (reloadDocument) {
        if (to !== void 0 || !href) {
          const location = this.buildLocation({
            to,
            ...rest
          });
          href = href ?? location.publicHref;
          publicHref = publicHref ?? location.publicHref;
        }
        const reloadHref = !hrefIsUrl && publicHref ? publicHref : href;
        if (isDangerousProtocol(reloadHref, this.protocolAllowlist)) {
          return Promise.resolve();
        }
        if (!rest.ignoreBlocker) {
          const blockers = this.history.getBlockers?.() ?? [];
          for (const blocker of blockers) if (blocker?.blockerFn) {
            if (await blocker.blockerFn({
              currentLocation: this.latestLocation,
              nextLocation: this.latestLocation,
              action: "PUSH"
            })) return Promise.resolve();
          }
        }
        if (rest.replace) window.location.replace(reloadHref);
        else window.location.href = reloadHref;
        return Promise.resolve();
      }
      return this.buildAndCommitLocation({
        ...rest,
        href,
        to,
        _isNavigate: true
      });
    };
    this.beforeLoad = () => {
      this.cancelMatches();
      this.updateLatestLocation();
      {
        const nextLocation = this.buildLocation({
          to: this.latestLocation.pathname,
          search: true,
          params: true,
          hash: true,
          state: true,
          _includeValidateSearch: true
        });
        if (this.latestLocation.publicHref !== nextLocation.publicHref) {
          const href = this.getParsedLocationHref(nextLocation);
          if (nextLocation.external) throw redirect({ href });
          else throw redirect({
            href,
            _builtLocation: nextLocation
          });
        }
      }
      const pendingMatches = this.matchRoutes(this.latestLocation);
      const nextCachedMatches = this.stores.cachedMatches.get().filter((d) => !pendingMatches.some((e) => e.id === d.id));
      this.batch(() => {
        this.stores.status.set("pending");
        this.stores.statusCode.set(200);
        this.stores.isLoading.set(true);
        this.stores.location.set(this.latestLocation);
        this.stores.setPending(pendingMatches);
        this.stores.setCached(nextCachedMatches);
      });
    };
    this.load = async (opts) => {
      let redirect2;
      let notFound2;
      let loadPromise;
      const previousLocation = this.stores.resolvedLocation.get() ?? this.stores.location.get();
      loadPromise = new Promise((resolve) => {
        this.startTransition(async () => {
          try {
            this.beforeLoad();
            const next = this.latestLocation;
            const locationChangeInfo = getLocationChangeInfo(next, this.stores.resolvedLocation.get());
            if (!this.stores.redirect.get()) this.emit({
              type: "onBeforeNavigate",
              ...locationChangeInfo
            });
            this.emit({
              type: "onBeforeLoad",
              ...locationChangeInfo
            });
            await loadMatches({
              router: this,
              sync: opts?.sync,
              forceStaleReload: previousLocation.href === next.href,
              matches: this.stores.pendingMatches.get(),
              location: next,
              updateMatch: this.updateMatch,
              onReady: async () => {
                this.startTransition(() => {
                  this.startViewTransition(async () => {
                    let exitingMatches = null;
                    let hookExitingMatches = null;
                    let hookEnteringMatches = null;
                    let hookStayingMatches = null;
                    this.batch(() => {
                      const pendingMatches = this.stores.pendingMatches.get();
                      const mountPending = pendingMatches.length;
                      const currentMatches = this.stores.matches.get();
                      exitingMatches = mountPending ? currentMatches.filter((match) => !this.stores.pendingMatchStores.has(match.id)) : null;
                      const pendingRouteIds = /* @__PURE__ */ new Set();
                      for (const s of this.stores.pendingMatchStores.values()) if (s.routeId) pendingRouteIds.add(s.routeId);
                      const activeRouteIds = /* @__PURE__ */ new Set();
                      for (const s of this.stores.matchStores.values()) if (s.routeId) activeRouteIds.add(s.routeId);
                      hookExitingMatches = mountPending ? currentMatches.filter((match) => !pendingRouteIds.has(match.routeId)) : null;
                      hookEnteringMatches = mountPending ? pendingMatches.filter((match) => !activeRouteIds.has(match.routeId)) : null;
                      hookStayingMatches = mountPending ? pendingMatches.filter((match) => activeRouteIds.has(match.routeId)) : currentMatches;
                      this.stores.isLoading.set(false);
                      this.stores.loadedAt.set(Date.now());
                      if (mountPending) {
                        this.stores.setMatches(pendingMatches);
                        this.stores.setPending([]);
                        this.stores.setCached([...this.stores.cachedMatches.get(), ...exitingMatches.filter((d) => d.status !== "error" && d.status !== "notFound" && d.status !== "redirected")]);
                        this.clearExpiredCache();
                      }
                    });
                    for (const [matches, hook] of [
                      [hookExitingMatches, "onLeave"],
                      [hookEnteringMatches, "onEnter"],
                      [hookStayingMatches, "onStay"]
                    ]) {
                      if (!matches) continue;
                      for (const match of matches) this.looseRoutesById[match.routeId].options[hook]?.(match);
                    }
                  });
                });
              }
            });
          } catch (err) {
            if (isRedirect(err)) {
              redirect2 = err;
            } else if (isNotFound(err)) notFound2 = err;
            const nextStatusCode = redirect2 ? redirect2.status : notFound2 ? 404 : this.stores.matches.get().some((d) => d.status === "error") ? 500 : 200;
            this.batch(() => {
              this.stores.statusCode.set(nextStatusCode);
              this.stores.redirect.set(redirect2);
            });
          }
          if (this.latestLoadPromise === loadPromise) {
            this.commitLocationPromise?.resolve();
            this.latestLoadPromise = void 0;
            this.commitLocationPromise = void 0;
          }
          resolve();
        });
      });
      this.latestLoadPromise = loadPromise;
      await loadPromise;
      while (this.latestLoadPromise && loadPromise !== this.latestLoadPromise) await this.latestLoadPromise;
      let newStatusCode = void 0;
      if (this.hasNotFoundMatch()) newStatusCode = 404;
      else if (this.stores.matches.get().some((d) => d.status === "error")) newStatusCode = 500;
      if (newStatusCode !== void 0) this.stores.statusCode.set(newStatusCode);
    };
    this.startViewTransition = (fn) => {
      const shouldViewTransition = this.shouldViewTransition ?? this.options.defaultViewTransition;
      this.shouldViewTransition = void 0;
      if (shouldViewTransition && typeof document !== "undefined" && "startViewTransition" in document && typeof document.startViewTransition === "function") {
        let startViewTransitionParams;
        if (typeof shouldViewTransition === "object" && this.isViewTransitionTypesSupported) {
          const next = this.latestLocation;
          const prevLocation = this.stores.resolvedLocation.get();
          const resolvedViewTransitionTypes = typeof shouldViewTransition.types === "function" ? shouldViewTransition.types(getLocationChangeInfo(next, prevLocation)) : shouldViewTransition.types;
          if (resolvedViewTransitionTypes === false) {
            fn();
            return;
          }
          startViewTransitionParams = {
            update: fn,
            types: resolvedViewTransitionTypes
          };
        } else startViewTransitionParams = fn;
        document.startViewTransition(startViewTransitionParams);
      } else fn();
    };
    this.updateMatch = (id, updater) => {
      this.startTransition(() => {
        const pendingMatch = this.stores.pendingMatchStores.get(id);
        if (pendingMatch) {
          pendingMatch.set(updater);
          return;
        }
        const activeMatch = this.stores.matchStores.get(id);
        if (activeMatch) {
          activeMatch.set(updater);
          return;
        }
        const cachedMatch = this.stores.cachedMatchStores.get(id);
        if (cachedMatch) {
          const next = updater(cachedMatch.get());
          if (next.status === "redirected") {
            if (this.stores.cachedMatchStores.delete(id)) this.stores.cachedIds.set((prev) => prev.filter((matchId) => matchId !== id));
          } else cachedMatch.set(next);
        }
      });
    };
    this.getMatch = (matchId) => {
      return this.stores.cachedMatchStores.get(matchId)?.get() ?? this.stores.pendingMatchStores.get(matchId)?.get() ?? this.stores.matchStores.get(matchId)?.get();
    };
    this.invalidate = (opts) => {
      const invalidate = (d) => {
        if (opts?.filter?.(d) ?? true) return {
          ...d,
          invalid: true,
          ...opts?.forcePending || d.status === "error" || d.status === "notFound" ? {
            status: "pending",
            error: void 0
          } : void 0
        };
        return d;
      };
      this.batch(() => {
        this.stores.setMatches(this.stores.matches.get().map(invalidate));
        this.stores.setCached(this.stores.cachedMatches.get().map(invalidate));
        this.stores.setPending(this.stores.pendingMatches.get().map(invalidate));
      });
      this.shouldViewTransition = false;
      return this.load({ sync: opts?.sync });
    };
    this.getParsedLocationHref = (location) => {
      return location.publicHref || "/";
    };
    this.resolveRedirect = (redirect2) => {
      const locationHeader = redirect2.headers.get("Location");
      if (!redirect2.options.href || redirect2.options._builtLocation) {
        const location = redirect2.options._builtLocation ?? this.buildLocation(redirect2.options);
        const href = this.getParsedLocationHref(location);
        redirect2.options.href = href;
        redirect2.headers.set("Location", href);
      } else if (locationHeader) try {
        const url = new URL(locationHeader);
        if (this.origin && url.origin === this.origin) {
          const href = url.pathname + url.search + url.hash;
          redirect2.options.href = href;
          redirect2.headers.set("Location", href);
        }
      } catch {
      }
      if (redirect2.options.href && !redirect2.options._builtLocation && isDangerousProtocol(redirect2.options.href, this.protocolAllowlist)) throw new Error("Redirect blocked: unsafe protocol");
      if (!redirect2.headers.get("Location")) redirect2.headers.set("Location", redirect2.options.href);
      return redirect2;
    };
    this.clearCache = (opts) => {
      const filter = opts?.filter;
      if (filter !== void 0) this.stores.setCached(this.stores.cachedMatches.get().filter((m) => !filter(m)));
      else this.stores.setCached([]);
    };
    this.clearExpiredCache = () => {
      const now = Date.now();
      const filter = (d) => {
        const route = this.looseRoutesById[d.routeId];
        if (!route.options.loader) return true;
        const gcTime = (d.preload ? route.options.preloadGcTime ?? this.options.defaultPreloadGcTime : route.options.gcTime ?? this.options.defaultGcTime) ?? 300 * 1e3;
        if (d.status === "error") return true;
        return now - d.updatedAt >= gcTime;
      };
      this.clearCache({ filter });
    };
    this.loadRouteChunk = loadRouteChunk;
    this.preloadRoute = async (opts) => {
      const next = opts._builtLocation ?? this.buildLocation(opts);
      let matches = this.matchRoutes(next, {
        throwOnError: true,
        preload: true,
        dest: opts
      });
      const activeMatchIds = /* @__PURE__ */ new Set([...this.stores.matchesId.get(), ...this.stores.pendingIds.get()]);
      const loadedMatchIds = /* @__PURE__ */ new Set([...activeMatchIds, ...this.stores.cachedIds.get()]);
      const matchesToCache = matches.filter((match) => !loadedMatchIds.has(match.id));
      if (matchesToCache.length) {
        const cachedMatches = this.stores.cachedMatches.get();
        this.stores.setCached([...cachedMatches, ...matchesToCache]);
      }
      try {
        matches = await loadMatches({
          router: this,
          matches,
          location: next,
          preload: true,
          updateMatch: (id, updater) => {
            if (activeMatchIds.has(id)) matches = matches.map((d) => d.id === id ? updater(d) : d);
            else this.updateMatch(id, updater);
          }
        });
        return matches;
      } catch (err) {
        if (isRedirect(err)) {
          if (err.options.reloadDocument) return;
          return await this.preloadRoute({
            ...err.options,
            _fromLocation: next
          });
        }
        if (!isNotFound(err)) console.error(err);
        return;
      }
    };
    this.matchRoute = (location, opts) => {
      const matchLocation = {
        ...location,
        to: location.to ? this.resolvePathWithBase(location.from || "", location.to) : void 0,
        params: location.params || {},
        leaveParams: true
      };
      const next = this.buildLocation(matchLocation);
      if (opts?.pending && this.stores.status.get() !== "pending") return false;
      const baseLocation = (opts?.pending === void 0 ? !this.stores.isLoading.get() : opts.pending) ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get();
      const match = findSingleMatch(next.pathname, opts?.caseSensitive ?? false, opts?.fuzzy ?? false, baseLocation.pathname, this.processedTree);
      if (!match) return false;
      if (location.params) {
        if (!deepEqual(match.rawParams, location.params, { partial: true })) return false;
      }
      if (opts?.includeSearch ?? true) return deepEqual(baseLocation.search, next.search, { partial: true }) ? match.rawParams : false;
      return match.rawParams;
    };
    this.hasNotFoundMatch = () => {
      return this.stores.matches.get().some((d) => d.status === "notFound" || d.globalNotFound);
    };
    this.getStoreConfig = getStoreConfig;
    this.update({
      defaultPreloadDelay: 50,
      defaultPendingMs: 1e3,
      defaultPendingMinMs: 500,
      context: void 0,
      ...options,
      caseSensitive: options.caseSensitive ?? false,
      notFoundMode: options.notFoundMode ?? "fuzzy",
      stringifySearch: options.stringifySearch ?? defaultStringifySearch,
      parseSearch: options.parseSearch ?? defaultParseSearch,
      protocolAllowlist: options.protocolAllowlist ?? DEFAULT_PROTOCOL_ALLOWLIST
    });
    if (typeof document !== "undefined") self.__TSR_ROUTER__ = this;
  }
  isShell() {
    return !!this.options.isShell;
  }
  isPrerendering() {
    return !!this.options.isPrerendering;
  }
  get state() {
    return this.stores.__store.get();
  }
  setRoutes({ routesById, routesByPath, processedTree }) {
    this.routesById = routesById;
    this.routesByPath = routesByPath;
    this.processedTree = processedTree;
    const notFoundRoute = this.options.notFoundRoute;
    if (notFoundRoute) {
      notFoundRoute.init({ originalIndex: 99999999999 });
      this.routesById[notFoundRoute.id] = notFoundRoute;
    }
  }
  get looseRoutesById() {
    return this.routesById;
  }
  getParentContext(parentMatch) {
    return !parentMatch?.id ? this.options.context ?? void 0 : parentMatch.context ?? this.options.context ?? void 0;
  }
  matchRoutesInternal(next, opts) {
    const matchedRoutesResult = this.getMatchedRoutes(next.pathname);
    const { foundRoute, routeParams, parsedParams } = matchedRoutesResult;
    let { matchedRoutes } = matchedRoutesResult;
    let isGlobalNotFound = false;
    if (foundRoute ? foundRoute.path !== "/" && routeParams["**"] : trimPathRight(next.pathname)) if (this.options.notFoundRoute) matchedRoutes = [...matchedRoutes, this.options.notFoundRoute];
    else isGlobalNotFound = true;
    const globalNotFoundRouteId = isGlobalNotFound ? findGlobalNotFoundRouteId(this.options.notFoundMode, matchedRoutes) : void 0;
    const matches = new Array(matchedRoutes.length);
    const previousActiveMatchesByRouteId = /* @__PURE__ */ new Map();
    for (const store of this.stores.matchStores.values()) if (store.routeId) previousActiveMatchesByRouteId.set(store.routeId, store.get());
    for (let index = 0; index < matchedRoutes.length; index++) {
      const route = matchedRoutes[index];
      const parentMatch = matches[index - 1];
      let preMatchSearch;
      let strictMatchSearch;
      let searchError;
      {
        const parentSearch = parentMatch?.search ?? next.search;
        const parentStrictSearch = parentMatch?._strictSearch ?? void 0;
        try {
          const strictSearch = validateSearch(route.options.validateSearch, { ...parentSearch }) ?? void 0;
          preMatchSearch = {
            ...parentSearch,
            ...strictSearch
          };
          strictMatchSearch = {
            ...parentStrictSearch,
            ...strictSearch
          };
          searchError = void 0;
        } catch (err) {
          let searchParamError = err;
          if (!(err instanceof SearchParamError)) searchParamError = new SearchParamError(err.message, { cause: err });
          if (opts?.throwOnError) throw searchParamError;
          preMatchSearch = parentSearch;
          strictMatchSearch = {};
          searchError = searchParamError;
        }
      }
      const loaderDeps = route.options.loaderDeps?.({ search: preMatchSearch }) ?? "";
      const loaderDepsHash = loaderDeps ? JSON.stringify(loaderDeps) : "";
      const { interpolatedPath, usedParams } = interpolatePath({
        path: route.fullPath,
        params: routeParams,
        decoder: this.pathParamsDecoder,
        server: this.isServer
      });
      const matchId = route.id + interpolatedPath + loaderDepsHash;
      const existingMatch = this.getMatch(matchId);
      const previousMatch = previousActiveMatchesByRouteId.get(route.id);
      const strictParams = existingMatch?._strictParams ?? usedParams;
      let paramsError = void 0;
      if (!existingMatch) try {
        extractStrictParams(route, usedParams, parsedParams, strictParams);
      } catch (err) {
        if (isNotFound(err) || isRedirect(err)) paramsError = err;
        else paramsError = new PathParamError(err.message, { cause: err });
        if (opts?.throwOnError) throw paramsError;
      }
      Object.assign(routeParams, strictParams);
      const cause = previousMatch ? "stay" : "enter";
      let match;
      if (existingMatch) match = {
        ...existingMatch,
        cause,
        params: previousMatch?.params ?? routeParams,
        _strictParams: strictParams,
        search: previousMatch ? nullReplaceEqualDeep(previousMatch.search, preMatchSearch) : nullReplaceEqualDeep(existingMatch.search, preMatchSearch),
        _strictSearch: strictMatchSearch
      };
      else {
        const status = route.options.loader || route.options.beforeLoad || route.lazyFn || routeNeedsPreload(route) ? "pending" : "success";
        match = {
          id: matchId,
          ssr: void 0,
          index,
          routeId: route.id,
          params: previousMatch?.params ?? routeParams,
          _strictParams: strictParams,
          pathname: interpolatedPath,
          updatedAt: Date.now(),
          search: previousMatch ? nullReplaceEqualDeep(previousMatch.search, preMatchSearch) : preMatchSearch,
          _strictSearch: strictMatchSearch,
          searchError: void 0,
          status,
          isFetching: false,
          error: void 0,
          paramsError,
          __routeContext: void 0,
          _nonReactive: { loadPromise: createControlledPromise() },
          __beforeLoadContext: void 0,
          context: {},
          abortController: new AbortController(),
          fetchCount: 0,
          cause,
          loaderDeps: previousMatch ? replaceEqualDeep$1(previousMatch.loaderDeps, loaderDeps) : loaderDeps,
          invalid: false,
          preload: false,
          links: void 0,
          scripts: void 0,
          headScripts: void 0,
          meta: void 0,
          staticData: route.options.staticData || {},
          fullPath: route.fullPath
        };
      }
      if (!opts?.preload) match.globalNotFound = globalNotFoundRouteId === route.id;
      match.searchError = searchError;
      const parentContext = this.getParentContext(parentMatch);
      match.context = {
        ...parentContext,
        ...match.__routeContext,
        ...match.__beforeLoadContext
      };
      matches[index] = match;
    }
    for (let index = 0; index < matches.length; index++) {
      const match = matches[index];
      const route = this.looseRoutesById[match.routeId];
      const existingMatch = this.getMatch(match.id);
      const previousMatch = previousActiveMatchesByRouteId.get(match.routeId);
      match.params = previousMatch ? nullReplaceEqualDeep(previousMatch.params, routeParams) : routeParams;
      if (!existingMatch) {
        const parentMatch = matches[index - 1];
        const parentContext = this.getParentContext(parentMatch);
        if (route.options.context) {
          const contextFnContext = {
            deps: match.loaderDeps,
            params: match.params,
            context: parentContext ?? {},
            location: next,
            navigate: (opts2) => this.navigate({
              ...opts2,
              _fromLocation: next
            }),
            buildLocation: this.buildLocation,
            cause: match.cause,
            abortController: match.abortController,
            preload: !!match.preload,
            matches,
            routeId: route.id
          };
          match.__routeContext = route.options.context(contextFnContext) ?? void 0;
        }
        match.context = {
          ...parentContext,
          ...match.__routeContext,
          ...match.__beforeLoadContext
        };
      }
    }
    return matches;
  }
  /**
  * Lightweight route matching for buildLocation.
  * Only computes fullPath, accumulated search, and params - skipping expensive
  * operations like AbortController, ControlledPromise, loaderDeps, and full match objects.
  */
  matchRoutesLightweight(location) {
    const { matchedRoutes, routeParams, parsedParams } = this.getMatchedRoutes(location.pathname);
    const lastRoute = last(matchedRoutes);
    const accumulatedSearch = { ...location.search };
    for (const route of matchedRoutes) try {
      Object.assign(accumulatedSearch, validateSearch(route.options.validateSearch, accumulatedSearch));
    } catch {
    }
    const lastStateMatchId = last(this.stores.matchesId.get());
    const lastStateMatch = lastStateMatchId && this.stores.matchStores.get(lastStateMatchId)?.get();
    const canReuseParams = lastStateMatch && lastStateMatch.routeId === lastRoute.id && lastStateMatch.pathname === location.pathname;
    let params;
    if (canReuseParams) params = lastStateMatch.params;
    else {
      const strictParams = Object.assign(/* @__PURE__ */ Object.create(null), routeParams);
      for (const route of matchedRoutes) try {
        extractStrictParams(route, routeParams, parsedParams ?? {}, strictParams);
      } catch {
      }
      params = strictParams;
    }
    return {
      matchedRoutes,
      fullPath: lastRoute.fullPath,
      search: accumulatedSearch,
      params
    };
  }
};
var SearchParamError = class extends Error {
};
var PathParamError = class extends Error {
};
function getInitialRouterState(location) {
  return {
    loadedAt: 0,
    isLoading: false,
    isTransitioning: false,
    status: "idle",
    resolvedLocation: void 0,
    location,
    matches: [],
    statusCode: 200
  };
}
function validateSearch(validateSearch2, input) {
  if (validateSearch2 == null) return {};
  if ("~standard" in validateSearch2) {
    const result = validateSearch2["~standard"].validate(input);
    if (result instanceof Promise) throw new SearchParamError("Async validation not supported");
    if (result.issues) throw new SearchParamError(JSON.stringify(result.issues, void 0, 2), { cause: result });
    return result.value;
  }
  if ("parse" in validateSearch2) return validateSearch2.parse(input);
  if (typeof validateSearch2 === "function") return validateSearch2(input);
  return {};
}
function getMatchedRoutes({ pathname, routesById, processedTree }) {
  const routeParams = /* @__PURE__ */ Object.create(null);
  const trimmedPath = trimPathRight(pathname);
  let foundRoute = void 0;
  let parsedParams = void 0;
  const match = findRouteMatch(trimmedPath, processedTree, true);
  if (match) {
    foundRoute = match.route;
    Object.assign(routeParams, match.rawParams);
    parsedParams = Object.assign(/* @__PURE__ */ Object.create(null), match.parsedParams);
  }
  return {
    matchedRoutes: match?.branch || [routesById["__root__"]],
    routeParams,
    foundRoute,
    parsedParams
  };
}
function applySearchMiddleware({ search, dest, destRoutes, _includeValidateSearch }) {
  return buildMiddlewareChain(destRoutes)(search, dest, _includeValidateSearch ?? false);
}
function buildMiddlewareChain(destRoutes) {
  const context = {
    dest: null,
    _includeValidateSearch: false,
    middlewares: []
  };
  for (const route of destRoutes) {
    if ("search" in route.options) {
      if (route.options.search?.middlewares) context.middlewares.push(...route.options.search.middlewares);
    } else if (route.options.preSearchFilters || route.options.postSearchFilters) {
      const legacyMiddleware = ({ search, next }) => {
        let nextSearch = search;
        if ("preSearchFilters" in route.options && route.options.preSearchFilters) nextSearch = route.options.preSearchFilters.reduce((prev, next2) => next2(prev), search);
        const result = next(nextSearch);
        if ("postSearchFilters" in route.options && route.options.postSearchFilters) return route.options.postSearchFilters.reduce((prev, next2) => next2(prev), result);
        return result;
      };
      context.middlewares.push(legacyMiddleware);
    }
    if (route.options.validateSearch) {
      const validate = ({ search, next }) => {
        const result = next(search);
        if (!context._includeValidateSearch) return result;
        try {
          return {
            ...result,
            ...validateSearch(route.options.validateSearch, result) ?? void 0
          };
        } catch {
          return result;
        }
      };
      context.middlewares.push(validate);
    }
  }
  const final = ({ search }) => {
    const dest = context.dest;
    if (!dest.search) return {};
    if (dest.search === true) return search;
    return functionalUpdate$1(dest.search, search);
  };
  context.middlewares.push(final);
  const applyNext = (index, currentSearch, middlewares) => {
    if (index >= middlewares.length) return currentSearch;
    const middleware = middlewares[index];
    const next = (newSearch) => {
      return applyNext(index + 1, newSearch, middlewares);
    };
    return middleware({
      search: currentSearch,
      next
    });
  };
  return function middleware(search, dest, _includeValidateSearch) {
    context.dest = dest;
    context._includeValidateSearch = _includeValidateSearch;
    return applyNext(0, search, context.middlewares);
  };
}
function findGlobalNotFoundRouteId(notFoundMode, routes) {
  if (notFoundMode !== "root") for (let i = routes.length - 1; i >= 0; i--) {
    const route = routes[i];
    if (route.children) return route.id;
  }
  return rootRouteId;
}
function extractStrictParams(route, referenceParams, parsedParams, accumulatedParams) {
  const parseParams = route.options.params?.parse ?? route.options.parseParams;
  if (parseParams) if (route.options.skipRouteOnParseError) {
    for (const key in referenceParams) if (key in parsedParams) accumulatedParams[key] = parsedParams[key];
  } else {
    const result = parseParams(accumulatedParams);
    Object.assign(accumulatedParams, result);
  }
}
var BaseRoute = class {
  get to() {
    return this._to;
  }
  get id() {
    return this._id;
  }
  get path() {
    return this._path;
  }
  get fullPath() {
    return this._fullPath;
  }
  constructor(options) {
    this.init = (opts) => {
      this.originalIndex = opts.originalIndex;
      const options2 = this.options;
      const isRoot = !options2?.path && !options2?.id;
      this.parentRoute = this.options.getParentRoute?.();
      if (isRoot) this._path = rootRouteId;
      else if (!this.parentRoute) {
        invariant();
      }
      let path = isRoot ? rootRouteId : options2?.path;
      if (path && path !== "/") path = trimPathLeft(path);
      const customId = options2?.id || path;
      let id = isRoot ? rootRouteId : joinPaths([this.parentRoute.id === "__root__" ? "" : this.parentRoute.id, customId]);
      if (path === "__root__") path = "/";
      if (id !== "__root__") id = joinPaths(["/", id]);
      const fullPath = id === "__root__" ? "/" : joinPaths([this.parentRoute.fullPath, path]);
      this._path = path;
      this._id = id;
      this._fullPath = fullPath;
      this._to = trimPathRight(fullPath);
    };
    this.addChildren = (children) => {
      return this._addFileChildren(children);
    };
    this._addFileChildren = (children) => {
      if (Array.isArray(children)) this.children = children;
      if (typeof children === "object" && children !== null) this.children = Object.values(children);
      return this;
    };
    this._addFileTypes = () => {
      return this;
    };
    this.updateLoader = (options2) => {
      Object.assign(this.options, options2);
      return this;
    };
    this.update = (options2) => {
      Object.assign(this.options, options2);
      return this;
    };
    this.lazy = (lazyFn) => {
      this.lazyFn = lazyFn;
      return this;
    };
    this.redirect = (opts) => redirect({
      from: this.fullPath,
      ...opts
    });
    this.options = options || {};
    this.isRoot = !options?.getParentRoute;
    if (options?.id && options?.path) throw new Error(`Route cannot have both an 'id' and a 'path' option.`);
  }
};
var BaseRootRoute = class extends BaseRoute {
  constructor(options) {
    super(options);
  }
};
function useMatch(opts) {
  const router2 = useRouter();
  const nearestMatchId = reactExports.useContext(opts.from ? dummyMatchContext : matchContext);
  const key = opts.from ?? nearestMatchId;
  const matchStore = key ? opts.from ? router2.stores.getRouteMatchStore(key) : router2.stores.matchStores.get(key) : void 0;
  {
    const match = matchStore?.get();
    if ((opts.shouldThrow ?? true) && !match) {
      invariant();
    }
    if (match === void 0) return;
    return opts.select ? opts.select(match) : match;
  }
}
function useLoaderData(opts) {
  return useMatch({
    from: opts.from,
    strict: opts.strict,
    structuralSharing: opts.structuralSharing,
    select: (s) => {
      return opts.select ? opts.select(s.loaderData) : s.loaderData;
    }
  });
}
function useLoaderDeps(opts) {
  const { select, ...rest } = opts;
  return useMatch({
    ...rest,
    select: (s) => {
      return select ? select(s.loaderDeps) : s.loaderDeps;
    }
  });
}
function useParams(opts) {
  return useMatch({
    from: opts.from,
    shouldThrow: opts.shouldThrow,
    structuralSharing: opts.structuralSharing,
    strict: opts.strict,
    select: (match) => {
      const params = opts.strict === false ? match.params : match._strictParams;
      return opts.select ? opts.select(params) : params;
    }
  });
}
function useSearch(opts) {
  return useMatch({
    from: opts.from,
    strict: opts.strict,
    shouldThrow: opts.shouldThrow,
    structuralSharing: opts.structuralSharing,
    select: (match) => {
      return opts.select ? opts.select(match.search) : match.search;
    }
  });
}
function useNavigate(_defaultOpts) {
  const router2 = useRouter();
  return reactExports.useCallback((options) => {
    return router2.navigate({
      ...options,
      from: options.from ?? _defaultOpts?.from
    });
  }, [_defaultOpts?.from, router2]);
}
function Navigate(props) {
  const router2 = useRouter();
  const navigate = useNavigate();
  const previousPropsRef = reactExports.useRef(null);
  useLayoutEffect(() => {
    if (previousPropsRef.current !== props) {
      navigate(props);
      previousPropsRef.current = props;
    }
  }, [
    router2,
    props,
    navigate
  ]);
  return null;
}
function useRouteContext(opts) {
  return useMatch({
    ...opts,
    select: (match) => opts.select ? opts.select(match.context) : match.context
  });
}
var reactDomExports = requireReactDom();
function useLinkProps(options, forwardedRef) {
  const router2 = useRouter();
  const innerRef = useForwardedRef(forwardedRef);
  const { activeProps, inactiveProps, activeOptions, to, preload: userPreload, preloadDelay: userPreloadDelay, preloadIntentProximity: _preloadIntentProximity, hashScrollIntoView, replace, startTransition, resetScroll, viewTransition, children, target, disabled, style, className, onClick, onBlur, onFocus, onMouseEnter, onMouseLeave, onTouchStart, ignoreBlocker, params: _params, search: _search, hash: _hash, state: _state, mask: _mask, reloadDocument: _reloadDocument, unsafeRelative: _unsafeRelative, from: _from, _fromLocation, ...propsSafeToSpread } = options;
  {
    const safeInternal = isSafeInternal(to);
    if (typeof to === "string" && !safeInternal && to.indexOf(":") > -1) try {
      new URL(to);
      if (isDangerousProtocol(to, router2.protocolAllowlist)) {
        if (false) ;
        return {
          ...propsSafeToSpread,
          ref: innerRef,
          href: void 0,
          ...children && { children },
          ...target && { target },
          ...disabled && { disabled },
          ...style && { style },
          ...className && { className }
        };
      }
      return {
        ...propsSafeToSpread,
        ref: innerRef,
        href: to,
        ...children && { children },
        ...target && { target },
        ...disabled && { disabled },
        ...style && { style },
        ...className && { className }
      };
    } catch {
    }
    const next2 = router2.buildLocation({
      ...options,
      from: options.from
    });
    const hrefOption2 = getHrefOption(next2.maskedLocation ? next2.maskedLocation.publicHref : next2.publicHref, next2.maskedLocation ? next2.maskedLocation.external : next2.external, router2.history, disabled);
    const externalLink2 = (() => {
      if (hrefOption2?.external) {
        if (isDangerousProtocol(hrefOption2.href, router2.protocolAllowlist)) {
          return;
        }
        return hrefOption2.href;
      }
      if (safeInternal) return void 0;
      if (typeof to === "string" && to.indexOf(":") > -1) try {
        new URL(to);
        if (isDangerousProtocol(to, router2.protocolAllowlist)) {
          if (false) ;
          return;
        }
        return to;
      } catch {
      }
    })();
    const isActive2 = (() => {
      if (externalLink2) return false;
      const currentLocation2 = router2.stores.location.get();
      const exact = activeOptions?.exact ?? false;
      if (exact) {
        if (!exactPathTest(currentLocation2.pathname, next2.pathname, router2.basepath)) return false;
      } else {
        const currentPathSplit = removeTrailingSlash(currentLocation2.pathname, router2.basepath);
        const nextPathSplit = removeTrailingSlash(next2.pathname, router2.basepath);
        if (!(currentPathSplit.startsWith(nextPathSplit) && (currentPathSplit.length === nextPathSplit.length || currentPathSplit[nextPathSplit.length] === "/"))) return false;
      }
      if (activeOptions?.includeSearch ?? true) {
        if (currentLocation2.search !== next2.search) {
          const currentSearchEmpty = !currentLocation2.search || typeof currentLocation2.search === "object" && Object.keys(currentLocation2.search).length === 0;
          const nextSearchEmpty = !next2.search || typeof next2.search === "object" && Object.keys(next2.search).length === 0;
          if (!(currentSearchEmpty && nextSearchEmpty)) {
            if (!deepEqual(currentLocation2.search, next2.search, {
              partial: !exact,
              ignoreUndefined: !activeOptions?.explicitUndefined
            })) return false;
          }
        }
      }
      if (activeOptions?.includeHash) return false;
      return true;
    })();
    if (externalLink2) return {
      ...propsSafeToSpread,
      ref: innerRef,
      href: externalLink2,
      ...children && { children },
      ...target && { target },
      ...disabled && { disabled },
      ...style && { style },
      ...className && { className }
    };
    const resolvedActiveProps2 = isActive2 ? functionalUpdate$1(activeProps, {}) ?? STATIC_ACTIVE_OBJECT : STATIC_EMPTY_OBJECT;
    const resolvedInactiveProps2 = isActive2 ? STATIC_EMPTY_OBJECT : functionalUpdate$1(inactiveProps, {}) ?? STATIC_EMPTY_OBJECT;
    const resolvedStyle2 = (() => {
      const baseStyle = style;
      const activeStyle = resolvedActiveProps2.style;
      const inactiveStyle = resolvedInactiveProps2.style;
      if (!baseStyle && !activeStyle && !inactiveStyle) return;
      if (baseStyle && !activeStyle && !inactiveStyle) return baseStyle;
      if (!baseStyle && activeStyle && !inactiveStyle) return activeStyle;
      if (!baseStyle && !activeStyle && inactiveStyle) return inactiveStyle;
      return {
        ...baseStyle,
        ...activeStyle,
        ...inactiveStyle
      };
    })();
    const resolvedClassName2 = (() => {
      const baseClassName = className;
      const activeClassName = resolvedActiveProps2.className;
      const inactiveClassName = resolvedInactiveProps2.className;
      if (!baseClassName && !activeClassName && !inactiveClassName) return "";
      let out = "";
      if (baseClassName) out = baseClassName;
      if (activeClassName) out = out ? `${out} ${activeClassName}` : activeClassName;
      if (inactiveClassName) out = out ? `${out} ${inactiveClassName}` : inactiveClassName;
      return out;
    })();
    return {
      ...propsSafeToSpread,
      ...resolvedActiveProps2,
      ...resolvedInactiveProps2,
      href: hrefOption2?.href,
      ref: innerRef,
      disabled: !!disabled,
      target,
      ...resolvedStyle2 && { style: resolvedStyle2 },
      ...resolvedClassName2 && { className: resolvedClassName2 },
      ...disabled && STATIC_DISABLED_PROPS,
      ...isActive2 && STATIC_ACTIVE_PROPS
    };
  }
}
var STATIC_EMPTY_OBJECT = {};
var STATIC_ACTIVE_OBJECT = { className: "active" };
var STATIC_DISABLED_PROPS = {
  role: "link",
  "aria-disabled": true
};
var STATIC_ACTIVE_PROPS = {
  "data-status": "active",
  "aria-current": "page"
};
function getHrefOption(publicHref, external, history, disabled) {
  if (disabled) return void 0;
  if (external) return {
    href: publicHref,
    external: true
  };
  return {
    href: history.createHref(publicHref) || "/",
    external: false
  };
}
function isSafeInternal(to) {
  if (typeof to !== "string") return false;
  const zero = to.charCodeAt(0);
  if (zero === 47) return to.charCodeAt(1) !== 47;
  return zero === 46;
}
var Link = reactExports.forwardRef((props, ref) => {
  const { _asChild, ...rest } = props;
  const { type: _type, ...linkProps } = useLinkProps(rest, ref);
  const children = typeof rest.children === "function" ? rest.children({ isActive: linkProps["data-status"] === "active" }) : rest.children;
  if (!_asChild) {
    const { disabled: _, ...rest2 } = linkProps;
    return reactExports.createElement("a", rest2, children);
  }
  return reactExports.createElement(_asChild, linkProps, children);
});
var Route$g = class Route extends BaseRoute {
  /**
  * @deprecated Use the `createRoute` function instead.
  */
  constructor(options) {
    super(options);
    this.useMatch = (opts) => {
      return useMatch({
        select: opts?.select,
        from: this.id,
        structuralSharing: opts?.structuralSharing
      });
    };
    this.useRouteContext = (opts) => {
      return useRouteContext({
        ...opts,
        from: this.id
      });
    };
    this.useSearch = (opts) => {
      return useSearch({
        select: opts?.select,
        structuralSharing: opts?.structuralSharing,
        from: this.id
      });
    };
    this.useParams = (opts) => {
      return useParams({
        select: opts?.select,
        structuralSharing: opts?.structuralSharing,
        from: this.id
      });
    };
    this.useLoaderDeps = (opts) => {
      return useLoaderDeps({
        ...opts,
        from: this.id
      });
    };
    this.useLoaderData = (opts) => {
      return useLoaderData({
        ...opts,
        from: this.id
      });
    };
    this.useNavigate = () => {
      return useNavigate({ from: this.fullPath });
    };
    this.Link = ee.forwardRef((props, ref) => {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
        ref,
        from: this.fullPath,
        ...props
      });
    });
  }
};
function createRoute(options) {
  return new Route$g(options);
}
function createRootRouteWithContext() {
  return (options) => {
    return createRootRoute(options);
  };
}
var RootRoute = class extends BaseRootRoute {
  /**
  * @deprecated `RootRoute` is now an internal implementation detail. Use `createRootRoute()` instead.
  */
  constructor(options) {
    super(options);
    this.useMatch = (opts) => {
      return useMatch({
        select: opts?.select,
        from: this.id,
        structuralSharing: opts?.structuralSharing
      });
    };
    this.useRouteContext = (opts) => {
      return useRouteContext({
        ...opts,
        from: this.id
      });
    };
    this.useSearch = (opts) => {
      return useSearch({
        select: opts?.select,
        structuralSharing: opts?.structuralSharing,
        from: this.id
      });
    };
    this.useParams = (opts) => {
      return useParams({
        select: opts?.select,
        structuralSharing: opts?.structuralSharing,
        from: this.id
      });
    };
    this.useLoaderDeps = (opts) => {
      return useLoaderDeps({
        ...opts,
        from: this.id
      });
    };
    this.useLoaderData = (opts) => {
      return useLoaderData({
        ...opts,
        from: this.id
      });
    };
    this.useNavigate = () => {
      return useNavigate({ from: this.fullPath });
    };
    this.Link = ee.forwardRef((props, ref) => {
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, {
        ref,
        from: this.fullPath,
        ...props
      });
    });
  }
};
function createRootRoute(options) {
  return new RootRoute(options);
}
function createFileRoute(path) {
  return new FileRoute(path, { silent: true }).createRoute;
}
var FileRoute = class {
  constructor(path, _opts) {
    this.path = path;
    this.createRoute = (options) => {
      const route = createRoute(options);
      route.isRoot = false;
      return route;
    };
    this.silent = _opts?.silent;
  }
};
function lazyRouteComponent(importer, exportName) {
  let loadPromise;
  let comp;
  let error;
  let reload;
  const load = () => {
    if (!loadPromise) loadPromise = importer().then((res) => {
      loadPromise = void 0;
      comp = res[exportName ?? "default"];
    }).catch((err) => {
      error = err;
      if (isModuleNotFoundError(error)) {
        if (error instanceof Error && typeof window !== "undefined" && typeof sessionStorage !== "undefined") {
          const storageKey = `tanstack_router_reload:${error.message}`;
          if (!sessionStorage.getItem(storageKey)) {
            sessionStorage.setItem(storageKey, "1");
            reload = true;
          }
        }
      }
    });
    return loadPromise;
  };
  const lazyComp = function Lazy(props) {
    if (reload) {
      window.location.reload();
      throw new Promise(() => {
      });
    }
    if (error) throw error;
    if (!comp) if (reactUse) reactUse(load());
    else throw load();
    return reactExports.createElement(comp, props);
  };
  lazyComp.preload = load;
  return lazyComp;
}
var getStoreFactory = (opts) => {
  return {
    createMutableStore: createNonReactiveMutableStore,
    createReadonlyStore: createNonReactiveReadonlyStore,
    batch: (fn) => fn()
  };
};
var createRouter = (options) => {
  return new Router(options);
};
var Router = class extends RouterCore {
  constructor(options) {
    super(options, getStoreFactory);
  }
};
function useRouterState(opts) {
  const contextRouter = useRouter({ warn: opts?.router === void 0 });
  const router2 = opts?.router || contextRouter;
  {
    const state = router2.stores.__store.get();
    return opts?.select ? opts.select(state) : state;
  }
}
function Asset(asset) {
  const { attrs, children, nonce } = asset;
  switch (asset.tag) {
    case "title":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("title", {
        ...attrs,
        suppressHydrationWarning: true,
        children
      });
    case "meta":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("meta", {
        ...attrs,
        suppressHydrationWarning: true
      });
    case "link":
      return /* @__PURE__ */ jsxRuntimeExports.jsx("link", {
        ...attrs,
        precedence: attrs?.precedence ?? (attrs?.rel === "stylesheet" ? "default" : void 0),
        nonce,
        suppressHydrationWarning: true
      });
    case "style":
      if (asset.inlineCss && false) ;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("style", {
        ...attrs,
        dangerouslySetInnerHTML: { __html: children },
        nonce
      });
    case "script":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Script, {
        attrs,
        children
      });
    default:
      return null;
  }
}
function Script({ attrs, children }) {
  useRouter();
  useHydrated();
  const dataScript = typeof attrs?.type === "string" && attrs.type !== "" && attrs.type !== "text/javascript" && attrs.type !== "module";
  reactExports.useEffect(() => {
    if (dataScript) return;
    if (attrs?.src) {
      const normSrc = (() => {
        try {
          const base = document.baseURI || window.location.href;
          return new URL(attrs.src, base).href;
        } catch {
          return attrs.src;
        }
      })();
      if (Array.from(document.querySelectorAll("script[src]")).find((el) => el.src === normSrc)) return;
      const script = document.createElement("script");
      for (const [key, value] of Object.entries(attrs)) if (key !== "suppressHydrationWarning" && value !== void 0 && value !== false) script.setAttribute(key, typeof value === "boolean" ? "" : String(value));
      document.head.appendChild(script);
      return () => {
        if (script.parentNode) script.parentNode.removeChild(script);
      };
    }
    if (typeof children === "string") {
      const typeAttr = typeof attrs?.type === "string" ? attrs.type : "text/javascript";
      const nonceAttr = typeof attrs?.nonce === "string" ? attrs.nonce : void 0;
      if (Array.from(document.querySelectorAll("script:not([src])")).find((el) => {
        if (!(el instanceof HTMLScriptElement)) return false;
        const sType = el.getAttribute("type") ?? "text/javascript";
        const sNonce = el.getAttribute("nonce") ?? void 0;
        return el.textContent === children && sType === typeAttr && sNonce === nonceAttr;
      })) return;
      const script = document.createElement("script");
      script.textContent = children;
      if (attrs) {
        for (const [key, value] of Object.entries(attrs)) if (key !== "suppressHydrationWarning" && value !== void 0 && value !== false) script.setAttribute(key, typeof value === "boolean" ? "" : String(value));
      }
      document.head.appendChild(script);
      return () => {
        if (script.parentNode) script.parentNode.removeChild(script);
      };
    }
  }, [
    attrs,
    children,
    dataScript
  ]);
  {
    if (attrs?.src) return /* @__PURE__ */ jsxRuntimeExports.jsx("script", {
      ...attrs,
      suppressHydrationWarning: true
    });
    if (typeof children === "string") return /* @__PURE__ */ jsxRuntimeExports.jsx("script", {
      ...attrs,
      dangerouslySetInnerHTML: { __html: children },
      suppressHydrationWarning: true
    });
    return null;
  }
}
function buildTagsFromMatches(router2, nonce, matches, assetCrossOrigin) {
  const routeMeta = matches.map((match) => match.meta).filter(Boolean);
  const resultMeta = [];
  const metaByAttribute = {};
  let title;
  for (let i = routeMeta.length - 1; i >= 0; i--) {
    const metas = routeMeta[i];
    for (let j = metas.length - 1; j >= 0; j--) {
      const m = metas[j];
      if (!m) continue;
      if (m.title) {
        if (!title) title = {
          tag: "title",
          children: m.title
        };
      } else if ("script:ld+json" in m) try {
        const json = JSON.stringify(m["script:ld+json"]);
        resultMeta.push({
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: escapeHtml(json)
        });
      } catch {
      }
      else {
        const attribute = m.name ?? m.property;
        if (attribute) if (metaByAttribute[attribute]) continue;
        else metaByAttribute[attribute] = true;
        resultMeta.push({
          tag: "meta",
          attrs: {
            ...m,
            nonce
          }
        });
      }
    }
  }
  if (title) resultMeta.push(title);
  if (nonce) resultMeta.push({
    tag: "meta",
    attrs: {
      property: "csp-nonce",
      content: nonce
    }
  });
  resultMeta.reverse();
  const constructedLinks = matches.map((match) => match.links).filter(Boolean).flat(1).map((link) => ({
    tag: "link",
    attrs: {
      ...link,
      nonce
    }
  }));
  const manifest = router2.ssr?.manifest;
  const assetLinks = matches.map((match) => manifest?.routes[match.routeId]?.assets ?? []).filter(Boolean).flat(1).flatMap((asset) => {
    if (asset.tag === "link") {
      if (isInlinableStylesheet(manifest, asset)) return [];
      return [{
        tag: "link",
        attrs: {
          ...asset.attrs,
          crossOrigin: getAssetCrossOrigin(assetCrossOrigin, "stylesheet") ?? asset.attrs?.crossOrigin,
          suppressHydrationWarning: true,
          nonce
        }
      }];
    }
    if (asset.tag === "style") return [{
      tag: "style",
      attrs: {
        ...asset.attrs,
        nonce
      },
      children: asset.children,
      ...asset.inlineCss ? { inlineCss: true } : {}
    }];
    return [];
  });
  const preloadLinks = [];
  matches.map((match) => router2.looseRoutesById[match.routeId]).forEach((route) => router2.ssr?.manifest?.routes[route.id]?.preloads?.filter(Boolean).forEach((preload) => {
    const preloadLink = resolveManifestAssetLink(preload);
    preloadLinks.push({
      tag: "link",
      attrs: {
        rel: "modulepreload",
        href: preloadLink.href,
        crossOrigin: getAssetCrossOrigin(assetCrossOrigin, "modulepreload") ?? preloadLink.crossOrigin,
        nonce
      }
    });
  }));
  const styles = matches.map((match) => match.styles).flat(1).filter(Boolean).map(({ children, ...attrs }) => ({
    tag: "style",
    attrs: {
      ...attrs,
      nonce
    },
    children
  }));
  const headScripts = matches.map((match) => match.headScripts).flat(1).filter(Boolean).map(({ children, ...script }) => ({
    tag: "script",
    attrs: {
      ...script,
      nonce
    },
    children
  }));
  return uniqBy([
    ...resultMeta,
    ...preloadLinks,
    ...constructedLinks,
    ...assetLinks,
    ...styles,
    ...headScripts
  ], (d) => JSON.stringify(d));
}
var useTags = (assetCrossOrigin) => {
  const router2 = useRouter();
  const nonce = router2.options.ssr?.nonce;
  return buildTagsFromMatches(router2, nonce, router2.stores.matches.get(), assetCrossOrigin);
};
function uniqBy(arr, fn) {
  const seen = /* @__PURE__ */ new Set();
  return arr.filter((item) => {
    const key = fn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function HeadContent(props) {
  const tags = useTags(props.assetCrossOrigin);
  const nonce = useRouter().options.ssr?.nonce;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: tags.map((tag) => /* @__PURE__ */ reactExports.createElement(Asset, {
    ...tag,
    key: `tsr-meta-${JSON.stringify(tag)}`,
    nonce
  })) });
}
var Scripts = () => {
  const router2 = useRouter();
  const nonce = router2.options.ssr?.nonce;
  const getAssetScripts = (matches) => {
    const assetScripts = [];
    const manifest = router2.ssr?.manifest;
    if (!manifest) return [];
    matches.map((match) => router2.looseRoutesById[match.routeId]).forEach((route) => manifest.routes[route.id]?.assets?.filter((d) => d.tag === "script").forEach((asset) => {
      assetScripts.push({
        tag: "script",
        attrs: {
          ...asset.attrs,
          nonce
        },
        children: asset.children
      });
    }));
    return assetScripts;
  };
  const getScripts = (matches) => matches.map((match) => match.scripts).flat(1).filter(Boolean).map(({ children, ...script }) => ({
    tag: "script",
    attrs: {
      ...script,
      suppressHydrationWarning: true,
      nonce
    },
    children
  }));
  {
    const activeMatches = router2.stores.matches.get();
    const assetScripts = getAssetScripts(activeMatches);
    return renderScripts(router2, getScripts(activeMatches), assetScripts);
  }
};
function renderScripts(router2, scripts, assetScripts) {
  let serverBufferedScript = void 0;
  if (router2.serverSsr) serverBufferedScript = router2.serverSsr.takeBufferedScripts();
  const allScripts = [...scripts, ...assetScripts];
  if (serverBufferedScript) allScripts.unshift(serverBufferedScript);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: allScripts.map((asset, i) => /* @__PURE__ */ reactExports.createElement(Asset, {
    ...asset,
    key: `tsr-scripts-${asset.tag}-${i}`
  })) });
}
var Subscribable = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set();
    this.subscribe = this.subscribe.bind(this);
  }
  subscribe(listener) {
    this.listeners.add(listener);
    this.onSubscribe();
    return () => {
      this.listeners.delete(listener);
      this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {
  }
  onUnsubscribe() {
  }
};
var FocusManager = class extends Subscribable {
  #focused;
  #cleanup;
  #setup;
  constructor() {
    super();
    this.#setup = (onFocus) => {
      if (typeof window !== "undefined" && window.addEventListener) {
        const listener = () => onFocus();
        window.addEventListener("visibilitychange", listener, false);
        return () => {
          window.removeEventListener("visibilitychange", listener);
        };
      }
      return;
    };
  }
  onSubscribe() {
    if (!this.#cleanup) {
      this.setEventListener(this.#setup);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#cleanup?.();
      this.#cleanup = void 0;
    }
  }
  setEventListener(setup) {
    this.#setup = setup;
    this.#cleanup?.();
    this.#cleanup = setup((focused) => {
      if (typeof focused === "boolean") {
        this.setFocused(focused);
      } else {
        this.onFocus();
      }
    });
  }
  setFocused(focused) {
    const changed = this.#focused !== focused;
    if (changed) {
      this.#focused = focused;
      this.onFocus();
    }
  }
  onFocus() {
    const isFocused = this.isFocused();
    this.listeners.forEach((listener) => {
      listener(isFocused);
    });
  }
  isFocused() {
    if (typeof this.#focused === "boolean") {
      return this.#focused;
    }
    return globalThis.document?.visibilityState !== "hidden";
  }
};
var focusManager = new FocusManager();
var defaultTimeoutProvider = {
  // We need the wrapper function syntax below instead of direct references to
  // global setTimeout etc.
  //
  // BAD: `setTimeout: setTimeout`
  // GOOD: `setTimeout: (cb, delay) => setTimeout(cb, delay)`
  //
  // If we use direct references here, then anything that wants to spy on or
  // replace the global setTimeout (like tests) won't work since we'll already
  // have a hard reference to the original implementation at the time when this
  // file was imported.
  setTimeout: (callback, delay) => setTimeout(callback, delay),
  clearTimeout: (timeoutId) => clearTimeout(timeoutId),
  setInterval: (callback, delay) => setInterval(callback, delay),
  clearInterval: (intervalId) => clearInterval(intervalId)
};
var TimeoutManager = class {
  // We cannot have TimeoutManager<T> as we must instantiate it with a concrete
  // type at app boot; and if we leave that type, then any new timer provider
  // would need to support the default provider's concrete timer ID, which is
  // infeasible across environments.
  //
  // We settle for type safety for the TimeoutProvider type, and accept that
  // this class is unsafe internally to allow for extension.
  #provider = defaultTimeoutProvider;
  #providerCalled = false;
  setTimeoutProvider(provider) {
    this.#provider = provider;
  }
  setTimeout(callback, delay) {
    return this.#provider.setTimeout(callback, delay);
  }
  clearTimeout(timeoutId) {
    this.#provider.clearTimeout(timeoutId);
  }
  setInterval(callback, delay) {
    return this.#provider.setInterval(callback, delay);
  }
  clearInterval(intervalId) {
    this.#provider.clearInterval(intervalId);
  }
};
var timeoutManager = new TimeoutManager();
function systemSetTimeoutZero(callback) {
  setTimeout(callback, 0);
}
var isServer = typeof window === "undefined" || "Deno" in globalThis;
function noop() {
}
function functionalUpdate(updater, input) {
  return typeof updater === "function" ? updater(input) : updater;
}
function isValidTimeout(value) {
  return typeof value === "number" && value >= 0 && value !== Infinity;
}
function timeUntilStale(updatedAt, staleTime) {
  return Math.max(updatedAt + (staleTime || 0) - Date.now(), 0);
}
function resolveStaleTime(staleTime, query) {
  return typeof staleTime === "function" ? staleTime(query) : staleTime;
}
function resolveQueryBoolean(option, query) {
  return typeof option === "function" ? option(query) : option;
}
function matchQuery(filters, query) {
  const {
    type = "all",
    exact,
    fetchStatus,
    predicate,
    queryKey,
    stale
  } = filters;
  if (queryKey) {
    if (exact) {
      if (query.queryHash !== hashQueryKeyByOptions(queryKey, query.options)) {
        return false;
      }
    } else if (!partialMatchKey(query.queryKey, queryKey)) {
      return false;
    }
  }
  if (type !== "all") {
    const isActive = query.isActive();
    if (type === "active" && !isActive) {
      return false;
    }
    if (type === "inactive" && isActive) {
      return false;
    }
  }
  if (typeof stale === "boolean" && query.isStale() !== stale) {
    return false;
  }
  if (fetchStatus && fetchStatus !== query.state.fetchStatus) {
    return false;
  }
  if (predicate && !predicate(query)) {
    return false;
  }
  return true;
}
function matchMutation(filters, mutation) {
  const { exact, status, predicate, mutationKey } = filters;
  if (mutationKey) {
    if (!mutation.options.mutationKey) {
      return false;
    }
    if (exact) {
      if (hashKey(mutation.options.mutationKey) !== hashKey(mutationKey)) {
        return false;
      }
    } else if (!partialMatchKey(mutation.options.mutationKey, mutationKey)) {
      return false;
    }
  }
  if (status && mutation.state.status !== status) {
    return false;
  }
  if (predicate && !predicate(mutation)) {
    return false;
  }
  return true;
}
function hashQueryKeyByOptions(queryKey, options) {
  const hashFn = options?.queryKeyHashFn || hashKey;
  return hashFn(queryKey);
}
function hashKey(queryKey) {
  return JSON.stringify(
    queryKey,
    (_, val) => isPlainObject(val) ? Object.keys(val).sort().reduce((result, key) => {
      result[key] = val[key];
      return result;
    }, {}) : val
  );
}
function partialMatchKey(a, b) {
  if (a === b) {
    return true;
  }
  if (typeof a !== typeof b) {
    return false;
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    return Object.keys(b).every((key) => partialMatchKey(a[key], b[key]));
  }
  return false;
}
var hasOwn = Object.prototype.hasOwnProperty;
function replaceEqualDeep(a, b, depth = 0) {
  if (a === b) {
    return a;
  }
  if (depth > 500) return b;
  const array = isPlainArray(a) && isPlainArray(b);
  if (!array && !(isPlainObject(a) && isPlainObject(b))) return b;
  const aItems = array ? a : Object.keys(a);
  const aSize = aItems.length;
  const bItems = array ? b : Object.keys(b);
  const bSize = bItems.length;
  const copy = array ? new Array(bSize) : {};
  let equalItems = 0;
  for (let i = 0; i < bSize; i++) {
    const key = array ? i : bItems[i];
    const aItem = a[key];
    const bItem = b[key];
    if (aItem === bItem) {
      copy[key] = aItem;
      if (array ? i < aSize : hasOwn.call(a, key)) equalItems++;
      continue;
    }
    if (aItem === null || bItem === null || typeof aItem !== "object" || typeof bItem !== "object") {
      copy[key] = bItem;
      continue;
    }
    const v = replaceEqualDeep(aItem, bItem, depth + 1);
    copy[key] = v;
    if (v === aItem) equalItems++;
  }
  return aSize === bSize && equalItems === aSize ? a : copy;
}
function isPlainArray(value) {
  return Array.isArray(value) && value.length === Object.keys(value).length;
}
function isPlainObject(o) {
  if (!hasObjectPrototype(o)) {
    return false;
  }
  const ctor = o.constructor;
  if (ctor === void 0) {
    return true;
  }
  const prot = ctor.prototype;
  if (!hasObjectPrototype(prot)) {
    return false;
  }
  if (!prot.hasOwnProperty("isPrototypeOf")) {
    return false;
  }
  if (Object.getPrototypeOf(o) !== Object.prototype) {
    return false;
  }
  return true;
}
function hasObjectPrototype(o) {
  return Object.prototype.toString.call(o) === "[object Object]";
}
function sleep(timeout) {
  return new Promise((resolve) => {
    timeoutManager.setTimeout(resolve, timeout);
  });
}
function replaceData(prevData, data, options) {
  if (typeof options.structuralSharing === "function") {
    return options.structuralSharing(prevData, data);
  } else if (options.structuralSharing !== false) {
    return replaceEqualDeep(prevData, data);
  }
  return data;
}
function addToEnd(items2, item, max = 0) {
  const newItems = [...items2, item];
  return max && newItems.length > max ? newItems.slice(1) : newItems;
}
function addToStart(items2, item, max = 0) {
  const newItems = [item, ...items2];
  return max && newItems.length > max ? newItems.slice(0, -1) : newItems;
}
var skipToken = /* @__PURE__ */ Symbol();
function ensureQueryFn(options, fetchOptions) {
  if (!options.queryFn && fetchOptions?.initialPromise) {
    return () => fetchOptions.initialPromise;
  }
  if (!options.queryFn || options.queryFn === skipToken) {
    return () => Promise.reject(new Error(`Missing queryFn: '${options.queryHash}'`));
  }
  return options.queryFn;
}
function addConsumeAwareSignal(object, getSignal, onCancelled) {
  let consumed = false;
  let signal;
  Object.defineProperty(object, "signal", {
    enumerable: true,
    get: () => {
      signal ??= getSignal();
      if (consumed) {
        return signal;
      }
      consumed = true;
      if (signal.aborted) {
        onCancelled();
      } else {
        signal.addEventListener("abort", onCancelled, { once: true });
      }
      return signal;
    }
  });
  return object;
}
var environmentManager = /* @__PURE__ */ (() => {
  let isServerFn = () => isServer;
  return {
    /**
     * Returns whether the current runtime should be treated as a server environment.
     */
    isServer() {
      return isServerFn();
    },
    /**
     * Overrides the server check globally.
     */
    setIsServer(isServerValue) {
      isServerFn = isServerValue;
    }
  };
})();
function pendingThenable() {
  let resolve;
  let reject;
  const thenable = new Promise((_resolve, _reject) => {
    resolve = _resolve;
    reject = _reject;
  });
  thenable.status = "pending";
  thenable.catch(() => {
  });
  function finalize(data) {
    Object.assign(thenable, data);
    delete thenable.resolve;
    delete thenable.reject;
  }
  thenable.resolve = (value) => {
    finalize({
      status: "fulfilled",
      value
    });
    resolve(value);
  };
  thenable.reject = (reason) => {
    finalize({
      status: "rejected",
      reason
    });
    reject(reason);
  };
  return thenable;
}
var defaultScheduler = systemSetTimeoutZero;
function createNotifyManager() {
  let queue = [];
  let transactions = 0;
  let notifyFn = (callback) => {
    callback();
  };
  let batchNotifyFn = (callback) => {
    callback();
  };
  let scheduleFn = defaultScheduler;
  const schedule = (callback) => {
    if (transactions) {
      queue.push(callback);
    } else {
      scheduleFn(() => {
        notifyFn(callback);
      });
    }
  };
  const flush = () => {
    const originalQueue = queue;
    queue = [];
    if (originalQueue.length) {
      scheduleFn(() => {
        batchNotifyFn(() => {
          originalQueue.forEach((callback) => {
            notifyFn(callback);
          });
        });
      });
    }
  };
  return {
    batch: (callback) => {
      let result;
      transactions++;
      try {
        result = callback();
      } finally {
        transactions--;
        if (!transactions) {
          flush();
        }
      }
      return result;
    },
    /**
     * All calls to the wrapped function will be batched.
     */
    batchCalls: (callback) => {
      return (...args) => {
        schedule(() => {
          callback(...args);
        });
      };
    },
    schedule,
    /**
     * Use this method to set a custom notify function.
     * This can be used to for example wrap notifications with `React.act` while running tests.
     */
    setNotifyFunction: (fn) => {
      notifyFn = fn;
    },
    /**
     * Use this method to set a custom function to batch notifications together into a single tick.
     * By default React Query will use the batch function provided by ReactDOM or React Native.
     */
    setBatchNotifyFunction: (fn) => {
      batchNotifyFn = fn;
    },
    setScheduler: (fn) => {
      scheduleFn = fn;
    }
  };
}
var notifyManager = createNotifyManager();
var OnlineManager = class extends Subscribable {
  #online = true;
  #cleanup;
  #setup;
  constructor() {
    super();
    this.#setup = (onOnline) => {
      if (typeof window !== "undefined" && window.addEventListener) {
        const onlineListener = () => onOnline(true);
        const offlineListener = () => onOnline(false);
        window.addEventListener("online", onlineListener, false);
        window.addEventListener("offline", offlineListener, false);
        return () => {
          window.removeEventListener("online", onlineListener);
          window.removeEventListener("offline", offlineListener);
        };
      }
      return;
    };
  }
  onSubscribe() {
    if (!this.#cleanup) {
      this.setEventListener(this.#setup);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#cleanup?.();
      this.#cleanup = void 0;
    }
  }
  setEventListener(setup) {
    this.#setup = setup;
    this.#cleanup?.();
    this.#cleanup = setup(this.setOnline.bind(this));
  }
  setOnline(online) {
    const changed = this.#online !== online;
    if (changed) {
      this.#online = online;
      this.listeners.forEach((listener) => {
        listener(online);
      });
    }
  }
  isOnline() {
    return this.#online;
  }
};
var onlineManager = new OnlineManager();
function defaultRetryDelay(failureCount) {
  return Math.min(1e3 * 2 ** failureCount, 3e4);
}
function canFetch(networkMode) {
  return (networkMode ?? "online") === "online" ? onlineManager.isOnline() : true;
}
var CancelledError = class extends Error {
  constructor(options) {
    super("CancelledError");
    this.revert = options?.revert;
    this.silent = options?.silent;
  }
};
function createRetryer(config) {
  let isRetryCancelled = false;
  let failureCount = 0;
  let continueFn;
  const thenable = pendingThenable();
  const isResolved = () => thenable.status !== "pending";
  const cancel = (cancelOptions) => {
    if (!isResolved()) {
      const error = new CancelledError(cancelOptions);
      reject(error);
      config.onCancel?.(error);
    }
  };
  const cancelRetry = () => {
    isRetryCancelled = true;
  };
  const continueRetry = () => {
    isRetryCancelled = false;
  };
  const canContinue = () => focusManager.isFocused() && (config.networkMode === "always" || onlineManager.isOnline()) && config.canRun();
  const canStart = () => canFetch(config.networkMode) && config.canRun();
  const resolve = (value) => {
    if (!isResolved()) {
      continueFn?.();
      thenable.resolve(value);
    }
  };
  const reject = (value) => {
    if (!isResolved()) {
      continueFn?.();
      thenable.reject(value);
    }
  };
  const pause = () => {
    return new Promise((continueResolve) => {
      continueFn = (value) => {
        if (isResolved() || canContinue()) {
          continueResolve(value);
        }
      };
      config.onPause?.();
    }).then(() => {
      continueFn = void 0;
      if (!isResolved()) {
        config.onContinue?.();
      }
    });
  };
  const run = () => {
    if (isResolved()) {
      return;
    }
    let promiseOrValue;
    const initialPromise = failureCount === 0 ? config.initialPromise : void 0;
    try {
      promiseOrValue = initialPromise ?? config.fn();
    } catch (error) {
      promiseOrValue = Promise.reject(error);
    }
    Promise.resolve(promiseOrValue).then(resolve).catch((error) => {
      if (isResolved()) {
        return;
      }
      const retry = config.retry ?? (environmentManager.isServer() ? 0 : 3);
      const retryDelay = config.retryDelay ?? defaultRetryDelay;
      const delay = typeof retryDelay === "function" ? retryDelay(failureCount, error) : retryDelay;
      const shouldRetry = retry === true || typeof retry === "number" && failureCount < retry || typeof retry === "function" && retry(failureCount, error);
      if (isRetryCancelled || !shouldRetry) {
        reject(error);
        return;
      }
      failureCount++;
      config.onFail?.(failureCount, error);
      sleep(delay).then(() => {
        return canContinue() ? void 0 : pause();
      }).then(() => {
        if (isRetryCancelled) {
          reject(error);
        } else {
          run();
        }
      });
    });
  };
  return {
    promise: thenable,
    status: () => thenable.status,
    cancel,
    continue: () => {
      continueFn?.();
      return thenable;
    },
    cancelRetry,
    continueRetry,
    canStart,
    start: () => {
      if (canStart()) {
        run();
      } else {
        pause().then(run);
      }
      return thenable;
    }
  };
}
var Removable = class {
  #gcTimeout;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout();
    if (isValidTimeout(this.gcTime)) {
      this.#gcTimeout = timeoutManager.setTimeout(() => {
        this.optionalRemove();
      }, this.gcTime);
    }
  }
  updateGcTime(newGcTime) {
    this.gcTime = Math.max(
      this.gcTime || 0,
      newGcTime ?? (environmentManager.isServer() ? Infinity : 5 * 60 * 1e3)
    );
  }
  clearGcTimeout() {
    if (this.#gcTimeout !== void 0) {
      timeoutManager.clearTimeout(this.#gcTimeout);
      this.#gcTimeout = void 0;
    }
  }
};
var Query = class extends Removable {
  #initialState;
  #revertState;
  #cache;
  #client;
  #retryer;
  #defaultOptions;
  #abortSignalConsumed;
  constructor(config) {
    super();
    this.#abortSignalConsumed = false;
    this.#defaultOptions = config.defaultOptions;
    this.setOptions(config.options);
    this.observers = [];
    this.#client = config.client;
    this.#cache = this.#client.getQueryCache();
    this.queryKey = config.queryKey;
    this.queryHash = config.queryHash;
    this.#initialState = getDefaultState$1(this.options);
    this.state = config.state ?? this.#initialState;
    this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  get promise() {
    return this.#retryer?.promise;
  }
  setOptions(options) {
    this.options = { ...this.#defaultOptions, ...options };
    this.updateGcTime(this.options.gcTime);
    if (this.state && this.state.data === void 0) {
      const defaultState = getDefaultState$1(this.options);
      if (defaultState.data !== void 0) {
        this.setState(
          successState(defaultState.data, defaultState.dataUpdatedAt)
        );
        this.#initialState = defaultState;
      }
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === "idle") {
      this.#cache.remove(this);
    }
  }
  setData(newData, options) {
    const data = replaceData(this.state.data, newData, this.options);
    this.#dispatch({
      data,
      type: "success",
      dataUpdatedAt: options?.updatedAt,
      manual: options?.manual
    });
    return data;
  }
  setState(state, setStateOptions) {
    this.#dispatch({ type: "setState", state, setStateOptions });
  }
  cancel(options) {
    const promise = this.#retryer?.promise;
    this.#retryer?.cancel(options);
    return promise ? promise.then(noop).catch(noop) : Promise.resolve();
  }
  destroy() {
    super.destroy();
    this.cancel({ silent: true });
  }
  get resetState() {
    return this.#initialState;
  }
  reset() {
    this.destroy();
    this.setState(this.resetState);
  }
  isActive() {
    return this.observers.some(
      (observer) => resolveQueryBoolean(observer.options.enabled, this) !== false
    );
  }
  isDisabled() {
    if (this.getObserversCount() > 0) {
      return !this.isActive();
    }
    return this.options.queryFn === skipToken || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    if (this.getObserversCount() > 0) {
      return this.observers.some(
        (observer) => resolveStaleTime(observer.options.staleTime, this) === "static"
      );
    }
    return false;
  }
  isStale() {
    if (this.getObserversCount() > 0) {
      return this.observers.some(
        (observer) => observer.getCurrentResult().isStale
      );
    }
    return this.state.data === void 0 || this.state.isInvalidated;
  }
  isStaleByTime(staleTime = 0) {
    if (this.state.data === void 0) {
      return true;
    }
    if (staleTime === "static") {
      return false;
    }
    if (this.state.isInvalidated) {
      return true;
    }
    return !timeUntilStale(this.state.dataUpdatedAt, staleTime);
  }
  onFocus() {
    const observer = this.observers.find((x) => x.shouldFetchOnWindowFocus());
    observer?.refetch({ cancelRefetch: false });
    this.#retryer?.continue();
  }
  onOnline() {
    const observer = this.observers.find((x) => x.shouldFetchOnReconnect());
    observer?.refetch({ cancelRefetch: false });
    this.#retryer?.continue();
  }
  addObserver(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
      this.clearGcTimeout();
      this.#cache.notify({ type: "observerAdded", query: this, observer });
    }
  }
  removeObserver(observer) {
    if (this.observers.includes(observer)) {
      this.observers = this.observers.filter((x) => x !== observer);
      if (!this.observers.length) {
        if (this.#retryer) {
          if (this.#abortSignalConsumed || this.#isInitialPausedFetch()) {
            this.#retryer.cancel({ revert: true });
          } else {
            this.#retryer.cancelRetry();
          }
        }
        this.scheduleGc();
      }
      this.#cache.notify({ type: "observerRemoved", query: this, observer });
    }
  }
  getObserversCount() {
    return this.observers.length;
  }
  #isInitialPausedFetch() {
    return this.state.fetchStatus === "paused" && this.state.status === "pending";
  }
  invalidate() {
    if (!this.state.isInvalidated) {
      this.#dispatch({ type: "invalidate" });
    }
  }
  async fetch(options, fetchOptions) {
    if (this.state.fetchStatus !== "idle" && // If the promise in the retryer is already rejected, we have to definitely
    // re-start the fetch; there is a chance that the query is still in a
    // pending state when that happens
    this.#retryer?.status() !== "rejected") {
      if (this.state.data !== void 0 && fetchOptions?.cancelRefetch) {
        this.cancel({ silent: true });
      } else if (this.#retryer) {
        this.#retryer.continueRetry();
        return this.#retryer.promise;
      }
    }
    if (options) {
      this.setOptions(options);
    }
    if (!this.options.queryFn) {
      const observer = this.observers.find((x) => x.options.queryFn);
      if (observer) {
        this.setOptions(observer.options);
      }
    }
    const abortController = new AbortController();
    const addSignalProperty = (object) => {
      Object.defineProperty(object, "signal", {
        enumerable: true,
        get: () => {
          this.#abortSignalConsumed = true;
          return abortController.signal;
        }
      });
    };
    const fetchFn = () => {
      const queryFn = ensureQueryFn(this.options, fetchOptions);
      const createQueryFnContext = () => {
        const queryFnContext2 = {
          client: this.#client,
          queryKey: this.queryKey,
          meta: this.meta
        };
        addSignalProperty(queryFnContext2);
        return queryFnContext2;
      };
      const queryFnContext = createQueryFnContext();
      this.#abortSignalConsumed = false;
      if (this.options.persister) {
        return this.options.persister(
          queryFn,
          queryFnContext,
          this
        );
      }
      return queryFn(queryFnContext);
    };
    const createFetchContext = () => {
      const context2 = {
        fetchOptions,
        options: this.options,
        queryKey: this.queryKey,
        client: this.#client,
        state: this.state,
        fetchFn
      };
      addSignalProperty(context2);
      return context2;
    };
    const context = createFetchContext();
    this.options.behavior?.onFetch(context, this);
    this.#revertState = this.state;
    if (this.state.fetchStatus === "idle" || this.state.fetchMeta !== context.fetchOptions?.meta) {
      this.#dispatch({ type: "fetch", meta: context.fetchOptions?.meta });
    }
    this.#retryer = createRetryer({
      initialPromise: fetchOptions?.initialPromise,
      fn: context.fetchFn,
      onCancel: (error) => {
        if (error instanceof CancelledError && error.revert) {
          this.setState({
            ...this.#revertState,
            fetchStatus: "idle"
          });
        }
        abortController.abort();
      },
      onFail: (failureCount, error) => {
        this.#dispatch({ type: "failed", failureCount, error });
      },
      onPause: () => {
        this.#dispatch({ type: "pause" });
      },
      onContinue: () => {
        this.#dispatch({ type: "continue" });
      },
      retry: context.options.retry,
      retryDelay: context.options.retryDelay,
      networkMode: context.options.networkMode,
      canRun: () => true
    });
    try {
      const data = await this.#retryer.start();
      if (data === void 0) {
        if (false) ;
        throw new Error(`${this.queryHash} data is undefined`);
      }
      this.setData(data);
      this.#cache.config.onSuccess?.(data, this);
      this.#cache.config.onSettled?.(
        data,
        this.state.error,
        this
      );
      return data;
    } catch (error) {
      if (error instanceof CancelledError) {
        if (error.silent) {
          return this.#retryer.promise;
        } else if (error.revert) {
          if (this.state.data === void 0) {
            throw error;
          }
          return this.state.data;
        }
      }
      this.#dispatch({
        type: "error",
        error
      });
      this.#cache.config.onError?.(
        error,
        this
      );
      this.#cache.config.onSettled?.(
        this.state.data,
        error,
        this
      );
      throw error;
    } finally {
      this.scheduleGc();
    }
  }
  #dispatch(action) {
    const reducer = (state) => {
      switch (action.type) {
        case "failed":
          return {
            ...state,
            fetchFailureCount: action.failureCount,
            fetchFailureReason: action.error
          };
        case "pause":
          return {
            ...state,
            fetchStatus: "paused"
          };
        case "continue":
          return {
            ...state,
            fetchStatus: "fetching"
          };
        case "fetch":
          return {
            ...state,
            ...fetchState(state.data, this.options),
            fetchMeta: action.meta ?? null
          };
        case "success":
          const newState = {
            ...state,
            ...successState(action.data, action.dataUpdatedAt),
            dataUpdateCount: state.dataUpdateCount + 1,
            ...!action.manual && {
              fetchStatus: "idle",
              fetchFailureCount: 0,
              fetchFailureReason: null
            }
          };
          this.#revertState = action.manual ? newState : void 0;
          return newState;
        case "error":
          const error = action.error;
          return {
            ...state,
            error,
            errorUpdateCount: state.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: state.fetchFailureCount + 1,
            fetchFailureReason: error,
            fetchStatus: "idle",
            status: "error",
            // flag existing data as invalidated if we get a background error
            // note that "no data" always means stale so we can set unconditionally here
            isInvalidated: true
          };
        case "invalidate":
          return {
            ...state,
            isInvalidated: true
          };
        case "setState":
          return {
            ...state,
            ...action.state
          };
      }
    };
    this.state = reducer(this.state);
    notifyManager.batch(() => {
      this.observers.forEach((observer) => {
        observer.onQueryUpdate();
      });
      this.#cache.notify({ query: this, type: "updated", action });
    });
  }
};
function fetchState(data, options) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: canFetch(options.networkMode) ? "fetching" : "paused",
    ...data === void 0 && {
      error: null,
      status: "pending"
    }
  };
}
function successState(data, dataUpdatedAt) {
  return {
    data,
    dataUpdatedAt: dataUpdatedAt ?? Date.now(),
    error: null,
    isInvalidated: false,
    status: "success"
  };
}
function getDefaultState$1(options) {
  const data = typeof options.initialData === "function" ? options.initialData() : options.initialData;
  const hasData = data !== void 0;
  const initialDataUpdatedAt = hasData ? typeof options.initialDataUpdatedAt === "function" ? options.initialDataUpdatedAt() : options.initialDataUpdatedAt : 0;
  return {
    data,
    dataUpdateCount: 0,
    dataUpdatedAt: hasData ? initialDataUpdatedAt ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: false,
    status: hasData ? "success" : "pending",
    fetchStatus: "idle"
  };
}
function infiniteQueryBehavior(pages) {
  return {
    onFetch: (context, query) => {
      const options = context.options;
      const direction = context.fetchOptions?.meta?.fetchMore?.direction;
      const oldPages = context.state.data?.pages || [];
      const oldPageParams = context.state.data?.pageParams || [];
      let result = { pages: [], pageParams: [] };
      let currentPage = 0;
      const fetchFn = async () => {
        let cancelled = false;
        const addSignalProperty = (object) => {
          addConsumeAwareSignal(
            object,
            () => context.signal,
            () => cancelled = true
          );
        };
        const queryFn = ensureQueryFn(context.options, context.fetchOptions);
        const fetchPage = async (data, param, previous) => {
          if (cancelled) {
            return Promise.reject();
          }
          if (param == null && data.pages.length) {
            return Promise.resolve(data);
          }
          const createQueryFnContext = () => {
            const queryFnContext2 = {
              client: context.client,
              queryKey: context.queryKey,
              pageParam: param,
              direction: previous ? "backward" : "forward",
              meta: context.options.meta
            };
            addSignalProperty(queryFnContext2);
            return queryFnContext2;
          };
          const queryFnContext = createQueryFnContext();
          const page = await queryFn(queryFnContext);
          const { maxPages } = context.options;
          const addTo = previous ? addToStart : addToEnd;
          return {
            pages: addTo(data.pages, page, maxPages),
            pageParams: addTo(data.pageParams, param, maxPages)
          };
        };
        if (direction && oldPages.length) {
          const previous = direction === "backward";
          const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
          const oldData = {
            pages: oldPages,
            pageParams: oldPageParams
          };
          const param = pageParamFn(options, oldData);
          result = await fetchPage(oldData, param, previous);
        } else {
          const remainingPages = pages ?? oldPages.length;
          do {
            const param = currentPage === 0 ? oldPageParams[0] ?? options.initialPageParam : getNextPageParam(options, result);
            if (currentPage > 0 && param == null) {
              break;
            }
            result = await fetchPage(result, param);
            currentPage++;
          } while (currentPage < remainingPages);
        }
        return result;
      };
      if (context.options.persister) {
        context.fetchFn = () => {
          return context.options.persister?.(
            fetchFn,
            {
              client: context.client,
              queryKey: context.queryKey,
              meta: context.options.meta,
              signal: context.signal
            },
            query
          );
        };
      } else {
        context.fetchFn = fetchFn;
      }
    }
  };
}
function getNextPageParam(options, { pages, pageParams }) {
  const lastIndex = pages.length - 1;
  return pages.length > 0 ? options.getNextPageParam(
    pages[lastIndex],
    pages,
    pageParams[lastIndex],
    pageParams
  ) : void 0;
}
function getPreviousPageParam(options, { pages, pageParams }) {
  return pages.length > 0 ? options.getPreviousPageParam?.(pages[0], pages, pageParams[0], pageParams) : void 0;
}
var Mutation = class extends Removable {
  #client;
  #observers;
  #mutationCache;
  #retryer;
  constructor(config) {
    super();
    this.#client = config.client;
    this.mutationId = config.mutationId;
    this.#mutationCache = config.mutationCache;
    this.#observers = [];
    this.state = config.state || getDefaultState();
    this.setOptions(config.options);
    this.scheduleGc();
  }
  setOptions(options) {
    this.options = options;
    this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(observer) {
    if (!this.#observers.includes(observer)) {
      this.#observers.push(observer);
      this.clearGcTimeout();
      this.#mutationCache.notify({
        type: "observerAdded",
        mutation: this,
        observer
      });
    }
  }
  removeObserver(observer) {
    this.#observers = this.#observers.filter((x) => x !== observer);
    this.scheduleGc();
    this.#mutationCache.notify({
      type: "observerRemoved",
      mutation: this,
      observer
    });
  }
  optionalRemove() {
    if (!this.#observers.length) {
      if (this.state.status === "pending") {
        this.scheduleGc();
      } else {
        this.#mutationCache.remove(this);
      }
    }
  }
  continue() {
    return this.#retryer?.continue() ?? // continuing a mutation assumes that variables are set, mutation must have been dehydrated before
    this.execute(this.state.variables);
  }
  async execute(variables) {
    const onContinue = () => {
      this.#dispatch({ type: "continue" });
    };
    const mutationFnContext = {
      client: this.#client,
      meta: this.options.meta,
      mutationKey: this.options.mutationKey
    };
    this.#retryer = createRetryer({
      fn: () => {
        if (!this.options.mutationFn) {
          return Promise.reject(new Error("No mutationFn found"));
        }
        return this.options.mutationFn(variables, mutationFnContext);
      },
      onFail: (failureCount, error) => {
        this.#dispatch({ type: "failed", failureCount, error });
      },
      onPause: () => {
        this.#dispatch({ type: "pause" });
      },
      onContinue,
      retry: this.options.retry ?? 0,
      retryDelay: this.options.retryDelay,
      networkMode: this.options.networkMode,
      canRun: () => this.#mutationCache.canRun(this)
    });
    const restored = this.state.status === "pending";
    const isPaused = !this.#retryer.canStart();
    try {
      if (restored) {
        onContinue();
      } else {
        this.#dispatch({ type: "pending", variables, isPaused });
        if (this.#mutationCache.config.onMutate) {
          await this.#mutationCache.config.onMutate(
            variables,
            this,
            mutationFnContext
          );
        }
        const context = await this.options.onMutate?.(
          variables,
          mutationFnContext
        );
        if (context !== this.state.context) {
          this.#dispatch({
            type: "pending",
            context,
            variables,
            isPaused
          });
        }
      }
      const data = await this.#retryer.start();
      await this.#mutationCache.config.onSuccess?.(
        data,
        variables,
        this.state.context,
        this,
        mutationFnContext
      );
      await this.options.onSuccess?.(
        data,
        variables,
        this.state.context,
        mutationFnContext
      );
      await this.#mutationCache.config.onSettled?.(
        data,
        null,
        this.state.variables,
        this.state.context,
        this,
        mutationFnContext
      );
      await this.options.onSettled?.(
        data,
        null,
        variables,
        this.state.context,
        mutationFnContext
      );
      this.#dispatch({ type: "success", data });
      return data;
    } catch (error) {
      try {
        await this.#mutationCache.config.onError?.(
          error,
          variables,
          this.state.context,
          this,
          mutationFnContext
        );
      } catch (e) {
        void Promise.reject(e);
      }
      try {
        await this.options.onError?.(
          error,
          variables,
          this.state.context,
          mutationFnContext
        );
      } catch (e) {
        void Promise.reject(e);
      }
      try {
        await this.#mutationCache.config.onSettled?.(
          void 0,
          error,
          this.state.variables,
          this.state.context,
          this,
          mutationFnContext
        );
      } catch (e) {
        void Promise.reject(e);
      }
      try {
        await this.options.onSettled?.(
          void 0,
          error,
          variables,
          this.state.context,
          mutationFnContext
        );
      } catch (e) {
        void Promise.reject(e);
      }
      this.#dispatch({ type: "error", error });
      throw error;
    } finally {
      this.#mutationCache.runNext(this);
    }
  }
  #dispatch(action) {
    const reducer = (state) => {
      switch (action.type) {
        case "failed":
          return {
            ...state,
            failureCount: action.failureCount,
            failureReason: action.error
          };
        case "pause":
          return {
            ...state,
            isPaused: true
          };
        case "continue":
          return {
            ...state,
            isPaused: false
          };
        case "pending":
          return {
            ...state,
            context: action.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: action.isPaused,
            status: "pending",
            variables: action.variables,
            submittedAt: Date.now()
          };
        case "success":
          return {
            ...state,
            data: action.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: false
          };
        case "error":
          return {
            ...state,
            data: void 0,
            error: action.error,
            failureCount: state.failureCount + 1,
            failureReason: action.error,
            isPaused: false,
            status: "error"
          };
      }
    };
    this.state = reducer(this.state);
    notifyManager.batch(() => {
      this.#observers.forEach((observer) => {
        observer.onMutationUpdate(action);
      });
      this.#mutationCache.notify({
        mutation: this,
        type: "updated",
        action
      });
    });
  }
};
function getDefaultState() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: false,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  };
}
var MutationCache = class extends Subscribable {
  constructor(config = {}) {
    super();
    this.config = config;
    this.#mutations = /* @__PURE__ */ new Set();
    this.#scopes = /* @__PURE__ */ new Map();
    this.#mutationId = 0;
  }
  #mutations;
  #scopes;
  #mutationId;
  build(client, options, state) {
    const mutation = new Mutation({
      client,
      mutationCache: this,
      mutationId: ++this.#mutationId,
      options: client.defaultMutationOptions(options),
      state
    });
    this.add(mutation);
    return mutation;
  }
  add(mutation) {
    this.#mutations.add(mutation);
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const scopedMutations = this.#scopes.get(scope);
      if (scopedMutations) {
        scopedMutations.push(mutation);
      } else {
        this.#scopes.set(scope, [mutation]);
      }
    }
    this.notify({ type: "added", mutation });
  }
  remove(mutation) {
    if (this.#mutations.delete(mutation)) {
      const scope = scopeFor(mutation);
      if (typeof scope === "string") {
        const scopedMutations = this.#scopes.get(scope);
        if (scopedMutations) {
          if (scopedMutations.length > 1) {
            const index = scopedMutations.indexOf(mutation);
            if (index !== -1) {
              scopedMutations.splice(index, 1);
            }
          } else if (scopedMutations[0] === mutation) {
            this.#scopes.delete(scope);
          }
        }
      }
    }
    this.notify({ type: "removed", mutation });
  }
  canRun(mutation) {
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const mutationsWithSameScope = this.#scopes.get(scope);
      const firstPendingMutation = mutationsWithSameScope?.find(
        (m) => m.state.status === "pending"
      );
      return !firstPendingMutation || firstPendingMutation === mutation;
    } else {
      return true;
    }
  }
  runNext(mutation) {
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const foundMutation = this.#scopes.get(scope)?.find((m) => m !== mutation && m.state.isPaused);
      return foundMutation?.continue() ?? Promise.resolve();
    } else {
      return Promise.resolve();
    }
  }
  clear() {
    notifyManager.batch(() => {
      this.#mutations.forEach((mutation) => {
        this.notify({ type: "removed", mutation });
      });
      this.#mutations.clear();
      this.#scopes.clear();
    });
  }
  getAll() {
    return Array.from(this.#mutations);
  }
  find(filters) {
    const defaultedFilters = { exact: true, ...filters };
    return this.getAll().find(
      (mutation) => matchMutation(defaultedFilters, mutation)
    );
  }
  findAll(filters = {}) {
    return this.getAll().filter((mutation) => matchMutation(filters, mutation));
  }
  notify(event) {
    notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(event);
      });
    });
  }
  resumePausedMutations() {
    const pausedMutations = this.getAll().filter((x) => x.state.isPaused);
    return notifyManager.batch(
      () => Promise.all(
        pausedMutations.map((mutation) => mutation.continue().catch(noop))
      )
    );
  }
};
function scopeFor(mutation) {
  return mutation.options.scope?.id;
}
var QueryCache = class extends Subscribable {
  constructor(config = {}) {
    super();
    this.config = config;
    this.#queries = /* @__PURE__ */ new Map();
  }
  #queries;
  build(client, options, state) {
    const queryKey = options.queryKey;
    const queryHash = options.queryHash ?? hashQueryKeyByOptions(queryKey, options);
    let query = this.get(queryHash);
    if (!query) {
      query = new Query({
        client,
        queryKey,
        queryHash,
        options: client.defaultQueryOptions(options),
        state,
        defaultOptions: client.getQueryDefaults(queryKey)
      });
      this.add(query);
    }
    return query;
  }
  add(query) {
    if (!this.#queries.has(query.queryHash)) {
      this.#queries.set(query.queryHash, query);
      this.notify({
        type: "added",
        query
      });
    }
  }
  remove(query) {
    const queryInMap = this.#queries.get(query.queryHash);
    if (queryInMap) {
      query.destroy();
      if (queryInMap === query) {
        this.#queries.delete(query.queryHash);
      }
      this.notify({ type: "removed", query });
    }
  }
  clear() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        this.remove(query);
      });
    });
  }
  get(queryHash) {
    return this.#queries.get(queryHash);
  }
  getAll() {
    return [...this.#queries.values()];
  }
  find(filters) {
    const defaultedFilters = { exact: true, ...filters };
    return this.getAll().find(
      (query) => matchQuery(defaultedFilters, query)
    );
  }
  findAll(filters = {}) {
    const queries = this.getAll();
    return Object.keys(filters).length > 0 ? queries.filter((query) => matchQuery(filters, query)) : queries;
  }
  notify(event) {
    notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(event);
      });
    });
  }
  onFocus() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        query.onFocus();
      });
    });
  }
  onOnline() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        query.onOnline();
      });
    });
  }
};
var QueryClient = class {
  #queryCache;
  #mutationCache;
  #defaultOptions;
  #queryDefaults;
  #mutationDefaults;
  #mountCount;
  #unsubscribeFocus;
  #unsubscribeOnline;
  constructor(config = {}) {
    this.#queryCache = config.queryCache || new QueryCache();
    this.#mutationCache = config.mutationCache || new MutationCache();
    this.#defaultOptions = config.defaultOptions || {};
    this.#queryDefaults = /* @__PURE__ */ new Map();
    this.#mutationDefaults = /* @__PURE__ */ new Map();
    this.#mountCount = 0;
  }
  mount() {
    this.#mountCount++;
    if (this.#mountCount !== 1) return;
    this.#unsubscribeFocus = focusManager.subscribe(async (focused) => {
      if (focused) {
        await this.resumePausedMutations();
        this.#queryCache.onFocus();
      }
    });
    this.#unsubscribeOnline = onlineManager.subscribe(async (online) => {
      if (online) {
        await this.resumePausedMutations();
        this.#queryCache.onOnline();
      }
    });
  }
  unmount() {
    this.#mountCount--;
    if (this.#mountCount !== 0) return;
    this.#unsubscribeFocus?.();
    this.#unsubscribeFocus = void 0;
    this.#unsubscribeOnline?.();
    this.#unsubscribeOnline = void 0;
  }
  isFetching(filters) {
    return this.#queryCache.findAll({ ...filters, fetchStatus: "fetching" }).length;
  }
  isMutating(filters) {
    return this.#mutationCache.findAll({ ...filters, status: "pending" }).length;
  }
  /**
   * Imperative (non-reactive) way to retrieve data for a QueryKey.
   * Should only be used in callbacks or functions where reading the latest data is necessary, e.g. for optimistic updates.
   *
   * Hint: Do not use this function inside a component, because it won't receive updates.
   * Use `useQuery` to create a `QueryObserver` that subscribes to changes.
   */
  getQueryData(queryKey) {
    const options = this.defaultQueryOptions({ queryKey });
    return this.#queryCache.get(options.queryHash)?.state.data;
  }
  ensureQueryData(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    const query = this.#queryCache.build(this, defaultedOptions);
    const cachedData = query.state.data;
    if (cachedData === void 0) {
      return this.fetchQuery(options);
    }
    if (options.revalidateIfStale && query.isStaleByTime(resolveStaleTime(defaultedOptions.staleTime, query))) {
      void this.prefetchQuery(defaultedOptions);
    }
    return Promise.resolve(cachedData);
  }
  getQueriesData(filters) {
    return this.#queryCache.findAll(filters).map(({ queryKey, state }) => {
      const data = state.data;
      return [queryKey, data];
    });
  }
  setQueryData(queryKey, updater, options) {
    const defaultedOptions = this.defaultQueryOptions({ queryKey });
    const query = this.#queryCache.get(
      defaultedOptions.queryHash
    );
    const prevData = query?.state.data;
    const data = functionalUpdate(updater, prevData);
    if (data === void 0) {
      return void 0;
    }
    return this.#queryCache.build(this, defaultedOptions).setData(data, { ...options, manual: true });
  }
  setQueriesData(filters, updater, options) {
    return notifyManager.batch(
      () => this.#queryCache.findAll(filters).map(({ queryKey }) => [
        queryKey,
        this.setQueryData(queryKey, updater, options)
      ])
    );
  }
  getQueryState(queryKey) {
    const options = this.defaultQueryOptions({ queryKey });
    return this.#queryCache.get(
      options.queryHash
    )?.state;
  }
  removeQueries(filters) {
    const queryCache = this.#queryCache;
    notifyManager.batch(() => {
      queryCache.findAll(filters).forEach((query) => {
        queryCache.remove(query);
      });
    });
  }
  resetQueries(filters, options) {
    const queryCache = this.#queryCache;
    return notifyManager.batch(() => {
      queryCache.findAll(filters).forEach((query) => {
        query.reset();
      });
      return this.refetchQueries(
        {
          type: "active",
          ...filters
        },
        options
      );
    });
  }
  cancelQueries(filters, cancelOptions = {}) {
    const defaultedCancelOptions = { revert: true, ...cancelOptions };
    const promises = notifyManager.batch(
      () => this.#queryCache.findAll(filters).map((query) => query.cancel(defaultedCancelOptions))
    );
    return Promise.all(promises).then(noop).catch(noop);
  }
  invalidateQueries(filters, options = {}) {
    return notifyManager.batch(() => {
      this.#queryCache.findAll(filters).forEach((query) => {
        query.invalidate();
      });
      if (filters?.refetchType === "none") {
        return Promise.resolve();
      }
      return this.refetchQueries(
        {
          ...filters,
          type: filters?.refetchType ?? filters?.type ?? "active"
        },
        options
      );
    });
  }
  refetchQueries(filters, options = {}) {
    const fetchOptions = {
      ...options,
      cancelRefetch: options.cancelRefetch ?? true
    };
    const promises = notifyManager.batch(
      () => this.#queryCache.findAll(filters).filter((query) => !query.isDisabled() && !query.isStatic()).map((query) => {
        let promise = query.fetch(void 0, fetchOptions);
        if (!fetchOptions.throwOnError) {
          promise = promise.catch(noop);
        }
        return query.state.fetchStatus === "paused" ? Promise.resolve() : promise;
      })
    );
    return Promise.all(promises).then(noop);
  }
  fetchQuery(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    if (defaultedOptions.retry === void 0) {
      defaultedOptions.retry = false;
    }
    const query = this.#queryCache.build(this, defaultedOptions);
    return query.isStaleByTime(
      resolveStaleTime(defaultedOptions.staleTime, query)
    ) ? query.fetch(defaultedOptions) : Promise.resolve(query.state.data);
  }
  prefetchQuery(options) {
    return this.fetchQuery(options).then(noop).catch(noop);
  }
  fetchInfiniteQuery(options) {
    options.behavior = infiniteQueryBehavior(options.pages);
    return this.fetchQuery(options);
  }
  prefetchInfiniteQuery(options) {
    return this.fetchInfiniteQuery(options).then(noop).catch(noop);
  }
  ensureInfiniteQueryData(options) {
    options.behavior = infiniteQueryBehavior(options.pages);
    return this.ensureQueryData(options);
  }
  resumePausedMutations() {
    if (onlineManager.isOnline()) {
      return this.#mutationCache.resumePausedMutations();
    }
    return Promise.resolve();
  }
  getQueryCache() {
    return this.#queryCache;
  }
  getMutationCache() {
    return this.#mutationCache;
  }
  getDefaultOptions() {
    return this.#defaultOptions;
  }
  setDefaultOptions(options) {
    this.#defaultOptions = options;
  }
  setQueryDefaults(queryKey, options) {
    this.#queryDefaults.set(hashKey(queryKey), {
      queryKey,
      defaultOptions: options
    });
  }
  getQueryDefaults(queryKey) {
    const defaults = [...this.#queryDefaults.values()];
    const result = {};
    defaults.forEach((queryDefault) => {
      if (partialMatchKey(queryKey, queryDefault.queryKey)) {
        Object.assign(result, queryDefault.defaultOptions);
      }
    });
    return result;
  }
  setMutationDefaults(mutationKey, options) {
    this.#mutationDefaults.set(hashKey(mutationKey), {
      mutationKey,
      defaultOptions: options
    });
  }
  getMutationDefaults(mutationKey) {
    const defaults = [...this.#mutationDefaults.values()];
    const result = {};
    defaults.forEach((queryDefault) => {
      if (partialMatchKey(mutationKey, queryDefault.mutationKey)) {
        Object.assign(result, queryDefault.defaultOptions);
      }
    });
    return result;
  }
  defaultQueryOptions(options) {
    if (options._defaulted) {
      return options;
    }
    const defaultedOptions = {
      ...this.#defaultOptions.queries,
      ...this.getQueryDefaults(options.queryKey),
      ...options,
      _defaulted: true
    };
    if (!defaultedOptions.queryHash) {
      defaultedOptions.queryHash = hashQueryKeyByOptions(
        defaultedOptions.queryKey,
        defaultedOptions
      );
    }
    if (defaultedOptions.refetchOnReconnect === void 0) {
      defaultedOptions.refetchOnReconnect = defaultedOptions.networkMode !== "always";
    }
    if (defaultedOptions.throwOnError === void 0) {
      defaultedOptions.throwOnError = !!defaultedOptions.suspense;
    }
    if (!defaultedOptions.networkMode && defaultedOptions.persister) {
      defaultedOptions.networkMode = "offlineFirst";
    }
    if (defaultedOptions.queryFn === skipToken) {
      defaultedOptions.enabled = false;
    }
    return defaultedOptions;
  }
  defaultMutationOptions(options) {
    if (options?._defaulted) {
      return options;
    }
    return {
      ...this.#defaultOptions.mutations,
      ...options?.mutationKey && this.getMutationDefaults(options.mutationKey),
      ...options,
      _defaulted: true
    };
  }
  clear() {
    this.#queryCache.clear();
    this.#mutationCache.clear();
  }
};
var QueryClientContext = reactExports.createContext(
  void 0
);
var QueryClientProvider = ({
  client,
  children
}) => {
  reactExports.useEffect(() => {
    client.mount();
    return () => {
      client.unmount();
    };
  }, [client]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientContext.Provider, { value: client, children });
};
const appCss = "/assets/styles-CTNVNmPV.css";
function clearGlobalScrollLock() {
  if (typeof document === "undefined") return;
  const html = document.documentElement;
  const body = document.body;
  for (const prop of [
    "overflow",
    "overflow-x",
    "overflow-y",
    "position",
    "height",
    "max-height",
    "top",
    "left",
    "right",
    "width",
    "touch-action"
  ]) {
    html.style.removeProperty(prop);
    body.style.removeProperty(prop);
  }
  for (const cls of [
    "overflow-hidden",
    "no-scroll",
    "scroll-locked",
    "is-loading",
    "menu-open",
    // Lenis leaves these on <html>; a stale `.lenis.lenis-stopped` rule
    // (overflow: hidden) blocks scroll globally after leaving the homepage.
    "lenis-stopped"
  ]) {
    html.classList.remove(cls);
    body.classList.remove(cls);
  }
}
function track(event, props = {}) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, { props });
    window.umami?.track?.(event, props);
    window.posthog?.capture?.(event, props);
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...props });
    window.dispatchEvent(new CustomEvent("sp:track", { detail: { event, ...props } }));
  } catch {
  }
}
function installEngageTracking() {
  if (typeof document === "undefined") return () => {
  };
  const onClick = (e) => {
    const a = e.target?.closest?.("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (!/^\/engage(?:[/?#]|$)/.test(href)) return;
    track("engage_click", {
      from: window.location.pathname,
      label: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60)
    });
  };
  document.addEventListener("click", onClick, { capture: true, passive: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
const ZONE_LATITUDE = {
  // Asia
  "Asia/Kolkata": 23,
  "Asia/Calcutta": 23,
  "Asia/Dhaka": 24,
  "Asia/Karachi": 25,
  "Asia/Kathmandu": 28,
  "Asia/Colombo": 7,
  "Asia/Dubai": 25,
  "Asia/Qatar": 25,
  "Asia/Riyadh": 25,
  "Asia/Kuwait": 29,
  "Asia/Baghdad": 33,
  "Asia/Tehran": 36,
  "Asia/Jerusalem": 32,
  "Asia/Beirut": 34,
  "Asia/Damascus": 33,
  "Asia/Amman": 32,
  "Asia/Istanbul": 41,
  "Asia/Yerevan": 40,
  "Asia/Baku": 40,
  "Asia/Tbilisi": 42,
  "Asia/Tashkent": 41,
  "Asia/Almaty": 43,
  "Asia/Bishkek": 43,
  "Asia/Kabul": 35,
  "Asia/Bangkok": 14,
  "Asia/Ho_Chi_Minh": 11,
  "Asia/Saigon": 11,
  "Asia/Phnom_Penh": 12,
  "Asia/Vientiane": 18,
  "Asia/Yangon": 17,
  "Asia/Jakarta": -6,
  "Asia/Makassar": -5,
  "Asia/Jayapura": -2,
  "Asia/Kuala_Lumpur": 3,
  "Asia/Singapore": 1,
  "Asia/Manila": 15,
  "Asia/Brunei": 5,
  "Asia/Hong_Kong": 22,
  "Asia/Macau": 22,
  "Asia/Taipei": 25,
  "Asia/Shanghai": 31,
  "Asia/Chongqing": 30,
  "Asia/Urumqi": 44,
  "Asia/Seoul": 38,
  "Asia/Pyongyang": 39,
  "Asia/Tokyo": 36,
  "Asia/Ulaanbaatar": 48,
  "Asia/Vladivostok": 43,
  "Asia/Yakutsk": 62,
  "Asia/Irkutsk": 52,
  "Asia/Krasnoyarsk": 56,
  "Asia/Novosibirsk": 55,
  "Asia/Omsk": 55,
  "Asia/Yekaterinburg": 57,
  "Asia/Magadan": 60,
  "Asia/Kamchatka": 53,
  // Europe
  "Europe/London": 51,
  "Europe/Dublin": 53,
  "Europe/Lisbon": 39,
  "Europe/Madrid": 40,
  "Europe/Paris": 49,
  "Europe/Brussels": 51,
  "Europe/Amsterdam": 52,
  "Europe/Luxembourg": 50,
  "Europe/Berlin": 53,
  "Europe/Zurich": 47,
  "Europe/Vienna": 48,
  "Europe/Prague": 50,
  "Europe/Rome": 42,
  "Europe/Malta": 36,
  "Europe/Athens": 38,
  "Europe/Sofia": 43,
  "Europe/Bucharest": 44,
  "Europe/Budapest": 47,
  "Europe/Warsaw": 52,
  "Europe/Bratislava": 48,
  "Europe/Ljubljana": 46,
  "Europe/Zagreb": 46,
  "Europe/Belgrade": 45,
  "Europe/Sarajevo": 44,
  "Europe/Skopje": 42,
  "Europe/Tirane": 41,
  "Europe/Copenhagen": 56,
  "Europe/Oslo": 60,
  "Europe/Stockholm": 59,
  "Europe/Helsinki": 60,
  "Europe/Tallinn": 59,
  "Europe/Riga": 57,
  "Europe/Vilnius": 55,
  "Europe/Minsk": 54,
  "Europe/Kyiv": 50,
  "Europe/Kiev": 50,
  "Europe/Moscow": 56,
  "Europe/Samara": 53,
  "Europe/Istanbul": 41,
  "Europe/Reykjavik": 64,
  // Africa
  "Africa/Cairo": 30,
  "Africa/Tripoli": 33,
  "Africa/Tunis": 37,
  "Africa/Algiers": 37,
  "Africa/Casablanca": 34,
  "Africa/Lagos": 6,
  "Africa/Accra": 6,
  "Africa/Abidjan": 5,
  "Africa/Dakar": 15,
  "Africa/Nairobi": -1,
  "Africa/Kampala": 0,
  "Africa/Dar_es_Salaam": -7,
  "Africa/Addis_Ababa": 9,
  "Africa/Khartoum": 16,
  "Africa/Kinshasa": -4,
  "Africa/Luanda": -9,
  "Africa/Harare": -18,
  "Africa/Lusaka": -15,
  "Africa/Maputo": -26,
  "Africa/Johannesburg": -26,
  "Africa/Windhoek": -22,
  "Africa/Gaborone": -25,
  // Americas
  "America/New_York": 41,
  "America/Toronto": 44,
  "America/Montreal": 46,
  "America/Detroit": 42,
  "America/Chicago": 42,
  "America/Winnipeg": 50,
  "America/Mexico_City": 19,
  "America/Monterrey": 26,
  "America/Denver": 40,
  "America/Edmonton": 54,
  "America/Phoenix": 33,
  "America/Los_Angeles": 34,
  "America/Vancouver": 49,
  "America/Anchorage": 61,
  "America/Halifax": 45,
  "America/St_Johns": 48,
  "America/Bogota": 5,
  "America/Lima": -12,
  "America/Caracas": 10,
  "America/Quito": 0,
  "America/La_Paz": -17,
  "America/Santiago": -33,
  "America/Asuncion": -25,
  "America/Montevideo": -35,
  "America/Argentina/Buenos_Aires": -35,
  "America/Sao_Paulo": -24,
  "America/Bahia": -13,
  "America/Manaus": -3,
  "America/Panama": 9,
  "America/Havana": 23,
  "America/Jamaica": 18,
  "America/Santo_Domingo": 19,
  "America/Puerto_Rico": 18,
  "America/Guatemala": 15,
  "America/Costa_Rica": 10,
  // Oceania
  "Australia/Sydney": -34,
  "Australia/Melbourne": -38,
  "Australia/Brisbane": -27,
  "Australia/Adelaide": -35,
  "Australia/Perth": -32,
  "Australia/Hobart": -43,
  "Australia/Darwin": -12,
  "Pacific/Auckland": -37,
  "Pacific/Fiji": -18,
  "Pacific/Port_Moresby": -9,
  "Pacific/Honolulu": 21,
  "Pacific/Guam": 13
};
function localLatitude() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!zone) return null;
    const lat = ZONE_LATITUDE[zone];
    return typeof lat === "number" ? lat : null;
  } catch {
    return null;
  }
}
function longitudeFromOffset(offsetMinutes) {
  return -offsetMinutes / 60 * 15;
}
function standardOffsetMinutes(year) {
  const jan = new Date(year, 0, 1).getTimezoneOffset();
  const jul = new Date(year, 6, 1).getTimezoneOffset();
  return Math.max(jan, jul);
}
const RAD = Math.PI / 180;
const sin = (deg) => Math.sin(deg * RAD);
const cos = (deg) => Math.cos(deg * RAD);
function sunTimes(date, latitude, longitude, offsetMinutes) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  const jdn = d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  const n = jdn - 2451545 + 8e-4;
  const meanSolarNoon = n - longitude / 360;
  const M = (357.5291 + 0.98560028 * meanSolarNoon) % 360;
  const C = 1.9148 * sin(M) + 0.02 * sin(2 * M) + 3e-4 * sin(3 * M);
  const lambda = (M + C + 180 + 102.9372) % 360;
  const transit = 2451545 + meanSolarNoon + 53e-4 * sin(M) - 69e-4 * sin(2 * lambda);
  const sinDec = sin(lambda) * sin(23.4397);
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosOmega = (sin(-0.833) - sin(latitude) * sinDec) / (cos(latitude) * cosDec);
  if (cosOmega > 1) return { kind: "polar-night" };
  if (cosOmega < -1) return { kind: "polar-day" };
  const omega = Math.acos(cosOmega) / RAD;
  const toLocalHours = (julian) => {
    const utcMs = (julian - 24405875e-1) * 864e5;
    const localMs = utcMs - offsetMinutes * 6e4;
    return (localMs / 36e5 % 24 + 24) % 24;
  };
  return {
    kind: "normal",
    sunrise: toLocalHours(transit - omega / 360),
    sunset: toLocalHours(transit + omega / 360)
  };
}
function isSunUp(now = /* @__PURE__ */ new Date()) {
  const latitude = localLatitude();
  if (latitude === null) return null;
  const offset = now.getTimezoneOffset();
  const lon = longitudeFromOffset(standardOffsetMinutes(now.getFullYear()));
  const t = sunTimes(now, latitude, lon, offset);
  if (t.kind === "polar-day") return true;
  if (t.kind === "polar-night") return false;
  const h = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  return t.sunrise <= t.sunset ? h >= t.sunrise && h < t.sunset : h >= t.sunrise || h < t.sunset;
}
function msUntilSunBoundary(now = /* @__PURE__ */ new Date()) {
  const latitude = localLatitude();
  if (latitude === null) return null;
  const offset = now.getTimezoneOffset();
  const lon = longitudeFromOffset(standardOffsetMinutes(now.getFullYear()));
  const t = sunTimes(now, latitude, lon, offset);
  if (t.kind !== "normal") return 36e5;
  const h = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  const candidates = [t.sunrise, t.sunset, t.sunrise + 24, t.sunset + 24].filter((x) => x > h);
  const next = Math.min(...candidates);
  return Math.min(Math.max((next - h) * 36e5, 1e3), 36e5);
}
const SOLAR_INLINE = `
var __zl=${JSON.stringify(ZONE_LATITUDE)};
function __sunUp(){try{
var z=Intl.DateTimeFormat().resolvedOptions().timeZone;var la=__zl[z];
if(typeof la!=='number')return null;
var D=new Date(),o=D.getTimezoneOffset(),Y=D.getFullYear(),
so=Math.max(new Date(Y,0,1).getTimezoneOffset(),new Date(Y,6,1).getTimezoneOffset()),
lo=(-so/60)*15,R=Math.PI/180;
var s=function(x){return Math.sin(x*R)},c=function(x){return Math.cos(x*R)};
var y=D.getFullYear(),m=D.getMonth()+1,d=D.getDate();
var a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;
var j=d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045;
var n=j-2451545+0.0008,ms=n-lo/360;
var M=(357.5291+0.98560028*ms)%360;
var C=1.9148*s(M)+0.02*s(2*M)+0.0003*s(3*M);
var L=(M+C+180+102.9372)%360;
var tr=2451545+ms+0.0053*s(M)-0.0069*s(2*L);
var sd=s(L)*s(23.4397),cd=Math.cos(Math.asin(sd));
var co=(s(-0.833)-s(la)*sd)/(c(la)*cd);
if(co>1)return false;if(co<-1)return true;
var w=Math.acos(co)/R;
var tl=function(J){var u=(J-2440587.5)*86400000-o*60000;return((u/3600000)%24+24)%24;};
var sr=tl(tr-w/360),ss=tl(tr+w/360);
var h=D.getHours()+D.getMinutes()/60+D.getSeconds()/3600;
return sr<=ss?(h>=sr&&h<ss):(h>=sr||h<ss);
}catch(e){return null;}}
`;
const THEME_KEY = "sp-theme";
const isForcedDarkRoute = (pathname) => pathname === "/";
const DAY_STARTS = 7;
const DAY_ENDS = 19;
function resolveAuto(now = /* @__PURE__ */ new Date()) {
  const up = isSunUp(now);
  if (up !== null) return up ? "light" : "dark";
  const h = now.getHours();
  return h >= DAY_STARTS && h < DAY_ENDS ? "light" : "dark";
}
function readPreference() {
  try {
    try {
      localStorage.removeItem(THEME_KEY);
    } catch {
    }
    const v = sessionStorage.getItem(THEME_KEY);
    if (v === "light" || v === "dark" || v === "auto") return v;
  } catch {
  }
  return "auto";
}
function writePreference(pref) {
  try {
    sessionStorage.setItem(THEME_KEY, pref);
  } catch {
  }
}
function effectiveTheme(pref, pathname) {
  if (isForcedDarkRoute(pathname)) return "dark";
  return pref === "auto" ? resolveAuto(/* @__PURE__ */ new Date()) : pref;
}
const THEME_COLOR = {
  dark: "#070708",
  light: "#f7f4ef"
};
function applyTheme(theme) {
  const root = document.documentElement;
  if (root.getAttribute("data-theme") === theme) return;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLOR[theme]);
}
const THEME_BOOT_SCRIPT = `(function(){try{
var d=document.documentElement,p=null;
try{localStorage.removeItem(${JSON.stringify(THEME_KEY)});p=sessionStorage.getItem(${JSON.stringify(THEME_KEY)})}catch(e){}
if(p!=="light"&&p!=="dark"&&p!=="auto")p="auto";
var t;
if(location.pathname==="/"){t="dark"}
else if(p!=="auto"){t=p}
else{
${SOLAR_INLINE}
var up=__sunUp();
if(up===null){var h=new Date().getHours();up=h>=${DAY_STARTS}&&h<${DAY_ENDS}}
t=up?"light":"dark"}
d.setAttribute("data-theme",t);
d.style.colorScheme=t;
var m=document.querySelector('meta[name="theme-color"]');
if(m)m.setAttribute("content",t==="dark"?${JSON.stringify(THEME_COLOR.dark)}:${JSON.stringify(THEME_COLOR.light)});
}catch(e){document.documentElement.setAttribute("data-theme","dark")}})()`;
function useTheme() {
  const [pref, setPref] = reactExports.useState("auto");
  const [resolved, setResolved] = reactExports.useState("dark");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    setPref(readPreference());
  }, []);
  reactExports.useEffect(() => {
    const sync = () => {
      const next = effectiveTheme(pref, pathname);
      applyTheme(next);
      setResolved(next);
    };
    sync();
    if (pref !== "auto") return;
    const onVisible = () => {
      if (document.visibilityState === "visible") sync();
    };
    document.addEventListener("visibilitychange", onVisible);
    const arm = () => {
      const wait = msUntilSunBoundary(/* @__PURE__ */ new Date()) ?? 36e5;
      return window.setTimeout(() => {
        sync();
        timer = arm();
      }, wait);
    };
    let timer = arm();
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.clearTimeout(timer);
    };
  }, [pref, pathname]);
  const choose = reactExports.useCallback((next) => {
    writePreference(next);
    setPref(next);
    const root = document.documentElement;
    root.setAttribute("data-theme-anim", "");
    window.setTimeout(() => root.removeAttribute("data-theme-anim"), 260);
  }, []);
  return {
    /** What the visitor chose. Unchanged by visiting the homepage. */
    preference: pref,
    /** What the document is currently painting. */
    resolved,
    /** True where the route overrides the preference, so the UI can say so. */
    forcedDark: isForcedDarkRoute(pathname),
    choose
  };
}
const ThemeContext = reactExports.createContext({
  preference: "auto",
  resolved: "dark",
  forcedDark: false,
  choose: () => {
  }
});
function ThemeProvider({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeContext.Provider, { value: useTheme(), children });
}
const useThemeControl = () => reactExports.useContext(ThemeContext);
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$f = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "Sushanth Paatnaik" },
      { name: "format-detection", content: "telephone=no" },
      { title: "Sushanth Paatnaik · Deep-Tech Founder & Industrial Futurist" },
      {
        name: "description",
        content: "Sushanth Paatnaik is a six-time Indian Presidential awardee. He builds graphene, nano-materials and industrial deep-tech ventures from India, for the world."
      },
      { name: "author", content: "Sushanth Paatnaik" },
      { name: "theme-color", content: "#070708" },
      { property: "og:site_name", content: "Sushanth Paatnaik" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Sushanth Paatnaik · Deep-Tech Founder & Industrial Futurist" },
      {
        property: "og:description",
        content: "Inventor, founder, and six-time Indian Presidential awardee engineering graphene, nano-materials, and industrial systems from India for the world."
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sushanth Paatnaik · Deep-Tech Founder & Industrial Futurist" },
      {
        name: "twitter:description",
        content: "Graphene, nano-materials, AI and industrial commercialization. Built in India, designed for the world."
      },
      { property: "og:image", content: "https://sushanthpaatnaik.com/social-preview.webp" },
      { name: "twitter:image", content: "https://sushanthpaatnaik.com/social-preview.webp" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // All three icons are TRANSPARENT, so whatever surface draws them shows
      // its own ground through the mark.
      //
      // An opaque graphite ground was tried on the raster pair, on the theory
      // that preview thumbnails are JPEG and flatten alpha onto white. It does
      // stop a white tile on a dark card — and produces a black tile on a light
      // one, which is the same defect with the colours swapped. An opaque icon
      // cannot suit both themes; a transparent one at least composites against
      // whichever ground the client uses.
      //
      // If a client does flatten, the tile it paints is that client's choice,
      // not this file's. Judge any change here on a real preview card at a
      // FRESH url — cards are cached per url — and on both light and dark
      // themes, not on one.
      { rel: "icon", type: "image/png", sizes: "512x512", href: "/favicon.png" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", sizes: "512x512", href: "/favicon.png" }
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://sushanthpaatnaik.com/#person",
          name: "Sushanth Paatnaik",
          // Spellings older press coverage used, so searches and citations
          // under those names resolve to the same person.
          alternateName: ["Susant Pattnaik", "Sushant Pattnaik"],
          url: "https://sushanthpaatnaik.com",
          jobTitle: "Inventor and Deep-Tech Founder",
          description: "Indian inventor and deep-tech founder working on graphene, nanomaterials and industrial systems. Six-time Indian Presidential awardee (2008-2013), featured in MIT Technology Review's Top 10 (2010), TED@Bangalore speaker. Founder of Monoatom Labs, Grafillium, SPI Industries, InThinks and Starunico Capital; Chief Innovation Officer at Magppie.",
          image: "https://sushanthpaatnaik.com/social-preview.webp",
          birthPlace: "Cuttack, Odisha, India",
          nationality: "Indian",
          alumniOf: [
            { "@type": "CollegeOrUniversity", name: "IISER Bhopal" },
            { "@type": "CollegeOrUniversity", name: "OCT, Bhopal" }
          ],
          award: [
            "Six Indian Presidential Awards (2008-2013)",
            "MIT Technology Review Top 10 feature (2010)",
            "Intel IRIS Best Popular Invention (2010)",
            "NASA recognition (2011)",
            "TED@Bangalore speaker (2012)",
            "MIT Fab-10 and Fab-11 awardee (2013-14)",
            "NIF-India IGNITE"
          ],
          affiliation: [
            { "@type": "Organization", name: "Monoatom Labs", url: "https://monoatomlabs.co" },
            { "@type": "Organization", name: "Grafillium", url: "https://grafillium.com" },
            { "@type": "Organization", name: "SPI Industries", url: "https://spiindustries.co" },
            { "@type": "Organization", name: "InThinks", url: "https://inthinks.com" },
            { "@type": "Organization", name: "Starunico Capital", url: "https://starunicocapital.com" },
            { "@type": "Organization", name: "Magppie", url: "https://magppie.com" }
          ],
          sameAs: [
            "https://www.linkedin.com/in/sushanthpaatnaik/",
            "https://x.com/sushantinthinks",
            "https://www.youtube.com/@Susantinventions",
            "https://www.instagram.com/sushanthpaatnaik/",
            "https://www.facebook.com/sushanthpaatnaik",
            "https://or.wikipedia.org/wiki/%E0%AC%B8%E0%AD%81%E0%AC%B6%E0%AC%BE%E0%AC%A8%E0%AD%8D%E0%AC%A4_%E0%AC%AA%E0%AC%9F%E0%AD%8D%E0%AC%9F%E0%AC%A8%E0%AC%BE%E0%AD%9F%E0%AC%95"
          ],
          knowsAbout: [
            "Graphene",
            "Nanomaterials",
            "Advanced Materials",
            "Industrial Coatings",
            "Energy Storage",
            "Water Systems",
            "Deep Technology",
            "Technology Transfer"
          ]
        })
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("head", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("script", { dangerouslySetInnerHTML: { __html: THEME_BOOT_SCRIPT } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("script", { defer: true, "data-domain": "sushanthpaatnaik.com", src: "https://plausible.io/js/script.js" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "script",
        {
          dangerouslySetInnerHTML: {
            __html: "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "noscript",
        {
          dangerouslySetInnerHTML: {
            __html: `<style>
              [style*="opacity:0"]:not([style*="opacity:0."]) {
                opacity: 1 !important;
                transform: none !important;
                filter: none !important;
              }
            </style>`
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "#main",
          className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:outline-none focus:ring-2 focus:ring-accent/70",
          children: "Skip to content"
        }
      ),
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$f.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const firstRender = reactExports.useRef(true);
  reactExports.useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    clearGlobalScrollLock();
  }, [pathname]);
  reactExports.useEffect(() => installEngageTracking(), []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ThemeProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }) });
}
const SITE_URL = "https://sushanthpaatnaik.com";
const SITE_NAME = "Sushanth Paatnaik";
function ldJsonScript(data) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}
function breadcrumbSchema(items2) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items2.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`
    }))
  };
}
function webPageSchema({
  type = "WebPage",
  name,
  description: description2,
  path
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description: description2,
    url: `${SITE_URL}${path}`,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL }
  };
}
const $$splitComponentImporter$d = () => import("./voices-DVXT2xja.js");
const description$b = "What institutions, founders, journalists, and global platforms say about the work. On-record testimonials from MIT Technology Review, NIF, Deloitte, TED, INK and more.";
const Route$e = createFileRoute("/voices")({
  component: lazyRouteComponent($$splitComponentImporter$d, "component"),
  head: () => ({
    meta: [{
      title: "Voices & Testimonials | Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$b
    }, {
      property: "og:title",
      content: "Voices · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Testimonials and endorsements from sovereign bodies, innovation foundations, global press, and industry leaders."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/voices"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/voices"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "Voices · Sushanth Paatnaik",
      description: description$b,
      path: "/voices"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Voices",
      path: "/voices"
    }]))]
  })
});
const $$splitComponentImporter$c = () => import("./ventures-oUNx_y-r.js");
const description$a = "Monoatom Labs (graphene manufacturing, in setup), Grafillium (eco nano-additives), SPI Industries (industrial R&D), InThinks (research to industrial readiness), Starunico Capital (deep-tech investment) and Magppie (stone wellness kitchens).";
const Route$d = createFileRoute("/ventures")({
  component: lazyRouteComponent($$splitComponentImporter$c, "component"),
  head: () => ({
    meta: [{
      title: "Ventures | Six Deep-Tech Companies - Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$a
    }, {
      property: "og:title",
      content: "Ventures · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Six companies taking advanced materials from the lab into industrial use."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/ventures"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/ventures"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "Ventures · Sushanth Paatnaik",
      description: description$a,
      path: "/ventures"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Ventures",
      path: "/ventures"
    }]))]
  })
});
const BASE_URL = "https://sushanthpaatnaik.com";
const Route$c = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.9" },
          { path: "/early-works", changefreq: "monthly", priority: "0.9" },
          { path: "/innovations", changefreq: "monthly", priority: "0.9" },
          { path: "/evidence-standards", changefreq: "yearly", priority: "0.5" },
          { path: "/ventures", changefreq: "monthly", priority: "0.9" },
          { path: "/recognitions", changefreq: "monthly", priority: "0.8" },
          { path: "/essays", changefreq: "monthly", priority: "0.8" },
          { path: "/essays/engineering-with-empathy", changefreq: "yearly", priority: "0.6" },
          { path: "/essays/graphene-and-the-next-century", changefreq: "yearly", priority: "0.6" },
          { path: "/essays/staying-a-beginner", changefreq: "yearly", priority: "0.6" },
          { path: "/news", changefreq: "weekly", priority: "0.7" },
          { path: "/engage", changefreq: "monthly", priority: "0.7" },
          { path: "/voices", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" }
        ];
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
const $$splitComponentImporter$b = () => import("./services-pKonQB0l.js");
const Route$b = createFileRoute("/services")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component"),
  head: () => ({
    meta: [{
      title: "Engage · Sushanth Paatnaik"
    }, {
      name: "description",
      content: "The Services desk has been merged into Engage, a single destination for collaboration, advisory, research, speaking and partnerships."
    }, {
      name: "robots",
      content: "noindex"
    }],
    // Absolute, like every other route. A relative canonical is spec-valid and
    // Google resolves it, but this is the one page whose whole job is telling
    // crawlers "the real URL is elsewhere" — the least useful place to rely on
    // a resolver behaving well.
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/engage"
    }]
  })
});
const description$9 = "Six Indian Presidential Awards (2008-2013) from three Presidents, MIT Technology Review Top 10 feature (2010), TED@Bangalore, Intel IRIS, NASA recognition - the full, sourced record of Sushanth Paatnaik.";
const $$splitComponentImporter$a = () => import("./recognitions-DAuQVue_.js");
const Route$a = createFileRoute("/recognitions")({
  component: lazyRouteComponent($$splitComponentImporter$a, "component"),
  head: () => ({
    meta: [{
      title: "Recognitions | Six Presidential Awards, MIT Tech Review Top 10, TED, NASA - Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$9
    }, {
      property: "og:title",
      content: "Recognitions · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Archival record of twenty-seven recognitions and sixty-plus keynotes across research, deep-tech and public stages."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/recognitions"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/recognitions"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "Recognitions · Sushanth Paatnaik",
      description: description$9,
      path: "/recognitions"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Recognitions",
      path: "/recognitions"
    }]))]
  })
});
const ledgerByYear = [{
  year: "2008",
  entries: [{
    title: "Former President of India Award",
    institution: "Dr. A.P.J. Abdul Kalam · NIF",
    featured: true
  }, {
    title: "35th Jawaharlal Nehru National Science Exhibition Award",
    institution: "NCERT · Govt of India"
  }, {
    title: "CBSE National Science Exhibition Award",
    institution: "Central Board of Secondary Education"
  }, {
    title: "Institute of Physics Exhibition Award",
    institution: "IOP"
  }]
}, {
  year: "2009",
  entries: [{
    title: "Former President of India Award",
    institution: "Dr. A.P.J. Abdul Kalam · NIF",
    featured: true
  }, {
    title: "KVPY Fellow",
    institution: "Department of Science & Technology, Govt of India"
  }, {
    title: "NCSC Award",
    institution: "National Children's Science Congress"
  }]
}, {
  year: "2010",
  entries: [{
    title: "President of India Award",
    institution: "Smt. Pratibha Devisingh Patil · NIF",
    featured: true
  }, {
    title: "Technology Review Top 10",
    institution: "MIT Technology Review",
    featured: true
  }, {
    title: "INK Fellow",
    institution: "INK Talks · TED Partner",
    // The awarding organisation's own profile page.
    source: {
      href: "https://inktalks.com/people/susant-pattnaik/",
      label: "INK Talks"
    }
  }, {
    title: "Intel IRIS · Best Popular Invention Award",
    institution: "Intel Foundation · National Science Fair",
    featured: true,
    // The National Innovation Foundation is an autonomous body of the
    // Department of Science & Technology, so this is a government record
    // of the breath-operated wheelchair this award was given for — the
    // strongest evidence available anywhere on the page.
    source: {
      href: "https://nif.org.in/innovation/breathing-sensor-apparatus-to-assist-physically-challenged/398",
      label: "National Innovation Foundation"
    }
  }]
}, {
  year: "2011",
  entries: [{
    title: "NASA Award",
    institution: "NASA · Huntsville, Alabama",
    featured: true
  }, {
    title: "DLF–Pramerica Spirit of Community Award",
    institution: "Prudential · DLF Foundation"
  }, {
    title: "Eureka-11 · IIT-Bombay Business Plan Contest Award",
    institution: "E-Cell · IIT Bombay"
  }]
}, {
  year: "2012",
  entries: [{
    title: "Golden Book of World Record Holder",
    institution: "World Record Citation",
    // The registry's own citation.
    source: {
      href: "https://goldenbookofworldrecords.com/youngest-inventor-and-social-interpreneur/",
      label: "Golden Book of World Records"
    }
  }, {
    title: "TED@Bangalore Speaker",
    institution: "TED@Bangalore",
    featured: true
  }, {
    title: "IDEAS-12 · IIT-Kanpur Business Plan Contest Award",
    institution: "E-Cell · IIT Kanpur"
  }, {
    title: "Judge · SELL-X Exodia · IIT-Mandi Business Plan Contest",
    institution: "IIT Mandi"
  }, {
    title: "Innovio-12 · KIIT Business Plan Contest Award",
    institution: "KIIT University"
  }]
}, {
  year: "2013",
  entries: [{
    title: "President of India Award",
    institution: "Shri Pranab Mukherjee · NIF",
    featured: true
  }, {
    title: "ICAI Abu Dhabi Speaker",
    institution: "Institute of Chartered Accountants of India"
  }]
}, {
  year: "2013–14",
  entries: [{
    title: "MIT Fab-10 & Fab-11 Awardee",
    institution: "MIT · Barcelona / MIT Cambridge",
    featured: true
  }]
}, {
  year: "2014",
  entries: [{
    title: "Under-35 CEO Award",
    institution: "Yinka Brand"
  }]
}, {
  year: "2021",
  entries: [{
    title: "STPI-Chunauti Winner",
    institution: "Software Technology Parks of India"
  }]
}, {
  year: "2024",
  entries: [{
    title: "ELECRAMA Winner",
    institution: "IEEMA · Greater Noida"
  }, {
    title: "Silicon Valley Speaker",
    institution: "Bay Area · USA",
    featured: true
  }]
}, {
  year: "2025",
  entries: [{
    title: "CEO Club Speaker",
    institution: "Hyderabad"
  }]
}];
ledgerByYear.flatMap((y) => y.entries.map((e) => ({
  ...e,
  year: y.year
})));
const $$splitComponentImporter$9 = () => import("./news-1B5u5cnN.js");
const description$8 = "Press coverage of Sushanth Paatnaik, including older coverage under the spellings Susant Pattnaik and Sushant Pattnaik.";
const Route$9 = createFileRoute("/news")({
  component: lazyRouteComponent($$splitComponentImporter$9, "component"),
  head: () => ({
    meta: [{
      title: "Press & News | Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$8
    }, {
      property: "og:title",
      content: "News · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Selected dispatches from the press, the wires, and the conference circuit."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/news"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/news"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "News & Media · Sushanth Paatnaik",
      description: description$8,
      path: "/news"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "News",
      path: "/news"
    }]))]
  })
});
const imgGraphacrete = "/assets/graphacrete-UZNp1g4b.webp";
const imgThermalPaste = "/assets/thermal-paste-CYsTRJw5.webp";
const imgGrapheneFabric = "/assets/graphene-fabric-CCH8IXMd.webp";
const imgGraffisol = "/assets/graffisol-C0Nn8IRr.webp";
const imgCeraphene = "/assets/ceraphene-BlmAZqmL.webp";
const imgHdgpe = "/assets/hdgpe-Cx7dVUEK.webp";
const imgGraphenodes = "/assets/graphenodes-CBzTYBGo.webp";
const imgCoalorix = "/assets/coalorix-zOrep6ws.webp";
const imgAquamax = "/assets/aquamax-qpSko6zh.webp";
const imgIgnitronD = "/assets/ignitron-d-X92Xyt1N.webp";
const imgIgnitronP = "/assets/ignitron-p-v1rE30ai.webp";
const imgLubritron = "/assets/lubritron-De8JSTFJ.webp";
const imgBitumax = "/assets/bitumax-ceZq7ENU.webp";
const imgRustene = "/assets/rustene-BbHytSkt.webp";
const imgPyronex = "/assets/pyronex-X7dvlHVf.webp";
const imgGraphyre = "/assets/graphyre-Dj1vndUt.webp";
const imgGraphosite = "/assets/graphosite-EK6N9mPr.webp";
const imgThermaphene = "/assets/thermaphene-ByIrGUvb.webp";
const imgArmophene = "/assets/armophene-DPB3gQcg.webp";
const imgGryogen = "/assets/gryogen-VcJE7pTq.webp";
const imgHydrocell = "/assets/hydrocell-xC-WVL4U.webp";
const imgMariphene = "/assets/mariphene-BWWrhQcA.webp";
const imgAerophenter = "/assets/aerophenter-CshqMusp.webp";
const imgVitraphene = "/assets/vitraphene-CyNhqm8f.webp";
const imgVoltaphene = "/assets/voltaphene-DMpfrEcV.webp";
const cutGraphacrete = "/assets/graphacrete-Dba_yN9Y.webp";
const cutThermalPaste = "/assets/thermal-paste-CVePx8Af.webp";
const cutGrapheneFabric = "/assets/graphene-fabric-CbIgbjMb.webp";
const cutGraffisol = "/assets/graffisol-Dvs64EGU.webp";
const cutCeraphene = "/assets/ceraphene-UT04dtv4.webp";
const cutHdgpe = "/assets/hdgpe-B64eDfpX.webp";
const cutGraphenodes = "/assets/graphenodes-C_ZAFk5z.webp";
const cutCoalorix = "/assets/coalorix-DpiC4T7y.webp";
const cutAquamax = "/assets/aquamax-C6oUsetz.webp";
const cutIgnitronD = "/assets/ignitron-d-DFjiENuU.webp";
const cutIgnitronP = "/assets/ignitron-p-shL341Jn.webp";
const cutLubritron = "/assets/lubritron-BPx1Wo-k.webp";
const cutBitumax = "/assets/bitumax-DV9Q8Lh8.webp";
const cutRustene = "/assets/rustene-B2lpnOME.webp";
const cutPyronex = "/assets/pyronex-xF3Y37XB.webp";
const cutGraphyre = "/assets/graphyre-C-dSjc1k.webp";
const cutGraphosite = "/assets/graphosite-CSufcyez.webp";
const cutThermaphene = "/assets/thermaphene-IPG174jI.webp";
const cutArmophene = "/assets/armophene-C0qY_G1b.webp";
const cutGryogen = "/assets/gryogen-DQ9irI9B.webp";
const cutHydrocell = "/assets/hydrocell-yk43EIBG.webp";
const cutMariphene = "/assets/mariphene-k57cxSHy.webp";
const cutAerophenter = "/assets/aerophenter-DvYtOSFi.webp";
const cutVitraphene = "/assets/vitraphene-Bu_ea8P7.webp";
const cutVoltaphene = "/assets/voltaphene-D9oqRUiC.webp";
const appGraphacrete = "/assets/graphacrete-n3HWMFes.webp";
const sceneGraphacrete = "/assets/graphacrete-F0cGU1Zh.webp";
const sceneGraffisol = "/assets/graffisol-Bdf7MW1N.webp";
const sceneCeraphene = "/assets/ceraphene-DV8nkk2M.webp";
const sceneHdgpe = "/assets/hdgpe-D1Ea3cgg.webp";
const sceneGraphenodes = "/assets/graphenodes-CzmM_qaV.webp";
const sceneThermene = "/assets/thermal-paste-CRHGotI3.webp";
const sceneTexaphene = "/assets/graphene-fabric-CwHDApvu.webp";
const sceneIgnitronD = "/assets/ignitron-d-CpOg1gI8.webp";
const sceneCoalorix = "/assets/coalorix-BF_3sM_C.webp";
const sceneAquamax = "/assets/aquamax-DbcHfOB-.webp";
const sceneIgnitronP = "/assets/ignitron-p-DDiIHQLq.webp";
const sceneLubritron = "/assets/lubritron-DQlAQjlm.webp";
const sceneRustene = "/assets/rustene-DSQ3bps5.webp";
const sceneGryogen = "/assets/gryogen-C_whN3gR.webp";
const sceneMariphene = "/assets/mariphene-DBpKoXqM.webp";
const sceneAerophenter = "/assets/aerophenter-CwsJbcp9.webp";
const sceneVitraphene = "/assets/vitraphene-q4bzR-3J.webp";
const sceneVoltaphene = "/assets/voltaphene-Dh1Yozyd.webp";
const sceneArmophene = "/assets/armophene-CHOKFEBb.webp";
const sceneHydrocell = "/assets/hydrocell-VHv2ika_.webp";
const sceneGraphyre = "/assets/graphyre-DZsktWNH.webp";
const sceneGraphosite = "/assets/graphosite-Ca42VNs0.webp";
const sceneThermaphene = "/assets/thermaphene-DVRH29zX.webp";
const scenePyronex = "/assets/pyronex-AFSMwuu1.webp";
const appThermalPaste = "/assets/thermal-paste-CRTVolzR.webp";
const appGrapheneFabric = "/assets/graphene-fabric-D-4rfJu1.webp";
const appGraffisol = "/assets/graffisol-BYxaU7wF.webp";
const appCeraphene = "/assets/ceraphene-AjU_VSEn.webp";
const appHdgpe = "/assets/hdgpe-Cu_n6jKi.webp";
const appGraphenodes = "/assets/graphenodes-kJ0BLHYV.webp";
const appCoalorix = "/assets/coalorix-DSDDE0Ln.webp";
const appAquamax = "/assets/aquamax-BZFQ9L3V.webp";
const appIgnitronD = "/assets/ignitron-d-13WzI_cJ.webp";
const appIgnitronP = "/assets/ignitron-p-Bhp5QyKz.webp";
const appLubritron = "/assets/lubritron-CPRGv66m.webp";
const appBitumax = "/assets/bitumax-CbV9u7QG.webp";
const sceneBitumax = "/assets/bitumax-BtGYaN0z.webp";
const appRustene = "/assets/rustene-DXNnftMA.webp";
const appPyronex = "/assets/pyronex-BtAG32aD.webp";
const appGraphyre = "/assets/graphyre-C1bzlqgT.webp";
const appGraphosite = "/assets/graphosite-W52s6-5D.webp";
const appThermaphene = "/assets/thermaphene-DYU7tAhh.webp";
const appArmophene = "/assets/armophene-BcbNgyiJ.webp";
const appGryogen = "/assets/gryogen-CyEzDWi1.webp";
const appHydrocell = "/assets/hydrocell-QL-AU4Op.webp";
const appMariphene = "/assets/mariphene-BdfcMAhu.webp";
const appAerophenter = "/assets/aerophenter-E9_pQWv4.webp";
const appVitraphene = "/assets/vitraphene-HfhOmLd4.webp";
const appVoltaphene = "/assets/voltaphene-juwfIHBZ.webp";
const items = [
  {
    title: "Graphacrete",
    stage: "Commercial",
    domain: "Construction · Cement",
    status: "Patent · Field-deployed",
    metric: "49.5 MPa · −40 kg/m³ cement",
    body: "Graphene nano-platelet admixture transforming standard concrete into a high-performance material.",
    img: imgGraphacrete,
    cutout: cutGraphacrete,
    application: appGraphacrete,
    scene: sceneGraphacrete,
    sceneFit: "cover",
    featured: true
  },
  {
    title: "Graffisol",
    stage: "Commercial",
    domain: "Solar · Coatings",
    status: "Patent · Field-deployed",
    metric: "+10–12% annual yield",
    body: "Solar coating delivering higher annual yield, panel cooling and hydrophobic self-cleaning.",
    img: imgGraffisol,
    cutout: cutGraffisol,
    application: appGraffisol,
    scene: sceneGraffisol,
    sceneFit: "cover",
    featured: true
  },
  {
    title: "Ceraphene",
    stage: "Commercial",
    domain: "Ceramics · Coatings",
    status: "Patent · Retail",
    metric: "10H · ₹5,000",
    body: "Graphene-enhanced ceramic coating with 10H hardness at one-third the price of premium options.",
    img: imgCeraphene,
    cutout: cutCeraphene,
    application: appCeraphene,
    scene: sceneCeraphene,
    sceneFit: "cover"
  },
  {
    title: "HD-G-PE",
    stage: "Commercial",
    domain: "Polymers · Masterbatch",
    status: "Patent · Industrial",
    metric: "+30% tensile · 100× barrier",
    body: "Graphene masterbatch. A drop-in dosage for stronger, longer-lasting polymers.",
    img: imgHdgpe,
    cutout: cutHdgpe,
    application: appHdgpe,
    scene: sceneHdgpe,
    sceneFit: "cover"
  },
  {
    title: "Graphenode",
    stage: "Commercial",
    domain: "Energy Storage · Electrodes",
    status: "Patent · Cell trials",
    metric: "Higher density · longer cycles",
    body: "Next-gen graphene polymer cathode and anode materials for high-density batteries.",
    img: imgGraphenodes,
    cutout: cutGraphenodes,
    application: appGraphenodes,
    scene: sceneGraphenodes,
    sceneFit: "cover"
  },
  /* Both co-developed with Monoatom Labs, and the only two programmes here that
     arrived with a single photograph instead of three. An earlier pass filled
     their application slot by re-cropping and regrading that one bench macro,
     so the panel showed the product photograph twice, the second time
     mislabelled "Application". Both fakes were deleted and the slot left empty
     rather than papered over.
      Both now have a real field frame — Thermene's compound spread on a cold
     plate as it is seated onto a power-module assembly, Texaphene's treated
     cloth running the rollers on a textile finishing line — so the slot is back
     on each. (Thermene, not Thermaphene: the names were swapped after this
     comment was first written, and Thermaphene is now the R&D smart textile
     further down.) If a future entry arrives without one, leave `application` off and
     let the panel drop the frame. Do not reach for `img`: that is what produced
     the duplicate. */
  {
    title: "Thermene",
    stage: "Pilot",
    domain: "Thermal · Interfaces",
    status: "Co-developed · Monoatom · Industrial pilot",
    metric: "Copper-class conductivity",
    body: "Graphene-loaded thermal interface compound. Pulls heat out of the contact area and spreads it laterally rather than letting it pool, at a bond line thin enough to keep interface resistance low, so an aluminium heat sink carries a duty specified for copper.",
    img: imgThermalPaste,
    cutout: cutThermalPaste,
    application: appThermalPaste,
    scene: sceneThermene,
    sceneFit: "cover"
  },
  {
    title: "Texaphene",
    stage: "Pilot",
    domain: "Textiles · Functional",
    status: "Co-developed · Monoatom · Industrial pilot",
    metric: "Function survives the wash",
    body: "Graphene-infused technical cotton. Graphene oxide and reduced graphene oxide are bonded directly into 100% cotton, so antimicrobial, anti-odour, antistatic and ESD protection are built into the cloth rather than coated onto it.",
    img: imgGrapheneFabric,
    cutout: cutGrapheneFabric,
    application: appGrapheneFabric,
    scene: sceneTexaphene,
    sceneFit: "cover"
  },
  {
    title: "Ignitron D",
    stage: "Commercial",
    domain: "Mobility · Combustion",
    status: "Patent · Fleet trial",
    metric: "Up to 25% fuel-economy gain reported in selected trials",
    body: "Graphene-enhanced diesel combustion optimization technology for industrial fleets, logistics systems, and heavy-duty engines.",
    img: imgIgnitronD,
    cutout: cutIgnitronD,
    application: appIgnitronD,
    scene: sceneIgnitronD,
    sceneFit: "cover",
    specs: [{
      k: "Fuel Savings",
      v: "Up to 25%",
      note: "Best observed, partner-reported trials"
    }, {
      k: "Emissions",
      v: "Up to 20%",
      note: "PM, CO and HC in selected trials"
    }, {
      k: "Dose",
      v: "0.05%",
      note: "Optimized additive integration"
    }],
    positioning: "Graphene-enhanced diesel combustion optimization technology for industrial fleets, logistics systems, and heavy-duty engines.",
    applicationContext: ["Heavy commercial vehicles", "Logistics infrastructure", "Mining / fleet systems", "Industrial diesel engines"]
  },
  {
    title: "Coalorix",
    stage: "Pilot",
    domain: "Thermal Power · Combustion",
    status: "Plant pilot",
    metric: "8–15% thermal efficiency target, in pilot",
    body: "Nano-engineered coal combustion optimization technology for thermal plants, industrial furnaces, and energy infrastructure.",
    img: imgCoalorix,
    cutout: cutCoalorix,
    application: appCoalorix,
    scene: sceneCoalorix,
    sceneFit: "cover",
    featured: true,
    specs: [{
      k: "Coal Savings",
      v: "8–15%",
      note: "Pilot pathway target, not yet results"
    }, {
      k: "Emissions",
      v: "Lower",
      note: "SOx and slagging, pilot target; no figure published"
    }, {
      k: "Dose",
      v: "0.01%",
      note: "Combustion optimization integration"
    }],
    positioning: "Nano-engineered coal combustion optimization technology for thermal plants, industrial furnaces, and energy infrastructure.",
    applicationContext: ["Thermal power plants", "Industrial combustion systems", "Boiler / furnace optimization", "Energy-efficiency infrastructure"]
  },
  {
    title: "Aquamax",
    stage: "R&D",
    domain: "Water · Recovery",
    status: "Innovation pipeline · Grafillium",
    metric: "Targets only, nothing quantified yet",
    body: "Plume-abatement and water-recovery platform co-developed with Grafillium for high-temperature exhaust stacks, at innovation-pipeline stage. No recovery figures are published yet; outcomes depend on operating conditions and on-site validation.",
    img: imgAquamax,
    cutout: cutAquamax,
    application: appAquamax,
    scene: sceneAquamax,
    sceneFit: "cover",
    featured: true
  },
  {
    title: "Ignitron P",
    stage: "Pilot",
    domain: "Mobility · Combustion",
    status: "Field pilot",
    metric: "15% combustion efficiency improvement",
    body: "Advanced petrol-engine fuel optimization technology engineered for cleaner ignition and enhanced combustion stability.",
    img: imgIgnitronP,
    cutout: cutIgnitronP,
    application: appIgnitronP,
    scene: sceneIgnitronP,
    sceneFit: "cover",
    specs: [{
      k: "Fuel Savings",
      v: "15%",
      note: "Combustion efficiency improvement"
    }, {
      k: "Emissions",
      v: "10%",
      note: "Reduced emissions output"
    }, {
      k: "Dose",
      v: "0.2%",
      note: "Optimized additive integration"
    }],
    positioning: "Advanced petrol-engine fuel optimization technology engineered for cleaner ignition and enhanced combustion stability.",
    applicationContext: ["Automotive systems", "Petrol-engine optimization", "Mobility platforms", "Fuel-performance enhancement"]
  },
  {
    title: "Lubritron",
    stage: "Pilot",
    domain: "Tribology · Lubricants",
    status: "Industrial pilot",
    metric: "Up to 6% fuel savings reported in pilot testing",
    body: "Nano-enabled molecular engine oil additive for all engine types, improving fuel efficiency, reducing engine wear and extending oil life.",
    img: imgLubritron,
    cutout: cutLubritron,
    application: appLubritron,
    scene: sceneLubritron,
    sceneFit: "cover",
    specs: [{
      k: "Fuel Savings",
      v: "Up to 6%",
      note: "3–6% range, partner-reported field testing"
    }, {
      k: "Wear Reduction",
      v: "Up to 40%",
      note: "Partner claim, supporting protocols pending"
    }, {
      k: "Oil Life",
      v: "Up to 50%",
      note: "Partner claim, supporting protocols pending"
    }, {
      k: "Dose",
      v: "0.2%",
      note: "Optimized lubricant additive integration"
    }],
    positioning: "Molecular engine oil additive for all engine types, designed to improve fuel efficiency, reduce engine wear, and extend oil life.",
    applicationContext: ["All engine types", "Petrol engines", "Diesel engines", "Two-stroke engines"]
  },
  {
    title: "Rustene",
    stage: "Pilot",
    domain: "Coatings · Corrosion",
    status: "Industrial pilot",
    metric: "Multi-year corrosion shield",
    body: "Graphene-based anti-corrosion shield for steel, marine and industrial assets.",
    img: imgRustene,
    cutout: cutRustene,
    application: appRustene,
    scene: sceneRustene,
    sceneFit: "cover"
  },
  {
    title: "Gryogen",
    stage: "Pilot",
    domain: "Hydrogen · Membranes",
    status: "Membrane trial",
    metric: "Selective H₂ separation",
    body: "Graphene-based hydrogen-separation membrane for clean fuel production.",
    img: imgGryogen,
    cutout: cutGryogen,
    application: appGryogen,
    scene: sceneGryogen,
    sceneFit: "cover"
  },
  {
    title: "Mariphene",
    stage: "Pilot",
    domain: "Water · Desalination",
    status: "Membrane trial",
    metric: "Low-energy desalination",
    body: "Graphene desalination membrane for high-throughput, low-energy water production.",
    img: imgMariphene,
    cutout: cutMariphene,
    application: appMariphene,
    scene: sceneMariphene,
    sceneFit: "cover"
  },
  {
    title: "Aerophenter",
    stage: "Pilot",
    domain: "Atmospheric Water",
    status: "Prototype field-trial",
    metric: "Water from air",
    body: "Atmospheric water harvesting using graphene-engineered surfaces.",
    img: imgAerophenter,
    cutout: cutAerophenter,
    application: appAerophenter,
    scene: sceneAerophenter,
    sceneFit: "cover"
  },
  {
    title: "Vitraphene",
    stage: "Pilot",
    domain: "Composites · Fibres",
    status: "Composite pilot",
    metric: "Stronger glass fibres",
    body: "Reinforced graphene glass fibres for stronger composites and structures.",
    img: imgVitraphene,
    cutout: cutVitraphene,
    application: appVitraphene,
    scene: sceneVitraphene,
    sceneFit: "cover"
  },
  {
    title: "Voltaphene",
    stage: "Commercial",
    domain: "Grid Storage",
    status: "Commercial supply",
    metric: "Grid-scale storage",
    body: "Graphene-enabled energy storage systems for grid and mobility applications.",
    img: imgVoltaphene,
    cutout: cutVoltaphene,
    application: appVoltaphene,
    scene: sceneVoltaphene,
    sceneFit: "cover"
  },
  {
    title: "Armophene",
    stage: "R&D",
    domain: "Defence · Ballistics",
    status: "R&D · Bench",
    metric: "Lighter than steel armour",
    body: "Next-generation graphene ballistics. Lighter, stronger personal and vehicle armour.",
    img: imgArmophene,
    cutout: cutArmophene,
    application: appArmophene,
    scene: sceneArmophene,
    sceneFit: "cover",
    featured: true
  },
  {
    title: "Hydrocell",
    stage: "R&D",
    domain: "Hydrogen · Fuel Cell",
    status: "R&D · Bench",
    metric: "Zero-emission · high power density",
    body: "Graphene-enhanced hydrogen fuel cell stack for clean mobility and stationary power.",
    img: imgHydrocell,
    cutout: cutHydrocell,
    application: appHydrocell,
    scene: sceneHydrocell,
    sceneFit: "cover",
    featured: true
  },
  {
    title: "Bitumax",
    stage: "R&D",
    domain: "Infrastructure · Bitumen",
    status: "Innovation pipeline · Grafillium",
    metric: "Targets only, nothing quantified yet",
    body: "Nano-reinforcement additive co-developed with Grafillium, dosed into the bitumen binder rather than blended into finished asphalt, at innovation-pipeline stage. Targets longer road lifespan; no quantified figures are published yet.",
    img: imgBitumax,
    cutout: cutBitumax,
    application: appBitumax,
    scene: sceneBitumax,
    sceneFit: "cover"
  },
  {
    title: "Pyronex",
    stage: "R&D",
    domain: "Coatings · Multifunctional",
    status: "Innovation pipeline · Grafillium",
    metric: "Fire · Heat · UV · Microbe shield",
    body: "Multi-function paint additive co-developed with Grafillium, at innovation-pipeline stage. Targets fire resistance, infrared rejection and antimicrobial action in one coat; these are mandate targets, nothing quantified published yet.",
    img: imgPyronex,
    cutout: cutPyronex,
    application: appPyronex,
    scene: scenePyronex,
    sceneFit: "cover"
  },
  {
    title: "Graphyre",
    stage: "R&D",
    domain: "Mobility · Tyres",
    status: "R&D · Compound",
    metric: "Longer life · better grip",
    body: "Reinforced performance tyres with graphene for grip, mileage and rolling efficiency.",
    img: imgGraphyre,
    cutout: cutGraphyre,
    application: appGraphyre,
    scene: sceneGraphyre,
    sceneFit: "cover"
  },
  {
    title: "Graphosite",
    stage: "R&D",
    domain: "Composites · Structural",
    status: "R&D · Bench",
    metric: "Ultra-light · ultra-strong",
    body: "Structural graphene composites for ultra-light, ultra-strong applications.",
    img: imgGraphosite,
    cutout: cutGraphosite,
    application: appGraphosite,
    scene: sceneGraphosite,
    sceneFit: "cover"
  },
  {
    title: "Thermaphene",
    stage: "R&D",
    domain: "Smart Textiles",
    status: "R&D · Bench",
    metric: "Active thermal regulation",
    body: "Smart thermal fabrics that regulate body temperature using graphene.",
    img: imgThermaphene,
    cutout: cutThermaphene,
    application: appThermaphene,
    scene: sceneThermaphene,
    sceneFit: "cover"
  }
];
const $$splitComponentImporter$8 = () => import("./innovations-Dpot_D6F.js");
const description$7 = "25 graphene and nanomaterial programmes across construction, energy, water, hydrogen, mobility, storage and armour, from bench R&D to field deployment, led by Sushanth Paatnaik with the Monoatom Labs R&D team.";
const Route$8 = createFileRoute("/innovations")({
  component: lazyRouteComponent($$splitComponentImporter$8, "component"),
  head: () => ({
    meta: [{
      title: "25 Graphene & Nanomaterial Innovations | Sushanth Paatnaik, Graphene Innovator"
    }, {
      name: "description",
      content: description$7
    }, {
      property: "og:title",
      content: "Innovations · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "From Graphacrete and Graffisol to Voltaphene and Armophene. 25 graphene innovations across commercial, pilot and R&D stages."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/innovations"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/innovations"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "Innovations · Sushanth Paatnaik",
      description: description$7,
      path: "/innovations"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Innovations",
      path: "/innovations"
    }])), ldJsonScript({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Innovations Catalogue",
      url: `${SITE_URL}/innovations`,
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Thing",
          name: it.title,
          description: `${it.domain}: ${it.body}`
        }
      }))
    })]
  })
});
const $$splitComponentImporter$7 = () => import("./evidence-standards-G8wt5Otc.js");
const description$6 = "How every claim across the Innovations catalogue is graded. Development stage, evidence labels and patent status explained, so a claim's confidence level is never left to guesswork.";
const Route$7 = createFileRoute("/evidence-standards")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
  head: () => ({
    meta: [{
      title: "Evidence & Development-Stage Standards | Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$6
    }, {
      property: "og:title",
      content: "Evidence & Development-Stage Standards · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "A plain-language reference for how development stage and evidence labels are applied across the 25-technology Innovations catalogue."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/evidence-standards"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/evidence-standards"
    }],
    scripts: [ldJsonScript(webPageSchema({
      name: "Evidence & Development-Stage Standards",
      description: description$6,
      path: "/evidence-standards"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Innovations",
      path: "/innovations"
    }, {
      name: "Evidence & Development-Stage Standards",
      path: "/evidence-standards"
    }]))]
  })
});
const $$splitComponentImporter$6 = () => import("./essays-1oODzbTn.js");
const essays = [{
  slug: "engineering-with-empathy",
  number: "01",
  date: "October 2024",
  readTime: "4 min read",
  title: "On engineering with empathy",
  pull: "The most important specification on any drawing I make is the human being it is meant for.",
  description: "Why the wheelchair I built at sixteen taught me about deep-tech, dignity, and building for someone, not an audience."
}, {
  slug: "graphene-and-the-next-century",
  number: "02",
  date: "January 2026",
  readTime: "6 min read",
  title: "On graphene and the next century",
  pull: "India does not need to follow the silicon century. We can lead the carbon one.",
  description: "A note on why graphene, produced cleanly and at scale, is the material India is in the best position to get right this decade."
}, {
  slug: "staying-a-beginner",
  number: "03",
  date: "August 2025",
  readTime: "3 min read",
  title: "On staying a beginner",
  pull: "I have been awarded six times by the President. I still feel most useful in a workshop, holding a screwdriver.",
  description: "On recognitions as lagging indicators, and why curiosity is the only honest currency a builder has."
}];
const description$5 = "Long-form notes on graphene, the carbon century, engineering with empathy and the discipline of invention.";
const Route$6 = createFileRoute("/essays")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component"),
  head: () => ({
    meta: [{
      title: "Essays on Graphene, Engineering & Invention | Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$5
    }, {
      property: "og:title",
      content: "Essays · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Editorial notes on deep-tech, graphene, and the discipline of invention, from inventor and founder Sushanth Paatnaik."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/essays"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/essays"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "Essays · Sushanth Paatnaik",
      description: description$5,
      path: "/essays"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Essays",
      path: "/essays"
    }]))]
  })
});
const $$splitComponentImporter$5 = () => import("./engage-BdMn9AEA.js");
const description$4 = "Industrial collaboration, deep-tech advisory and mentorship, research partnerships and speaking - engage Sushanth Paatnaik on graphene, advanced materials and company building.";
const Route$5 = createFileRoute("/engage")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
  head: () => ({
    meta: [{
      title: "Work With Sushanth Paatnaik | Deep-Tech Advisor, Mentor & Research Collaborator"
    }, {
      name: "description",
      content: description$4
    }, {
      property: "og:title",
      content: "Engage · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Collaboration across industry, research, ventures, speaking and global partnerships. By invitation, and run directly."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/engage"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/engage"
    }],
    scripts: [ldJsonScript(webPageSchema({
      name: "Engage · Sushanth Paatnaik",
      description: description$4,
      path: "/engage"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Engage",
      path: "/engage"
    }]))]
  })
});
const $$splitComponentImporter$4 = () => import("./early-works-Dzb823xH.js");
const description$3 = "The six student-years inventions of Sushanth Paatnaik: the breath-operated wheelchair Enabler, Rectofit, Super Sense, Powergen, Sol-Ka and She Watch - each recognised with an Indian Presidential Award.";
const Route$4 = createFileRoute("/early-works")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  head: () => ({
    meta: [{
      title: "Early Works (2008-2013) | Six Award-Winning Inventions - Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$3
    }, {
      property: "og:title",
      content: "Early Works · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Six original devices built between ages 15 and 20. These student innovations earned six Presidential Awards."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/early-works"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/early-works"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "CollectionPage",
      name: "Early Works · Sushanth Paatnaik",
      description: description$3,
      path: "/early-works"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Early Works",
      path: "/early-works"
    }]))]
  })
});
const $$splitComponentImporter$3 = () => import("./contact-iIqeyBTD.js");
const description$2 = "Direct line to Sushanth Paatnaik. Selective access for partnerships, capital, research collaboration, advisory and press. Every message is read and triaged personally.";
const Route$3 = createFileRoute("/contact")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  head: () => ({
    meta: [{
      title: "Contact Sushanth Paatnaik"
    }, {
      name: "description",
      content: description$2
    }, {
      property: "og:title",
      content: "Contact · Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "A founder-access interface. Direct, restrained, and personally triaged."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/contact"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/contact"
    }],
    scripts: [ldJsonScript(webPageSchema({
      type: "ContactPage",
      name: "Contact · Sushanth Paatnaik",
      description: description$2,
      path: "/contact"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "Contact",
      path: "/contact"
    }]))]
  })
});
const $$splitComponentImporter$2 = () => import("./about-ytsXKymd.js");
const description$1 = "The journey of Sushanth Paatnaik: from a breath-powered wheelchair at 16 to six deep-tech ventures in graphene, nanomaterials, technology transfer and deep-tech capital. IISER Bhopal, six Presidential Awards.";
const Route$2 = createFileRoute("/about")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
  head: () => ({
    meta: [{
      title: "About Sushanth Paatnaik | Deep-Tech Founder, Inventor & Materials Entrepreneur"
    }, {
      name: "description",
      content: description$1
    }, {
      property: "og:title",
      content: "About Sushanth Paatnaik"
    }, {
      property: "og:description",
      content: "Inventor, founder, and six-time Indian Presidential awardee. The philosophy and journey behind the work."
    }, {
      property: "og:type",
      content: "website"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/about"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/about"
    }],
    scripts: [ldJsonScript({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      // The same three Q&As, verbatim, as the visible "Questions" section
      // at the end of this page. FAQ structured data must mirror visible
      // copy or it is spam.
      mainEntity: [{
        "@type": "Question",
        name: "Who is Sushanth Paatnaik?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sushanth Paatnaik is an Indian inventor and deep-tech founder working on graphene and nanomaterials. He is a six-time Indian Presidential awardee (2008-2013), was featured in MIT Technology Review's Top 10 (2010), and is a TED@Bangalore speaker and the founder of Monoatom Labs, Grafillium, SPI Industries, InThinks and Starunico Capital."
        }
      }, {
        "@type": "Question",
        name: "Is Sushanth Paatnaik the same person as Susant Pattnaik / Sushant Pattnaik?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Older press coverage (2008-2013) often spelled the name Susant Pattnaik or Sushant Pattnaik; both refer to the same inventor."
        }
      }, {
        "@type": "Question",
        name: "What does Sushanth Paatnaik work on today?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Graphene and advanced nanomaterials across concrete, solar, batteries, ceramics, polymers, water and energy storage, developed with the Monoatom Labs R&D team and carried to industry through six ventures."
        }
      }]
    }), ldJsonScript(webPageSchema({
      name: "About Sushanth Paatnaik",
      description: description$1,
      path: "/about"
    })), ldJsonScript(breadcrumbSchema([{
      name: "Home",
      path: "/"
    }, {
      name: "About",
      path: "/about"
    }]))]
  })
});
const $$splitComponentImporter$1 = () => import("./index-DoV7u0CN.js").then((n) => n.i);
const description = "Sushanth Paatnaik is an Indian inventor and deep-tech founder. Six-time Indian Presidential awardee, featured in MIT Technology Review's Top 10 (2010), TED speaker. Building graphene and nanomaterial companies from India for the world.";
const Route$1 = createFileRoute("/")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  head: () => ({
    meta: [{
      title: "Sushanth Paatnaik | Inventor & Deep-Tech Founder - Graphene, Nanomaterials, India"
    }, {
      name: "description",
      content: description
    }, {
      property: "og:title",
      content: "Sushanth Paatnaik | Inventor & Deep-Tech Founder"
    }, {
      property: "og:description",
      content: description
    }, {
      property: "og:type",
      content: "profile"
    }, {
      property: "profile:first_name",
      content: "Sushanth"
    }, {
      property: "profile:last_name",
      content: "Paatnaik"
    }, {
      property: "og:url",
      content: "https://sushanthpaatnaik.com/"
    }, {
      property: "og:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }, {
      name: "twitter:card",
      content: "summary_large_image"
    }, {
      name: "twitter:image",
      content: "https://sushanthpaatnaik.com/social-preview.webp"
    }],
    links: [{
      rel: "canonical",
      href: "https://sushanthpaatnaik.com/"
    }],
    scripts: [
      ldJsonScript(webPageSchema({
        type: "WebSite",
        name: "Sushanth Paatnaik",
        description,
        path: "/"
      })),
      // Every answer reuses copy the site already publishes (home description,
      // ventures, recognitions, engage). No new claims.
      ldJsonScript({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [{
          "@type": "Question",
          name: "Who is Sushanth Paatnaik?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sushanth Paatnaik is an Indian inventor and deep-tech founder. Six-time Indian Presidential awardee, featured in MIT Technology Review's Top 10 (2010), TED speaker. Building graphene and nanomaterial companies from India for the world."
          }
        }, {
          "@type": "Question",
          name: "What companies has Sushanth Paatnaik founded?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "He is founder or co-founder of six operating companies, including Monoatom Labs (graphene manufacturing), Grafillium (eco nano-additives), SPI Industries (external industrial R&D) and InThinks, and holds advisory roles across industry, materials and climate."
          }
        }, {
          "@type": "Question",
          name: "What recognition has Sushanth Paatnaik received?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Six Indian Presidential awards (2008-2013), MIT Technology Review Top 10 feature (2010), Intel IRIS Best Popular Invention (2010), INK Talks Fellow (2010), NASA recognition (2011), TED@Bangalore speaker (2012), and MIT Fab-10 and Fab-11 awards (2013-14)."
          }
        }, {
          "@type": "Question",
          name: "How can companies work with Sushanth Paatnaik?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "As a deep-tech advisor, mentor and research collaborator, through the engage and contact pages on sushanthpaatnaik.com."
          }
        }]
      })
    ]
  })
});
const $$splitComponentImporter = () => import("./essays_._slug-CvVDqD9s.js");
const $$splitErrorComponentImporter = () => import("./essays_._slug-BHMN9DQn.js");
const $$splitNotFoundComponentImporter = () => import("./essays_._slug-BvJ3CcKd.js");
const essayBodies = {
  "engineering-with-empathy": {
    slug: "engineering-with-empathy",
    number: "01",
    date: "October 2024",
    readTime: "4 min read",
    title: "On engineering with empathy",
    description: "The most important specification on any drawing I make is the human being it is meant for.",
    sections: [{
      heading: "A man asking for water",
      paragraphs: ["I learned the lesson at sixteen, watching a man with locked-in syndrome try to ask for water. He could move two muscles: his eyebrows and his diaphragm. The room was full of caring people who could not hear him.", "The wheelchair I built him wasn't elegant. It was a breath-pressure sensor wired to a relay, taped to a frame that I welded badly in a workshop borrowed for the weekend. But for the first time in years, he could move himself toward the glass.", "That afternoon changed what I thought engineering was for. Until then I had treated it as optimisation: more performance out of less material, less power, less time. After that afternoon I understood that the performance was only ever the means. What he actually needed back was the ability to act on his own."]
    }, {
      heading: "Why this still organises my work",
      paragraphs: ["Every venture I have built since has begun with the same question: who is this for, and what does dignity feel like for them?", "In materials science, that question becomes: which sectors are still using carbon-intensive composites because nothing better has scaled? In energy, it becomes: which communities are still spending nine percent of their income on cooking fuel because the grid hasn't reached them? In assistive technology, it becomes the question I started with, and still, fifteen years later, the one I'm proudest to answer well.", "The deep-tech world likes to romanticise the science. The science is necessary. It is not, by itself, the work."]
    }, {
      heading: "The discipline of building for one person",
      paragraphs: ["There is a strange honesty that comes from building for one specific person. You cannot hide behind market segments or addressable opportunities. The prototype either gives them what they could not have before, or it does not.", "That clarity is, I think, why most of the things I have built that ended up mattering started as one-offs. The breath wheelchair. The off-grid water purifier. The tactile interface for a blind chemistry student. None of them were built for a market. All of them, eventually, found one.", "If there is a single rule I would give a young innovator, it is this: find one person whose life would change if your idea worked, and build the first version for them. The market, when it arrives, will arrive carrying their fingerprints."]
    }]
  },
  "graphene-and-the-next-century": {
    slug: "graphene-and-the-next-century",
    number: "02",
    date: "January 2026",
    readTime: "6 min read",
    title: "On graphene and the next century",
    description: "India does not need to follow the silicon century. We can lead the carbon one.",
    sections: [{
      heading: "A century built on a single sheet",
      paragraphs: ["Silicon defined the second half of the twentieth century, not because it was a miraculous element, but because we learned, slowly and expensively, to manufacture it at staggering purity and scale. The trillion-dollar industries that followed were downstream of that learning curve.", "Graphene is, today, where silicon was in 1958. The science is settled. The applications are emerging. The manufacturing is not yet routine. Whoever solves the manufacturing (cleanly, at scale, at a price industry can absorb) gets to write the rules of the next industrial vocabulary."]
    }, {
      heading: "What graphene unlocks",
      paragraphs: ["A single layer of carbon atoms in a hexagonal lattice does, casually, things that the rest of the periodic table struggles with:"],
      bullets: ["Energy storage: batteries that charge in minutes, not hours, with cycle lives counted in tens of thousands.", "Composites with the strength of steel at a fraction of the weight, opening aviation, automotive and infrastructure to genuinely lower carbon footprints.", "For water and air, selective membranes that filter out pathogens, salts and pollutants at energy budgets the desalination industry currently considers science fiction.", "Sensors capable of single-molecule detection, sensitive enough to redesign how we think about diagnostics and environmental monitoring."]
    }, {
      paragraphs: ["None of these is speculative anymore. All of them are bottlenecked by the same constraint: how do you produce kilogram-scale, then ton-scale, then continent-scale graphene without re-creating the carbon problem you set out to solve?"]
    }, {
      heading: "Why India, and why now",
      paragraphs: ["India has the three things this requires. We have the talent: a generation of materials chemists, electrochemists and process engineers trained in our IITs, IISERs and CSIR labs. We have the demand, a domestic market that needs cleaner energy, lighter vehicles, better water and stronger infrastructure simultaneously. And we have the urgency of a climate ledger that does not allow us the slow, polluting industrial path the West took to get rich.", "What we now need is the patience. Materials science is a decade-long discipline. Venture capital is an annual one. Bridging that gap, through patient capital, public–private programmes and founders willing to spend their thirties on a single problem, is the strategic question of this decade."]
    }, {
      heading: "A quiet wager",
      paragraphs: ["I have spent the last several years, with my co-founders, betting on exactly this gap. We will not be the only ones. The companies and labs that emerge from this period won't look like the silicon giants of the last century. They'll look more like steel mills meeting semiconductor fabs meeting biotech. That is, in itself, a very Indian sort of company.", "If we get the next ten years right, the second half of this century will rhyme with the second half of the last one, except that the master material will be carbon, the centre of gravity will have shifted, and the question of who gets to industrialise without destroying the planet will, for the first time, have a serious answer."]
    }]
  },
  "staying-a-beginner": {
    slug: "staying-a-beginner",
    number: "03",
    date: "August 2025",
    readTime: "3 min read",
    title: "On staying a beginner",
    description: "I have been awarded six times by the President. I still feel most useful in a workshop, holding a screwdriver.",
    sections: [{
      heading: "The kindness of awards",
      paragraphs: ["Recognitions are kind. They open doors, they invite collaborations, and they let your parents finally explain to their friends what it is, exactly, that you do.", "But they are lagging indicators. By the time an award arrives, the work it celebrates is already behind you. The version of you that did it has moved on. If you are not careful, the awards become a quiet substitute for the next prototype, the framed certificate hanging in the place where a soldering iron used to be."]
    }, {
      heading: "The next prototype",
      paragraphs: ["The work, always, is in the next prototype. The one that doesn't yet exist. The one that will probably fail, then fail again, and finally, on a quiet Tuesday afternoon when no one is filming, do something quietly remarkable.", "That is the only honest currency a builder has: the willingness to be a beginner again. To not know how something will turn out. To start with a sketch on a napkin and the suspicion that this might be the one."]
    }, {
      heading: "A small daily discipline",
      paragraphs: ["I try, in practice, to spend more time being curious than being credentialed. The ratio I aim for is roughly: one hour answering an interview, two hours reading something I don't understand. One day on stage, three days in the workshop. One thank-you for an old project, ten questions about a new one.", "I don't always get the ratio right. But it is the only one I trust."]
    }]
  }
};
const Route2 = createFileRoute("/essays_/$slug")({
  loader: ({
    params
  }) => {
    const essay = essayBodies[params.slug];
    if (!essay) throw notFound();
    return {
      essay
    };
  },
  head: ({
    params,
    loaderData
  }) => {
    const e = loaderData?.essay;
    if (!e) {
      return {
        meta: [{
          title: "Essay not found"
        }]
      };
    }
    return {
      meta: [{
        title: `${e.title} · Sushanth Paatnaik`
      }, {
        name: "description",
        content: e.description
      }, {
        property: "og:title",
        content: e.title
      }, {
        property: "og:description",
        content: e.description
      }, {
        property: "og:type",
        content: "article"
      }, {
        property: "og:url",
        content: `https://sushanthpaatnaik.com/essays/${params.slug}`
      }, {
        property: "og:image",
        content: "https://sushanthpaatnaik.com/social-preview.webp"
      }, {
        property: "article:author",
        content: "Sushanth Paatnaik"
      }, {
        property: "article:published_time",
        content: e.date
      }, {
        name: "twitter:card",
        content: "summary_large_image"
      }, {
        name: "twitter:title",
        content: e.title
      }, {
        name: "twitter:description",
        content: e.description
      }, {
        name: "twitter:image",
        content: "https://sushanthpaatnaik.com/social-preview.webp"
      }],
      links: [{
        rel: "canonical",
        href: `https://sushanthpaatnaik.com/essays/${params.slug}`
      }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: e.title,
          description: e.description,
          datePublished: e.date,
          author: {
            "@type": "Person",
            name: "Sushanth Paatnaik"
          }
        })
      }]
    };
  },
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const VoicesRoute = Route$e.update({
  id: "/voices",
  path: "/voices",
  getParentRoute: () => Route$f
});
const VenturesRoute = Route$d.update({
  id: "/ventures",
  path: "/ventures",
  getParentRoute: () => Route$f
});
const SitemapDotxmlRoute = Route$c.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$f
});
const ServicesRoute = Route$b.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$f
});
const RecognitionsRoute = Route$a.update({
  id: "/recognitions",
  path: "/recognitions",
  getParentRoute: () => Route$f
});
const NewsRoute = Route$9.update({
  id: "/news",
  path: "/news",
  getParentRoute: () => Route$f
});
const InnovationsRoute = Route$8.update({
  id: "/innovations",
  path: "/innovations",
  getParentRoute: () => Route$f
});
const EvidenceStandardsRoute = Route$7.update({
  id: "/evidence-standards",
  path: "/evidence-standards",
  getParentRoute: () => Route$f
});
const EssaysRoute = Route$6.update({
  id: "/essays",
  path: "/essays",
  getParentRoute: () => Route$f
});
const EngageRoute = Route$5.update({
  id: "/engage",
  path: "/engage",
  getParentRoute: () => Route$f
});
const EarlyWorksRoute = Route$4.update({
  id: "/early-works",
  path: "/early-works",
  getParentRoute: () => Route$f
});
const ContactRoute = Route$3.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$f
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$f
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$f
});
const EssaysSlugRoute = Route2.update({
  id: "/essays_/$slug",
  path: "/essays/$slug",
  getParentRoute: () => Route$f
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  ContactRoute,
  EarlyWorksRoute,
  EngageRoute,
  EssaysRoute,
  EvidenceStandardsRoute,
  InnovationsRoute,
  NewsRoute,
  RecognitionsRoute,
  ServicesRoute,
  SitemapDotxmlRoute,
  VenturesRoute,
  VoicesRoute,
  EssaysSlugRoute
};
const routeTree = Route$f._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Link as L,
  Navigate as N,
  Route2 as R,
  router as a,
  essays as e,
  items as i,
  reactDomExports as r,
  track as t,
  useThemeControl as u
};