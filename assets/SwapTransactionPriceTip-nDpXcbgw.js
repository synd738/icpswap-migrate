import {j as e, T as p, i as t, B as a} from "./ui-BnvPZnM4.js";
import {eW as s, dh as x} from "./index-NygmfV9U.js";
import "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
function h({price: i, symbol: o, symbolSx: n}) {
    const r = s();
    return e.jsx(p, {
        PopperProps: {
            sx: {
                "& .MuiTooltip-tooltip": {
                    padding: "12px"
                }
            }
        },
        title: e.jsxs(a, {
            children: [e.jsx(t, {
                fontSize: 12,
                children: "Trade Price"
            }), e.jsxs(t, {
                color: "#111936",
                sx: {
                    margin: "6px 0 0 0"
                },
                children: ["1 ", o, " = ", x(i)]
            })]
        }),
        arrow: !0,
        placement: "top",
        children: e.jsx(t, {
            sx: Object.assign({
                color: r.palette.text.primary,
                fontSize: "16px",
                fontWeight: 500,
                textUnderlineOffset: "2px",
                textDecorationLine: "underline",
                textDecorationStyle: "dotted",
                textDecorationColor: r.palette.text.secondary,
                maxWidth: "84px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap"
            }, n),
            component: "span",
            children: o
        })
    })
}
export {h as S};
