import {s as i, b as s, i as t} from "./i18nInstance-DGufFWHp.js";
import r from "./en-US-62Kmoros.js";
import {_ as a} from "./dfinity_wallet-CEYUCaCY.js";
import "./utils-CEzzEd5f.js";
import "./framework-C0iY2BGz.js";
const o = {
    type: "3rdParty",
    init(n) {
        i(n.options.react),
        s(n)
    }
};
class l extends Error {
}
(await a(async () => {
    const {default: n} = await import("./en-US-62Kmoros.js");
    return {
        default: n
    }
}
, [])).default;
const c = {
    "en-US": {
        translation: r
    }
}
  , u = "translation";
t.use(o).init({
    defaultNS: u,
    lng: "en-US",
    fallbackLng: "en-US",
    resources: c,
    interpolation: {
        escapeValue: !1
    },
    react: {
        transSupportBasicHtmlNodes: !1
    },
    missingInterpolationHandler: n => (console.error(new l(`Missing i18n interpolation value: ${n}`), {
        tags: {
            file: "i18n.ts",
            function: "init"
        }
    }),
    "")
}).catch( () => {}
);
t.on("missingKey", (n, f, e) => {
    console.error(new Error(`Missing i18n string key ${e} for language ${t.language}`), {
        tags: {
            file: "i18n.ts",
            function: "onMissingKey"
        }
    })
}
);
