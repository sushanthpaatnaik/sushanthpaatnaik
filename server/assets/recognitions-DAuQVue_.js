import { r as reactExports, j as jsxRuntimeExports, R as React, u as useInView, m as motion, A as AnimatePresence } from "./vendor-motion-C5d5sAsP.js";
import { L as Link } from "./router-ltOCb1Dv.js";
import { C as CinematicPageShell, E as EditorialSection } from "./CinematicPageShell-CJoN31oN.js";
import { a as awardKalam, b as awardPranab, c as awardPatil } from "./award-pratibha-patil-BS9Zx7ox.js";
import "./server-BjWEnvhn.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
import "./Nav-C2KEKF3g.js";
import "./AmbientAtmosphere-DvgpoowE.js";
import "./CursorAura-ZaS4LJGX.js";
import "./SignatureMotif-UC3pmOEV.js";
const awardPranabDemo = "/assets/award-pranab-ceremony-CEvOfxCs.webp";
const awardPranabTrophy = "/assets/award-pranab-trophy-BfLlUr_c.webp";
const awardPranab2 = "/assets/award-pranab-mukherjee-2-B9hfPoBw.webp";
const awardPatil2 = "/assets/award-pratibha-patil-2-DGuTb1-O.webp";
const awardLeaDiaMirza = "/assets/award-lea-dia-mirza-CyNktSaV.webp";
const awardIeemaCheque = "/assets/award-ieema-cheque-DSQUVXiB.webp";
const awardStpiCert = "/assets/award-stpi-certificate-CJn-CBgp.webp";
const awardBharatiya = "/assets/award-bharatiya-knowledge-symposium-Dqu6hHLG.webp";
const keynoteTed = "/assets/keynote-ted-BkxvMUDo.webp";
const keynoteSV = "/assets/keynote-silicon-valley-BQpe2ZyC.webp";
const keynoteJosh = "/assets/keynote-josh-talks-C9HUQWgl.webp";
const keynoteInk = "/assets/keynote-ink-fellows-retreat-CvKuepm5.webp";
const keynoteTiecon = "/assets/keynote-tiecon-mumbai-BP38_SWO.webp";
const keynoteBritish = "/assets/keynote-british-high-commission-BBOJWVCN.webp";
const keynoteBeyond = "/assets/keynote-beyond-retreat-uncharted-BfRO5Pej.webp";
const keynoteGmr = "/assets/keynote-gmr-innovex-OKVqyKYS.webp";
const keynoteNit = "/assets/keynote-nit-rourkela-DUbFp3Li.webp";
const keynoteIeema = "/assets/keynote-ieema-stage-CXhZjzng.webp";
const keynoteDriiv = "/assets/keynote-monoatom-driiv-booth-_4DjTMQ8.webp";
const keynoteBrics = "/assets/keynote-brics-roundtable-Gf16RN-H.webp";
const keynoteStage = "/assets/keynote-stage-CWHyNOyg.webp";
const keynoteMkm = "/assets/keynote-mkm-foundation-CGxHC5mo.webp";
const keynoteGmrFel = "/assets/keynote-gmr-innovex-OKVqyKYS.webp";
const fellowCert = "/assets/fellowship-certificate-BtaP1Yvm.webp";
const honorIntelIris = "/assets/honor-intel-iris-DqgK47_8.webp";
const honorMitFab = "/assets/honor-mit-fab-BOOjnu1m.webp";
const honorMitTr35 = "/assets/honor-mit-tr35-uYsYVREZ.webp";
const honorNasa = "/assets/honor-nasa-mqf-g4KTaZhG.webp";
const honorIeema = "/assets/honor-ieema-finalists-C0058nTn.webp";
const honorItalian = "/assets/honor-italian-embassy-PJsYmxUJ.webp";
const honorFicci = "/assets/honor-ficci-bharat-7PIg8cM6.webp";
const honorStpi = "/assets/honor-stpi-startup-group-BBb8KIn4.webp";
const honorGadkari = "/assets/honor-nitin-gadkari-BDQbAZ0o.webp";
const honorBricsMedal = "/assets/honor-brics-medal-BW0E-2WK.webp";
const honorMop = "/assets/honor-ministry-power-bee-DMmz5VGR.webp";
const honorG20 = "/assets/honor-startup20-g20-DoBruCmf.webp";
const honorMauritius = "/assets/honor-mauritius-high-commissioner-aJAaa6WU.webp";
const honorIocl = "/assets/honor-sujoy-choudhury-iocl-Bg6KSEfB.webp";
const honorDriiv = "/assets/honor-driiv-mou-BxR3XPel.webp";
const honorBricsDiplomat = "/assets/honor-brics-diplomat-DJf1WWeT.webp";
const honorRepublic = "/assets/honor-republic-day-event-CMA-sXoR.webp";
const honorGlobal = "/assets/honor-global-flags-B5NGzew-.webp";
const honorBada = "/assets/honor-bada-business-D2xIl6P-.webp";
const honorBeyond = "/assets/honor-beyond-retreat-trophy-DlbklzvJ.webp";
const honorUk = "/assets/honor-uk-envoy-trophy-B5pAKgZF.webp";
const honorMonoatomTrophies = "/assets/honor-monoatom-labs-trophies-DZFaPwR-.webp";
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
  return function handleEvent(event) {
    originalEventHandler?.(event);
    if (checkForDefaultPrevented === false || !event.defaultPrevented) {
      return ourEventHandler?.(event);
    }
  };
}
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext3(rootComponentName, defaultContext) {
    const BaseContext = reactExports.createContext(defaultContext);
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = (props) => {
      const { scope, children, ...context } = props;
      const Context = scope?.[scopeName]?.[index] || BaseContext;
      const value = reactExports.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ jsxRuntimeExports.jsx(Context.Provider, { value, children });
    };
    Provider.displayName = rootComponentName + "Provider";
    function useContext2(consumerName, scope) {
      const Context = scope?.[scopeName]?.[index] || BaseContext;
      const context = reactExports.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    return [Provider, useContext2];
  }
  const createScope = () => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return reactExports.createContext(defaultContext);
    });
    return function useScope(scope) {
      const contexts = scope?.[scopeName] || scopeContexts;
      return reactExports.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    };
  };
  createScope.scopeName = scopeName;
  return [createContext3, composeContextScopes(createScope, ...createContextScopeDeps)];
}
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = () => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return reactExports.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    };
  };
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
var useLayoutEffect2 = globalThis?.document ? reactExports.useLayoutEffect : () => {
};
var useInsertionEffect = React[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
function useControllableState({
  prop,
  defaultProp,
  onChange = () => {
  },
  caller
}) {
  const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
    defaultProp,
    onChange
  });
  const isControlled = prop !== void 0;
  const value = isControlled ? prop : uncontrolledProp;
  {
    const isControlledRef = reactExports.useRef(prop !== void 0);
    reactExports.useEffect(() => {
      const wasControlled = isControlledRef.current;
      if (wasControlled !== isControlled) {
        const from = wasControlled ? "controlled" : "uncontrolled";
        const to = isControlled ? "controlled" : "uncontrolled";
        console.warn(
          `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        );
      }
      isControlledRef.current = isControlled;
    }, [isControlled, caller]);
  }
  const setValue = reactExports.useCallback(
    (nextValue) => {
      if (isControlled) {
        const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
        if (value2 !== prop) {
          onChangeRef.current?.(value2);
        }
      } else {
        setUncontrolledProp(nextValue);
      }
    },
    [isControlled, prop, setUncontrolledProp, onChangeRef]
  );
  return [value, setValue];
}
function useUncontrolledState({
  defaultProp,
  onChange
}) {
  const [value, setValue] = reactExports.useState(defaultProp);
  const prevValueRef = reactExports.useRef(value);
  const onChangeRef = reactExports.useRef(onChange);
  useInsertionEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  reactExports.useEffect(() => {
    if (prevValueRef.current !== value) {
      onChangeRef.current?.(value);
      prevValueRef.current = value;
    }
  }, [value, prevValueRef]);
  return [value, setValue, onChangeRef];
}
function isFunction(value) {
  return typeof value === "function";
}
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    const { children, ...slotProps } = props;
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    const { children, ...slotProps } = props;
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef$1(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = /* @__PURE__ */ Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef$1(element) {
  let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = /* @__PURE__ */ createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[/* @__PURE__ */ Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
function useStateMachine(initialState, machine) {
  return reactExports.useReducer((state, event) => {
    const nextState = machine[state][event];
    return nextState ?? state;
  }, initialState);
}
var Presence = (props) => {
  const { present, children } = props;
  const presence = usePresence(present);
  const child = typeof children === "function" ? children({ present: presence.isPresent }) : reactExports.Children.only(children);
  const ref = useComposedRefs(presence.ref, getElementRef(child));
  const forceMount = typeof children === "function";
  return forceMount || presence.isPresent ? reactExports.cloneElement(child, { ref }) : null;
};
Presence.displayName = "Presence";
function usePresence(present) {
  const [node, setNode] = reactExports.useState();
  const stylesRef = reactExports.useRef(null);
  const prevPresentRef = reactExports.useRef(present);
  const prevAnimationNameRef = reactExports.useRef("none");
  const initialState = present ? "mounted" : "unmounted";
  const [state, send] = useStateMachine(initialState, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  reactExports.useEffect(() => {
    const currentAnimationName = getAnimationName(stylesRef.current);
    prevAnimationNameRef.current = state === "mounted" ? currentAnimationName : "none";
  }, [state]);
  useLayoutEffect2(() => {
    const styles = stylesRef.current;
    const wasPresent = prevPresentRef.current;
    const hasPresentChanged = wasPresent !== present;
    if (hasPresentChanged) {
      const prevAnimationName = prevAnimationNameRef.current;
      const currentAnimationName = getAnimationName(styles);
      if (present) {
        send("MOUNT");
      } else if (currentAnimationName === "none" || styles?.display === "none") {
        send("UNMOUNT");
      } else {
        const isAnimating = prevAnimationName !== currentAnimationName;
        if (wasPresent && isAnimating) {
          send("ANIMATION_OUT");
        } else {
          send("UNMOUNT");
        }
      }
      prevPresentRef.current = present;
    }
  }, [present, send]);
  useLayoutEffect2(() => {
    if (node) {
      let timeoutId;
      const ownerWindow = node.ownerDocument.defaultView ?? window;
      const handleAnimationEnd = (event) => {
        const currentAnimationName = getAnimationName(stylesRef.current);
        const isCurrentAnimation = currentAnimationName.includes(CSS.escape(event.animationName));
        if (event.target === node && isCurrentAnimation) {
          send("ANIMATION_END");
          if (!prevPresentRef.current) {
            const currentFillMode = node.style.animationFillMode;
            node.style.animationFillMode = "forwards";
            timeoutId = ownerWindow.setTimeout(() => {
              if (node.style.animationFillMode === "forwards") {
                node.style.animationFillMode = currentFillMode;
              }
            });
          }
        }
      };
      const handleAnimationStart = (event) => {
        if (event.target === node) {
          prevAnimationNameRef.current = getAnimationName(stylesRef.current);
        }
      };
      node.addEventListener("animationstart", handleAnimationStart);
      node.addEventListener("animationcancel", handleAnimationEnd);
      node.addEventListener("animationend", handleAnimationEnd);
      return () => {
        ownerWindow.clearTimeout(timeoutId);
        node.removeEventListener("animationstart", handleAnimationStart);
        node.removeEventListener("animationcancel", handleAnimationEnd);
        node.removeEventListener("animationend", handleAnimationEnd);
      };
    } else {
      send("ANIMATION_END");
    }
  }, [node, send]);
  return {
    isPresent: ["mounted", "unmountSuspended"].includes(state),
    ref: reactExports.useCallback((node2) => {
      stylesRef.current = node2 ? getComputedStyle(node2) : null;
      setNode(node2);
    }, [])
  };
}
function getAnimationName(styles) {
  return styles?.animationName || "none";
}
function getElementRef(element) {
  let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
var useReactId = React[" useId ".trim().toString()] || (() => void 0);
var count = 0;
function useId(deterministicId) {
  const [id, setId] = reactExports.useState(useReactId());
  useLayoutEffect2(() => {
    setId((reactId) => reactId ?? String(count++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: reactExports.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            "data-state": getState(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Collapsible.displayName = COLLAPSIBLE_NAME;
var TRIGGER_NAME = "CollapsibleTrigger";
var CollapsibleTrigger = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME, __scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.contentId,
        "aria-expanded": context.open || false,
        "data-state": getState(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }
);
CollapsibleTrigger.displayName = TRIGGER_NAME;
var CONTENT_NAME = "CollapsibleContent";
var CollapsibleContent = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME, props.__scopeCollapsible);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }
);
CollapsibleContent.displayName = CONTENT_NAME;
var CollapsibleContentImpl = reactExports.forwardRef((props, forwardedRef) => {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME, __scopeCollapsible);
  const [isPresent, setIsPresent] = reactExports.useState(present);
  const ref = reactExports.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = reactExports.useRef(0);
  const height = heightRef.current;
  const widthRef = reactExports.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = reactExports.useRef(isOpen);
  const originalStylesRef = reactExports.useRef(void 0);
  reactExports.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-state": getState(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
});
function getState(open) {
  return open ? "open" : "closed";
}
var Root = Collapsible;
var Trigger = CollapsibleTrigger;
var Content = CollapsibleContent;
function ArchiveTile({ item, index }) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, { amount: 0.18, once: true });
  const isHero = item.shape === "hero";
  const span = isHero ? "sm:col-span-2 sm:row-span-2 md:col-span-2 md:row-span-2" : item.shape === "wide" ? "sm:col-span-2 row-span-1" : item.shape === "tall" ? "row-span-2" : "row-span-1";
  const hasInstitutional = item.institution || item.recognition || item.presenter || item.venue;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      ref,
      initial: { opacity: 0, y: 22 },
      animate: inView ? { opacity: 1, y: 0 } : {},
      transition: { duration: 0.95, delay: index % 6 * 0.05, ease: [0.19, 1, 0.22, 1] },
      className: `theme-dark-island group relative overflow-hidden bg-[var(--surface-plate)] ring-1 ring-foreground/[0.05] ${span}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: item.src,
            alt: `${item.institution ?? item.caption}, ${item.recognition ?? item.meta}`,
            loading: "lazy",
            className: `archival-image-hover absolute inset-0 h-full w-full object-cover ease-out group-hover:scale-[1.035] ${isHero ? "archival-image opacity-95 group-hover:opacity-100" : "archival-image-soft opacity-90 group-hover:opacity-100"}`,
            style: { objectPosition: item.focus ?? "center 30%" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": true,
            className: "pointer-events-none absolute inset-0",
            style: {
              background: isHero ? "linear-gradient(180deg, oklch(0.03 0.006 245 / 0.34) 0%, transparent 28%, transparent 44%, oklch(0.02 0.006 245 / 0.80) 80%, oklch(0.014 0.006 245 / 0.97) 100%)" : "linear-gradient(180deg, oklch(0.03 0.006 245 / 0.30) 0%, transparent 22%, transparent 52%, oklch(0.025 0.006 245 / 0.72) 84%, oklch(0.018 0.006 245 / 0.94) 100%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "aria-hidden": true,
            className: "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100",
            style: {
              background: "radial-gradient(70% 55% at 50% 0%, oklch(0.62 0.08 55 / 0.14), transparent 65%)"
            }
          }
        ),
        isHero && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-4 top-4 z-10 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/70" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/85", children: "Hallmark" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `absolute inset-x-0 bottom-0 z-10 ${isHero ? "p-5 md:p-7" : "p-3.5 md:p-4"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `block font-mono uppercase text-accent/80 ${isHero ? "text-[10px] tracking-[0.42em]" : "text-[10px] tracking-[0.38em]"}`,
              children: item.category
            }
          ),
          hasInstitutional ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: isHero ? "mt-2.5" : "mt-1.5", children: [
            item.institution && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `block font-display text-foreground/95 tracking-[-0.01em] ${isHero ? "text-[20px] md:text-[24px] leading-[1.15]" : "text-[13px] md:text-[14px] leading-snug line-clamp-2"}`,
                children: item.institution
              }
            ),
            item.recognition && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `mt-1 block font-mono uppercase text-foreground/65 ${isHero ? "text-[10px] tracking-[0.26em]" : "text-[10px] tracking-[0.22em] line-clamp-1"}`,
                children: item.recognition
              }
            ),
            item.presenter && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `mt-2 text-foreground/75 tracking-[-0.005em] ${isHero ? "text-[13.5px] md:text-[14.5px] leading-snug" : "text-[11.5px] leading-snug line-clamp-1"} font-display italic`,
                children: item.presenter
              }
            ),
            item.venue && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `mt-1 block font-mono uppercase text-foreground/50 ${isHero ? "text-[10px] tracking-[0.28em]" : "text-[10px] tracking-[0.24em] line-clamp-1"}`,
                children: item.venue
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 font-display text-[12.5px] md:text-[13.5px] leading-snug text-foreground/95 tracking-[-0.005em] line-clamp-2", children: item.caption }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55 line-clamp-1", children: item.meta })
          ] })
        ] })
      ]
    }
  );
}
function ArchiveMosaic({ items }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "not-prose mt-10 grid auto-rows-[clamp(150px,17vw,210px)] grid-cols-2 gap-px bg-foreground/[0.04] sm:grid-cols-3 md:grid-cols-4 rounded-sm overflow-hidden ring-1 ring-foreground/[0.04]",
      style: { gridAutoFlow: "dense" },
      children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveTile, { item, index: i }, item.src))
    }
  );
}
function HallOfFameRibbon({
  items,
  eyebrow = "Hall of Fame · Reel"
}) {
  const containerRef = reactExports.useRef(null);
  const scrollerRef = reactExports.useRef(null);
  const inView = useInView(containerRef, { amount: 0.15 });
  const [progress, setProgress] = reactExports.useState(0);
  const [hovering, setHovering] = reactExports.useState(false);
  const [dragging, setDragging] = reactExports.useState(false);
  const [reducedMotion, setReducedMotion] = reactExports.useState(false);
  const [isTouch, setIsTouch] = reactExports.useState(false);
  const marqueeTrackRef = reactExports.useRef(null);
  const pausedRef = reactExports.useRef({
    hover: false,
    drag: false,
    touch: false,
    hidden: false,
    offscreen: true,
    reduced: false
  });
  const loopItems = [...items, ...items];
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReducedMotion(mq.matches);
      pausedRef.current.reduced = mq.matches;
    };
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  reactExports.useEffect(() => {
    const onVis = () => {
      pausedRef.current.hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  reactExports.useEffect(() => {
    pausedRef.current.offscreen = !inView;
  }, [inView]);
  reactExports.useEffect(() => {
    if (isTouch) return;
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    let last = performance.now();
    const PX_PER_SEC = 22;
    const tick = (now) => {
      const dt = (now - last) / 1e3;
      last = now;
      const p = pausedRef.current;
      const paused = p.hover || p.drag || p.touch || p.hidden || p.offscreen || p.reduced;
      if (!paused) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          let next = el.scrollLeft + PX_PER_SEC * dt;
          if (next >= half) next -= half;
          el.scrollLeft = next;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isTouch]);
  reactExports.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      const half = el.scrollWidth / 2;
      if (half > 0) {
        setProgress(el.scrollLeft % half / half);
      }
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);
  reactExports.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let down = false;
    let startX = 0;
    let startScroll = 0;
    let pointerId = 0;
    const onDown = (e) => {
      if (e.pointerType !== "mouse") return;
      down = true;
      pointerId = e.pointerId;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      pausedRef.current.drag = true;
      setDragging(true);
    };
    const onMove = (e) => {
      if (!down) return;
      el.scrollLeft = startScroll - (e.clientX - startX);
    };
    const release = () => {
      if (!down) return;
      down = false;
      pausedRef.current.drag = false;
      setDragging(false);
      try {
        el.releasePointerCapture(pointerId);
      } catch {
      }
    };
    const onTouchStart = () => {
      pausedRef.current.touch = true;
      if (marqueeTrackRef.current) marqueeTrackRef.current.style.animationPlayState = "paused";
    };
    const onTouchEnd = () => {
      pausedRef.current.touch = false;
      if (marqueeTrackRef.current) marqueeTrackRef.current.style.animationPlayState = "running";
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);
  reactExports.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (!hovering) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: true });
    return () => el.removeEventListener("wheel", onWheel);
  }, [hovering]);
  const onKeyDown = (e) => {
    const el = scrollerRef.current;
    if (!el) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      el.scrollBy({ left: 320, behavior: "smooth" });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      el.scrollBy({ left: -320, behavior: "smooth" });
    }
  };
  const scrollByCards = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector("[data-hof-card]");
    const delta = (card?.offsetWidth ?? 320) + 8;
    el.scrollBy({ left: dir * delta, behavior: "smooth" });
  };
  const hoverTimerRef = reactExports.useRef(null);
  const handleEnter = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    pausedRef.current.hover = true;
    setHovering(true);
  };
  const handleLeave = () => {
    setHovering(false);
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      pausedRef.current.hover = false;
    }, 700);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-10", ref: containerRef, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative",
        onMouseEnter: handleEnter,
        onMouseLeave: handleLeave,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
          @keyframes hof-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          .hof-track { display: contents; }
          @media (pointer: coarse) {
            .hof-scroller { overflow: hidden; }
            .hof-track { display: flex; gap: 1px; width: max-content; animation: hof-marquee 120s linear infinite; will-change: transform; }
            .hof-progress { display: none; }
          }
          @media (pointer: fine) {
            .hof-scroller { display: flex; gap: 1px; overflow-x: auto; -webkit-overflow-scrolling: touch; cursor: grab; }
          }
          @media (prefers-reduced-motion: reduce) {
            .hof-track { animation: none !important; }
          }
        ` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              ref: scrollerRef,
              tabIndex: 0,
              role: "region",
              "aria-label": "Hall of Fame image reel",
              onKeyDown,
              className: `hof-scroller bg-foreground/[0.04] ring-1 ring-foreground/[0.05] rounded-sm
                     [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
                     focus:outline-none focus-visible:ring-accent/40
                     ${dragging ? "cursor-grabbing select-none" : ""}`,
              style: { touchAction: isTouch ? "pan-y" : "pan-x" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: marqueeTrackRef, className: "hof-track", children: loopItems.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "figure",
                {
                  "data-hof-card": true,
                  "aria-hidden": i >= items.length ? true : void 0,
                  className: "theme-dark-island group relative h-[230px] md:h-[260px] w-[300px] md:w-[340px] flex-shrink-0 overflow-hidden bg-[var(--surface-plate)]",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: item.src,
                        alt: i >= items.length ? "" : item.caption,
                        loading: "lazy",
                        draggable: false,
                        className: "archival-image-soft archival-image-hover absolute inset-0 h-full w-full object-cover opacity-90 group-hover:scale-[1.04] group-hover:opacity-100 pointer-events-none",
                        style: { objectPosition: item.focus ?? "center 30%" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute inset-0",
                        style: {
                          background: "linear-gradient(180deg, oklch(0.03 0.006 245 / 0.28) 0%, transparent 35%, oklch(0.02 0.006 245 / 0.78) 86%, oklch(0.014 0.006 245 / 0.96) 100%)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "absolute inset-x-0 bottom-0 z-10 p-3.5 pointer-events-none", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.38em] text-accent/80", children: item.category }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 font-display text-[12.5px] leading-snug text-foreground/95 tracking-[-0.005em] line-clamp-2", children: item.caption }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55 line-clamp-1", children: item.meta })
                    ] })
                  ]
                },
                `${item.src}-${i}`
              )) })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "pointer-events-none absolute inset-y-0 left-0 w-16 md:w-24",
              style: {
                background: "linear-gradient(90deg, oklch(0.018 0.006 245 / 0.95) 0%, oklch(0.02 0.006 245 / 0.55) 55%, transparent 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "pointer-events-none absolute inset-y-0 right-0 w-20 md:w-28",
              style: {
                background: "linear-gradient(270deg, oklch(0.018 0.006 245 / 0.95) 0%, oklch(0.02 0.006 245 / 0.55) 55%, transparent 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Scroll reel left",
              onClick: () => scrollByCards(-1),
              className: `hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-veil)] ring-1 ring-foreground/15 backdrop-blur-sm text-foreground/85 transition-all duration-500 ${hovering ? "opacity-100" : "opacity-0 pointer-events-none"} hover:bg-[var(--surface-veil-strong)] hover:ring-accent/40`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] leading-none", children: "‹" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Scroll reel right",
              onClick: () => scrollByCards(1),
              className: `hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-veil)] ring-1 ring-foreground/15 backdrop-blur-sm text-foreground/85 transition-all duration-500 ${hovering ? "opacity-100" : "opacity-0 pointer-events-none"} hover:bg-[var(--surface-veil-strong)] hover:ring-accent/40`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] leading-none", children: "›" })
            }
          ),
          reducedMotion && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute right-4 bottom-4 z-20 rounded-full bg-[var(--surface-veil)] px-3 py-1.5 ring-1 ring-foreground/15 backdrop-blur-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/80", children: "Scroll to explore" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hof-progress relative mt-3 h-px w-full bg-foreground/[0.06] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-y-0 left-0",
        style: {
          width: `${Math.max(6, progress * 100)}%`,
          background: "linear-gradient(90deg, transparent 0%, oklch(0.72 0.10 60 / 0.85) 50%, transparent 100%)",
          boxShadow: "0 0 12px oklch(0.72 0.10 60 / 0.55)"
        }
      }
    ) })
  ] });
}
function StatsAuthorityBlock({
  items,
  eyebrow = "Archive · Register of Record"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-px bg-foreground/[0.05] sm:grid-cols-4 rounded-sm overflow-hidden ring-1 ring-foreground/[0.05]", children: items.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.5 },
        transition: { duration: 0.8, delay: i * 0.06, ease: [0.19, 1, 0.22, 1] },
        className: "flex flex-col items-center justify-center gap-2 bg-[var(--surface-plate)] px-4 py-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl md:text-6xl tracking-[-0.035em] text-foreground/95", children: c.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/40", "aria-hidden": true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.34em] text-foreground/60 text-center", children: c.label })
        ]
      },
      c.label
    )) })
  ] });
}
function ArchivePlate({
  item,
  index,
  plateNumber
}) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, { amount: 0.2, once: true });
  const flip = index % 2 === 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.figure,
    {
      ref,
      initial: { opacity: 0, y: 28 },
      animate: inView ? { opacity: 1, y: 0 } : {},
      transition: { duration: 1.05, ease: [0.19, 1, 0.22, 1] },
      className: `group grid grid-cols-1 gap-px bg-foreground/[0.05] ring-1 ring-foreground/[0.05] md:grid-cols-12 ${flip ? "md:[&>figcaption]:order-first" : ""}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island relative col-span-1 aspect-[4/3] overflow-hidden bg-[var(--surface-plate)] md:col-span-8 md:aspect-auto md:min-h-[420px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.src,
              alt: `${item.institution ?? item.caption}, ${item.recognition ?? item.meta}`,
              loading: "lazy",
              className: "archival-image archival-image-hover absolute inset-0 h-full w-full object-cover opacity-95 ease-out group-hover:scale-[1.025] group-hover:opacity-100",
              style: { objectPosition: item.focus ?? "center 30%" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "aria-hidden": true,
              className: "pointer-events-none absolute inset-0",
              style: {
                background: "linear-gradient(180deg, oklch(0.03 0.006 245 / 0.30) 0%, transparent 35%, oklch(0.02 0.006 245 / 0.45) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-5 top-5 z-10 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-6 bg-accent/70" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/85", children: [
              "Plate ",
              plateNumber
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "relative col-span-1 flex flex-col justify-between gap-8 bg-[var(--surface-deep)] p-7 md:col-span-4 md:p-9", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-accent/80", children: item.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 font-display text-[22px] leading-[1.18] tracking-[-0.012em] text-foreground/95 md:text-[26px]", children: item.institution ?? item.caption }),
            item.recognition && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/65", children: item.recognition })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            item.presenter && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[14px] italic leading-snug text-foreground/75", children: item.presenter }),
            item.venue && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55", children: item.venue }),
            !item.presenter && !item.venue && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55", children: item.meta })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              "aria-hidden": true,
              className: "absolute inset-y-7 left-0 hidden w-px bg-foreground/[0.06] md:block"
            }
          )
        ] })
      ]
    }
  );
}
function ArchivePlateSeries({
  items,
  eyebrow,
  startIndex = 1
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-10", children: [
    eyebrow && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-px bg-foreground/[0.04]", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ArchivePlate,
      {
        item,
        index: i,
        plateNumber: String(startIndex + i).padStart(2, "0")
      },
      item.src + i
    )) })
  ] });
}
function PresidentialTriptych({
  items,
  eyebrow = "Presidential Awards · Three Sitting Presidents of India"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55", children: eyebrow }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px flex-1 bg-foreground/[0.08]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-px bg-foreground/[0.05] ring-1 ring-foreground/[0.05] md:grid-cols-3", children: items.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.figure,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 1.1, delay: i * 0.12, ease: [0.19, 1, 0.22, 1] },
        className: "group relative flex flex-col bg-[var(--surface-plate)]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "theme-dark-island relative aspect-[3/4] overflow-hidden", children: [
            item.fit === "contain" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.src,
                alt: "",
                "aria-hidden": true,
                loading: "lazy",
                decoding: "async",
                className: "absolute inset-0 h-full w-full object-cover scale-110",
                style: {
                  objectPosition: item.focus ?? "center",
                  filter: "blur(28px) brightness(0.45) saturate(0.7)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.src,
                alt: item.presenter ?? item.caption,
                loading: "lazy",
                className: `archival-image archival-image-hover absolute inset-0 h-full w-full opacity-92 ease-out group-hover:scale-[1.03] group-hover:opacity-100 ${item.fit === "contain" ? "object-contain" : "object-cover"}`,
                style: { objectPosition: item.focus ?? "center 28%" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "aria-hidden": true,
                className: "pointer-events-none absolute inset-0",
                style: {
                  background: "linear-gradient(180deg, oklch(0.03 0.006 245 / 0.32) 0%, transparent 40%, oklch(0.02 0.006 245 / 0.78) 88%, oklch(0.014 0.006 245 / 0.96) 100%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.42em] text-accent/85", children: [
              "№ ",
              String(i + 1).padStart(2, "0")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("figcaption", { className: "flex flex-col gap-2 p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.34em] text-accent/75", children: item.recognition ?? item.meta }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-[18px] leading-[1.18] tracking-[-0.01em] text-foreground/95", children: item.presenter ?? item.caption }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 h-px w-8 bg-accent/40", "aria-hidden": true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55", children: item.venue ?? item.institution })
          ] })
        ]
      },
      item.src + i
    )) })
  ] });
}
const backdrop = "/assets/scene-recognition-archive-CACphcP8.webp";
const closureBackdrop = "/assets/scene-legacy-closure-CTKHqD4R.webp";
const futureBackdrop = "/assets/scene-future-signal-D0yQFSj7.webp";
const honorPresidentialTrio = "/assets/honor-presidential-trio-DdmKjKmm.webp";
const milestones = [{
  year: "2008–2013",
  sortYear: 2008,
  title: "Six-Time Indian Presidential Awardee",
  // Named press stating the six-award claim independently. This is
  // corroboration, not a primary record — the certificates themselves would
  // be stronger, and the ledger below still itemises four of the six.
  source: {
    href: "https://www.globalindian.com/story/global-indian-exclusive/six-times-president-awardee-sushant-pattnaiks-ground-breaking-innovations/",
    label: "The Global Indian"
  },
  // Kalam's citations are 2008 AND 2009 — both are in the ledger below, and
  // naming only 2009 made the sentence read as one honour per President.
  // The six are not one-per-year either, so the wording says "across" rather
  // than pairing a year to each name. Note the ledger itemises four of the
  // six; see the note above the ledger.
  body: "Recognized by three Presidents of India across six national innovation honours between 2008 and 2013: Dr. A.P.J. Abdul Kalam (2008, 2009), Smt. Pratibha Patil (2010) and Shri Pranab Mukherjee (2013), for sustained contribution to indigenous deep-tech and assistive innovation.",
  image: honorPresidentialTrio,
  imageFocus: "center center",
  institution: "President of India · National Innovation Foundation",
  category: "Presidential",
  major: true
}, {
  year: "2010",
  sortYear: 2010,
  title: "MIT Technology Review Top 10",
  body: "Featured in MIT Technology Review's Top 10 in 2010, for early work on sustainable materials and assistive technology.",
  image: honorMitTr35,
  imageFocus: "center 25%",
  institution: "MIT Technology Review · Cambridge",
  category: "Global"
}, {
  year: "2010",
  sortYear: 2010.5,
  title: "Intel IRIS National Recognition",
  body: "Intel IRIS National Science Fair · Best Popular Invention for the breath-operated wheelchair, the school-bench prototype that opened an eighteen-year practice in deep-tech.",
  image: honorIntelIris,
  institution: "Intel Foundation · National Science Fair",
  category: "Innovation"
}, {
  year: "2011",
  sortYear: 2011,
  title: "NASA recognition",
  // One place, not two. This entry used to name Kennedy Space Center, which
  // is in Florida, while the archive plate for the same year is captioned
  // Huntsville — the two read as one venue and effectively put Kennedy Space
  // Center in Alabama. Confirmed with the source: it was Huntsville, Alabama.
  // Kennedy Space Center is not part of this entry; the Mobile Quarantine
  // Facility photographed here is at the U.S. Space & Rocket Center, which is
  // the Huntsville site. Every reference on the page now names Huntsville.
  body: "International recognition from NASA for breakthrough engineering in human–machine interfaces, received in Huntsville, Alabama, home of the Apollo-era Mobile Quarantine Facility held at the U.S. Space & Rocket Center, photographed here.",
  image: honorNasa,
  institution: "NASA · United States",
  category: "Research",
  major: true
}, {
  year: "2012",
  sortYear: 2012,
  title: "TED@Bangalore Speaker",
  body: "Invited to TED@Bangalore as one of the youngest speakers ever featured, on sustainable graphene and the long arc from empathy to engineering.",
  image: keynoteTed,
  institution: "TED@Bangalore",
  category: "Global",
  major: true
}, {
  year: "2013–14",
  sortYear: 2013,
  title: "MIT Fab-10 & Fab-11 Awardee",
  body: "Selected at MIT Fab-10 (Barcelona) and Fab-11 for fabrication-led prototype systems and experimental engineering, built end-to-end inside MIT's Center for Bits and Atoms personal fabrication network.",
  image: honorMitFab,
  imageFocus: "center 35%",
  institution: "MIT · Center for Bits and Atoms",
  category: "Institutional"
}];
const authoritySignals = [{
  value: "27",
  label: "Recognitions of Record"
}, {
  value: "49",
  label: "Hall of Fame Moments"
}, {
  value: "06",
  label: "Presidential Awards"
}, {
  value: "03",
  label: "Presidents of India"
}];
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
const eraPresidential = [{
  src: awardKalam,
  caption: "With Dr. A.P.J. Abdul Kalam",
  meta: "Presidential Award · NIF · 2009",
  category: "Award",
  shape: "hero",
  focus: "center 28%",
  institution: "National Innovation Foundation",
  recognition: "Presidential Award · 2009",
  presenter: "Presented by Dr. A.P.J. Abdul Kalam",
  venue: "Rashtrapati Bhavan · New Delhi"
}, {
  src: awardPatil,
  caption: "With President Pratibha Patil",
  meta: "Presidential Award · 2010",
  category: "Award",
  shape: "tall",
  institution: "National Innovation Foundation",
  recognition: "Presidential Award · 2010",
  presenter: "Presented by Smt. Pratibha Devisingh Patil",
  venue: "Rashtrapati Bhavan · New Delhi"
}, {
  src: awardPranabDemo,
  caption: "Presidential Trophy · President Pranab Mukherjee",
  meta: "Presidential Award · 2013",
  category: "Award",
  focus: "38% top",
  institution: "National Innovation Foundation",
  recognition: "Presidential Award · 2013",
  presenter: "Presented by Shri Pranab Mukherjee",
  venue: "Rashtrapati Bhavan · New Delhi"
}, {
  src: fellowCert,
  caption: "Honour Certificate",
  meta: "Record of Recognition",
  category: "Fellowship",
  institution: "Archival Citation",
  recognition: "Record of Recognition"
}];
const eraGlobal = [{
  src: keynoteTed,
  caption: "TED@Bangalore Speaker",
  meta: "Youngest at the time · 2012",
  category: "Keynote",
  shape: "hero",
  institution: "TED@Bangalore",
  recognition: "Featured Speaker · 2012",
  presenter: "Among the youngest speakers ever featured",
  venue: "Bangalore · India"
}, {
  src: honorNasa,
  caption: "NASA Mobile Quarantine Facility",
  meta: "U.S. Space & Rocket Center · Huntsville",
  category: "Honor",
  shape: "wide",
  institution: "NASA",
  recognition: "International Recognition · 2011",
  venue: "U.S. Space & Rocket Center · Huntsville, Alabama"
}, {
  src: keynoteJosh,
  caption: "Josh Talks × Facebook",
  meta: "Empowering Youth & Entrepreneurs",
  category: "Keynote",
  shape: "tall"
}, {
  src: keynoteInk,
  caption: "INK Fellows Retreat",
  meta: "Bengaluru · 2022",
  category: "Keynote",
  shape: "wide"
}];
const eraIndustrial = [{
  src: honorDriiv,
  caption: "MoU Signing · DRIIV, PSA, Govt of India",
  meta: "Delhi Research Implementation & Innovation",
  category: "Honor",
  shape: "wide"
}, {
  src: honorIocl,
  caption: "With Shri Sujoy Choudhury",
  meta: "Director (P&BD) · Indian Oil Corporation",
  category: "Honor",
  shape: "tall"
}, {
  src: keynoteBrics,
  caption: "BRICS Roundtable Address",
  meta: "Diplomatic Forum · New Delhi · 2022",
  category: "Keynote",
  shape: "wide",
  focus: "70% center"
}, {
  src: honorBricsMedal,
  caption: "BRICS Honour",
  meta: "International Recognition · 2022",
  category: "Honor",
  focus: "center 25%"
}, {
  src: honorItalian,
  caption: "With H.E. Antonio Bartoli",
  meta: "Ambassador of Italy to India",
  category: "Honor"
}, {
  src: honorMauritius,
  caption: "With H.E. Mrs. Sheilabai Bappoo, G.O.S.K.",
  meta: "High Commissioner · Mauritius",
  category: "Honor",
  shape: "wide",
  focus: "center 30%"
}, {
  src: honorG20,
  caption: "With Prince Fahad bin Mansour Al-Saud",
  meta: "Startup20 · G20 · Gurugram · 2023",
  category: "Honor",
  shape: "hero",
  focus: "center 25%",
  institution: "Startup20 Engagement Group",
  recognition: "G20 India Presidency · 2023",
  presenter: "With H.H. Prince Fahad bin Mansour Al-Saud",
  venue: "Gurugram · India"
}, {
  src: keynoteBritish,
  caption: "British High Commission",
  meta: "Address · New Delhi",
  category: "Keynote"
}, {
  src: honorGadkari,
  caption: "With Shri Nitin Gadkari",
  meta: "Union Minister · Transport Bhawan",
  category: "Honor",
  focus: "center 22%"
}, {
  src: honorMop,
  caption: "Ministry of Power · Bureau of Energy Efficiency",
  meta: "Govt of India · New Delhi · 2023",
  category: "Honor",
  focus: "center 30%"
}, {
  src: honorFicci,
  caption: "FICCI Bharat Summit",
  meta: "Delegate · 2024",
  category: "Honor",
  shape: "tall",
  focus: "center 20%"
}];
const eraPresent = [{
  src: awardLeaDiaMirza,
  caption: "LEA Excellence Award with Dia Mirza",
  meta: "Mumbai · July 2022",
  category: "Award",
  shape: "hero",
  institution: "Lions Excellence Awards",
  recognition: "Excellence in Innovation · 2022",
  presenter: "Felicitated alongside Dia Mirza",
  venue: "Mumbai · India"
}, {
  src: keynoteTiecon,
  caption: "TiECON Mumbai",
  meta: "India Unicorn Summit · 2022",
  category: "Keynote"
}, {
  src: honorIeema,
  caption: "IEEMA Finalists",
  meta: "Buildelec · Intelect · Distribuelec · 2024",
  category: "Honor",
  shape: "wide",
  focus: "70% center"
}, {
  src: awardIeemaCheque,
  caption: "IEEMA Award Presentation",
  meta: "Young Innovator Recognition · 2024",
  category: "Award"
}, {
  src: keynoteIeema,
  caption: "IEEMA Mainstage Address",
  meta: "Buildelec · Mumbai · Jan 2024",
  category: "Keynote",
  shape: "wide"
}, {
  src: keynoteBeyond,
  caption: "Beyond Retreat · Uncharted Paths",
  meta: "Speaker · Ahmedabad · Mar 2025",
  category: "Keynote",
  shape: "wide"
}, {
  src: keynoteGmr,
  caption: "GMR Innovex Innovation Summit",
  meta: "Felicitation · GMRIT",
  category: "Keynote"
}, {
  src: keynoteNit,
  caption: "Innovision · NIT Rourkela",
  meta: "Marine Matrix Keynote · Nov 2025",
  category: "Keynote",
  shape: "wide"
}, {
  src: awardStpiCert,
  caption: "STPI Certificate of Merit",
  meta: "National Conclave Winner · 2022",
  category: "Award",
  shape: "tall"
}, {
  src: honorStpi,
  caption: "ESC–STPI Startup Initiative Winners",
  meta: "Building the Next Unicorn · 2022",
  category: "Honor",
  shape: "wide"
}, {
  src: keynoteDriiv,
  caption: "Monoatom Labs · DRIIV Showcase",
  meta: "Graphene Innovation Pavilion",
  category: "Keynote",
  shape: "wide",
  focus: "30% center"
}, {
  src: awardBharatiya,
  caption: "Bharatiya Knowledge Systems Symposium",
  meta: "Felicitation · School of IT · 2024",
  category: "Award",
  shape: "tall",
  focus: "center 60%"
}, {
  src: keynoteSV,
  caption: "Silicon Valley Address",
  meta: "Bay Area · 2024",
  category: "Keynote",
  shape: "wide",
  focus: "center 70%"
}];
const counters = [{
  value: "27",
  label: "Recognitions of record"
}, {
  value: "6",
  label: "Presidential Awards"
}, {
  value: "60+",
  label: "Keynotes since 2010"
}, {
  value: "14+",
  label: "Years of industrial research"
}];
const hallOfFame = [{
  src: honorDriiv,
  caption: "MoU Signing · DRIIV, PSA, Govt of India",
  meta: "Delhi Research Implementation & Innovation · New Delhi",
  category: "Honor"
}, {
  src: honorIocl,
  caption: "With Shri Sujoy Choudhury",
  meta: "Director (P&BD) · Indian Oil Corporation",
  category: "Honor"
}, {
  src: awardKalam,
  caption: "With Dr. A.P.J. Abdul Kalam",
  meta: "PRESIDENTIAL AWARD · 2009",
  category: "Award"
}, {
  src: awardPranab,
  caption: "With President Pranab Mukherjee",
  meta: "PRESIDENTIAL AWARD · 2013",
  category: "Award",
  focus: "left top"
}, {
  src: awardPranab2,
  caption: "With President Pranab Mukherjee",
  meta: "Presidential Ceremony · 2013",
  category: "Award"
}, {
  src: honorBricsDiplomat,
  caption: "BRICS Global Forum",
  meta: "Diplomatic Engagement · New Delhi",
  category: "Honor"
}, {
  src: honorNasa,
  caption: "NASA Mobile Quarantine Facility",
  meta: "U.S. Space & Rocket Center · Huntsville, Alabama",
  category: "Honor"
}, {
  src: honorMitTr35,
  caption: "MIT Technology Review Top 10",
  meta: "MIT Technology Review · Cambridge · 2010",
  category: "Honor"
}, {
  src: honorMitFab,
  caption: "MIT Fab-10 & Fab-11 Awardee",
  meta: "MIT Center for Bits and Atoms · Barcelona / Cambridge · 2013–14",
  category: "Honor"
}, {
  src: honorRepublic,
  caption: "With Mr. Amit Jain, CarDekho",
  meta: "Founder & CEO · CarDekho Group",
  category: "Honor"
}, {
  src: awardPatil,
  caption: "With President Pratibha Patil",
  meta: "Presidential Award · 2010",
  category: "Award"
}, {
  src: awardPatil2,
  caption: "Presidential Ceremony · Pratibha Patil",
  meta: "Rashtrapati Bhavan · New Delhi · 2010",
  category: "Award"
}, {
  src: honorIntelIris,
  caption: "Intel IRIS · Best Popular Invention",
  meta: "National Science Fair · 2010",
  category: "Honor"
}, {
  src: keynoteBritish,
  caption: "British High Commission",
  meta: "Address · New Delhi",
  category: "Keynote"
}, {
  src: keynoteStage,
  caption: "Main stage INK Talks",
  meta: "60+ keynotes since 2010",
  category: "Keynote",
  focus: "25% 40%"
}, {
  src: keynoteJosh,
  caption: "Josh Talks × Facebook",
  meta: "Empowering Youth & Entrepreneurs",
  category: "Keynote"
}, {
  src: keynoteTed,
  caption: "TED@Bangalore Speaker",
  meta: "Youngest at the time · 2012",
  category: "Keynote"
}, {
  src: honorGlobal,
  caption: "Global Forum Delegate",
  meta: "International Summit · 2023",
  category: "Honor",
  focus: "30% center"
}, {
  src: awardLeaDiaMirza,
  caption: "LEA Excellence Award with Dia Mirza",
  meta: "Mumbai · July 2022",
  category: "Award"
}, {
  src: keynoteTiecon,
  caption: "TiECON Mumbai",
  meta: "India Unicorn Summit · 2022",
  category: "Keynote"
}, {
  src: honorGadkari,
  caption: "With Shri Nitin Gadkari",
  meta: "Union Minister · Transport Bhawan",
  category: "Honor",
  focus: "center 22%"
}, {
  src: honorIeema,
  caption: "IEEMA Finalists",
  meta: "Buildelec · Intelect · Distribuelec · 2024",
  category: "Honor",
  focus: "70% center"
}, {
  src: awardIeemaCheque,
  caption: "IEEMA Award Presentation",
  meta: "Young Innovator Recognition · 2024",
  category: "Award"
}, {
  src: awardPranabDemo,
  caption: "Demonstrating to President Pranab Mukherjee",
  meta: "Presidential Showcase",
  category: "Award",
  focus: "center 35%"
}, {
  src: awardPranabTrophy,
  caption: "Presidential Trophy · President Pranab Mukherjee",
  meta: "National Innovation Foundation · 2013",
  category: "Award"
}, {
  src: keynoteInk,
  caption: "INK Fellows Retreat",
  meta: "Bengaluru · 2022",
  category: "Keynote"
}, {
  src: honorFicci,
  caption: "FICCI Bharat Summit",
  meta: "Delegate · 2024",
  category: "Honor",
  focus: "center 20%"
}, {
  src: keynoteIeema,
  caption: "IEEMA Mainstage Address",
  meta: "Buildelec · Mumbai · Jan 2024",
  category: "Keynote"
}, {
  src: honorBeyond,
  caption: "Beyond Retreat Honour",
  meta: "Session Chair Recognition · Mar 2025",
  category: "Honor"
}, {
  src: awardBharatiya,
  caption: "Bharatiya Knowledge Systems Symposium",
  meta: "Felicitation · School of IT · 2024",
  category: "Award",
  focus: "center 60%"
}, {
  src: honorItalian,
  caption: "With H.E. Antonio Bartoli",
  meta: "Ambassador of Italy to India · New Delhi",
  category: "Honor"
}, {
  src: honorUk,
  caption: "Trophy Presentation · H.E. Antonio Bartoli",
  meta: "Ambassador of Italy to India · Embassy of Italy, New Delhi",
  category: "Honor"
}, {
  src: keynoteBeyond,
  caption: "Beyond Retreat · Uncharted Paths",
  meta: "Speaker · Ahmedabad · Mar 2025",
  category: "Keynote"
}, {
  src: keynoteGmr,
  caption: "GMR Innovex Innovation Summit",
  meta: "Felicitation · GMRIT",
  category: "Keynote"
}, {
  src: keynoteNit,
  caption: "Innovision · NIT Rourkela",
  meta: "Marine Matrix Keynote · Nov 2025",
  category: "Keynote"
}, {
  src: awardStpiCert,
  caption: "STPI Certificate of Merit, National Conclave Winner",
  meta: "National Conclave · 2022",
  category: "Award"
}, {
  src: keynoteMkm,
  caption: "Monoatom Labs Address",
  meta: "MKM Foundation · Mashaal",
  category: "Keynote"
}, {
  src: fellowCert,
  caption: "Honour Certificate",
  meta: "Recognition of record",
  category: "Fellowship"
}, {
  src: keynoteDriiv,
  caption: "Monoatom Labs · DRIIV Showcase",
  meta: "Graphene Innovation Pavilion",
  category: "Keynote",
  focus: "30% center"
}, {
  src: honorStpi,
  caption: "ESC–STPI Startup Initiative Winners",
  meta: "Building the Next Unicorn · 2022",
  category: "Honor"
}, {
  src: keynoteGmrFel,
  caption: "GMR Innovex · Stage Felicitation",
  meta: "GMRIT Innovation Summit",
  category: "Keynote",
  focus: "45% center"
}, {
  src: keynoteBrics,
  caption: "BRICS Roundtable Address",
  meta: "Diplomatic Forum · New Delhi · 2022",
  category: "Keynote",
  focus: "70% center"
}, {
  src: honorBricsMedal,
  caption: "BRICS Honour",
  meta: "International Recognition · 2022",
  category: "Honor",
  focus: "center 25%"
}, {
  src: honorMop,
  caption: "Ministry of Power · Bureau of Energy Efficiency",
  meta: "Government of India · New Delhi · 2023",
  category: "Honor",
  focus: "center 30%"
}, {
  src: honorG20,
  caption: "With Prince Fahad bin Mansour Al-Saud",
  meta: "Startup20 Shikhar · G20 · Gurugram · Jul 2023",
  category: "Honor",
  focus: "center 25%"
}, {
  src: honorBada,
  caption: "With Dr. Vivek Bindra",
  meta: "Bada Business HQ · 2023",
  category: "Honor",
  focus: "right 20%"
}, {
  src: keynoteSV,
  caption: "Silicon Valley Address",
  meta: "Bay Area · 2024",
  category: "Keynote",
  focus: "center 70%"
}, {
  src: honorMauritius,
  caption: "With H.E. Mrs. Sheilabai Bappoo, G.O.S.K.",
  meta: "High Commissioner · Mauritius High Commission",
  category: "Honor",
  focus: "center 30%"
}, {
  src: honorMonoatomTrophies,
  caption: "Founder's Desk · Monoatom Labs",
  meta: "TEDx · Startup Summit · SGSAST Pattros · Trophies on Display",
  category: "Honor"
}];
const documentaryMosaic = [{
  src: awardKalam,
  caption: "With Dr. A.P.J. Abdul Kalam",
  meta: "Presidential Award · 2009",
  category: "Award",
  shape: "hero",
  focus: "center 28%"
}, {
  src: keynoteTed,
  caption: "TED@Bangalore Mainstage",
  meta: "TED · 2012",
  category: "Keynote"
}, {
  src: honorNasa,
  caption: "NASA Mobile Quarantine Facility",
  meta: "U.S. Space & Rocket Center · Huntsville · 2011",
  category: "Honor",
  shape: "wide"
}, {
  src: fellowCert,
  caption: "Honour Certificate",
  meta: "Archival Citation",
  category: "Fellowship"
}, {
  src: awardPatil,
  caption: "With President Pratibha Patil",
  meta: "Rashtrapati Bhavan · 2010",
  category: "Award",
  shape: "tall"
}, {
  src: awardPranab,
  caption: "With President Pranab Mukherjee",
  meta: "Rashtrapati Bhavan · 2013",
  category: "Award",
  shape: "wide",
  focus: "left top"
}, {
  src: honorG20,
  caption: "Startup20 · G20 India Presidency",
  meta: "Gurugram · 2023",
  category: "Honor",
  focus: "center 25%"
}, {
  src: keynoteSV,
  caption: "Silicon Valley Address",
  meta: "Bay Area · 2024",
  category: "Keynote",
  shape: "wide",
  focus: "center 70%"
}, {
  src: keynoteBrics,
  caption: "BRICS Diplomatic Roundtable",
  meta: "New Delhi · 2022",
  category: "Keynote",
  focus: "70% center"
}, {
  src: awardPranabDemo,
  caption: "Presidential Demonstration",
  meta: "New Delhi · 2013",
  category: "Award",
  focus: "center 35%"
}, {
  src: honorItalian,
  caption: "Italian Embassy",
  meta: "H.E. Antonio Bartoli",
  category: "Honor"
}, {
  src: keynoteIeema,
  caption: "IEEMA Buildelec Mainstage",
  meta: "Mumbai · 2024",
  category: "Keynote",
  shape: "wide"
}, {
  src: awardLeaDiaMirza,
  caption: "LEA Excellence Award",
  meta: "with Dia Mirza · 2022",
  category: "Award"
}, {
  src: honorGadkari,
  caption: "With Shri Nitin Gadkari",
  meta: "Transport Bhawan · 2023",
  category: "Honor",
  focus: "center 22%"
}, {
  src: keynoteBritish,
  caption: "British High Commission",
  meta: "New Delhi",
  category: "Keynote"
}, {
  src: honorDriiv,
  caption: "DRIIV MoU Signing",
  meta: "PSA · Govt of India",
  category: "Honor",
  shape: "wide"
}];
function EraAccordion({
  number,
  era,
  title,
  description,
  defaultOpen = false,
  forceOpen,
  plateCount,
  registryCount,
  previewPlates,
  anchorId,
  children
}) {
  const [internalOpen, setInternalOpen] = reactExports.useState(defaultOpen);
  const open = forceOpen ?? internalOpen;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Root, { open, onOpenChange: setInternalOpen, id: anchorId, className: "not-prose group/era relative border-t border-foreground/[0.08] scroll-mt-28", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Trigger, { className: "w-full text-left py-10 md:py-14 transition-colors duration-700 hover:bg-[var(--surface-plate)]/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_1fr_auto] items-baseline gap-x-8 md:gap-x-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.45em] text-muted-foreground/55 pt-2", children: number }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-[10px] uppercase tracking-[0.42em] text-foreground/55 mb-3", children: [
            "Era · ",
            era
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-[26px] md:text-[34px] leading-[1.1] tracking-[-0.03em] text-foreground/95", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-[58ch] text-[13.5px] md:text-[14px] leading-[1.75] text-foreground/60", children: description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-5 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/45", children: [
            plateCount,
            " ",
            plateCount === 1 ? "plate" : "plates",
            " · ",
            registryCount,
            " ",
            registryCount === 1 ? "citation" : "citations"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": true, className: "font-mono text-[11px] uppercase tracking-[0.4em] text-foreground/55 pt-2 flex items-center gap-3 select-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:inline", children: open ? "Collapse" : "Open archive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-block h-px w-8 bg-foreground/40 transition-transform duration-700 ${open ? "rotate-90" : ""}` })
        ] })
      ] }),
      previewPlates && previewPlates.length > 0 && !open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 md:mt-10 pl-0 md:pl-[calc(theme(spacing.12)+1.5rem)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-px bg-foreground/[0.05] ring-1 ring-foreground/[0.05] rounded-sm overflow-hidden", children: previewPlates.slice(0, 4).map((p, i) => (
        /* Dark island: the era preview plates carry their category
           label on a 0.82-alpha near-black scrim over the photo. */
        /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: "theme-dark-island relative aspect-[4/3] overflow-hidden bg-[var(--surface-plate)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.src, alt: p.caption, loading: "lazy", decoding: "async", className: "archival-image-soft archival-image-hover absolute inset-0 h-full w-full object-cover opacity-90 group-hover/era:opacity-100", style: {
            objectPosition: p.focus ?? "center 30%"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0", style: {
            background: "linear-gradient(180deg, transparent 45%, oklch(0.02 0.006 245 / 0.82) 100%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("figcaption", { className: "absolute inset-x-0 bottom-0 px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/55 line-clamp-1", children: p.category })
        ] }, p.src + i)
      )) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(Content, { forceMount: true, asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      height: 0
    }, animate: {
      opacity: 1,
      height: "auto"
    }, exit: {
      opacity: 0,
      height: 0
    }, transition: {
      duration: 0.8,
      ease: [0.19, 1, 0.22, 1]
    }, className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pb-16 md:pb-20 pt-2", children }) }) }) })
  ] });
}
function LedgerYearGroup({
  groups
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-[80px] md:left-[120px] top-3 bottom-3 w-px bg-gradient-to-b from-transparent via-foreground/[0.10] to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "flex flex-col gap-12 md:gap-14", children: groups.map((group, gi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.li, { initial: {
      opacity: 0,
      y: 22
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.25
    }, transition: {
      duration: 1,
      delay: Math.min(gi * 0.05, 0.3),
      ease: [0.19, 1, 0.22, 1]
    }, className: "relative grid grid-cols-[72px_1fr] md:grid-cols-[112px_1fr] gap-x-8 md:gap-x-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-visible", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute right-[-7px] top-[14px] h-1.5 w-1.5 rounded-full bg-foreground/30 ring-2 md:ring-4 ring-[oklch(0.045_0.003_245)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base md:text-3xl tracking-[-0.04em] text-foreground/80 leading-none pt-2 whitespace-nowrap", children: group.year })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col", children: group.entries.map((e, ei) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: `group/row border-t border-foreground/[0.06] transition-colors duration-700 hover:border-foreground/20 ${e.featured ? "py-4 md:py-5" : "py-3 md:py-3.5"} ${ei === group.entries.length - 1 ? "border-b border-foreground/[0.06]" : ""}`, children: e.featured ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_1fr] gap-x-5 items-baseline", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono text-[10px] uppercase tracking-[0.42em] pt-1 ${e.institution?.includes("President") || e.institution?.includes("NIF") ? "text-[var(--honour-institution)]" : "text-foreground/55"}`, children: "◆" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-[16px] md:text-[18px] tracking-[-0.018em] text-foreground/95 leading-snug", children: e.title }),
          e.institution && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[12px] leading-relaxed text-foreground/55", children: e.institution }),
          e.source && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: e.source.href, target: "_blank", rel: "noopener noreferrer", className: "mt-2 inline-flex items-baseline gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.28em] text-foreground/40 underline decoration-foreground/15 underline-offset-4 transition-colors hover:text-accent/90 hover:decoration-accent/50", children: [
            "Source · ",
            e.source.label,
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: "↗" })
          ] })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[auto_1fr] gap-x-5 items-baseline", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "font-mono text-[10px] uppercase tracking-[0.42em] text-muted-foreground/35 pt-0.5", children: "·" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-3 gap-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[13px] leading-relaxed text-foreground/72", children: e.title }),
          " ",
          e.institution && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground/55", children: e.institution }),
          e.source && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: e.source.href, target: "_blank", rel: "noopener noreferrer", className: "font-mono text-[9.5px] uppercase tracking-[0.28em] text-foreground/40 underline decoration-foreground/15 underline-offset-4 transition-colors hover:text-accent/90 hover:decoration-accent/50", children: [
              "Source · ",
              e.source.label,
              " ↗"
            ] })
          ] })
        ] })
      ] }) }, `${group.year}-${ei}`)) })
    ] }, group.year)) })
  ] });
}
function ledgerSlice(years) {
  return ledgerByYear.filter((g) => years.includes(g.year));
}
const sectionNav = [{
  id: "overview",
  label: "Overview"
}, {
  id: "hall-of-fame",
  label: "Hall of Fame"
}, {
  id: "presidential",
  label: "Presidential"
}, {
  id: "global",
  label: "Global Stages"
}, {
  id: "industrial",
  label: "Industrial & Diplomatic"
}, {
  id: "present",
  label: "Present Field"
}, {
  id: "ledger",
  label: "Achievement Ledger"
}];
function RecognitionsPage() {
  const [expandAll, setExpandAll] = reactExports.useState(false);
  const [activeSection, setActiveSection] = reactExports.useState("overview");
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const ids = sectionNav.map((s) => s.id);
    const targets = ids.map((id) => document.getElementById(id)).filter((el) => Boolean(el));
    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, {
      rootMargin: "-30% 0px -55% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1]
    });
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(CinematicPageShell, { eyebrow: "Twenty-Seven Recognitions of Record", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    "An archival journey",
    /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:inline" }),
    " of recognition."
  ] }), lead: "From a school-bench prototype to Rashtrapati Bhavan and Silicon Valley. A photographic record of eighteen years on stage, in the lab and in conversation with institutions.", backdrop, overlay: 0.35, contentPb: "pb-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { id: "overview", "aria-label": "Recognitions sections", className: "not-prose sticky top-2 z-30 -mx-4 md:mx-0 mt-2 mb-10 backdrop-blur-xl bg-[var(--surface-sunken)]/75 border-y border-foreground/[0.08] scroll-mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex gap-x-7 md:gap-x-9 overflow-x-auto pl-5 pr-12 py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,black_88%,transparent_99%)]", children: sectionNav.map((s) => {
      const isActive = activeSection === s.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `#${s.id}`, className: `relative inline-flex min-h-6 items-center font-mono text-[10px] uppercase tracking-[0.32em] transition-colors duration-500 ${isActive ? "text-foreground" : "text-foreground/55 hover:text-foreground/95"}`, "aria-current": isActive ? "true" : void 0, children: [
        s.label,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `absolute left-0 right-0 bottom-0 h-px origin-left transition-transform duration-700 ease-out ${isActive ? "scale-x-100 bg-foreground/60" : "scale-x-0 bg-foreground/0"}` })
      ] }) }, s.id);
    }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.aside, { "aria-label": "Archival authority signals", initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true,
      amount: 0.3
    }, transition: {
      duration: 1.2,
      ease: [0.19, 1, 0.22, 1]
    }, className: "not-prose relative mb-16 md:mb-20 border-y border-foreground/[0.07] py-7 md:py-9 archival-sheen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
        background: "radial-gradient(ellipse 70% 120% at 50% 50%, oklch(0.62 0.07 65 / 0.06) 0%, transparent 60%)"
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6", children: authoritySignals.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.li, { initial: {
        opacity: 0,
        y: 14
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        amount: 0.5
      }, transition: {
        duration: 1.1,
        delay: 0.1 + idx * 0.08,
        ease: [0.19, 1, 0.22, 1]
      }, className: "flex flex-col items-start md:items-center text-left md:text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-[26px] md:text-[36px] leading-none tracking-[-0.04em] text-foreground/92", children: s.value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2.5 font-mono text-[10px] uppercase tracking-[0.36em] text-muted-foreground/60", children: s.label })
      ] }, s.label)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "hall-of-fame", className: "scroll-mt-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "01 · Overture", heading: "Moments of recognition.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "A continuous cinematic strip of mainstage keynotes, presidential demonstrations, diplomatic honours and institutional citations, shown before the chronology begins." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-x-[-2%] -inset-y-10 -z-10 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.55 0.05 232 / 0.10) 0%, oklch(0.40 0.04 232 / 0.05) 35%, transparent 70%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 mix-blend-screen", style: {
            background: "radial-gradient(ellipse 30% 40% at 15% 50%, oklch(0.55 0.04 232 / 0.05), transparent 60%),radial-gradient(ellipse 30% 40% at 85% 50%, oklch(0.55 0.04 232 / 0.05), transparent 60%)"
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(HallOfFameRibbon, { items: hallOfFame, eyebrow: "Hall of Fame · Continuous Reel" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "02 · Featured", heading: "Six recognitions that define the archive.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The gravitational anchors of the register, the citations that the rest of the chronology orbits. Read each as an institutional plate rather than a line item." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose relative mt-16 md:mt-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute left-6 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2", style: {
        background: "linear-gradient(to bottom, transparent 0%, oklch(var(--foreground) / 0.12) 8%, oklch(var(--foreground) / 0.18) 50%, oklch(var(--foreground) / 0.12) 92%, transparent 100%)"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute left-6 md:left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-foreground/40 ring-4 ring-[oklch(0.045_0.003_245)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "flex flex-col", children: milestones.slice().sort((a, b) => a.sortYear - b.sortYear).map((m, i) => {
        const onLeft = i % 2 === 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "relative grid grid-cols-[48px_1fr] md:grid-cols-1 gap-x-8 md:gap-x-0 py-14 md:py-24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:absolute md:left-1/2 md:top-20 md:-translate-x-1/2 md:flex md:flex-col md:items-center md:gap-3 z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "hidden md:block h-3 w-3 rounded-full bg-foreground/55 ring-[6px] ring-[var(--canvas-solid)] shadow-[0_0_0_1px_oklch(var(--foreground)/0.18)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "md:hidden absolute left-6 top-16 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-foreground/55 ring-4 ring-[var(--canvas-solid)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:mt-1 md:px-3 md:py-[3px] md:bg-[var(--surface-deep)] md:border md:border-foreground/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] md:text-[10.5px] uppercase tracking-[0.32em] text-foreground/60", children: m.year }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
            opacity: 0,
            y: 36
          }, whileInView: {
            opacity: 1,
            y: 0
          }, viewport: {
            once: true,
            amount: 0.25
          }, transition: {
            duration: 1.1,
            ease: [0.19, 1, 0.22, 1]
          }, className: `group relative col-start-2 md:col-start-1 md:grid md:grid-cols-12 md:gap-12 lg:gap-20 md:items-center ${onLeft ? "" : "md:[&>figure]:order-2"}`, children: [
            m.category === "Presidential" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 -z-10 overflow-hidden", style: {
              background: "radial-gradient(ellipse 55% 60% at 35% 50%, oklch(0.62 0.10 65 / 0.07) 0%, transparent 65%)"
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("figure", { className: `relative overflow-hidden rounded-[2px] bg-[var(--surface-deep)] md:col-span-7 aspect-[5/4] transition-shadow duration-1000 ${m.title.includes("Presidential") ? "ring-1 ring-[var(--honour-border)] shadow-[0_0_0_1px_oklch(0.62_0.12_65/0.12),0_32px_72px_-28px_oklch(0_0_0/0.72),inset_0_1px_0_oklch(1_0_0/0.04)] group-hover:shadow-[0_0_0_1px_oklch(0.62_0.12_65/0.22),0_44px_96px_-30px_oklch(0_0_0/0.82),inset_0_1px_0_oklch(1_0_0/0.05)]" : "ring-1 ring-foreground/8 shadow-[0_24px_60px_-30px_oklch(0_0_0/0.55),inset_0_1px_0_oklch(1_0_0/0.02)] group-hover:shadow-[0_34px_78px_-32px_oklch(0_0_0/0.62)]"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: m.image, alt: m.title, loading: "lazy", decoding: "async", className: `archival-image archival-image-hover absolute inset-0 h-full w-full opacity-90 ease-out group-hover:scale-[1.015] group-hover:opacity-95 ${m.imageFit === "contain" ? "object-contain p-6 md:p-8" : "object-cover"}`, style: {
                objectPosition: m.imageFocus ?? "center 30%"
              } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0", style: {
                background: m.imageFit === "contain" ? "radial-gradient(ellipse 90% 80% at 50% 50%, transparent 55%, oklch(0.018 0.006 245 / 0.45) 100%)" : "radial-gradient(ellipse 110% 90% at 50% 50%, transparent 50%, oklch(0.018 0.006 245 / 0.55) 100%)"
              } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "absolute inset-0", style: {
                background: "linear-gradient(180deg, oklch(0.025 0.006 245 / 0.12) 0%, transparent 40%, transparent 70%, oklch(0.016 0.006 245 / 0.55) 100%)"
              } })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative pt-8 md:pt-0 md:col-span-5 ${onLeft ? "md:pl-2" : "md:pr-2"}`, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-3 gap-y-2 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground/55", children: [
                  "Milestone ",
                  String(i + 1).padStart(2, "0")
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `inline-flex items-center gap-1.5 px-2 py-[3px] font-mono text-[10px] uppercase tracking-[0.3em] ${m.category === "Presidential" ? "border border-[var(--honour-border)] bg-[var(--honour-fill)] text-[var(--honour-text)]" : "border border-foreground/15 bg-[var(--surface-level)]/50 text-foreground/70"}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: `h-[3px] w-[3px] rounded-full ${m.category === "Presidential" ? "bg-[var(--honour-dot)]" : "bg-accent/80"}` }),
                  m.category
                ] }),
                m.major && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-mono text-[10px] uppercase tracking-[0.26em] ${m.category === "Presidential" ? "text-[var(--honour-muted)]" : "text-foreground/45"}`, children: "· Anchor" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `block font-mono text-[10px] uppercase tracking-[0.32em] mb-3 ${m.category === "Presidential" ? "text-[var(--honour-institution)]" : "text-accent/70"}`, children: m.institution }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: `font-display leading-[1.15] tracking-[-0.025em] text-foreground/95 max-w-[18ch] ${m.major ? "text-[24px] md:text-[30px] lg:text-[36px]" : "text-[20px] md:text-[24px]"}`, children: m.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-[14px] md:text-[14.5px] leading-[1.8] text-foreground/65 max-w-[46ch]", children: m.body }),
              m.source && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: m.source.href, target: "_blank", rel: "noopener noreferrer", className: "mt-5 inline-flex items-baseline gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-foreground/45 underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-accent/90 hover:decoration-accent/50", children: [
                "Source · ",
                m.source.label,
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: "↗" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, className: "mt-10 h-px w-12 bg-foreground/20 group-hover:w-24 transition-all duration-700" })
            ] })
          ] })
        ] }, m.title);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "absolute left-6 md:left-1/2 bottom-0 -translate-x-1/2 flex flex-col items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-2 rounded-full bg-foreground/30 ring-4 ring-[oklch(0.045_0.003_245)]" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:block font-mono text-[10px] uppercase tracking-[0.42em] text-muted-foreground/40 mt-1", children: "The chronology continues" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(StatsAuthorityBlock, { items: counters, eyebrow: "Archive · Register of Record" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "presidential", className: "scroll-mt-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "04 · Centerpiece", heading: "Three Presidents of India. Six citations.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The defining plate of the archive: felicitated by three Presidents of India across six separate citations between 2008 and 2013. The gravitational centre around which the rest of the recognitions orbit." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PresidentialTriptych, { items: [eraPresidential[0], eraPresidential[1], eraPresidential[2]] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "05 · Documentary", heading: "A cinematic mosaic of the record.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Newspaper plates, ministerial moments, presidential citations, and mainstage photography, drawn from the full archive and intercut as a single documentary collage." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArchiveMosaic, { items: documentaryMosaic }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "06 · Archives", heading: "Open the era you want to walk through.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Four eras, four archives. Each opens into the full photographic plates for that period. A preview strip remains visible for every era so the depth of the record is always felt, or expand the full archive at once." }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-8 flex flex-wrap items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground/55", children: expandAll ? "Full archive · all eras open" : "Tap an era to walk through · or expand all" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setExpandAll((v) => !v), className: "group inline-flex items-center gap-3 border border-foreground/15 hover:border-foreground/45 px-5 py-2.5 rounded-sm transition-all duration-500 hover:bg-[var(--surface-level)]/70", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] uppercase tracking-[0.4em] text-foreground/70 group-hover:text-foreground transition-colors duration-500", children: expandAll ? "Collapse full archive" : "Expand full archive" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/35 group-hover:text-foreground/65 transition-colors duration-500", children: expandAll ? "−" : "+" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "not-prose mt-6 border-b border-foreground/[0.08]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EraAccordion, { number: "II", era: "2010 – 2014", title: "Global stages.", description: "TED@Bangalore, TEDx, NASA Huntsville, INK, MIT Technology Review, MIT Fab-10 & Fab-11. The first decade abroad: speaking, fellowshipping and bringing the work into conversation with the world.", plateCount: eraGlobal.length, registryCount: ledgerSlice(["2010", "2011", "2012", "2013–14"]).reduce((a, g) => a + g.entries.length, 0), previewPlates: eraGlobal, anchorId: "global", forceOpen: expandAll ? true : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivePlateSeries, { items: eraGlobal, eyebrow: "Archive II · Global Stages", startIndex: eraPresidential.length + 1 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EraAccordion, { number: "III", era: "2020 – 2023", title: "Industrial leadership & diplomacy.", description: "The diplomatic and ministerial years: embassies, BRICS, G20, the Ministry of Power, and the signing of MoUs that turn frontier research into national infrastructure.", plateCount: eraIndustrial.length, registryCount: ledgerSlice(["2021", "2022", "2023"]).reduce((a, g) => a + g.entries.length, 0), previewPlates: eraIndustrial, anchorId: "industrial", forceOpen: expandAll ? true : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivePlateSeries, { items: eraIndustrial, eyebrow: "Archive III · Industrial & Diplomatic", startIndex: eraPresidential.length + eraGlobal.length + 1 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EraAccordion, { number: "IV", era: "2024 – 2025", title: "The present field.", description: "IEEMA mainstage, Silicon Valley, GMR Innovex, NIT Rourkela, Beyond Retreat, Bharatiya Knowledge Systems. The current chapter, where materials, ventures and public address converge.", plateCount: eraPresent.length, registryCount: ledgerSlice(["2024", "2025"]).reduce((a, g) => a + g.entries.length, 0), previewPlates: eraPresent, anchorId: "present", forceOpen: expandAll ? true : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArchivePlateSeries, { items: eraPresent, eyebrow: "Archive IV · The Present Field", startIndex: eraPresidential.length + eraGlobal.length + eraIndustrial.length + 1 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "ledger", className: "scroll-mt-24 mt-20 md:mt-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialSection, { number: "07 · Register", heading: "Achievement ledger · 27 of record.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The complete year-by-year register, with every Presidential citation, fellowship, award, keynote and felicitation on file from 2008 to 2025. Featured entries are marked with a diamond; the full chronology is always open here." }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LedgerYearGroup, { groups: ledgerByYear })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "not-prose relative mt-20 md:mt-28 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "absolute inset-1 z-0 overflow-hidden rounded-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
          backgroundImage: `url(${closureBackdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center 55%",
          filter: "var(--closer-filter)",
          transform: "scale(1.12)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1", style: {
          backgroundImage: `url(${closureBackdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center 55%",
          filter: "var(--closer-haze-filter)",
          transform: "scale(1.20)",
          WebkitMaskImage: "radial-gradient(ellipse 68% 58% at 50% 48%, transparent 28%, #000 88%)",
          maskImage: "radial-gradient(ellipse 68% 58% at 50% 48%, transparent 28%, #000 88%)",
          opacity: "var(--closer-haze-opacity)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1", style: {
          background: "var(--closer-matte)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1 mix-blend-screen", style: {
          background: "radial-gradient(55% 42% at 78% 22%, oklch(0.60 0.09 55 / 0.055), transparent 65%)"
        } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center px-6 md:px-8 py-24 md:py-32 lg:py-40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 16
        }, whileInView: {
          opacity: 1,
          y: 1
        }, viewport: {
          once: true,
          amount: 0.6
        }, transition: {
          duration: 1,
          ease: [0.19, 1, 0.22, 1]
        }, className: "font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground/45 mb-16 md:mb-20", children: "06 · Legacy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.h2, { initial: {
          opacity: 0,
          y: 28
        }, whileInView: {
          opacity: 1,
          y: 1
        }, viewport: {
          once: true,
          amount: 0.5
        }, transition: {
          duration: 1.2,
          delay: 1.15,
          ease: [0.19, 1, 0.22, 1]
        }, className: "font-display text-[32px] md:text-[52px] lg:text-[64px] leading-[1.08] tracking-[-0.035em] text-foreground/92 max-w-[16ch]", children: "Recognition was never the objective." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          scaleX: 0
        }, whileInView: {
          scaleX: 1
        }, viewport: {
          once: true,
          amount: 0.7
        }, transition: {
          duration: 1.4,
          delay: 1.38,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-14 md:mt-16 h-px w-20 md:w-24 bg-foreground/18 origin-center" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 1
        }, viewport: {
          once: true,
          amount: 0.5
        }, transition: {
          duration: 1.1,
          delay: 1.55,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-14 md:mt-16 flex flex-col items-center gap-5 md:gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[17px] md:text-[22px] leading-[1.35] tracking-[-0.018em] text-foreground/55 max-w-[28ch]", children: "The archive documents the journey." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[17px] md:text-[22px] leading-[1.35] tracking-[-0.018em] text-foreground/55 max-w-[28ch]", children: "Infrastructure remains." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-[17px] md:text-[22px] leading-[1.35] tracking-[-0.018em] text-foreground/55 max-w-[28ch]", children: "The work continues beyond the record." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 1,
          y: 24
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.6
        }, transition: {
          duration: 1,
          delay: 1.12,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-20 md:mt-28 flex flex-col sm:flex-row items-center gap-4 sm:gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/ventures", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-[var(--surface-raised)] border border-foreground/[0.10] rounded-sm transition-all duration-700 hover:border-foreground/25 hover:bg-[var(--surface-high)]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000", style: {
              background: "radial-gradient(120% 100% at 50% 0%, color-mix(in oklab, var(--foreground) 3%, transparent) 0%, transparent 55%)"
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/75 group-hover:text-foreground/90 transition-colors duration-700", children: "Explore the Work" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[10px] text-foreground/40 group-hover:text-foreground/60 transition-colors duration-700", children: "→" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/engage", className: "group relative inline-flex items-center justify-center gap-3 px-8 py-4 md:px-10 md:py-5 border border-transparent rounded-sm transition-all duration-700 hover:border-foreground/[0.08] hover:bg-[var(--surface-level)]/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] uppercase tracking-[0.35em] text-foreground/50 group-hover:text-foreground/75 transition-colors duration-700", children: "Begin a Conversation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-foreground/30 group-hover:text-foreground/50 transition-colors duration-700", children: "→" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "not-prose relative mt-2 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "aria-hidden": true, className: "absolute inset-0 z-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1", style: {
          backgroundImage: `url(${futureBackdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center 62%",
          filter: "var(--closer-filter-deep)",
          transform: "scale(1.14)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-1", style: {
          backgroundImage: `url(${futureBackdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center 62%",
          filter: "var(--closer-haze-filter-deep)",
          transform: "scale(1.26)",
          WebkitMaskImage: "radial-gradient(ellipse 72% 62% at 50% 52%, transparent 32%, #000 90%)",
          maskImage: "radial-gradient(ellipse 72% 62% at 50% 52%, transparent 32%, #000 90%)",
          opacity: "var(--closer-haze-opacity)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", style: {
          background: "var(--closer-matte-deep)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 mix-blend-screen", style: {
          background: "radial-gradient(60% 48% at 50% 68%, oklch(0.55 0.07 250 / 0.04), transparent 70%)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-5 bottom-0 h-32", style: {
          background: "var(--closer-foot)"
        } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center px-6 md:px-8 pt-20 md:pt-28 pb-6 md:pb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 0,
          y: 14
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.7
        }, transition: {
          duration: 1.2,
          ease: [0.19, 1, 0.22, 1]
        }, className: "font-mono text-[10px] uppercase tracking-[0.55em] text-muted-foreground/30 mb-10 md:mb-12", children: "07 · Future Signal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h2, { initial: {
          opacity: 0,
          y: 32
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.5
        }, transition: {
          duration: 1.4,
          delay: 0.2,
          ease: [0.19, 1, 0.22, 1]
        }, className: "font-display text-[36px] md:text-[56px] lg:text-[72px] leading-[1.06] tracking-[-0.04em] text-foreground/[0.82] max-w-[14ch]", children: [
          "The archive closes here.",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "The work does not."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          scaleX: 1
        }, whileInView: {
          scaleX: 0
        }, viewport: {
          once: true,
          amount: 0.8
        }, transition: {
          duration: 1.6,
          delay: 0.65,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-16 md:mt-20 h-px w-28 md:w-32 bg-foreground/10 origin-center", style: {
          scaleX: 0
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.p, { initial: {
          opacity: 1,
          y: 18
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 1
        }, transition: {
          duration: 1.2,
          delay: 0.55,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-16 md:mt-20 font-display text-[15px] md:text-[19px] leading-[1.45] tracking-[-0.012em] text-foreground/40 max-w-[26ch]", children: "The next systems are already under construction." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          opacity: 1,
          y: 20
        }, whileInView: {
          opacity: 1,
          y: 0
        }, viewport: {
          once: true,
          amount: 0.6
        }, transition: {
          duration: 1,
          delay: 0.9,
          ease: [0.19, 1, 0.22, 1]
        }, className: "mt-12 md:mt-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/engage", className: "group relative inline-flex items-center justify-center gap-3 px-10 py-5 md:px-12 md:py-6 bg-[var(--surface-level)]/50 border border-foreground/[0.08] rounded-sm transition-all duration-700 hover:border-foreground/20 hover:bg-[var(--surface-raised)]/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000", style: {
            background: "radial-gradient(130% 110% at 50% 0%, color-mix(in oklab, var(--foreground) 2.5%, transparent) 0%, transparent 55%)"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[11px] uppercase tracking-[0.38em] text-foreground/60 group-hover:text-foreground/80 transition-colors duration-700", children: "Begin a Conversation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative font-mono text-[10px] text-foreground/30 group-hover:text-foreground/50 transition-colors duration-700", children: "→" })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  RecognitionsPage as component
};