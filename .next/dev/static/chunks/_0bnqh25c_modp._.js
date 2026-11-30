(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/Card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Card
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
function Card({ className = '', children, as = 'article', onClick, flat }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const move = (e)=>{
        const el = ref.current;
        if (!el || e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', x * 100 + '%');
        el.style.setProperty('--my', y * 100 + '%');
        if (!flat) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
    };
    const leave = ()=>{
        if (ref.current) ref.current.style.transform = '';
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(as, {
        ref,
        className: `card ${className}`,
        onPointerMove: move,
        onPointerLeave: leave,
        onClick
    }, children);
}
_s(Card, "QMBuJFIdzLIeqBcFwhMf246mjOM=");
_c = Card;
var _c;
__turbopack_context__.k.register(_c, "Card");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Counter.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Counter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/use-in-view.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Counter({ to, suffix = '' }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        once: true
    });
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const [n, setN] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(reduce ? to : 0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Counter.useEffect": ()=>{
            if (!inView || reduce) return;
            const c = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(0, to, {
                duration: 1.4,
                delay: 1.9,
                ease: 'easeOut',
                onUpdate: {
                    "Counter.useEffect.c": (v)=>setN(Math.round(v))
                }["Counter.useEffect.c"]
            });
            return ({
                "Counter.useEffect": ()=>c.stop()
            })["Counter.useEffect"];
        }
    }["Counter.useEffect"], [
        inView,
        reduce,
        to
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
        ref: ref,
        children: [
            n,
            n === to ? suffix : ''
        ]
    }, void 0, true, {
        fileName: "[project]/components/Counter.tsx",
        lineNumber: 15,
        columnNumber: 10
    }, this);
}
_s(Counter, "xQ4zCsKMK6fcdBhQCZsx53FyyJ8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = Counter;
var _c;
__turbopack_context__.k.register(_c, "Counter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Recognition.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Recognition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/constants/data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function Recognition() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Recognition.useEffect": ()=>{
            const k = {
                "Recognition.useEffect.k": (e)=>e.key === 'Escape' && setOpen(null)
            }["Recognition.useEffect.k"];
            addEventListener('keydown', k);
            return ({
                "Recognition.useEffect": ()=>removeEventListener('keydown', k)
            })["Recognition.useEffect"];
        }
    }["Recognition.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "sec",
        id: "recognition",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "kick",
                        children: "Recognition"
                    }, void 0, false, {
                        fileName: "[project]/components/Recognition.tsx",
                        lineNumber: 15,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Recognition.tsx",
                    lineNumber: 15,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Competitions and awards"
                    }, void 0, false, {
                        fileName: "[project]/components/Recognition.tsx",
                        lineNumber: 16,
                        columnNumber: 15
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Recognition.tsx",
                    lineNumber: 16,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "certs",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CERTS"].map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            delay: i * 0.06,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                as: "button",
                                className: "cert",
                                onClick: ()=>setOpen(c.src),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "art",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: c.src,
                                            alt: c.alt
                                        }, void 0, false, {
                                            fileName: "[project]/components/Recognition.tsx",
                                            lineNumber: 21,
                                            columnNumber: 36
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/Recognition.tsx",
                                        lineNumber: 21,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "body",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: c.title
                                            }, void 0, false, {
                                                fileName: "[project]/components/Recognition.tsx",
                                                lineNumber: 22,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: c.sub
                                            }, void 0, false, {
                                                fileName: "[project]/components/Recognition.tsx",
                                                lineNumber: 22,
                                                columnNumber: 55
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/Recognition.tsx",
                                        lineNumber: 22,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Recognition.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, this)
                        }, c.src, false, {
                            fileName: "[project]/components/Recognition.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Recognition.tsx",
                    lineNumber: 17,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mini",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$constants$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MORE"].map((m, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            delay: i % 2 * 0.05,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: m.t
                                    }, void 0, false, {
                                        fileName: "[project]/components/Recognition.tsx",
                                        lineNumber: 28,
                                        columnNumber: 75
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: m.d
                                    }, void 0, false, {
                                        fileName: "[project]/components/Recognition.tsx",
                                        lineNumber: 28,
                                        columnNumber: 87
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Recognition.tsx",
                                lineNumber: 28,
                                columnNumber: 70
                            }, this)
                        }, m.t, false, {
                            fileName: "[project]/components/Recognition.tsx",
                            lineNumber: 28,
                            columnNumber: 29
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Recognition.tsx",
                    lineNumber: 27,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `lb${open ? ' on' : ''}`,
                    role: "dialog",
                    "aria-label": "Certificate",
                    onClick: ()=>setOpen(null),
                    children: open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: open,
                        alt: "Certificate enlarged"
                    }, void 0, false, {
                        fileName: "[project]/components/Recognition.tsx",
                        lineNumber: 31,
                        columnNumber: 18
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/Recognition.tsx",
                    lineNumber: 30,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Recognition.tsx",
            lineNumber: 14,
            columnNumber: 47
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Recognition.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_s(Recognition, "PvMsTTNBlBEkoSI3V568BlZoNmE=");
_c = Recognition;
var _c;
__turbopack_context__.k.register(_c, "Recognition");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Reveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Reveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function Reveal({ children, delay = 0, className }) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        className: className,
        initial: reduce ? false : {
            opacity: 0,
            y: 26
        },
        whileInView: {
            opacity: 1,
            y: 0
        },
        viewport: {
            once: true,
            amount: 0.15
        },
        transition: {
            duration: 0.8,
            delay,
            ease: [
                0.2,
                0.7,
                0.1,
                1
            ]
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Reveal.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_s(Reveal, "VqoxUmuj54Zl2QZdC/zIZVdX+nY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = Reveal;
var _c;
__turbopack_context__.k.register(_c, "Reveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Terrain.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Terrain
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const hash = (x, y)=>{
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
};
const vn = (x, y)=>{
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return hash(xi, yi) * (1 - u) * (1 - v) + hash(xi + 1, yi) * u * (1 - v) + hash(xi, yi + 1) * (1 - u) * v + hash(xi + 1, yi + 1) * u * v;
};
const fbm = (x, y)=>{
    let a = 0.5, f = 1, s = 0;
    for(let i = 0; i < 5; i++){
        s += a * vn(x * f, y * f);
        f *= 2;
        a *= 0.5;
    }
    return s;
};
/** A wandering valley between high ridges. */ const H = (x, z)=>{
    const d = Math.abs(x - Math.sin(z * 0.035) * 9);
    let m = Math.min(1, Math.max(0, (d - 5) / 38));
    m = m * m * (3 - 2 * m);
    const r = 1 - Math.abs(fbm(x * 0.02 + 3, z * 0.02) * 2 - 1);
    return (fbm(x * 0.03, z * 0.03) * 0.5 + r * r * 0.95) * m * 46 + vn(x * 0.2, z * 0.2) * 0.4;
};
_c = H;
function Terrain() {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fillRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const valRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Terrain.useEffect": ()=>{
            const canvas = canvasRef.current;
            const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
            const small = Math.min(innerWidth, innerHeight) < 700;
            let renderer;
            try {
                renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                    canvas,
                    antialias: !small
                });
            } catch  {
                document.documentElement.classList.add('nogl');
                return;
            }
            renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
            const BG = 0x060d1c;
            renderer.setClearColor(BG);
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            scene.fog = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FogExp2"](BG, small ? 0.0095 : 0.0078);
            const cam = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](55, 1, 0.5, 900);
            const C = small ? 100 : 170, R = small ? 56 : 96;
            const pos = new Float32Array(C * R * 3), col = new Float32Array(C * R * 3);
            const lo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0x3fb7c4), hi = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0xeaf0f1), tmp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]();
            for(let j = 0; j < R; j++)for(let i = 0; i < C; i++){
                const x = -130 + 260 * i / (C - 1), z = -170 + 210 * j / (R - 1), h = H(x, z), k = (j * C + i) * 3;
                pos[k] = x;
                pos[k + 1] = h;
                pos[k + 2] = z;
                tmp.copy(lo).lerp(hi, Math.pow(Math.min(1, h / 46), 1.15));
                col[k] = tmp.r;
                col[k + 1] = tmp.g;
                col[k + 2] = tmp.b;
            }
            const tri = [], seg = [];
            for(let j = 0; j < R - 1; j++)for(let i = 0; i < C - 1; i++){
                const a = j * C + i, b = a + 1, c = a + C, d = c + 1;
                tri.push(a, c, b, b, c, d);
                seg.push(a, b);
            }
            const position = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](pos, 3);
            const gTri = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            gTri.setAttribute('position', position);
            gTri.setIndex(tri);
            const gLine = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            gLine.setAttribute('position', position);
            gLine.setAttribute('color', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](col, 3));
            gLine.setIndex(seg);
            const solid = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](gTri, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: BG,
                polygonOffset: true,
                polygonOffsetFactor: 1,
                polygonOffsetUnits: 1
            }));
            const lines = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineSegments"](gLine, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                vertexColors: true
            }));
            const terrain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            terrain.add(solid, lines);
            scene.add(terrain);
            const water = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlaneGeometry"](500, 500).rotateX(-Math.PI / 2), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0x4fe3d0,
                transparent: true,
                opacity: 0.5,
                depthWrite: false,
                side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DoubleSide"]
            }));
            water.renderOrder = 2;
            scene.add(water);
            const N = small ? 700 : 1700, sp = new Float32Array(N * 3);
            for(let i = 0; i < N; i++){
                const u = Math.random() * Math.PI * 2, v = Math.acos(Math.random() * 0.95 + 0.02), r = 520;
                sp[i * 3] = r * Math.sin(v) * Math.cos(u);
                sp[i * 3 + 1] = r * Math.cos(v) * 0.9 + 20;
                sp[i * 3 + 2] = r * Math.sin(v) * Math.sin(u);
            }
            const sg = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            sg.setAttribute('position', new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](sp, 3));
            const stars = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Points"](sg, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
                color: 0xcfe3e8,
                size: small ? 1.3 : 1.6,
                sizeAttenuation: false,
                fog: false,
                transparent: true,
                opacity: 0.85
            }));
            scene.add(stars);
            const tex = {
                "Terrain.useEffect.tex": (stops)=>{
                    const c = document.createElement('canvas');
                    c.width = c.height = 256;
                    const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
                    stops.forEach({
                        "Terrain.useEffect.tex": ([o, col])=>gr.addColorStop(o, col)
                    }["Terrain.useEffect.tex"]);
                    g.fillStyle = gr;
                    g.fillRect(0, 0, 256, 256);
                    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](c);
                }
            }["Terrain.useEffect.tex"];
            const sprite = {
                "Terrain.useEffect.sprite": (t, s, x, y, z, o)=>{
                    const sp = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sprite"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpriteMaterial"]({
                        map: t,
                        transparent: true,
                        opacity: o,
                        blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
                        depthWrite: false,
                        fog: false
                    }));
                    sp.scale.set(s, s, 1);
                    sp.position.set(x, y, z);
                    scene.add(sp);
                    return sp;
                }
            }["Terrain.useEffect.sprite"];
            sprite(tex([
                [
                    0,
                    'rgba(79,227,208,.9)'
                ],
                [
                    0.4,
                    'rgba(40,120,160,.35)'
                ],
                [
                    1,
                    'rgba(6,13,28,0)'
                ]
            ]), 520, 0, 40, -185, 0.55);
            sprite(tex([
                [
                    0,
                    'rgba(255,185,77,.55)'
                ],
                [
                    1,
                    'rgba(255,185,77,0)'
                ]
            ]), 150, 70, 62, -190, 0.9);
            sprite(tex([
                [
                    0,
                    '#fff'
                ],
                [
                    0.55,
                    'rgba(255,248,230,.95)'
                ],
                [
                    0.6,
                    'rgba(255,248,230,0)'
                ]
            ]), 30, 70, 62, -189, 1);
            const lakeA = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0x4fe3d0), lakeB = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0xff5a78), lakeC = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]();
            let mx = 0, my = 0, cx = 0, cy = 0, target = 0, prog = 0, raf = 0;
            const t0 = performance.now();
            const resize = {
                "Terrain.useEffect.resize": ()=>{
                    renderer.setSize(innerWidth, innerHeight, false);
                    cam.aspect = innerWidth / innerHeight;
                    cam.fov = cam.aspect < 1 ? 72 : 55;
                    cam.updateProjectionMatrix();
                }
            }["Terrain.useEffect.resize"];
            const onMove = {
                "Terrain.useEffect.onMove": (e)=>{
                    mx = e.clientX / innerWidth * 2 - 1;
                    my = e.clientY / innerHeight * 2 - 1;
                }
            }["Terrain.useEffect.onMove"];
            const onScroll = {
                "Terrain.useEffect.onScroll": ()=>{
                    const m = document.documentElement.scrollHeight - innerHeight;
                    target = m > 0 ? Math.min(1, Math.max(0, scrollY / m)) : 0;
                }
            }["Terrain.useEffect.onScroll"];
            addEventListener('resize', resize);
            addEventListener('pointermove', onMove);
            addEventListener('scroll', onScroll, {
                passive: true
            });
            resize();
            onScroll();
            const frame = {
                "Terrain.useEffect.frame": (now)=>{
                    const t = (now - t0) / 1000;
                    const intro = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, t / 2.8), 3);
                    prog += (target - prog) * (reduce ? 1 : 0.07);
                    cx += (mx - cx) * 0.05;
                    cy += (my - cy) * 0.05;
                    terrain.scale.y = 0.001 + 0.999 * intro;
                    const z = 34 - prog * 128, valley = Math.sin(z * 0.035) * 9;
                    cam.position.set(valley * 0.7 + cx * 4, 15 - prog * 6 - cy * 2 + (1 - intro) * 10, z);
                    cam.lookAt(Math.sin((z - 60) * 0.035) * 9 * 0.7 + cx * 6, 7, z - 60);
                    water.position.y = (3 + prog * 17) * intro;
                    lakeC.copy(lakeA).lerp(lakeB, Math.pow(prog, 1.6));
                    water.material.color.copy(lakeC);
                    if (fillRef.current) {
                        fillRef.current.style.height = (prog * 100).toFixed(1) + '%';
                        fillRef.current.style.background = '#' + lakeC.getHexString();
                    }
                    if (valRef.current) valRef.current.textContent = '+' + (prog * 14).toFixed(1) + ' m';
                    stars.rotation.y = reduce ? 0 : t * 0.004 + prog * 0.15;
                    renderer.render(scene, cam);
                    raf = requestAnimationFrame(frame);
                }
            }["Terrain.useEffect.frame"];
            raf = requestAnimationFrame(frame);
            return ({
                "Terrain.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    removeEventListener('resize', resize);
                    removeEventListener('pointermove', onMove);
                    removeEventListener('scroll', onScroll);
                    gTri.dispose();
                    gLine.dispose();
                    sg.dispose();
                    renderer.dispose();
                }
            })["Terrain.useEffect"];
        }
    }["Terrain.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                id: "gl",
                ref: canvasRef,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/components/Terrain.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                id: "gauge",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Lake level"
                    }, void 0, false, {
                        fileName: "[project]/components/Terrain.tsx",
                        lineNumber: 126,
                        columnNumber: 44
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "tube",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fill",
                            ref: fillRef
                        }, void 0, false, {
                            fileName: "[project]/components/Terrain.tsx",
                            lineNumber: 126,
                            columnNumber: 89
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/Terrain.tsx",
                        lineNumber: 126,
                        columnNumber: 67
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        ref: valRef,
                        children: "+0.0 m"
                    }, void 0, false, {
                        fileName: "[project]/components/Terrain.tsx",
                        lineNumber: 126,
                        columnNumber: 133
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Terrain.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Terrain.tsx",
        lineNumber: 124,
        columnNumber: 5
    }, this);
}
_s(Terrain, "Dk6c4p6Fws0dDtI2NMmb0x8+z68=");
_c1 = Terrain;
var _c, _c1;
__turbopack_context__.k.register(_c, "H");
__turbopack_context__.k.register(_c1, "Terrain");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/constants/data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CERTS",
    ()=>CERTS,
    "JOURNEY",
    ()=>JOURNEY,
    "LAKES",
    ()=>LAKES,
    "LANGS",
    ()=>LANGS,
    "MORE",
    ()=>MORE,
    "PROJECTS",
    ()=>PROJECTS,
    "SITE",
    ()=>SITE,
    "TOOLS",
    ()=>TOOLS
]);
const SITE = {
    name: 'Shivam Prasad Raut',
    email: 'shivamraut421@gmail.com',
    github: 'https://github.com/ShivamDual',
    linkedin: 'https://www.linkedin.com/in/spdr7/'
};
const LANGS = [
    {
        n: 'Python',
        icon: 'python'
    },
    {
        n: 'JavaScript',
        icon: 'javascript'
    },
    {
        n: 'C',
        icon: 'c'
    },
    {
        n: 'C++',
        icon: 'cplusplus'
    },
    {
        n: 'C#',
        mono: 'C#'
    },
    {
        n: 'Java',
        icon: 'openjdk'
    },
    {
        n: 'Go',
        icon: 'go'
    },
    {
        n: 'SQL',
        mono: 'SQL'
    },
    {
        n: 'HTML',
        icon: 'html5'
    },
    {
        n: 'CSS',
        icon: 'css'
    }
];
const TOOLS = [
    {
        n: 'React',
        icon: 'react'
    },
    {
        n: 'Next.js',
        icon: 'nextdotjs'
    },
    {
        n: 'Node.js',
        icon: 'nodedotjs'
    },
    {
        n: 'Django',
        icon: 'django'
    },
    {
        n: 'Three.js',
        icon: 'threedotjs'
    },
    {
        n: 'OpenCV',
        icon: 'opencv'
    },
    {
        n: 'YOLOv8',
        mono: 'YOLO'
    },
    {
        n: 'Unity',
        icon: 'unity'
    },
    {
        n: 'Android Studio',
        icon: 'androidstudio'
    },
    {
        n: 'Blender',
        icon: 'blender'
    },
    {
        n: 'Git',
        icon: 'git'
    },
    {
        n: 'GitHub',
        icon: 'github'
    },
    {
        n: 'Linux',
        icon: 'linux'
    }
];
const LAKES = [
    'Imja Tsho',
    'Tsho Rolpa',
    'Thulagi',
    'Lower Barun',
    'Lumding',
    'Hongu'
];
const PROJECTS = [
    {
        id: 'sar',
        title: 'SAR Cosmos',
        art: 'sar',
        span: 'c12',
        body: 'A 3D Himalaya you can fly through, built to watch Nepal’s glacial lakes. It pairs Landsat history with NISAR radar, which sees through monsoon cloud. Lake areas shown are published measurements; the satellite pipelines are written and tested and wait for their first live run. It tracks growth. It does not forecast floods.',
        tags: [
            'NISAR radar',
            'Landsat 5 to 9',
            '6 lakes',
            'Three.js',
            'Cosmo assistant'
        ],
        note: 'Team lead with Aarambha Ghimire and Saurav Bhattrai. NASA Space Apps 2026 Global Nominee.',
        links: [
            {
                label: 'Live site',
                href: 'https://shivamdual.github.io/sar-cosmos/'
            },
            {
                label: 'Code',
                href: 'https://github.com/ShivamDual/sar-cosmos'
            }
        ]
    },
    {
        id: 'shiksha',
        title: 'Shiksha',
        art: 'shots',
        span: 'c7',
        body: 'An offline-first bilingual STEM glossary for students who study science in English but think in Nepali. Every term has a Nepali meaning, pronunciation and a Nepal-specific example, and teachers get a usage dashboard.',
        tags: [
            '107 maths terms',
            'Offline-first',
            'English and Nepali'
        ],
        links: [
            {
                label: 'Code',
                href: 'https://github.com/ShivamDual/shiksha'
            }
        ]
    },
    {
        id: 'food',
        title: 'FoodCheck AI',
        art: 'food',
        span: 'c5',
        body: 'Computer vision that judges how fresh food is, plus a logistics layer that moves surplus food around Kathmandu Valley before it is wasted.',
        tags: [
            'Python',
            'Django',
            'YOLOv8',
            'OpenCV'
        ],
        links: [
            {
                label: 'Code',
                href: 'https://github.com/ShivamDual/foodcheck-ai'
            }
        ]
    },
    {
        id: 'cyber',
        title: 'CyberSuraksha',
        art: 'cyber',
        span: 'c5',
        body: 'A consent-based digital safety companion: prevent scams, report crimes and track your case. Made for the Nepal Cyber Bureau.',
        tags: [
            'Web app',
            'Built with Saurav Bhattrai'
        ],
        links: [
            {
                label: 'Code',
                href: 'https://github.com/ShivamDual/CyberSuraksha'
            }
        ]
    },
    {
        id: 'splasob',
        title: 'Splasob',
        art: 'photo',
        span: 'c7',
        body: 'A swipe-to-smash cube game that runs in the browser, written in HTML, CSS and JavaScript, then packaged for Android under my studio name, ApundVR. The signed build is ready for Google Play.',
        tags: [
            'HTML, CSS, JS',
            'Android build',
            'ApundVR'
        ],
        links: [
            {
                label: 'Code',
                href: 'https://github.com/ShivamDual/Splasob'
            }
        ]
    }
];
const CERTS = [
    {
        src: '/img/cert-runner-up.jpg',
        alt: 'NASA Space Apps 2026 local event certificate, team SAR Cosmos',
        title: 'NASA Space Apps Global Nominee',
        sub: 'Placed 4th of 53 teams at the Bhaktapur local event with team SAR Cosmos, and selected as a Global Nominee'
    },
    {
        src: '/img/cert-galactic.jpg',
        alt: 'Galactic Problem Solver certificate',
        title: 'Galactic Problem Solver',
        sub: 'NASA Space Apps Challenge 2026, 14 to 15 November'
    },
    {
        src: '/img/cert-glocal.jpg',
        alt: 'Glocal’s 20 Under 20 certificate',
        title: 'Glocal’s Top 20 Under 20',
        sub: 'Selected among the 2026 early change makers'
    }
];
const MORE = [
    {
        t: 'Astrophysics competition, Kathmandu',
        d: 'Captained a team of three to Runner-up, November 2025.'
    },
    {
        t: 'International Youth Math Challenge 2026',
        d: 'Qualified for the Pre-Final Round.'
    },
    {
        t: 'International Physics Competition 2026',
        d: 'Cleared the Qualification Round. My submission was featured.'
    },
    {
        t: 'IYNA Journal',
        d: 'Invited to publish my neuroethics essay on Chile’s neurorights law.'
    }
];
const JOURNEY = [
    {
        when: 'Sep 2024 to present',
        t: 'Technical Mentor, international mentorship program',
        d: 'Mentored 51+ students through first programs, debugging and project completion, and gave career and study advice.'
    },
    {
        when: 'Feb to Apr 2025',
        t: 'Technical Instructor, coaching centre, Mirchaiya',
        d: 'Daily two-hour classes in programming and applied tools, including 3D modelling and simple AI automation.'
    },
    {
        when: 'Nov to Dec 2025',
        t: 'Volunteer Instructor, Government Higher Secondary Technical School, Karjanha',
        d: 'Twelve days, two hours a day, teaching coding and maths basics to high school students.'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_0bnqh25c_modp._.js.map