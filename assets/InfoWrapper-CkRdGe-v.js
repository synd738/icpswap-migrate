import {j as p, B as a} from "./ui-BnvPZnM4.js";
import {ax as r} from "./index-NygmfV9U.js";
function o({children: t, size: x, sx: i}) {
    return p.jsx(r, {
        fullWidth: !0,
        justify: "center",
        children: p.jsx(a, {
            sx: {
                width: "100%",
                maxWidth: "1200px",
                position: "relative",
                padding: x === "small" ? "8px 0" : "20px 0",
                "@media(max-width: 640px)": {
                    padding: x === "small" ? "8px" : "20px 10px"
                },
                ...i
            },
            children: t
        })
    })
}
export {o as I};
